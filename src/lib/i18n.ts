export type Lang = "fr" | "en";
export type Params = Record<string, string | number>;

const fr: Record<string, string> = {
  // Common
  brand: "Meridian Capital",
  "notFound.title": "Page introuvable",
  "notFound.message": "Cette page n'existe pas ou a été déplacée.",
  "notFound.home": "Retour à l'accueil",
  "error.title": "Cette page n'a pas pu se charger",
  "error.message": "Une erreur est survenue. Essayez de rafraîchir la page.",
  "error.retry": "Réessayer",
  "error.home": "Accueil",

  // Header
  "nav.home": "Accueil",
  "nav.plans": "Plans",
  "nav.about": "À propos",
  "nav.faq": "FAQ",
  "nav.contact": "Contact",
  "header.mySpace": "Mon espace",
  "header.login": "Connexion",
  "header.openAccount": "Ouvrir un compte",
  "header.menuLabel": "Ouvrir le menu",
  "header.langLabel": "Langue",

  // Footer
  "footer.tagline":
    "Une plateforme de gestion d'actifs numériques qui rend l'investissement transparent : plans clairs, gains crédités chaque jour, retraits traités manuellement par notre équipe.",
  "footer.risk": "Tout investissement comporte un risque de perte en capital.",
  "footer.navigation": "Navigation",
  "footer.account": "Compte",
  "footer.plans": "Plans d'investissement",
  "footer.about": "À propos",
  "footer.faq": "FAQ",
  "footer.contact": "Contact",
  "footer.login": "Connexion",
  "footer.createAccount": "Créer un compte",
  "footer.copyright": "© {year} Meridian Capital. Tous droits réservés.",

  // Index — hero
  "index.hero.badge": "Capital sécurisé · Retraits manuels vérifiés",
  "index.hero.title.prefix": "Faites travailler votre capital",
  "index.hero.title.accent": "chaque jour",
  "index.hero.subtitle":
    "Meridian Capital gère des stratégies de trading algorithmique sur les marchés numériques. Vous choisissez un plan, nous exécutons, vos gains sont crédités quotidiennement sur votre portefeuille.",
  "index.hero.ctaStart": "Commencer à investir",
  "index.hero.ctaPlans": "Voir les plans",
  "index.stat.investors": "Investisseurs actifs",
  "index.stat.capital": "Capitaux gérés",
  "index.stat.withdrawals": "Retraits traités sous 24 h",
  "index.stat.experience": "D'expérience des marchés",

  // Index — portfolio preview
  "index.portfolio.preview": "Aperçu du portefeuille",
  "index.portfolio.today": "+2,4 % aujourd'hui",
  "index.portfolio.day": "jour",
  "index.portfolio.disclaimer":
    "Données illustratives — votre tableau de bord affiche vos chiffres réels.",

  // Index — how it works
  "index.how.title": "Comment ça marche",
  "index.how.step": "ÉTAPE {n}",
  "index.step1.title": "Créez votre compte",
  "index.step1.text": "Inscription en moins de deux minutes, sans frais de dossier.",
  "index.step2.title": "Approvisionnez",
  "index.step2.text": "Déposez en BTC, USDT ou ETH. Votre solde est crédité après validation.",
  "index.step3.title": "Choisissez un plan",
  "index.step3.text": "Sélectionnez la durée et le rendement qui correspondent à votre profil.",
  "index.step4.title": "Encaissez",
  "index.step4.text": "Les gains tombent chaque jour et sont retirables à tout moment.",

  // Index — plans
  "index.plans.title": "Nos plans d'investissement",
  "index.plans.subtitle": "Un rendement quotidien fixe, un capital restitué en fin de contrat.",
  "index.plans.compare": "Comparer en détail",
  "index.plans.mostChosen": "Le plus choisi",
  "index.plans.perDay": "par jour · {days} jours",
  "index.plans.range": "{min} – {max}",
  "index.plans.earnedDaily": "Gains crédités chaque jour",
  "index.plans.capitalBack": "Capital restitué",
  "index.plans.capitalReinvested": "Capital réinvesti",
  "index.plans.invest": "Investir",

  // Index — features
  "index.feat1.title": "Fonds ségrégués",
  "index.feat1.text": "Les dépôts clients sont conservés séparément des fonds d'exploitation.",
  "index.feat2.title": "Retraits sous 24 h",
  "index.feat2.text": "Chaque demande est contrôlée puis payée par notre équipe de trésorerie.",
  "index.feat3.title": "Parrainage 5 %",
  "index.feat3.text": "Recevez 5 % du premier dépôt validé de chaque filleul, sans plafond.",

  // Index — FAQ
  "index.faq.title": "Questions fréquentes",
  "index.faq1.q": "Quel est le montant minimum ?",
  "index.faq1.a": "50 $ avec le plan Starter. Vous pouvez cumuler plusieurs plans en parallèle.",
  "index.faq2.q": "Quand mes gains sont-ils versés ?",
  "index.faq2.a":
    "Chaque tranche de 24 heures écoulée crédite automatiquement votre solde disponible.",
  "index.faq3.q": "Comment sont traités les retraits ?",
  "index.faq3.a":
    "Vous soumettez une demande avec votre adresse ; notre équipe la vérifie puis effectue le paiement, généralement sous 24 heures.",
  "index.faq4.q": "Puis-je perdre mon capital ?",
  "index.faq4.a":
    "Les marchés comportent un risque. N'investissez que des sommes dont vous n'avez pas un besoin immédiat.",

  // Index — CTA
  "index.cta.title": "Ouvrez votre compte et lancez votre premier plan aujourd'hui",
  "index.cta.subtitle":
    "Aucun frais d'ouverture. Vous gardez le contrôle total de vos fonds disponibles.",
  "index.cta.button": "Créer mon compte",

  // Plans
  "plans.hero.eyebrow": "Tarification",
  "plans.hero.title": "Choisissez le plan adapté à votre horizon",
  "plans.hero.subtitle":
    "Chaque plan applique un rendement quotidien fixe pendant toute sa durée. Le capital est restitué à l'échéance.",
  "plans.loading": "Chargement des plans…",
  "plans.perDay": "par jour",
  "plans.duration": "Durée : {days} jours",
  "plans.min": "Minimum : {amount}",
  "plans.max": "Maximum : {amount}",
  "plans.total": "Rendement total : {total}%",
  "plans.capitalBack": "Capital restitué",
  "plans.capitalReinvested": "Capital réinvesti",
  "plans.subscribe": "Souscrire",
  "plans.disclaimer":
    "Les rendements affichés correspondent aux objectifs des stratégies déployées. Les performances passées ne préjugent pas des performances futures ; un investissement peut entraîner une perte partielle ou totale du capital engagé.",

  // FAQ
  "faq.hero.eyebrow": "Aide",
  "faq.hero.title": "Questions fréquentes",
  "faq.hero.subtitle":
    "Si vous ne trouvez pas votre réponse ici, notre support vous répond depuis la page contact.",
  "faq.group1.title": "Compte et sécurité",
  "faq.g1q1.q": "L'ouverture de compte est-elle payante ?",
  "faq.g1q1.a":
    "Non. La création de compte, la tenue de compte et l'accès au tableau de bord sont gratuits.",
  "faq.g1q2.q": "Comment mes données sont-elles protégées ?",
  "faq.g1q2.a":
    "Vos identifiants sont gérés par un service d'authentification chiffré et chaque donnée financière est cloisonnée : vous seul et notre équipe d'administration y avez accès.",
  "faq.g1q3.q": "J'ai oublié mon mot de passe.",
  "faq.g1q3.a":
    "Utilisez le lien « Mot de passe oublié » sur la page de connexion : vous recevrez un email pour définir un nouveau mot de passe.",
  "faq.group2.title": "Dépôts",
  "faq.g2q1.q": "Quelles méthodes de dépôt acceptez-vous ?",
  "faq.g2q1.a":
    "Bitcoin, Tether (TRC20) et Ethereum. Les adresses affichées dans votre espace membre sont les seules valides.",
  "faq.g2q2.q": "Combien de temps pour créditer un dépôt ?",
  "faq.g2q2.a":
    "Après soumission du hash de transaction, un administrateur vérifie le paiement et crédite votre solde, généralement en moins de deux heures.",
  "faq.g2q3.q": "Que se passe-t-il si j'envoie sur le mauvais réseau ?",
  "faq.g2q3.a":
    "Les fonds envoyés sur un réseau non pris en charge sont irrécupérables. Vérifiez toujours le réseau avant d'envoyer.",
  "faq.group3.title": "Rendements et retraits",
  "faq.g3q1.q": "Comment les gains sont-ils calculés ?",
  "faq.g3q1.a":
    "Chaque tranche de 24 heures écoulée depuis le début du plan crédite le pourcentage journalier appliqué au montant investi.",
  "faq.g3q2.q": "Quel est le retrait minimum ?",
  "faq.g3q2.a":
    "10 $. Le montant demandé est immédiatement gelé sur votre compte jusqu'à validation.",
  "faq.g3q3.q": "Un retrait peut-il être refusé ?",
  "faq.g3q3.a":
    "Oui, en cas d'adresse invalide ou de soupçon de fraude. Dans ce cas, le montant gelé est intégralement remis sur votre solde disponible.",
  "faq.group4.title": "Parrainage",
  "faq.g4q1.q": "Combien rapporte un filleul ?",
  "faq.g4q1.a":
    "5 % de son premier dépôt validé, crédités immédiatement sur votre solde disponible.",
  "faq.g4q2.q": "Y a-t-il une limite de filleuls ?",
  "faq.g4q2.a": "Non, le programme est illimité.",

  // About
  "about.hero.eyebrow": "Qui sommes-nous",
  "about.hero.title": "Une gestion d'actifs numériques lisible et disciplinée",
  "about.hero.subtitle":
    "Créée en 2018, Meridian Capital réunit des traders quantitatifs et des ingénieurs pour exécuter des stratégies de marché neutres au risque directionnel.",
  "about.b1.title": "Notre mission",
  "about.b1.text":
    "Rendre accessible à un investisseur particulier des stratégies habituellement réservées aux desks institutionnels, avec des règles simples et un suivi complet.",
  "about.b2.title": "Notre méthode",
  "about.b2.text":
    "Arbitrage inter-plateformes, market making et suivi de tendance court terme. Chaque stratégie est bornée par des limites strictes de perte maximale.",
  "about.b3.title": "Notre structure",
  "about.b3.text":
    "Une équipe de 24 personnes réparties entre la recherche quantitative, la trésorerie et le support client, joignable tous les jours de la semaine.",
  "about.b4.title": "Nos engagements",
  "about.b4.text":
    "Comptes de dépôt ségrégués, double validation humaine sur chaque retrait, et communication immédiate en cas d'incident de marché.",
  "about.s1": "Année de création",
  "about.s2": "Collaborateurs",
  "about.s3": "Pays représentés parmi nos clients",

  // Contact
  "contact.hero.eyebrow": "Support",
  "contact.hero.title": "Parlons de votre projet d'investissement",
  "contact.hero.subtitle":
    "Une question sur un dépôt, un retrait ou un plan ? Écrivez-nous, un conseiller vous répond.",
  "contact.card.email": "Email",
  "contact.card.chat": "Chat",
  "contact.card.chatText": "Disponible depuis votre espace membre",
  "contact.card.hours": "Horaires",
  "contact.card.hoursText": "7j/7, de 08h00 à 22h00 (UTC)",
  "contact.form.name": "Nom complet",
  "contact.form.email": "Email",
  "contact.form.message": "Message",
  "contact.form.submit": "Envoyer le message",
  "contact.form.sending": "Envoi…",
  "contact.success": "Message envoyé — notre équipe vous répond sous 24 heures.",
  "contact.nameTooShort": "Nom trop court",
  "contact.emailInvalid": "Email invalide",
  "contact.messageTooShort": "Message trop court",

  // Auth
  "auth.title.signup": "Ouvrir un compte investisseur",
  "auth.title.login": "Connexion à votre espace",
  "auth.subtitle.signup": "Quelques informations suffisent pour démarrer.",
  "auth.subtitle.login": "Accédez à votre portefeuille et à vos plans.",
  "auth.fullName": "Nom complet",
  "auth.country": "Pays",
  "auth.email": "Email",
  "auth.password": "Mot de passe",
  "auth.referral": "Code de parrainage (optionnel)",
  "auth.submit.signup": "Créer mon compte",
  "auth.submit.login": "Se connecter",
  "auth.loading": "Veuillez patienter…",
  "auth.toLogin": "J'ai déjà un compte — me connecter",
  "auth.toSignup": "Pas encore de compte — m'inscrire",
  "auth.forgot": "Mot de passe oublié ?",
  "auth.emailInvalid": "Email invalide",
  "auth.passwordMin": "Mot de passe : 8 caractères minimum",
  "auth.accountCreated": "Compte créé. Vous pouvez vous connecter.",
  "auth.error": "Une erreur est survenue",
  "auth.resetPrompt": "Entrez votre email pour réinitialiser le mot de passe",
  "auth.resetSent": "Email de réinitialisation envoyé.",

  // Reset password
  "reset.title": "Nouveau mot de passe",
  "reset.subtitle": "Choisissez un mot de passe d'au moins 8 caractères.",
  "reset.password": "Mot de passe",
  "reset.submit": "Enregistrer",
  "reset.loading": "Mise à jour…",
  "reset.passwordMin": "Mot de passe : 8 caractères minimum",
  "reset.success": "Mot de passe mis à jour.",
  "reset.error": "Une erreur est survenue",

  // Dashboard
  "dash.greeting": "Bonjour {name}",
  "dash.referral": "Code de parrainage :",
  "dash.balance": "Solde disponible",
  "dash.invested": "Capital investi",
  "dash.totalEarned": "Gains cumulés",
  "dash.referralEarned": "Gains parrainage",
  "dash.investments.title": "Mes investissements",
  "dash.investments.empty": "Aucun investissement pour le moment.",
  "dash.investments.perDay": "{rate}%/jour",
  "dash.investments.gains": "gains {amount}",
  "dash.investments.ends": "fin le {date}",
  "dash.transactions.title": "Derniers mouvements",
  "dash.transactions.empty": "Aucun mouvement enregistré.",
  "dash.signOut": "Déconnexion",

  // Transaction / status labels
  "type.deposit": "Dépôt",
  "type.withdrawal": "Retrait",
  "type.investment": "Investissement",
  "type.earning": "Gain",
  "type.referral": "Parrainage",
  "type.capital_return": "Retour du capital",
  "type.adjustment": "Ajustement",
  "status.pending": "En attente",
  "status.approved": "Validé",
  "status.rejected": "Rejeté",
  "status.completed": "Terminé",
  "status.active": "Actif",
  "status.cancelled": "Annulé",
};

const en: Record<string, string> = {
  // Common
  brand: "Meridian Capital",
  "notFound.title": "Page not found",
  "notFound.message": "This page does not exist or has been moved.",
  "notFound.home": "Back to home",
  "error.title": "This page could not be loaded",
  "error.message": "Something went wrong. Try refreshing the page.",
  "error.retry": "Try again",
  "error.home": "Home",

  // Header
  "nav.home": "Home",
  "nav.plans": "Plans",
  "nav.about": "About",
  "nav.faq": "FAQ",
  "nav.contact": "Contact",
  "header.mySpace": "My space",
  "header.login": "Sign in",
  "header.openAccount": "Open an account",
  "header.menuLabel": "Open menu",
  "header.langLabel": "Language",

  // Footer
  "footer.tagline":
    "A digital asset management platform that makes investing transparent: clear plans, returns credited every day, withdrawals processed manually by our team.",
  "footer.risk": "All investing involves risk of loss of capital.",
  "footer.navigation": "Navigation",
  "footer.account": "Account",
  "footer.plans": "Investment plans",
  "footer.about": "About",
  "footer.faq": "FAQ",
  "footer.contact": "Contact",
  "footer.login": "Sign in",
  "footer.createAccount": "Create an account",
  "footer.copyright": "© {year} Meridian Capital. All rights reserved.",

  // Index — hero
  "index.hero.badge": "Secured capital · Manually verified withdrawals",
  "index.hero.title.prefix": "Put your capital to work",
  "index.hero.title.accent": "every day",
  "index.hero.subtitle":
    "Meridian Capital runs algorithmic trading strategies on digital markets. You pick a plan, we execute, and your returns are credited to your portfolio daily.",
  "index.hero.ctaStart": "Start investing",
  "index.hero.ctaPlans": "View plans",
  "index.stat.investors": "Active investors",
  "index.stat.capital": "Assets under management",
  "index.stat.withdrawals": "Withdrawals processed within 24h",
  "index.stat.experience": "Years of market experience",

  // Index — portfolio preview
  "index.portfolio.preview": "Portfolio overview",
  "index.portfolio.today": "+2.4% today",
  "index.portfolio.day": "day",
  "index.portfolio.disclaimer": "Illustrative data — your dashboard shows your real figures.",

  // Index — how it works
  "index.how.title": "How it works",
  "index.how.step": "STEP {n}",
  "index.step1.title": "Create your account",
  "index.step1.text": "Sign up in less than two minutes, with no setup fees.",
  "index.step2.title": "Fund your account",
  "index.step2.text": "Deposit in BTC, USDT or ETH. Your balance is credited after validation.",
  "index.step3.title": "Pick a plan",
  "index.step3.text": "Choose the duration and return that match your profile.",
  "index.step4.title": "Cash out",
  "index.step4.text": "Returns land every day and can be withdrawn at any time.",

  // Index — plans
  "index.plans.title": "Our investment plans",
  "index.plans.subtitle":
    "A fixed daily return, with your capital returned at the end of the term.",
  "index.plans.compare": "Compare in detail",
  "index.plans.mostChosen": "Most popular",
  "index.plans.perDay": "per day · {days} days",
  "index.plans.range": "{min} – {max}",
  "index.plans.earnedDaily": "Returns credited daily",
  "index.plans.capitalBack": "Capital returned",
  "index.plans.capitalReinvested": "Capital reinvested",
  "index.plans.invest": "Invest",

  // Index — features
  "index.feat1.title": "Segregated funds",
  "index.feat1.text": "Client deposits are kept separate from operating funds.",
  "index.feat2.title": "Withdrawals within 24h",
  "index.feat2.text": "Every request is checked and paid out by our treasury team.",
  "index.feat3.title": "5% referral program",
  "index.feat3.text": "Earn 5% of each referral's first validated deposit, with no cap.",

  // Index — FAQ
  "index.faq.title": "Frequently asked questions",
  "index.faq1.q": "What is the minimum amount?",
  "index.faq1.a": "$50 with the Starter plan. You can run several plans in parallel.",
  "index.faq2.q": "When are my returns paid?",
  "index.faq2.a": "Every completed 24-hour period automatically credits your available balance.",
  "index.faq3.q": "How are withdrawals processed?",
  "index.faq3.a":
    "You submit a request with your address; our team verifies it and makes the payment, usually within 24 hours.",
  "index.faq4.q": "Can I lose my capital?",
  "index.faq4.a": "Markets carry risk. Only invest money you do not need in the short term.",

  // Index — CTA
  "index.cta.title": "Open your account and start your first plan today",
  "index.cta.subtitle": "No opening fees. You keep full control of your available funds.",
  "index.cta.button": "Create my account",

  // Plans
  "plans.hero.eyebrow": "Pricing",
  "plans.hero.title": "Choose the plan that fits your horizon",
  "plans.hero.subtitle":
    "Each plan applies a fixed daily return for its entire duration. The capital is returned at maturity.",
  "plans.loading": "Loading plans…",
  "plans.perDay": "per day",
  "plans.duration": "Duration: {days} days",
  "plans.min": "Minimum: {amount}",
  "plans.max": "Maximum: {amount}",
  "plans.total": "Total return: {total}%",
  "plans.capitalBack": "Capital returned",
  "plans.capitalReinvested": "Capital reinvested",
  "plans.subscribe": "Subscribe",
  "plans.disclaimer":
    "Displayed returns reflect the objectives of the strategies deployed. Past performance does not guarantee future results; an investment can lead to a partial or total loss of the capital invested.",

  // FAQ
  "faq.hero.eyebrow": "Help",
  "faq.hero.title": "Frequently asked questions",
  "faq.hero.subtitle":
    "If you can't find your answer here, our support team will respond via the contact page.",
  "faq.group1.title": "Account & security",
  "faq.g1q1.q": "Is opening an account free?",
  "faq.g1q1.a": "Yes. Creating an account, account maintenance and dashboard access are all free.",
  "faq.g1q2.q": "How is my data protected?",
  "faq.g1q2.a":
    "Your credentials are managed by an encrypted authentication service and every financial data is siloed: only you and our admin team can access it.",
  "faq.g1q3.q": "I forgot my password.",
  "faq.g1q3.a":
    "Use the “Forgot password” link on the login page: you'll receive an email to set a new password.",
  "faq.group2.title": "Deposits",
  "faq.g2q1.q": "Which deposit methods do you accept?",
  "faq.g2q1.a":
    "Bitcoin, Tether (TRC20) and Ethereum. Only the addresses shown in your member area are valid.",
  "faq.g2q2.q": "How long does it take to credit a deposit?",
  "faq.g2q2.a":
    "After you submit the transaction hash, an admin verifies the payment and credits your balance, usually within two hours.",
  "faq.g2q3.q": "What if I send on the wrong network?",
  "faq.g2q3.a":
    "Funds sent on an unsupported network are unrecoverable. Always check the network before sending.",
  "faq.group3.title": "Returns & withdrawals",
  "faq.g3q1.q": "How are returns calculated?",
  "faq.g3q1.a":
    "Each completed 24-hour period since the plan started credits the daily percentage applied to the invested amount.",
  "faq.g3q2.q": "What is the minimum withdrawal?",
  "faq.g3q2.a": "$10. The requested amount is immediately frozen on your account until approval.",
  "faq.g3q3.q": "Can a withdrawal be refused?",
  "faq.g3q3.a":
    "Yes, in case of an invalid address or suspected fraud. In that case, the frozen amount is fully returned to your available balance.",
  "faq.group4.title": "Referral program",
  "faq.g4q1.q": "How much does a referral earn?",
  "faq.g4q1.a":
    "5% of their first validated deposit, credited immediately to your available balance.",
  "faq.g4q2.q": "Is there a limit on referrals?",
  "faq.g4q2.a": "No, the program is unlimited.",

  // About
  "about.hero.eyebrow": "Who we are",
  "about.hero.title": "Clear and disciplined digital asset management",
  "about.hero.subtitle":
    "Founded in 2018, Meridian Capital brings together quantitative traders and engineers to run market strategies that are neutral to directional risk.",
  "about.b1.title": "Our mission",
  "about.b1.text":
    "Make strategies usually reserved for institutional desks accessible to individual investors, with simple rules and full tracking.",
  "about.b2.title": "Our method",
  "about.b2.text":
    "Cross-platform arbitrage, market making and short-term trend following. Each strategy is bounded by strict maximum-loss limits.",
  "about.b3.title": "Our team",
  "about.b3.text":
    "A team of 24 people split between quantitative research, treasury and client support, reachable every day of the week.",
  "about.b4.title": "Our commitments",
  "about.b4.text":
    "Segregated deposit accounts, double human validation on every withdrawal, and immediate communication in case of a market incident.",
  "about.s1": "Year founded",
  "about.s2": "Team members",
  "about.s3": "Countries represented among our clients",

  // Contact
  "contact.hero.eyebrow": "Support",
  "contact.hero.title": "Let's talk about your investment project",
  "contact.hero.subtitle":
    "A question about a deposit, a withdrawal or a plan? Write to us and an advisor will get back to you.",
  "contact.card.email": "Email",
  "contact.card.chat": "Chat",
  "contact.card.chatText": "Available from your member area",
  "contact.card.hours": "Hours",
  "contact.card.hoursText": "7 days a week, from 8am to 10pm (UTC)",
  "contact.form.name": "Full name",
  "contact.form.email": "Email",
  "contact.form.message": "Message",
  "contact.form.submit": "Send message",
  "contact.form.sending": "Sending…",
  "contact.success": "Message sent — our team will reply within 24 hours.",
  "contact.nameTooShort": "Name too short",
  "contact.emailInvalid": "Invalid email",
  "contact.messageTooShort": "Message too short",

  // Auth
  "auth.title.signup": "Open an investor account",
  "auth.title.login": "Sign in to your space",
  "auth.subtitle.signup": "Just a few details to get started.",
  "auth.subtitle.login": "Access your portfolio and your plans.",
  "auth.fullName": "Full name",
  "auth.country": "Country",
  "auth.email": "Email",
  "auth.password": "Password",
  "auth.referral": "Referral code (optional)",
  "auth.submit.signup": "Create my account",
  "auth.submit.login": "Sign in",
  "auth.loading": "Please wait…",
  "auth.toLogin": "I already have an account — sign in",
  "auth.toSignup": "No account yet — sign up",
  "auth.forgot": "Forgot password?",
  "auth.emailInvalid": "Invalid email",
  "auth.passwordMin": "Password: at least 8 characters",
  "auth.accountCreated": "Account created. You can now sign in.",
  "auth.error": "Something went wrong",
  "auth.resetPrompt": "Enter your email to reset your password",
  "auth.resetSent": "Password reset email sent.",

  // Reset password
  "reset.title": "New password",
  "reset.subtitle": "Choose a password of at least 8 characters.",
  "reset.password": "Password",
  "reset.submit": "Save",
  "reset.loading": "Updating…",
  "reset.passwordMin": "Password: at least 8 characters",
  "reset.success": "Password updated.",
  "reset.error": "Something went wrong",

  // Dashboard
  "dash.greeting": "Hello {name}",
  "dash.referral": "Referral code:",
  "dash.balance": "Available balance",
  "dash.invested": "Invested capital",
  "dash.totalEarned": "Total returns",
  "dash.referralEarned": "Referral earnings",
  "dash.investments.title": "My investments",
  "dash.investments.empty": "No investments yet.",
  "dash.investments.perDay": "{rate}%/day",
  "dash.investments.gains": "returns {amount}",
  "dash.investments.ends": "ends {date}",
  "dash.transactions.title": "Recent activity",
  "dash.transactions.empty": "No activity recorded.",
  "dash.signOut": "Sign out",

  // Transaction / status labels
  "type.deposit": "Deposit",
  "type.withdrawal": "Withdrawal",
  "type.investment": "Investment",
  "type.earning": "Return",
  "type.referral": "Referral",
  "type.capital_return": "Capital return",
  "type.adjustment": "Adjustment",
  "status.pending": "Pending",
  "status.approved": "Approved",
  "status.rejected": "Rejected",
  "status.completed": "Completed",
  "status.active": "Active",
  "status.cancelled": "Cancelled",
};

export const translations: Record<Lang, Record<string, string>> = { fr, en };

const STORAGE_KEY = "meridian-lang";

function detectInitialLang(): Lang {
  if (typeof window !== "undefined") {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "fr") return stored;
  }
  return "fr";
}

let currentLang: Lang = detectInitialLang();

export function getLang(): Lang {
  return currentLang;
}

export function setLang(lang: Lang) {
  currentLang = lang;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }
}

export function translate(key: string, params?: Params): string {
  let str = translations[currentLang][key] ?? translations.fr[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      str = str.split(`{${k}}`).join(String(v));
    }
  }
  return str;
}
