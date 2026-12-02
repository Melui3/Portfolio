const f1Preview = (function createF1Preview() {
  const raceLength = 8;
  const compounds = {
    S:{label:'Tendre',wear:13},
    M:{label:'Medium',wear:9},
    H:{label:'Dur',wear:6},
    I:{label:'Intermédiaire',wear:10},
  };
  const paces = {
    conserve:{label:'Gestion',factor:.75},
    balanced:{label:'Équilibré',factor:1},
    attack:{label:'Attaque',factor:1.3},
  };
  const trackAnchors = [
    [.19,.33], [.29,.19], [.61,.18], [.78,.27], [.83,.44],
    [.72,.56], [.61,.53], [.52,.68], [.53,.79], [.31,.84],
    [.19,.70], [.27,.52], [.15,.48],
  ];

  function trackPoints() {
    const midpoint = (a,b) => a.map((value,axis) => (value+b[axis])/2);
    return trackAnchors.flatMap((anchor, index) => {
      const start = midpoint(trackAnchors.at(index-1),anchor);
      const end = midpoint(anchor,trackAnchors[(index+1)%trackAnchors.length]);
      return Array.from({length:12},(_,step) => {
        const t = step/12;
        return start.map((value,axis) => (1-t)**2*value+2*t*(1-t)*anchor[axis]+t*t*end[axis]);
      });
    });
  }

  function paintTrack(canvas, points) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const {width,height} = canvas;
    const [startX,startY] = points[0];
    ctx.beginPath();
    points.forEach(([x,y],index) => {
      if (index===0) ctx.moveTo(x*width,y*height);
      else ctx.lineTo(x*width,y*height);
    });
    ctx.closePath();
    ctx.strokeStyle = '#d1d1df';
    ctx.lineWidth = 19;
    ctx.stroke();
    ctx.strokeStyle = '#292938';
    ctx.lineWidth = 15;
    ctx.stroke();
    ctx.strokeStyle = '#777791';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6,7]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#f5f5f5';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillText('DÉPART / ARRIVÉE',startX*width+11,startY*height-13);
  }

  function render() {
    const paceButtons=Object.entries(paces).map(([id,{label}])=>`<button type="button" data-pace="${id}" aria-pressed="${id==='balanced'}">${label}</button>`).join('');
    const tireButtons=Object.entries(compounds).map(([code,{label}])=>`<button type="button" data-compound="${code}" aria-pressed="${code==='M'}"
      aria-label="${label} (${code})"><span class="f1-tire f1-tire-${code.toLowerCase()}" aria-hidden="true">${code}</span><span>${label}</span></button>`).join('');
    return `<section class="f1-demo" data-chapter-demo aria-labelledby="f1-demo-heading">
      <h3 id="f1-demo-heading">Mini-course F1 Manager 2026</h3>
      <p class="f1-demo-note">Simulation illustrative. Piste et règles propres à cet aperçu. Le jeu et ses sauvegardes sont indépendants de la démo.</p>
      <div class="f1-demo-layout">
        <figure class="f1-track-figure">
          <div class="f1-track-field">
            <canvas width="520" height="300" aria-hidden="true"></canvas>
            <span class="f1-track-marker" aria-hidden="true"></span>
          </div>
          <figcaption>Piste fictive. Le point marque la progression des huit tours.</figcaption>
        </figure>
        <div class="f1-demo-data">
          <p class="f1-race-status" role="status" aria-atomic="true"></p>
          <dl class="f1-race-stats">
            <div><dt>Tours terminés</dt><dd data-race-stat="laps"></dd></div>
            <div><dt>Gomme active</dt><dd data-race-stat="compound"></dd></div>
            <div><dt>Usure</dt><dd data-race-stat="wear"></dd></div>
            <div><dt>Arrêts</dt><dd data-race-stat="stops"></dd></div>
          </dl>
          <meter class="f1-wear-meter" aria-label="Usure de la gomme active" min="0" max="100" value="0" low="45" high="75" optimum="0">0 %</meter>
        </div>
      </div>
      <div class="f1-demo-buttons">
        <fieldset><legend>Rythme de course</legend><div class="f1-mode-buttons">${paceButtons}</div></fieldset>
        <fieldset><legend>Gomme pour le prochain arrêt</legend><div class="f1-tire-buttons">${tireButtons}</div></fieldset>
      </div>
      <div class="f1-race-actions">
        <button type="button" class="f1-race-advance" data-race-action="advance">Terminer le tour</button>
        <button type="button" data-race-action="pit">Arrêt aux stands</button>
        <button type="button" data-race-action="reset">Réinitialiser la course</button>
      </div>
    </section>`;
  }

  function initialState() {
    return {laps:0, tire:'M', nextTire:'M', pace:'balanced', wear:0, stops:0, stoppedAtLap:-1};
  }

  function wire(root) {
    let state=initialState();
    const points=trackPoints();
    const marker=root.querySelector('.f1-track-marker');
    paintTrack(root.querySelector('canvas'),points);
    const status=root.querySelector('[role=status]');
    const meter=root.querySelector('meter');
    const paceButtons=[...root.querySelectorAll('[data-pace]')];
    const tireButtons=[...root.querySelectorAll('[data-compound]')];
    const advance=root.querySelector('[data-race-action=advance]');
    const pit=root.querySelector('[data-race-action=pit]');
    const reset=root.querySelector('[data-race-action=reset]');
    const metrics=Object.fromEntries([...root.querySelectorAll('[data-race-stat]')].map(node=>[node.dataset.raceStat,node]));

    function renderState(message) {
      const finished=state.laps===raceLength;
      const [x,y]=points[Math.floor(state.laps*points.length/raceLength)%points.length];
      marker.style.left=`${(x*100).toFixed(2)}%`;
      marker.style.top=`${(y*100).toFixed(2)}%`;
      metrics.laps.textContent=`${state.laps} / ${raceLength}`;
      metrics.compound.textContent=`${state.tire} · ${compounds[state.tire].label}`;
      metrics.wear.textContent=`${state.wear} %`;
      metrics.stops.textContent=state.stops;
      meter.value=state.wear;
      meter.textContent=`${state.wear} %`;
      paceButtons.forEach(button=>{
        button.disabled=finished;
        button.setAttribute('aria-pressed',String(button.dataset.pace===state.pace));
      });
      tireButtons.forEach(button=>{
        button.disabled=finished;
        button.setAttribute('aria-pressed',String(button.dataset.compound===state.nextTire));
      });
      advance.disabled=finished;
      pit.disabled=finished || state.stoppedAtLap===state.laps;
      if (message) status.textContent=message;
    }

    paceButtons.forEach(button=>button.addEventListener('click',()=>{
      state.pace=button.dataset.pace;
      renderState();
    }));
    tireButtons.forEach(button=>button.addEventListener('click',()=>{
      state.nextTire=button.dataset.compound;
      renderState();
    }));

    advance.addEventListener('click',()=>{
      if (state.laps>=raceLength) return;
      const focused=document.activeElement===advance;
      const used=Math.round(compounds[state.tire].wear*paces[state.pace].factor);
      state.wear=Math.min(100,state.wear+used);
      state.laps+=1;
      const finished=state.laps===raceLength;
      renderState(finished ? 'Arrivée · 8 tours terminés' : `Tour ${state.laps} terminé · tour ${state.laps+1} à venir`);
      if (finished && focused) reset.focus({preventScroll:true});
    });
    pit.addEventListener('click',()=>{
      if (state.laps>=raceLength || state.stoppedAtLap===state.laps) return;
      const focused=document.activeElement===pit;
      state.tire=state.nextTire;
      state.wear=0;
      state.stops+=1;
      state.stoppedAtLap=state.laps;
      renderState(`Sortie des stands · pneus neufs (${state.tire})`);
      if (focused) advance.focus({preventScroll:true});
    });
    reset.addEventListener('click',()=>{
      state=initialState();
      renderState('Course réinitialisée · départ');
    });
    renderState('Départ · tour 1 à venir');
  }

  function flow(label,nodes) {
    return `<figure class="f1-flow"><figcaption>${label}</figcaption>
      <ol>${nodes.map(node=>`<li>${node}</li>`).join('')}</ol>
    </figure>`;
  }

  function overview() {
    return `<dl class="f1-season-stats">
      <div><dt>Week-ends</dt><dd>24</dd></div>
      <div><dt>Tours par mini-GP</dt><dd>8 / 10 / 12</dd></div>
      <div><dt>Gommes</dt><dd>4</dd></div>
    </dl>${flow('Parcours d’une manche',['Gestion','Qualifications','Course','Résultats'])}`;
  }

  function migration() {
    return flow('Évolution de l’architecture',['Django et base distante','React et moteur local','Profils dans localStorage']);
  }

  function engineering() {
    return `<div class="f1-engineering-flow">
      ${flow('Schéma du moteur local',['Interface','Commandes centralisées','Moteur de simulation','Carrière et persistance'])}
      <p>Le rendu 3D est chargé à la demande et fonctionne séparément du moteur de jeu.</p>
    </div>`;
  }

  return {render,wire,overview,migration,engineering};
})();