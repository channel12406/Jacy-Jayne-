-- ENUMS
CREATE TYPE public.app_role AS ENUM ('admin', 'user');
CREATE TYPE public.tx_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE public.investment_status AS ENUM ('active', 'completed', 'cancelled');

-- UPDATED AT HELPER
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- PROFILES
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  country TEXT,
  phone TEXT,
  referral_code TEXT NOT NULL UNIQUE,
  referred_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- USER ROLES
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role);
$$;

CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users read own profile" ON public.profiles FOR SELECT TO authenticated
  USING (id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE TO authenticated
  USING (id = auth.uid()) WITH CHECK (id = auth.uid());
CREATE POLICY "Admins update any profile" ON public.profiles FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- WALLETS
CREATE TABLE public.wallets (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  balance NUMERIC(18,2) NOT NULL DEFAULT 0,
  invested NUMERIC(18,2) NOT NULL DEFAULT 0,
  total_earned NUMERIC(18,2) NOT NULL DEFAULT 0,
  total_withdrawn NUMERIC(18,2) NOT NULL DEFAULT 0,
  total_deposited NUMERIC(18,2) NOT NULL DEFAULT 0,
  referral_earned NUMERIC(18,2) NOT NULL DEFAULT 0,
  locked NUMERIC(18,2) NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.wallets TO authenticated;
GRANT ALL ON public.wallets TO service_role;
ALTER TABLE public.wallets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own wallet" ON public.wallets FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- PLANS
CREATE TABLE public.plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  min_amount NUMERIC(18,2) NOT NULL,
  max_amount NUMERIC(18,2) NOT NULL,
  daily_rate NUMERIC(6,3) NOT NULL,
  duration_days INTEGER NOT NULL,
  capital_back BOOLEAN NOT NULL DEFAULT true,
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.plans TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.plans TO authenticated;
GRANT ALL ON public.plans TO service_role;
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads active plans" ON public.plans FOR SELECT TO anon, authenticated
  USING (is_active OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins manage plans" ON public.plans FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER plans_updated_at BEFORE UPDATE ON public.plans
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- PAYMENT METHODS
CREATE TABLE public.payment_methods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  network TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL,
  instructions TEXT NOT NULL DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.payment_methods TO authenticated;
GRANT ALL ON public.payment_methods TO service_role;
ALTER TABLE public.payment_methods ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Members read active methods" ON public.payment_methods FOR SELECT TO authenticated
  USING (is_active OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins manage methods" ON public.payment_methods FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- INVESTMENTS
CREATE TABLE public.investments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_id UUID NOT NULL REFERENCES public.plans(id),
  plan_name TEXT NOT NULL,
  amount NUMERIC(18,2) NOT NULL,
  daily_rate NUMERIC(6,3) NOT NULL,
  duration_days INTEGER NOT NULL,
  earned NUMERIC(18,2) NOT NULL DEFAULT 0,
  status public.investment_status NOT NULL DEFAULT 'active',
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_accrued_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  ends_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.investments TO authenticated;
GRANT ALL ON public.investments TO service_role;
ALTER TABLE public.investments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own investments" ON public.investments FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- EARNINGS
CREATE TABLE public.earnings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  investment_id UUID NOT NULL REFERENCES public.investments(id) ON DELETE CASCADE,
  amount NUMERIC(18,2) NOT NULL,
  days INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.earnings TO authenticated;
GRANT ALL ON public.earnings TO service_role;
ALTER TABLE public.earnings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own earnings" ON public.earnings FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- DEPOSITS
CREATE TABLE public.deposits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount NUMERIC(18,2) NOT NULL,
  method TEXT NOT NULL,
  tx_hash TEXT NOT NULL DEFAULT '',
  proof_url TEXT,
  status public.tx_status NOT NULL DEFAULT 'pending',
  admin_note TEXT,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.deposits TO authenticated;
GRANT ALL ON public.deposits TO service_role;
ALTER TABLE public.deposits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own deposits" ON public.deposits FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Users create own deposits" ON public.deposits FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND status = 'pending' AND amount > 0);

-- WITHDRAWALS
CREATE TABLE public.withdrawals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount NUMERIC(18,2) NOT NULL,
  method TEXT NOT NULL,
  address TEXT NOT NULL,
  status public.tx_status NOT NULL DEFAULT 'pending',
  admin_note TEXT,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.withdrawals TO authenticated;
GRANT ALL ON public.withdrawals TO service_role;
ALTER TABLE public.withdrawals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own withdrawals" ON public.withdrawals FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- TRANSACTIONS
CREATE TABLE public.transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  amount NUMERIC(18,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'completed',
  description TEXT NOT NULL DEFAULT '',
  reference UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.transactions TO authenticated;
GRANT ALL ON public.transactions TO service_role;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own transactions" ON public.transactions FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- REFERRAL COMMISSIONS
CREATE TABLE public.referral_commissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  referred_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  deposit_id UUID REFERENCES public.deposits(id) ON DELETE SET NULL,
  amount NUMERIC(18,2) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.referral_commissions TO authenticated;
GRANT ALL ON public.referral_commissions TO service_role;
ALTER TABLE public.referral_commissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own commissions" ON public.referral_commissions FOR SELECT TO authenticated
  USING (referrer_id = auth.uid() OR referred_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- NEW USER TRIGGER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _code TEXT;
  _ref UUID;
BEGIN
  _code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
  SELECT id INTO _ref FROM public.profiles
    WHERE referral_code = upper(coalesce(NEW.raw_user_meta_data->>'referral_code', '')) LIMIT 1;

  INSERT INTO public.profiles (id, full_name, email, country, phone, referral_code, referred_by)
  VALUES (
    NEW.id,
    coalesce(NEW.raw_user_meta_data->>'full_name', ''),
    coalesce(NEW.email, ''),
    NEW.raw_user_meta_data->>'country',
    NEW.raw_user_meta_data->>'phone',
    _code,
    _ref
  );

  INSERT INTO public.wallets (user_id) VALUES (NEW.id);
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user') ON CONFLICT DO NOTHING;
  RETURN NEW;
END; $$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ACCRUE EARNINGS
CREATE OR REPLACE FUNCTION public.accrue_earnings(_user_id UUID)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  inv RECORD;
  _days INTEGER;
  _amount NUMERIC(18,2);
  _cutoff TIMESTAMPTZ;
BEGIN
  FOR inv IN SELECT * FROM public.investments WHERE user_id = _user_id AND status = 'active' FOR UPDATE LOOP
    _cutoff := least(now(), inv.ends_at);
    _days := floor(extract(epoch FROM (_cutoff - inv.last_accrued_at)) / 86400)::int;
    IF _days > 0 THEN
      _amount := round(inv.amount * inv.daily_rate / 100 * _days, 2);
      UPDATE public.investments
        SET earned = earned + _amount,
            last_accrued_at = inv.last_accrued_at + (_days || ' days')::interval
        WHERE id = inv.id;
      UPDATE public.wallets
        SET balance = balance + _amount, total_earned = total_earned + _amount, updated_at = now()
        WHERE user_id = _user_id;
      INSERT INTO public.earnings (user_id, investment_id, amount, days)
        VALUES (_user_id, inv.id, _amount, _days);
      INSERT INTO public.transactions (user_id, type, amount, description, reference)
        VALUES (_user_id, 'earning', _amount, 'Gains ' || inv.plan_name, inv.id);
    END IF;

    IF now() >= inv.ends_at THEN
      UPDATE public.investments SET status = 'completed' WHERE id = inv.id;
      UPDATE public.wallets SET invested = greatest(invested - inv.amount, 0), updated_at = now()
        WHERE user_id = _user_id;
      IF (SELECT capital_back FROM public.plans WHERE id = inv.plan_id) THEN
        UPDATE public.wallets SET balance = balance + inv.amount, updated_at = now() WHERE user_id = _user_id;
        INSERT INTO public.transactions (user_id, type, amount, description, reference)
          VALUES (_user_id, 'capital_return', inv.amount, 'Retour du capital ' || inv.plan_name, inv.id);
      END IF;
    END IF;
  END LOOP;
END; $$;
GRANT EXECUTE ON FUNCTION public.accrue_earnings(UUID) TO authenticated, service_role;

-- CREATE INVESTMENT
CREATE OR REPLACE FUNCTION public.create_investment(_plan_id UUID, _amount NUMERIC)
RETURNS UUID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _uid UUID := auth.uid();
  p RECORD;
  _bal NUMERIC;
  _id UUID;
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'Non authentifié'; END IF;
  SELECT * INTO p FROM public.plans WHERE id = _plan_id AND is_active;
  IF NOT FOUND THEN RAISE EXCEPTION 'Plan introuvable'; END IF;
  IF _amount < p.min_amount OR _amount > p.max_amount THEN
    RAISE EXCEPTION 'Montant hors limites du plan (% - %)', p.min_amount, p.max_amount;
  END IF;
  SELECT balance INTO _bal FROM public.wallets WHERE user_id = _uid FOR UPDATE;
  IF _bal IS NULL OR _bal < _amount THEN RAISE EXCEPTION 'Solde insuffisant'; END IF;

  UPDATE public.wallets SET balance = balance - _amount, invested = invested + _amount, updated_at = now()
    WHERE user_id = _uid;
  INSERT INTO public.investments (user_id, plan_id, plan_name, amount, daily_rate, duration_days, ends_at)
    VALUES (_uid, p.id, p.name, _amount, p.daily_rate, p.duration_days, now() + (p.duration_days || ' days')::interval)
    RETURNING id INTO _id;
  INSERT INTO public.transactions (user_id, type, amount, description, reference)
    VALUES (_uid, 'investment', _amount, 'Investissement ' || p.name, _id);
  RETURN _id;
END; $$;
GRANT EXECUTE ON FUNCTION public.create_investment(UUID, NUMERIC) TO authenticated;

-- REQUEST WITHDRAWAL
CREATE OR REPLACE FUNCTION public.request_withdrawal(_amount NUMERIC, _method TEXT, _address TEXT)
RETURNS UUID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _uid UUID := auth.uid();
  _bal NUMERIC;
  _id UUID;
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'Non authentifié'; END IF;
  IF _amount < 10 THEN RAISE EXCEPTION 'Le retrait minimum est de 10'; END IF;
  IF length(coalesce(_address, '')) < 6 THEN RAISE EXCEPTION 'Adresse de retrait invalide'; END IF;
  SELECT balance INTO _bal FROM public.wallets WHERE user_id = _uid FOR UPDATE;
  IF _bal IS NULL OR _bal < _amount THEN RAISE EXCEPTION 'Solde insuffisant'; END IF;

  UPDATE public.wallets SET balance = balance - _amount, locked = locked + _amount, updated_at = now()
    WHERE user_id = _uid;
  INSERT INTO public.withdrawals (user_id, amount, method, address)
    VALUES (_uid, _amount, _method, _address) RETURNING id INTO _id;
  INSERT INTO public.transactions (user_id, type, amount, status, description, reference)
    VALUES (_uid, 'withdrawal', _amount, 'pending', 'Demande de retrait ' || _method, _id);
  RETURN _id;
END; $$;
GRANT EXECUTE ON FUNCTION public.request_withdrawal(NUMERIC, TEXT, TEXT) TO authenticated;

-- ADMIN REVIEW DEPOSIT
CREATE OR REPLACE FUNCTION public.admin_review_deposit(_deposit_id UUID, _approve BOOLEAN, _note TEXT DEFAULT NULL)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  d RECORD;
  _ref UUID;
  _commission NUMERIC(18,2);
  _prior INTEGER;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Accès refusé'; END IF;
  SELECT * INTO d FROM public.deposits WHERE id = _deposit_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Dépôt introuvable'; END IF;
  IF d.status <> 'pending' THEN RAISE EXCEPTION 'Dépôt déjà traité'; END IF;

  IF _approve THEN
    UPDATE public.deposits SET status = 'approved', admin_note = _note, reviewed_at = now() WHERE id = d.id;
    UPDATE public.wallets SET balance = balance + d.amount, total_deposited = total_deposited + d.amount, updated_at = now()
      WHERE user_id = d.user_id;
    INSERT INTO public.transactions (user_id, type, amount, description, reference)
      VALUES (d.user_id, 'deposit', d.amount, 'Dépôt validé (' || d.method || ')', d.id);

    SELECT count(*) INTO _prior FROM public.deposits
      WHERE user_id = d.user_id AND status = 'approved' AND id <> d.id;
    IF _prior = 0 THEN
      SELECT referred_by INTO _ref FROM public.profiles WHERE id = d.user_id;
      IF _ref IS NOT NULL THEN
        _commission := round(d.amount * 0.05, 2);
        UPDATE public.wallets SET balance = balance + _commission,
          referral_earned = referral_earned + _commission, updated_at = now() WHERE user_id = _ref;
        INSERT INTO public.referral_commissions (referrer_id, referred_id, deposit_id, amount)
          VALUES (_ref, d.user_id, d.id, _commission);
        INSERT INTO public.transactions (user_id, type, amount, description, reference)
          VALUES (_ref, 'referral', _commission, 'Commission de parrainage', d.id);
      END IF;
    END IF;
  ELSE
    UPDATE public.deposits SET status = 'rejected', admin_note = _note, reviewed_at = now() WHERE id = d.id;
  END IF;
END; $$;
GRANT EXECUTE ON FUNCTION public.admin_review_deposit(UUID, BOOLEAN, TEXT) TO authenticated;

-- ADMIN REVIEW WITHDRAWAL
CREATE OR REPLACE FUNCTION public.admin_review_withdrawal(_withdrawal_id UUID, _approve BOOLEAN, _note TEXT DEFAULT NULL)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE w RECORD;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Accès refusé'; END IF;
  SELECT * INTO w FROM public.withdrawals WHERE id = _withdrawal_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Retrait introuvable'; END IF;
  IF w.status <> 'pending' THEN RAISE EXCEPTION 'Retrait déjà traité'; END IF;

  IF _approve THEN
    UPDATE public.withdrawals SET status = 'approved', admin_note = _note, reviewed_at = now() WHERE id = w.id;
    UPDATE public.wallets SET locked = greatest(locked - w.amount, 0),
      total_withdrawn = total_withdrawn + w.amount, updated_at = now() WHERE user_id = w.user_id;
    UPDATE public.transactions SET status = 'completed' WHERE reference = w.id AND type = 'withdrawal';
  ELSE
    UPDATE public.withdrawals SET status = 'rejected', admin_note = _note, reviewed_at = now() WHERE id = w.id;
    UPDATE public.wallets SET locked = greatest(locked - w.amount, 0), balance = balance + w.amount, updated_at = now()
      WHERE user_id = w.user_id;
    UPDATE public.transactions SET status = 'rejected' WHERE reference = w.id AND type = 'withdrawal';
  END IF;
END; $$;
GRANT EXECUTE ON FUNCTION public.admin_review_withdrawal(UUID, BOOLEAN, TEXT) TO authenticated;

-- ADMIN ADJUST BALANCE
CREATE OR REPLACE FUNCTION public.admin_adjust_balance(_user_id UUID, _amount NUMERIC, _reason TEXT)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Accès refusé'; END IF;
  UPDATE public.wallets SET balance = greatest(balance + _amount, 0), updated_at = now() WHERE user_id = _user_id;
  INSERT INTO public.transactions (user_id, type, amount, description)
    VALUES (_user_id, 'adjustment', _amount, coalesce(_reason, 'Ajustement administrateur'));
END; $$;
GRANT EXECUTE ON FUNCTION public.admin_adjust_balance(UUID, NUMERIC, TEXT) TO authenticated;

-- SEED PLANS AND PAYMENT METHODS
INSERT INTO public.plans (name, description, min_amount, max_amount, daily_rate, duration_days, sort_order) VALUES
  ('Starter', 'Idéal pour découvrir la plateforme en toute sérénité.', 50, 999, 1.200, 15, 1),
  ('Silver', 'Le meilleur équilibre entre rendement et durée.', 1000, 4999, 1.800, 25, 2),
  ('Gold', 'Pour les investisseurs qui visent la performance.', 5000, 19999, 2.400, 35, 3),
  ('Platinum', 'Rendement maximal et accompagnement dédié.', 20000, 100000, 3.000, 45, 4);

INSERT INTO public.payment_methods (name, network, address, instructions, sort_order) VALUES
  ('Bitcoin', 'BTC', 'bc1qexampleaddressreplaceme00000000000000', 'Envoyez le montant exact puis collez le hash de la transaction.', 1),
  ('Tether', 'USDT TRC20', 'TXexampleaddressreplaceme000000000', 'Réseau TRC20 uniquement. Tout autre réseau sera perdu.', 2),
  ('Ethereum', 'ERC20', '0xexampleaddressreplaceme0000000000000000', 'Envoyez uniquement de l''ETH sur le réseau Ethereum.', 3);