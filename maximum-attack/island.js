const islandPreview = (function createIslandPreview() {
  const modules = [
    {title:'Accueil', glyph:'⌂', details:`<dl class="island-tiles">
      <div><dt>Heure de démonstration</dt><dd class="island-time">09:41</dd></div>
      <div><dt>Météo</dt><dd>Ville non configurée</dd></div>
      <div><dt>Prochain rendez-vous</dt><dd>Revue de projet · 14:30</dd></div>
      <div><dt>Agents</dt><dd>Codex déconnecté</dd></div>
    </dl>`},
    {title:'Applications', glyph:'▤', details:`<ul class="island-list">
      <li><strong>Éditeur</strong><span>Développement</span></li>
      <li><strong>Navigateur</strong><span>Documentation</span></li>
      <li><strong>Terminal</strong><span>Outils de travail</span></li>
    </ul>`},
    {title:'Calendrier', glyph:'▦', details:`<ul class="island-list">
      <li><strong>10:00</strong><span>Atelier de conception</span></li>
      <li><strong>14:30</strong><span>Revue de projet</span></li>
    </ul><p class="island-muted">Planning fictif. Google Calendar déconnecté.</p>`},
    {title:'Agents', glyph:'◉', details:`<dl class="island-list"><div><dt>Codex</dt><dd>Déconnecté</dd></div>
      <div><dt>Compte</dt><dd>Quotas indisponibles</dd></div></dl>`},
    {title:'Multimédia', glyph:'♫', details:`<p class="island-unavailable">Aucune session multimédia dans cet aperçu.</p>`},
    {title:'Performances', glyph:'∿', details:`<dl class="island-list island-metrics">
      <div><dt>Processeur</dt><dd><meter aria-label="Processeur simulé" min="0" max="100" value="28">28 %</meter><span>28 %</span></dd></div>
      <div><dt>Mémoire</dt><dd><meter aria-label="Mémoire simulée" min="0" max="100" value="46">46 %</meter><span>46 %</span></dd></div>
    </dl><p class="island-muted">Valeurs fictives.</p>`},
    {title:'Gmail', glyph:'✉', details:`<p class="island-unavailable"><strong>En développement</strong><br>Connexion indisponible.</p>`}
  ];

  function render() {
    return `<section class="island-demo" data-chapter-demo aria-labelledby="island-demo-title">
      <h3 id="island-demo-title">Mini-démo NateOS Island</h3>
      <p class="island-muted">Simulation avec données fictives. Les commandes agissent uniquement dans cet aperçu.</p>
      <div class="island-device">
        <header class="island-capsule">
          <span class="island-device-name"><img src="@@nateos.png@@" width="24" height="24" alt=""> NateOS / Island</span>
          <div class="island-controls">
            <button type="button" class="island-pin" aria-label="Épingler la capsule" aria-pressed="false" hidden>Épingler</button>
            <button type="button" class="island-toggle" aria-controls="island-expanded" aria-expanded="false">Déployer la capsule</button>
          </div>
        </header>
        <div id="island-expanded" hidden>
          <div class="island-shell">
            <div class="island-rail" role="group" aria-label="Modules de démonstration">
              ${modules.map(({title,glyph},index)=>`<button type="button" data-island-module="${index}" aria-pressed="${index===0}">
                <span aria-hidden="true">${glyph}</span>${title}
              </button>`).join('')}
            </div>
            <section class="island-screen" aria-label="Module simulé"></section>
          </div>
          <p class="island-device-status" role="status">Capsule non épinglée</p>
        </div>
      </div>
    </section>`;
  }

  function wire(root) {
    const toggle = root.querySelector('.island-toggle');
    const pin = root.querySelector('.island-pin');
    const expanded = root.querySelector('#island-expanded');
    const status = root.querySelector('.island-device-status');
    const rail = root.querySelector('.island-rail');
    const screen = root.querySelector('.island-screen');
    const buttons = [...rail.querySelectorAll('button')];

    function select(index, focus = false) {
      const current = modules[index];
      screen.innerHTML = `<h4>${current.title}</h4>${current.details}`;
      buttons.forEach((button, position) => button.setAttribute('aria-pressed',String(index === position)));
      if (focus) buttons[index].focus();
    }

    toggle.addEventListener('click', () => {
      const open = expanded.hidden;
      expanded.hidden = !open;
      pin.hidden = !open;
      toggle.setAttribute('aria-expanded',String(open));
      toggle.textContent = open ? 'Replier la capsule' : 'Déployer la capsule';
      if (open) select(0);
    });

    pin.addEventListener('click', () => {
      const pressed = pin.getAttribute('aria-pressed') === 'false';
      pin.setAttribute('aria-pressed',String(pressed));
      pin.textContent = pressed ? 'Épinglée' : 'Épingler';
      status.textContent = pressed ? 'Capsule épinglée' : 'Capsule non épinglée';
    });

    rail.addEventListener('click', event => {
      const button = event.target.closest('[data-island-module]');
      if (button) select(Number(button.dataset.islandModule));
    });

    rail.addEventListener('keydown', event => {
      const button = event.target.closest('[data-island-module]');
      if (!button) return;
      const index = Number(button.dataset.islandModule);
      const positions = {ArrowUp:index-1, ArrowDown:index+1, Home:0, End:buttons.length-1};
      if (!Object.hasOwn(positions,event.key)) return;
      event.preventDefault();
      select((positions[event.key]+buttons.length)%buttons.length,true);
    });
  }

  function diagram(kind) {
    if (kind === 'vision') return `<figure class="island-diagram">
      <figcaption>Bureau Windows · Schéma illustratif</figcaption>
      <div class="island-diagram-grid">
        <div class="island-desktop"><span class="island-outline-window" aria-hidden="true"></span><span class="island-outline-capsule" aria-hidden="true">⌂ NateOS / Island</span><strong>Capsule compacte</strong></div>
        <div class="island-desktop"><span class="island-outline-window" aria-hidden="true"></span><span class="island-outline-workspace" aria-hidden="true"><i></i><i></i><i></i></span><strong>Espace déployé</strong></div>
      </div>
    </figure>`;
    return `<figure class="island-diagram">
      <figcaption>Architecture native · Schéma illustratif</figcaption>
      <div class="island-architecture"><strong>Interface WPF</strong>
        <ul><li>Intégrations Windows</li><li>Stockage local</li><li>Services connectés</li></ul>
      </div>
    </figure>`;
  }

  return {render,wire,diagram};
})();