// Clickable mockup: draws each screen template with React. All data is sample data.
{
const memory = {};
const store = {
  getItem(k) { try { const v = window.localStorage.getItem(k); return v === null ? memory[k] ?? null : v; } catch (e) { return memory[k] ?? null; } },
  setItem(k, v) { memory[k] = String(v); try { window.localStorage.setItem(k, v); } catch (e) {} },
  removeItem(k) { delete memory[k]; try { window.localStorage.removeItem(k); } catch (e) {} },
};
const screens = {}, waiting = {}, h = React.createElement;
const NAMES = { class: 'className', onclick: 'onClick', onchange: 'onChange', onkeydown: 'onKeyDown', ondragstart: 'onDragStart', ondragend: 'onDragEnd', ondragover: 'onDragOver', ondrop: 'onDrop', maxlength: 'maxLength', readonly: 'readOnly', inputmode: 'inputMode' };
const TABLE = /<(\/?)(table|thead|tbody|tr|th|td)(?=[\s>])/g;

const look = (scope, path) => path.split('.').reduce((v, k) => (v == null ? v : v[k]), scope);
const fill = (text, scope) => {
  const whole = text.match(/^\{\{ ([\w.]+) \}\}$/);
  return whole ? look(scope, whole[1]) : text.replace(/\{\{ ([\w.]+) \}\}/g, (_, p) => look(scope, p) ?? '');
};
const toStyle = (css) => Object.fromEntries(css.split(';').map((d) => {
  const i = d.indexOf(':');
  const k = d.slice(0, i).trim();
  return i < 0 ? null : [k.startsWith('--') ? k : k.replace(/-(\w)/g, (_, c) => c.toUpperCase()), d.slice(i + 1).trim()];
}).filter(Boolean));

function draw(node, scope, key) {
  if (node.nodeType === 3) return /^\s*\n\s*$/.test(node.data) ? null : String(fill(node.data, scope) ?? '');
  if (node.nodeType !== 1) return null;
  const tag = node.localName, kids = (s) => [...node.childNodes].map((n, i) => draw(n, s, i));
  const attr = (n) => fill(node.getAttribute(n) || '', scope);
  if (tag === 'sc-if') return attr('value') ? h(React.Fragment, { key }, ...kids(scope)) : null;
  if (tag === 'sc-for') return h(React.Fragment, { key }, (attr('list') || []).map((item, i) => h(React.Fragment, { key: i }, ...kids(Object.assign(Object.create(scope), { [node.getAttribute('as')]: item })))));
  if (tag === 'dc-import') return h(screens[node.getAttribute('name')], { key, active: attr('active'), point: attr('point') });
  const props = { key }, field = /^(input|textarea|select)$/.test(tag);
  for (const { name, value } of node.attributes) {
    const live = value.includes('{{'), v = fill(value, scope);
    if (name === 'style') props.style = toStyle(String(v));
    else if (field && name === 'value') props[live ? 'value' : 'defaultValue'] = v;
    else if (name === 'checked') props[live ? 'checked' : 'defaultChecked'] = live ? !!v : true;
    else if (/^(disabled|required|readonly)$/.test(name)) props[NAMES[name] || name] = live ? !!v : true;
    else props[NAMES[name] || name] = v;
  }
  if (tag === 'a') {
    const click = props.onClick, to = (props.href || '').replace(/\.dc\.html$/, ''), known = to !== props.href;
    props.href = known ? '#view-' + to : '#';
    props.onClick = (e) => { e.preventDefault(); if (click) click(e); if (known) go(to); };
  }
  const real = tag.startsWith('x-') ? tag.slice(2) : tag;
  return real === 'input' || real === 'br' ? h(real, props) : h(real, props, ...kids(scope));
}

class DCLogic extends React.Component {
  render() { return h(React.Fragment, null, ...[...this.constructor.tree.childNodes].map((n, i) => draw(n, this.scope = this.renderVals(), i))); }
}

window.screen_ = (name, template, make) => {
  const t = document.createElement('template');
  t.innerHTML = template.trim().replace(TABLE, '<$1x-$2');
  const C = make(DCLogic, store);
  C.tree = t.content;
  screens[name] = C;
};
const load = (name) => waiting[name] ||= new Promise((done, fail) => {
  const s = document.createElement('script');
  s.src = 'screens/' + name + '.js'; s.onload = done; s.onerror = fail;
  document.head.append(s);
});

const root = ReactDOM.createRoot(document.getElementById('root'));
let turn = 0, shown = '';
async function go(name) {
  const mine = ++turn;
  try { await Promise.all([load('Nav'), load(name)]); } catch (e) { return name === 'Accounts' ? null : go('Accounts'); }
  if (mine !== turn) return;
  shown = name;
  if (location.hash !== '#view-' + name) location.hash = 'view-' + name;
  window.scrollTo(0, 0);
  root.render(h(screens[name], { key: mine }));
  const area = name === 'Activate' ? 'Activate' : 'Accounts';
  document.querySelectorAll('#bar button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.to === area));
}
const asked = () => { const m = location.hash.match(/^#view-([A-Za-z]+)$/); return m ? m[1] : store.getItem('wams-tour') ? 'Accounts' : 'GiftStart'; };
window.addEventListener('hashchange', () => { if (asked() !== shown) go(asked()); });
document.querySelectorAll('#bar button').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.to === 'GiftStart') ['wams-tour', 'wams-go', 'wams-loaded', 'wams-boot', 'wams-hidegroups', 'wams-gifts'].forEach((k) => store.removeItem(k));
  go(b.dataset.to);
}));
store.getItem('wams-tour') ? store.setItem('wams-boot', '1') : store.removeItem('wams-boot');
document.documentElement.dataset.theme = store.getItem('wams-theme') || 'light';
go(asked());
}
