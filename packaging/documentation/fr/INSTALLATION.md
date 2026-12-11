# Installer Vualtoo {{VERSION}}

Ce guide accompagne l’édition **{{EDITION_LABEL}}**. Le script à charger est `{{SCRIPT_FILE}}`. Les éditions development et production ont la même API et les mêmes diagnostics ; la première est lisible pour le débogage, la seconde est minifiée.

## 1. Essayer avant de copier

Décompressez tout le ZIP, puis ouvrez [exemple.html](../../exemple.html?lang=fr) dans un navigateur. Gardez le dossier `vualtoo/` au même niveau que cette page. Cliquez sur l’œil pour ouvrir la barre, puis essayez les liens Full et Light. Aucun serveur ni outil de compilation n’est nécessaire pour ce premier essai.

L’exemple utilise uniquement `./vualtoo/vualtoo.css` et `./vualtoo/{{SCRIPT_FILE}}`. Ces chemins relatifs fonctionnent aussi en HTTP et sous un chemin tel que `/essais/vualtoo/exemple.html`.

## 2. Déposer les deux fichiers sur votre hébergement

Copiez le dossier `vualtoo/` dans les ressources de votre site, par exemple dans `assets/`. Vous obtenez alors :

```text
votre-site/
  votre-page.html
  assets/
    vualtoo/
      vualtoo.css
      {{SCRIPT_FILE}}
```

Le CSS et le JavaScript doivent provenir du même kit. Le JavaScript embarque les moteurs Full et Light, les traductions, les diagnostics, le SVG de l’œil et les icônes de réglage. Aucun dossier d’images, UWT, Node.js, npm, jQuery, framework ou CDN n’est nécessaire à l’exécution.

Vous pouvez déposer le dossier ailleurs ; adaptez alors les deux URL du code ci-dessous. Elles se résolvent depuis l’URL de la page, ou depuis son élément `<base>` si elle en contient un. Les noms et leur casse doivent correspondre à ceux déposés sur le serveur.

## 3. Charger le CSS et choisir le lanceur

Ajoutez la feuille de style dans le `<head>` de votre page. Placez un conteneur **vide** portant la classe `vualtoo-open` à l’endroit où vous souhaitez afficher le bouton. Vualtoo y insère son œil et gère le clic ; vous choisissez sa position dans la page avec votre mise en page et votre CSS.

## 4. Initialiser une seule fois

Chargez le script classique à la fin du `<body>`, après le contenu et le lanceur, puis appelez `Vualtoo.createVualtoo`. N’ajoutez pas `type="module"` ni `async` à ce script dans cet exemple. L’initialisation renvoie une Promise.

Voici une page complète utilisable avec l’arborescence `assets/vualtoo/` ci-dessus :

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ma page avec Vualtoo</title>
  <link rel="stylesheet" href="./assets/vualtoo/vualtoo.css">
</head>
<body>
  <main>
    <h1>Ma page</h1>
    <p>Le contenu de mon site.</p>
    <div class="vualtoo-open"></div>
  </main>

  <script src="./assets/vualtoo/{{SCRIPT_FILE}}"></script>
  <script>
    window.vualtooReady = Vualtoo.createVualtoo({
      mode: 'full',
      language: 'fr',
      persistence: true
    });
    window.vualtooReady.then(function (api) {
      window.vualtoo = api;
    }).catch(function (error) {
      console.error('Initialisation de Vualtoo impossible :', error);
    });
  </script>
</body>
</html>
```

Créez **une seule instance par document**, même si la page comporte plusieurs lanceurs. Les conteneurs vides `div`, `span`, `section` et `button` sont acceptés ; utilisez de préférence un `div` comme ci-dessus. Des lanceurs ajoutés après l’initialisation sont aussi repérés. Il n’est pas nécessaire de créer un identifiant pour eux. Réservez les identifiants commençant par `vualtoo-` aux éléments de l’extension.

Pour une application qui remplace son contenu sans recharger la page, conservez cette instance. Si vous devez réellement la recréer, appelez d’abord `vualtoo.destroy()`. Les scripts du site doivent tenir compte du fait que Vualtoo regroupe le contenu de la page dans un conteneur ; vérifiez en particulier les styles ou traitements qui supposent des enfants directs de `body`.

L’initialisation réserve automatiquement la présence du site par le protocole DOM `1` ; ne copiez aucun marqueur et n’ajoutez pas d’option `provider` ou `edition`. Fermer, passer Off ou changer Full/Light conserve la réservation ; `destroy()` la retire après nettoyage. La priorité s’applique page par page. Voir l’[API](API.md) pour les délais, conflits et le contrat des futures intégrations.

## Choisir les options et les préférences

| Option | Choix |
|---|---|
| `mode` | `'full'` ou `'light'`. Les deux sont fournis dans chaque kit. |
| `language` | `'fr'`, `'en'`, `'de'`, `'es'`, `'ar'` : français, anglais, allemand, espagnol, arabe. Les tags régionaux sont ramenés à leur langue ; une langue inconnue se replie sur l’anglais. |
| `persistence` | `true` demande la sauvegarde des préférences dans le `localStorage` du navigateur ; `false` désactive et supprime cette sauvegarde Vualtoo. |
| `configuration` | Une chaîne JSON exportée par Vualtoo, à réinjecter à la création. |

Le code ci-dessus fixe explicitement `language: 'fr'` et `persistence: true`. L’exemple multilingue choisit la langue par son sélecteur, son paramètre `lang` ou la langue du navigateur, avec repli anglais ; il active aussi la mémorisation locale. Sans préférence applicable, la persistance est désactivée par défaut. Si l’option est omise, une mémorisation déjà activée peut être restaurée. L’ouverture ou la fermeture de la barre n’est pas mémorisée.

Le stockage est propre au navigateur et à l’origine du site (protocole, hôte, port). Le comportement en `file://`, en navigation privée ou si le navigateur refuse le stockage peut varier. La barre reste utilisable ; `vualtoo.state.persistenceActive` indique si la sauvegarde est effectivement active. Les préférences ne sont pas automatiquement partagées entre navigateurs, appareils ou origines.

Après la résolution de `window.vualtooReady`, vous pouvez utiliser l’API dans votre code ou dans la console :

```js
const barre = await window.vualtooReady;
barre.open();
await barre.setOptions({ mode: 'light', language: 'fr' });
const options = barre.getOptions();
const preferences = barre.getConfiguration(); // chaîne JSON
await barre.applyConfiguration(preferences);
barre.close();
```

Pour fournir une configuration au prochain chargement, passez cette chaîne à `configuration` lors de `createVualtoo`. L’option `onConfigurationChange(json, effectiveOptions)` permet aussi à votre propre code de recevoir l’état initial et les changements, puis de choisir son stockage. Les fonctions de rappel ne sont pas incluses dans le JSON exporté.

La configuration possède un schéma versionné et des valeurs validées. Reportez-vous à [l’API](API.md) pour les champs acceptés, les priorités d’options, les événements et les erreurs. Aucun paramètre `edition` n’est accepté : l’édition dépend du fichier JavaScript chargé.

## Lancer les diagnostics

Les diagnostics sont disponibles dans **les deux éditions** et ne démarrent pas automatiquement. Ouvrez la barre, ouvrez la console de développement du navigateur sur cette page, puis exécutez les commandes séparément :

```js
VUALTOO_ARIA_Diag();
```

La fenêtre du diagnostic ARIA propose la copie du rapport en Markdown. Fermez-la avant de lancer l’autodiagnostic actif :

```js
await VUALTOO_TEST.runActive();
await VUALTOO_TEST.copyReport();
```

L’autodiagnostic manipule temporairement les commandes puis restaure l’état initial. Attendez la fin sans utiliser la barre. Son panneau permet également de copier le rapport. Si la copie automatique est refusée, `VUALTOO_TEST.lastReport` contient le Markdown à récupérer manuellement. Les lignes `MAN` demandent un contrôle humain. Les résultats décrivent les vérifications de ces outils et ne constituent pas une certification d’accessibilité de votre site.

## Vérifier votre intégration

Effectuez ces vérifications sur une page représentative de votre site, puis sur les types de pages dont la mise en page diffère :

1. Chargez la page depuis l’hébergement prévu. Vérifiez que le CSS et le JavaScript répondent sans erreur 404 et qu’aucune erreur d’initialisation n’apparaît dans la console.
2. Accédez au lanceur avec Tab, activez-le avec Entrée ou Espace, puis fermez la barre. Vérifiez qu’aucun contenu ou bouton important n’est masqué.
3. Essayez Full puis Light, notamment par `setOptions({ mode: 'light' })` et `setOptions({ mode: 'full' })` sur la même instance. Contrôlez le défilement, les en-têtes fixes et les petits écrans.
4. Testez le zoom texte, les contrastes et les images avec les vrais textes, tableaux, images et formulaires du site. Revenez à Normale, puis vérifiez l’état obtenu.
5. Activez la règle et ses réglages ; en Full, faites de même avec le masque. Déplacez les aides et vérifiez que leur position et leurs couleurs permettent de lire le contenu.
6. Ouvrez Aide, puis Raccourcis. Parcourez les commandes au clavier, essayez les raccourcis utiles et contrôlez les conflits éventuels avec ceux du site. La liste complète est dans [SHORTCUTS.md](SHORTCUTS.md).
7. Choisissez une préférence avec `persistence: true`, rechargez la page et contrôlez sa restauration. Vérifiez aussi l’usage avec `persistence: false` et, si nécessaire, avec le stockage refusé.
8. Exportez puis réappliquez une configuration JSON. Vérifiez les langues que votre site utilisera, y compris le sens de lecture et les libellés arabes si cette langue est proposée.
9. Exécutez séparément le diagnostic ARIA et l’autodiagnostic actif, copiez leurs rapports et effectuez les contrôles `MAN` pertinents. Complétez ces résultats par votre recette visuelle, clavier et avec les technologies d’assistance utilisées par vos visiteurs.

## Dépannage et périmètre

| Symptôme | Vérification |
|---|---|
| L’œil n’apparaît pas | Vérifiez les URL, la réponse des deux fichiers, la casse et les erreurs de console. Le conteneur `.vualtoo-open` doit être vide ; il ne doit pas être caché par le CSS du site. |
| `Vualtoo is not defined` | Le JavaScript n’est pas chargé ou l’initialisation s’exécute avant lui. Placez les deux scripts dans l’ordre montré et contrôlez les refus CSP. |
| `Vualtoo already exists in this document.` | La création est appelée plusieurs fois. Gardez une seule initialisation, y compris si votre thème ou gestionnaire de balises injecte déjà le script. |
| La barre est mal présentée ou le contenu se décale | Vérifiez le chargement du CSS du même kit, les styles globaux du site, les sélecteurs visant `body > …`, les éléments fixes et les refus de styles par CSP. |
| Les préférences ne reviennent pas | Vérifiez `persistence`, `state.persistenceActive`, le navigateur et l’origine. Un fichier local et le site HTTP ne partagent pas nécessairement leur stockage. |
| La copie de rapport échoue | Le navigateur peut restreindre le presse-papiers, notamment en accès fichier ou hors contexte sécurisé. Réessayez depuis le panneau ou récupérez le Markdown dans `VUALTOO_TEST.lastReport` pour l’autodiagnostic. |

### Politique de sécurité du contenu (CSP)

Un site qui applique une CSP doit autoriser le chargement de ces fichiers depuis leur emplacement. L’initialisation et le style de présentation de `exemple.html` sont intégrés dans la page : vous pouvez les déplacer dans vos propres fichiers pour respecter vos règles habituelles.

Cela ne suffit pas à rendre le moteur compatible avec une CSP stricte : Vualtoo injecte aussi des éléments `<style>`, applique des styles directement aux éléments et conserve des gestionnaires d’événements HTML intégrés dans certaines commandes des moteurs, notamment Light. Des règles interdisant ces styles ou ces gestionnaires peuvent donc bloquer une partie de la barre même si son fichier JavaScript est autorisé. Cette version ne propose pas de mécanisme général de nonce pour toutes ces injections.

Examinez les violations signalées par le navigateur avec le responsable de la sécurité du site. Un nonce placé sur votre script d’initialisation ne couvre pas automatiquement les éléments ni les gestionnaires créés ensuite. Ne désactivez pas globalement votre CSP pour installer la barre ; si ses contraintes ne permettent pas le fonctionnement nécessaire, une adaptation du moteur doit être étudiée avant l’intégration.

### Documents intégrés et composants isolés

Une instance agit sur le document dans lequel elle est créée. Elle ne modifie pas automatiquement le contenu d’une `iframe`, qu’elle soit de même origine ou d’une autre origine. Une page embarquée que vous maîtrisez demande sa propre intégration et sa propre vérification ; les restrictions de sécurité des navigateurs continuent de s’appliquer.

Les recherches DOM et les styles de la barre ne traversent pas automatiquement les racines Shadow DOM. Les composants qui les utilisent, les contenus tiers et les applications aux mises en page particulières doivent être évalués séparément. La présence de Vualtoo ne corrige pas à elle seule les défauts de structure ou de navigation du site.

[Présentation du kit](README.md) · [API](API.md) · [Raccourcis](SHORTCUTS.md) · [Autres langues](../../README.md).

## Licence et sources

Le code de Vualtoo {{VERSION}} est diffusé sous la [Mozilla Public License 2.0](../../LICENSE), sans exception personnalisée. La compatibilité avec les licences secondaires prévue par cette licence est conservée.

Les [sources modifiables et les instructions de reconstruction](../../source/README.md) sont incluses dans ce kit ; une archive source autonome accompagne les deux distributions. Lors d’une redistribution, conservez les mentions et donnez accès aux sources correspondant exactement au bundle distribué, y compris minifié.

L’œil Health Icons est sous CC0-1.0 ; jQuery conserve sa licence MIT dans l’exemple qui l’utilise. Consultez les [mentions des composants tiers](../../THIRD_PARTY_NOTICES.md). La MPL ne s’étend pas automatiquement au nom, au logo ni aux contenus éditoriaux du site.

## Sélection Auto : Full ou Light

Le choix développeur **Auto** est disponible : `mode: "auto"` reprend l’évaluation Vualtoo et détermine Full ou Light pour la page. Voir la détection, la mémorisation et les méthodes dans [API.md](API.md).
