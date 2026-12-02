function mountPortfolio(root, adapter) {
  'use strict';
  const {projects, home, about, skills, contact} = content;
  const main = root.querySelector('[data-catalogue]') || root.querySelector('main');
  const lifetime = new AbortController();
  const listen = (element, type, callback) => element.addEventListener(type, callback, {signal:lifetime.signal});
  const href = value => adapter?.href(value) || value;
  const menu = root.querySelector('#menu');
  const gallery = root.querySelector('#gallery');
  const galleryViewport = root.querySelector('#gallery-viewport');
  const galleryZoom = root.querySelector('#gallery-zoom');
  const menuButton = root.querySelector('#open-menu');
  const motion = root.querySelector('#reduce-motion');
  const motionKey = 'nateos:reduced-motion';
  let selected = 0;
  let chapter = null;
  let activeTab = 0;
  let activeScene = 0;
  let returnFocus = null;
  let currentRoute;

  const chars = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'};
  const escape = value => String(value).replace(/[&<>"]/g, char => chars[char]);
  const paragraphs = items => items.map(item => `<p>${escape(item)}</p>`).join('');
  const anchor = (item, tab = item.tabs[0]) => href(`#chapitre/${item.id}/${tab.id}`);

  function editorialCard(text, image) {
    const [label, ...body] = text.split(' — ');
    const questionEnd = body.length ? -1 : label.indexOf(' ? ');
    const title = body.length ? label : questionEnd >= 0 ? label.slice(0, questionEnd + 2) : '';
    const description = body.length ? body.join(' — ') : label.slice(questionEnd + 3);
    return `<section class="editorial-card">
      ${title ? `<h3>${escape(title)}</h3>` : ''}
      <p>${escape(questionEnd === -1 && !body.length ? text : description)}</p>
      ${image ? `<figure><img src="${image.file}" alt="${escape(image.alt)}"><figcaption>${escape(image.caption)}</figcaption></figure>` : ''}
    </section>`;
  }

  function renderLobby() {
    main.innerHTML = `
      <section class="lobby" aria-labelledby="lobby-title">
        <header class="lobby-heading home-intro">
          <div>
            <p class="eyebrow">${escape(home.name)} <span class="home-role">${escape(home.label)}</span></p>
            <h1 id="lobby-title" tabindex="-1">${escape(home.title)}</h1>
            ${paragraphs(home.intro)}
            <div class="action-row">
              <a class="primary" href="${href('#chapitres')}">${escape(home.action)} <span aria-hidden="true">↓</span></a>
              <a class="secondary" href="${href('https://nathaniel-dev.fr/services/')}">${escape(home.services)}</a>
            </div>
          </div>
        </header>
        <div class="catalogue-heading">
          <h2 id="chapitres" tabindex="-1">Choisir un chapitre</h2>
          <p class="chapter-count">Cinq projets</p>
        </div>
        <div id="selected-chapter" role="tabpanel" tabindex="0" class="stage"></div>
        <div class="chapter-picker" role="tablist" aria-label="Chapitres">
          ${projects.map((item, index) => `
            <button id="picker-${item.id}" class="chapter-choice" type="button" role="tab"
              aria-controls="selected-chapter" aria-selected="false" tabindex="-1" data-pick="${index}">
              <span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><strong>${escape(item.title)}</strong>
            </button>`).join('')}
        </div>
        <p id="keyboard-hint">Sélection des chapitres <kbd>←</kbd> <kbd>→</kbd> <kbd>Entrée</kbd></p>
      </section>`;
    selectChapter(selected);
  }

  function selectChapter(index, focus = false) {
    selected = (index + projects.length) % projects.length;
    const item = projects[selected];
    const preview = item.scenes?.[0] || item.preview;
    const stage = root.querySelector('#selected-chapter');
    stage.dataset.preview = item.id;
    stage.setAttribute('aria-labelledby', `picker-${item.id}`);
    stage.innerHTML = `
      <div class="stage-copy">
        <p class="eyebrow">${escape(item.state)}</p>
        <h2>${escape(item.title)}</h2>
        <p class="stage-subtitle">${escape(item.subtitle)}</p>
        <p class="stage-description">${escape(item.description)}</p>
        ${item.tabs ? `<a class="primary" href="${anchor(item)}">Ouvrir le chapitre <span aria-hidden="true">→</span></a>` : '<p class="stage-pending">Aperçu · Chapitre à venir</p>'}
      </div>
      <img class="stage-media" src="${preview.file}" alt="${escape(preview.alt)}">
      <span class="stage-caption">${escape(preview.title)}</span>`;
    for (const tab of main.querySelectorAll('[data-pick]')) {
      const current = Number(tab.dataset.pick) === selected;
      tab.setAttribute('aria-selected', String(current));
      tab.tabIndex = current ? 0 : -1;
      if (focus && current) tab.focus();
    }
  }

  function chromiaDiagram(tab) {
    const nodes = tab.id === 'vision'
      ? ['Couleurs initiales', 'Brief · Personnalité, univers, support', 'Trois directions']
      : ['Interface React', 'Moteur colorimétrique · OKLCH et WCAG', 'Gestion des projets · Stockage local'];
    return `<figure class="diagram diagram-${tab.id}">
      ${tab.id === 'vision' ? '<div class="swatches" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' : ''}
      <figcaption>Schéma illustratif</figcaption><ol>${nodes.map(node => `<li>${escape(node)}</li>`).join('')}</ol>
    </figure>`;
  }

  function chapterGallery(item) {
    const scene = item.scenes[activeScene];
    return `<div class="chromia-layout${item.scenes.length === 1 ? ' single-capture' : ''}">
      <div class="chromia-frame">
        <button class="capture-button" type="button" data-zoom aria-haspopup="dialog">
          <img src="${scene.file}" alt="${escape(scene.alt)}" id="chapter-image">
          <span class="image-caption"><strong id="scene-label">${escape(scene.title)}</strong> <span>Agrandir <b aria-hidden="true">↗</b></span></span>
        </button>
        <p class="scene-description" id="scene-description">${escape(scene.caption)}</p>
      </div>
      ${item.scenes.length > 1 ? `<div class="chromia-options" role="group" aria-label="Captures du chapitre">
        ${item.scenes.map((itemScene, index) => `
          <button class="scene-button" type="button" data-scene="${index}" aria-pressed="${index === activeScene}">
            <span class="dot" aria-hidden="true"></span>${escape(itemScene.title)}
          </button>`).join('')}
      </div>` : ''}
    </div>`;
  }

  function renderChapter(item) {
    activeScene = 0;
    selected = projects.indexOf(item);
    const accent = item.wordmarkAccent;
    const wordmark = accent
      ? escape(item.title.slice(0,-accent.length)) + '<span>' + escape(accent) + '</span>'
      : escape(item.title);
    const actions = item.actions?.map(action => `<a class="${action.primary ? 'primary chromia-link' : 'secondary chromia-source'}"
      href="${escape(action.href)}" target="_blank" rel="noopener noreferrer">${escape(action.label)} <span aria-hidden="true">↗</span></a>`).join('');
    main.innerHTML = `
      <article class="chapter chapter-${item.id}">
        <div class="chapter-wrap">
          <nav class="chapter-nav" aria-label="Navigation du chapitre">
            <a class="chapter-home" href="${href('#chapitres')}"><span aria-hidden="true">←</span> Chapitres</a>
          </nav>
          <header class="chapter-header ${item.id}-header">
            ${item.cover ? `<img class="chapter-cover-art" src="${item.cover.file}" alt="">` : ''}
            <div>
              <p class="eyebrow">Chapitre ${String(selected + 1).padStart(2, '0')} · ${escape(item.state)}</p>
              <p class="chapter-wordmark">${wordmark}</p>
              <h1 tabindex="-1">${escape(item.subtitle)}</h1>
              <p class="chapter-intro">${escape(item.description)}</p>
              ${item.cover ? `<p class="chapter-cover-credit">${escape(item.cover.credit)}</p>` : ''}
            </div>
            ${actions ? `<div class="action-row">${actions}</div>` : ''}
          </header>
          <div class="chapter-tabs" role="tablist" aria-label="Sous-onglets ${escape(item.title)}">
            ${item.tabs.map((tab, index) => `<button type="button" id="tab-${tab.id}" role="tab"
              aria-controls="chapter-panel" aria-selected="false" tabindex="-1"
              data-chapter-tab="${index}">${escape(tab.label)}</button>`).join('')}
          </div>
          <section class="chapter-panel" id="chapter-panel" role="tabpanel" tabindex="0"></section>
          <nav class="tab-pagination" aria-label="Parcours des sous-onglets"></nav>
        </div>
      </article>`;
  }

  function renderChapterTab(index) {
    activeTab = index;
    const tab = chapter.tabs[index];
    for (const [tabIndex, button] of [...main.querySelectorAll('[data-chapter-tab]')].entries()) {
      button.setAttribute('aria-selected', String(tabIndex === index));
      button.tabIndex = tabIndex === index ? 0 : -1;
    }
    const panel = root.querySelector('#chapter-panel');
    panel.setAttribute('aria-labelledby', `tab-${tab.id}`);
    const cards = tab.sections?.map((text, position) => editorialCard(
      text,
      chapter.scenes[tab.captureIndices?.[position]],
    )).join('');
    const diagrams = {
      chromia: {vision:chromiaDiagram, engineering:chromiaDiagram},
      island: {vision:entry=>islandPreview.diagram(entry.id), engineering:entry=>islandPreview.diagram(entry.id)},
      sunstrider: {engineering:sunstriderNarrative.diagram, 'direction-artistique':sunstriderNarrative.palette},
      f1: {vision:f1Preview.overview, 'inside-dev':f1Preview.migration, engineering:f1Preview.engineering},
      prospect: {vision:prospectPreview.overview, engineering:prospectPreview.engineering},
    };
    const diagram = diagrams[chapter.id]?.[tab.id]?.(tab) || '';
    const demos = {island:{experience:islandPreview}, f1:{gameplay:f1Preview}};
    const demo = demos[chapter.id]?.[tab.id];
    const story = chapter.id === 'sunstrider' && tab.id === 'exploration' ? sunstriderNarrative.render() : '';
    const features = tab.featureScenes?.map(index => {
      const scene = chapter.scenes[index];
      return `<figure class="chapter-feature">
        <img src="${scene.file}" alt="${escape(scene.alt)}">
        <figcaption><strong>${escape(scene.title)}</strong> ${escape(scene.caption)}</figcaption>
      </figure>`;
    }).join('');
    panel.innerHTML = `<h2 tabindex="-1">${escape(tab.title)}</h2>${tab.intro ? `<p class="panel-intro">${escape(tab.intro)}</p>` : ''}
      ${diagram}
      ${demo?.render() || ''}
      ${story}
      ${cards ? `<div class="editorial-grid">${cards}</div>` : ''}
      ${features ? `<div class="chapter-features">${features}</div>` : ''}
      ${tab.id === 'galerie' ? chapterGallery(chapter) : ''}`;
    if (demo) demo.wire(panel.querySelector('[data-chapter-demo]'));
    if (story) sunstriderNarrative.wire(panel.querySelector('.sunstrider-story'));
    const adjacent = (offset, label) => {
      const next = chapter.tabs[index + offset];
      return next ? `<a class="secondary" href="${anchor(chapter, next)}">${label} · ${escape(next.label)}</a>` : '';
    };
    root.querySelector('.tab-pagination').innerHTML = `${adjacent(-1, '← Précédent')}${adjacent(1, 'Suivant →')}`;
  }

  function renderRubric(name) {
    if (name === 'a-propos') {
      return `<article class="rubric"><p class="eyebrow">${escape(about.eyebrow)}</p>
        <h1 tabindex="-1">${escape(about.title)}</h1>${paragraphs(about.intro)}
        <h2>${escape(about.method)}</h2><div class="editorial-grid">${about.steps.map(text => editorialCard(text)).join('')}</div>
        <h2>${escape(about.engagements)}</h2><div class="editorial-grid">${about.commitments.map(text => editorialCard(text)).join('')}</div>
        <h2>${escape(about.closing[0])}</h2><p>${escape(about.closing[1])}</p>
      </article>`;
    }
    if (name === 'competences') {
      return `<article class="rubric"><p class="eyebrow">${escape(skills.eyebrow)}</p>
        <h1 tabindex="-1">${escape(skills.title)}</h1><p>${escape(skills.intro)}</p>
        <div class="editorial-grid skill-grid">${skills.groups.map(text => editorialCard(text)).join('')}</div>
        <h2>${escape(skills.projects[0])}</h2><p>${escape(skills.projects[1])}</p>
        <ul>${skills.projects.slice(2).map((text,index) => `<li><a href="${href('#chapitres')}" data-select-project="${index}">${escape(text)}</a></li>`).join('')}</ul>
        <h2>Formation</h2><ul>${skills.training.map(text => `<li>${escape(text)}</li>`).join('')}</ul>
      </article>`;
    }
    return `<article class="rubric"><p class="eyebrow">${escape(contact.eyebrow)}</p>
      <h1 tabindex="-1">${escape(contact.title)}</h1><p>${escape(contact.intro)}</p>
      <a class="primary" href="mailto:${contact.email}">${contact.email}</a>
      <h2>Et ensuite ?</h2><p>${escape(contact.next.replace('Et ensuite ? ', ''))}</p>
      <p>Le formulaire sera intégré à la recette des rubriques professionnelles.</p>
    </article>`;
  }

  function route(name = location.hash.slice(1) || 'accueil', focus = true) {
    if (currentRoute === name) return;
    const previousRoute = currentRoute;
    currentRoute = name;
    const [scope, id, tab] = name.split('/');
    const item = scope === 'chapitre' ? projects.find(entry => entry.id === id && entry.tabs) : undefined;
    const sameChapter = item && item === chapter;
    chapter = item || null;
    if (gallery.open) gallery.close();
    if (menu.open) menu.close();
    if (adapter && name.startsWith('page:')) {
      main.replaceChildren();
      main.hidden = true;
    } else {
      main.hidden = false;
    }
    if (main.hidden) {
      if (focus) window.scrollTo(0, 0);
    } else if (item) {
      if (!sameChapter) renderChapter(item);
      const index = item.tabs.findIndex(entry => entry.id === tab);
      renderChapterTab(index < 0 ? 0 : index);
    } else if (['a-propos', 'competences', 'contact'].includes(name)) {
      main.innerHTML = renderRubric(name);
    } else if (!root.querySelector('.lobby')) {
      renderLobby();
    }
    const menuPage = href(chapter || name === 'chapitres' ? '#accueil' : `#${name.replace(/^page:/, '')}`);
    for (const link of menu.querySelectorAll('nav a')) {
      if (link.getAttribute('href') === menuPage) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    if (adapter) adapter.refreshLinks();
    if (main.hidden) return;
    if (!adapter) document.title = `NateOS — ${chapter?.title || main.querySelector('h1').textContent}`;
    if (name === 'chapitres') {
      const heading = root.querySelector('#chapitres');
      heading.scrollIntoView();
      if (focus) heading.focus({preventScroll:true});
    } else if (focus && sameChapter) {
      const heading = root.querySelector('#chapter-panel h2');
      if (previousRoute) heading.focus();
    } else if (focus) {
      window.scrollTo(0, 0);
      root.querySelector('main h1')?.focus({preventScroll:true});
    }
  }

  function activateTab(index) {
    const next = (index + chapter.tabs.length) % chapter.tabs.length;
    if (next !== activeTab) {
      const target = anchor(chapter, chapter.tabs[next]);
      if (adapter) adapter.go(target, true);
      else {
        history.pushState(null, '', target);
        route(undefined, false);
      }
    }
    main.querySelector(`[data-chapter-tab="${next}"]`).focus();
  }

  function setGalleryZoom(zoom) {
    galleryViewport.classList.toggle('zoomed', zoom);
    galleryZoom.setAttribute('aria-pressed', String(zoom));
    galleryViewport.scrollTo(0, 0);
  }

  function setScene(index) {
    const scenes = chapter.scenes;
    activeScene = (index + scenes.length) % scenes.length;
    const scene = scenes[activeScene];
    const image = root.querySelector('#chapter-image');
    image.src = scene.file;
    image.alt = scene.alt;
    root.querySelector('#scene-label').textContent = scene.title;
    root.querySelector('#scene-description').textContent = scene.caption;
    for (const button of main.querySelectorAll('[data-scene]')) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.scene) === activeScene));
    }
    if (gallery.open) {
      const galleryImage = root.querySelector('#gallery-img');
      galleryImage.src = scene.file;
      galleryImage.alt = scene.alt;
      root.querySelector('#gallery-heading').textContent = scene.title;
      root.querySelector('#gallery-count').textContent = `${activeScene + 1} / ${scenes.length}`;
    }
  }

  listen(main, 'click', event => {
    const pick = event.target.closest('[data-pick]');
    const tab = event.target.closest('[data-chapter-tab]');
    const scene = event.target.closest('[data-scene]');
    const trigger = event.target.closest('[data-zoom]');
    const project = event.target.closest('[data-select-project]');
    if (pick) selectChapter(Number(pick.dataset.pick));
    if (tab) activateTab(Number(tab.dataset.chapterTab));
    if (scene) setScene(Number(scene.dataset.scene));
    if (project) selected = Number(project.dataset.selectProject);
    if (trigger) {
      returnFocus = trigger;
      setGalleryZoom(false);
      const singleCapture = chapter.scenes.length === 1;
      root.querySelector('#previous-image').hidden = singleCapture;
      root.querySelector('#next-image').hidden = singleCapture;
      gallery.showModal();
      setScene(activeScene);
      gallery.querySelector('[data-close]').focus();
    }
  });

  listen(main, 'keydown', event => {
    const picker = event.target.closest('[data-pick]');
    const chapterTab = event.target.closest('[data-chapter-tab]');
    if (!picker && !chapterTab) return;
    const index = Number(picker ? picker.dataset.pick : chapterTab.dataset.chapterTab);
    if (picker && event.key === 'Enter' && projects[index].tabs) {
      event.preventDefault();
      if (adapter) adapter.go(anchor(projects[index]));
      else location.hash = anchor(projects[index]);
      return;
    }
    const count = picker ? projects.length : chapter.tabs.length;
    const targets = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: count - 1};
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    if (picker) selectChapter(targets[event.key], true);
    else activateTab(targets[event.key]);
  });

  const menuLinks = menu.querySelector('nav');
  menuLinks.innerHTML = content.menu.map(item => `<a href="${href(item.url)}">
    <span class="menu-number" aria-hidden="true">${item.number}</span><strong>${escape(item.label)}</strong>
    <span>${escape(item.caption)}</span></a>`).join('');
  listen(menuButton, 'click', () => {
    menu.showModal();
    (menu.querySelector('[aria-current=page]') || menu.querySelector('nav a')).focus();
  });
  for (const dialog of [menu, gallery]) {
    listen(dialog.querySelector('[data-close]'), 'click', () => dialog.close());
    listen(dialog, 'click', event => {
      if (event.target === dialog) dialog.close();
    });
  }
  listen(menu, 'click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    menu.close();
    if (link.getAttribute('href') === href(`#${currentRoute.replace(/^page:/, '')}`)) {
      event.preventDefault();
      window.scrollTo(0, 0);
      root.querySelector('main h1')?.focus({preventScroll:true});
    }
  });
  listen(menu, 'close', () => {
    if (document.activeElement === document.body) menuButton.focus();
  });
  listen(gallery, 'close', () => {
    const trigger = returnFocus;
    returnFocus = null;
    const active = document.activeElement;
    if (trigger?.isConnected && (active === document.body || gallery.contains(active))) trigger.focus();
  });
  listen(root.querySelector('#previous-image'), 'click', () => setScene(activeScene - 1));
  listen(root.querySelector('#next-image'), 'click', () => setScene(activeScene + 1));
  listen(galleryZoom, 'click', () => setGalleryZoom(galleryZoom.getAttribute('aria-pressed') === 'false'));
  listen(gallery, 'keydown', event => {
    if (chapter.scenes.length === 1 || (event.target === galleryViewport && galleryViewport.classList.contains('zoomed'))) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      setScene(activeScene + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  try {
    motion.checked = localStorage.getItem(motionKey) === 'true';
  } catch {
    // Le stockage peut être désactivé pour les fichiers locaux.
  }
  document.documentElement.dataset.motion = motion.checked ? 'reduced' : 'auto';
  listen(motion, 'change', () => {
    document.documentElement.dataset.motion = motion.checked ? 'reduced' : 'auto';
    try {
      localStorage.setItem(motionKey, String(motion.checked));
    } catch {
      // Le réglage reste actif pendant la session courante.
    }
  });
  listen(root.querySelector('.skip'), 'click', event => {
    event.preventDefault();
    root.querySelector('main').focus();
  });
  if (!adapter) {
    listen(window, 'hashchange', () => route());
    listen(window, 'popstate', () => route());
    route(undefined, false);
  }
  return {route, dispose: () => lifetime.abort()};
}
