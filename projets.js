/* =====================================================================
   MES PROJETS
   ---------------------------------------------------------------------
   Pour ajouter une card : copie le modèle ci-dessous, colle-le dans la
   liste PROJETS (à l'endroit où tu veux qu'elle apparaisse) et remplis-le.
   L'ordre de la liste = l'ordre des cards sur la page.
   Les couleurs et le filtre Technologie se mettent à jour tout seuls.

   MODÈLE :
   {
     nom: "Nom du projet",
     categorie: "jeu",              // "jeu" ou "logiciel"
     date: "Hiver 2027",
     lieu: "Cours ..., Université Laval",
     image: "images/mon-projet.jpg", // mets l'image dans le dossier images/
     cadrage: "",                    // optionnel : "center 25%" pour remonter l'image
     lien: "https://...",            // laisse "" s'il n'y a pas encore de lien
     projet: "Description du projet.",
     tache: "Ce que j'ai fait.",
     technologies: ["C#", "Unity", "Rider"]
   },
   ===================================================================== */

window.PROJETS = [
  {
    nom: "Logiciel de rendu 3D",
    categorie: "logiciel",
    date: "En cours",
    lieu: "Cours Infographie, Université Laval",
    image: "images/rendu-3d.jpg",
    lien: "",
    projet: "Logiciel de rendu de scène inspiré de Unity, développé en équipe de six.",
    tache: "Implémentation des fonctionnalités d'illumination des primitives vectorielles.",
    technologies: ["C++", "OpenGL", "CLion"]
  },
  {
    nom: "SolarA",
    categorie: "jeu",
    date: "Octobre 2026",
    lieu: "Game Jam Game OFF A26, CDJ Université Laval",
    image: "images/solara.jpg",
    lien: "https://magic321.itch.io/solara",
    projet: "Jeu créé en une semaine sur le thème « Up & Down », en équipe de quatre.",
    tache: "Programmation des fonctionnalités de quêtes et des éléments d'interaction avec le joueur.",
    technologies: ["C#", "Unity", "Rider"]
  },
  {
    nom: "Arcadium Trip",
    categorie: "jeu",
    date: "Hiver 2026",
    lieu: "Concours universitaire Ubisoft 2026",
    image: "images/arcadium-trip.jpg",
    lien: "https://dev-devy.itch.io/arcadium-trip",
    projet: "Prototype jouable d'environ 10 minutes selon un thème et un mandat imposés, en équipe de huit.",
    tache: "Gestion de l'équipe et de la programmation, maintien de l'intégration des fonctionnalités tout au long du projet, et soutien des autres membres dans leurs différentes tâches.",
    technologies: ["C#", "Unity", "Rider"]
  },
  {
    nom: "Projet de session VR A25",
    categorie: "jeu",
    date: "Automne 2025",
    lieu: "CDJ Université Laval",
    image: "images/projet-vr-a26.jpg",
    cadrage: "center 25%",
    lien: "https://cdjvul.github.io/Website-CDJVUL/#/projets",
    projet: "Jeu en réalité virtuelle conçu pour le festival de sciences et génie, en équipe de sept.",
    tache: "Gestion de l'équipe et de la programmation, et soutien des autres membres dans leurs différentes tâches.",
    technologies: ["C#", "Unity", "Rider", "VR"]
  },
  {
    nom: "Heat My Floor",
    categorie: "logiciel",
    date: "Automne 2025",
    lieu: "Cours Génie logiciel orienté objet, Université Laval",
    image: "images/heat-my-floor.jpg",
    lien: "https://github.com/HHartmanH/HeatMyFloor",
    projet: "Application de modélisation de pièce avec gestion d'un plancher chauffant, en équipe de cinq.",
    tache: "Programmation de l'application, rédaction de rapports et élaboration de diagrammes UML.",
    technologies: ["Java", "IntelliJ IDEA"]
  },
  {
    nom: "Champifung",
    categorie: "jeu",
    date: "Été 2025",
    lieu: "Client : Université de Tours, France",
    image: "images/champifung.jpg",
    lien: "https://h-hart-h.itch.io/champifung",
    projet: "Jeu éducatif développé pour l'Université de Tours.",
    tache: "Rendre l'apprentissage ludique tout en répondant aux besoins du client.",
    technologies: ["C#", "Unity", "Visual Studio 2022"]
  },
  {
    nom: "Pigeons Réparateurs",
    categorie: "jeu",
    date: "Hiver 2025",
    lieu: "Concours universitaire Ubisoft 2025",
    image: "images/pigeons-reparateurs.jpg",
    lien: "https://emfa.itch.io/pigeons-reparateurs-inc",
    projet: "Prototype jouable d'environ 10 minutes selon un thème et un mandat imposés, en équipe de huit.",
    tache: "Programmation du jeu, level design et intégration des objets dans la scène.",
    technologies: ["C++", "Blueprint", "Unreal Engine 5", "Visual Studio 2022"]
  }
];