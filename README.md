# TP8 — API REST Laravel : Gestion d'une bibliothèque

Ce dossier contient le frontend et les fichiers à intégrer dans une nouvelle application Laravel.

## 1. Prérequis
- PHP compatible avec la version Laravel installée
- Composer
- MariaDB / MySQL
- Node.js facultatif
- Postman
- Git

## 2. Créer le dépôt et l'application
À partir du dossier où vous souhaitez créer le projet :

```bash
mkdir TP8-Bibliotheque
cd TP8-Bibliotheque
git init
git branch -M main
mkdir frontend
composer create-project laravel/laravel backend
```

Copier le contenu du dossier `frontend/` fourni ici dans `TP8-Bibliotheque/frontend/`.
Copier les fichiers du dossier `backend/` fourni ici dans l'application Laravel `backend/`, en respectant les chemins. Les fichiers existants non mentionnés doivent être conservés.

## 3. Configurer MariaDB
Créer une base `bibliotheque` dans phpMyAdmin, puis adapter `backend/.env` :

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=bibliotheque
DB_USERNAME=root
DB_PASSWORD=
```

Ne jamais publier `.env` sur GitHub.

## 4. Activer l'API et migrer
Dans un terminal :

```bash
cd backend
php artisan install:api
```

Si Laravel demande confirmation, accepter. Vérifier ensuite que `routes/api.php` contient les routes fournies dans ce projet (ne pas remplacer le contenu d'autres routes utiles).

```bash
php artisan config:clear
php artisan migrate
php artisan route:list --path=api
```

Pour créer deux livres avec Tinker :

```bash
php artisan tinker
```

```php
\App\Models\Livre::create(['titre' => 'Le Petit Prince', 'auteur' => 'Antoine de Saint-Exupéry', 'prix' => 85, 'quantite' => 12]);
\App\Models\Livre::create(['titre' => 'L\\'Étranger', 'auteur' => 'Albert Camus', 'prix' => 95, 'quantite' => 8]);
```

## 5. Lancer le backend et le frontend
Terminal 1 :

```bash
cd backend
php artisan serve --host=127.0.0.1 --port=8000
```

Terminal 2, depuis le dossier `frontend` :

```bash
php -m
```

Ouvrir `frontend/index.html` directement dans le navigateur ou, de préférence, avec VS Code Live Server sur `http://127.0.0.1:5500`.

Le fichier `frontend/js/app.js` utilise l'URL API `http://127.0.0.1:8000/api/livres`.
Si le port ou l'hôte du backend change, modifier `API_URL`.

## 6. CORS
Le fichier `backend/config/cors.php` fourni autorise le frontend Live Server `http://127.0.0.1:5500`.
Si Live Server utilise une autre origine, modifier `allowed_origins` avec l'adresse exacte, puis :

```bash
php artisan config:clear
```

Cette configuration est destinée au développement local.

## 7. Tests Postman
Voir le rapport PDF pour le tableau des requêtes et les statuts attendus.
En-tête commun pour les requêtes JSON :
`Accept: application/json` et `Content-Type: application/json`.

## 8. GitHub — processus demandé
Le TP exige une branche `dev`, une branche par fonctionnalité, des Pull Requests vers `dev`, puis une PR finale de `dev` vers `main`. Exemple :

```bash
git add .
git commit -m "chore: initial project structure"
git push -u origin main
git checkout -b dev
git push -u origin dev

git checkout dev
git checkout -b feature/database-livres
# réaliser migration et modèle
git add .
git commit -m "feat: create livres table and model"
git push -u origin feature/database-livres
# créer une Pull Request feature/database-livres -> dev sur GitHub, puis Merge

git checkout dev
git pull origin dev
git checkout -b feature/api-crud
# réaliser contrôleur, validations et routes
git add .
git commit -m "feat: implement books REST API"
git push -u origin feature/api-crud
# créer PR vers dev, vérifier, puis Merge

git checkout dev
git pull origin dev
git checkout -b feature/frontend-crud
# réaliser l'interface
git add .
git commit -m "feat: build library frontend"
git push -u origin feature/frontend-crud
# créer PR vers dev, vérifier, puis Merge

git checkout dev
git pull origin dev
# après tests complets : PR dev -> main, puis Merge
```

Ne déclarez pas une PR ou un test comme réalisé avant de l'avoir effectivement fait.

## 9. Sécurité
Le fichier `.env`, les mots de passe et les identifiants ne doivent pas être publiés. Ajouter `.env` au `.gitignore` (Laravel le fait normalement).
