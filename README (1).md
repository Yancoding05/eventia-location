# Eventia Location – Laboratoire 1

## Membres de l'équipe

| Nom | Responsabilité |
|------|----------------|
| **Yan** | Service Client |
| **Wilfried** | Service Équipement |
| **Ghita** | Service Notification |
| **Mouhsin** | Service Réservation et intégration finale |

---

# Description du projet

Eventia Location est une application web permettant de gérer la location de matériel événementiel.

Le frontend React est fourni par l'enseignant et ne doit pas être modifié.

Notre travail consiste à développer les **quatre microservices** en **Node.js, Express et MongoDB**.

---

# Architecture

```text
                React Frontend
                     │
      ┌──────────────┼──────────────┐
      │              │              │
      ▼              ▼              ▼
 Service Client  Service Équipement  Service Réservation
                                        │
                                        ▼
                              Service Notification
```

Chaque service possède :
- son propre serveur Express;
- sa propre base MongoDB;
- ses modèles;
- ses contrôleurs;
- ses services;
- ses repositories;
- ses routes REST.

---

# Répartition des tâches

## 1. Yan — Service Client

Responsabilités :
- modèle Client;
- CRUD complet;
- validation du courriel unique;
- routes REST;
- tests Postman.

Routes :

- GET /api/clients
- GET /api/clients/:id
- POST /api/clients
- PUT /api/clients/:id
- DELETE /api/clients/:id

---

## 2. Wilfried — Service Équipement

Responsabilités :
- gestion du matériel;
- disponibilité;
- réservation de quantité;
- remise en inventaire;
- tests.

Routes :

- GET /api/equipements
- GET /api/equipements/:id
- POST /api/equipements
- PUT /api/equipements/:id
- PUT /api/equipements/:id/reserve
- PUT /api/equipements/:id/release
- DELETE /api/equipements/:id

---

## 3. Ghita — Service Notification

Responsabilités :
- création des notifications;
- affichage des notifications;
- tri de la plus récente à la plus ancienne.

Routes :

- GET /api/notifications
- POST /api/notifications

---

## 4. Mouhsin — Service Réservation

Responsabilités :
- création des réservations;
- validation métier;
- calcul du prix;
- appels REST vers les autres services;
- annulation;
- intégration finale.

Routes :

- GET /api/reservations
- POST /api/reservations
- PUT /api/reservations/:id/cancel

---

# Déroulement du projet

## Phase 1
- Lire l'énoncé
- Identifier les exigences fonctionnelles
- Rédiger les User Stories
- Réaliser les diagrammes UML

## Phase 2
Créer le dépôt GitHub

Branches :

- main
- develop
- feature/client-service
- feature/equipment-service
- feature/notification-service
- feature/reservation-service
- docs/analyse-conception

## Phase 3

Chaque membre développe son service sur sa branche.

## Phase 4

Créer des Pull Requests vers develop.

## Phase 5

Fusionner develop vers main après validation.

---

# Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- React (fourni)
- Axios
- Git
- GitHub

---

# Structure du projet

```text
eventia-location/

client-service/
equipment-service/
notification-service/
reservation-service/
frontend/
docs/
```

---

# Règles Git

- Aucun push direct sur main.
- Travail sur une branche feature.
- Commits fréquents et explicites.
- Pull Request obligatoire.
- Relecture par un autre membre avant fusion.

---

# Tests à effectuer

- CRUD Client
- CRUD Équipement
- Création d'une réservation
- Annulation d'une réservation
- Création automatique des notifications
- Vérification de l'intégration avec React

---

# Objectif final

Obtenir une application complète permettant :

- la gestion des clients;
- la gestion des équipements;
- la gestion des réservations;
- la gestion des notifications;
- l'intégration des quatre microservices avec le frontend React.
