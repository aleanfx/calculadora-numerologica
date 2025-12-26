/* ========= util ========= */
const MASTER = new Set([11,22]);
const sumDigits = (n)=> String(n).split('').reduce((a,b)=>a+(+b),0);
const reduceTheo = (n)=>{
  n = Math.abs(+n||0);
  while(n>22) n = sumDigits(n);
  if(MASTER.has(n)) return n;
  while(n>9) n = sumDigits(n);
  return n;
};
const cleanName = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z\s]/g,"").toUpperCase().trim();
const letterVal = ch =>{
  const map={A:1,J:1,S:1,B:2,K:2,T:2,C:3,L:3,U:3,D:4,M:4,V:4,E:5,N:5,W:5,F:6,O:6,X:6,G:7,P:7,Y:7,H:8,Q:8,Z:8,I:9,R:9};
  return map[ch]||0;
};
const vowels = new Set(['A','E','I','O','U']);

/* ========= textos (recortado a lo esencial para claridad) ========= */
const karmaMonthText={1:"Karma de liderazgo mal usado o negado; se busca desarrollar independencia.",2:"Karma de relaciones desequilibradas; se trabaja la cooperación y la sensibilidad.",3:"Karma de expresión y alegría bloqueadas; se redime por medio de la creatividad y el optimismo.",4:"Karma de rigidez o irresponsabilidad; se aprende orden y compromiso.",5:"Karma de excesos o estancamiento; se busca equilibrio entre libertad y control.",6:"Karma familiar; se trabaja responsabilidad afectiva y servicio.",7:"Karma de soledad o manipulación mental; se desarrolla introspección y fe.",8:"Karma de abuso o pérdida de poder; se equilibra ambición y ética.",9:"Karma de egoísmo o sacrificio; se fomenta compasión y desapego.",11:"Karma espiritual; complejidad: intuición, humildad y servicio."};
const esenciaDiaText={1:"(1) El Líder: Independiente y decidido.",2:"(2) El Colaborador: Empático y mediador.",3:"(3) El Comunicador: Creativo y sociable.",4:"(4) El Constructor: Orden y disciplina.",5:"(5) El Explorador: Cambio y movimiento.",6:"(6) El Cuidador: Familia y servicio.",7:"(7) El Buscador: Analítico y espiritual.",8:"(8) El Ejecutivo: Poder y decisión.",9:"(9) El Humanitario: Servicio y cierres.",11:"(11) El Iluminador: Visión e intuición.",22:"(22) Maestro Constructor: une lo práctico y lo espiritual."};
const talentoAnioText={1:"1 → Liderazgo y voluntad.",2:"2 → Sensibilidad y cooperación.",3:"3 → Creatividad y expresión.",4:"4 → Disciplina y constancia.",5:"5 → Libertad y adaptabilidad.",6:"6 → Amor y responsabilidad.",7:"7 → Sabiduría interior.",8:"8 → Poder y visión material.",9:"9 → Compasión y servicio.",11:"11 → Inspiración elevada.",22:"22 → Construcción en grande."};
const vibTiempoText={1:"Inicios y oportunidades.",2:"Cooperación y vínculos.",3:"Creatividad y vida social.",4:"Trabajo intenso y disciplina.",5:"Cambio y libertad.",6:"Responsabilidad y cuidado.",7:"Introspección y estudio.",8:"Poder y logros materiales.",9:"Cierre de ciclos y servicio.",11:"Intuición e inspiración.",22:"Construcción en grande."};
const almaText={1:"Alma 1 → Independencia y liderazgo.",2:"Alma 2 → Cooperación y armonía.",3:"Alma 3 → Expresión creativa.",4:"Alma 4 → Orden y construcción.",5:"Alma 5 → Libertad y cambio.",6:"Alma 6 → Servicio y belleza.",7:"Alma 7 → Sabiduría e introspección.",8:"Alma 8 → Poder y abundancia.",9:"Alma 9 → Trascendencia y servicio.",11:"Alma 11 → Inspirar y despertar.",22:"Alma 22 → Construir algo grande."};


// Regla solo para banda baja del pináculo: 11→2, 22→4
  const downEff = (n) => (n === 11 ? 2 : n === 22 ? 4 : n); 


/* ========= cálculo ========= */
function calcAll(fullName, birthISO){
  const dt = new Date(birthISO+"T12:00:00");
  if(isNaN(+dt)) throw new Error("Fecha inválida");

  const d = dt.getUTCDate(), m = dt.getUTCMonth()+1, y = dt.getUTCFullYear();
  const yearNow = (new Date()).getFullYear();

  // A (mes), B (día), C (año)
  // Efectivos SOLO cuando aplique la regla en banda baja
  const A = reduceTheo(m), B = reduceTheo(d), C = reduceTheo(y);


  // Efectivos SOLO para cálculos hacia abajo (K..S)
  const A_eff = downEff(A);
  const B_eff = downEff(B);
  const C_eff = downEff(C);

  
  // D (personalidad) = A+B+C (reduc.)
  const D = reduceTheo(A+B+C);

  // E,F,G,H
  const E = reduceTheo(A+B), F = reduceTheo(B+C), G = reduceTheo(E+F), H = reduceTheo(A+C);

  // I (subconsciente positivo) — suma de E+F+G (sin conexiones)
  const I = reduceTheo(E+F+G);

  // J (pareja/Espejo) = D + H
  const J = reduceTheo(D+H);

  // Bloqueos y banda baja (K..S)  — usando A_eff/B_eff/C_eff
 // ===== Banda baja (K..S) con maestros reducidos SOLO al usar A/B/C =====
const K = reduceTheo(Math.abs(downEff(A) - downEff(B)));
const L = reduceTheo(Math.abs(downEff(B) - downEff(C)));
const M = reduceTheo(Math.abs(K - L));
const N = reduceTheo(Math.abs(downEff(A) - downEff(C)));
const O = reduceTheo(K + L + M);      // Auto patrón

// P = O + D  (según tu lámina de referencia)
const P = reduceTheo(O + D);

const Q = reduceTheo(K + M);
const R = reduceTheo(L + M);
const S = reduceTheo(Q + R);




  // P (Sombra) = M (según tu maqueta, y evita "P is not defined")
  //const P = M;



  // T (exactamente 3 repeticiones en banda baja K..S)
  const low = [K,L,M,N,O,P,Q,R,S];
  const freq = {};
  low.forEach(n => {freq[n]=(freq[n]||0)+1});
  let T = 0;
  for(const num of Object.keys(freq).map(Number).sort((a,b)=>a-b)){
    if(num!==0 && freq[num]===3){ T = reduceTheo(num*3); break; } // regla nueva
  }

  // W (pendular / ausentes) — 1..9 que NO aparecen en TODO el pináculo A..S
  const allVals = [A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T].filter(Boolean);
  const present = new Set(allVals);
  const W = [];
  for(let t=1;t<=9;t++) if(!present.has(t)) W.push(t);

  // Año universal / personal (para actualidad)
  const anioUniv = reduceTheo(yearNow);
  const anioPers  = reduceTheo(reduceTheo(d)+reduceTheo(m)+reduceTheo(yearNow));

  // Alma (vocales)
  const name = cleanName(fullName);
  let sumVowels=0;
  for(const ch of name) if(vowels.has(ch)) sumVowels += letterVal(ch);
  const alma = reduceTheo(sumVowels);

  return {
    raw:{d,m,y,yearNow, name:fullName, birth:birthISO},
    base:{A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,W,anioUniv,anioPers,alma}
  };
}

/* ========= render 3 tarjetas ========= */
function renderMain3(st){
  const {A,B,C} = st.base;
  const node = document.getElementById('main3Cards');
  const card = (v,title,sub,txt)=>`
    <article class="numCard" aria-label="${title}">
      <div class="big">${v}</div>
      <div class="subtitle">${title}</div>
      <p><b>${sub}</b><br>${txt}</p>
    </article>`;
  node.innerHTML =
    card(B,"Mi Esencia (Alma)","B: Esencia (día de nacimiento)",esenciaDiaText[B]||"")+
    card(A,"Mi Karma Pendiente (A)","A: Karma (mes de nacimiento)",karmaMonthText[st.raw.m===11?11:A]||"")+
    card(C,"Mi Talento (C)","C: Talento (año de nacimiento)",talentoAnioText[C]||"");
}

/* ========= render 7 principales ========= */
const sevenOrder = [
  {key:'alma', label:'Alma (nombre)', getText:st=>almaText[st.base.alma]},
  {key:'anioPers', label:'Año Personal', getText:st=>vibTiempoText[st.base.anioPers]},
  {key:'anioUniv', label:'Año Universal', getText:st=>vibTiempoText[st.base.anioUniv]},
  {key:'D', label:'Personalidad (A+B+C)', getText:st=>'La suma de A+B+C mostrará tu máscara/primera impresión.'},
];
function valueOf(o,st){ return (o.key==='alma')? st.base.alma : st.base[o.key]; }

function renderSeven(st){
  const chips = document.getElementById('chipsRow');
  chips.innerHTML = sevenOrder.map((o,i)=>`
    <div class="chip" data-idx="${i}">
      <span class="v">${valueOf(o,st)}</span><span>${o.label}</span>
    </div>`).join('');

  const acc = document.getElementById('accordion');
  acc.innerHTML = sevenOrder.map((o,i)=>`
    <details id="d-${i}">
      <summary><b>${o.label} · ${valueOf(o,st)}</b><span>▾</span></summary>
      <div class="desc">${o.getText(st)||""}</div>
    </details>
  `).join('');

  chips.querySelectorAll('.chip').forEach(ch=>{
    ch.addEventListener('click', ()=>{
      chips.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
      ch.classList.add('active');
      const idx=+ch.dataset.idx;
      document.querySelectorAll('#accordion details').forEach((d,i)=>d.open = (i===idx));
      document.getElementById(`d-${idx}`).scrollIntoView({behavior:'smooth',block:'nearest'});
    });
  });
}

/* ========= SVG PINÁCULO ========= */
const NODE_STYLE = {
  A:{fill:"var(--violet)"},B:{fill:"var(--violet)"},C:{fill:"var(--violet)"},D:{fill:"var(--violet)"},
  E:{fill:"var(--lime)"},F:{fill:"var(--lime)"},G:{fill:"var(--lime)"},H:{fill:"var(--lime)"},
  I:{fill:"var(--sun)"},J:{fill:"var(--lav)"},
  K:{fill:"var(--red)"},L:{fill:"var(--red)"},M:{fill:"var(--red)"},N:{fill:"var(--red)"},
  O:{fill:"var(--red)"},P:{fill:"var(--red)"},Q:{fill:"var(--red)"},R:{fill:"var(--red)"},S:{fill:"var(--red)"}
};

// Coordenadas afinadas (vista 820x640)
const POS={
  A:{x:110,y:330}, B:{x:350,y:330}, C:{x:580,y:330}, D:{x:700,y:330},
  E:{x:230,y:250}, F:{x:470,y:250},
  G:{x:350,y:150}, H:{x:350,y:40},   // más arriba
  I:{x:350,y:240}, J:{x:610,y:200},
  K:{x:240,y:420}, L:{x:460,y:420}, M:{x:350,y:520}, N:{x:350,y:620},
  O:{x:350,y:420}, P:{x:220,y:580}, Q:{x:280,y:700}, R:{x:350,y:700}, S:{x:440,y:700}
};

// Conexiones (corrigidas): E–G–F; I SIN conexiones
const LINKS=[
  ['A','B'],['B','C'],['C','D'],
  ['A','E'],['E','B'],['B','F'],['F','C'],
  ['E','G'],['G','F'],
  ['A','H'],['H','C'],
  ['H','J'],['J','D'],
  // banda baja
  ['A','K'],['B','K'],['B','L'],['C','L'],['K','M'],['L','M']
];

function drawPinaculo(st){
  const v = st.base;
  const svg = document.getElementById('pinaculoSvg');
  svg.innerHTML="";

  // líneas
  const gLines = document.createElementNS(svg.namespaceURI,"g");
  gLines.setAttribute("stroke","var(--stroke)");
  gLines.setAttribute("stroke-width","3");
  gLines.setAttribute("fill","none");
  LINKS.forEach(([a,b])=>{
    const l=document.createElementNS(svg.namespaceURI,"line");
    l.setAttribute("x1",POS[a].x); l.setAttribute("y1",POS[a].y);
    l.setAttribute("x2",POS[b].x); l.setAttribute("y2",POS[b].y);
    gLines.appendChild(l);
  });
  svg.appendChild(gLines);

  // nodos
  const gNodes = document.createElementNS(svg.namespaceURI,"g");
  Object.keys(POS).forEach(k=>{
    const {x,y}=POS[k];
    const group=document.createElementNS(svg.namespaceURI,"g");
    group.classList.add('node'); group.dataset.key=k;

    const circle=document.createElementNS(svg.namespaceURI,"circle");
    circle.setAttribute("cx",x); circle.setAttribute("cy",y);
    circle.setAttribute("r", k.match(/[A-J]/)? 30 : 26);
    circle.setAttribute("fill",(NODE_STYLE[k]||{}).fill||"#eee");
    circle.setAttribute("stroke","#7C3AED");
    circle.setAttribute("stroke-width","2.5");
    group.appendChild(circle);

    const value=(k in v)? v[k] : '';
    if(value!==''){
      const t=document.createElementNS(svg.namespaceURI,"text");
      t.setAttribute("x",x); t.setAttribute("y",y+5);
      t.setAttribute("text-anchor","middle");
      t.setAttribute("font-size",k.match(/[A-J]/)?"16px":"14px");
      t.setAttribute("font-weight","800");
      t.textContent=value;
      group.appendChild(t);
    }

    const lab=document.createElementNS(svg.namespaceURI,"text");
    lab.setAttribute("x",x); lab.setAttribute("y",y+(k.match(/[A-J]/)?44:40));
    lab.setAttribute("text-anchor","middle");
    lab.setAttribute("font-size","12px");
    lab.setAttribute("fill","#6b7280");
    lab.textContent=k;
    group.appendChild(lab);

    group.addEventListener('click', ()=>{
      highlightNode(k);
      describeNode(k,value,v);
    });

    gNodes.appendChild(group);
  });
  svg.appendChild(gNodes);

  function highlightNode(k){
    svg.querySelectorAll('.node').forEach(n=>n.classList.remove('pulse'));
    const target=svg.querySelector(`.node[data-key="${k}"]`);
    if(target) target.classList.add('pulse');
    document.querySelectorAll('.mItem').forEach(mi=>mi.classList.toggle('active',mi.dataset.key===k));
  }
}

function describeNode(letter,value,vals){
  const box=document.getElementById('nodeDesc');
  const mapTxt={
    A:"A. Karma Pendiente (mes).", B:"B. Mi Esencia (día).", C:"C. Talento (año).", D:"D. Personalidad (A+B+C).",
    E:"E. Primera Etapa (Pináculo 1).", F:"F. Segunda Etapa (Pináculo 2).", G:"G. Tercera Etapa (Pináculo 3).", H:"H. Cuarta Etapa (Destino).",
    I:"I. Subconsciente Positivo.", O:"O. Subconsciente Negativo.", J:"J. Inconsciente / Pareja ideal.",
    P:"P. Sombra.", T:"T. Triplicidad (nº repetido 3 veces reducido tras multiplicar *3).",
    K:"K. Bloqueo 1ª etapa.", L:"L. Bloqueo 2ª etapa.", M:"M. Bloqueo 3ª etapa.", N:"N. Bloqueo 4ª etapa.",
    Q:"Q. Ser inferior heredado.", R:"R. Ser inferior aprendido.", S:"S. Ser inferior último recurso."
  };
  const extra={
    A: karmaMonthText[vals.A]||"", B: esenciaDiaText[vals.B]||"", C: talentoAnioText[vals.C]||"",
    I:"Suma E+F+G (11/22 conservados).", J:"Suma D+H (11/22 conservados)."
  };
  const txt=(mapTxt[letter]||"")+(extra[letter]?("<br>"+extra[letter]):"");
  box.innerHTML=`<b>${letter}</b> · Valor: <b>${value}</b><br>${txt}`;
}

/* ========= lista derecha ========= */
function renderMapList(st){
  const v=st.base;
  const m=(letter,title,val)=>`
    <div class="mItem" data-key="${letter}">
      <span class="mTag">${letter}</span>
      <div class="mTitle">${title}</div>
      <div class="mVal">Valor: ${val}</div>
    </div>`;
  const setClick = root=>{
    root.querySelectorAll('.mItem').forEach(el=>{
      el.addEventListener('click', ()=>{
        describeNode(el.dataset.key, st.base[el.dataset.key], st.base);
        document.querySelectorAll('.mItem').forEach(mi=>mi.classList.remove('active'));
        el.classList.add('active');
        const svgNode=document.querySelector(`#pinaculoSvg .node[data-key="${el.dataset.key}"]`);
        if(svgNode){ svgNode.classList.add('pulse'); setTimeout(()=>svgNode.classList.remove('pulse'),1200); }
      });
    });
  };

  // Grupos con los títulos solicitados
  document.getElementById('groupBase').innerHTML =
      m('A','A. Karma Pendiente',v.A)+
      m('B','B. Mi Esencia',v.B)+
      m('C','C. Talento',v.C)+
      m('D','D. Personalidad',v.D);
  setClick(document.getElementById('groupBase'));

  document.getElementById('groupStages').innerHTML =
      m('E','E. Primera Etapa',v.E)+
      m('F','F. Segunda Etapa',v.F)+
      m('G','G. Tercera Etapa',v.G)+
      m('H','H. Cuarta Etapa (Destino)',v.H);
  setClick(document.getElementById('groupStages'));

  document.getElementById('groupIOJ').innerHTML =
      m('I','I. Subconsciente Positivo',v.I)+
      m('O','O. Subconsciente Negativo',v.O)+
      m('J','J. Inconsciente / Pareja ideal',v.J);
  setClick(document.getElementById('groupIOJ'));

  document.getElementById('groupPT').innerHTML =
      m('P','P. Sombra',v.P)+
      m('T','T. Triplicidad',v.T||'—');
  setClick(document.getElementById('groupPT'));

  document.getElementById('groupKLN').innerHTML =
      m('K','K. Bloqueo 1ª etapa',v.K)+
      m('L','L. Bloqueo 2ª etapa',v.L)+
      m('M','M. Bloqueo 3ª etapa',v.M)+
      m('N','N. Bloqueo 4ª etapa',v.N);
  setClick(document.getElementById('groupKLN'));

  document.getElementById('groupQRS').innerHTML =
      m('Q','Q. Herencia familiar',v.Q)+
      m('R','R. Aprendido',v.R)+
      m('S','S. Último recurso',v.S);
  setClick(document.getElementById('groupQRS'));

  document.getElementById('groupWHeader').innerHTML = `<div class="pad">W. Ausente</div>`;
  document.getElementById('groupW').innerHTML = `<div class="pad">Ausentes: <b>${v.W.join(', ')||'—'}</b></div>`;
}

/* ========= etapas de vida (regla 36-D) ========= */

function renderStages(st){
  const {E,F,G,H,D} = st.base;
  const birthYear = st.raw.y;

  function buildRanges(Dvalue){
    const end1 = 36 - Dvalue;
    const end2 = end1 + 9;
    const end3 = end2 + 9;
    return [
      {n:E, title:"Pináculo 1", age:`0–${end1}`,   years:`${birthYear}–${birthYear+end1}`},
      {n:F, title:"Pináculo 2", age:`${end1}–${end2}`, years:`${birthYear+end1}–${birthYear+end2}`},
      {n:G, title:"Pináculo 3", age:`${end2}–${end3}`, years:`${birthYear+end2}–${birthYear+end3}`},
      {n:H, title:"Pináculo 4", age:`${end3}+`, years:`${birthYear+end3}+`}
    ];
  }

  const currAge = (new Date()).getFullYear() - birthYear;
  const el = document.getElementById('stagesRow');

  const baseRanges = buildRanges(D);
  let html = baseRanges.map(r=>`
    <div class="stage ${inRange(r.age,currAge)?'active':''}">
      <div class="big">${r.n}</div>
      <div><b>Edades:</b> ${r.age}<br><b>Años:</b> ${r.years}</div>
      <p style="margin-top:6px">${vibTiempoText[r.n]||""}</p>
    </div>`).join('');

  // Si D es 11 o 22, replicar usando reducción (11→2, 22→4)
  if (D===11 || D===22){
    const reduced = (D===11)? 2 : 4;
    const altRanges = buildRanges(reduced);
    html += `<div class="hr" style="height:1px;background:var(--line);margin:16px 0"></div>`;
    html += `<div style="grid-column:1 / -1;font-weight:800;margin:4px 0 8px">Doble etapa de vida</div>`;
    html += `<div style="grid-column:1 / -1"></div>` + altRanges.map(r=>`
      <div class="stage ${inRange(r.age,currAge)?'active':''}">
        <div class="big">${r.n}</div>
        <div><b>Edades:</b> ${r.age}<br><b>Años:</b> ${r.years}</div>
        <p style="margin-top:6px">${vibTiempoText[r.n]||""}</p>
      </div>`).join('');
  }

  el.innerHTML = html;

  function inRange(ageStr,age){
    if(ageStr.includes('+')) return age >= parseInt(ageStr);
    const [a,b]=ageStr.split('–').map(Number);
    return age>=a && age<=b;
  }
}


/* ========= audio y pantalla completa ========= */

// Small chime played when user clicks "Calcular"
const clickAudio = new Audio('click.mp3');
clickAudio.preload = 'auto';
clickAudio.volume = 0.65; // soft and pleasant

const fsBtn = document.getElementById('fsToggle');
// Only enable fullscreen control on viewports wider than 420px (desktop/tablet)
if (fsBtn && window.matchMedia('(min-width:421px)').matches) {
  fsBtn.addEventListener('click', ()=>{
    const el = document.getElementById('mapGrid');
    if(!document.fullscreenElement) el.requestFullscreen?.();
    else document.exitFullscreen?.();
  });
} else {
  // Ensure the button is hidden/removed for small screens (defensive)
  fsBtn?.parentElement?.classList.add('hidden');
}

/* ========= formulario ========= */
let STATE=null;

document.getElementById('calcForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  try{
    // play soft chime (best-effort; ignore promise rejections)
    try{ clickAudio.currentTime = 0; clickAudio.play?.().catch(()=>{}); }catch(e){/* silent */ }

    const name = document.getElementById('fullName').value.trim();
    const birth = document.getElementById('birthDate').value;
    STATE = calcAll(name,birth);

    // header impresión
    document.getElementById('phName').textContent = name;
    document.getElementById('phBirth').textContent = new Date(birth+"T12:00:00").toLocaleDateString('es-PE',{day:'2-digit',month:'2-digit',year:'numeric'});

    // mostrar secciones
    document.getElementById('intro').classList.add('hidden');
    // ocultar el encabezado previo de "Tus 3 números clave" al mostrar resultados para evitar duplicado
    document.getElementById('preMain3').classList.add('hidden');
    ['main3','seven','mapa','stages'].forEach(id=>{
      const el=document.getElementById(id);
      el.classList.remove('hidden'); el.style.animation="fade .6s ease-out";
    });

    renderMain3(STATE);
    renderSeven(STATE);
    drawPinaculo(STATE);
    renderMapList(STATE);
    renderStages(STATE);

  }catch(err){ alert('Revisa los datos. '+err.message); }
});

document.getElementById('doReset').addEventListener('click', ()=>{
  document.getElementById('calcForm').reset();
  document.getElementById('intro').classList.remove('hidden');
  // ocultar el encabezado previo de "Tus 3 números clave"
  document.getElementById('preMain3').classList.add('hidden');
  ['main3','seven','mapa','stages'].forEach(id=>document.getElementById(id).classList.add('hidden'));
  document.getElementById('pinaculoSvg').innerHTML="";
  document.getElementById('chipsRow').innerHTML="";
  document.getElementById('accordion').innerHTML="";
  document.getElementById('stagesRow').innerHTML="";
  document.getElementById('nodeDesc').textContent="Selecciona un nodo del gráfico o un ítem de la lista para ver su descripción aquí.";
});

/* ========= PDF / impresión ========= */
document.getElementById('toPdf').addEventListener('click', ()=>{
  // Abrimos los <details> para que se impriman completos
  document.querySelectorAll('#accordion details').forEach(d=>d.open=true);

  // Llevar al inicio antes de imprimir
  window.scrollTo({top:0,behavior:'instant'});
  setTimeout(()=>window.print(), 150);
});

/* ========= animación fade ========= */
(()=>{const s=document.createElement('style');s.textContent='@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}';document.head.appendChild(s)})();


// === nav toggle ===
document.addEventListener('click', (e)=>{
  const btn = e.target.closest('.nav-toggle');
  if(!btn) return;
  const menu = document.getElementById('navMenu');
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(open));
});
