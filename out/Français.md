1. [Utilisation générale](#1)
2. [Personnalisation de votre configuration](#2)
3. [Markdown](#3)
	1. Paragraphe
4. [Impression d’autres formats rendus](#4)
5. [Dépannage](#5)


<a name="1"></a>

# Utilisation générale

Il existe plusieurs façons d’imprimer.

- Vous pouvez imprimer le document actif, par icône ou menu contextuel.
- Vous pouvez imprimer une sélection à partir du document actif, par icône ou menu contextuel.
- Vous pouvez imprimer un ou plusieurs fichiers directement à partir du panneau de l’explorateur de fichiers, par le menu contextuel d’un dossier, d’un fichier ou d’une sélection multiple de fichiers.
- Les fichiers peuvent être intitulés avec leur chemin d’accès. Le titre n’apparaît pas dans le document mais peut être utilisé dans les en-têtes par certains navigateurs.
	- Vous pouvez choisir parmi les formats suivants. 
		- Pas de chemin
		- Abrégé (comme `D :\...\containing-folder\file.ext`)
		- Relatif à l’espace de travail
- Le chemin d’accès aux fichiers peut apparaître sous la forme d’un en-tête au début du document.
	- Un paramètre détermine s’il faut utiliser des chemins d’accès relatifs ou absolus.
	- Les fichiers qui ne sont pas des espaces de travail utilisent toujours absolute.
	- Les chemins absolus sont convertis en chemins tilde lorsqu&#39;ils se trouvent dans le répertoire personnel de l&#39;utilisateur.
- Un paramètre détermine si un en-tête de chemin d’accès au fichier apparaît au début des fichiers imprimés individuellement.
- Les listes d’exclusion s’appliquent à la fois aux sélections de dossiers et de fichiers. Le but de ceux-ci est d’ignorer les fichiers binaires non imprimables.


Les documents Markdown peuvent être rendus et stylisés. Ceci est détaillé dans la section Markdown.

## Imprimer le document actif

Pour imprimer le document actif, il suffit de cliquer sur l’icône de l’imprimante à droite des onglets du document. Assurez-vous que vous n&#39;avez pas sélectionné plusieurs lignes de texte. Dans le cas contraire, c&#39;est la sélection qui sera imprimée, et non l&#39;intégralité du document. **Le contrôle du format du papier, des marges et de l’orientation de la page se trouve dans la boîte de dialogue d’impression.**

## Imprimer une sélection dans le document actif

Sélectionnez un bloc de texte sur plusieurs lignes dans le document actif. Cliquez ensuite sur l’icône de l’imprimante à droite des onglets du document ou cliquez avec le bouton droit de la souris sur la sélection et choisissez `Imprimer` dans le menu contextuel. Lorsque le menu contextuel s’affiche, `ESC_CODESPAN_CLOSE d’impression apparaît en haut, en bas ou nulle part (ou presque) selon le réglage ESC_CODESPAN_OPEN Position de l’élément de menu contextuel de l’éditeur` .

Les numéros de ligne de votre impression sont alignés avec les numéros de ligne dans l’éditeur, qu’ils soient visibles ou non. Donc, si vous discutez d’une ligne de code numérotée 1145 dans une revue de code et que vous ouvrez le fichier pour le modifier, en tapant `Ctrl+G` puis 1145 `[Entrée]` placerez votre curseur directement sur la ligne de code en question.

## Imprimer un fichier sans l’ouvrir

Pour imprimer un fichier autre que le document actif, trouvez-le dans le volet EXPLORATEUR et cliquez dessus avec le bouton droit de la souris. Dans le menu contextuel du fichier, `Imprimer` apparaît toujours en haut ou près du haut du menu. L’intégralité du fichier est imprimée.

## Imprimer tous les fichiers d’un dossier

Si vous appuyez sur `ESC_CODESPAN_CLOSE F1 et tapez ESC_CODESPAN_OPEN dossier d’impression` vous constaterez que vous pouvez imprimer tous les fichiers imprimables dans le dossier qui contient le document actif. Une seule tâche d’impression est créée avec tous les fichiers séparés par des en-têtes indiquant leurs noms.

<a name="2"></a>

# Personnalisation de votre configuration

La plupart de ces paramètres permettent de personnaliser l’expérience utilisateur (icône, emplacement du menu, etc.). Pour trouver ces paramètres, ouvrez le volet des paramètres de VS Code et accédez à Extensions/Impression ou recherchez simplement « impression ».

Voici une liste des noms de paramètres disponibles tels qu’ils apparaissent dans le fichier de configuration.

- `print.alternateBrowser` : activer/désactiver un autre navigateur
- `print.browserPath` : le chemin d’accès à un navigateur web
- `print.colourScheme` : la feuille de style utilisée pour la coloration de la syntaxe
- `print.editorContextMenuItemPosition` : la position de ESC_CODESPAN_OPEN ESC_CODESPAN_CLOSE d’impression dans le menu contextuel de l’éditeur
- `print.editorTitleMenuButton` : afficher le bouton d’impression dans le menu des titres de l’éditeur
- `print.fontSize` : la taille de la police (options de 6 à 13 pt)
- `print.formatMarkdown` : affiche Markdown en HTML stylisé lors de l’impression
- `print.lineNumbers` : activé, désactivé ou hériter (de l’éditeur)
- `print.lineSpacing` : simple, ligne et demie ou double interligne
- `print.printAndClose` : après l’impression, fermez le navigateur
- `print.folder.include` : modèle pour les fichiers à inclure. Le vide correspond à tout.
- `print.folder.exclude` : motifs à exclure
- `print.folder.maxFiles` : le nombre maximum de fichiers dont le contenu est rendu lors de l’impression d’un dossier
- `print.folder.maxLines` : les fichiers contenant plus de lignes que ce seuil seront ignorés
- `print.logLevel` : contrôle le niveau de détail du fichier journal
- `print.filepathAsDocumentHeading` : contrôle l’utilisation du chemin d’accès au fichier comme en-tête au début d’un document
- `print.filepathAsDocumentTitle` : contrôle l’utilisation du chemin d’accès au fichier en tant que titre de document (utilisé par certains navigateurs dans l’en-tête de la page)
- `print.filepathHeadingForIndividuallyPrintedDocuments` : contrôle si l’en-tête du chemin d’accès au fichier apparaît au début des documents imprimés individuellement


## Personnalisation de l’interface utilisateur

Vous pouvez contrôler si l’icône d’impression s’affiche dans la barre d’outils lorsque vous mettez le focus sur un volet d’éditeur. Ce paramètre est étiqueté `bouton de menu Titre de l’éditeur`.

Vous pouvez contrôler si l’élément de menu « Imprimer » apparaît en haut, en bas ou nulle part dans les menus contextuels à l’aide du paramètre ESC_CODESPAN_CLOSE Position de l’élément de menu contextuel de l’éditeur ESC_CODESPAN_OPEN.

Lorsque le paramètre `Imprimer et fermer` est coché, l&#39;impression d&#39;un élément ouvre automatiquement la boîte de dialogue Imprimer du navigateur, puis ferme automatiquement le navigateur après l&#39;impression ou l&#39;annulation. Si vous désactivez cette option, le navigateur s’ouvrira et le document rendu sera prêt à être inspecté. Si vous ouvrez ensuite manuellement la boîte de dialogue Imprimer, l’impression ou l’annulation ne fermera pas le navigateur.

## Utilisation d’un navigateur particulier pour imprimer

**Au moment de la publication de cette version, des problèmes liés à l’acheminement des commandes entraînaient le retour de l’impression à partir d’espaces de travail distants à l’utilisation de l’imprimante par défaut. Le service complet sera rétabli dès que possible.**

Par défaut, l’impression utilisera votre navigateur par défaut. Cependant, l’impression fonctionne mieux avec un navigateur dérivé de Chromium, et il n’est peut-être pas possible ou souhaitable de changer votre navigateur par défaut. 

Pour vous permettre d&#39;imprimer à l&#39;aide d&#39;un navigateur qui n&#39;est pas votre navigateur par défaut, vous pouvez spécifier un chemin d&#39;accès à un autre navigateur, et il existe également une case à cocher pour vous permettre de l&#39;activer et de la désactiver sans perdre le chemin.

Ces paramètres sont étiquetés `ESC_CODESPAN_CLOSE du chemin du navigateur et ESC_CODESPAN_OPEN` de navigateur alternatif respectivement.

Le chemin d’accès à l’autre navigateur est entre guillemets automatiques sous Windows, et sur les plates-formes basées sur Unix, les espaces sont échappés. Malheureusement, cela n’est pas compatible avec la fourniture d’options de ligne de commande.

Si vous avez besoin de fournir des options de ligne de commande, créez un fichier de commandes (ou un fichier de script bash) qui spécifie les options et reportez-vous au fichier de script bash dans l’autre chemin d’accès de votre navigateur.

## Impression du code source

À l’aide du paramètre ESC_CODESPAN_CLOSE Combinaison de couleurs ESC_CODESPAN_OPEN, vous pouvez spécifier la combinaison de couleurs utilisée pour la coloration syntaxique. Les choix sont limités aux thèmes clairs car les imprimeurs utilisent du papier blanc. 

Si vous imprimez le document actif et qu’il existe une sélection sur plusieurs lignes, seule la sélection est imprimée.

### Police et taille

La police de caractères est déterminée par les paramètres de l’éditeur VS Code. Si vous voyez le code Fira à l&#39;écran, c&#39;est ce qui sera imprimé. 

Le ESC_EM_CLOSE de taille ESC_EM_OPEN du texte imprimé est un paramètre d’impression, car la taille qui fonctionne le mieux à l’écran peut ne pas être celle qui fonctionne le mieux sur le papier. 

Si vous vous demandez pourquoi nous l&#39;appelons une police de caractères et non une police, c&#39;est parce qu&#39;une police est une police particulière dans une taille et un traitement spécifiques. « 12pt Times italic » est une police. « Times » est une police de caractères. Cela n’aide pas que le sélecteur de polices Windows (qui _ne choisit_ une police, vous devez spécifier la police, la taille et le traitement) étiquette mal la police de caractères comme « Police ».

## Impression de Markdown

Vous voulez probablement que les travaux d’impression Markdown soient rendus et stylisés, et c’est le comportement par défaut. Si vous souhaitez imprimer Markdown en tant que code source, vous pouvez décocher le paramètre `Imprimer : Rendre Markdown` .

### Couleurs

Pour l’impression du code source, les feuilles de style sont regroupées et peuvent être choisies par leur nom dans une liste. Les choix sont limités aux feuilles de style légères, car le papier de l’imprimante est blanc et les encres et toners de l’imprimante sont conçus pour le papier blanc. 

<a name="3"></a>

# Markdown

## Styliser votre démarque

### Appliquer des fichiers CSS à un document Markdown

- Vous pouvez incorporer une balise de lien de feuille de style directement dans le Markdown. Ceci est spécifique au document.  
- Il existe un paramètre appelé `markdown.styles`. Il s’agit d’une liste d’URL. L’aperçu Markdown intégré et l’impression feront honneur à cette liste. Vous pouvez utiliser des URL absolues, des URL relatives à l’espace de travail ou des URL relatives au document, comme illustré dans l’exemple suivant.


```json
"markdown.styles": [
    "https://cdn.jsdelivr.net/npm/katex@0.15.1/dist/katex.min.css",
    "path/to/document/relative/custom.css",
    "workspace.resource/path/to/stylesheet.css"
]
```

Les URL relatives à l’espace de travail sont le meilleur moyen de partager des ressources entre les documents. Ils se trouvent dans l’espace de travail afin qu’ils puissent être contrôlés à la source avec les documents, et comme l’URL est relative à l’espace de travail plutôt qu’au document, vous pouvez organiser (et réorganiser) les documents dans des dossiers sans casser les URL. Notez que cela s’applique non seulement aux feuilles de style, mais aussi aux ressources de fichiers image.

### Association d’un style à Markdown

Le mappage de Markdown au code HTML généré est évident. Les tables deviennent `ESC_CODESPAN_CLOSE de table, ESC_CODESPAN_OPEN les éléments` et `td`. Les rubriques sont `H1` à `H9`. Les paragraphes sont `éléments P`, les puces et les chiffres sont `ul` et `ol` éléments. 


N&#39;oubliez pas que vous pouvez intégrer du HTML dans Markdown, donc rien ne vous empêche d&#39;utiliser `div` ou `span` pour appliquer une classe CSS à un bloc ou à une exécution de Markdown.

## Serveur web

Le serveur Web intégré se lie uniquement à l’adresse de bouclage et n’accepte que les connexions spécifiées.

## Extensions Katex Markdown

Katex dépend du CSS et des polices du Web. Pour que l’impression fonctionne, vous devez ajouter la feuille de style requise à vos paramètres. Si vous trouvez qu’une ou deux choses fonctionnent dans l’aperçu mais pas dans l’impression, déterminez la version actuelle à partir du site Web de KaTeX et mettez à jour l’URL. 

```json
"markdown.styles": [
    "https://cdn.jsdelivr.net/npm/katex@0.15.1/dist/katex.min.css"
]
```
Si vous souhaitez couper le cordon, importez les ressources Katex dans votre projet comme décrit dans la section précédente et utilisez une référence relative à l’espace de travail. 

Voici quelques exemples pour vous aider à vérifier votre configuration.```
$$
\begin{alignedat}{2}
   10&x+ &3&y = 2 \\
   3&x+&13&y = 4
\end{alignedat}
$$
and thus

$$
x = \begin{cases}
   a &\text{if } b \\
   c &\text{if } d
\end{cases}
$$
```

## Markdown rendu et espaces de travail distants

Pour utiliser des espaces de travail distants, une extension Markdown doit s&#39;exécuter sur l&#39;hôte distant, car c&#39;est là que le pipeline de rendu Markdown s&#39;exécute. Les extensions telles que Print qui sont conçues pour être utilisées avec des espaces de travail distants peuvent être déployées sur l’hôte distant en un seul clic. La plupart des extensions Markdown sont capables de fonctionner de cette manière, mais elles ne sont pas configurées pour cela.

Malheureusement, les extensions Markdown ne sont normalement pas configurées pour une utilisation à distance ; Les concepteurs s’attendaient à ce qu’ils fonctionnent localement. 

### Patching DIY d’extensions Markdown

Si votre besoin est urgent, vous pouvez patcher vous-même les extensions. 

1. Recherchez les extensions où elles sont installées sur votre poste de travail dans `~/.vscode/extensions` (sous Windows, remplacez `%userprofile%` par `~`)
2. Modifiez les fichiers `package.json` des extensions Markdown que vous souhaitez utiliser sur les hôtes distants. Ajoutez le ESC_CODESPAN_CLOSE extensionKind ESC_CODESPAN_OPEN en tant qu’attribut de niveau racine. 
3. Une fois que vous avez modifié toutes les extensions Markdown, redémarrez VS Code.
4. Installez l’extension sur l’hôte distant et corrigez l’extension sur l’hôte distant de la même manière.


```json
...
"extensionKind": [
  "workspace"
],
...
```

Des correctifs comme celui-ci seront perdus lors de la prochaine mise à jour d’une extension, donc si votre correctif a réussi, vous voudrez peut-être soumettre une demande de tirage à l’éditeur.

<a name="4"></a>

# Impression d’autres formats rendus

Des problèmes ont été signalés lors de la demande d’impression de rendu de formats autres que Markdown. Il peut s’agir, par exemple, de partitions du balisage ABC Music et de blocs-notes Jupyter. Pour prendre en charge cela sans assumer la charge ingérable de suivre tous les formats de documents textuels utilisés avec VS Code, nous avons exposé une API et publié un SDK permettant aux mainteneurs d’intégrer l’impression dans leur capacité de prévisualisation.

Par conséquent, si vous souhaitez une impression de rendu pour un format particulier pour lequel vous disposez déjà d’une extension fournissant un aperçu, soulevez un problème auprès de l’éditeur de cette extension. Expliquez votre désir d’imprimer et référez-les à l’impression et renvoyez-les à 

<a name="5"></a>

# Dépannage

## Conditions préalables

- Commencez par vous assurer que vous pouvez imprimer une page Web à partir de votre navigateur.
- L’utilisateur en tant que VS Code doit être en mesure d’établir un socket d’écoute.


## Les tracas du premier lancement

- Rien ne semble se passer : redémarrez VS Code.
- Le navigateur se lance, mais aucune page ne se charge : vérifiez les autorisations de mise en réseau.
- Le navigateur affiche un message d&#39;erreur indiquant que vous n&#39;avez pas trouvé un fichier CSS : vous l&#39;avez installé à partir d&#39;un fichier VSIX que nous n&#39;avons pas préparé. Procurez-vous le package officiel ESC_LINK_OPEN ESC_LINK_SPLIT aHR0cHM6Ly9tYXJrZXRwbGFjZS52aXN1YWxzdHVkaW8uY29tL2l0ZW1zP2l0ZW1OYW1lPXBkY29uc2VjLnZzY29kZS1wcmludA ESC_LINK_CLOSE et réessayez.


Si quelque chose d’autre ne va pas, ou si vous avez une idée d’amélioration, nous vous invitons à enregistrer un problème sur le dépôt GitHub.

## Choix du navigateur

Le navigateur utilisé affectera votre expérience.  

### Recommandé pour l’impression

Pour de meilleurs résultats d’impression, installez un navigateur basé sur Chromium ou Firefox. Si vous ne souhaitez pas en faire votre navigateur par défaut, utilisez les paramètres de l&#39;autre navigateur. **Au moment de la publication de cette version, des problèmes liés à l’acheminement des commandes entraînaient le retour de l’impression à partir d’espaces de travail distants à l’utilisation de l’imprimante par défaut. Le service complet sera rétabli dès que possible.**

Les éléments suivants sont connus pour bien fonctionner.- Courageux
- Chrome
- Chrome
- Bord
- Firefox (en anglais seulement)


### NON recommandé pour l’impression

- Edge Classic n’est plus pris en charge.
- Internet Explorer n’est pas pris en charge.


## Extensions Markdown et communication à distance

Pour utiliser l’impression avec un hôte distant, vous devez l’installer **sur le** hôte distant. 

Pour bénéficier d’une extension Markdown lors de l’impression d’un document à partir d’un hôte distant, l’extension Markdown doit être créée avec un ESC_CODESPAN_CLOSE extensionKind `de ESC_CODESPAN_OPEN` _d’espace de travail et_ elle doit être installée sur l’hôte distant. 

La plupart de ces extensions ne sont pas conçues pour `espace de travail`. Ils peuvent être corrigés de manière triviale en modifiant leur `package.json`. Malheureusement, ce correctif manuel est susceptible d’être perdu chaque fois que l’extension est mise à jour, vous devez donc signaler un problème à l’auteur des extensions que vous corrigez.

## Autre navigateur

**Au moment de la publication de cette version, des problèmes liés à l’acheminement des commandes entraînaient le retour de l’impression à partir d’espaces de travail distants à l’utilisation de l’imprimante par défaut. Le service complet sera rétabli dès que possible.**

Vous ne pouvez pas fournir d’options de ligne de commande sur l’autre chemin d’accès du navigateur. Sous Windows, nous plaçons automatiquement des guillemets autour de votre chemin en cas d’espace dans les noms de fichiers ou de dossiers. Sur d’autres plateformes, les espaces sont automatiquement échappés.

Les guillemets automatiques et l’échappement des espaces sont incompatibles avec l’utilisation des options de ligne de commande. La solution consiste à créer un fichier batch (ou script shell) qui lance le navigateur avec des options de ligne de commande et à fournir le chemin d’accès au fichier batch (ou script shell).

### Chrome et plugins

Chrome peut conserver votre imprimante, le format de papier et les marges sélectionnées entre les travaux d’impression. Certaines options de ligne de commande de Chrome entraînent le signalement d’erreurs, même si l’impression réussit. 

Certains plug-ins Chrome interfèrent avec le style des travaux d’impression. Bien qu&#39;il soit possible de supprimer des plugins avec `--disable-plugins` cela ne fonctionne pas lorsqu&#39;il y a déjà une instance de Chrome en cours d&#39;exécution. Le commutateur ESC_CODESPAN_CLOSE --incognito ESC_CODESPAN_OPEN supprime les plug-ins lorsqu’une instance est en cours d’exécution, mais a ses propres problèmes.

## Signaler un problème

Si vous _toujours_ ne parvenez pas à faire fonctionner l&#39;impression, [signaler un problème sur le référentiel](https://github.com/PDConSec/vsc-print/issues). Nous allons essayer de vous aider.

Nous pouvons vous demander d’augmenter votre niveau de journalisation, de reproduire le problème, puis de nous envoyer le journal.

### Exploitation forestière

Définissez le niveau de journalisation à l’aide du paramètre ESC_CODESPAN_CLOSE `Imprimer : Niveau de journalisation. Par défaut, il s’agit d’ESC_CODESPAN_OPEN` d’erreur (journalisation minimale), mais vous pouvez l’activer jusqu’à `ESC_CODESPAN_CLOSE de débogage qui est très détaillée, ou même ESC_CODESPAN_OPEN` stupide qui enregistrera même les appels au ramasse-miettes.