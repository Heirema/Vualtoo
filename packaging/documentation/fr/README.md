# Vualtoo {{VERSION}} — {{EDITION_LABEL}}

Ce kit permet d’installer manuellement la barre d’aide à la lecture Vualtoo sur votre site. Il contient les modes **Full** et **Light**, les cinq langues et les deux diagnostics.

L’édition **development** fournit un JavaScript mis en forme pour la lecture et le débogage. L’édition **production** fournit un JavaScript minifié. Leur API, leurs fonctionnalités et leurs diagnostics sont identiques ; aucune option `edition` n’est à renseigner.

La coexistence est automatique à l’initialisation, avec priorité au site sur chaque page. Aucun marqueur de présence n’est à copier manuellement ; voir l’[API](API.md). Le navigateur est actuellement simulé dans les tests : ce kit ne livre ni n’installe d’extension navigateur ou WordPress.

## Écrans étroits et utilisation tactile

L’adaptation mobile est intégrée aux deux fichiers d’exécution, sans feuille de style ni script supplémentaire. Jusqu’à 1199 pixels CSS de largeur, les commandes se répartissent sur plusieurs lignes, avec des cibles tactiles d’au moins 44 pixels CSS et une aide munie d’un ascenseur visible. Si nécessaire, la barre peut défiler verticalement pour préserver une zone de lecture.

Si votre page utilisait l’essai mobile séparé, retirez les références à `vualtoo-mobile-test.css` et `vualtoo-mobile-test.js` lors du passage à cette version. Ne chargez pas ces adaptations en plus du nouveau kit.

En Light, touchez une cellule pour déplacer le Focus table actif. La règle et, en Full, le masque suivent le défilement de la page : de 20 % à 95 % de la zone visible sous la barre, avec une limite pour rester entièrement visibles. La hauteur du masque s’adapte temporairement à l’espace disponible sans modifier la préférence enregistrée. En Full, un glissement sur le texte déplace la loupe active ; désactivez-la pour retrouver le défilement habituel sur ce texte. Les liens et champs restent utilisables. Sur écran large, les aides conservent leur déplacement habituel.

La page doit inclure la balise de fenêtre mobile habituelle dans son en-tête :

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

## Essayer le kit

1. Décompressez entièrement le ZIP dans un dossier.
2. Ouvrez [exemple.html](../../exemple.html?lang=fr) dans votre navigateur, sans déplacer ses fichiers.
3. Cliquez sur le bouton représentant un œil pour ouvrir la barre. Les liens **Full** et **Light** permettent d’essayer les deux modes.
4. Suivez [INSTALLATION.md](INSTALLATION.md) pour intégrer Vualtoo à votre propre page.

L’exemple fonctionne directement en accès fichier (`file://`) et depuis un serveur HTTP, y compris dans un sous-dossier. Ses ressources sont locales : aucune requête vers un service externe n’est nécessaire.

## Contenu

```text
README.md
INSTALLATION.md
exemple.html
manifest.json
examples/
  README.md  serve.cjs  shared.css  data.json
  vanilla-js/  jquery/  vendor/
vualtoo/
  vualtoo.css
  {{SCRIPT_FILE}}
documentation/
  fr/  en/  de/  es/  ar/
    README.md  INSTALLATION.md  API.md  SHORTCUTS.md
```

Seuls les deux fichiers du dossier `vualtoo/` sont nécessaires à l’exécution. Conservez le CSS et le JavaScript de la même version et de la même édition. L’œil du lanceur et les icônes de réglage sont embarqués ; aucun fichier image supplémentaire n’est requis par la barre.

`manifest.json` indique la version du kit et les empreintes des fichiers pour en vérifier l’intégrité. `sourceCommit` désigne la base Git ; `sourceDirty` précise si des modifications non commitées étaient présentes pendant sa préparation.

L’installation ne demande ni Node.js, ni npm, ni jQuery, ni framework, ni CDN. UWT est un outil de travail du projet et ne fait pas partie de cette installation.

## Pour aller plus loin

- [Installation et vérifications manuelles](INSTALLATION.md) : chemins, lanceur, initialisation, préférences et dépannage.
- [API](API.md) : options, configuration JSON, méthodes et événements.
- [Raccourcis](SHORTCUTS.md) : commandes Full et Light et réglages de lecture.

L’exemple propose les cinq langues et active explicitement la mémorisation locale. Le paramètre `lang` de son URL, puis la langue du navigateur, déterminent la langue initiale ; l’anglais sert de repli. Vous pouvez choisir `persistence: false` dans votre intégration. Le stockage dépend du navigateur et de l’origine de la page ; son refus n’empêche pas d’utiliser la barre.

Les diagnostics aident à examiner la page et la barre. Ils ne constituent pas une certification d’accessibilité et ne remplacent pas les vérifications humaines sur votre site.

[Choisir une autre langue](../../README.md).

Les traductions sont proposées pour relecture ; leur validation linguistique reste humaine.

Tutoriels pédagogiques en anglais : [JavaScript natif](../../examples/vanilla-js/README.md) et [jQuery](../../examples/jquery/README.md). Le [guide des exemples](../../examples/README.md) décrit leur lancement et le petit serveur Node.js facultatif pour les essais AJAX ; ce serveur ne fait pas partie de l'installation de Vualtoo.

En mode Full, la souris tient la loupe par son coin inférieur droit, avec un petit curseur en forme de manche. Le cadre conserve ses dimensions et reste dans la fenêtre aux bords de l'écran. Le déplacement tactile et les commandes clavier conservent leur fonctionnement.

## Licence et sources

Le code de Vualtoo {{VERSION}} est diffusé sous la [Mozilla Public License 2.0](../../LICENSE), sans exception personnalisée. La compatibilité avec les licences secondaires prévue par cette licence est conservée.

Les [sources modifiables et les instructions de reconstruction](../../source/README.md) sont incluses dans ce kit ; une archive source autonome accompagne les deux distributions. Lors d’une redistribution, conservez les mentions et donnez accès aux sources correspondant exactement au bundle distribué, y compris minifié.

L’œil Health Icons est sous CC0-1.0 ; jQuery conserve sa licence MIT dans l’exemple qui l’utilise. Consultez les [mentions des composants tiers](../../THIRD_PARTY_NOTICES.md). La MPL ne s’étend pas automatiquement au nom, au logo ni aux contenus éditoriaux du site.

## Sélection Auto : Full ou Light

Le choix développeur **Auto** est disponible : `mode: "auto"` reprend l’évaluation Vualtoo et détermine Full ou Light pour la page. Voir la détection, la mémorisation et les méthodes dans [API.md](API.md).
