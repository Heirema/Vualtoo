# Vualtoo

[English](README.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [العربية](README.ar.md)

Des outils de confort visuel et d’aide à la lecture pour les sites Web, maintenus par **Heirema**. Les barres JavaScript **Full** et **Light** proposent des aides à la lecture, des réglages d’affichage et des commandes clavier, en français, anglais, allemand, espagnol et arabe.

**[Présentation et démonstration](https://vualtoo.com/fr/)** · **[Essayer Vualtoo](https://vualtoo.com/fr/essayer)** · **[Installation](https://vualtoo.com/fr/installer)**

## Télécharger et essayer la version 0.4.6

- **[ZIP de production](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-production.zip)** : JavaScript minifié prêt à installer sur un site.
- **[ZIP de développement](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-development.zip)** : JavaScript lisible et mêmes fonctionnalités.
- [ZIP des sources correspondantes](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-source.zip) · [Version et empreintes de contrôle](https://github.com/Heirema/Vualtoo/releases/tag/v0.4.6).

Décompresser un kit entier puis ouvrir `exemple.html`. Aucun outil Node.js, framework, compte ou service externe n’est nécessaire. Chaque kit contient les deux modes, la documentation dans les cinq langues, des exemples, les licences et les sources correspondantes. La version officielle est gratuite.

Le bouton GitHub **Code → Download ZIP** permet également de récupérer ce dépôt et d’ouvrir son `exemple.html` : les fichiers compilés sont inclus dans `dist/`.

## Intégrer et contribuer

Suivre le [guide d’installation](documentation/fr/INSTALLATION.md), puis consulter l’[API](documentation/fr/API.md), les [raccourcis](documentation/fr/SHORTCUTS.md) et les [exemples](examples/README.md). L’accueil anglais contient un exemple d’intégration minimal. Les déclinaisons pour navigateurs et WordPress sont prévues ; elles ne sont pas livrées ici.

Vualtoo complète la conception accessible d’un site et ne constitue pas une certification de conformité au RGAA ou aux WCAG.

Pour reconstruire avec Node.js 22 ou ultérieur et npm : `npm ci`, `npm run build`, puis `npm test`. `npm run package` génère les deux kits et l’archive source. Ce dépôt est la référence officielle pour le code, les contributions, les signalements et les versions. Voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

Le code est sous [MPL 2.0](LICENSE) non modifiée, avec la compatibilité standard avec les licences secondaires. L’œil Health Icons reste sous CC0-1.0 et l’exemple jQuery sous MIT. Les [mentions des composants tiers](THIRD_PARTY_NOTICES.md) précisent le périmètre. La MPL du code ne s’étend pas automatiquement aux contenus éditoriaux du site, au nom ou à l’identité de Vualtoo.

Contact : [contact@vualtoo.com](mailto:contact@vualtoo.com) · [ORCID de Heirema](https://orcid.org/0009-0003-1154-7634)

## Sélection Auto : Full ou Light

Le choix développeur **Auto** est disponible : `mode: "auto"` reprend l’évaluation Vualtoo et détermine Full ou Light pour la page. Voir la détection, la mémorisation et les méthodes dans [API.md](documentation/fr/API.md).
