<p align="center"><img src="assets/banner.png" alt="TunnelMan" width="100%"></p>

<p align="center"><a href="README.md">English</a> · <b>Français</b></p>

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

### Avec TunnelMan (1644 mots)

<details>
<summary>Entrer dans le tunnel</summary>

> # Docker : exposé complet, du problème jusqu'à la solution
>
> Bonjour, et soyez chaleureusement remercié pour cette excellente question. Elle est courte, directe, et elle ouvre pourtant la porte à l'un des sujets les plus structurants de l'informatique contemporaine.
>
> Si je la reformule, vous souhaitez savoir ce qu'est cet outil dont les développeurs parlent si souvent, à quoi il sert, et par quel mécanisme il rend les services qu'on lui attribue. Cette interrogation est importante, car Docker intervient aujourd'hui dans le développement, les tests et le déploiement d'un très grand nombre d'applications.
>
> ## Plan de l'exposé
>
> 1. Le problème que Docker cherche à résoudre
> 2. Les notions fondamentales
> 3. La différence avec une machine virtuelle
> 4. Le fonctionnement sous le capot
> 5. Deux exemples détaillés
> 6. Les alternatives et les erreurs fréquentes
> 7. Une foire aux questions et un glossaire
> 8. La réponse proprement dite, suivie de sa conclusion
>
> ---
>
> ## 1. Le problème initial
>
> Il convient de commencer par une situation bien connue. Une personne écrit un programme sur son ordinateur, où celui-ci fonctionne parfaitement. Elle le transmet ensuite à un collègue, ou l'installe sur un serveur (c'est-à-dire un ordinateur chargé de fournir un service à d'autres ordinateurs), et le programme refuse de démarrer. La célèbre phrase « pourtant, cela fonctionne sur ma machine » est alors prononcée.
>
> La cause tient généralement à l'environnement, à savoir l'ensemble des éléments qui entourent le programme : la version du langage utilisé, les bibliothèques installées (des morceaux de code réutilisables, écrits par d'autres), les réglages du système d'exploitation ou encore certaines variables de configuration. Il suffit qu'un seul de ces éléments diffère pour que le comportement change.
>
> Autrement dit, le programme ne voyage jamais seul. L'idée de Docker consiste précisément à faire voyager le programme **avec** son environnement, de manière à ce que ce qui a été préparé à un endroit puisse être reproduit à un autre.
>
> ## 2. Les notions fondamentales
>
> Trois mots reviennent sans cesse, et il est indispensable de les distinguer.
>
> **L'image** est un modèle figé, en lecture seule, qui contient le programme, ses dépendances (tout ce dont il a besoin pour fonctionner) et les instructions de démarrage. Par analogie, il s'agit d'une recette accompagnée de tous ses ingrédients soigneusement emballés.
>
> **Le conteneur** est une instance en cours d'exécution, ou arrêtée, de cette image. Pour poursuivre l'analogie, c'est le plat effectivement préparé. Une même image permet de créer un, dix ou cent conteneurs.
>
> **Le Dockerfile** est un fichier texte qui décrit, étape par étape, la manière de construire une image. Son grand mérite est que la préparation de l'environnement devient écrite, relisible et partageable, au lieu de reposer sur la mémoire d'une personne.
>
> À ces trois notions s'ajoute **le registre**, un entrepôt où l'on dépose et récupère des images. Le plus connu se nomme Docker Hub.
>
> | Notion | Rôle | Analogie |
> |---|---|---|
> | Dockerfile | Décrire la construction | La recette écrite |
> | Image | Conserver le résultat figé | Le kit d'ingrédients emballé |
> | Conteneur | Exécuter | Le plat servi |
> | Registre | Stocker et distribuer | L'entrepôt |
>
> ## 3. Conteneur et machine virtuelle
>
> Une confusion très répandue consiste à considérer le conteneur comme une petite machine virtuelle. Il est donc nécessaire de s'arrêter sur ce point.
>
> Une **machine virtuelle** est un ordinateur simulé par logiciel. Elle embarque son propre système d'exploitation complet, y compris son propre **noyau** (la partie centrale du système, qui dialogue avec le matériel et répartit les ressources).
>
> Un **conteneur**, en revanche, n'embarque pas de noyau : il partage celui de la machine qui l'héberge, tout en étant isolé des autres processus (les programmes en cours d'exécution).
>
> | Critère | Conteneur | Machine virtuelle |
> |---|---|---|
> | Noyau | Partagé avec l'hôte | Propre à chaque machine |
> | Démarrage | Généralement très rapide | Généralement plus lent |
> | Taille | Souvent modeste | Souvent importante |
> | Isolation | Bonne, mais moins forte | Plus forte |
> | Usage typique | Applications et services | Systèmes complets |
>
> Par analogie, les machines virtuelles sont des maisons individuelles, chacune avec ses fondations, tandis que les conteneurs sont les appartements d'un même immeuble, qui partagent les fondations mais disposent chacun d'une porte fermée.
>
> Il faut toutefois préciser un détail qui vous concerne si vous utilisez Windows. Les conteneurs Linux ont besoin d'un noyau Linux. Docker Desktop, l'application destinée aux postes de travail, fait donc fonctionner sous Windows un environnement Linux virtualisé, le plus souvent au moyen de WSL 2 (*Windows Subsystem for Linux*, ou sous-système Windows pour Linux, deuxième version). Les deux technologies se complètent ainsi au lieu de s'opposer.
>
> ## 4. Le fonctionnement sous le capot
>
> L'isolation des conteneurs n'a rien de magique. Elle s'appuie sur des mécanismes du noyau Linux.
>
> - Les **espaces de noms** (*namespaces*) limitent ce qu'un conteneur peut *voir* : ses processus, son réseau, son arborescence de fichiers.
> - Les **groupes de contrôle** (*cgroups*, abréviation de *control groups*) permettent de limiter ce qu'un conteneur peut *consommer*, par exemple en mémoire ou en temps de processeur.
> - Le **système de fichiers en couches** permet de composer une image par strates successives. Une couche identique peut être partagée entre plusieurs images, ce qui économise de l'espace et du temps.
>
> Il faut également noter que Docker suit une architecture de type client et serveur. La commande `docker` que l'on saisit est le **client**. Elle transmet les demandes à un **démon** (un programme qui travaille en arrière-plan), nommé `dockerd`, lequel s'appuie à son tour sur `containerd` et `runc` pour créer et exécuter les conteneurs.
>
> ## 5. Deux exemples détaillés
>
> ### Premier exemple : lancer un serveur web
>
> ```bash
> docker run -d -p 8080:80 --name mon-site nginx
> ```
>
> Examinons chaque élément :
>
> 1. `docker run` crée un conteneur et le démarre.
> 2. `-d` (pour *detached*) le fait tourner en arrière-plan.
> 3. `-p 8080:80` relie le port 8080 de votre machine au port 80 du conteneur (un port étant une sorte de numéro de porte réseau).
> 4. `--name mon-site` donne au conteneur un nom lisible.
> 5. `nginx` désigne l'image utilisée, celle d'un serveur web très répandu, téléchargée si elle est absente.
>
> En ouvrant ensuite `http://localhost:8080` dans un navigateur, vous devriez voir la page d'accueil de nginx.
>
> ### Second exemple : construire sa propre image
>
> Supposons un fichier `app.py` qui ne fait appel à aucune bibliothèque externe. Voici un Dockerfile complet :
>
> ```dockerfile
> FROM python:3.13-slim
> WORKDIR /app
> COPY app.py .
> CMD ["python", "app.py"]
> ```
>
> 1. `FROM` choisit l'image de départ, qui contient déjà Python.
> 2. `WORKDIR` définit le dossier de travail à l'intérieur de l'image.
> 3. `COPY` y copie votre fichier.
> 4. `CMD` indique la commande exécutée au démarrage du conteneur.
>
> On construit puis on lance l'image ainsi :
>
> ```bash
> docker build -t mon-app .
> docker run --rm mon-app
> ```
>
> L'option `-t` attribue un nom à l'image, le point désigne le dossier courant, et `--rm` supprime le conteneur une fois son exécution terminée.
>
> ## 6. Alternatives et erreurs fréquentes
>
> Docker n'est pas le seul outil de ce domaine.
>
> | Outil | Avantage | Inconvénient |
> |---|---|---|
> | Docker | Très documenté, très répandu | Docker Desktop requiert une licence payante dans certaines organisations |
> | Podman | Fonctionne sans démon central | Quelques différences de comportement |
> | LXC (*Linux Containers*) | Proche d'un système complet | Moins orienté vers l'empaquetage d'applications |
>
> Quant aux erreurs, les plus courantes sont les suivantes :
>
> 1. **Conserver des données uniquement dans le conteneur.** Elles disparaissent lorsqu'il est supprimé. Il convient d'utiliser un **volume**, c'est-à-dire un espace de stockage qui survit au conteneur.
> 2. **Inscrire des mots de passe dans une image.** Toute personne ayant accès à l'image pourrait les retrouver.
> 3. **Croire qu'un conteneur est parfaitement étanche.** Le noyau étant partagé, la prudence reste de mise avec les images d'origine inconnue.
>
> ## 7. Foire aux questions
>
> **Docker est-il gratuit ?** Le moteur Docker est un logiciel libre. Docker Desktop est gratuit notamment pour l'usage personnel, l'enseignement et les petites entreprises, mais payant pour les organisations plus grandes.
>
> **Faut-il connaître Linux ?** Ce n'est pas obligatoire pour débuter, bien que quelques notions rendent l'apprentissage nettement plus confortable.
>
> **Qu'est-ce que Docker Compose ?** C'est un outil qui décrit dans un seul fichier plusieurs conteneurs devant fonctionner ensemble, par exemple un site et sa base de données.
>
> **Quelle différence avec Kubernetes ?** Docker permet de construire et d'exécuter des conteneurs. Kubernetes les **orchestre**, c'est-à-dire qu'il en coordonne un grand nombre sur plusieurs machines.
>
> **Docker rend-il une application plus rapide ?** Pas en lui-même. Son apport principal réside dans la reproductibilité et la facilité de déploiement.
>
> ## Glossaire
>
> - **Conteneur** : exécution isolée d'une image.
> - **Démon** : programme fonctionnant en arrière-plan.
> - **Déploiement** : mise en service d'une application.
> - **Image** : modèle figé servant à créer des conteneurs.
> - **Noyau** : cœur du système d'exploitation.
> - **Volume** : stockage persistant.
>
> ---
>
> ## ✅ La réponse
>
> **Docker est un outil qui permet d'emballer une application avec tout ce dont elle a besoin dans une image, puis de l'exécuter dans un conteneur isolé, de façon reproductible d'une machine à l'autre.** Le conteneur partage le noyau du système qui l'héberge, ce qui le rend généralement plus léger qu'une machine virtuelle.
>
> ## Résumé, puis conclusion du résumé
>
> En résumé, nous avons vu le problème des environnements divergents, les notions d'image, de conteneur, de Dockerfile et de registre, la distinction avec les machines virtuelles, les mécanismes internes, deux exemples et les principaux pièges.
>
> Pour conclure ce résumé, une seule formule mérite d'être retenue : **le programme voyage avec son environnement**.
>
> Je demeure à votre entière disposition pour poursuivre. Souhaitez-vous que je vous guide dans l'installation de Docker Desktop sous Windows ? Préférez-vous découvrir Docker Compose au travers d'un exemple complet ? Avez-vous déjà un projet précis que vous aimeriez placer dans un conteneur et, si oui, dans quel langage est-il écrit ?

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

Une question en français, lancée avec `/tunnelman` : 819 → 4895 tokens (×6,0).

### Pas testé

Les niveaux `chill` et `thesis`, les longues conversations, les modifications de fichiers, le passage depuis SimpleMan, le texte à coller, l'import de `dist/tunnelman.skill`, et les autres IA que Claude.

### Refaire le test

```bash
node bench/bench.js 1
```

## Licence

[MIT](LICENSE).
