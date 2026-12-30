// The texts and the examples of the component pages: [French, English].
// demo: the component at the top of its page. rules: [title, text, decision, result, token, code].
// practice: [good or bad, example, text]. choose: [example, name, text]. decisions: the ones behind the component.
// keys: [keys, text]. contract: what component.json tells the agents, when it says more than the intent.
// Attributes, events and tokens are not written here: they are read from custom-elements.json and component.json.
module.exports = function componentTexts({ t, esc: escape, seen, sample }) {
  const esc = text => escape(text).replaceAll('"', '&quot;');
  // An attribute holds one language only. site.js writes the other one when the language changes.
  const say = (key, fr, en, attribute = key) => ` ${attribute}="${esc(en)}" data-${key}-fr="${esc(fr)}" data-${key}-en="${esc(en)}"`;
  const label = (fr, en) => say('label', fr, en);
  const confirm = say('confirm', 'Confirmer&nbsp;?', 'Confirm?', 'confirm-label').replaceAll('&amp;', '&');
  const button = (variant, fr, en, rest = '') => `<agtc-button variant="${variant}"${rest}>${t(fr, en)}</agtc-button>`;
  const critical = (fr, en, rest = '') => button('critical', fr, en, confirm + rest);
  const badge = (variant, fr, en, rest = '') => `<agtc-badge variant="${variant}"${rest}>${t(fr, en)}</agtc-badge>`;
  const box = (fr, en, rest = '') => `<agtc-checkbox${label(fr, en)}${rest}></agtc-checkbox>`;
  const toggle = (fr, en, rest = '') => `<agtc-toggle${label(fr, en)}${rest}></agtc-toggle>`;
  const field = (fr, en, rest = '') => `<agtc-input${label(fr, en)}${rest}></agtc-input>`;
  const radios = (name, value, fr, en, options) => `<agtc-radio-group name="${name}" value="${value}"${label(fr, en)}>${options.map(([v, f, e, rest = '']) => `<agtc-radio value="${v}"${rest}>${t(f, e)}</agtc-radio>`).join('')}</agtc-radio-group>`;
  const dropdown = (fr, en, options, rest = '') => `<agtc-select${label(fr, en)} data-options="${esc(JSON.stringify(options))}"${rest}></agtc-select>`;
  const segmented = (value, fr, en, options) => `<agtc-segmented value="${value}"${label(fr, en)} data-options="${esc(JSON.stringify(options))}"></agtc-segmented>`;
  const banner = (variant, title, text, rest = '') => `<agtc-banner variant="${variant}"${say('severity', ...{ info: ['Information&nbsp;: ', 'Information: '], success: ['Réussite&nbsp;: ', 'Success: '], warning: ['Attention&nbsp;: ', 'Warning: '], danger: ['Erreur&nbsp;: ', 'Error: '] }[variant], 'severity-label').replaceAll('&amp;', '&')}${title ? say('heading', ...title) : ''}${rest}>${t(...text)}</agtc-banner>`;
  const link = (url, fr, en, rest = '') => `<agtc-link href="${url}"${rest}>${t(fr, en)}</agtc-link>`;
  const away = say('tab', '(ouvre un nouvel onglet)', '(opens in a new tab)', 'new-tab-label');
  const image = (width, height, rest = '') => `<agtc-image src="../img/IMG-AGENTICA.png" width="${width}" height="${height}"${rest}></agtc-image>`;
  const picture = say('alt', 'Illustration de la marque Agentica', 'Agentica brand illustration');
  const icon = (name, size, rest = ' decorative') => `<agtc-icon name="${name}" size="${size}"${rest}></agtc-icon>`;
  const tabs = (id, options, panels) => `<agtc-tabs selected="${options[0][0]}"${label('Fiche du composant', 'Component sheet')} data-tabs="${esc(JSON.stringify(options))}">${panels.map(([slot, fr, en]) => `<p slot="${slot}">${t(fr, en)}</p>`).join('')}</agtc-tabs>`;
  const topNav = items => `<agtc-top-nav${say('nav', 'Navigation d’exemple', 'Example navigation', 'nav-label')} current="/invoices" items="${esc(JSON.stringify(items))}"></agtc-top-nav>`;
  const steps = (className = '', caption = true) => `<table class="agtc-table${className}"><caption${caption ? '' : ' class="visually-hidden"'}>${t('Pas d’espacement', 'Spacing steps')}</caption><thead><tr><th scope="col">${t('Pas', 'Step')}</th><th scope="col">${t('Usage', 'Use')}</th><th scope="col" class="num">${t('Valeur', 'Value')}</th></tr></thead><tbody>${[['space.1', 'Espace minimal', 'Smallest space', 4], ['space.2', 'Contrôle compact', 'Compact control', 8], ['space.4', 'Contrôle normal', 'Normal control', 16]].map(([name, fr, en, px]) => `<tr><td><code>${name}</code></td><td>${t(fr, en)}</td><td class="num">${px}&nbsp;px</td></tr>`).join('')}</tbody></table>`;
  const snippet = text => `<pre class="code-block"><code class="lang-html">${esc(text)}</code></pre>`;
  const card = (variant, fr, en, text, rest = '') => `<agtc-card variant="${variant}"${rest}><b>${t(fr, en)}</b><p>${t(...text)}</p></agtc-card>`;
  const feature = (variant, title, text) => `<agtc-feature-card variant="${variant}" heading-level="3"${say('heading', ...title)}>${t(...text)}</agtc-feature-card>`;
  const pair = (...items) => `<div class="pair">${items.join('')}</div>`;
  const small = (fr, en) => `<small>${t(fr, en)}</small>`;

  return {
    button: {
      lead: ['Il déclenche une action. Quatre variantes disent à quel point elle compte.', 'It triggers an action. Four variants say how much that action matters.'],
      demo: pair(button('primary', 'Enregistrer', 'Save'), button('secondary', 'Annuler', 'Cancel'), button('ghost', 'En savoir plus', 'Learn more')) + critical('Supprimer définitivement le dossier', 'Permanently delete the folder', ' icon="trash-2"'),
      note: ['Essayez un double-clic sur le dernier&nbsp;: il demande, il ne supprime pas.', 'Try a double click on the last one: it asks, it does not delete.'],
      rules: [
        [['Dire critique, pas danger', 'Say critical, not danger'], ['Le nom annonce ce que le système doit faire, pas la couleur qu’il prend.', 'The name says what the system must do, not the color it takes.'], '005', critical('Supprimer', 'Delete'), 'component.button.critical.background', '<agtc-button variant="critical">'],
        [['Demander avant d’agir', 'Ask before acting'], ['Le premier clic pose la question, le second agit. Sans réponse, tout s’annule après 3&nbsp;secondes.', 'The first click asks, the second acts. With no answer, everything resets after 3&nbsp;seconds.'], '031', pair(small('Premier clic', 'First click'), '<span class="asking">' + t('Confirmer&nbsp;?', 'Confirm?') + '</span>'), null, ["bouton.addEventListener('agtc-confirm', supprimer)", "button.addEventListener('agtc-confirm', remove)"]],
        [['Rester lisible', 'Stay readable'], ['Un contraste d’au moins 4,5&nbsp;pour&nbsp;1, mesuré sur le vrai fond.', 'A contrast of at least 4.5&nbsp;to&nbsp;1, measured on the real background.'], '050', '{contrast}', 'component.button.critical.text', 'color: var(--agtc-component-button-critical-text)'],
        [['Montrer le focus', 'Show the focus'], ['Au clavier, un contour net entoure le bouton.', 'With a keyboard, a clear outline surrounds the button.'], '055', `<span class="focus-shown">${button('primary', 'Enregistrer', 'Save', ' tabindex="-1" inert')}</span>${seen('Un bouton entouré d’un contour', 'A button with an outline around it')}`, 'semantic.color.border.focus', 'outline: 2px solid var(--agtc-semantic-color-border-focus)'],
        [['Agir sur le formulaire', 'Act on the form'], ['Il envoie ou réinitialise le formulaire qui l’entoure, comme un bouton natif.', 'It submits or resets the form around it, like a native button.'], '111', button('primary', 'Envoyer', 'Send'), null, '<agtc-button type="submit">'],
      ],
      practice: [
        [true, critical('Supprimer définitivement le dossier', 'Permanently delete the folder'), ['Le libellé dit ce qui sera perdu.', 'The label says what will be lost.']],
        [false, critical('OK', 'OK'), ['On ne sait pas ce qui sera perdu.', 'Nobody knows what will be lost.']],
        [true, button('primary', 'Enregistrer', 'Save') + button('ghost', 'Annuler', 'Cancel'), ['Une seule action principale par section.', 'One main action per section.']],
        [false, button('primary', 'Enregistrer', 'Save') + button('primary', 'Annuler', 'Cancel'), ['Deux actions principales&nbsp;: aucune ne ressort.', 'Two main actions: neither stands out.']],
      ],
      chooseTitle: ['Choisir la bonne variante', 'Choose the right variant'],
      choose: [
        [button('primary', 'Principal', 'Primary'), 'primary', ['L’action la plus importante de la page. Une seule par contexte.', 'The most important action on the page. Only one per context.']],
        [button('secondary', 'Secondaire', 'Secondary'), 'secondary', ['Une autre possibilité, moins importante.', 'Another option, less important.']],
        [button('ghost', 'Discret', 'Ghost'), 'ghost', ['Une action d’appoint, là où l’interface doit rester calme.', 'A supporting action, where the interface must stay calm.']],
        [critical('Critique', 'Critical'), 'critical', ['Une suppression ou une annulation définitive.', 'A permanent deletion or cancellation.']],
        [`${button('primary', 'Enregistrer', 'Save', ' disabled')}`, 'disabled', ['L’action n’est pas possible pour l’instant. Le texte à côté dit pourquoi.', 'The action is not possible for now. The text beside it says why.']],
        [`<agtc-button variant="secondary" icon="pencil" icon-only${label('Modifier', 'Edit')}></agtc-button>`, 'icon-only', ['La place manque. Le nom reste obligatoire, pour les lecteurs d’écran.', 'Space is short. The name stays required, for screen readers.']],
      ],
      keys: [['Tab', ['Atteint le bouton.', 'Reaches the button.']], ['Enter, Space', ['Active le bouton. Une touche maintenue compte pour un seul appui.', 'Activates the button. A held key counts as one press.']], ['Escape', ['Annule la demande de confirmation.', 'Cancels the confirmation request.']]],
      decisions: ['005', '031', '050', '055', '111'],
      contract: ['button', 'critical'],
    },
    icon: {
      lead: ['Un dessin de la bibliothèque Lucide, à trois tailles. Il porte un nom, ou il se tait.', 'A drawing from the Lucide library, in three sizes. It carries a name, or stays silent.'],
      demo: pair(icon('star', 'inline'), icon('star', 'control'), icon('star', 'nav')),
      rules: [
        [['Seule, elle porte un nom', 'On its own, it carries a name'], ['Sans texte à côté, les lecteurs d’écran lisent ce nom.', 'With no text beside it, screen readers read this name.'], '022', icon('star', 'nav', label('Favori', 'Favorite')), null, ['<agtc-icon name="star" label="Favori">', '<agtc-icon name="star" label="Favorite">']],
        [['Près d’un mot, elle reste muette', 'Next to a word, it stays silent'], ['Le mot dit déjà tout. La lire deux fois gênerait.', 'The word says it all. Reading it twice would get in the way.'], '022', `<span class="with-icon">${icon('star', 'inline')}${t('Favoris', 'Favorites')}</span>`, null, '<agtc-icon name="star" decorative>'],
        [['Le trait suit la taille', 'The stroke follows the size'], ['Plus l’icône est grande, plus le trait est épais. Le poids reste le même à l’œil.', 'The larger the icon, the thicker the stroke. The visual weight stays the same.'], '091', pair(icon('settings', 'inline'), icon('settings', 'nav')) + seen('La même icône, petite puis grande', 'The same icon, small then large'), 'semantic.icon.strokeWidth.nav', '<agtc-icon name="settings" size="nav">'],
      ],
      practice: [
        [true, `<agtc-button variant="secondary" icon="trash-2" icon-only${label('Supprimer', 'Delete')}></agtc-button>`, ['Le bouton n’a pas de texte&nbsp;: il porte un nom.', 'The button has no text: it carries a name.']],
        [false, `<span class="with-icon">${icon('star', 'inline')}${icon('star', 'nav')}${icon('star', 'control')}</span>`, ['Des tailles mélangées dans une même ligne.', 'Mixed sizes on the same line.']],
      ],
      chooseTitle: ['Choisir la taille', 'Choose the size'],
      choose: [
        [icon('search', 'inline'), 'inline', ['Dans un texte, à la taille de la ligne.', 'In text, at the size of the line.']],
        [icon('search', 'control'), 'control', ['Dans un bouton ou un champ.', 'In a button or a field.']],
        [icon('search', 'nav'), 'nav', ['Dans l’en-tête et la navigation.', 'In the header and the navigation.']],
      ],
      decisions: ['022', '091'],
    },
    input: {
      lead: ['Une ligne de texte à remplir. Son libellé reste toujours visible.', 'A line of text to fill in. Its label is always visible.'],
      demo: field('Adresse courriel', 'Email address', ` type="email"${say('helper', 'Pour vous envoyer le reçu.', 'To send you the receipt.', 'helper-text')}`),
      rules: [
        [['Garder le libellé visible', 'Keep the label visible'], ['Un texte d’exemple disparaît dès qu’on écrit. Le libellé, lui, reste.', 'Placeholder text disappears as soon as you type. The label stays.'], '033', field('Nom complet', 'Full name'), 'component.input.default.text', ['<agtc-input label="Nom complet">', '<agtc-input label="Full name">']],
        [['Expliquer l’erreur', 'Explain the error'], ['La bordure rouge ne suffit pas. Un message dit quoi corriger, et il est lu tout de suite.', 'A red border is not enough. A message says what to fix, and is read right away.'], '033', field('Courriel', 'Email', ` value="ana@" invalid${say('error', 'Il manque la fin de l’adresse.', 'The end of the address is missing.', 'error-message')}`), 'component.input.default.border-error', '<agtc-input invalid error-message="…">'],
        [['Rester visible au repos', 'Stay visible at rest'], ['Le contour se voit sans survol ni focus, avec au moins 3&nbsp;pour&nbsp;1.', 'The outline shows with no hover or focus, at 3&nbsp;to&nbsp;1 or more.'], '093', `<i class="swatch" style="background:var(--agtc-component-input-default-border)"></i>${sample}`, 'component.input.default.border', 'border-color: var(--agtc-component-input-default-border)'],
        [['Garder une largeur raisonnable', 'Keep a reasonable width'], ['Le champ ne dépasse jamais 480&nbsp;px, même dans un grand écran.', 'The field never goes past 480&nbsp;px, even on a large screen.'], '094', `<p>${t('De 64 à 480&nbsp;px', 'From 64 to 480&nbsp;px')}</p>`, 'semantic.size.control.max-width', 'max-width: var(--agtc-semantic-size-control-max-width)'],
      ],
      practice: [
        [true, field('Téléphone', 'Phone', ` type="tel"${say('helper', 'Dix chiffres, sans espace.', 'Ten digits, no spaces.', 'helper-text')}`), ['L’aide reste affichée pendant la saisie.', 'The help stays while you type.']],
        [false, field('Téléphone', 'Phone', ` type="tel" invalid value="514"${say('error', 'Erreur.', 'Error.', 'error-message')}`), ['Le message ne dit pas quoi corriger.', 'The message does not say what to fix.']],
      ],
      chooseTitle: ['Choisir le bon type', 'Choose the right type'],
      choose: [
        [null, 'text', ['Un texte libre. C’est le type par défaut.', 'Free text. This is the default type.']],
        [null, 'email, tel, url', ['Le téléphone montre le bon clavier. Le navigateur vérifie la forme d’un courriel ou d’une adresse.', 'The phone shows the right keyboard. The browser checks the form of an email or an address.']],
        [null, 'password', ['Un bouton permet de voir ce qu’on écrit.', 'A button lets you see what you type.']],
        [null, 'search', ['Une recherche, avec une icône et parfois un libellé masqué.', 'A search, with an icon and sometimes a hidden label.']],
        [null, 'number', ['Une quantité, sans flèches.', 'A quantity, with no arrows.']],
      ],
      decisions: ['033', '093', '094', '111'],
    },
    textarea: {
      lead: ['Plusieurs lignes de texte à remplir. Une limite de caractères est possible, et elle ne bloque jamais la frappe.', 'Several lines of text to fill in. A character limit is optional, and it never blocks typing.'],
      demo: `<agtc-textarea${label('Parlez-nous de vous', 'About you')}${say('helper', 'Quelques phrases suffisent.', 'A few sentences are enough.', 'helper-text')} maxlength="200"></agtc-textarea>`,
      rules: [
        [['Une seule limite, sans blocage', 'One limit, no blocking'], ['Au-delà de la limite, on peut encore écrire ou coller. Le champ devient rouge et dit combien de caractères sont en trop.', 'Past the limit, you can still type or paste. The field turns red and says how many characters are too many.'], '121', `<agtc-textarea${label('Biographie', 'Bio')} maxlength="20"${say('value', 'Un texte plus long que la limite.', 'A text longer than the limit.')} rows="2"></agtc-textarea>`, 'component.input.default.border-error', ['<agtc-textarea label="Biographie" maxlength="280">', '<agtc-textarea label="Bio" maxlength="280">']],
        [['Compter pour tout le monde', 'Count for everyone'], ['Le compteur se voit, et une phrase le dit aux lecteurs d’écran quand on s’arrête d’écrire, pas à chaque touche.', 'The counter is visible, and a sentence tells screen readers once you stop typing, not on every key.'], '121', `<p>${t('120 / 500', '120 / 500')}</p>`, 'semantic.color.text.secondary', 'color: var(--agtc-semantic-color-text-secondary)'],
        [['Garder une largeur de lecture', 'Keep a reading width'], ['Le champ ne dépasse jamais 640&nbsp;px, environ 70&nbsp;caractères par ligne.', 'The field never goes past 640&nbsp;px, about 70&nbsp;characters a line.'], '094', `<p>${t('De 64 à 640&nbsp;px', 'From 64 to 640&nbsp;px')}</p>`, 'semantic.size.control.max-width-multiline', 'max-width: var(--agtc-semantic-size-control-max-width-multiline)'],
      ],
      practice: [
        [true, `<agtc-textarea${label('Décrivez le problème', 'Describe the problem')}${say('helper', 'Qu’attendiez-vous, et que s’est-il passé&nbsp;?', 'What did you expect, and what happened?', 'helper-text').replaceAll('&amp;', '&')} rows="3"></agtc-textarea>`, ['L’aide dit quoi écrire, et la hauteur suit la longueur attendue.', 'The help says what to write, and the height follows the expected length.']],
        [false, `<agtc-textarea${label('Commentaire', 'Comment')} maxlength="10" rows="2"></agtc-textarea>`, ['Une limite trop courte pousse à couper ce qu’on voulait dire. Mieux vaut pas de limite.', 'A limit that is too short makes people cut what they meant. No limit is better.']],
      ],
      chooseTitle: ['Choisir la taille', 'Choose the size'],
      choose: [
        [null, 'rows', ['La hauteur de départ, en lignes. Quatre par défaut.', 'The starting height, in lines. Four by default.']],
        [null, 'resizable', ['Une poignée tire le champ vers le bas, jamais sur les côtés. À éviter dans une mise en page serrée.', 'A handle pulls the field down, never sideways. Avoid it in a tight layout.']],
        [null, 'maxlength', ['Une vraie limite, de la base de données ou du métier. Sans limite réelle, ne la mettez pas.', 'A real limit, from the database or the business. With no real limit, leave it out.']],
      ],
      decisions: ['094', '111', '115', '121'],
    },
    select: {
      lead: ['Un choix parmi une liste, quand il y a trop d’options pour des boutons radio. La liste ouverte suit les couleurs d’Agentica.', 'A choice from a list, when there are too many options for radio buttons. The open list follows Agentica’s colors.'],
      demo: dropdown('Pays', 'Country', [['fr', 'France'], ['ca', 'Canada'], ['br', 'Brésil', 'Brazil'], ['jp', 'Japon', 'Japan'], ['ke', 'Kenya'], ['pe', 'Pérou', 'Peru'], ['no', 'Norvège', 'Norway']], `${say('placeholder', 'Choisir un pays', 'Choose a country')}${say('helper', 'Le pays où vous vivez.', 'The country where you live.', 'helper-text')}`),
      rules: [
        [['La valeur choisie se voit autrement que par la couleur', 'The chosen value shows with more than color'], ['Une coche marque la valeur choisie. La ligne en cours de survol a un fond et un cadre&nbsp;: les deux ne se confondent pas.', 'A checkmark marks the chosen value. The row you are on has a background and a frame: the two are never mistaken.'], '122', dropdown('Plan', 'Plan', [['free', 'Gratuit', 'Free'], ['pro', 'Pro']], ' value="pro"'), 'semantic.color.action.primary-text', 'color: var(--agtc-semantic-color-action-primary-text)'],
        [['Les options indisponibles restent visibles', 'Unavailable options stay visible'], ['Une option qui ne peut pas être choisie reste dans la liste, grisée, et le clavier la saute. La liste ne change pas de forme.', 'An option that cannot be chosen stays in the list, greyed, and the keyboard skips it. The list does not change shape.'], '122', dropdown('Offre', 'Offer', [['a', 'Mensuelle', 'Monthly'], ['b', 'Annuelle', 'Yearly', true]]), 'semantic.color.text.disabled', 'color: var(--agtc-semantic-color-text-disabled)'],
        [['S’ouvrir là où il y a de la place', 'Open where there is room'], ['Sous le champ, ou au-dessus quand le bas de l’écran est trop proche. Après six options, la liste défile, et la dernière ligne coupée en deux le montre.', 'Below the field, or above it when the bottom of the screen is too close. After six options the list scrolls, and the last row cut in half shows it.'], '122', `<p>${t('Sous le champ, sinon au-dessus', 'Below the field, otherwise above')}</p>`, 'semantic.shadow.raised', 'box-shadow: var(--agtc-semantic-shadow-raised)'],
      ],
      practice: [
        [true, dropdown('Pays', 'Country', [['fr', 'France'], ['ca', 'Canada'], ['br', 'Brésil', 'Brazil'], ['jp', 'Japon', 'Japan'], ['ke', 'Kenya'], ['pe', 'Pérou', 'Peru'], ['no', 'Norvège', 'Norway']], say('placeholder', 'Choisir un pays', 'Choose a country')), ['Sept options ou plus, une seule réponse&nbsp;: une liste est le bon outil.', 'Seven options or more, one answer: a list is the right tool.']],
        [false, dropdown('Recevoir les alertes', 'Receive alerts', [['yes', 'Oui', 'Yes'], ['no', 'Non']]), ['Deux options&nbsp;: des boutons radio montrent les deux et se choisissent en un clic.', 'Two options: radio buttons show both and take one click.']],
      ],
      chooseTitle: ['Choisir la bonne liste', 'Choose the right control'],
      choose: [
        [null, 'agtc-radio-group', ['Deux à sept options, toutes visibles à la fois, dans un formulaire.', 'Two to seven options, all visible at once, in a form.']],
        [null, 'agtc-segmented', ['Deux à cinq options courtes dont l’effet est immédiat.', 'Two to five short options with an immediate effect.']],
        [null, 'agtc-select', ['Plus de sept options, une seule réponse.', 'More than seven options, one answer.']],
      ],
      keys: [['Tab', ['Atteint le champ. Liste ouverte, choisit la ligne en cours et passe au champ suivant.', 'Reaches the field. With the list open, chooses the current row and moves on.']], ['↓, Enter, Space', ['Ouvre la liste. Les flèches ne changent jamais la valeur sans l’ouvrir.', 'Opens the list. The arrows never change the value without opening it.']], ['↑ ↓, Home, End', ['Passent d’une option à l’autre, ou à la première et à la dernière.', 'Move from option to option, or to the first and the last.']], ['Enter, Space', ['Choisit la ligne en cours et ferme la liste.', 'Chooses the current row and closes the list.']], ['Escape', ['Ferme la liste sans changer la valeur.', 'Closes the list without changing the value.']], ['A – Z', ['Va à la prochaine option qui commence par cette lettre.', 'Goes to the next option that starts with that letter.']]],
      decisions: ['094', '111', '115', '122'],
    },
    badge: {
      lead: ['Une étiquette courte qui dit où en est une chose. Elle ne se clique pas.', 'A short label that says where something stands. It is not clickable.'],
      demo: pair(badge('success', 'Actif', 'Active'), badge('warning', 'En attente', 'Pending'), badge('danger', 'Refusé', 'Rejected'), badge('info', 'En cours', 'In progress'), badge('brand', 'Bêta', 'Beta'), badge('neutral', 'Brouillon', 'Draft')),
      rules: [
        [['Choisir selon le sens', 'Choose by meaning'], ['La variante dit l’état. La couleur suit.', 'The variant says the state. The color follows.'], '034', badge('success', 'Actif', 'Active'), 'component.badge.success.background', '<agtc-badge variant="success">'],
        [['Écrire l’état, pas seulement le colorer', 'Write the state, do not only color it'], ['Un mot ou une icône nommée. La couleur seule ne suffit pas.', 'A word or a named icon. Color alone is not enough.'], '045', `<agtc-badge variant="danger" icon="x" icon-only${label('Refusé', 'Rejected')}></agtc-badge>`, 'component.badge.danger.text', ['<agtc-badge icon="x" icon-only label="Refusé">', '<agtc-badge icon="x" icon-only label="Rejected">']],
        [['Rester petite dans un tableau', 'Stay small in a table'], ['La petite taille garde la ligne basse.', 'The small size keeps the row short.'], '034', badge('info', 'En cours', 'In progress', ' size="sm"'), 'component.badge.sm.font-size', '<agtc-badge size="sm">'],
      ],
      practice: [
        [true, badge('danger', 'Paiement refusé', 'Payment rejected'), ['Le mot dit ce qui se passe.', 'The word says what is happening.']],
        [false, badge('danger', 'Nouveau', 'New'), ['Le rouge annonce une erreur, pas une nouveauté.', 'Red announces an error, not something new.']],
      ],
      chooseTitle: ['Choisir la bonne variante', 'Choose the right variant'],
      choose: [
        [badge('neutral', 'Brouillon', 'Draft'), 'neutral', ['Un état sans jugement.', 'A state with no judgment.']],
        [badge('brand', 'Bêta', 'Beta'), 'brand', ['Une nouveauté ou une mise en avant.', 'Something new or highlighted.']],
        [badge('success', 'Actif', 'Active'), 'success', ['Terminé, approuvé, en service.', 'Done, approved, running.']],
        [badge('warning', 'En attente', 'Pending'), 'warning', ['Quelqu’un doit y regarder.', 'Someone should take a look.']],
        [badge('danger', 'Refusé', 'Rejected'), 'danger', ['Une erreur ou un refus.', 'An error or a rejection.']],
        [badge('info', 'En cours', 'In progress'), 'info', ['Un état qui va encore changer.', 'A state that will still change.']],
      ],
      decisions: ['034', '045'],
    },
    image: {
      lead: ['Une image qui réserve sa place avant d’arriver. La page ne saute pas pendant le chargement.', 'An image that keeps its place before it arrives. The page does not jump while loading.'],
      demo: image(768, 512, picture),
      rules: [
        [['Donner ses dimensions', 'Give its dimensions'], ['Le navigateur réserve la place exacte. Rien ne bouge quand l’image apparaît.', 'The browser keeps the exact space. Nothing moves when the image appears.'], '083', image(192, 128, picture), null, '<agtc-image width="768" height="512">'],
        [['Décrire, ou dire qu’elle décore', 'Describe it, or say it decorates'], ['Un texte remplace l’image pour qui ne la voit pas.', 'Text replaces the image for those who cannot see it.'], '083', `<p>${t('«&nbsp;Illustration de la marque Agentica&nbsp;»', '“Agentica brand illustration”')}</p>`, null, '<agtc-image alt="…">'],
        [['Prévoir l’échec', 'Plan for failure'], ['Si l’image ne vient pas, un cadre garde la place et le texte.', 'If the image does not come, a frame keeps the space and the text.'], '083', `<agtc-image src="../img/missing.png" width="240" height="120"${say('alt', 'Image absente, pour l’exemple', 'Missing image, for the example')}></agtc-image>`, 'component.image.fallback.background', '<agtc-image src="…" alt="…">'],
      ],
      practice: [
        [true, image(240, 160, picture), ['Les dimensions et le texte sont là.', 'The dimensions and the text are there.']],
        [false, image(160, 160, `${picture} fit="fill"`), ['L’image est déformée pour entrer dans le cadre.', 'The image is distorted to fit the frame.']],
      ],
      chooseTitle: ['Choisir comment elle remplit le cadre', 'Choose how it fills the frame'],
      choose: [
        [image(96, 96, `${picture} fit="cover"`), 'cover', ['Elle remplit le cadre, quitte à perdre les bords.', 'It fills the frame, even if the edges are lost.']],
        [image(96, 96, `${picture} fit="contain"`), 'contain', ['Elle reste entière, avec du vide autour.', 'It stays whole, with empty space around it.']],
        [null, 'priority', ['La plus grande image visible à l’arrivée. Une seule par page.', 'The largest image visible on arrival. Only one per page.']],
        [null, 'skeleton', ['Une grande image qui met du temps à venir.', 'A large image that takes time to come.']],
      ],
      decisions: ['083', '084'],
    },
    card: {
      lead: ['Un cadre qui rassemble ce qui va ensemble. Il ne se clique pas.', 'A frame that brings together what belongs together. It is not clickable.'],
      demo: `<agtc-card><b slot="header">${t('Compte', 'Account')}</b><p>${t('Vos informations personnelles et votre langue.', 'Your personal information and your language.')}</p><agtc-button slot="footer" variant="secondary">${t('Modifier', 'Edit')}</agtc-button></agtc-card>`,
      rules: [
        [['Laisser la carte tracer ses traits', 'Let the card draw its lines'], ['L’en-tête et le pied ajoutent leur séparateur dès qu’ils ont un contenu.', 'The header and the footer add their separator as soon as they hold content.'], '035', `<agtc-card padding="sm"><b slot="header">${t('En-tête', 'Header')}</b>${t('Corps', 'Body')}</agtc-card>`, 'component.card.default.border', '<div slot="header">'],
        [['Prendre une des quatre marges', 'Take one of the four paddings'], ['Aucune valeur libre&nbsp;: les cartes d’une page restent alignées.', 'No free value: the cards on a page stay aligned.'], '035', `<agtc-card padding="lg">${t('Grande marge', 'Large padding')}</agtc-card>`, 'component.card.padding-lg', '<agtc-card padding="lg">'],
        [['Porter une ombre seulement en relief', 'Cast a shadow only when raised'], ['L’ombre est un token. Elle change avec le thème.', 'The shadow is a token. It changes with the theme.'], '049', `<agtc-card variant="elevated">${t('En relief', 'Raised')}</agtc-card>`, 'component.card.elevated.shadow', '<agtc-card variant="elevated">'],
      ],
      practice: [
        [true, `<agtc-card padding="sm">${link('#card', 'Voir la facture de mars', 'See the March invoice')}</agtc-card>`, ['Un vrai lien, avec un texte clair, dans la carte.', 'A real link, with clear text, inside the card.']],
        [false, `<agtc-card padding="sm"><agtc-card padding="sm" variant="elevated">${t('Une carte dans une carte', 'A card inside a card')}</agtc-card></agtc-card>`, ['Des cadres dans des cadres&nbsp;: on ne sait plus ce qui va ensemble.', 'Frames inside frames: it is no longer clear what belongs together.']],
      ],
      chooseTitle: ['Choisir la bonne variante', 'Choose the right variant'],
      choose: [
        [card('default', 'Bordure', 'Border', ['Un trait fin', 'A thin line'], ' padding="sm"'), 'default', ['L’usage courant.', 'Everyday use.']],
        [card('elevated', 'Relief', 'Raised', ['Une ombre', 'A shadow'], ' padding="sm"'), 'elevated', ['Un contenu à remarquer en premier.', 'Content to notice first.']],
        [card('flat', 'Fond', 'Background', ['Un fond doux', 'A soft background'], ' padding="sm"'), 'flat', ['Un contenu secondaire, sans contour.', 'Secondary content, with no outline.']],
      ],
      decisions: ['035', '049'],
    },
    checkbox: {
      lead: ['Une case pour chaque option. On en coche aucune, une ou plusieurs.', 'One box per option. Check none, one or several.'],
      demo: `<div class="stack">${box('Reçus par courriel', 'Receipts by email', ' checked')}${box('Rappels de paiement', 'Payment reminders')}${box('Nouveautés', 'News')}</div>`,
      rules: [
        [['Garder la forme carrée', 'Keep it square'], ['Un rond annonce un choix unique. Un carré en permet plusieurs.', 'A circle announces a single choice. A square allows several.'], '037', box('Rappels', 'Reminders', ' checked'), 'component.checkbox.default.radius', ['<agtc-checkbox label="Rappels">', '<agtc-checkbox label="Reminders">']],
        [['Rester visible au repos', 'Stay visible at rest'], ['Le contour de la case vide se voit avec au moins 3&nbsp;pour&nbsp;1.', 'The outline of the empty box shows at 3&nbsp;to&nbsp;1 or more.'], '093', box('Nouveautés', 'News'), 'component.checkbox.default.border', 'border-color: var(--agtc-component-checkbox-default-border)'],
        [['Partir avec le formulaire', 'Go with the form'], ['Cochée, elle envoie son nom et sa valeur, comme une case native.', 'When checked, it submits its name and value, like a native box.'], '111', `<p><code>news=on</code></p>`, null, '<agtc-checkbox name="news">'],
      ],
      practice: [
        [true, box('Recevoir les nouveautés', 'Receive the news'), ['La phrase est positive, et la case part vide.', 'The sentence is positive, and the box starts empty.']],
        [false, box('Ne pas recevoir les nouveautés', 'Do not receive the news', ' checked'), ['Il faut réfléchir deux fois pour comprendre ce qu’on accepte.', 'You have to think twice to understand what you accept.']],
      ],
      chooseTitle: ['Choisir le bon contrôle', 'Choose the right control'],
      choose: [
        [box('Rappels', 'Reminders', ' checked'), 'agtc-checkbox', ['Plusieurs réponses possibles, prises en compte à l’envoi.', 'Several answers possible, taken into account on submit.']],
        [toggle('Rappels', 'Reminders', ' checked'), 'agtc-toggle', ['Un réglage qui s’applique tout de suite.', 'A setting that applies right away.']],
        [radios('one-a', 'mail', 'Rappel', 'Reminder', [['mail', 'Courriel', 'Email']]), 'agtc-radio-group', ['Une seule réponse parmi plusieurs.', 'A single answer among several.']],
        [box('Tout sélectionner', 'Select all', ' indeterminate'), 'indeterminate', ['La case d’un groupe dont une partie seulement est cochée.', 'The box of a group where only some are checked.']],
      ],
      keys: [['Tab', ['Atteint la case.', 'Reaches the box.']], ['Space', ['Coche ou décoche.', 'Checks or unchecks.']]],
      decisions: ['037', '093', '111'],
    },
    radio: {
      lead: ['Plusieurs options, une seule réponse. Les boutons vont toujours en groupe.', 'Several options, a single answer. Radio buttons always come in a group.'],
      demo: radios('plan', 'pro', 'Formule', 'Plan', [['free', 'Gratuite', 'Free'], ['pro', 'Pro', 'Pro'], ['team', 'Équipe, bientôt', 'Team, soon', ' disabled']]),
      rules: [
        [['Toujours en groupe', 'Always in a group'], ['Le groupe porte le nom, garde un seul choix et gère les flèches du clavier.', 'The group carries the name, keeps a single choice and handles the arrow keys.'], '038', radios('size', 'm', 'Taille', 'Size', [['s', 'Petite', 'Small'], ['m', 'Moyenne', 'Medium']]), null, ['<agtc-radio-group label="Taille">', '<agtc-radio-group label="Size">']],
        [['Garder la forme ronde', 'Keep it round'], ['Un carré annonce qu’on peut en cocher plusieurs.', 'A square announces that several can be checked.'], '038', radios('round', 'a', 'Exemple', 'Example', [['a', 'Choisie', 'Chosen']]), 'component.radio.default.fill', ['<agtc-radio value="m">Moyenne</agtc-radio>', '<agtc-radio value="m">Medium</agtc-radio>']],
        [['Partir avec le formulaire', 'Go with the form'], ['Le groupe envoie la valeur choisie. Il peut rendre la réponse obligatoire.', 'The group submits the chosen value. It can make the answer required.'], '111', '<p><code>plan=pro</code></p>', null, '<agtc-radio-group name="plan" required>'],
      ],
      practice: [
        [true, radios('good', 'week', 'Rappel', 'Reminder', [['day', 'Chaque jour', 'Every day'], ['week', 'Chaque semaine', 'Every week']]), ['Le choix le plus courant est déjà fait.', 'The most common choice is already made.']],
        [false, radios('bad', '', 'Rappel', 'Reminder', [['yes', 'Oui', 'Yes']]), ['Une seule option&nbsp;: une case à cocher suffit.', 'A single option: a checkbox is enough.']],
      ],
      chooseTitle: ['Choisir le bon contrôle', 'Choose the right control'],
      choose: [
        [radios('one-b', 'mail', 'Rappel', 'Reminder', [['mail', 'Courriel', 'Email'], ['sms', 'Texto', 'Text']]), 'agtc-radio-group', ['Une réponse dans un formulaire, avec toutes les options visibles.', 'An answer in a form, with every option visible.']],
        [segmented('list', 'Affichage', 'View', [['list', 'Liste', 'List'], ['grid', 'Grille', 'Grid']]), 'agtc-segmented', ['Deux à cinq options courtes, avec un effet immédiat.', 'Two to five short options, with immediate effect.']],
        [box('Rappels', 'Reminders'), 'agtc-checkbox', ['Plusieurs réponses possibles.', 'Several answers possible.']],
      ],
      keys: [['Tab', ['Entre dans le groupe, puis en sort.', 'Enters the group, then leaves it.']], ['← ↑ ↓ →', ['Passe à l’option voisine et la choisit.', 'Moves to the next option and chooses it.']], ['Space', ['Choisit l’option en cours.', 'Chooses the current option.']]],
      decisions: ['038', '093', '111'],
    },
    toggle: {
      lead: ['Un réglage allumé ou éteint. Il s’applique tout de suite, sans bouton Enregistrer.', 'A setting that is on or off. It applies right away, with no Save button.'],
      demo: `<div class="stack">${toggle('Notifications', 'Notifications', ' checked')}${toggle('Sauvegarde automatique', 'Auto-save')}</div>`,
      rules: [
        [['Agir tout de suite', 'Act right away'], ['Aucune étape de plus. Si un envoi est nécessaire, prenez une case à cocher.', 'No extra step. If something must be submitted, use a checkbox.'], '039', toggle('Son', 'Sound', ' checked'), null, "toggle.addEventListener('agtc-change', …)"],
        [['Montrer l’état par la position', 'Show the state by position'], ['La couleur le répète, elle ne le dit jamais seule.', 'Color repeats it, and never says it alone.'], '039', pair(toggle('Éteint', 'Off'), toggle('Allumé', 'On', ' checked')), 'component.toggle.default.track-on', '<agtc-toggle checked>'],
        [['Rester un vrai contrôle', 'Stay a real control'], ['Dans un formulaire, il envoie sa valeur comme une case native.', 'In a form, it submits its value like a native box.'], '111', '<p><code>sound=on</code></p>', null, '<agtc-toggle name="sound">'],
      ],
      practice: [
        [true, toggle('Mode hors ligne', 'Offline mode'), ['Le libellé nomme le réglage. Il ne change pas avec l’état.', 'The label names the setting. It does not change with the state.']],
        [false, toggle('J’accepte les conditions', 'I accept the terms'), ['Un accord se donne à l’envoi&nbsp;: prenez une case à cocher.', 'Agreement is given on submit: use a checkbox.']],
      ],
      chooseTitle: ['Choisir le bon contrôle', 'Choose the right control'],
      choose: [
        [toggle('Son', 'Sound', ' checked'), 'agtc-toggle', ['L’effet est immédiat.', 'The effect is immediate.']],
        [box('Son', 'Sound', ' checked'), 'agtc-checkbox', ['L’effet vient à l’envoi du formulaire.', 'The effect comes when the form is submitted.']],
        [segmented('low', 'Son', 'Sound', [['low', 'Bas', 'Low'], ['high', 'Fort', 'High']]), 'agtc-segmented', ['Le réglage a plus de deux valeurs, ou deux valeurs à nommer.', 'The setting has more than two values, or two values to name.']],
      ],
      keys: [['Tab', ['Atteint l’interrupteur.', 'Reaches the switch.']], ['Space', ['Allume ou éteint.', 'Turns on or off.']]],
      decisions: ['039', '111'],
    },
    table: {
      lead: ['Des données à lire et à comparer. Il existe en composant et en classe, sur un tableau HTML.', 'Data to read and compare. It comes as a component and as a class, on an HTML table.'],
      demo: steps(),
      rules: [
        [['Nommer le tableau', 'Name the table'], ['Un titre dit ce qu’il contient. Il peut rester masqué.', 'A caption says what it holds. It can stay hidden.'], '040', `<p>${t('Pas d’espacement', 'Spacing steps')}</p>`, 'component.table.default.caption-text', '<agtc-table caption="…" caption-hidden>'],
        [['Aligner les nombres à droite', 'Align numbers to the right'], ['Les unités tombent l’une sous l’autre. On compare d’un coup d’œil.', 'Units line up under each other. You compare at a glance.'], '040', `<table class="agtc-table"><tbody><tr><td class="num">4&nbsp;px</td></tr><tr><td class="num">16&nbsp;px</td></tr></tbody></table>`, null, '<td class="num">'],
        [['Défiler sans déborder', 'Scroll without overflowing'], ['Sur un téléphone, le tableau défile seul. La page ne bouge pas.', 'On a phone, the table scrolls on its own. The page does not move.'], '054', `<p>${t('Au clavier aussi', 'With a keyboard too')}</p>`, null, '<div class="table-wrap" tabindex="0">'],
      ],
      practice: [
        [true, steps('', false), ['L’identifiant vient en premier, le nombre à droite.', 'The identifier comes first, the number on the right.']],
        [false, `<table class="agtc-table" role="presentation"><tbody><tr><td>${t('Mon profil', 'My profile')}</td><td>${button('ghost', 'Modifier', 'Edit')}</td></tr></tbody></table>`, ['Un tableau pour placer des éléments&nbsp;: prenez une carte.', 'A table to place elements: use a card.']],
      ],
      chooseTitle: ['Choisir la bonne forme', 'Choose the right form'],
      choose: [
        [null, 'agtc-table', ['Les données viennent du code&nbsp;: colonnes et lignes en propriétés.', 'The data comes from code: columns and rows as properties.']],
        [null, 'class="agtc-table"', ['Le tableau est déjà dans la page HTML.', 'The table is already in the HTML page.']],
        [null, 'striped', ['Beaucoup de colonnes&nbsp;: le fond alterné aide l’œil à suivre.', 'Many columns: alternating backgrounds help the eye follow.']],
        [null, 'density="comfortable"', ['Peu de lignes, à lire plutôt qu’à balayer.', 'Few rows, to read rather than scan.']],
      ],
      decisions: ['040', '054'],
    },
    'code-block': {
      lead: ['Du code à lire et à copier. Il garde un fond sombre dans les deux thèmes.', 'Code to read and copy. It keeps a dark background in both themes.'],
      demo: snippet('<agtc-badge variant="success">\n  Approved\n</agtc-badge>'),
      rules: [
        [['Copier en un geste', 'Copy in one move'], ['Le bouton dit «&nbsp;Copié&nbsp;», et les lecteurs d’écran l’annoncent.', 'The button says “Copied”, and screen readers announce it.'], '041', `<p>${t('Copié&nbsp;!', 'Copied!')}</p>`, 'component.code-block.default.copy-background', '<agtc-code-block copy-label="…">'],
        [['Ne jamais couper une ligne', 'Never break a line'], ['Une ligne longue défile. Le code reste juste.', 'A long line scrolls. The code stays correct.'], '041', `<p>${t('Défilement horizontal', 'Horizontal scrolling')}</p>`, null, 'overflow-x: auto'],
        [['Garder la même famille de lettres', 'Keep the same type family'], ['Atkinson Hyperlegible Mono distingue le zéro et la lettre O.', 'Atkinson Hyperlegible Mono tells the digit zero from the letter O.'], '028', '<p><code>0 O 1 l I</code></p>', 'semantic.typography.mono.family', 'font-family: var(--agtc-semantic-typography-mono-family)'],
      ],
      practice: [
        [true, snippet('npm install @agentica-ds/tokens'), ['La commande est complète, prête à coller.', 'The command is complete, ready to paste.']],
        [false, snippet('$ npm install …\nadded 1 package'), ['Le signe $ et la réponse se copient aussi.', 'The $ sign and the reply get copied too.']],
      ],
      chooseTitle: ['Choisir la bonne forme', 'Choose the right form'],
      choose: [
        [null, 'agtc-code-block', ['Dans une application, avec un nom de fichier si besoin.', 'In an application, with a file name if needed.']],
        [null, 'pre class="code-block"', ['Dans une page HTML déjà écrite, comme ce site.', 'In an HTML page already written, like this site.']],
        [null, 'code', ['Un nom ou une valeur, dans une phrase.', 'A name or a value, in a sentence.']],
      ],
      decisions: ['041', '028'],
    },
    banner: {
      lead: ['Un message dans la page&nbsp;: une information, une réussite, un avertissement ou une erreur.', 'A message in the page: information, success, a warning or an error.'],
      demo: banner('warning', ['Paiement en retard', 'Late payment'], ['La facture de mars reste à payer.', 'The March invoice is still to be paid.']),
      rules: [
        [['Dire la gravité en mots', 'Say the severity in words'], ['Une icône pour l’œil, un mot pour les lecteurs d’écran. La couleur ne fait que répéter.', 'An icon for the eye, a word for screen readers. Color only repeats it.'], '042', banner('danger', null, ['Paiement refusé.', 'Payment rejected.']), 'component.banner.danger.accent', '<agtc-banner variant="danger">'],
        [['Annoncer seulement ce qui arrive', 'Announce only what just happened'], ['Un message présent dès l’ouverture ne coupe pas la lecture.', 'A message present from the start does not interrupt reading.'], '042', banner('success', null, ['Modifications enregistrées.', 'Changes saved.']), null, '<agtc-banner live="polite">'],
        [['Laisser l’erreur en place', 'Leave the error in place'], ['Une erreur ne disparaît jamais toute seule.', 'An error never disappears on its own.'], '045', `<p>${t('Fermée par la personne, jamais par une minuterie', 'Closed by the person, never by a timer')}</p>`, null, '<agtc-banner dismissible>'],
      ],
      practice: [
        [true, banner('danger', ['Connexion perdue', 'Connection lost'], ['Vos changements sont gardés. Réessayez dans un instant.', 'Your changes are kept. Try again in a moment.']), ['Ce qui se passe, puis quoi faire.', 'What is happening, then what to do.']],
        [false, banner('danger', ['Erreur', 'Error'], ['Une erreur est survenue.', 'An error occurred.']), ['Ni cause, ni solution.', 'No cause, no solution.']],
      ],
      chooseTitle: ['Choisir la bonne variante', 'Choose the right variant'],
      choose: [
        [banner('info', null, ['Lecture seule.', 'Read only.']), 'info', ['Une précision utile, sans urgence.', 'A useful detail, with no urgency.']],
        [banner('success', null, ['C’est enregistré.', 'Saved.']), 'success', ['Une action vient de réussir.', 'An action has just succeeded.']],
        [banner('warning', null, ['Trois fichiers liés.', 'Three linked files.']), 'warning', ['Une conséquence à connaître avant de continuer.', 'A consequence to know before going on.']],
        [banner('danger', null, ['Envoi impossible.', 'Could not send.']), 'danger', ['Quelque chose bloque.', 'Something is blocked.']],
      ],
      decisions: ['042', '045'],
    },
    link: {
      lead: ['Il mène ailleurs. Le trait dessous le dit, même sans la couleur.', 'It leads somewhere else. The underline says so, even without color.'],
      demo: `<p class="large">${t('Lire la', 'Read the')} ${link('../decisions/adr-043.html', 'décision sur les liens', 'decision about links')}.</p>`,
      rules: [
        [['Souligner dans un texte', 'Underline in text'], ['La couleur seule ne suffit pas pour repérer un lien.', 'Color alone is not enough to spot a link.'], '043', link('#link', 'Voir la facture', 'See the invoice'), 'component.link.default.text', '<agtc-link href="…">'],
        [['Prévenir avant de sortir', 'Warn before leaving'], ['Une icône à l’écran, une phrase pour les lecteurs d’écran.', 'An icon on screen, a sentence for screen readers.'], '043', link('https://lucide.dev', 'Lucide', 'Lucide', ` external${away}`), null, '<agtc-link href="https://…" external>'],
        [['Écrire avec le turquoise foncé', 'Write with the dark teal'], ['Le turquoise des boutons remplit. Celui des liens reste lisible en petit.', 'The teal of buttons fills. The teal of links stays readable when small.'], '113', `<i class="swatch" style="background:var(--agtc-component-link-default-text)"></i>${sample}`, 'component.link.default.text', 'color: var(--agtc-component-link-default-text)'],
      ],
      practice: [
        [true, link('#link', 'Télécharger le reçu de mars', 'Download the March receipt'), ['Le texte se comprend seul, hors de la phrase.', 'The text makes sense on its own, out of the sentence.']],
        [false, `<p>${t('Pour le reçu,', 'For the receipt,')} ${link('#link', 'cliquez ici', 'click here')}</p>`, ['Lu seul, ce lien ne dit pas où il mène.', 'Read alone, this link does not say where it leads.']],
      ],
      chooseTitle: ['Lien ou bouton&nbsp;?', 'Link or button?'],
      choose: [
        [link('#link', 'Mes factures', 'My invoices'), 'agtc-link', ['La personne change de page ou d’endroit.', 'The person goes to another page or place.']],
        [button('secondary', 'Payer', 'Pay'), 'agtc-button', ['La personne fait quelque chose.', 'The person does something.']],
        [link('#link', 'Factures', 'Invoices', ' underline="hover"'), 'underline="hover"', ['Un menu, où tout est déjà un lien.', 'A menu, where everything is already a link.']],
      ],
      decisions: ['043', '113'],
    },
    segmented: {
      lead: ['Un choix entre deux et cinq options courtes. L’effet est immédiat.', 'A choice between two and five short options. The effect is immediate.'],
      demo: segmented('week', 'Période', 'Period', [['day', 'Jour', 'Day'], ['week', 'Semaine', 'Week'], ['month', 'Mois', 'Month']]),
      rules: [
        [['Toujours un choix actif', 'Always one active choice'], ['Il y a une réponse dès le départ, et jamais deux.', 'There is an answer from the start, and never two.'], '044', segmented('list', 'Affichage', 'View', [['list', 'Liste', 'List'], ['grid', 'Grille', 'Grid']]), 'component.segmented.default.selected-background', '<agtc-segmented value="list">'],
        [['Montrer le choix autrement que par la couleur', 'Show the choice with more than color'], ['Un fond plein et un texte plus gras.', 'A solid background and bolder text.'], '044', segmented('en', 'Langue', 'Language', [['fr', 'FR', 'FR'], ['en', 'EN', 'EN']]), 'component.segmented.default.selected-text', 'aria-current="true"'],
        [['Nommer le groupe', 'Name the group'], ['Le nom dit ce qu’on règle. Il est lu avant les options.', 'The name says what is being set. It is read before the options.'], '044', `<p>${t('Période', 'Period')}</p>`, null, ['<agtc-segmented label="Période">', '<agtc-segmented label="Period">']],
      ],
      practice: [
        [true, segmented('b', 'Densité', 'Density', [['a', 'Compacte', 'Compact'], ['b', 'Normale', 'Normal']]), ['Des mots courts, de longueur proche.', 'Short words, of similar length.']],
        [false, segmented('a', 'Densité', 'Density', [['a', 'La plus compacte possible', 'As compact as possible'], ['b', 'Normale', 'Normal']]), ['Un libellé trop long déséquilibre le contrôle.', 'A label that is too long unbalances the control.']],
      ],
      chooseTitle: ['Choisir le bon contrôle', 'Choose the right control'],
      choose: [
        [segmented('list', 'Affichage', 'View', [['list', 'Liste', 'List'], ['grid', 'Grille', 'Grid']]), 'agtc-segmented', ['Changer un affichage, tout de suite.', 'Change a display, right away.']],
        [radios('one-c', 'mail', 'Rappel', 'Reminder', [['mail', 'Courriel', 'Email'], ['sms', 'Texto', 'Text']]), 'agtc-radio-group', ['Répondre dans un formulaire.', 'Answer in a form.']],
        [null, 'agtc-tabs', ['Changer le contenu affiché dessous.', 'Change the content shown below.']],
      ],
      keys: [['Tab', ['Passe d’une option à l’autre.', 'Moves from one option to the next.']], ['Enter, Space', ['Choisit l’option.', 'Chooses the option.']]],
      decisions: ['044'],
    },
    tabs: {
      lead: ['Plusieurs contenus à la même place. Un onglet montre le sien et cache les autres.', 'Several contents in the same place. A tab shows its own and hides the others.'],
      demo: tabs('demo', [['use', 'Usage', 'Use'], ['tokens', 'Tokens', 'Tokens'], ['access', 'Accessibilité', 'Accessibility']], [['use', 'Quand et comment l’utiliser.', 'When and how to use it.'], ['tokens', 'Les valeurs qu’il lit.', 'The values it reads.'], ['access', 'Ce que lit un lecteur d’écran.', 'What a screen reader reads.']]),
      rules: [
        [['Relier l’onglet à son contenu', 'Link the tab to its content'], ['Un lecteur d’écran annonce l’onglet, sa place et le contenu qu’il ouvre.', 'A screen reader announces the tab, its position and the content it opens.'], '056', `<p>${t('«&nbsp;Usage, onglet, 1 sur 3&nbsp;»', '“Use, tab, 1 of 3”')}</p>`, null, '<div slot="use">'],
        [['Suivre les flèches', 'Follow the arrows'], ['Le contenu change en passant d’un onglet à l’autre.', 'The content changes as you move from tab to tab.'], '056', '<p><kbd>←</kbd> <kbd>→</kbd></p>', null, '<agtc-tabs activation="auto">'],
        [['Oublier ce qui a été visité', 'Forget what was visited'], ['Un onglet déjà ouvert garde la même couleur que les autres.', 'A tab already opened keeps the same color as the others.'], '047', `<i class="swatch" style="background:var(--agtc-component-tabs-default-tab-text)"></i>${sample}`, 'component.tabs.default.tab-text', 'color: var(--agtc-component-tabs-default-tab-text)'],
      ],
      practice: [
        [true, tabs('good', [['a', 'Factures', 'Invoices'], ['b', 'Reçus', 'Receipts']], [['a', 'Deux factures', 'Two invoices'], ['b', 'Cinq reçus', 'Five receipts']]), ['Des noms courts, au-dessus du contenu.', 'Short names, above the content.']],
        [false, tabs('bad', [['a', 'FACTURES', 'INVOICES']], [['a', 'Deux factures', 'Two invoices']]), ['Un seul onglet, en capitales&nbsp;: un titre suffit.', 'A single tab, in capitals: a heading is enough.']],
      ],
      chooseTitle: ['Choisir la bonne navigation', 'Choose the right navigation'],
      choose: [
        [null, 'agtc-tabs', ['Des contenus voisins, sur la même page.', 'Neighboring contents, on the same page.']],
        [null, 'agtc-top-nav', ['Des pages différentes.', 'Different pages.']],
        [null, 'agtc-segmented', ['Un réglage, sans contenu à cacher.', 'A setting, with no content to hide.']],
      ],
      keys: [['Tab', ['Entre dans la barre, puis va au contenu.', 'Enters the bar, then goes to the content.']], ['← →', ['Passe à l’onglet voisin et l’ouvre.', 'Moves to the next tab and opens it.']], ['Home, End', ['Va au premier ou au dernier onglet.', 'Goes to the first or the last tab.']]],
      decisions: ['056', '047'],
    },
    'feature-card': {
      lead: ['Une idée en quelques mots, avec un titre et une icône. Elle se pose sur un fond sombre.', 'An idea in a few words, with a heading and an icon. It sits on a dark background.'],
      dark: true,
      demo: feature('default', ['Accessibilité', 'Accessibility'], ['WCAG 2.2 AA, vérifié avant chaque fusion.', 'WCAG 2.2 AA, checked before every merge.']),
      rules: [
        [['Donner le bon niveau de titre', 'Give the right heading level'], ['Le titre suit celui de la page. Aucun niveau n’est sauté.', 'The heading follows the one of the page. No level is skipped.'], '063', `<p>${t('Titre de niveau 3', 'Level 3 heading')}</p>`, null, '<agtc-feature-card heading-level="3">'],
        [['Suivre le contexte', 'Follow the context'], ['La variante marketing reste dans les pages de présentation.', 'The marketing variant stays on overview pages.'], '057', `<i class="swatch" style="background:var(--agtc-semantic-color-brand-accent)"></i>${sample}`, 'semantic.color.brand.accent', '<agtc-feature-card variant="marketing">'],
        [['Respecter le mouvement réduit', 'Respect reduced motion'], ['Le trait du bas s’affiche en entier, sans animation.', 'The bottom line shows in full, with no animation.'], '063', `<i class="swatch" style="background:var(--agtc-semantic-color-action-primary)"></i>${sample}`, 'semantic.color.action.primary', '@media (prefers-reduced-motion: reduce)'],
      ],
      practice: [
        [true, feature('default', ['Développeurs', 'Developers'], ['Un composant, tous les frameworks.', 'One component, every framework.']), ['Une phrase ou deux, pas plus.', 'One or two sentences, no more.']],
        [false, feature('default', ['Développeurs', 'Developers'], ['Des composants, des tokens, des exemples, des guides, des tests, un changelog et un audit complet pour toutes les équipes.', 'Components, tokens, examples, guides, tests, a changelog and a complete audit for every team.']), ['Trop d’idées pour une seule carte.', 'Too many ideas for a single card.']],
      ],
      chooseTitle: ['Choisir la bonne carte', 'Choose the right card'],
      choose: [
        [null, 'agtc-feature-card', ['Présenter une idée, sans action.', 'Present an idea, with no action.']],
        [null, 'agtc-card', ['Rassembler des informations ou des actions.', 'Gather information or actions.']],
      ],
      decisions: ['063', '057'],
    },
    'top-nav': {
      lead: ['Le menu principal d’un site. Chaque entrée ouvre une page.', 'The main menu of a site. Each entry opens a page.'],
      wide: true,
      demo: topNav([{ href: '#/invoices', labelFr: 'Factures', labelEn: 'Invoices' }, { href: '#/receipts', labelFr: 'Reçus', labelEn: 'Receipts' }, { href: '#/account', labelFr: 'Compte', labelEn: 'Account' }, { href: '#/pay', labelFr: 'Payer', labelEn: 'Pay', cta: true }]),
      rules: [
        [['Rester une navigation', 'Stay a navigation'], ['Des liens, jamais des onglets. Les lecteurs d’écran y sautent directement.', 'Links, never tabs. Screen readers jump straight to it.'], '060', `<p>${t('«&nbsp;Factures, lien, page courante&nbsp;»', '“Invoices, link, current page”')}</p>`, null, 'aria-current="page"'],
        [['Marquer la page ouverte', 'Mark the open page'], ['Un trait dessous et un texte plus gras, sans fond plein.', 'An underline and bolder text, with no solid background.'], '060', `<i class="swatch" style="background:var(--agtc-component-top-nav-tab-indicator-color)"></i>${sample}`, 'component.top-nav.tab.indicator-color', '<agtc-top-nav current="/invoices">'],
        [['Oublier ce qui a été visité', 'Forget what was visited'], ['Une entrée garde la même couleur, déjà ouverte ou non.', 'An entry keeps the same color, opened before or not.'], '047', `<i class="swatch" style="background:var(--agtc-component-top-nav-tab-color)"></i>${sample}`, 'component.top-nav.tab.color', 'color: var(--agtc-component-top-nav-tab-color)'],
      ],
      practice: [
        [true, topNav([{ href: '#/invoices', labelFr: 'Factures', labelEn: 'Invoices' }, { href: '#/receipts', labelFr: 'Reçus', labelEn: 'Receipts' }, { href: '#/pay', labelFr: 'Payer', labelEn: 'Pay', cta: true }]), ['Une seule action mise en avant.', 'A single action stands out.']],
        [false, topNav([{ href: '#/invoices', labelFr: 'Factures', labelEn: 'Invoices', cta: true }, { href: '#/receipts', labelFr: 'Reçus', labelEn: 'Receipts', cta: true }, { href: '#/pay', labelFr: 'Payer', labelEn: 'Pay', cta: true }]), ['Tout ressort&nbsp;: on ne voit plus où l’on est.', 'Everything stands out: you no longer see where you are.']],
      ],
      chooseTitle: ['Choisir la bonne navigation', 'Choose the right navigation'],
      choose: [
        [null, 'agtc-top-nav', ['Des pages différentes.', 'Different pages.']],
        [null, 'agtc-tabs', ['Des contenus voisins, sur la même page.', 'Neighboring contents, on the same page.']],
      ],
      keys: [['Tab', ['Passe d’un lien à l’autre.', 'Moves from one link to the next.']], ['Enter', ['Ouvre la page.', 'Opens the page.']]],
      decisions: ['060', '047', '087'],
    },
  };
};
