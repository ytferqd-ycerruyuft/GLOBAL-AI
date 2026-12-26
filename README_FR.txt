GLOBAL AI — Edition Chromebook (application web progressive)

CE QUE CONTIENT CE DOSSIER
- Interface adaptée aux Chromebook et téléphones.
- Manifest et service worker pour installation PWA.
- Serveur Node.js qui sert l'application et relaie les demandes au fournisseur IA.
- Mode démonstration si aucun service IA n'est configuré.

IMPORTANT : CE ZIP N'EST PAS ENCORE UNE APPLICATION PUBLIQUE INSTALLABLE
Pour installer comme une application sur Chromebook, le site doit d'abord être publié sur une adresse HTTPS.
Le fichier ZIP seul ne peut pas être scanné par QR code ni installé directement comme une application ChromeOS.

PUBLICATION
Le projet est préparé pour Render :
1. Un administrateur/adulte crée un dépôt privé ou public dans GitHub et y ajoute ces fichiers.
2. Sur Render, crée un nouveau service Web depuis le dépôt et utilise render.yaml.
3. Pour activer une vraie IA, un administrateur doit configurer côté serveur AI_API_URL, AI_API_KEY et AI_MODEL avec un fournisseur compatible OpenAI. Ne mets JAMAIS une clé API dans le navigateur, dans ce ZIP ou dans un message.
4. Une fois le site publié en HTTPS, ouvre son adresse dans Chrome sur le Chromebook.
5. Dans Chrome, menu ⋮ > Enregistrer et partager / Installer la page en tant qu'application (le libellé peut varier).

SÉCURITÉ ET LIMITES
- Le mode démo n'est pas une vraie IA.
- La clé d'API, si utilisée, doit rester dans les variables secrètes du serveur.
- Les services IA en ligne peuvent être payants et soumis à des conditions d'âge. Demande à un parent/tuteur de gérer tout compte ou paiement.
- Le choix du pays est manuel. Pas de détection automatique fiable des lois.
- Le catalogue donne des liens vers des sources officielles, mais pas de recherche juridique automatique.
- Ne publie pas de données personnelles. Ne considère pas les réponses comme un avis juridique ou médical.
