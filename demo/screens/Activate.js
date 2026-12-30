screen_("Activate", `
<main style="min-height: 100vh; box-sizing: border-box; padding: 32px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 64px; background: var(--nav, #FFFFFF); color: var(--navink, #14261D); font-family: 'Figtree', system-ui, sans-serif; font-size: 17px; line-height: 1.45">
<div style="flex: 0 1 400px; display: flex; flex-direction: column; gap: 20px"><svg width="96" height="96" viewBox="0 0 34 34" fill="none" aria-hidden="true"><circle cx="17" cy="17" r="15.5" style="stroke: var(--c1, #E0A100)" stroke-width="3"/><path d="M8 13h18M8 21h18" stroke="currentColor" stroke-width="3"/><path d="M13 17h13" style="stroke: var(--c1, #E0A100)" stroke-width="3"/></svg><h1 style="margin: 0; font-size: 48px; line-height: 1.05; font-weight: 700">Enter your licence key to start</h1><p style="margin: 0; color: var(--navsub, #4B6155)">The key came with your purchase. You need internet to activate.</p></div>
<section style="background: var(--pane, #FFFFFF); border-radius: 12px; padding: 24px; box-sizing: border-box; flex: 0 1 440px; color: var(--ink, #14261D); padding: 32px; display: flex; flex-direction: column; gap: 18px">
<label style="display: flex; flex-direction: column; gap: 6px; font-weight: 600">Licence key<input value="{{ key }}" onChange="{{ setKey }}" placeholder="XXXX-XXXX-XXXX-XXXX" maxlength="19" style="width: 100%; box-sizing: border-box; min-height: 44px; padding: 10px 12px; border: 1px solid var(--bor, #87998E); border-radius: 8px; font: inherit; color: var(--ink, #14261D); background: var(--pane, #FFFFFF); font-size: 20px; min-height: 52px"></label>
<p role="status" style="margin: 0; min-height: 48px">{{ note }}</p>
<button type="button" onClick="{{ check }}" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; box-sizing: border-box; min-height: 44px; padding: 0 16px; border-radius: 8px; font: inherit; font-weight: 600; text-decoration: none; cursor: pointer; white-space: nowrap; border: 0; background: var(--pri, #0B7A4B); color: var(--onpri, #FFFFFF); min-height: 52px">Activate this computer</button>
<sc-if value="{{ ok }}"><a href="GiftStart.dc.html" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; box-sizing: border-box; min-height: 44px; padding: 0 16px; border-radius: 8px; font: inherit; font-weight: 600; text-decoration: none; cursor: pointer; white-space: nowrap; border: 1px solid var(--bor, #87998E); background: var(--pane, #FFFFFF); color: var(--ink, #14261D)">Get started</a></sc-if></section>
</main>
`, (DCLogic, localStorage) => {
class Component extends DCLogic {
constructor(p) { super(p); this.state = { key: '', tried: false }; }
renderVals() {
const s = this.state, full = s.key.replace(/-/g, '').length === 16, mac = s.key.startsWith('MC'), ok = s.tried && full && !mac;
return { key: s.key, ok, note: !s.tried ? 'Each licence key works with only 1 device. The device cannot be changed later.' : ok ? 'Activated on this computer until 30 Dec 2027.' : mac ? 'This is a Mac key. This computer needs a Windows/Linux key.' : 'This key is incomplete. It should have 16 letters and numbers.',
setKey: (e) => this.setState({ tried: false, key: (e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16).match(/.{1,4}/g) || []).join('-') }), check: () => this.setState({ tried: true }) };
}
}
return Component;
});
