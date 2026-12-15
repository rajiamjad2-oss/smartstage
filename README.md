# SmartStage

**Nom et prénom — RAJI AMJAD**  
Bachelor 2IADS · M117 Architecture Web pour IA · EST Béni Mellal

SmartStage permet de rechercher des stages par titre et par ville, de consulter leurs détails et de gérer les offres depuis React.

## Architecture

```mermaid
flowchart LR
  React["React + Tailwind CSS"] <-->|HTTP / JSON| Controller[StagesController]
  Controller <--> Service[StagesService]
  Service <--> Prisma[PrismaService]
  Prisma <--> DB[(MySQL · stages)]
```

## Installation

Utiliser Node.js 22 LTS (22.12 ou ultérieur), pnpm 10 et MySQL ou MariaDB avec XAMPP. Démarrer MySQL et Apache pour accéder à phpMyAdmin.

1. Dans phpMyAdmin, créer une base vide nommée `smartstage` avec un encodage `utf8mb4`.
2. Depuis la racine du dépôt, préparer le backend dans PowerShell.

```powershell
cd backend
pnpm install --frozen-lockfile
Copy-Item .env.example .env
```

3. Renseigner la connexion MySQL locale dans `.env`. Encoder les caractères spéciaux du mot de passe dans l’URL. Synchroniser ensuite le modèle Prisma et générer le client.

```powershell
pnpm exec prisma db push
pnpm exec prisma generate
```

4. Dans phpMyAdmin, sélectionner la base et vérifier les colonnes de la table `stages`. Pour une table vide, importer [les cinq offres initiales](backend/prisma/offres.sql). Exécuter [les trois consultations SQL](backend/prisma/consultation.sql) pour obtenir la liste, le stage 1 et les deux offres de Rabat.
5. Lancer NestJS dans le terminal du backend.

```powershell
pnpm run dev
```

6. Dans un second terminal ouvert à la racine, démarrer React.

```powershell
cd frontend
pnpm install --frozen-lockfile
pnpm run dev
```

Ouvrir http://localhost:5173. L’API écoute sur http://localhost:3000. Pour changer ces adresses, configurer `VITE_API_URL` côté frontend et `FRONTEND_ORIGIN` et `PORT` côté backend.

## Routes REST

| Méthode | Chemin | Opération |
| --- | --- | --- |
| GET | /stages | Liste par identifiant croissant |
| GET | /stages/:id | Détails |
| GET | /stages/ville/:ville | Filtrage par ville |
| POST | /stages | Ajouter les six champs texte |
| PATCH | /stages/:id | Modifier un ou plusieurs champs |
| DELETE | /stages/:id | Supprimer une offre |

Pour tester un ajout, envoyer un corps JSON avec `titre`, `entreprise`, `ville`, `domaine`, `duree` et `description`. L’identifiant est attribué par MySQL. Une saisie invalide renvoie HTTP 400 et une offre absente renvoie HTTP 404.

## Captures

**Avant l’ajout**, SmartStage affiche les cinq offres initiales.

![Accueil de SmartStage avec les cinq offres](docs/offres-avant.png)

**Après l’ajout du stage MLOps**, le compteur passe à six et la nouvelle offre apparaît dans la liste.

![Six offres affichées, dont le stage MLOps à Béni Mellal](docs/offres-apres.png)

![Détails d’une offre sur mobile](docs/details-mobile.png)
