screen_("Nav", `
<nav aria-label="Main" style="box-sizing: border-box; padding: 12px 10px; display: flex; flex-direction: column; gap: 2px; background: var(--nav, #FFFFFF); color: var(--navink, #14261D); font-family: 'Figtree', system-ui, sans-serif; font-size: 16px">
<strong style="padding: 0 8px 6px; font-size: 19px; white-space: nowrap">WA Marketing Suite</strong>
<sc-for list="{{ groups }}" as="g"><div style="display: flex; flex-direction: column; gap: 1px; padding-top: {{ g.gap }}"><span style="display: {{ g.show }}; padding: 0 8px 1px; font-size: 14px; line-height: 18px; color: var(--navsub, #4B6155)">{{ g.name }}</span><sc-for list="{{ g.items }}" as="item"><a id="{{ item.id }}" href="{{ item.href }}" onClick="{{ item.go }}" class="{{ item.cls }}" aria-current="{{ item.current }}" style="box-sizing: border-box; display: flex; align-items: center; gap: 10px; min-height: 34px; padding: 0 8px; border-radius: 8px; text-decoration: none; font-weight: 600; color: var(--navink, #14261D); background: {{ item.bg }}; position: {{ item.pos }}; z-index: {{ item.z }}; outline: {{ item.ring }}; box-shadow: {{ item.dim }}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none; stroke: {{ item.tint }}"><path d="{{ item.icon }}"></path></svg><span style="white-space: nowrap">{{ item.label }}</span></a></sc-for></div></sc-for>
</nav>
`, (DCLogic, localStorage) => {
class Component extends DCLogic {
renderVals() {
const a = this.props.active ?? 'Accounts';
const point = this.props.point || '', full = point.endsWith('!'), aim = point.replace('!', '');
const groups = [['', [
['Accounts', 'Accounts', 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2']]],
['Send', [
['Broadcast', 'Main', 'M3 10v4h4l9 5V5l-9 5H3zM20 9a4 4 0 0 1 0 6'],
['Campaigns', 'Campaigns', 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
['Templates', 'Templates', 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3']]],
['Chat', [
['Inbox', 'Inbox', 'M4 4h16v12H9l-5 4V4z'],
['Auto-reply', 'AutoReply', 'M9 17l-6-5 6-5v10zM3 12h11a6 6 0 0 1 6 6v1'],
['Saved replies', 'QuickReplies', 'M13 2L4 14h7l-1 8 9-12h-7l1-8z']]],
['Customers', [
['Leads', 'Leads', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6 8-6s8 2 8 6'],
['Contact lists', 'ContactLists', 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01']]],
['Find numbers', [
['WhatsApp extractor', 'Extractor', 'M12 3v12M7 10l5 5 5-5M4 21h16'],
['Google Maps Extractor', 'Maps', 'M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z']]],
['More', [
['Tools', 'Tools', 'M15 6a4 4 0 0 0 5 5l-9 9a2.8 2.8 0 0 1-4-4l9-9z'],
['Settings', 'Settings', 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4']]]];
return {
groups: groups.map(([name, rows]) => ({ name, show: name ? 'block' : 'none', gap: name ? '5px' : '0', items: rows.map(([label, file, icon]) => { const on = label === a, b = label === 'Broadcast', p = file === aim; return { label, icon, id: 'nav-' + file, href: file + '.dc.html', go: () => { try { localStorage.setItem('wams-go', p && full ? file + '*' : file); } catch (e) {} }, current: on ? 'page' : 'false', tint: b ? 'var(--pri, #0B7A4B)' : 'currentColor', bg: on ? 'var(--navact, #C9EFD8)' : p && full ? 'var(--nav, #FFFFFF)' : 'transparent', cls: p && !full ? 'next' : 'item', pos: p ? 'relative' : 'static', z: p ? 5 : 'auto', ring: p ? '3px solid #FFD25E' : 'none', dim: p && full ? '0 0 0 4000px var(--scrim, rgba(10, 24, 16, 0.55))' : 'none' }; }) })) };
}
}
return Component;
});
