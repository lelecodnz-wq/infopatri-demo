import { j as n, i as j } from "./dropdowns-CKl3G6yo.js";
import { I as d, H as N, n as g, cH as I, r as C, a1 as $, m as A, bu as K, cI as V, N as q, P as G } from "./Popover-CSdW-uBp.js";
import { create as z } from "./View-dj60WpnM.js";
const i = d(document, ".shared-card"), P = d(document, "#shareStatus"), b = N(), E = () => b.notify("Imagem copiada");
document.addEventListener("infopatri-image-copied", E);
const s = z(i), y = new URLSearchParams(location.search).get("id");
let w, l = !1, f = !1, m = !1, r = !1;
const u = new Set;
function t(e) { P.textContent = e; }
function R({ value: e, close: a }) { return n.jsxs(n.Fragment, { children: [n.jsx("h2", { children: "Copiar dados do gráfico" }), n.jsxs("label", { className: "file-dialog-field", children: ["Dados do gráfico", n.jsx("textarea", { className: "shared-data-input", readOnly: !0, "aria-label": "Dados do gráfico", value: e })] }), n.jsx("div", { className: "file-dialog-actions", children: n.jsx("button", { type: "button", className: "file-primary", onClick: a, children: "Fechar" }) })] }); }
function B(e) { const a = document.createElement("dialog"); a.className = "file-dialog", document.body.append(a), u.add(a); const o = A(a, R); a.onclose = () => { o.destroy(), u.delete(a), a.remove(); }, o.render({ value: e, close: () => a.close() }), a.showModal(); const c = d(a, "textarea"); c.focus(), c.select(); }
async function p(e) { if (m || i.hidden || r)
    return; m = !0; const a = [...i.querySelectorAll("[data-copy-chart],[data-save-image]")]; a.forEach(o => { o.disabled = !0; }); try {
    await e();
}
catch (o) {
    t(g(o) || "Não foi possível gerar a imagem.");
}
finally {
    m = !1, a.forEach(o => { o.disabled = !1; });
} }
const L = () => p(async () => { await K(() => s.getSVG()), t("Imagem copiada. Você pode colá-la em outro programa."); }), F = () => p(async () => { const e = s.copy(); try {
    await navigator.clipboard.writeText(e), t("Dados do gráfico copiados.");
}
catch {
    B(e);
} });
d(i, "[data-copy-chart]").onclick = L;
d(i, "[data-save-image]").onclick = () => p(async () => { await document.fonts?.ready; const e = await V(s.getSVG()); q(e, G(s.title(), "png")), t("Imagem PNG salva."); });
function k(e) { !(e.ctrlKey || e.metaKey) || e.altKey || e.key.toLowerCase() !== "c" || !(e.target instanceof Element) || e.target.closest("input, textarea, select, [contenteditable], dialog") || !e.shiftKey && window.getSelection()?.toString() || (e.preventDefault(), e.shiftKey ? F() : L()); }
const x = new AbortController;
async function v() { if (!(l || document.hidden || r)) {
    if (!/^[a-f0-9]{32}$/.test(y || "")) {
        t("Link de compartilhamento inválido.");
        return;
    }
    l = !0;
    try {
        const e = await fetch(`api/shared/${y}`, { cache: "no-store", signal: x.signal }), a = C(await e.json());
        if (!e.ok)
            throw Error(typeof a.error == "string" ? a.error : "Gráfico indisponível.");
        if (r)
            return;
        const o = `Atualizado em ${new Date(String(a.updatedAt)).toLocaleString("pt-BR")}.`;
        if (w !== a.revision) {
            const c = $(a.document);
            i.hidden = !1, s.restore(c), w = a.revision, t(o);
        }
        f && t(o), f = !1;
    }
    catch (e) {
        r || (f = !0, t(`Não foi possível carregar ou atualizar o gráfico: ${g(e)}. Verifique se o servidor local está aberto.`));
    }
    finally {
        l = !1;
    }
} }
const h = location.hash;
async function H() { try {
    const e = await I(h);
    if (r)
        return;
    i.hidden = !1, s.restore(e), t("Cópia do gráfico incluída no link. Alterações no original não atualizam esta cópia. Quem tiver o link poderá ver os dados.");
}
catch (e) {
    r || (i.hidden = !0, t(g(e)));
} }
function D() { location.hash !== h && location.reload(); }
window.addEventListener("hashchange", D);
h ? H() : t("Link de compartilhamento inválido.");
const M = void 0;
document.addEventListener("keydown", k);
function S(e) { e.persisted || (r = !0, x.abort(), clearInterval(M), window.removeEventListener("hashchange", D), document.removeEventListener("keydown", k), document.removeEventListener("visibilitychange", v), window.removeEventListener("focus", v), window.removeEventListener("pagehide", S), document.removeEventListener("infopatri-image-copied", E), b.destroy(), u.forEach(a => a.close()), s.destroy()); }
window.addEventListener("pagehide", S);
const O = j();
window.addEventListener("pagehide", e => { e.persisted || O(); });
