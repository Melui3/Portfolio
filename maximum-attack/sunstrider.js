const sunstriderNarrative = (function createSunstriderNarrative() {
  const chapters = [
    {label:'Origines', title:'De l’exil à la fondation', text:'L’exil conduit Dath’Remar et les siens vers les royaumes de l’Est. La fondation de Quel’Thalas ouvre l’histoire de la maison Haut-Soleil.'},
    {label:'Héritage', title:'Le royaume et sa mémoire', text:'La succession, le Puits de soleil et les lieux de mémoire relient les générations. Les archives signalent les noms de souverains que les sources n’ont pas transmis.'},
    {label:'The Burning Crusade', title:'La fin de la lignée régnante', text:'Le parcours de Kael’thas mène de l’Outreterre à Quel’Danas. Sa mort à la terrasse des Magistères clôt la lignée régnante.'},
    {label:'Épilogue', title:'La mémoire après la couronne', text:'Le Puits de soleil est ravivé après la défaite de Kil’jaeden. Lor’themar demeure seigneur régent.',
     appendix:'L’âme de Kael’thas se retrouve à Revendreth pour répondre de ses actes. Cet épilogue ne rétablit pas la dynastie sur Azeroth.'}
  ];

  function render() {
    return `<section class="sunstrider-story" aria-labelledby="narrative-heading">
      <h3 id="narrative-heading">Le fil du récit</h3>
      <p class="sunstrider-caption">Schéma narratif illustratif</p>
      <div class="sunstrider-story-tabs" role="tablist" aria-label="Repères du récit">
        ${chapters.map(({label}, index) => `<button type="button" role="tab" id="story-point-${index}"
          aria-controls="story-panel" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}" data-story-point="${index}">${label}</button>`).join('')}
      </div>
      <div class="sunstrider-story-panel" role="tabpanel" id="story-panel" tabindex="0" aria-labelledby="story-point-0"></div>
      <p class="sunstrider-extension">
        <a href="https://worldofwarcraft.blizzard.com/fr-fr/news/24263349" target="_blank" rel="noopener noreferrer">Midnight · Prolongement externe <span aria-hidden="true">↗</span></a>
      </p>
    </section>`;
  }

  function wire(story) {
    const rail = story.querySelector('[role=tablist]');
    const tabs = [...rail.querySelectorAll('button')];
    const panel = story.querySelector('[role=tabpanel]');

    function select(index, focus = false) {
      const current = chapters[index];
      panel.setAttribute('aria-labelledby',`story-point-${index}`);
      panel.innerHTML = `<h4>${current.title}</h4><p>${current.text}</p>
        ${current.appendix ? `<details><summary>Shadowlands · spoilers</summary><p>${current.appendix}</p></details>` : ''}`;
      tabs.forEach((tab, position) => {
        tab.setAttribute('aria-selected', String(position === index));
        tab.tabIndex = position === index ? 0 : -1;
      });
      if (focus) tabs[index].focus();
    }

    rail.addEventListener('click', event => {
      const tab = event.target.closest('[data-story-point]');
      if (tab) select(Number(tab.dataset.storyPoint));
    });

    rail.addEventListener('keydown', event => {
      const tab = event.target.closest('[data-story-point]');
      if (!tab) return;
      const index = Number(tab.dataset.storyPoint);
      const positions = {ArrowLeft:index-1, ArrowRight:index+1, Home:0, End:tabs.length-1};
      if (!Object.hasOwn(positions,event.key)) return;
      event.preventDefault();
      select((positions[event.key]+tabs.length)%tabs.length,true);
    });
    select(0);
  }

  function diagram() {
    return `<figure class="sunstrider-architecture">
      <figcaption>Schéma illustratif</figcaption>
      <ol>
        <li>Données narratives et références</li>
        <li>Personnages, histoire et territoires</li>
        <li>Composants d’interface</li>
      </ol>
    </figure>`;
  }

  function palette() {
    return `<figure class="sunstrider-palette">
      <figcaption>Couleurs relevées dans les feuilles de style du projet</figcaption>
      <ul><li class="sunstrider-palette-wine">Bordeaux</li><li class="sunstrider-palette-gold">Or</li>
        <li class="sunstrider-palette-paper">Crème</li><li class="sunstrider-palette-ink">Encre</li></ul>
    </figure>`;
  }

  return {render,wire,diagram,palette};
})();