# API Vualtoo {{VERSION}} — {{EDITION_LABEL}}

## Charger l’extension

Le kit contient un script classique dans `vualtoo/` : `vualtoo.js` en développement ou `vualtoo.min.js` en production, avec `vualtoo.css`. Ils fonctionnent en accès fichier et HTTP. Charger le CSS et le JavaScript de la même distribution, puis créer une seule instance par document. Les images du lanceur et des réglages de lecture sont embarquées dans le JavaScript.

```html
<link rel="stylesheet" href="./vualtoo/vualtoo.css">
<script src="./vualtoo/{{SCRIPT_FILE}}"></script>
<div class="vualtoo-open" style="position:fixed;top:1rem;right:1rem"></div>
<script>
(async function () {
  const options = {
    mode: 'full',
    language: 'fr',
    persistence: false,
    configuration: '{"schema":"VUALTOO_CONFIGURATION_V1","schemaVersion":1,"zoom":1}'
  };
  window.accessibility = await Vualtoo.createVualtoo({
    ...options,
    onConfigurationChange(json, effectiveOptions) {
      // La page peut conserver, modifier ou transmettre ces données à son code.
      console.log(json, effectiveOptions);
    }
  });
})();
</script>
```

Le SVG exact de l’œil est embarqué dans le JavaScript : aucun fichier SVG de lanceur n’est à référencer. L’extension repère les conteneurs vides `.vualtoo-open` (div, span, section ou bouton), y insère le bouton et gère son clic. Aucun identifiant n’est nécessaire ; plusieurs emplacements et des emplacements ajoutés après l’initialisation sont pris en charge. La page conserve le contrôle de leur position.

Les kits de développement et de production comprennent tous deux le diagnostic ARIA et l’autodiagnostic actif. Il n’existe aucune option `edition`. Le chemin du script détermine le package ; `Vualtoo.edition` est une métadonnée informative. Le JavaScript de développement est formaté pour la lecture, celui de production est minifié. Les noms de fonctions sont conservés et aucune fonction de diagnostic n’est supprimée.

## Coexistence par document

`Vualtoo.createVualtoo` réserve automatiquement la présence du site avant toute modification du contenu. Charger la bibliothèque seule ne réserve rien. Aucune balise ni aucun attribut de présence n’est à copier manuellement ; `provider` et `edition` ne sont pas des options acceptées par `createVualtoo`.

Le contrat public utilise les attributs de l’élément `html`, communs aux mondes JavaScript isolés :

| Attribut | Valeur |
|---|---|
| `data-vualtoo-provider` | `site` ou `browser` |
| `data-vualtoo-protocol` | `1` |
| `data-vualtoo-version` | Version sémantique du fournisseur ; indépendante de la version du protocole |
| `data-vualtoo-status` | `initializing` ou `ready` |
| `data-vualtoo-instance` | Jeton opaque identifiant le propriétaire |

Fermer la barre, passer Off ou changer Full/Light conserve cette réservation. `destroy()` et un échec d’initialisation la retirent après nettoyage des effets et ressources. La priorité revient au site, page par page ; les autres documents restent indépendants. La future intégration WordPress utilisera le même moteur de site et ce protocole, avec `provider: 'site'`.

`Vualtoo.coexistence` expose `protocol: 1`, `inspect(document)` pour examiner la présence sans la modifier, et `acquire(document, { provider, version, onRelease, timeoutMs })`. `acquire` renvoie une `Promise` de bail, ou `null` pour un fournisseur `browser` lorsqu’un site est présent ou attend la priorité. Un bail expose `ready()` pour signaler la fin de l’initialisation et `release()` pour libérer sa propre réservation après nettoyage. Un fournisseur `browser` doit fournir `onRelease` et terminer le retrait de ses effets, y compris tout nettoyage asynchrone, avant la libération. Un ancien bail ne peut pas retirer la réservation d’un autre propriétaire.

Si un navigateur possède déjà la page, le site écrit sur `html` l’attribut `data-vualtoo-request`, contenant le JSON `{"protocol":1,"provider":"site","id":"…"}`. `id` identifie la demande. Le site attend l’acquittement du retrait avant de réserver et d’appliquer ses effets ; une demande en attente empêche un navigateur de reprendre la page. Le délai par défaut est de `3000` ms, réglable avec `timeoutMs`. Aucun marqueur incompatible n’est écrasé.

| Code d’erreur | Situation |
|---|---|
| `VUALTOO_ALREADY_INSTALLED` | Une autre instance site existe déjà ; le message reste `Vualtoo already exists in this document.` |
| `VUALTOO_COEXISTENCE_TIMEOUT` | Le retrait demandé n’a pas été acquitté dans le délai imparti |
| `VUALTOO_COEXISTENCE_CONFLICT` | Le marqueur est invalide ou utilise un protocole inconnu ; l’initialisation reste bloquée |

Les noms d’attributs, clés JSON, valeurs techniques et codes restent identiques dans toutes les langues. La coexistence navigateur est testée avec une simulation : aucune extension navigateur ni WordPress n’est livrée ou installée par ce kit.

## Options d’entrée et de sortie

| Option | Valeurs et effet |
|---|---|
| `mode` | `auto`, `light` ou `full`. Auto reprend l’évaluation de la page ; Full reste le choix initial lorsque le mode est omis et qu’aucune préférence ne s’applique. |
| `language` | `fr`, `en`, `de`, `es`, `ar` ; tags régionaux ramenés à leur langue. Repli anglais. |
| `persistence` | Booléen. Premier lancement : `false`. `true` enregistre la configuration courante et ses évolutions dans localStorage. `false` supprime uniquement cette sauvegarde Vualtoo. Une préférence déjà activée est restaurée si l’appel ne fixe pas explicitement cette option. |
| `configuration` | Chaîne JSON à réinjecter, au schéma ci-dessous. Les valeurs exportées sont normalisées par le moteur du mode courant. |
| `onConfigurationChange` | Fonction `(json, effectiveOptions)`. Reçoit les changements et l’état initial. Réservée à l’objet JavaScript ; les fonctions ne sont pas incluses dans le JSON copiable. |

`document` permet un raccordement DOM explicite et n’est pas inclus dans le JSON. Le lanceur se raccorde par sa classe, sans option DOM `launcher`. L’état ouvert/fermé de la barre n’est pas une préférence persistante.

La sauvegarde utilise `vualtoo:configuration:v2`. Les anciennes préférences du prototype de paramètres sont ignorées. La portée de localStorage dépend du navigateur et de l’origine de la page, notamment en accès fichier ; si le stockage est refusé, l’extension reste utilisable et `state.persistenceActive` reste faux. La page peut alors exploiter le callback pour son propre stockage.

## Méthodes de l’instance

| Méthode | Résultat |
|---|---|
| `getOptions()` | Nouvel objet JSON sérialisable avec mode, langue, persistance et configuration JSON. |
| `setOptions(partial)` | Promise ; valide puis applique les options fournies. Le mode explicite prime sur celui de la configuration. |
| `getConfiguration()` | Chaîne JSON de configuration. |
| `applyConfiguration(jsonOrObject)` | Promise ; valide puis fusionne les champs fournis. Peut changer le mode si celui-ci figure dans la configuration. |
| `open()` / `close()` | Ouvre ou ferme la barre. |
| `state` | État effectif du moteur, ouverture, langue, métadonnée du package, `persistenceActive`, options exportables. |
| `destroy()` | Supprime le moteur, les boutons injectés et les diagnostics ; restaure les conteneurs de lanceurs. L’intégrateur reste propriétaire de ses conteneurs et de sa fenêtre. |

Exemples :

```js
const current = accessibility.getOptions();
await accessibility.setOptions({ language: 'de', persistence: true });
await accessibility.applyConfiguration({ zoom: 2, contrast: 'medium', imageMode: 1 });
const json = accessibility.getConfiguration();
await accessibility.applyConfiguration(json);
```

Les erreurs de validation possèdent un `code` stable et, si nécessaire, `field`. `Vualtoo.formatError(language, error)` produit le message traduit. Une validation refusée ne modifie pas partiellement les options. Les événements document `vualtoo-change` et `vualtoo-options` fournissent respectivement l’état effectif et les options dans `detail`.

## Configuration JSON

Le schéma public est `VUALTOO_CONFIGURATION_V1`, `schemaVersion: 1`. Les noms de clés et les valeurs techniques restent invariants entre langues.

| Champs | Valeurs |
|---|---|
| `mode` | `light` / `full` |
| `enabled` | Booléen On/Off |
| `barStyle` | `0`, `1`, `2` |
| `zoom` | Entier ; plage effective Light : −1 à 5, Full : −2 à 4 |
| `contrast` | `normal`, `light`, `medium`, `dark` |
| `imageMode` | `0` images normales, `1` cadre, `2` filtre léger |
| `line`, `uppercase`, `ruler`, `zebra` | Booléens communs aux deux modes |
| `bold`, `font`, `mask`, `column`, `focus`, `scrollbar`, `loupe` | Préférences Full ; sans effet en Light mais conservées pour le retour Full |
| `tab` | `texte`, `affichage`, `lecture`, `navigation`, `outils` ; onglet Full mémorisé |
| `rulerThickness`, `rulerColor` | Indices entiers de `0` à `3`, communs à Full et Light. La deuxième épaisseur conserve la règle native de chaque mode. |
| `maskHeight`, `maskColor` | Indices entiers de `0` à `3`. Effet en Full uniquement ; conservés lors du passage en Light. La couleur concerne la fenêtre centrale, sans modifier le voile extérieur. |

Une configuration importée avec `column: true` conserve ce choix pendant que la barre est fermée ; Colonne s’active à son ouverture. `state` expose l’effet courant, tandis que le JSON conserve le choix en attente. Les règles du moteur demeurent applicables : par exemple, la loupe ne s’active pas lorsque les aides sont Off. Normale et le raccourci de réinitialisation effacent aussi les préférences Full conservées pendant Light.

Chaque réglage de lecture propose quatre crans. Les valeurs initiales sont `rulerThickness: 1`, `rulerColor: 1`, `maskHeight: 1`, `maskColor: 0`. Une configuration du lot 1 reste acceptée ; les réglages absents reçoivent ces valeurs initiales. Ils sont exportés et réinjectés dans le même JSON que les autres préférences. La persistance reste commandée par l’option `persistence`.

Le bouton de réglage apparaît sur la commande Règle, et sur Masque en Full, uniquement lorsque l’aide est active. La popup reste dans la hauteur de la barre et rend les autres commandes de celle-ci indisponibles. Les deux jauges appliquent immédiatement le choix. Fermer ou Échap rend le focus au bouton de réglage sans désactiver l’aide. Normale conserve ces préférences personnelles ; le déplacement existant des aides par les flèches reste disponible.

La liste des raccourcis propres à la barre active est accessible dans l’onglet **Raccourcis** de la fenêtre d’aide. Voir [le tableau des commandes](SHORTCUTS.md).

## Intégration et diagnostics

Conservez la Promise renvoyée par `Vualtoo.createVualtoo`, puis son instance, comme dans `exemple.html`. Vous pouvez choisir votre propre variable (`window.vualtoo` dans cet exemple). Une éventuelle fenêtre de paramètres du site utilise cette même API ; elle n’a pas à conserver un second état de configuration.

Dans l’édition de travail UWT uniquement, l’instance s’appelle `window.UWT_VUALTOO`. Sa fenêtre des paramètres contient des champs JSON éditables, avec application explicite. UWT n’est pas requis pour intégrer l’extension sur votre site.

La fenêtre ne contient ni boutons de diagnostic ni zone de résultat. Une barre doit être ouverte pour lancer les commandes de console suivantes :

```js
VUALTOO_ARIA_Diag();                 // Développement et production
await VUALTOO_TEST.runActive();      // Développement et production
await VUALTOO_TEST.audit();          // Audit passif, les deux packages
await VUALTOO_TEST.copyReport();     // Copier le dernier rapport actif en Markdown
```

Le diagnostic ARIA conserve l’analyseur natif de la référence Watoo, avec un inventaire HTML à la place de la liste de champs WebDev. Sa fenêtre de rapport propose la copie Markdown. L’autodiagnostic conserve les sept familles de tests actifs natives : ARIA, styles, Full, Light, images, Focus table et reset. Il restaure l’état initial et suspend les écritures de persistance et les callbacks de configuration pendant son exécution. Les lignes `MAN` restent des vérifications visuelles manuelles.

Le panneau de copie de l’autodiagnostic se ferme après confirmation d’une copie réussie, par Clipboard API ou par le mécanisme de secours. Un échec le laisse disponible pour réessayer ; `VUALTOO_TEST.lastReport` conserve le Markdown. Aucun audit ne démarre automatiquement au chargement ou à l’ouverture de la barre.

L’information ARIA est affichée une fois à la première ouverture de barre, dans les deux packages. L’information de lancement de l’autodiagnostic est affichée une fois au premier clic sur un lanceur, également dans les deux packages. Le diagnostic ne constitue pas une certification d’accessibilité : ses critères sont ceux de la référence. La section UWT **17 · Sans ARIA** fournit des témoins HTML pour constater les recommandations sans modifier la page.

[Présentation du kit](README.md) · [Installation](INSTALLATION.md) · [Raccourcis](SHORTCUTS.md) · [Autres langues](../../README.md).

## Licence et sources

Le code de Vualtoo {{VERSION}} est diffusé sous la [Mozilla Public License 2.0](../../LICENSE), sans exception personnalisée. La compatibilité avec les licences secondaires prévue par cette licence est conservée.

Les [sources modifiables et les instructions de reconstruction](../../source/README.md) sont incluses dans ce kit ; une archive source autonome accompagne les deux distributions. Lors d’une redistribution, conservez les mentions et donnez accès aux sources correspondant exactement au bundle distribué, y compris minifié.

L’œil Health Icons est sous CC0-1.0 ; jQuery conserve sa licence MIT dans l’exemple qui l’utilise. Consultez les [mentions des composants tiers](../../THIRD_PARTY_NOTICES.md). La MPL ne s’étend pas automatiquement au nom, au logo ni aux contenus éditoriaux du site.

## Sélection Auto : Full ou Light

Le développeur peut demander `mode: "auto"`. Le moteur évalue la structure de la page avec les critères et pondérations Vualtoo : nombre de nœuds, tableaux et cellules, marqueurs structurels, débordements, styles en ligne, profondeur et temps de lecture du DOM. Un score de 70 ou plus choisit Light ; sinon Full. Le parcours est limité à 1 800 éléments, avec lecture de mise en page pour les 900 premiers. Ce mécanisme ne dépend pas seulement de la largeur de l’écran et ne certifie pas l’accessibilité de la page.

Avec `persistence: true`, le résultat Auto est mémorisé par hôte et chemin pendant 30 jours, dans une clé `VUALTOO_MODE_PAGE::…`. Avec `persistence: false`, aucune lecture ni écriture de ce cache n’a lieu ; l’évaluation reste disponible. L’absence de stockage ne bloque pas la barre.

`getResolvedMode()` renvoie `full` ou `light`. `getDetectionDetails()` renvoie les compteurs, le score et la branche ; un résultat mémorisé porte `fromStorage`. `getOptions().mode` conserve la politique demandée (`auto`), tandis que `state.mode` et le JSON de configuration décrivent la barre effectivement résolue. `forgetPageMode()` efface uniquement le résultat Auto de cette page ; appeler ensuite `setMode("auto")` pour réévaluer.

```js
const tools = await Vualtoo.createVualtoo({ mode: 'auto', persistence: true });
console.log(tools.getResolvedMode(), tools.getDetectionDetails());
```

La création initiale en Auto reste disponible sans déplacement supplémentaire du contenu. Réévaluer une instance déjà installée avec `setMode("auto")` exige `Element.moveBefore`, pour conserver le focus et l’état des cadres intégrés. Sans cette primitive, l’API refuse avant toute mutation avec `VUALTOO_AUTO_REEVALUATION_UNSUPPORTED` ; les modes explicites restent utilisables.
