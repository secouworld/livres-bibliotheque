# livres-bibliotheque

🟦 **Catégorie :** Logiciel  
📁 **Secteur :** Nouvelles catégories — Livres  
🔗 **Lien :** https://github.com/secouworld/livres-bibliotheque

## Catalogue personnel hors ligne

`examples/catalogue-local/` permet d’enregistrer manuellement des références papier, e-book et audio, de rechercher sans distinction d’accents, de suivre l’état de lecture et d’exporter un CSV. Le vérificateur ISBN-10/ISBN-13 contrôle le chiffre de validation; l’ISBN reste facultatif.

Ouvrir `examples/catalogue-local/index.html` directement ou lancer `python src/main.py` depuis la racine, puis visiter `http://127.0.0.1:8000/examples/catalogue-local/`. Le serveur local n’écoute que sur `127.0.0.1`. Voir [`docs/GUIDE-CATALOGUE-LOCAL.md`](docs/GUIDE-CATALOGUE-LOCAL.md).

Les données sont temporaires et l’outil ne recherche, ne télécharge ni ne fournit aucun livre. Il ne contourne pas les DRM; l’ISBN n’accorde aucun droit d’accès.

## Guides et ressources

- [Organiser une bibliothèque avec calibre](TUTORIEL.md)
- [Fiche de lecture et de droits](docs/fiche-lecture.md)
- [Ressources open source](RESSOURCES.md)
- [Tests du catalogue](tests/catalog.test.cjs)

Suivi central : https://github.com/secouworld/github-sync/blob/main/GITHUB_PROJECTS_SYNC.md
