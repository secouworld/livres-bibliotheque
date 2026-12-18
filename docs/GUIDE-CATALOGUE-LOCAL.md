# Catalogue local de bibliothèque

`examples/catalogue-local/` aide à répertorier manuellement des livres papier, e-books ou audio déjà connus de l’utilisateur. Il ne contient aucun ouvrage, ne recherche ni ne télécharge de livres et ne contourne pas de DRM.

## Démarrer

1. Ouvrir `examples/catalogue-local/index.html` dans un navigateur moderne, ou installer Python 3 depuis [python.org](https://www.python.org/downloads/).
2. Depuis la racine du dépôt, lancer `python src/main.py`.
3. Visiter `http://127.0.0.1:8000/examples/catalogue-local/` et saisir titre et auteur; l’ISBN est facultatif.
4. Le formulaire vérifie le chiffre de contrôle ISBN-10 ou ISBN-13, accepte les références sans ISBN et propose une recherche sans distinction d’accents.
5. Modifier le statut de lecture, puis exporter son catalogue en CSV si nécessaire. Les valeurs ressemblant à des formules sont neutralisées.
6. Arrêter le serveur avec `Ctrl+C`.

Le serveur écoute uniquement sur `127.0.0.1`; le prototype n’est pas destiné à être exposé sur Internet. Les entrées ne persistent pas après actualisation ou fermeture de la page.

## Contenu et licences

La fiche ne copie pas les couvertures ou textes de livres. L’ISBN identifie une édition, mais ne confère pas de droits d’accès. Vérifier la provenance, la licence et les conditions applicables avant de lire, convertir, copier ou partager un ouvrage. Le projet calibre est une référence de gestion de bibliothèque; voir [`TUTORIEL.md`](../TUTORIEL.md) et [`RESSOURCES.md`](../RESSOURCES.md).

## Vérification

Depuis la racine du dépôt : `node --test tests/catalog.test.cjs` et `python src/main.py --help`.
