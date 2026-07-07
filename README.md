# سَعْي Planner

Application web locale d'organisation et de concentration, sans compte.

## Lancer le projet

La méthode la plus simple :

1. Décompresser le dossier.
2. Ouvrir `index.html` dans Chrome, Edge ou Firefox.

Pour un comportement encore plus régulier des fonctions navigateur (plein écran, géolocalisation), on peut aussi lancer un petit serveur local depuis le dossier :

```bash
python3 -m http.server 8080
```

Puis ouvrir `http://localhost:8080`.

## Fonctionnalités principales

- Interface en trois colonnes redimensionnables.
- Bibliothèque de blocs à gauche : travail profond, travail léger, pause, temps libre et bloc personnalisé.
- Suite horaire continue au milieu, calculée depuis l'heure actuelle, sans chevauchement.
- Glisser-déposer directement dans toute la pile centrale pour ajouter ou réordonner les blocs.
- Nom libre des blocs : mathématiques, physique, lecture, etc.
- Durée simple ou rythme fractionné avec temps de travail, pause et nombre de cycles.
- Trois niveaux de sortie : libre, confirmation ou bloc protégé.
- Chronomètre toujours visible à droite.
- Pause et temps libre non interruptibles une fois lancés.
- Le bouton `+` ajoute immédiatement 5 minutes, même pendant que le chrono tourne. En pause, les raccourcis `+1 min` et `+5 min` apparaissent aussi.
- Le temps restant est modifiable directement en cliquant sur le grand affichage : `45`, `45:00`, `01:30:00` ou `1h30`.
- Passage direct au bloc suivant avec retour possible via « Revenir ».
- Travail profond ouvrant automatiquement le mode concentration.
- Mode concentration centré sur le chrono, avec cassette en bas.
- En travail profond uniquement, maintien d’Échap pendant 1,5 seconde pour quitter. Pour les autres blocs, Échap quitte immédiatement. Le bouton plein écran agit immédiatement au clic.
- Cassette Coran compacte avec lecture, avance dans la sourate, volume séparé, changement de récitateur et de sourate.
- Progression des 114 sourates : jamais commencée, en cours, lue, écoutée.
- Une sourate passe automatiquement à « En cours » dès le début de sa lecture et à « Écoutée » lorsqu'elle se termine.
- Dhikr : 100 istighfar, 100 salawat, 100 « سبحان الله وبحمده », adhkar du matin et du soir.
- Carnet de notes permanent, accessible aussi depuis le mode plein écran.
- Horaires de prière selon la position, avec calcul local de secours.
- Pause progressive de la récitation et adhan à l'heure de la prière.
- Bismillah au démarrage et véritables dou‘as en arabe avec traduction entre les blocs.
- Thème sombre cosy et thème clair, avec animation légère de braises montantes en arrière-plan.
- Sauvegarde automatique dans `localStorage`, sans compte ni base de données.

## Données et connexion

Le planning, les notes, le dhikr, la progression du Coran, le thème et les réglages sont enregistrés uniquement dans le navigateur de l'appareil.

Le cœur de l'application fonctionne localement. Une connexion est nécessaire pour écouter les récitations et l'adhan distants. Les horaires de prière disposent d'un calcul local de secours si l'API n'est pas joignable.

## Fichiers

- `index.html` : structure de l'application.
- `styles.css` : direction artistique et responsive desktop.
- `app.js` : blocs, minuteur, audio, Coran, dhikr, notes, prières et sauvegarde.

## Sources audio

- Récitations : MP3Quran, avec Mahmoud Khalil Al-Hussary, Abdul Basit Abdus-Samad et Mohamed Siddiq Al-Minshawi.
- Adhan : Rabih Ibn Darah Al Jazairi, « Adane El Jazair », diffusé via Assabile. Le volume démarre doucement et un bouton flottant permet de l’arrêter immédiatement dans tous les modes.

## Remarque sur le plein écran

Le navigateur garde toujours le contrôle de sa propre touche Échap. Le projet combine donc le plein écran natif et un mode concentration interne : un appui bref peut quitter le plein écran natif, mais la scène de concentration reste affichée jusqu'au maintien demandé.

- Le temps restant se modifie dans un petit champ temporaire qui apparaît au clic ; le grand chrono et ses deux-points restent affichés.
