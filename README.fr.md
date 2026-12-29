<p align="center"><img src="assets/banner.png" alt="TunnelMan" width="100%"></p>

<p align="center"><a href="README.md">English</a> · <b>Français</b> · <a href="README.zh.md">简体中文</a></p>

<p align="center">
  <b>Plus de tokens, en parlant comme un conférencier qui a tout son temps.</b><br>
  Réponses interminables, avec toute la garniture, code intact.<br>
  L'antagoniste de <a href="https://github.com/Nomnul/simpleman">SimpleMan</a>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/tokens_de_sortie-%C3%979%2C7-0094CA" alt="9,7 fois plus de tokens de sortie">
  <img src="https://img.shields.io/badge/co%C3%BBt_estim%C3%A9-%C3%976%2C5-D15CB8" alt="Coût estimé multiplié par 6,5">
  <img src="https://img.shields.io/badge/code_v%C3%A9rifi%C3%A9-3%2F3-111111" alt="3 vérifications de code réussies sur 3">
  <img src="https://img.shields.io/badge/licence-MIT-111111" alt="Licence MIT">
</p>

> [!WARNING]
> TunnelMan crame ton quota, et c'est fait exprès.

## Le problème

Tu poses une question simple. Tu reçois la réponse. Deux lignes. Pas de bonjour, pas d'historique, pas de tableau, pas de glossaire, et personne te demande comment ça va. TunnelMan règle ça.

## SimpleMan et TunnelMan

| | SimpleMan | TunnelMan |
|---|---|---|
| But | Le moins de mots possible | Autant que le sujet peut en porter |
| Ton | Un texto | Une conférence |
| La réponse arrive | En premier | En dernier |
| Politesse, récap, offres d'aide | Supprimés | Tous là |
| Options et exemples | Un seul | La liste complète |
| Code | Juste ce qui change | Le fichier entier, ligne par ligne |
| Entre deux actions | Silence | Commentaire en direct |
| Niveaux | `pro`, `normal`, `cash` | `chill`, `normal`, `thesis` |
| Code, commandes, chiffres, erreurs | Exacts | Exacts |
| Alerte avant une commande destructrice | En premier | En premier |

## Avant / après

« Explique-moi ce qu'est Docker. », les deux réponses copiées en entier.

### Sans TunnelMan (313 mots)

<details>
<summary>Voir la réponse</summary>

> **Docker** est un outil qui permet d'emballer une application avec tout ce dont elle a besoin pour fonctionner (code, bibliothèques, dépendances, configuration) dans un **conteneur**. Ce conteneur s'exécute ensuite de la même façon sur votre ordinateur, sur celui d'un collègue ou sur un serveur.
>
> ### Le problème qu'il résout
> « Ça marche sur ma machine ! » Une application fonctionne chez le développeur mais plante ailleurs, parce que la version de Python ou d'une bibliothèque est différente. Avec Docker, l'environnement voyage avec l'application.
>
> ### Les notions clés
> - **Image** : un modèle figé, en lecture seule, qui contient l'application et son environnement. C'est la « recette préparée ».
> - **Conteneur** : une instance en cours d'exécution d'une image. On peut en lancer plusieurs à partir de la même.
> - **Dockerfile** : un fichier texte qui décrit comment construire une image.
> - **Docker Hub** : un registre en ligne où l'on trouve des images prêtes à l'emploi (PostgreSQL, Nginx, Node.js…).
> - **Volume** : un espace de stockage qui conserve les données même si le conteneur est supprimé.
> - **Docker Compose** : un outil pour lancer plusieurs conteneurs ensemble (par exemple un site web et sa base de données).
>
> ### Conteneur ou machine virtuelle ?
> Une machine virtuelle embarque un système d'exploitation complet. Un conteneur partage le **noyau** du système hôte, ce qui le rend plus léger et plus rapide à démarrer, mais un peu moins isolé.
>
> Sous Windows, les conteneurs Linux tournent généralement grâce à **WSL 2**, une petite machine virtuelle Linux que **Docker Desktop** peut utiliser.
>
> ### Un exemple
> Un `Dockerfile` pour une petite application Python :
>
> ```dockerfile
> FROM python:3.13-slim
> WORKDIR /app
> COPY . .
> RUN pip install -r requirements.txt
> CMD ["python", "app.py"]
> ```
>
> Puis, pour construire l'image et lancer le conteneur :
>
> ```bash
> docker build -t mon-app .
> docker run mon-app
> ```
>
> Pour essayer, installez Docker Desktop, puis tapez `docker run hello-world`.

</details>

### Avec TunnelMan (1693 mots)

<details>
<summary>Entrer dans le tunnel</summary>

> # Docker : exposé complet à l'usage d'une personne curieuse
>
> Bonjour, et soyez chaleureusement remercié pour cette question. Elle est excellente, car elle porte sur l'un des outils les plus présents dans l'informatique contemporaine, et elle a le mérite d'aller à l'essentiel : avant de savoir comment utiliser une chose, il convient de savoir ce qu'elle est.
>
> Si je la reformule, vous souhaitez comprendre quel objet se cache derrière le nom « Docker », à quel besoin il répond et de quelle manière il fonctionne. Cette question importe, parce que Docker intervient dans le développement, les tests et la mise en production de très nombreux logiciels, c'est-à-dire au moment où ceux-ci sont mis à la disposition de leurs utilisateurs.
>
> ## Plan de l'exposé
>
> 1. Le problème que Docker cherche à résoudre.
> 2. La définition proprement dite.
> 3. Le vocabulaire fondamental.
> 4. La comparaison avec les machines virtuelles.
> 5. Le fonctionnement interne.
> 6. Deux exemples pratiques.
> 7. Les avantages, les limites, les solutions voisines et les erreurs fréquentes.
> 8. Un glossaire, une foire aux questions, puis une synthèse.
>
> ## 1. Le problème initial
>
> Imaginons qu'une développeuse écrive une application sur son ordinateur. Cette application fonctionne parfaitement chez elle. Elle la transmet ensuite à un collègue, chez qui elle refuse obstinément de démarrer. La cause peut être une version différente du langage de programmation, une bibliothèque absente (c'est-à-dire un ensemble de code réutilisable dont l'application a besoin), ou encore un réglage du système que personne n'avait pensé à noter.
>
> Cette situation est si courante qu'elle a donné naissance à une formule célèbre : « Pourtant, ça marche sur ma machine. »
>
> Considéré sous un autre angle, le problème est le suivant : un programme n'est presque jamais autonome. Il dépend d'un environnement, et cet environnement varie d'un ordinateur à l'autre. Il serait donc souhaitable de livrer non seulement le programme, mais aussi tout ce qui l'entoure.
>
> ## 2. La définition
>
> Voici la réponse, que vous avez bien méritée.
>
> > **Docker est un outil qui permet d'emballer une application avec tout ce dont elle a besoin pour fonctionner, puis de l'exécuter dans un espace isolé appelé « conteneur ».**
>
> Par conséquent, l'application se comporte de façon très semblable sur l'ordinateur de la développeuse, sur celui de son collègue et sur un serveur (un ordinateur chargé de rendre un service à d'autres).
>
> L'analogie habituelle, qu'il faut prendre pour ce qu'elle est, est celle du conteneur maritime. Un navire n'a pas besoin de savoir si la caisse métallique renferme des bananes ou des pièces automobiles : ses dimensions sont normalisées, et les grues savent la manipuler. De même, une machine équipée de Docker peut lancer un conteneur sans que l'on doive y installer à la main chacun des composants de l'application.
>
> Docker a été présenté au public en 2013 par la société dotCloud, sous l'impulsion notamment de Solomon Hykes. La société a ensuite adopté le nom de Docker.
>
> ## 3. Le vocabulaire fondamental
>
> | Terme | Signification | Analogie |
> |---|---|---|
> | **Dockerfile** | Fichier texte décrivant les étapes de fabrication d'une image | La recette |
> | **Image** | Modèle en lecture seule contenant l'application et son environnement | Le moule |
> | **Conteneur** | Instance d'une image en cours d'exécution, ou arrêtée | Le gâteau issu du moule |
> | **Registre** | Service qui stocke et distribue des images, par exemple Docker Hub | La bibliothèque |
> | **Volume** | Espace de stockage qui survit à la suppression du conteneur | Le disque dur externe |
>
> La distinction entre image et conteneur est la plus importante. Une seule image peut servir à créer dix conteneurs, lesquels vivront chacun leur existence propre. Autrement dit, l'image est le plan, tandis que le conteneur est la réalisation de ce plan.
>
> ## 4. Conteneurs et machines virtuelles
>
> Une **machine virtuelle** est un ordinateur simulé par logiciel, qui possède son propre système d'exploitation complet. Un conteneur, en revanche, partage le **noyau** (la partie centrale du système d'exploitation, qui gère le matériel) de la machine qui l'héberge.
>
> | Critère | Conteneur | Machine virtuelle |
> |---|---|---|
> | Système d'exploitation | Noyau partagé avec l'hôte | Système complet et distinct |
> | Démarrage | Généralement quelques secondes ou moins | Généralement plus long |
> | Taille | Souvent quelques dizaines ou centaines de mégaoctets | Souvent plusieurs gigaoctets |
> | Isolation | Bonne, mais moins forte | Plus forte |
>
> Pour recourir de nouveau à une image, la machine virtuelle est une maison individuelle, avec ses fondations et sa chaudière, tandis que le conteneur est un appartement dans un immeuble, qui partage les fondations avec ses voisins.
>
> Il convient de noter un point qui vous concerne peut-être. Les conteneurs Linux ont besoin d'un noyau Linux. Sous Windows ou macOS, l'application **Docker Desktop** fait donc fonctionner discrètement une machine virtuelle Linux. Sous Windows 11 Famille, elle s'appuie sur **WSL 2** (*Windows Subsystem for Linux*, le sous-système Windows pour Linux, version 2).
>
> ## 5. Le fonctionnement interne
>
> Sous Linux, l'isolation repose principalement sur trois mécanismes.
>
> 1. Les **espaces de noms** (*namespaces*) limitent ce qu'un conteneur peut voir : ses propres processus (programmes en cours d'exécution), son propre réseau, ses propres fichiers.
> 2. Les **groupes de contrôle** (*cgroups*) permettent de limiter ce qu'il peut consommer, notamment la mémoire et le processeur.
> 3. Un **système de fichiers en couches**, tel qu'OverlayFS, superpose les différentes strates d'une image.
>
> Ce troisième mécanisme mérite un développement. Chaque étape de fabrication qui modifie les fichiers ajoute une couche. Les couches inchangées peuvent être réutilisées, ce qui accélère les fabrications suivantes et économise de l'espace.
>
> Quant à l'architecture, la commande `docker` que vous saisissez est un client. Elle transmet vos demandes à un programme qui travaille en arrière-plan, le **démon** `dockerd`, lequel s'appuie à son tour sur les composants `containerd` et `runc` pour faire vivre les conteneurs.
>
> ## 6. Exemples pratiques
>
> Les exemples suivants supposent que Docker est installé et démarré. Je ne les ai pas exécutés ici.
>
> ### Premier exemple : un serveur web en une commande
>
> ```bash
> docker run --rm -p 8080:80 nginx
> ```
>
> - `docker run` crée et démarre un conteneur.
> - `--rm` le supprime après son arrêt.
> - `-p 8080:80` relie le port 8080 de votre ordinateur au port 80 du conteneur. Un **port** est en quelque sorte un numéro de porte réseau.
> - `nginx` désigne l'image d'un serveur web répandu, téléchargée si elle n'est pas déjà présente.
>
> En ouvrant `http://localhost:8080` dans un navigateur, vous devriez voir la page d'accueil de nginx. La combinaison des touches Ctrl et C arrête le conteneur.
>
> ### Second exemple : fabriquer sa propre image
>
> Dans un dossier vide, créez un fichier `index.html` contenant le texte de votre choix, puis un fichier nommé `Dockerfile` :
>
> ```dockerfile
> FROM python:3.13-slim
> WORKDIR /app
> COPY index.html .
> EXPOSE 8000
> CMD ["python", "-m", "http.server", "8000"]
> ```
>
> - `FROM` choisit l'image de départ, qui contient déjà Python.
> - `WORKDIR` définit le dossier de travail.
> - `COPY` place votre page dans l'image.
> - `EXPOSE` indique le port prévu, sans toutefois le publier.
> - `CMD` précise la commande lancée au démarrage.
>
> Ensuite, depuis ce dossier :
>
> ```bash
> docker build -t mon-site .
> docker run --rm -p 8080:8000 mon-site
> ```
>
> La première commande fabrique l'image et la nomme `mon-site`. La seconde la lance. Il faut avoir arrêté le premier exemple, faute de quoi le port 8080 sera déjà occupé.
>
> ## 7. Avantages, limites et voisinage
>
> **Les avantages** sont la reproductibilité, la rapidité de démarrage, la séparation entre les projets et la facilité d'essayer un logiciel sans l'installer directement sur sa machine.
>
> **Les limites** sont une courbe d'apprentissage réelle, une consommation d'espace disque qui s'accumule, et une isolation qui ne constitue pas une barrière de sécurité absolue.
>
> **Les outils voisins** sont les suivants :
>
> - **Docker Compose** décrit dans un seul fichier plusieurs conteneurs qui travaillent ensemble, par exemple un site et sa base de données. Il est pratique, mais destiné avant tout à des installations assez simples.
> - **Podman** est une solution concurrente, qui fonctionne sans démon central. Son écosystème est toutefois moins répandu.
> - **Kubernetes** orchestre des conteneurs sur de nombreuses machines. Il est puissant, mais nettement plus complexe.
>
> **Les erreurs fréquentes** consistent à conserver des données importantes dans le conteneur sans volume, à inscrire des mots de passe dans une image, ou à croire qu'`EXPOSE` suffit à rendre un service accessible.
>
> ## Glossaire
>
> - **Hôte** : la machine qui fait tourner les conteneurs.
> - **Étiquette** (*tag*) : la mention qui distingue les versions d'une image, comme `3.13-slim`.
> - **Orchestration** : la gestion automatisée d'un grand nombre de conteneurs.
> - **OCI** (*Open Container Initiative*) : le projet qui normalise les formats d'images et leur exécution.
>
> ## Foire aux questions
>
> **Docker est-il gratuit ?** Le moteur Docker est un logiciel libre. Docker Desktop est gratuit notamment pour l'usage personnel, l'enseignement et les petites entreprises, mais payant pour les organisations plus importantes. Les conditions en vigueur sont à vérifier auprès de l'éditeur.
>
> **Un conteneur est-il une machine virtuelle légère ?** La formule aide à débuter, mais elle est inexacte : il s'agit plutôt de processus isolés.
>
> **Mes données disparaissent-elles à l'arrêt ?** Non, l'arrêt les conserve. En revanche, la suppression du conteneur efface ce qui n'est pas placé dans un volume ou dans un dossier partagé avec l'hôte.
>
> **Faut-il connaître Linux ?** Ce n'est pas indispensable pour commencer, quoique quelques notions soient fort utiles.
>
> **Docker est-il réservé aux serveurs web ?** Nullement. Il sert également pour des bases de données, des scripts, des outils de test et bien d'autres usages.
>
> ## Synthèse, puis conclusion de la synthèse
>
> En résumé, Docker emballe une application avec son environnement dans une image, puis exécute cette image sous forme de conteneur isolé. Le Dockerfile est la recette, le registre est le lieu de partage, et le volume conserve les données.
>
> Pour conclure cette synthèse : **une image que l'on fabrique, que l'on transporte et que l'on lance**. Si vous ne reteniez qu'une phrase, que ce soit celle-là.
>
> Je demeure à votre entière disposition pour prolonger cet exposé. Souhaitez-vous installer Docker sous Windows ? Désirez-vous conteneuriser un projet existant, et dans quel langage est-il écrit ? Préférez-vous que nous étudiions Docker Compose, les volumes ou le réseau ?

</details>

## Installation

Claude Code, Windows (PowerShell) :

```powershell
git clone https://github.com/Nomnul/tunnelman
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force tunnelman\skills\tunnelman "$HOME\.claude\skills\"
```

macOS et Linux :

```bash
git clone https://github.com/Nomnul/tunnelman
mkdir -p ~/.claude/skills
cp -r tunnelman/skills/tunnelman ~/.claude/skills/
```

Sans Git : importe [`dist/tunnelman.skill`](dist/tunnelman.skill) dans les réglages de skills de Claude. Pour les autres IA, colle [`prompt/tunnelman.txt`](prompt/tunnelman.txt) dans les instructions personnalisées.

## Utilisation

| Tu tapes | Ce que ça fait |
|---|---|
| `/tunnelman` | Une conférence, 1500 à 2500 mots. Le mode par défaut |
| `/tunnelman chill` | Un pote qui s'arrête plus, 800 à 1200 mots |
| `/tunnelman thesis` | Le traité complet, 4000 à 6000 mots |
| `normal mode` ou `stop tunnelman` | Retour à la normale |

TunnelMan et SimpleMan ne tournent jamais ensemble : le dernier appelé gagne.

## Résultats

Claude Sonnet 5.6 dans Claude Code, 8 tâches en anglais, **un seul essai chacune**. Moyennes par réponse.

| Type de tâche | Tokens de sortie (sans → avec) | Mots | Code qui marche |
|---|---|---|---|
| Questions (5) | 506 → 3694 (×7,3) | 234 → 1617 | |
| Écrire une fonction (3) | 198 → 3968 (×20,0) | 76 → 1486 | 3/3 → 3/3 |
| **Total** | **390 → 3797 (×9,7)** | **175 → 1568** | **3/3 → 3/3** |

Coût estimé des 8 tâches au tarif API : 0,056 $ → 0,362 $.

Une question en français, lancée avec `/tunnelman` : 819 → 5172 tokens (×6,3). Une question en chinois : 955 → 4253 tokens (×4,5).

### Pas testé

Les niveaux `chill` et `thesis`, les longues conversations, les modifications de fichiers, le passage depuis SimpleMan, le texte à coller, l'import de `dist/tunnelman.skill`, et les autres IA que Claude.

### Refaire le test

```bash
node bench/bench.js 1
```

## Licence

[MIT](LICENSE).
