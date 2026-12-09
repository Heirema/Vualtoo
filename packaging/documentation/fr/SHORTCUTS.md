# Raccourcis Vualtoo {{VERSION}}

Les commandes utilisent **Ctrl + Alt + Maj + touche**. Elles activent les contrôles du moteur Watoo présent, avec les mêmes états et limites que les boutons. La barre doit être ouverte. Une fonction indisponible ou désactivée ne peut pas être activée par son raccourci. Les commandes générales On/Off, Normale, Aide et fermeture restent utilisables lorsque les aides sont désactivées.

En Full, une commande placée dans un autre onglet affiche d’abord cet onglet, puis active son bouton. Aucun déplacement existant des aides n’est remplacé.

| Touche | Commande | Disponibilité |
|---|---|---|
| O | On / Off | Full et Light |
| Y | Faire défiler les styles de barre | Full et Light, aides activées |
| + / - | Augmenter / réduire les textes | Full et Light |
| G | Gras | Full |
| P | Police | Full |
| I | Interligne | Full et Light |
| U | Majuscules | Full et Light |
| M | Masque de lecture | Full |
| C | Colonne | Full |
| R | Règle de lecture | Full et Light |
| L | Lignes alternées | Full et Light |
| K | Focus clavier | Full |
| D | Défilement élargi | Full |
| V | Loupe | Full |
| T | Focus table | Light, seulement si le bouton natif est disponible |
| H | Aide | Full et Light |
| N | Normale | Full et Light |
| X | Fermer la barre | Full et Light |
| Q | Onglet Texte | Full |
| A | Onglet Affichage | Full |
| E | Onglet Lecture | Full |
| S | Onglet Navigation | Full |
| J | Onglet Outils | Full |
| 1 | Contraste clair ; faire défiler les contrastes en Light | Full et Light |
| 2 | Contraste intermédiaire | Full |
| 3 | Contraste sombre | Full |
| 7 | Images normales | Un contraste doit être actif |
| 8 | Cadre image | Un contraste doit être actif |
| 9 | Filtre léger | Un contraste doit être actif |

Les réglages utilisent **Ctrl + Alt + R** pour la règle et **Ctrl + Alt + M** pour le masque, sans Maj. Le raccourci ne fonctionne que lorsque l’aide concernée est active ; le masque reste absent en Light. Les jauges gardent les flèches et les commandes natives des champs range. Une popup de réglage ouverte bloque les autres commandes de barre.

Les secours **Ctrl + Alt + Maj + B** et **Ctrl + Alt + Maj + W** restent ceux des moteurs natifs. Aucun nouveau raccourci n’utilise W ou Z : le moteur reconnaît aussi le code physique KeyW, qui produit Z sur un clavier AZERTY. Depuis la popup, W la ferme puis exécute une seule fois la commande de secours native existante ; cela permet au secours de fonctionner lorsque le curseur était dans une jauge, sans déclencher les deux anciennes familles de gestionnaires clavier de Full.

**W et Normale réinitialisent les aides sans effacer les quatre réglages personnels de lecture** : épaisseur et couleur de la règle, hauteur et fond de la fenêtre du masque.

Les lettres latines suivent la valeur logique de la touche. Avec une disposition non latine, le code physique sert de repli. Les chiffres utilisent également leur code physique lorsque Maj produit un symbole. AltGr, la composition et la répétition de touche n’activent aucune nouvelle commande. Les champs de saisie et les zones éditables sont préservés.

L’interrupteur natif est accessible avec Tab et fonctionne avec Entrée ou Espace. Les boutons reçoivent `aria-keyshortcuts` et une indication ajoutée à leur infobulle traduite.

L’aide conserve son contenu dans un premier onglet et ajoute un onglet **Raccourcis**, sans ajouter de bouton à la barre. La liste correspond à Full ou Light, traduit ses libellés en français, anglais, allemand, espagnol et arabe, et défile à l’intérieur d’une hauteur limitée. Les combinaisons restent orientées de gauche à droite en arabe. Les onglets se parcourent par les flèches, Début et Fin ; Tab reste dans l’aide et la fermeture restitue le focus précédent. Le contrôle de fermeture natif reste en place. Les moteurs fournis ne contiennent pas de bouton de copie de l’aide.


Les contrôles automatisés ne remplacent pas la recette visuelle ni la validation linguistique humaine.

[Présentation du kit](README.md) · [Installation](INSTALLATION.md) · [API](API.md) · [Autres langues](../../README.md).

## Licence et sources

Le code de Vualtoo {{VERSION}} est diffusé sous la [Mozilla Public License 2.0](../../LICENSE), sans exception personnalisée. La compatibilité avec les licences secondaires prévue par cette licence est conservée.

Les [sources modifiables et les instructions de reconstruction](../../source/README.md) sont incluses dans ce kit ; une archive source autonome accompagne les deux distributions. Lors d’une redistribution, conservez les mentions et donnez accès aux sources correspondant exactement au bundle distribué, y compris minifié.

L’œil Health Icons est sous CC0-1.0 ; jQuery conserve sa licence MIT dans l’exemple qui l’utilise. Consultez les [mentions des composants tiers](../../THIRD_PARTY_NOTICES.md). La MPL ne s’étend pas automatiquement au nom, au logo ni aux contenus éditoriaux du site.
