/* PJ·PREP — App de estudio y test · Curso Especialista Policía Judicial */
'use strict';
window.PJ = window.PJ || {};
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LETTERS = ['A', 'B', 'C', 'D'];
const LVL = { 1: ['🟡', 'puede caer', 'lvl1'], 2: ['🟠', 'muy probable', 'lvl2'], 3: ['🔴', 'cae seguro', 'lvl3'] };

/* ---------------- DATA ---------------- */
PJ.Q = PJ.Q || [];
PJ.addQ = function (tema, byPage) {
  for (const p of Object.keys(byPage)) {
    byPage[p].forEach((r, i) => {
      const [l, q, o, a, art, c, e] = r;
      PJ.Q.push({ id: `t${tema}-p${p}-${i + 1}`, t: tema, p: +p, l, q, o, a, art, c, e });
    });
  }
};
const TEMAS = () => PJ.TEMAS_META || [];
const temaName = t => (TEMAS()[t - 1] || {}).nombre || ('Tema ' + t);
const qById = id => PJ._qmap[id];

/* ---------------- STORE ---------------- */
const KEY = 'pjprep_v1';
const DEF = { q: {}, ses: [], days: {}, marks: {}, user: {}, last: null,
  set: { auto: false, rate: 1.05, voice: '', shuffle: true, hl: true, n: 20, penal: true } };
let S;
try { S = Object.assign(structuredClone(DEF), JSON.parse(localStorage.getItem(KEY) || '{}')); S.set = Object.assign({}, DEF.set, S.set); }
catch { S = structuredClone(DEF); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('No se pudo guardar el progreso'); } };
const today = () => new Date().toISOString().slice(0, 10);

function record(q, ok) {
  const r = S.q[q.id] || (S.q[q.id] = { ok: 0, ko: 0 });
  ok ? r.ok++ : r.ko++;
  r.last = Date.now(); r.lo = ok ? 1 : 0;
  r.st = ok ? Math.min((r.st || 0) + 1, 5) : 0; // racha de acierto (repetición espaciada)
  const d = today(); S.days[d] = S.days[d] || { n: 0, ok: 0 }; S.days[d].n++; if (ok) S.days[d].ok++;
  save();
}
const status = id => { const r = S.q[id]; if (!r) return 'new'; if (r.lo === 0) return 'fail'; if ((r.st || 0) >= 2) return 'master'; return 'seen'; };

function temaStats(t) {
  const qs = PJ.Q.filter(q => !t || q.t === t);
  let seen = 0, ok = 0, ko = 0, master = 0, fail = 0;
  for (const q of qs) { const r = S.q[q.id]; if (!r) continue; seen++; ok += r.ok; ko += r.ko; const s = status(q.id); if (s === 'master') master++; if (s === 'fail') fail++; }
  return { total: qs.length, seen, ok, ko, master, fail, pct: ok + ko ? Math.round(ok * 100 / (ok + ko)) : 0, cov: qs.length ? Math.round(seen * 100 / qs.length) : 0 };
}

/* ---------------- UI helpers ---------------- */
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }
const view = () => $('#view');
function setNav(r) { $$('.nav a').forEach(a => a.classList.toggle('act', a.dataset.r === r)); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const fmtT = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/* ---------------- VOZ / NARRACIÓN ---------------- */
const Voice = {
  q: [], on: false, onEnd: null,
  voice() {
    const vs = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang));
    return vs.find(v => v.name === S.set.voice) || vs.find(v => /es[-_]ES/i.test(v.lang) && /(Google|Mónica|Monica|Paulina|Helena|Laura|Elvira|Natural)/i.test(v.name)) || vs.find(v => /es[-_]ES/i.test(v.lang)) || vs[0];
  },
  split(t) { return String(t).replace(/\s+/g, ' ').match(/[^.!?;:]+[.!?;:]*|.+$/g)?.flatMap(s => s.length > 220 ? s.match(/.{1,200}(\s|$)/g) : [s]).map(s => s.trim()).filter(Boolean) || []; },
  speak(parts, onEnd, onPart) {
    if (!('speechSynthesis' in window)) { toast('Tu navegador no soporta narración'); return; }
    this.stop(); this.on = true; this.onEnd = onEnd;
    const items = [];
    (Array.isArray(parts) ? parts : [parts]).forEach((p, idx) => this.split(p).forEach(s => items.push([s, idx])));
    const v = this.voice();
    let lastIdx = -1;
    items.forEach(([s, idx], k) => {
      const u = new SpeechSynthesisUtterance(s); u.lang = 'es-ES'; if (v) u.voice = v; u.rate = S.set.rate;
      u.onstart = () => { if (idx !== lastIdx) { lastIdx = idx; onPart && onPart(idx); } };
      if (k === items.length - 1) u.onend = () => { this.on = false; const f = this.onEnd; this.onEnd = null; f && f(); Voice.ui(); };
      speechSynthesis.speak(u);
    });
    this.ui();
  },
  stop() { this.onEnd = null; this.on = false; try { speechSynthesis.cancel(); } catch { } this.ui(); },
  pause() { if (speechSynthesis.paused) speechSynthesis.resume(); else speechSynthesis.pause(); this.ui(); },
  ui() {
    let b = $('#spk');
    if (!this.on) { b && b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.id = 'spk'; b.className = 'spk'; document.body.appendChild(b); }
    b.innerHTML = `<button onclick="Voice.pause()" title="Pausa">${speechSynthesis.paused ? '▶' : '⏸'}</button><button onclick="Voice.stop()" title="Parar">■</button>`;
  }
};
window.Voice = Voice;
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => { };
const speakQ = (q, opts) => `${q.q}. ${opts.map((o, i) => `${LETTERS[i]}: ${o}`).join('. ')}`;

/* ---------------- SUBRAYADO AUTOMÁTICO ---------------- */
const NUMW = '(?:\\d+|un|una|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieciséis|dieciocho|veinte|veinticuatro|treinta|cuarenta y ocho|cuarenta|cincuenta|sesenta|setenta y dos|setenta|noventa|cien|ciento veinte)';
const HLR = [
  ['hl-crit', /\b(?:adoptar(?:á|án)? medidas[^.;(]{0,60}|no tendrá efecto suspensivo[^.;(]{0,50}|será obligatori[oa]|serán obligatori[oa]s|en ningún caso[^.;(]{0,40}|nulidad de pleno derecho|sin perjuicio de[^.;(]{0,30}|carácter inmediato|de forma inmediata|será nul[oa]|incurrirá[^.;(]{0,40}|no podrá[n]? [^.;(]{3,50})/gi],
  ['hl-art', /\b(?:art(?:í|i)culos?|arts?\.)\s*\d+(?:\.\d+)*(?:\s*(?:bis|ter|quater))?(?:\s*(?:,|y|a|al)\s*\d+(?:\.\d+)*(?:\s*bis)?)*(?:\s*(?:de la |del |de )?(?:CE|LECrim|Lecrim|LEC|LOPJ|LOFCS|CP|LORPM|LORRPM|RGPD|LOPDGDD|LO 7\/2021|RD 769\/1987|Constitución|Código Penal))?|\b(?:LO|Ley Orgánica|Real Decreto|RD|Ley|Directiva|Reglamento|Instrucción|Orden)\s+(?:\(UE\)\s*)?\d+\/\d{2,4}/gi],
  ['hl-plazo', new RegExp(`\\b(?:(?:en el |un |dentro del |dentro de un |el )?plazo(?: máximo| mínimo)?(?: de)? ${NUMW}\\s+(?:horas?|días?|meses|mes|años?|semanas?)(?: hábiles| naturales)?|${NUMW}\\s+(?:horas?|días?(?: hábiles| naturales)?|semanas?|meses|mes|años?|minutos?)|(?:de |con )?carácter inmediato|inmediatamente|de inmediato|sin dilación|sin demora|a la mayor brevedad(?: posible)?|lo antes posible|al día siguiente|en el acto|el tiempo (?:estrictamente )?(?:necesario|imprescindible)|tiempo estrictamente necesario|con antelación suficiente|anualmente|semestralmente|trimestralmente|periódicamente)\\b`, 'gi')],
  ['hl-auto', /\b(?:Juez(?:a)?(?:es)?(?: (?:de|del) (?:Instrucción|Guardia|Menores|Paz|lo Penal|Garantías|Vigilancia Penitenciaria|Violencia sobre la Mujer))?|Jueces(?: (?:de|y) (?:Instrucción|Tribunales))?|Magistrad[oa]s?|Tribunal(?:es)?(?: (?:Supremo|Constitucional|Europeo de Derechos Humanos|competente|de Justicia de la Unión Europea|Superior de Justicia|del Jurado))?|Audiencia (?:Nacional|Provincial)|Ministerio Fiscal|Fiscal(?:es|ía)?(?: (?:General del Estado|de Menores|Europeo|Jefe|Superior|Provincial))?|Letrad[oa]s? de la Administración de Justicia|LAJ|Secretari[oa]s? (?:Judicial|de Estado de Seguridad|General)|Ministr[oa]s? (?:del Interior|de Justicia|de Defensa)|Ministerio (?:del Interior|de Justicia|de Defensa)|Consejo de Ministros|Gobierno|Director(?:a)? General de la (?:Guardia Civil|Policía)|Dirección General de la (?:Guardia Civil|Policía)|Consejo General del Poder Judicial|CGPJ|Comisi(?:ón|ones) (?:Nacional|Provincial(?:es)?) de Coordinación de la Policía Judicial|Agencia Española de Protección de Datos|AEPD|Delegad[oa] de Protección de Datos|Supervisor Europeo de Protección de Datos|Comité Europeo de Protección de Datos|Defensor del Pueblo|Instructor(?:es)?|Secretario(?:s)? (?:de las diligencias|del atestado)|Equipo [Tt]écnico|Abogad[oa]s?(?: de oficio)?|Europol|Interpol|Eurojust|SIRENE|Consejo de Europa|Naciones Unidas|ONU|Comisión Europea|Parlamento Europeo|Consejo de la Unión Europea|Comité de Ministros|Relator Nacional|Fuerzas y Cuerpos de Seguridad(?: del Estado)?|FCSE|Policía Judicial|Unidades? Orgánicas? de Policía Judicial|Policía Nacional|Cuerpo Nacional de Policía|Guardia Civil|Policías? (?:Autonómicas?|Locales?)|Jefe de la Unidad|mandos? orgánicos?|Responsable del tratamiento|Encargado del tratamiento|autoridad (?:judicial|de control|competente|gubernativa)|Delegad[oa] del Gobierno|Subdelegad[oa] del Gobierno|Presidente|Rey|Director(?:a)?(?: Técnico| General| Adjunto Operativo)?|General Jefe|Jefe(?:s)? (?:de la|del) [A-ZÁÉÍÓÚ][\wáéíóúñ]+|Comandante|Capitán|Teniente|Sargento|Cabo|Guardia Civil|Jefatura de Policía Judicial|UTPJ|UCO|SECRIM|UOPJ|UPJZ|EDITE|Equipos? @|Servicio de Criminalística|Fiscal Delegad[oa](?: de Extranjería)?|Interlocutor(?:es)? Social(?:es)?|Ministerio del Interior|Secretaría de Estado de Seguridad|Fiscalía(?: General del Estado)?|Sección de Menores|ANPIC|CNI|CITCO|SEPBLAC|CNDES|ONGADH|IPSS)\b/g],
  ['hl-acc', /\b(?:elabora(?:r|rá|rán|do)|emiti(?:r|rá|rán|do)|practica(?:r|rá|rán|do)|comunica(?:r|rá|rán|do)|notifica(?:r|rá|rán|do)|dar(?:á|án)? cuenta|dando cuenta|pon(?:er|drá|drán) (?:en conocimiento|a disposición)|poniendo (?:en conocimiento|a disposición)|detene?r|detendrá|detendrán|requeri(?:r|rá|rán)|instrui(?:r|rá)|investiga(?:r|rá|rán)|custodia(?:r|rá)|asegura(?:r|rá|rán)|acorda(?:r|rá|rán)|autoriza(?:r|rá|rán)|solicita(?:r|rá|rán)|remiti(?:r|rá|rán)|entrega(?:r|rá|rán)|levantar acta|identifica(?:r|rá|rán)|reseña(?:r|rá)|intercepta(?:r|rá)|interveni(?:r|rá)|incauta(?:r|rá)|precinta(?:r|rá)|denuncia(?:r|rá)|vela(?:r|rá) por|garantiza(?:r|rá|rán)|suprimi(?:r|rá)|rectifica(?:r|rá)|bloquea(?:r|rá)|designa(?:r|rá)|nombra(?:r|rá)|coopera(?:r|rá|rán)|colabora(?:r|rá|rán)|auxilia(?:r|rá|rán)|dirigi(?:r|rá)|ordena(?:r|rá)|informa(?:r|rá|rán)|a propuesta de|previa autorización|a instancia de|de oficio|a petición de|a requerimiento de|bajo la dirección de|por orden de)\b/gi],
  ['hl-dest', /\b(?:faltas? (?:muy )?graves?|delitos? (?:muy |menos )?graves?|delitos? leves?|flagran(?:te|tes|cia)|recusaci(?:ón|ones)|habeas corpus|secreto (?:de (?:las )?actuaciones|del sumario|profesional)|nulidad|pruebas? ilícitas?|cadena de custodia|atestados?|diligencias? (?:policiales|de prevención|de investigación|previas)|detenci(?:ón|ones)|detenid[oa]s?|investigad[oa]s?|querellas?|denuncias?|dependencia (?:funcional|orgánica)|inviolabilidad|consentimiento|datos? personales?|categorías especiales de datos|datos biométricos|menores? de (?:edad|catorce|dieciocho)|mayores? de (?:catorce|dieciocho)|organizaci(?:ón|ones) criminal(?:es)?|grupos? criminal(?:es)?|trata de seres humanos|explotación|víctimas?|indicios?|vestigios?|huellas?|lofogramas?|dactilogramas?|puntos característicos|desaparecid[oa]s?|desaparici(?:ón|ones)|derechos? fundamentales?|derechos humanos|agente encubierto|entrega vigilada|reincidencia|medidas? cautelares?|libertad vigilada|internamiento|prescripción|exclusividad|inamovilidad)\b/gi],
  ['hl-clave', /\b(?:no|ni|nunca|jamás|siempre|podrá|podrán|deberá|deberán|debe|deben|y\/o|excepto|salvo|sólo|solo|solamente|únicamente|exclusivamente|en ningún caso|en todo caso|todos|todas|ningún|ninguno|ninguna|principios?|criterios?|obligatori[oa]s?|necesariamente|al menos|como mínimo|como máximo|más de|menos de|sin perjuicio|requisitos?|prohibid[oa]s?|excepcionalmente)\b/gi],
];
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function normMap(str) { // string normalizado (solo alfanum) + mapa a índices originales
  let n = '', map = [];
  const low = norm(str);
  // NFD can change length: rebuild char by char
  for (let i = 0; i < str.length; i++) {
    const c = norm(str[i]);
    for (const ch of c) if (/[a-z0-9ñ]/.test(ch)) { n += ch; map.push(i); }
  }
  return [n, map];
}
function findRange(text, needle, cache) {
  if (!needle) return null;
  const [nt, map] = cache || normMap(text);
  let [nn] = normMap(needle);
  if (nn.length < 8) return null;
  let i = nt.indexOf(nn), len = nn.length;
  if (i < 0 && nn.length > 70) { // prueba con el arranque y el final
    const a = nn.slice(0, 60), b = nn.slice(-50);
    const ia = nt.indexOf(a), ib = ia >= 0 ? nt.indexOf(b, ia) : -1;
    if (ia >= 0) { i = ia; len = ib > ia ? (ib + b.length - ia) : a.length; }
  }
  if (i < 0) { // cita partida entre dos páginas: trozo inicial o final más largo que aparezca
    for (let L = nn.length - 4; L >= 24 && i < 0; L -= 4) {
      let j = nt.indexOf(nn.slice(0, L)); if (j < 0) j = nt.indexOf(nn.slice(-L));
      if (j >= 0) { i = j; len = L; }
    }
  }
  if (i < 0) return null;
  return [map[i], map[i + len - 1] + 1];
}
/* página del temario donde realmente está la cita (la propia, o la anterior/siguiente si el párrafo cruza de página) */
const _normPage = {};
const pageNorm = p => _normPage[p] || (_normPage[p] = PJ.PAGES[p] ? normMap(PJ.PAGES[p].x.join('\n'))[0] : '');
function refPage(q) {
  if (q.rp) return q.rp;
  const c = normMap(q.c || '')[0];
  let rp = q.p;
  if (c.length >= 8 && !pageNorm(q.p).includes(c)) {
    for (const d of [1, -1]) if (pageNorm(q.p + d).includes(c)) { rp = q.p + d; break; }
  }
  return (q.rp = rp);
}
function highlightPage(paras, page, focusCita) {
  const text = paras.join('\n');
  const N = text.length;
  const cls = new Array(N).fill(''), mark = new Uint8Array(N);
  for (const [c, re] of HLR) {
    re.lastIndex = 0; let m;
    while ((m = re.exec(text))) {
      const s = m.index, e = s + m[0].length;
      if (m[0].length === 0) { re.lastIndex++; continue; }
      let free = true; for (let k = s; k < e; k++) if (cls[k]) { free = false; break; }
      if (free) for (let k = s; k < e; k++) cls[k] = c;
    }
  }
  // capa densa por palabra: verbos (lila), sustantivos abstractos (naranja), resto de palabras con contenido (amarillo)
  const STOP = new Set('para como pero sino sobre entre hasta desde donde cuando mientras aunque porque cuyo cuya cuyos cuyas esta este estos estas esos esas aquel aquella otro otra otros otras cada todo toda todos todas tras ante bajo según segun cual cuales quien quienes tales tales misma mismo mismos mismas deberá deberán podrá podrán será serán tiene tienen están estan haya hayan sean fuese puede pueden debe deben conforme previsto prevista previstos previstas'.split(' '));
  const reW = /[A-Za-záéíóúüñÁÉÍÓÚÜÑ]{4,}/g; let wm;
  while ((wm = reW.exec(text))) {
    const s = wm.index, e = s + wm[0].length, w = wm[0], lw = w.toLowerCase();
    let free = true; for (let k = s; k < e; k++) if (cls[k]) { free = false; break; }
    if (!free) continue;
    if (STOP.has(lw)) continue;
    let c;
    if (/(?:ará|arán|erá|erán|irá|irán|aría|arían|ería|erían|ando|iendo|ase|asen|an|en)$/.test(lw) && lw.length >= 6 && !/(?:ción|sión|miento|dad|ncia|ancia)$/.test(lw)) c = 'hl-verb';
    else if (/(?:ción|ciones|sión|siones|miento|mientos|dad|dades|ncia|ncias|ismo)$/.test(lw)) c = 'hl-dest';
    else if (lw.length >= 5) c = 'hl-yel';
    else continue;
    for (let k = s; k < e; k++) cls[k] = c;
  }
  // unir palabras contiguas del mismo color (rellenar los espacios entre ellas)
  for (let k = 1; k < N; k++) {
    if (cls[k] || !/[  ]/.test(text[k])) continue;
    let j = k; while (j < N && !cls[j] && /[  ]/.test(text[j])) j++;
    const c = cls[k - 1];
    if (c && c === cls[j] && c !== 'hl-clave') for (let t = k; t < j; t++) cls[t] = c;
    k = j;
  }
  const cache = normMap(text);
  // lo que cae: citas de las preguntas de esta página (amarillo)
  const marks = [];
  const near = [page - 1, page, page + 1].flatMap(p => PJ._qByPage[p] || []).filter(q => refPage(q) === page || q.p === page);
  for (const q of near) { const r = findRange(text, q.c, cache); if (r) marks.push([r, 1, q.id]); }
  const ukey = new Array(N).fill(''), pst = []; { let o = 0; for (const p of paras) { pst.push(o); o += p.length + 1; } }
  for (const u of (S.user[page] || [])) {
    if (typeof u === 'string') { const r = findRange(text, u, cache); if (r) marks.push([r, 2]); }
    else if (pst[u.i] != null) { const k0 = pst[u.i] + u.a, k1 = Math.min(pst[u.i] + u.b, N); for (let k = k0; k < k1; k++) ukey[k] = 'u-' + u.c + ' u-' + u.s; }
  }
  for (const [[s, e], kind] of marks) for (let k = s; k < e; k++) mark[k] = Math.max(mark[k], kind);
  let focus = focusCita ? findRange(text, focusCita, cache) : null;
  // render
  const out = []; let buf = '', cur = null;
  const flush = () => { if (!buf) return; const [c, mk, uk] = cur; const cl = [c, mk === 1 ? 'hl-mark' : mk === 2 ? 'hl-user' : '', uk].filter(Boolean).join(' '); out.push(cl ? `<span class="${cl}">${esc(buf)}</span>` : esc(buf)); buf = ''; };
  for (let k = 0; k < N; k++) {
    if (text[k] === '\n') { flush(); out.push('\n'); cur = null; continue; }
    const key = [cls[k], mark[k], ukey[k]];
    if (!cur || cur[0] !== key[0] || cur[1] !== key[1] || cur[2] !== key[2]) { flush(); cur = key; }
    buf += text[k];
  }
  flush();
  // paragraph index of focus
  let focusPara = -1;
  if (focus) { focusPara = text.slice(0, focus[0]).split('\n').length - 1; }
  return { html: out.join('').split('\n'), focusPara };
}

const UCOL = ['yellow', 'orange', 'green', 'blue', 'pink', 'lila', 'red'];
/* ---------------- ROUTER ---------------- */
const routes = [];
const route = (re, fn) => routes.push([re, fn]);
function go(h) { location.hash = h; }
window.go = go;
function render() {
  Voice.stop(); clearInterval(Quiz.tick);
  const h = location.hash.slice(1) || '/';
  for (const [re, fn] of routes) { const m = h.match(re); if (m) { window.scrollTo(0, 0); fn(...m.slice(1)); return; } }
  go('/');
}
window.addEventListener('hashchange', render);

/* ---------------- HOME ---------------- */
route(/^\/$/, () => {
  setNav('home');
  const st = temaStats(0);
  const fails = PJ.Q.filter(q => status(q.id) === 'fail').length;
  const d = today(); const td = S.days[d] || { n: 0, ok: 0 };
  let streak = 0; for (let i = 0; i < 400; i++) { const k = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10); if (S.days[k]) streak++; else if (i > 0) break; }
  const last = (S.run ? `<a class="btn block" style="margin-bottom:10px" href="#/quiz">▶ Reanudar test · ${esc(S.run.opt.title || '')} (${S.run.i + 1}/${S.run.qs.length})</a>` : '') + (S.last ? `<a class="btn ghost block" href="#/temario/${S.last}">📖 Seguir leyendo · pág. ${S.last - 4}</a>` : '');
  view().innerHTML = `
  <div class="hero"><div class="tiny disp muted" style="letter-spacing:.3em">CURSO ESPECIALISTA · POLICÍA JUDICIAL</div>
    <h1>Modo aprobado <span style="color:var(--cyan)">ON</span></h1>
    <p class="muted" style="margin:0 0 16px;max-width:520px">${PJ.Q.length} preguntas de calidad sobre ${TEMAS().length} temas, subrayado inteligente, esquemas, plazos y autoridades.</p>
    <div class="row"><a class="btn" href="#/test">⚡ Hacer test</a><a class="btn violet" href="#/test/go/fail">🎯 Repasar falladas (${fails})</a></div>
  </div>
  <div class="grid g4" style="margin-top:14px">
    <div class="kpi c"><b>${st.pct}%</b><small>Acierto global</small></div>
    <div class="kpi v"><b>${st.cov}%</b><small>Banco visto</small></div>
    <div class="kpi g"><b>${st.master}</b><small>Dominadas</small></div>
    <div class="kpi r"><b>${streak}🔥</b><small>Días seguidos · hoy ${td.n}</small></div>
  </div>
  <div style="margin-top:14px">${last}</div>
  <div class="sec">Accesos rápidos</div>
  <div class="grid g2">
    <a class="card" href="#/test/go/sim"><b>📝 Simulacro de examen</b><div class="small muted">100 preguntas · cronómetro · penalización</div></a>
    <a class="card" href="#/plazos" style="margin:0"><b>⏱️ Plazos y autoridades</b><div class="small muted">Cuadros + test exprés</div></a>
    <a class="card" href="#/esquemas" style="margin:0"><b>🧠 Esquemas</b><div class="small muted">Lo que cae sí o sí</div></a>
    <a class="card" href="#/stats" style="margin:0"><b>📊 Estadísticas</b><div class="small muted">Puntos débiles por tema</div></a>
  </div>
  <div class="sec">Temas</div>
  ${TEMAS().map(t => { const s = temaStats(t.id); return `
    <a class="tema" href="#/tema/${t.id}"><div class="n">${t.id}</div><div class="b"><b>${esc(t.nombre)}</b>
    <div class="small muted">${s.total} preguntas · ${s.pct}% acierto · ${s.fail} falladas</div><div class="bar"><i style="width:${s.cov}%"></i></div></div><span class="muted">›</span></a>`; }).join('')}`;
});

/* ---------------- TEMA HUB ---------------- */
route(/^\/tema\/(\d+)$/, (t) => {
  t = +t; setNav('temario');
  const T = TEMAS()[t - 1]; if (!T) return go('/');
  const s = temaStats(t);
  view().innerHTML = `
  <a class="small muted" href="#/">‹ Inicio</a>
  <div class="hero" style="margin-top:8px"><div class="tiny disp muted" style="letter-spacing:.3em">TEMA ${t}</div><h1 style="font-size:22px">${esc(T.nombre)}</h1>
   <div class="small muted">Páginas ${T.desde - 4}–${T.hasta - 4} del temario · ${s.total} preguntas</div>
   <div class="row" style="margin-top:14px"><a class="btn" href="#/test/go/tema-${t}">⚡ Test del tema</a><a class="btn ghost" href="#/temario/${T.desde + 1}">📖 Estudiar</a><a class="btn ghost" href="#/esquemas/${t}">🧠 Esquema</a></div></div>
  <div class="grid g4" style="margin-top:14px">
    <div class="kpi c"><b>${s.pct}%</b><small>Acierto</small></div><div class="kpi v"><b>${s.seen}/${s.total}</b><small>Vistas</small></div>
    <div class="kpi g"><b>${s.master}</b><small>Dominadas</small></div><div class="kpi r"><b>${s.fail}</b><small>Falladas</small></div></div>
  <div class="row" style="margin-top:12px">
    <a class="btn sm red" href="#/test/go/fail-${t}">Falladas</a><a class="btn sm ghost" href="#/test/go/new-${t}">No vistas</a><a class="btn sm green" href="#/test/go/master-${t}">Repasar dominadas</a></div>
  <div class="sec">Páginas</div>
  <div class="grid g4">${range(T.desde, T.hasta).filter(p => PJ.PAGES[p]).map(p => {
    const qs = PJ._qByPage[p] || []; const done = qs.filter(q => S.q[q.id]).length; const f = qs.filter(q => status(q.id) === 'fail').length;
    return `<a class="kpi" href="#/temario/${p}" style="padding:10px"><b style="font-size:16px">Pág. ${p - 4}</b><small>${qs.length ? `${done}/${qs.length} test${f ? ` · <span style="color:var(--ko)">${f}✗</span>` : ''}` : 'sin test'}</small></a>`; }).join('')}</div>`;
});
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/* ---------------- TEMARIO (lector subrayado) ---------------- */
route(/^\/temario$/, () => {
  setNav('temario');
  view().innerHTML = `<h2 class="disp">Temario subrayado</h2>
  <div class="card"><div class="small muted" style="margin-bottom:10px">Método de subrayado por colores (automático) + <mark style="background:var(--gold);padding:0 4px;border-radius:3px">amarillo</mark> = frases preguntadas en el test (¡lo que cae!).</div>${legendHTML()}</div>
  <div class="sec">Temas</div>
  ${TEMAS().map(t => `<a class="tema" href="#/temario/${t.desde + 1}"><div class="n">${t.id}</div><div class="b"><b>${esc(t.nombre)}</b><div class="small muted">Págs. ${t.desde - 4}–${t.hasta - 4}</div></div><span class="muted">›</span></a>`).join('')}`;
});
function legendHTML() {
  return `<div class="legend">
  <div><b class="hl-dest">Palabras destacables</b><span>Faltas graves, flagrante, atestado…</span></div>
  <div><b class="hl-auto">Autoridades y cargos</b><span>Juez, Ministerio Fiscal, Ministro…</span></div>
  <div><b class="hl-plazo">Plazos</b><span>24 horas, 6 meses, inmediatamente…</span></div>
  <div><b class="hl-acc">Acciones</b><span>Elaborar, comunicar, a propuesta de…</span></div>
  <div><b class="hl-user" style="color:#1a1600">Personalizado</b><span>Selecciona texto y pulsa ✍️</span></div>
  <div><b class="hl-clave" style="background:none">Palabras clave</b><span>No, podrá, deberá, salvo, solo…</span></div>
  <div><b class="hl-art" style="background:none">Artículos y normas</b><span>Art. 126 CE, LO 2/1986…</span></div>
  <div><b class="hl-mark">Lo que cae</b><span>Frase con pregunta de test</span></div></div>`;
}
route(/^\/temario\/(\d+)(?:\?q=(.+))?$/, (p, qid) => {
  p = +p; setNav('temario');
  const P = PJ.PAGES[p]; if (!P) return go('/temario');
  S.last = p; save();
  const T = TEMAS()[P.t - 1];
  const fq = qid ? qById(decodeURIComponent(qid)) : null;
  const { html, focusPara } = highlightPage(P.x, p, fq && fq.c);
  const qs = PJ._qByPage[p] || [];
  const prev = PJ.PAGES[p - 1] ? p - 1 : null, next = PJ.PAGES[p + 1] ? p + 1 : null;
  const isHead = s => s.length < 90 && s === s.toUpperCase() && /[A-ZÁÉÍÓÚ]{4}/.test(s);
  view().innerHTML = `
  <div class="pgbar">
    <a class="iconbtn" href="${prev ? '#/temario/' + prev : 'javascript:void 0'}">‹</a>
    <a class="t" href="#/tema/${P.t}"><b>Pág. ${p - 4} · Tema ${P.t}</b>${esc(T.nombre)}</a>
    <button class="iconbtn" id="rd" title="Narrar página">🔊</button>
    <button class="iconbtn ${S.set.hl ? 'on' : ''}" id="hlt" title="Subrayado on/off">🖍️</button>
    <button class="iconbtn ${S.set.up ? 'on' : ''}" id="mk" title="Subrayar yo mismo">✍️</button>
    <button class="iconbtn" id="prt" title="Imprimir">🖨️</button>
    <a class="iconbtn" href="${next ? '#/temario/' + next : 'javascript:void 0'}">›</a>
  </div>
  ${fq ? `<div class="card" style="border-color:var(--gold);margin-bottom:14px"><div class="small" style="color:var(--gold);font-weight:800">📍 Respuesta de la pregunta</div><div class="small">${esc(fq.q)}</div><div class="small" style="color:var(--ok);font-weight:700;margin-top:4px">✔ ${esc(fq.o[fq.a])}</div></div>` : ''}
  ${S.run ? `<a class="btn block backq" href="#/quiz">↩ Volver al test · pregunta ${S.run.i + 1}/${S.run.qs.length}</a>` : ''}
  <div class="reader ${S.set.hl ? '' : 'nohl'}" id="reader">${html.map((h, i) => `<p data-i="${i}" class="${isHead(P.x[i]) ? 'h' : ''}">${h}</p>`).join('')}</div>
  <div class="row" style="margin:18px 0">
    ${qs.length ? `<a class="btn block" href="#/test/go/page-${p}">⚡ Test de esta página (${qs.length})</a>` : ''}
    <button class="btn ghost block" id="pdfb">📄 Ver página original (PDF)</button>
    ${(S.user[p] || []).length ? `<button class="btn ghost block" id="clr">🧽 Borrar mis subrayados (${S.user[p].length})</button>` : ''}
  </div>
  <div class="upanel" id="upanel" ${S.set.up ? '' : 'hidden'}>
    <div class="ur">${UCOL.map(c => `<button class="usw u-${c} u-bg ${S.set.uc === c ? 'sel' : ''}" data-c="${c}" title="${c}"></button>`).join('')}</div>
    <div class="ur">
      ${[['bg', 'Relleno'], ['ul', 'Subrayado'], ['box', 'Recuadro']].map(([k, n]) => `<button class="ust ${(S.set.us || 'bg') === k ? 'sel' : ''}" data-s="${k}">${n}</button>`).join('')}
      <button class="ust" id="uund">↩ Deshacer</button><button class="ust" id="uera">🧽 Borrar selección</button>
    </div>
    <div class="uh">Selecciona texto y pulsa un color</div>
  </div>
  <div id="pdfwrap"></div>
  <div class="row"><a class="btn ghost" style="flex:1" href="${prev ? '#/temario/' + prev : '#/temario'}">‹ Anterior</a><a class="btn ghost" style="flex:1" href="${next ? '#/temario/' + next : '#/temario'}">Siguiente ›</a></div>`;
  if (focusPara >= 0) { const el = $(`#reader p[data-i="${focusPara}"]`); if (el) { el.classList.add('target'); setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120); } }
  $('#hlt').onclick = () => { S.set.hl = !S.set.hl; save(); $('#reader').classList.toggle('nohl', !S.set.hl); $('#hlt').classList.toggle('on', S.set.hl); };
  $('#rd').onclick = () => {
    if (Voice.on) return Voice.stop();
    const ps = $$('#reader p');
    Voice.speak(P.x, () => { ps.forEach(e => e.classList.remove('speaking')); if (next) toast('Fin de la página'); },
      i => { ps.forEach(e => e.classList.remove('speaking')); ps[i] && (ps[i].classList.add('speaking'), ps[i].scrollIntoView({ behavior: 'smooth', block: 'center' })); });
  };
  $('#mk').onclick = () => { S.set.up = !S.set.up; save(); $('#upanel').hidden = !S.set.up; $('#mk').classList.toggle('on', S.set.up); };
  $('#prt').onclick = () => go('/imprimir/' + p);
  let pend = null;
  const pOf = n => { while (n && !(n.nodeType === 1 && n.tagName === 'P' && n.dataset && n.dataset.i !== undefined)) n = n.parentNode; return n; };
  const capSel = () => {
    if (!document.getElementById('reader')) return document.removeEventListener('selectionchange', capSel);
    const sel = window.getSelection(); if (!sel || !sel.rangeCount || sel.isCollapsed) return;
    const rg = sel.getRangeAt(0), p1 = pOf(rg.startContainer), p2 = pOf(rg.endContainer);
    if (!p1 || !p2 || !$('#reader').contains(p1)) return;
    const off = (pe, node, o) => { const r = document.createRange(); r.selectNodeContents(pe); r.setEnd(node, o); return r.toString().length; };
    const i1 = +p1.dataset.i, i2 = +p2.dataset.i, segs = [];
    for (let i = i1; i <= i2; i++) {
      const a = i === i1 ? off(p1, rg.startContainer, rg.startOffset) : 0;
      const b = i === i2 ? off(p2, rg.endContainer, rg.endOffset) : P.x[i].length;
      if (b > a) segs.push({ i, a, b });
    }
    if (segs.length) pend = segs;
  };
  if (window._capSel) document.removeEventListener('selectionchange', window._capSel);
  window._capSel = capSel; document.addEventListener('selectionchange', capSel);
  const apply = fn => { if (!pend) return toast('Selecciona primero el texto'); fn(pend); pend = null; save(); window.getSelection().removeAllRanges(); const y = scrollY; render(); setTimeout(() => scrollTo(0, y), 30); };
  const addU = (sg, c, s) => { const l = (S.user[p] = S.user[p] || []); sg.forEach(x => l.push({ ...x, c, s })); };
  $$('#upanel .usw').forEach(b => b.onclick = () => { S.set.uc = b.dataset.c; apply(sg => addU(sg, S.set.uc, S.set.us || 'bg')); });
  $$('#upanel .ust[data-s]').forEach(b => b.onclick = () => { S.set.us = b.dataset.s; save(); $$('#upanel .ust[data-s]').forEach(x => x.classList.toggle('sel', x === b)); });
  $('#uund').onclick = () => { const l = S.user[p] || []; if (!l.length) return toast('Nada que deshacer'); l.pop(); if (!l.length) delete S.user[p]; save(); render(); };
  $('#uera').onclick = () => apply(sg => { S.user[p] = (S.user[p] || []).filter(u => typeof u === 'string' || !sg.some(x => x.i === u.i && x.a < u.b && x.b > u.a)); if (!S.user[p].length) delete S.user[p]; });
  const c = $('#clr'); if (c) c.onclick = () => { delete S.user[p]; save(); render(); };
  $('#pdfb').onclick = () => showPdf(p);
});

route(/^\/imprimir\/(\d+)$/, p => {
  p = +p; setNav('temario'); const P0 = PJ.PAGES[p]; if (!P0) return go('/temario');
  const T = TEMAS()[P0.t - 1];
  const pages = Object.keys(PJ.PAGES).map(Number).filter(n => PJ.PAGES[n].t === P0.t).sort((a, b) => a - b);
  const body = n => `<h3 class="ph">Tema ${P0.t} · ${esc(T.nombre)} — pág. ${n - 4}</h3><div class="reader">${highlightPage(PJ.PAGES[n].x, n).html.map(h => `<p>${h}</p>`).join('')}</div>`;
  view().innerHTML = `<div class="noprint"><h2>🖨️ Imprimir</h2>
    <div class="row"><button class="btn block" id="pp">Imprimir esta página (${p - 4})</button><button class="btn ghost block" id="pt">Imprimir todo el tema ${P0.t} (${pages.length} págs.)</button></div>
    <a class="small" href="#/temario/${p}">‹ Volver a la página</a></div>
    <div id="printarea">${body(p)}</div>`;
  $('#pp').onclick = () => window.print();
  $('#pt').onclick = () => {
    $('#printarea').innerHTML = pages.map((n, i) => `<div ${i ? 'style="page-break-before:always"' : ''}>${body(n)}</div>`).join('');
    setTimeout(() => window.print(), 250);
  };
});

/* PDF original (el alumno lo carga desde su dispositivo; se guarda solo en su navegador) */
const IDB = {
  db() { return new Promise((res, rej) => { const r = indexedDB.open('pjprep', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => res(r.result); r.onerror = rej; }); },
  async get(k) { const db = await this.db(); return new Promise(res => { const r = db.transaction('f').objectStore('f').get(k); r.onsuccess = () => res(r.result); r.onerror = () => res(null); }); },
  async set(k, v) { const db = await this.db(); return new Promise(res => { const t = db.transaction('f', 'readwrite'); t.objectStore('f').put(v, k); t.oncomplete = res; }); }
};
let pdfDoc = null;
async function showPdf(p) {
  const w = $('#pdfwrap');
  const buf = await IDB.get('pdf');
  if (!buf) {
    w.innerHTML = `<div class="card"><b>Carga tu PDF del temario</b><p class="small muted">Por seguridad el PDF original no se sube a internet. Cárgalo una vez desde tu móvil/PC y quedará guardado solo en este dispositivo.</p><input type="file" accept="application/pdf" id="pdff"></div>`;
    $('#pdff').onchange = async e => { const f = e.target.files[0]; if (!f) return; await IDB.set('pdf', await f.arrayBuffer()); toast('PDF guardado en este dispositivo'); showPdf(p); };
    return;
  }
  w.innerHTML = '<div class="card small muted">Cargando página original…</div>';
  try {
    const lib = await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.min.mjs');
    lib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.worker.min.mjs';
    if (!pdfDoc) pdfDoc = await lib.getDocument({ data: new Uint8Array(buf.slice(0)) }).promise;
    const pg = await pdfDoc.getPage(p); const vp = pg.getViewport({ scale: 2 });
    const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
    await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
    w.innerHTML = ''; w.appendChild(cv); cv.scrollIntoView({ behavior: 'smooth' });
  } catch (e) { w.innerHTML = '<div class="card small">No se pudo abrir el PDF (¿sin conexión?).</div>'; }
}

/* ---------------- ESQUEMAS ---------------- */
route(/^\/esquemas$/, () => {
  setNav('esq');
  view().innerHTML = `<h2 class="disp">Esquemas y cuadros</h2><p class="muted">Lo esencial de cada tema: lo que cae sí o sí, cuadros resumen y esquema.</p>
  ${TEMAS().map(t => `<a class="tema" href="#/esquemas/${t.id}"><div class="n">${t.id}</div><div class="b"><b>${esc(t.nombre)}</b><div class="small muted">${((PJ.ESQ || {})[t.id] || {}).must?.length || 0} claves imprescindibles</div></div><span class="muted">›</span></a>`).join('')}`;
});
route(/^\/esquemas\/(\d+)$/, (t) => {
  t = +t; setNav('esq');
  const E = (PJ.ESQ || {})[t] || {}; const T = TEMAS()[t - 1];
  const tree = n => Array.isArray(n) ? `<ul class="tree">${n.map(x => Array.isArray(x) ? '' : typeof x === 'string' ? `<li>${x}</li>` : `<li><b>${x.t}</b>${x.c ? tree(x.c) : ''}</li>`).join('')}</ul>` : '';
  view().innerHTML = `<a class="small muted" href="#/esquemas">‹ Esquemas</a>
  <div class="hero" style="margin-top:8px"><div class="tiny disp muted" style="letter-spacing:.3em">TEMA ${t} · ESQUEMA</div><h1 style="font-size:22px">${esc(T.nombre)}</h1>${E.intro ? `<p class="muted" style="margin:0">${E.intro}</p>` : ''}
  <div class="row" style="margin-top:12px"><button class="btn sm" id="rdE">🔊 Escuchar claves</button><a class="btn sm ghost" href="#/test/go/tema-${t}">⚡ Test del tema</a></div></div>
  ${E.must ? `<div class="sec">🔴 Cae sí o sí</div>${E.must.map(m => `<div class="must"><i>🎯</i><div>${m}</div></div>`).join('')}` : ''}
  ${(E.cuadros || []).map(c => `<div class="sec">${c.t}</div><div class="tblwrap"><table class="tbl"><thead><tr>${c.h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${c.r.map(r => `<tr>${r.map((x, i) => `<td class="${i === 0 ? 'k' : ''}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}
  ${E.tree ? `<div class="sec">Esquema</div><div class="card">${tree(E.tree)}</div>` : ''}
  ${E.claves ? `<div class="sec">Palabras clave del tema</div><div class="row">${E.claves.map(k => `<span class="chip">${k}</span>`).join('')}</div>` : ''}`;
  $('#rdE').onclick = () => { if (Voice.on) return Voice.stop(); const d = document.createElement('div'); d.innerHTML = (E.must || []).join('. '); Voice.speak(d.textContent); };
});

/* ---------------- PLAZOS Y AUTORIDADES ---------------- */
route(/^\/plazos(?:\/(\w+))?$/, (tab) => {
  setNav('plz'); tab = tab || 'plazos';
  const data = tab === 'plazos' ? (PJ.PLAZOS || []) : (PJ.AUTORIDADES || []);
  view().innerHTML = `<h2 class="disp">Plazos y autoridades</h2>
  <div class="seg" style="margin-bottom:12px"><button class="${tab === 'plazos' ? 'on' : ''}" onclick="go('/plazos/plazos')">⏱️ Plazos (${(PJ.PLAZOS || []).length})</button><button class="${tab === 'autoridades' ? 'on' : ''}" onclick="go('/plazos/autoridades')">🏛️ Autoridades (${(PJ.AUTORIDADES || []).length})</button></div>
  <div class="row" style="margin-bottom:12px"><input type="search" id="flt" placeholder="Buscar… (ej. detención, juez, 72)" style="flex:1"><select id="ft" style="width:auto"><option value="0">Todos los temas</option>${TEMAS().map(t => `<option value="${t.id}">T${t.id} · ${esc(t.nombre)}</option>`).join('')}</select></div>
  <div class="row" style="margin-bottom:14px"><button class="btn sm violet" id="flash">🃏 Test exprés de ${tab}</button><button class="btn sm ghost" id="rdP">🔊 Escuchar lista</button></div>
  <div class="tblwrap"><table class="tbl"><thead><tr><th>${tab === 'plazos' ? 'Plazo' : 'Autoridad'}</th><th>Qué / para qué</th><th>Norma</th></tr></thead><tbody id="tb"></tbody></table></div>`;
  const draw = () => {
    const f = norm($('#flt').value.trim()), t = +$('#ft').value;
    const rows = data.filter(r => (!t || r.t === t) && (!f || norm(r.k + ' ' + r.d + ' ' + (r.n || '')).includes(f)));
    $('#tb').innerHTML = rows.map(r => `<tr><td><span class="${tab === 'plazos' ? 'plz' : 'aut'}">${esc(r.k)}</span><div class="tiny muted" style="margin-top:4px">T${r.t}</div></td><td>${r.d}</td><td class="small muted">${esc(r.n || '')}${r.p ? `<br><a href="#/temario/${r.p}">pág. ${r.p - 4} ›</a>` : ''}</td></tr>`).join('') || '<tr><td colspan="3" class="empty">Sin resultados</td></tr>';
    return rows;
  };
  $('#flt').oninput = draw; $('#ft').onchange = draw; draw();
  $('#rdP').onclick = () => { if (Voice.on) return Voice.stop(); const d = document.createElement('div'); Voice.speak(draw().map(r => { d.innerHTML = r.d; return `${r.k}: ${d.textContent}`; })); };
  $('#flash').onclick = () => { Quiz.start(buildFlash(tab, +$('#ft').value), { mode: 'flash', title: tab === 'plazos' ? 'Test de plazos' : 'Test de autoridades' }); };
});
function buildFlash(tab, t) { // genera preguntas automáticas: ¿qué plazo/autoridad corresponde?
  const data = (tab === 'plazos' ? PJ.PLAZOS : PJ.AUTORIDADES) || [];
  const pool = data.filter(r => !t || r.t === t);
  const d = document.createElement('div');
  return shuffle(pool).slice(0, 20).map((r, i) => {
    const others = shuffle([...new Set(data.filter(x => x.k !== r.k).map(x => x.k))]).slice(0, 3);
    d.innerHTML = r.d;
    return { id: `flash-${tab}-${i}`, t: r.t, p: r.p, l: 2, q: `${tab === 'plazos' ? '¿Qué plazo corresponde?' : '¿Qué autoridad / órgano?'} → ${d.textContent}`, o: [r.k, ...others], a: 0, art: r.n || '', c: '', e: tab === 'plazos' ? 'Memoriza el plazo junto a su norma: suelen preguntarlo cambiando horas por días.' : 'Ojo a los cambios de autoridad en los distractores (Juez ↔ Fiscal ↔ Ministro).', virtual: true };
  });
}

/* ---------------- TEST CONFIG ---------------- */
route(/^\/test$/, () => {
  setNav('test');
  const sel = new Set(); let n = S.set.n, mode = 'all';
  view().innerHTML = `<h2 class="disp">Test</h2>
  <div class="grid g2">
    <button class="card" style="text-align:left" onclick="go('/test/go/fail')"><b>🎯 Las que más fallo</b><div class="small muted">${PJ.Q.filter(q => status(q.id) === 'fail').length} pendientes</div></button>
    <button class="card" style="text-align:left;margin:0" onclick="go('/test/go/sim')"><b>📝 Simulacro</b><div class="small muted">100 preg. · tiempo · nota</div></button>
    <button class="card" style="text-align:left;margin:0" onclick="go('/test/go/new')"><b>🆕 No vistas</b><div class="small muted">${PJ.Q.filter(q => !S.q[q.id]).length} sin hacer</div></button>
    <button class="card" style="text-align:left;margin:0" onclick="go('/test/go/master')"><b>✅ Las que tengo bien</b><div class="small muted">${PJ.Q.filter(q => status(q.id) === 'master').length} dominadas</div></button>
    <button class="card" style="text-align:left;margin:0" onclick="go('/test/go/marked')"><b>🔖 Guardadas</b><div class="small muted">${Object.keys(S.marks).length} marcadas</div></button>
    <button class="card" style="text-align:left;margin:0" onclick="go('/test/go/hot')"><b>🔴 Cae seguro</b><div class="small muted">${PJ.Q.filter(q => q.l === 3).length} preguntas clave</div></button>
  </div>
  <div class="sec">Test personalizado</div>
  <div class="card">
    <div class="small muted" style="margin-bottom:8px">Temas (ninguno = todos)</div>
    <div class="seg" id="tms">${TEMAS().map(t => `<button data-t="${t.id}">T${t.id} · ${esc(t.nombre.split(' ').slice(0, 3).join(' '))}</button>`).join('')}</div>
    <div class="small muted" style="margin:14px 0 8px">Preguntas</div>
    <div class="seg" id="ns">${[10, 20, 30, 50, 100].map(x => `<button data-n="${x}" class="${x === n ? 'on' : ''}">${x}</button>`).join('')}</div>
    <div class="small muted" style="margin:14px 0 8px">Tipo</div>
    <div class="seg" id="md">${[['all', 'Todas'], ['new', 'No vistas'], ['fail', 'Falladas'], ['weak', 'Débiles (<60%)'], ['hot', 'Cae seguro']].map(([k, v]) => `<button data-m="${k}" class="${k === mode ? 'on' : ''}">${v}</button>`).join('')}</div>
    <button class="btn block" style="margin-top:18px" id="startc">⚡ Empezar</button>
  </div>`;
  $$('#tms button').forEach(b => b.onclick = () => { const t = +b.dataset.t; sel.has(t) ? sel.delete(t) : sel.add(t); b.classList.toggle('on'); });
  $$('#ns button').forEach(b => b.onclick = () => { n = +b.dataset.n; S.set.n = n; save(); $$('#ns button').forEach(x => x.classList.toggle('on', x === b)); });
  $$('#md button').forEach(b => b.onclick = () => { mode = b.dataset.m; $$('#md button').forEach(x => x.classList.toggle('on', x === b)); });
  $('#startc').onclick = () => {
    let qs = PJ.Q.filter(q => !sel.size || sel.has(q.t));
    qs = filterMode(qs, mode);
    if (!qs.length) return toast('No hay preguntas con ese filtro');
    Quiz.start(pick(qs, n, mode), { mode: 'practice', title: 'Test personalizado' });
  };
});
function filterMode(qs, m) {
  if (m === 'new') return qs.filter(q => !S.q[q.id]);
  if (m === 'fail') return qs.filter(q => status(q.id) === 'fail');
  if (m === 'master') return qs.filter(q => status(q.id) === 'master');
  if (m === 'marked') return qs.filter(q => S.marks[q.id]);
  if (m === 'hot') return qs.filter(q => q.l === 3);
  if (m === 'weak') return qs.filter(q => { const r = S.q[q.id]; return r && r.ok / (r.ok + r.ko) < .6; });
  return qs;
}
function pick(qs, n, mode) { // prioriza falladas y menos vistas
  if (mode === 'all') { const w = q => { const r = S.q[q.id]; if (!r) return 2 + Math.random(); return (r.ko - r.ok * .7) + (r.lo === 0 ? 3 : 0) + Math.random() * 2; }; qs = qs.map(q => [w(q), q]).sort((a, b) => b[0] - a[0]).slice(0, n * 2).map(x => x[1]); }
  return shuffle(qs).slice(0, n);
}
route(/^\/test\/go\/([\w-]+)$/, (k) => {
  let qs = PJ.Q, title = 'Test', mode = 'practice', n = S.set.n;
  const [kind, arg] = k.split('-');
  if (kind === 'page') { qs = PJ._qByPage[+arg] || []; title = `Página ${arg - 4}`; return Quiz.start(qs.slice(), { mode, title }); }
  if (kind === 'tema') { qs = qs.filter(q => q.t === +arg); title = `Tema ${arg}`; return Quiz.start(pick(qs, n, 'all'), { mode, title }); }
  if (arg) qs = qs.filter(q => q.t === +arg);
  if (kind === 'sim') { const per = Math.ceil(100 / TEMAS().length); let out = []; TEMAS().forEach(t => out.push(...shuffle(PJ.Q.filter(q => q.t === t.id)).slice(0, per))); return Quiz.start(shuffle(out).slice(0, 100), { mode: 'exam', title: 'Simulacro de examen' }); }
  qs = filterMode(qs, kind);
  title = { fail: 'Las que más fallo', new: 'No vistas', master: 'Repaso de dominadas', marked: 'Guardadas', hot: 'Cae seguro' }[kind] || 'Test';
  if (kind === 'fail') qs = qs.sort((a, b) => (S.q[b.id].ko - S.q[b.id].ok) - (S.q[a.id].ko - S.q[a.id].ok)).slice(0, n * 2);
  if (!qs.length) { view().innerHTML = `<div class="empty"><div style="font-size:48px">🎉</div><h3>No hay preguntas aquí todavía</h3><p>${kind === 'fail' ? '¡No tienes falladas pendientes!' : 'Haz algunos test primero.'}</p><a class="btn" href="#/test">Volver</a></div>`; return; }
  Quiz.start(shuffle(qs).slice(0, n), { mode, title });
});

/* ---------------- QUIZ ENGINE ---------------- */
const Quiz = {
  start(qs, opt) {
    if (!qs.length) return toast('No hay preguntas');
    this.qs = qs.map(q => { // barajar respuestas salvo opciones dependientes del orden
      const lock = q.o.some(o => /(todas|ninguna|ambas|anteriores|las dos|A y B|B y C|son correctas|son incorrectas)/i.test(o));
      const idx = S.set.shuffle && !lock ? shuffle([0, 1, 2, 3].slice(0, q.o.length)) : q.o.map((_, i) => i);
      return { q, idx, ans: null };
    });
    this.i = 0; this.opt = opt; this.t0 = Date.now(); this.secs = 0; this.paused = false;
    clearInterval(this.tick);
    this.tick = setInterval(() => { if (!this.paused) { this.secs++; const e = $('#tmr'); if (e) e.textContent = fmtT(this.secs); } }, 1000);
    location.hash !== '#/quiz' ? (history.replaceState(null, '', '#/quiz'), this.render()) : this.render();
    this.persist();
    setNav('test');
  },
  persist() { // guarda el test en curso para reanudarlo al volver a la app
    if (!this.qs) return;
    S.run = { i: this.i, secs: this.secs, opt: { mode: this.opt.mode, title: this.opt.title, virtual: this.opt.virtual }, qs: this.qs.map(x => ({ id: x.q.id, q: x.q.virtual ? x.q : undefined, idx: x.idx, ans: x.ans })) };
    save();
  },
  resume() {
    const r = S.run; if (!r) return false;
    const qs = r.qs.map(x => ({ q: x.q || qById(x.id), idx: x.idx, ans: x.ans }));
    if (!qs.length || qs.some(x => !x.q)) { delete S.run; save(); return false; }
    this.qs = qs; this.i = Math.min(r.i, qs.length - 1); this.opt = r.opt; this.secs = r.secs || 0; this.paused = false;
    return true;
  },
  cur() { return this.qs[this.i]; },
  render() {
    const it = this.cur(); if (!it) return this.finish();
    const { q, idx, ans } = it; const exam = this.opt.mode === 'exam';
    const opts = idx.map(i => q.o[i]); const correctPos = idx.indexOf(q.a);
    const answered = ans !== null;
    const L = LVL[q.l] || LVL[1];
    view().innerHTML = `
    <div class="qtop">
      <button class="iconbtn" onclick="Quiz.exit()" title="Salir">✕</button>
      <button class="iconbtn" onclick="Quiz.move(-1)" ${this.i ? '' : 'disabled style="opacity:.35"'}>‹</button>
      <div class="prog"><i style="width:${(this.i + 1) * 100 / this.qs.length}%"></i></div>
      <button class="iconbtn" onclick="Quiz.move(1)">›</button>
      <span class="cnt">${this.i + 1}/${this.qs.length}</span>
      <button class="iconbtn ${S.set.auto ? 'on' : ''}" onclick="Quiz.toggleAuto()" title="Narración automática">${S.set.auto ? '🔊' : '🔈'}</button>
      <button class="iconbtn" onclick="Quiz.pause()" title="Pausa">${this.paused ? '▶' : '⏸'}</button>
      <button class="iconbtn ${S.marks[q.id] ? 'on' : ''}" onclick="Quiz.mark()" title="Guardar">🔖</button>
    </div>
    <div class="qmeta"><span class="tm">TEMA ${q.t}</span><span class="timer" id="tmr">${fmtT(this.secs)}</span><span class="sp"></span>
      <span class="chip ${L[2]}">${L[0]} ${L[1]}</span>
      ${q.virtual ? '' : `<button class="iconbtn" onclick="go('/temario/${refPage(q)}?q=${encodeURIComponent(q.id)}')" title="Ver en el temario">?</button>`}
      <button class="iconbtn" onclick="Quiz.say()" title="Leer pregunta">🔊</button></div>
    <h2 class="qtext">${esc(q.q)}</h2>
    <div id="opts">${opts.map((o, i) => {
      let c = '';
      if (answered && !exam) { if (i === correctPos) c = 'ok'; else if (i === ans) c = 'ko'; }
      if (answered && exam && i === ans) c = 'pick';
      return `<button class="opt ${c}" data-i="${i}" ${answered && !exam ? 'disabled' : ''}><span class="l">${LETTERS[i]}.</span><span>${esc(o)}</span></button>`; }).join('')}</div>
    ${answered && !exam ? this.feedback(it, opts, correctPos) : ''}
    <div class="qnav">
      ${exam ? `<button class="btn ghost" onclick="Quiz.answer(-1)">Dejar en blanco</button>` : ''}
      ${answered || exam ? `<button class="btn" onclick="Quiz.move(1)">${this.i === this.qs.length - 1 ? 'Finalizar ✓' : 'Siguiente ›'}</button>` : ''}
    </div>`;
    $$('#opts .opt').forEach(b => b.onclick = () => this.answer(+b.dataset.i));
    if (S.set.auto && !answered) this.say();
  },
  feedback(it, opts, cp) {
    const { q, ans } = it; const ok = ans === cp;
    const cita = esc(q.c || '').replace(/\b([A-ZÁÉÍÓÚÑ]{3,}(?:\s+[A-ZÁÉÍÓÚÑ]{2,})*)\b/g, '<b>$1</b>');
    return `<div class="fb"><div class="hd ${ok ? 'ok' : 'ko'}">${ok ? '✅ ¡Correcto!' : ans === -1 ? '⚪ En blanco' : '❌ Incorrecto.'}<span class="sp"></span><button class="play" onclick="Quiz.sayFb()" title="Escuchar explicación">▶</button></div>
      <div class="rc"><span class="lab">Respuesta correcta: ${LETTERS[cp]} · </span><mark>${esc(opts[cp])}</mark></div>
      ${q.art ? `<div class="art">${esc(q.art)}</div>` : ''}
      ${q.c ? `<div class="cita">«${cita}»</div>` : ''}
      <div class="exp">${esc(q.e || `La respuesta correcta es «${q.o[q.a]}»${q.art ? ` (${q.art})` : ''}: lo recoge literalmente el temario en el párrafo resaltado.`)}</div>
      ${q.virtual ? '' : `<div class="acts"><a class="btn sm violet" href="#/temario/${refPage(q)}?q=${encodeURIComponent(q.id)}">📖 Ver en el temario · pág. ${refPage(q) - 4}</a></div>`}</div>`;
  },
  answer(i) {
    const it = this.cur(); const exam = this.opt.mode === 'exam';
    if (it.ans !== null && !exam) return;
    it.ans = i; const ok = i === it.idx.indexOf(it.q.a);
    if (!exam && !it.q.virtual) record(it.q, ok);
    this.persist();
    if (exam) { this.render(); if (i === -1) this.move(1); return; }
    if (navigator.vibrate) navigator.vibrate(ok ? 15 : [40, 40, 40]);
    Voice.stop(); this.render();
    if (S.set.auto) this.sayFb();
    setTimeout(() => { const f = $('.fb'); f && f.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
  },
  move(d) {
    Voice.stop();
    const ni = this.i + d;
    if (ni < 0) return;
    if (ni >= this.qs.length) return this.finish();
    this.i = ni; this.persist(); this.render(); window.scrollTo(0, 0);
  },
  say() { const it = this.cur(); Voice.speak(speakQ(it.q, it.idx.map(i => it.q.o[i]))); },
  sayFb() { const it = this.cur(); const ok = it.ans === it.idx.indexOf(it.q.a); const cp = it.idx.indexOf(it.q.a);
    Voice.speak([ok ? 'Correcto.' : 'Incorrecto.', `Respuesta correcta, ${LETTERS[cp]}: ${it.q.o[it.q.a]}.`, it.q.art ? it.q.art.replace('·', ',') : '', it.q.c || '', it.q.e || ''].filter(Boolean)); },
  toggleAuto() { S.set.auto = !S.set.auto; save(); toast(S.set.auto ? 'Narración automática activada' : 'Narración desactivada'); if (!S.set.auto) Voice.stop(); this.render(); },
  pause() { this.paused = !this.paused; Voice.stop(); this.render(); if (this.paused) toast('Pausado'); },
  mark() { const id = this.cur().q.id; S.marks[id] ? delete S.marks[id] : S.marks[id] = Date.now(); save(); this.render(); },
  exit() { if (this.qs.some(x => x.ans !== null) && !confirm('¿Salir del test? Se guardarán las respuestas dadas.')) return; this.finish(true); },
  finish(early) {
    clearInterval(this.tick); Voice.stop();
    delete S.run; save();
    const exam = this.opt.mode === 'exam';
    const done = this.qs.filter(x => x.ans !== null);
    let ok = 0, ko = 0, bl = 0;
    for (const x of this.qs) { if (x.ans === null || x.ans === -1) { bl++; continue; } const g = x.ans === x.idx.indexOf(x.q.a); g ? ok++ : ko++; if (exam && !x.q.virtual) record(x.q, g); }
    if (!done.length && early) return go('/test');
    const total = this.qs.length; const neto = S.set.penal ? ok - ko / 3 : ok; const nota = Math.max(0, neto * 10 / total);
    if (!this.opt.virtual) S.ses.push({ ts: Date.now(), title: this.opt.title, mode: this.opt.mode, n: total, ok, ko, bl, secs: this.secs }); S.ses = S.ses.slice(-300); save();
    history.replaceState(null, '', '#/resultado');
    setNav('test');
    view().innerHTML = `
    <div class="card" style="text-align:center"><div class="tiny disp muted" style="letter-spacing:.3em">${esc(this.opt.title).toUpperCase()}</div>
      <div class="result-big" style="margin:10px 0">${nota.toFixed(2)}</div><div class="muted">Nota sobre 10 ${S.set.penal ? '(cada 3 fallos restan 1 acierto)' : ''}</div>
      <div class="grid g4" style="margin-top:16px"><div class="kpi g"><b>${ok}</b><small>Aciertos</small></div><div class="kpi r"><b>${ko}</b><small>Fallos</small></div><div class="kpi"><b>${bl}</b><small>En blanco</small></div><div class="kpi c"><b>${fmtT(this.secs)}</b><small>Tiempo</small></div></div>
      <p style="margin:16px 0 0;font-weight:700">${nota >= 7 ? '🏆 ¡Nivel de aprobado holgado!' : nota >= 5 ? '👍 Aprobado. Sigue apretando con las falladas.' : '💪 Toca repasar: entra en "Las que más fallo".'}</p>
      <div class="row" style="justify-content:center;margin-top:14px"><a class="btn" href="#/test/go/fail">🎯 Repasar falladas</a><a class="btn ghost" href="#/">Inicio</a></div></div>
    <div class="sec">Revisión</div>
    ${this.qs.map((x, n) => { const cp = x.idx.indexOf(x.q.a); const st = x.ans === null || x.ans === -1 ? 'bl' : x.ans === cp ? 'ok' : 'ko';
      return `<div class="rev ${st}"><b>${n + 1}. ${esc(x.q.q)}</b><div style="color:var(--ok);margin-top:4px">✔ ${esc(x.q.o[x.q.a])}</div>${st === 'ko' ? `<div style="color:var(--ko)">✘ Tu respuesta: ${esc(x.q.o[x.idx[x.ans]])}</div>` : ''}${x.q.art ? `<div style="color:var(--lila);font-weight:700">${esc(x.q.art)}</div>` : ''}${x.q.e ? `<div class="muted small">${esc(x.q.e)}</div>` : ''}${x.q.virtual ? '' : `<a class="small" href="#/temario/${refPage(x.q)}?q=${encodeURIComponent(x.q.id)}">📖 Ver en el temario</a>`}</div>`; }).join('')}`;
  }
};
window.Quiz = Quiz;
route(/^\/quiz$/, () => { if (!Quiz.qs && S.run) Quiz.resume(); if (Quiz.qs) { setNav('test'); Quiz.render(); Quiz.tick = setInterval(() => { if (!Quiz.paused) { Quiz.secs++; const e = $('#tmr'); if (e) e.textContent = fmtT(Quiz.secs); } }, 1000); } else go('/test'); });
route(/^\/resultado$/, () => go('/test'));

/* ---------------- STATS ---------------- */
route(/^\/stats$/, () => {
  setNav('stats');
  const g = temaStats(0);
  const days = range(0, 13).reverse().map(i => { const k = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10); return [k, S.days[k] || { n: 0, ok: 0 }]; });
  const mx = Math.max(10, ...days.map(d => d[1].n));
  const donut = (pct, col) => { const r = 42, c = 2 * Math.PI * r; return `<svg class="donut" viewBox="0 0 110 110" width="120"><circle cx="55" cy="55" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="12"/><circle cx="55" cy="55" r="${r}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c * pct / 100} ${c}" transform="rotate(-90 55 55)"/><text x="55" y="61" text-anchor="middle" fill="#e8eefb" font-size="20" font-weight="800">${pct}%</text></svg>`; };
  const worst = PJ.Q.filter(q => S.q[q.id] && S.q[q.id].ko).sort((a, b) => (S.q[b.id].ko - S.q[b.id].ok) - (S.q[a.id].ko - S.q[a.id].ok)).slice(0, 10);
  view().innerHTML = `<h2 class="disp">Estadísticas</h2>
  <div class="card"><div class="row" style="justify-content:space-around">
    <div style="text-align:center">${donut(g.pct, '#ef2b4a')}<div class="small muted">Acierto</div></div>
    <div style="text-align:center">${donut(g.cov, '#7fa0ff')}<div class="small muted">Banco visto</div></div>
    <div style="text-align:center">${donut(g.total ? Math.round(g.master * 100 / g.total) : 0, '#34d399')}<div class="small muted">Dominado</div></div></div>
    <div class="grid g4" style="margin-top:12px"><div class="kpi g"><b>${g.ok}</b><small>Aciertos</small></div><div class="kpi r"><b>${g.ko}</b><small>Fallos</small></div><div class="kpi"><b>${S.ses.length}</b><small>Test hechos</small></div><div class="kpi r"><b>${g.fail}</b><small>Falladas pendientes</small></div></div></div>
  <div class="sec">Actividad 14 días</div>
  <div class="card"><svg viewBox="0 0 280 90" width="100%">${days.map(([k, d], i) => { const h = d.n * 70 / mx, h2 = d.ok * 70 / mx; return `<rect x="${i * 20 + 3}" y="${78 - h}" width="14" height="${h}" rx="3" fill="rgba(248,113,113,.55)"/><rect x="${i * 20 + 3}" y="${78 - h2}" width="14" height="${h2}" rx="3" fill="#34d399"/><text x="${i * 20 + 10}" y="89" font-size="6" fill="#6f7d98" text-anchor="middle">${k.slice(8)}</text>`; }).join('')}</svg><div class="tiny muted">Verde = aciertos · rojo = fallos</div></div>
  <div class="sec">Por tema</div>
  ${TEMAS().map(t => { const s = temaStats(t.id); const col = !s.ok && !s.ko ? 'var(--tx3)' : s.pct >= 75 ? 'var(--ok)' : s.pct >= 55 ? 'var(--gold)' : 'var(--ko)';
    return `<a class="tema" href="#/tema/${t.id}"><div class="n" style="color:${col}">${s.ok + s.ko ? s.pct : '–'}</div><div class="b"><b>${esc(t.nombre)}</b><div class="small muted">${s.seen}/${s.total} vistas · ${s.ok}✔ ${s.ko}✘ · ${s.fail} pendientes</div><div class="bar ok"><i style="width:${s.pct}%"></i></div></div></a>`; }).join('')}
  <div class="sec">Tus 10 preguntas más falladas</div>
  ${worst.length ? worst.map(q => `<div class="rev ko"><b>${esc(q.q)}</b><div style="color:var(--ok)">✔ ${esc(q.o[q.a])}</div><div class="small muted">${S.q[q.id].ko} fallos · ${S.q[q.id].ok} aciertos · T${q.t}</div><a class="small" href="#/temario/${refPage(q)}?q=${encodeURIComponent(q.id)}">📖 Ver en el temario</a></div>`).join('') : '<div class="empty">Aún sin fallos registrados</div>'}
  <div class="sec">Historial</div>
  ${S.ses.slice(-15).reverse().map(s => `<div class="rev ${s.ok >= s.ko * 2 ? 'ok' : 'ko'}"><b>${esc(s.title)}</b> · ${new Date(s.ts).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' })}<div class="small muted">${s.ok}✔ ${s.ko}✘ ${s.bl}○ de ${s.n} · ${fmtT(s.secs)}</div></div>`).join('') || '<div class="empty">Sin test todavía</div>'}`;
});

/* ---------------- AJUSTES ---------------- */
route(/^\/ajustes$/, () => {
  setNav('');
  const vs = ('speechSynthesis' in window) ? speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)) : [];
  view().innerHTML = `<h2 class="disp">Ajustes</h2>
  <div class="card">
    <label class="sw">Narración automática en los test<input type="checkbox" id="a1" ${S.set.auto ? 'checked' : ''}></label>
    <label class="sw">Barajar el orden de respuestas<input type="checkbox" id="a2" ${S.set.shuffle ? 'checked' : ''}></label>
    <label class="sw">Penalizar fallos (−1/3) en la nota<input type="checkbox" id="a3" ${S.set.penal ? 'checked' : ''}></label>
    <label class="sw">Subrayado de colores en el temario<input type="checkbox" id="a4" ${S.set.hl ? 'checked' : ''}></label>
  </div>
  <div class="card"><b>Voz</b><select id="vo" style="margin:10px 0">${vs.map(v => `<option ${v.name === S.set.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('') || '<option>Voz por defecto</option>'}</select>
    <div class="small muted">Velocidad: <b id="rv">${S.set.rate}</b>x</div><input type="range" min="0.7" max="1.8" step="0.05" value="${S.set.rate}" id="rt">
    <button class="btn sm ghost" style="margin-top:10px" onclick="Voice.speak('Hola. Así sonará la narración de tus test y del temario.')">🔊 Probar voz</button></div>
  <div class="card"><b>Copia de seguridad</b><p class="small muted">Tu progreso se guarda en este dispositivo. Expórtalo para pasarlo a otro.</p>
    <div class="row"><button class="btn sm" id="ex">⬇️ Exportar progreso</button><label class="btn sm ghost">⬆️ Importar<input type="file" id="im" accept="application/json" hidden></label><button class="btn sm red" id="rs">🗑️ Borrar progreso</button></div></div>
  <div class="card"><b>PDF original</b><p class="small muted">Carga el PDF del temario para ver cada página original desde el lector.</p><input type="file" accept="application/pdf" id="pdfs"></div>`;
  const b = (id, k) => $(id).onchange = e => { S.set[k] = e.target.checked; save(); };
  b('#a1', 'auto'); b('#a2', 'shuffle'); b('#a3', 'penal'); b('#a4', 'hl');
  $('#vo').onchange = e => { S.set.voice = e.target.value; save(); };
  $('#rt').oninput = e => { S.set.rate = +e.target.value; $('#rv').textContent = S.set.rate; save(); };
  $('#ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = `pjprep-progreso-${today()}.json`; a.click(); };
  $('#im').onchange = async e => { try { const d = JSON.parse(await e.target.files[0].text()); S = Object.assign(structuredClone(DEF), d); save(); toast('Progreso importado'); render(); } catch { toast('Archivo no válido'); } };
  $('#rs').onclick = () => { if (confirm('¿Borrar TODO tu progreso? No se puede deshacer.')) { const set = S.set; S = structuredClone(DEF); S.set = set; save(); toast('Progreso borrado'); } };
  $('#pdfs').onchange = async e => { const f = e.target.files[0]; if (!f) return; await IDB.set('pdf', await f.arrayBuffer()); pdfDoc = null; toast('PDF guardado en este dispositivo'); };
});

/* ---------------- BOOT ---------------- */
function boot() {
  (PJ.QD || []).forEach(([t, byPage]) => PJ.addQ(t, byPage));
  PJ._qmap = {}; PJ._qByPage = {};
  for (const q of PJ.Q) { PJ._qmap[q.id] = q; (PJ._qByPage[q.p] = PJ._qByPage[q.p] || []).push(q); }
  if (S.run && (!location.hash || location.hash === '#' || location.hash === '#/')) history.replaceState(null, '', '#/quiz');
  render();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
}
PJ.boot = boot;
