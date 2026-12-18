/* HarvestLink styles. Mobile first: the base rules suit a phone,
   the @media blocks at the bottom add room for tablets and desktops. */

:root{--green:#2e7d32;--bg:#f6f8f5;--text:#1d2a1f;--muted:#5d6b5f;--border:#d5dcd3;--danger:#b3261e;--radius:12px}
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:var(--bg);color:var(--text);line-height:1.5;padding-bottom:76px} /* space for the phone tab bar */
h1{font-size:1.6rem;margin:16px 0}
a{color:var(--green)}
main{max-width:480px;margin:16px auto;padding:0 16px}
main.wide{max-width:1100px}

/* ---- Navigation: top bar everywhere, tab bar on phones ---- */
.topnav{display:flex;align-items:center;gap:16px;padding:12px 16px;background:var(--green);position:sticky;top:0;z-index:10}
.topnav a{color:#fff;text-decoration:none}
.topnav .brand{font-weight:700;font-size:1.1rem;margin-right:auto}
.topnav .links{display:flex;gap:16px;flex-wrap:wrap}
.topnav a.active{text-decoration:underline;text-underline-offset:4px}
.tabbar{display:none}

/* ---- Forms and buttons ---- */
form{background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:18px}
label{display:block;margin:12px 0 4px;font-weight:600}
input,select,textarea{width:100%;min-height:44px;padding:10px;border:1px solid var(--border);border-radius:8px;font:inherit;background:#fff}
button{margin-top:16px;min-height:44px;padding:10px 16px;border:0;border-radius:8px;background:var(--green);color:#fff;font:inherit;cursor:pointer}
button:disabled{opacity:.6;cursor:wait}
button.secondary{background:#fff;color:var(--green);border:1px solid var(--green)}
button.danger{background:var(--danger)}
a.btn{display:inline-block;margin-top:16px;padding:11px 16px;border-radius:8px;background:var(--green);color:#fff;text-decoration:none}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.msg{display:none;margin-top:12px;padding:10px;border-radius:8px}
.msg.error{display:block;background:#fdecea;color:var(--danger)}
.msg.ok{display:block;background:#e8f5e9;color:var(--green)}
.banner{background:#fff3e0;color:#b36200;padding:10px 14px;border-radius:8px;margin:12px 0}

/* ---- Search, crop chips, filters ---- */
.searchbar{position:relative}
.searchbar::before{content:"🔍";position:absolute;left:14px;top:50%;transform:translateY(-50%)}
.searchbar input{padding-left:42px;border-radius:999px}
.chips{display:flex;gap:8px;overflow-x:auto;padding:10px 0;scrollbar-width:none}
button.chip{flex:0 0 auto;margin:0;min-height:36px;padding:4px 14px;border-radius:999px;background:#fff;color:var(--text);border:1px solid var(--border)}
button.chip.on{background:var(--green);color:#fff;border-color:var(--green)}
.filter-panel{background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:10px 14px;margin:4px 0 8px}
.filter-panel summary{cursor:pointer;font-weight:600;min-height:32px}
.filter-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-top:8px}
.filter-grid label{margin:0 0 4px;font-size:.85rem}
.filter-grid button{margin:0}
.filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;align-items:end;background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:14px}
.filters label{margin:0 0 4px;font-size:.85rem}
.filters button{margin:0}

/* ---- Cards and badges ---- */
.panel{background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:18px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;margin:16px 0}
.card{display:block;background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:14px;color:inherit;text-decoration:none}
a.card:hover{border-color:var(--green)}
.card h3{margin:0 0 4px}
.card h3 a{color:inherit;text-decoration:none}
.card.soldout{opacity:.55}
.thumb{height:84px;margin-bottom:10px;border-radius:8px;background:#eef5ec;display:flex;align-items:center;justify-content:center;font-size:2.4rem}
.muted{color:var(--muted);font-size:.9rem}
.price{font-size:1.2rem;font-weight:700;color:var(--green)}
.badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:.78rem;margin:6px 6px 0 0}
.badge.fresh{background:#e8f5e9;color:#2e7d32}
.badge.soon{background:#fff3e0;color:#b36200}
.badge.out{background:#eee;color:#555}
.badge.low{background:#fdecea;color:var(--danger)}
.pager{display:flex;gap:12px;align-items:center;justify-content:center}
.actions{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.actions form{flex:1 1 100%;margin-top:16px}
.prose{white-space:pre-line}
details.card summary{cursor:pointer}
details.card summary .badge{margin-left:8px}

/* ---- Phones: swap the top links for a bottom tab bar ---- */
@media (max-width:719px){
  .topnav .links{display:none}
  .tabbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:10;background:#fff;border-top:1px solid var(--border);padding-bottom:env(safe-area-inset-bottom)}
  .tabbar a{flex:1;display:flex;flex-direction:column;align-items:center;padding:8px 2px;font-size:.7rem;color:var(--muted);text-decoration:none}
  .tabbar a .ico{font-size:1.3rem;line-height:1.2}
  .tabbar a.active{color:var(--green);font-weight:700}
}

/* ---- Tablets and up ---- */
@media (min-width:720px){
  body{padding-bottom:0}
  h1{font-size:2rem}
  main{margin:24px auto}
}