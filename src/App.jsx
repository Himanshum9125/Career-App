import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════════
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Clash+Display:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #070810;
    --bg2: #0d0f1a;
    --surface: #111520;
    --card: #161b2e;
    --card2: #1c2235;
    --border: #252d45;
    --border2: #2e3850;
    --accent: #6366f1;
    --accent-glow: rgba(99,102,241,0.35);
    --accent2: #10d9a0;
    --accent2-glow: rgba(16,217,160,0.25);
    --accent3: #f87171;
    --accent4: #fb923c;
    --accent5: #a78bfa;
    --text: #e8ecf8;
    --text2: #b4bcda;
    --muted: #5a6482;
    --radius: 16px;
    --radius-sm: 10px;
    --font-head: 'Outfit', sans-serif;
    --font-body: 'Plus Jakarta Sans', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
    --sidebar-w: 260px;
    --transition: all 0.25s cubic-bezier(0.4,0,0.2,1);
  }
  html { scroll-behavior: smooth; }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-body);
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  /* ── SCROLLBAR ── */
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 99px; }

  /* ── LAYOUT ── */
  .app { display: flex; min-height: 100vh; }
  .sidebar {
    width: var(--sidebar-w); background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex; flex-direction: column;
    position: fixed; height: 100vh; z-index: 100;
    transition: var(--transition);
  }
  .sidebar::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, var(--accent), transparent);
    opacity: 0.6;
  }
  .sidebar-logo {
    padding: 24px 22px 20px;
    border-bottom: 1px solid var(--border);
    flex-shrink: 0;
  }
  .logo-text {
    font-family: var(--font-head); font-size: 1.5rem; font-weight: 800;
    letter-spacing: -0.5px; display: flex; align-items: center; gap: 8px;
  }
  .logo-icon {
    width: 34px; height: 34px; border-radius: 10px;
    background: linear-gradient(135deg, var(--accent), var(--accent5));
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; flex-shrink: 0;
    box-shadow: 0 4px 15px var(--accent-glow);
  }
  .logo-name { color: var(--text); }
  .logo-name span { color: var(--accent2); }
  .logo-role {
    font-size: .68rem; font-weight: 600; letter-spacing: 1.5px;
    text-transform: uppercase; color: var(--accent4); margin-top: 5px;
    padding-left: 42px;
  }
  .nav { display: flex; flex-direction: column; gap: 2px; padding: 16px 12px; flex: 1; overflow-y: auto; }
  .nav-section {
    font-size: .65rem; font-weight: 700; letter-spacing: 2px;
    text-transform: uppercase; color: var(--muted); padding: 12px 10px 5px;
  }
  .nav-item {
    display: flex; align-items: center; gap: 12px; padding: 11px 14px;
    border-radius: 12px; cursor: pointer; font-size: .875rem; font-weight: 500;
    color: var(--muted); transition: var(--transition);
    border: none; background: none; width: 100%; text-align: left; position: relative;
  }
  .nav-item::before {
    content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
    width: 3px; height: 0; border-radius: 3px;
    background: var(--accent); transition: height 0.2s ease;
  }
  .nav-item:hover { background: var(--card); color: var(--text); }
  .nav-item.active { background: rgba(99,102,241,0.15); color: var(--accent); font-weight: 600; }
  .nav-item.active::before { height: 20px; }
  .nav-item.admin-active { background: rgba(251,146,60,.12); color: var(--accent4); }
  .nav-icon { font-size: 1rem; width: 22px; text-align: center; flex-shrink: 0; }
  .admin-badge {
    margin-left: auto; padding: 2px 8px; border-radius: 6px; font-size: .6rem;
    font-weight: 700; background: rgba(251,146,60,.15); color: var(--accent4);
    border: 1px solid rgba(251,146,60,.25);
  }
  .sidebar-user {
    padding: 14px 16px; border-top: 1px solid var(--border);
    display: flex; align-items: center; gap: 11px; flex-shrink: 0;
  }
  .user-avatar {
    width: 38px; height: 38px; border-radius: 11px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-head); font-weight: 700; font-size: .95rem;
    color: #fff; background: linear-gradient(135deg, var(--accent), var(--accent5));
  }
  .user-name { font-weight: 600; font-size: .88rem; color: var(--text); }
  .user-role { font-size: .74rem; color: var(--muted); margin-top: 1px; }
  .logout-btn {
    margin-left: auto; padding: 6px 10px; background: none; border: 1px solid var(--border);
    border-radius: 8px; color: var(--muted); font-size: .75rem; cursor: pointer;
    transition: var(--transition); font-family: var(--font-body);
  }
  .logout-btn:hover { border-color: var(--accent3); color: var(--accent3); }

  /* ── MAIN ── */
  .main {
    margin-left: var(--sidebar-w); flex: 1; padding: 36px 40px;
    min-height: 100vh; animation: pageIn 0.35s ease;
  }
  @keyframes pageIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .page-header { margin-bottom: 30px; }
  .page-title {
    font-family: var(--font-head); font-size: 2rem; font-weight: 800;
    letter-spacing: -0.7px; line-height: 1.2;
    background: linear-gradient(135deg, var(--text) 0%, var(--text2) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .page-sub { color: var(--muted); font-size: .92rem; margin-top: 6px; }

  /* ── AUTH ── */
  .auth-wrap {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    background: var(--bg);
    background-image:
      radial-gradient(ellipse 60% 50% at 10% 40%, rgba(99,102,241,.18) 0%, transparent 70%),
      radial-gradient(ellipse 50% 60% at 90% 20%, rgba(16,217,160,.1) 0%, transparent 60%),
      radial-gradient(ellipse 40% 40% at 50% 90%, rgba(167,139,250,.08) 0%, transparent 60%);
  }
  .auth-grid {
    display: grid; grid-template-columns: 1fr 1fr; width: 900px; max-width: 96vw;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 24px; overflow: hidden;
    box-shadow: 0 40px 80px rgba(0,0,0,0.5);
  }
  .auth-left {
    padding: 50px 44px;
    background: linear-gradient(160deg, rgba(99,102,241,.12), rgba(16,217,160,.06));
    border-right: 1px solid var(--border);
    display: flex; flex-direction: column; justify-content: center;
  }
  .auth-brand { font-family: var(--font-head); font-size: 2.2rem; font-weight: 900; margin-bottom: 14px; }
  .auth-brand span { color: var(--accent2); }
  .auth-tagline { color: var(--text2); font-size: 1rem; line-height: 1.65; margin-bottom: 30px; }
  .auth-features { display: flex; flex-direction: column; gap: 14px; }
  .auth-feat {
    display: flex; align-items: center; gap: 13px;
    padding: 13px 16px; background: rgba(255,255,255,.04);
    border: 1px solid var(--border); border-radius: 12px;
  }
  .feat-icon { font-size: 1.4rem; flex-shrink: 0; }
  .feat-text { font-size: .86rem; color: var(--text2); }
  .feat-title { font-weight: 600; color: var(--text); font-size: .9rem; margin-bottom: 2px; }
  .auth-right { padding: 44px 40px; }
  .auth-logo { font-family: var(--font-head); font-size: 1.3rem; font-weight: 800; margin-bottom: 6px; }
  .auth-logo span { color: var(--accent); }
  .auth-welcome { font-size: 1.5rem; font-weight: 700; font-family: var(--font-head); margin-bottom: 4px; }
  .auth-sub { color: var(--muted); font-size: .86rem; margin-bottom: 26px; }
  .auth-tabs { display: flex; background: var(--card); border-radius: 11px; padding: 4px; gap: 4px; margin-bottom: 24px; }
  .auth-tab {
    flex: 1; padding: 9px; border-radius: 8px; border: none;
    background: none; color: var(--muted); font-family: var(--font-body);
    font-size: .88rem; font-weight: 500; cursor: pointer; transition: var(--transition);
  }
  .auth-tab.active { background: var(--surface); color: var(--text); box-shadow: 0 2px 8px rgba(0,0,0,.3); font-weight: 600; }

  /* ── FORMS ── */
  .form-group { margin-bottom: 15px; }
  .form-label { display: block; font-size: .8rem; font-weight: 600; color: var(--text2); margin-bottom: 6px; letter-spacing: .3px; }
  .form-input {
    width: 100%; padding: 11px 14px; background: var(--card); border: 1px solid var(--border);
    border-radius: 10px; color: var(--text); font-family: var(--font-body); font-size: .9rem;
    outline: none; transition: var(--transition);
  }
  .form-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-glow); }
  .form-select {
    width: 100%; padding: 11px 14px; background: var(--card); border: 1px solid var(--border);
    border-radius: 10px; color: var(--text); font-family: var(--font-body); font-size: .9rem;
    outline: none; cursor: pointer; transition: var(--transition);
  }
  .form-select:focus { border-color: var(--accent); }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 13px; }

  /* ── BUTTONS ── */
  .btn {
    padding: 11px 20px; border-radius: 10px; font-family: var(--font-body);
    font-size: .9rem; font-weight: 600; cursor: pointer; transition: var(--transition);
    border: none; display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  }
  .btn-primary {
    background: linear-gradient(135deg, var(--accent), var(--accent5));
    color: #fff; width: 100%;
    box-shadow: 0 4px 15px var(--accent-glow);
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 25px var(--accent-glow); filter: brightness(1.08); }
  .btn-primary:active { transform: translateY(0); }
  .btn-outline { background: none; border: 1px solid var(--border); color: var(--text2); }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); background: rgba(99,102,241,0.07); }
  .btn-sm { padding: 7px 14px; font-size: .8rem; border-radius: 8px; }
  .btn-success { background: linear-gradient(135deg, var(--accent2), #0bb580); color: #070810; box-shadow: 0 4px 12px var(--accent2-glow); }
  .btn-success:hover { transform: translateY(-1px); filter: brightness(1.08); }
  .btn-danger { background: transparent; border: 1px solid rgba(248,113,113,.4); color: var(--accent3); }
  .btn-danger:hover { background: rgba(248,113,113,.1); }
  .btn-warn { background: transparent; border: 1px solid rgba(251,146,60,.4); color: var(--accent4); }
  .btn-warn:hover { background: rgba(251,146,60,.1); }
  .btn-ghost { background: rgba(255,255,255,.05); border: 1px solid var(--border); color: var(--text2); }
  .btn-ghost:hover { background: rgba(255,255,255,.09); }

  /* ── CARDS ── */
  .card {
    background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 22px;
    transition: var(--transition);
  }
  .card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 18px; }

  /* ── DOMAIN CARDS ── */
  .domain-card {
    background: var(--card); border: 1px solid var(--border); border-radius: 18px;
    padding: 24px; cursor: pointer; transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
    position: relative; overflow: hidden;
  }
  .domain-card::after {
    content: ''; position: absolute; inset: 0; opacity: 0; transition: opacity .3s;
    background: radial-gradient(circle at 30% 40%, rgba(99,102,241,.1), transparent 60%);
  }
  .domain-card:hover { border-color: rgba(99,102,241,.5); transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,.45), 0 0 0 1px rgba(99,102,241,.2); }
  .domain-card:hover::after { opacity: 1; }
  .domain-card-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 14px; }
  .domain-icon-wrap {
    width: 52px; height: 52px; border-radius: 14px; display: flex; align-items: center;
    justify-content: center; font-size: 1.5rem; flex-shrink: 0;
    background: linear-gradient(135deg, rgba(99,102,241,.18), rgba(167,139,250,.12));
    border: 1px solid rgba(99,102,241,.25);
  }
  .domain-arrow { color: var(--muted); font-size: .9rem; transition: transform .25s, color .25s; margin-top: 4px; }
  .domain-card:hover .domain-arrow { transform: translate(3px,-3px); color: var(--accent); }
  .domain-name { font-family: var(--font-head); font-size: 1.05rem; font-weight: 700; margin-bottom: 6px; }
  .domain-desc { font-size: .84rem; color: var(--muted); line-height: 1.6; }
  .domain-footer { margin-top: 16px; display: flex; align-items: center; justify-content: space-between; }
  .domain-tag {
    display: inline-flex; align-items: center; gap: 5px; padding: 4px 11px;
    border-radius: 20px; font-size: .72rem; font-weight: 600;
    background: rgba(99,102,241,.12); color: var(--accent); border: 1px solid rgba(99,102,241,.2);
  }
  .domain-steps { font-size: .75rem; color: var(--muted); }

  /* ── STAT CARDS ── */
  .stat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 15px; margin-bottom: 26px; }
  .stat-card {
    background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px;
    position: relative; overflow: hidden; transition: var(--transition);
  }
  .stat-card::before { content: ''; position: absolute; top: 0; right: 0; width: 60px; height: 60px; border-radius: 50%; opacity: .07; transform: translate(15px,-15px); }
  .stat-card.acc::before { background: var(--accent); border-color: rgba(99,102,241,.3); }
  .stat-card.grn::before { background: var(--accent2); border-color: rgba(16,217,160,.3); }
  .stat-card.red::before { background: var(--accent3); }
  .stat-card.org::before { background: var(--accent4); border-color: rgba(251,146,60,.3); }
  .stat-card.acc { border-left: 3px solid var(--accent); }
  .stat-card.grn { border-left: 3px solid var(--accent2); }
  .stat-card.org { border-left: 3px solid var(--accent4); }
  .stat-card:hover { transform: translateY(-2px); }
  .stat-value { font-family: var(--font-head); font-size: 2rem; font-weight: 800; line-height: 1; }
  .stat-label { font-size: .78rem; color: var(--muted); margin-top: 5px; font-weight: 500; }
  .stat-trend { font-size: .72rem; margin-top: 8px; color: var(--accent2); font-weight: 600; }

  /* ── PROGRESS ── */
  .progress-bar { height: 6px; background: var(--border); border-radius: 99px; overflow: hidden; }
  .progress-fill {
    height: 100%; border-radius: 99px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    transition: width 0.7s cubic-bezier(0.4,0,0.2,1);
    position: relative;
  }
  .progress-fill::after {
    content: ''; position: absolute; right: 0; top: 50%; transform: translateY(-50%);
    width: 8px; height: 8px; border-radius: 50%; background: var(--accent2);
    box-shadow: 0 0 8px var(--accent2-glow);
  }
  .progress-label { display: flex; justify-content: space-between; font-size: .78rem; color: var(--muted); margin-bottom: 6px; }
  .progress-pct { font-weight: 700; color: var(--accent2); }

  /* ── ROADMAP STEPS ── */
  .roadmap-steps { display: flex; flex-direction: column; gap: 10px; }
  .step-item {
    display: flex; align-items: flex-start; gap: 14px; padding: 16px 18px;
    background: var(--card); border: 1px solid var(--border); border-radius: 14px;
    transition: all .22s cubic-bezier(0.4,0,0.2,1); cursor: pointer; position: relative;
    overflow: hidden;
  }
  .step-item::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 0;
    background: linear-gradient(180deg, var(--accent), var(--accent5));
    transition: width 0.3s ease; border-radius: 14px 0 0 14px;
  }
  .step-item:hover { border-color: rgba(99,102,241,.35); transform: translateX(3px); background: var(--card2); }
  .step-item:hover::before { width: 3px; }
  .step-item.done { border-color: rgba(16,217,160,.3); background: rgba(16,217,160,.04); }
  .step-item.done::before { width: 3px; background: var(--accent2); }
  .step-item.done:hover { border-color: rgba(16,217,160,.5); transform: translateX(3px); }
  .step-num {
    width: 30px; height: 30px; border-radius: 50%; border: 2px solid var(--border2);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; flex-shrink: 0; transition: var(--transition);
    font-family: var(--font-mono); font-size: .75rem; color: var(--muted); font-weight: 600;
  }
  .step-num:hover { border-color: var(--accent); color: var(--accent); background: rgba(99,102,241,.1); }
  .step-num.checked { background: var(--accent2); border-color: var(--accent2); color: #070810; font-size: .85rem; }
  .step-content { flex: 1; min-width: 0; }
  .step-title { font-weight: 600; font-size: .9rem; margin-bottom: 3px; }
  .step-desc { font-size: .8rem; color: var(--muted); line-height: 1.55; }
  .step-done-badge { color: var(--accent2); font-size: .72rem; font-weight: 600; flex-shrink: 0; padding-top: 2px; }
  .step-expand-btn {
    background: none; border: 1px solid var(--border); border-radius: 7px;
    padding: 3px 9px; font-size: .72rem; color: var(--muted); cursor: pointer;
    transition: var(--transition); font-family: var(--font-body); margin-top: 7px;
  }
  .step-expand-btn:hover { border-color: var(--accent); color: var(--accent); background: rgba(99,102,241,.08); }

  /* ── CERTS ── */
  .cert-list { display: flex; flex-direction: column; gap: 10px; }
  .cert-item {
    display: flex; align-items: center; gap: 15px; padding: 16px 18px;
    background: var(--card); border: 1px solid var(--border); border-radius: 14px;
    transition: var(--transition);
  }
  .cert-item:hover { border-color: var(--border2); background: var(--card2); }
  .cert-icon { font-size: 1.6rem; flex-shrink: 0; }
  .cert-name { font-weight: 600; font-size: .9rem; }
  .cert-meta { font-size: .77rem; color: var(--muted); margin-top: 2px; }
  .cert-badge { padding: 4px 12px; border-radius: 20px; font-size: .71rem; font-weight: 700; flex-shrink: 0; }
  .cert-badge.completed { background: rgba(16,217,160,.12); color: var(--accent2); border: 1px solid rgba(16,217,160,.2); }
  .cert-badge.ongoing { background: rgba(99,102,241,.12); color: var(--accent); border: 1px solid rgba(99,102,241,.2); }

  /* ── CHIPS ── */
  .chip-wrap { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
  .chip {
    padding: 5px 12px; border-radius: 20px; font-size: .76rem; font-weight: 500;
    background: rgba(99,102,241,.1); color: var(--accent); border: 1px solid rgba(99,102,241,.2);
    transition: var(--transition);
  }
  .chip:hover { background: rgba(99,102,241,.2); }
  .chip.green { background: rgba(16,217,160,.09); color: var(--accent2); border-color: rgba(16,217,160,.2); }
  .chip.green:hover { background: rgba(16,217,160,.18); }
  .chip.purple { background: rgba(167,139,250,.1); color: var(--accent5); border-color: rgba(167,139,250,.2); }
  .chip.orange { background: rgba(251,146,60,.1); color: var(--accent4); border-color: rgba(251,146,60,.2); }

  /* ── TABLE ── */
  .table-wrap { overflow-x: auto; border-radius: var(--radius); border: 1px solid var(--border); }
  .data-table { width: 100%; border-collapse: collapse; font-size: .86rem; }
  .data-table th {
    text-align: left; padding: 13px 16px; color: var(--muted); font-size: .72rem;
    font-weight: 700; letter-spacing: 1px; text-transform: uppercase;
    border-bottom: 1px solid var(--border); background: var(--surface); white-space: nowrap;
  }
  .data-table td { padding: 13px 16px; border-bottom: 1px solid rgba(37,45,69,.6); vertical-align: middle; }
  .data-table tr:last-child td { border-bottom: none; }
  .data-table tr:hover td { background: rgba(255,255,255,.02); }
  .avatar-sm {
    width: 35px; height: 35px; border-radius: 10px; display: inline-flex;
    align-items: center; justify-content: center; font-family: var(--font-head);
    font-weight: 700; font-size: .88rem; color: #fff; flex-shrink: 0;
  }
  .tag-pill { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: .71rem; font-weight: 700; }
  .tag-pill.admin { background: rgba(251,146,60,.13); color: var(--accent4); border: 1px solid rgba(251,146,60,.2); }
  .tag-pill.user { background: rgba(99,102,241,.11); color: var(--accent); border: 1px solid rgba(99,102,241,.18); }

  /* ── MODAL / OVERLAY ── */
  .overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,.78); z-index: 200;
    display: flex; align-items: center; justify-content: center;
    backdrop-filter: blur(8px); animation: fadeIn .2s ease;
  }
  .modal {
    background: var(--surface); border: 1px solid var(--border2);
    border-radius: 20px; padding: 32px; width: 560px; max-width: 96vw;
    max-height: 88vh; overflow-y: auto; animation: slideUp .25s cubic-bezier(0.4,0,0.2,1);
    box-shadow: 0 40px 80px rgba(0,0,0,.6);
  }
  .modal-wide { width: 820px; }
  .modal-title { font-family: var(--font-head); font-size: 1.3rem; font-weight: 700; margin-bottom: 20px; }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  @keyframes slideUp { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes scaleIn { from{transform:scale(.95);opacity:0} to{transform:scale(1);opacity:1} }

  /* ── STEP DETAIL MODAL ── */
  .step-modal-header { display: flex; align-items: flex-start; gap: 16px; margin-bottom: 24px; }
  .step-modal-num {
    width: 48px; height: 48px; border-radius: 14px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-head); font-size: 1.2rem; font-weight: 800;
    background: linear-gradient(135deg, var(--accent), var(--accent5));
    color: #fff; box-shadow: 0 6px 20px var(--accent-glow);
  }
  .step-modal-title { font-family: var(--font-head); font-size: 1.25rem; font-weight: 700; margin-bottom: 4px; }
  .step-modal-domain { font-size: .8rem; color: var(--muted); }
  .step-detail-section { margin-bottom: 22px; }
  .step-detail-label {
    font-size: .72rem; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase;
    color: var(--accent); margin-bottom: 10px; display: flex; align-items: center; gap: 7px;
  }
  .step-detail-label::after { content: ''; flex: 1; height: 1px; background: var(--border); }
  .step-detail-text { font-size: .88rem; color: var(--text2); line-height: 1.75; }
  .step-detail-list { display: flex; flex-direction: column; gap: 8px; }
  .step-detail-item {
    display: flex; align-items: flex-start; gap: 10px; padding: 10px 14px;
    background: var(--card); border-radius: 10px; font-size: .86rem;
    border: 1px solid var(--border); transition: var(--transition);
  }
  .step-detail-item:hover { border-color: var(--border2); }
  .step-detail-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); flex-shrink: 0; margin-top: 7px; }
  .resource-link {
    display: flex; align-items: center; gap: 10px; padding: 11px 14px;
    background: var(--card); border: 1px solid var(--border); border-radius: 10px;
    font-size: .86rem; color: var(--text2); transition: var(--transition); margin-bottom: 7px;
  }
  .resource-link:hover { border-color: var(--accent); color: var(--accent); }
  .resource-type { font-size: .7rem; font-weight: 700; padding: 2px 8px; border-radius: 5px; }
  .resource-type.free { background: rgba(16,217,160,.12); color: var(--accent2); }
  .resource-type.paid { background: rgba(251,146,60,.12); color: var(--accent4); }
  .resource-type.book { background: rgba(167,139,250,.12); color: var(--accent5); }
  .duration-badge {
    display: inline-flex; align-items: center; gap: 5px; padding: 4px 12px;
    background: rgba(99,102,241,.1); border: 1px solid rgba(99,102,241,.2);
    border-radius: 20px; font-size: .78rem; color: var(--accent); font-weight: 600;
    margin-bottom: 12px;
  }

  /* ── MISC ── */
  .section-title { font-family: var(--font-head); font-size: 1.05rem; font-weight: 700; margin-bottom: 14px; }
  .flex { display: flex; } .items-center { align-items: center; } .justify-between { justify-content: space-between; }
  .gap-2 { gap: 8px; } .gap-3 { gap: 14px; }
  .mt-2 { margin-top: 12px; } .mt-3 { margin-top: 22px; } .mb-2 { margin-bottom: 12px; } .mb-3 { margin-bottom: 22px; }
  .text-accent { color: var(--accent); } .text-green { color: var(--accent2); } .text-muted { color: var(--muted); }
  .text-sm { font-size: .83rem; } .font-bold { font-weight: 700; }
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .three-col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
  .empty-state { text-align: center; padding: 50px 24px; color: var(--muted); }
  .empty-state .e-icon { font-size: 3rem; margin-bottom: 14px; }
  .empty-state p { font-size: .9rem; line-height: 1.6; }
  .alert { padding: 12px 16px; border-radius: 10px; font-size: .87rem; margin-bottom: 14px; }
  .alert-err { background: rgba(248,113,113,.09); border: 1px solid rgba(248,113,113,.3); color: var(--accent3); }
  .alert-ok  { background: rgba(16,217,160,.08); border: 1px solid rgba(16,217,160,.3); color: var(--accent2); }
  .search-input {
    padding: 9px 14px; background: var(--card); border: 1px solid var(--border);
    border-radius: 10px; color: var(--text); font-family: var(--font-body);
    font-size: .88rem; outline: none; width: 240px; transition: var(--transition);
  }
  .search-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-glow); }
  .divider { height: 1px; background: var(--border); margin: 20px 0; }
  .glow-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent2); box-shadow: 0 0 8px var(--accent2); display: inline-block; }
  .pulse { animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
  .roadmap-tabs {
    display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 22px;
    padding: 5px; background: var(--surface); border-radius: 14px; border: 1px solid var(--border);
  }
  .roadmap-tab {
    padding: 8px 14px; border-radius: 10px; font-size: .82rem; font-weight: 600;
    cursor: pointer; transition: var(--transition); border: none; background: none;
    color: var(--muted); font-family: var(--font-body); display: flex; align-items: center; gap: 6px;
  }
  .roadmap-tab.active { background: linear-gradient(135deg, var(--accent), var(--accent5)); color: #fff; box-shadow: 0 4px 12px var(--accent-glow); }
  .roadmap-tab:not(.active):hover { background: var(--card); color: var(--text); }
  .domain-detail-hero {
    background: linear-gradient(135deg, rgba(99,102,241,.1) 0%, rgba(167,139,250,.07) 50%, rgba(16,217,160,.06) 100%);
    border: 1px solid var(--border); border-radius: 20px; padding: 28px 30px; margin-bottom: 24px;
    position: relative; overflow: hidden;
  }
  .domain-detail-hero::before {
    content: ''; position: absolute; top: -30px; right: -30px; width: 140px; height: 140px;
    border-radius: 50%; background: radial-gradient(circle, rgba(99,102,241,.15), transparent);
  }
  .hero-icon-big { font-size: 2.5rem; margin-bottom: 10px; }
  .status-badge {
    display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px;
    border-radius: 20px; font-size: .72rem; font-weight: 600;
  }
  .status-badge.active { background: rgba(16,217,160,.12); color: var(--accent2); border: 1px solid rgba(16,217,160,.25); }
  .status-badge.blocked { background: rgba(248,113,113,.12); color: var(--accent3); border: 1px solid rgba(248,113,113,.25); }
  @media(max-width:768px) {
    .sidebar { display: none; } .main { margin-left: 0; padding: 20px; }
    .two-col, .form-row, .three-col { grid-template-columns: 1fr; }
    .auth-grid { grid-template-columns: 1fr; }
    .auth-left { display: none; }
  }
`;

// ═══════════════════════════════════════════════════════════════
// DETAILED ROADMAP DATA
// ═══════════════════════════════════════════════════════════════
const ROADMAP_DETAILS = {
  cs: [
    {
      id:"r1", title:"Programming Basics", desc:"Learn C/C++ or Python fundamentals, syntax, loops, functions, OOP.", duration:"4–6 weeks",
      overview:"Master the foundations of programming. This step ensures you understand how computers process instructions, how to structure logic, and how to write clean, readable code. Everything else builds on this.",
      topics:["Variables, data types & operators","Control flow: if/else, loops, switch","Functions, parameters & return values","Object-Oriented Programming (OOP) basics","Error handling & debugging techniques","Memory management concepts (C/C++)"],
      resources: [
  {
    name: "CS50x – Harvard (Free)",
    type: "free",
    url: "https://cs50.harvard.edu/x/"
  },
  {
    name: "Python.org Official Tutorial",
    type: "free",
    url: "https://docs.python.org/3/tutorial/"
  },
  {
    name: "C++ Primer by Lippman (Book)",
    type: "book",
    url: "https://www.amazon.com/dp/0321714113"
  },
  {
    name: "Udemy: C++ Masterclass",
    type: "paid",
    url: "https://www.udemy.com/topic/c-plus-plus/"
  }
],
      projects:["Build a student grade calculator","Create a simple text-based menu-driven app","Implement a basic bank account system using OOP"],
      tips:"Don't rush into advanced topics. Spend real time understanding recursion and pointers — they appear everywhere later."
    },
    {
      id:"r2", title:"Data Structures", desc:"Arrays, linked lists, stacks, queues, trees, hash tables, graphs.", duration:"6–8 weeks",
      overview:"Data structures are the backbone of efficient software. Knowing when and how to use the right structure can mean the difference between an O(n²) and O(log n) solution.",
      topics:["Arrays & strings: operations, two-pointer","Linked lists: singly, doubly, circular","Stacks & queues: implementation & use cases","Trees: BST, AVL, Segment, Trie","Hash tables & collision resolution","Graphs: adjacency list/matrix, DFS, BFS","Heaps & priority queues"],
      resources: [
  {
    name: "Visualgo.net — Visual DS Animations",
    type: "free",
    url: "https://visualgo.net/en"
  },
  {
    name: "GeeksForGeeks Data Structures",
    type: "free",
    url: "https://www.geeksforgeeks.org/data-structures/"
  },
  {
    name: "CLRS — Introduction to Algorithms",
    type: "book",
    url: "https://www.amazon.com/dp/026204630X"
  },
  {
    name: "Neetcode.io DS Course",
    type: "free",
    url: "https://neetcode.io/"
  }
],
      projects:["Implement a LRU Cache from scratch","Build a phone book using a Trie","Create a task manager using a priority queue"],
      tips:"Implement every structure from scratch at least once. Drawing diagrams by hand before coding helps enormously."
    },
    {
      id:"r3", title:"Algorithms", desc:"Sorting, searching, recursion, dynamic programming, greedy algorithms.", duration:"6–10 weeks",
      overview:"Algorithms are the problem-solving toolkit of computer science. Companies like Google and Amazon heavily test algorithmic thinking in interviews. This step turns you from a coder into a problem-solver.",
      topics:["Sorting: merge, quick, heap, counting sort","Binary search & its variations","Recursion & backtracking","Dynamic programming: memoization & tabulation","Greedy algorithms & their proofs","Graph algorithms: Dijkstra, Bellman-Ford, Floyd-Warshall","String algorithms: KMP, Rabin-Karp"],
      resources: [
  {
    name: "LeetCode (free tier)",
    type: "free",
    url: "https://leetcode.com/"
  },
  {
    name: "Grokking Algorithms (Book)",
    type: "book",
    url: "https://www.amazon.com/dp/1617292230"
  },
  {
    name: "Dynamic Programming – Aditya Verma (YouTube)",
    type: "free",
    url: "https://www.youtube.com/results?search_query=aditya+verma+dynamic+programming"
  },
  {
    name: "Striver's A2Z DSA Sheet",
    type: "free",
    url: "https://takeuforward.org/strivers-a2z-dsa-course/"
  }
],
      projects:["Solve 100 LeetCode problems (easy/medium)","Build a pathfinding visualizer","Implement a spell checker using BFS/Trie"],
      tips:"Learn to analyze time/space complexity for every solution. Pattern recognition is the key skill — study patterns, not individual problems."
    },
    {
      id:"r4", title:"OS & Networks", desc:"Process management, memory, TCP/IP, HTTP, DNS, sockets.", duration:"4–6 weeks",
      overview:"Understanding OS internals and networking makes you a better systems programmer. This knowledge is essential for backend development, DevOps, and systems engineering roles.",
      topics:["Processes vs threads, concurrency, deadlock","Virtual memory, paging, segmentation","File systems and I/O operations","TCP/IP stack & the OSI model","HTTP/HTTPS, REST, WebSockets","DNS, DHCP, NAT, routing","Socket programming basics"],
      resources: [
  {
    name: "Operating Systems: 3 Easy Pieces",
    type: "free",
    url: "https://pages.cs.wisc.edu/~remzi/OSTEP/"
  },
  {
    name: "Beej's Guide to Networking",
    type: "free",
    url: "https://beej.us/guide/bgnet/"
  },
  {
    name: "Computer Networks by Tanenbaum",
    type: "book",
    url: "https://www.amazon.com/dp/0132126958"
  },
  {
    name: "Kurose & Ross — Computer Networking",
    type: "book",
    url: "https://www.amazon.com/dp/0133594149"
  }
],
      projects:["Write a simple HTTP server from scratch","Build a multi-threaded file downloader","Simulate producer-consumer using semaphores"],
      tips:"Use tools like Wireshark and tcpdump to see real network traffic. The abstract becomes concrete very quickly."
    },
    {
      id:"r5", title:"Databases", desc:"ER diagrams, SQL queries, indexing, normalization, MongoDB basics.", duration:"3–5 weeks",
      overview:"Every application needs persistent storage. Database skills separate junior developers from mid-level ones. Knowing how to design, query, and optimize databases is critical for backend and full-stack roles.",
      topics:["Relational model: tables, keys, constraints","ER diagrams & schema design","SQL: SELECT, JOIN, GROUP BY, subqueries","Indexing, query optimization, EXPLAIN","Database normalization: 1NF–3NF","Transactions, ACID properties, isolation levels","NoSQL basics: MongoDB, document model"],
      resources: [
  {
    name: "SQLZoo — Interactive SQL Exercises",
    type: "free",
    url: "https://sqlzoo.net/"
  },
  {
    name: "PostgreSQL Official Docs",
    type: "free",
    url: "https://www.postgresql.org/docs/"
  },
  {
    name: "MongoDB University",
    type: "free",
    url: "https://university.mongodb.com/"
  },
  {
    name: "Designing Data-Intensive Applications",
    type: "book",
    url: "https://www.amazon.com/dp/1449373321"
  }
],
      projects:["Design a library management system DB","Build a blog backend with PostgreSQL","Create an e-commerce data model with normalization"],
      tips:"Always ask: 'What query will this schema support efficiently?' Index design matters more than people think."
    },
    {
      id:"r6", title:"Version Control", desc:"Branching, merging, pull requests, GitHub workflows.", duration:"1–2 weeks",
      overview:"Git is the universal language of software collaboration. Without version control, you cannot contribute to real-world projects or internships. Learn it deeply — not just add/commit/push.",
      topics:["Git fundamentals: init, add, commit, status","Branching strategies: feature branches, GitFlow","Merging, rebasing, conflict resolution","Remote repositories: push, pull, fetch","Pull requests and code review workflows","GitHub Actions: basic CI/CD pipelines","Managing releases and tags"],
      resources: [
  {
    name: "Oh My Git! — Interactive Game",
    type: "free",
    url: "https://ohmygit.org/"
  },
  {
    name: "Pro Git Book",
    type: "free",
    url: "https://git-scm.com/book/en/v2"
  },
  {
    name: "GitHub Skills",
    type: "free",
    url: "https://skills.github.com/"
  }
],
      projects:["Contribute to an open-source repo (even docs)","Set up a GitHub Actions CI pipeline","Manage a personal project with proper branching"],
      tips:"Practice resolving merge conflicts deliberately. It's the one thing everyone fears, but it becomes trivial with practice."
    },
    {
      id:"r7", title:"Build Projects", desc:"2–3 real-world projects showcasing your skills.", duration:"6–10 weeks",
      overview:"Projects are the currency of hiring. Your resume is just a list of claims; projects are the proof. Each project should demonstrate different aspects of your skills and solve a real problem.",
      topics:["Project scoping & requirements definition","System design: architecting your solution","Writing clean, documented code","Testing: unit tests, integration tests","Deployment: cloud platforms (Render, Railway, Vercel)","Writing effective README files","Building a personal portfolio website"],
      resources: [
  {
    name: "GitHub",
    type: "free",
    url: "https://github.com/"
  },
  {
    name: "Render",
    type: "free",
    url: "https://render.com/"
  },
  {
    name: "Railway",
    type: "free",
    url: "https://railway.app/"
  },
  {
    name: "roadmap.sh",
    type: "free",
    url: "https://roadmap.sh/"
  }
],
      projects:["Full-stack CRUD app with authentication","CLI tool that solves a real problem","Data pipeline or automation script"],
      tips:"Quality over quantity. One well-documented, deployed project beats ten half-finished repos. Document your decisions in the README."
    },
    {
      id:"r8", title:"Internship / Open Source", desc:"Contribute to open source or apply for internships.", duration:"3–6 months",
      overview:"Real-world experience transforms book knowledge into professional skill. Open source contributions demonstrate collaboration, communication, and practical coding under review.",
      topics:["Finding beginner-friendly open source issues","Understanding large codebases quickly","Professional communication in PRs and issues","Resume writing for tech roles","Technical interview preparation","Networking on LinkedIn and GitHub","Competitive programming for interview prep"],
      resources: [
  {
    name: "Good First Issue",
    type: "free",
    url: "https://goodfirstissue.dev/"
  },
  {
    name: "LinkedIn Jobs",
    type: "free",
    url: "https://www.linkedin.com/jobs/"
  },
  {
    name: "Internshala",
    type: "free",
    url: "https://internshala.com/"
  },
  {
    name: "Cracking the Coding Interview",
    type: "book",
    url: "https://www.amazon.com/dp/0984782850"
  }
],
      projects:["Make 5+ meaningful open-source contributions","Prepare a polished portfolio site","Complete 3 mock technical interviews"],
      tips:"Apply even if you don't meet 100% of requirements. Rejection is data. Follow up thoughtfully after rejections."
    },
    {
      id:"r9", title:"Certifications", desc:"Earn relevant cloud or systems certifications.", duration:"1–3 months",
      overview:"Certifications signal dedication and validate skills to employers. For CS, cloud certifications are the most valuable — AWS, GCP, and Azure skills are in high demand.",
      topics:["AWS Cloud Practitioner (entry-level, very accessible)","CompTIA Security+ for security-oriented roles","CKAD / CKA for Kubernetes / DevOps paths","Google Associate Cloud Engineer","Oracle Java Certification","Linux Foundation certifications"],
      resources: [
  {
    name: "AWS Skill Builder",
    type: "free",
    url: "https://explore.skillbuilder.aws/"
  },
  {
    name: "A Cloud Guru",
    type: "paid",
    url: "https://acloudguru.com/"
  },
  {
    name: "Linux Foundation Training",
    type: "paid",
    url: "https://training.linuxfoundation.org/"
  },
  {
    name: "Coursera Cloud Courses",
    type: "paid",
    url: "https://www.coursera.org/"
  }
],
      projects:["Deploy a project to AWS/GCP/Azure","Build a serverless app using Lambda or Cloud Functions","Set up a Kubernetes cluster on a free tier"],
      tips:"Start with AWS Cloud Practitioner — it's the easiest major cloud cert and opens many doors. Pair studying with hands-on labs."
    },
  ],
  ai: [
    {
      id:"r1", title:"Python & Math", desc:"Python, NumPy, Pandas, linear algebra, statistics, probability.", duration:"4–6 weeks",
      overview:"Python is the language of AI/ML and data science. Pair it with the math foundations — linear algebra, calculus, and statistics — and you'll be ready to understand ML algorithms at a deep level, not just use them as black boxes.",
      topics:["Python: list comprehensions, generators, decorators","NumPy: vectorized operations, broadcasting, indexing","Pandas: DataFrames, groupby, merge, pivot tables","Linear algebra: vectors, matrices, eigenvalues","Calculus: derivatives, gradients, chain rule","Statistics: distributions, hypothesis testing, p-values","Probability: Bayes' theorem, conditional probability"],
      resources: [
  { name: "Python Official Tutorial", type: "free", url: "https://docs.python.org/3/tutorial/" },
  { name: "Kaggle Python Course", type: "free", url: "https://www.kaggle.com/learn/python" },
  { name: "3Blue1Brown Linear Algebra", type: "free", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr" },
  { name: "Math for ML Book", type: "book", url: "https://mml-book.github.io/" }
],
      projects:["Build a data analysis report on a Kaggle dataset","Implement matrix operations from scratch with NumPy","Visualize statistical distributions interactively"],
      tips:"Do the math by hand first, then replicate with code. Understanding WHY gradient descent works is more valuable than just running it."
    },
    {
      id:"r2", title:"ML Basics", desc:"Supervised/unsupervised learning, scikit-learn, regression, classification.", duration:"6–8 weeks",
      overview:"Machine learning fundamentals are the core of all AI work. Understanding the classical algorithms gives you intuition that deep learning alone won't provide. Every ML engineer needs to know when NOT to use neural nets.",
      topics:["Linear & logistic regression: intuition and math","Decision trees, random forests, gradient boosting","SVM & k-NN: when and why to use them","Clustering: k-means, DBSCAN, hierarchical","Dimensionality reduction: PCA, t-SNE","Model evaluation: cross-validation, AUC-ROC, F1","Bias-variance tradeoff & regularization (L1/L2)"],
      resources: [
  { name: "Scikit-learn Docs", type: "free", url: "https://scikit-learn.org/stable/tutorial/index.html" },
  { name: "StatQuest YouTube", type: "free", url: "https://www.youtube.com/@statquest" },
  { name: "Andrew Ng ML Course", type: "paid", url: "https://www.coursera.org/learn/machine-learning" }
],
      projects:["House price prediction with linear regression","Customer churn prediction (classification)","Customer segmentation with k-means clustering"],
      tips:"Don't just tune hyperparameters blindly — understand what they control. Always visualize your data before modeling."
    },
    {
      id:"r3", title:"Deep Learning", desc:"Neural networks, CNNs, RNNs, TensorFlow/PyTorch.", duration:"8–10 weeks",
      overview:"Deep learning powers modern AI — from image recognition to language models. This step takes you from classical ML into the architectures that drive cutting-edge AI applications.",
      topics:["Neural network forward/backward propagation","Activation functions, weight initialization","CNNs: convolutions, pooling, ResNet, VGG","RNNs, LSTMs, GRUs for sequence data","Transformers & attention mechanism","Transfer learning & fine-tuning pretrained models","Regularization: dropout, batch normalization"],
      resources: [
  { name: "fast.ai Course", type: "free", url: "https://course.fast.ai/" },
  { name: "PyTorch Tutorials", type: "free", url: "https://pytorch.org/tutorials/" },
  { name: "Deep Learning Book", type: "free", url: "https://www.deeplearningbook.org/" }
],
      projects:["Image classifier using CNN + transfer learning","Text sentiment classifier using LSTM","Fine-tune a pretrained HuggingFace model"],
      tips:"Implement a neural net from scratch before using frameworks. Karpathy's 'micrograd' tutorial is the best hour you'll spend in this field."
    },
    {
      id:"r4", title:"Data Wrangling & EDA", desc:"Data cleaning, visualization, Matplotlib, Seaborn.", duration:"3–4 weeks",
      overview:"'Data scientists spend 80% of their time cleaning data.' This step makes you efficient and precise in that 80%. Good EDA prevents bad models — garbage in, garbage out.",
      topics:["Handling missing values: imputation strategies","Outlier detection and treatment","Feature engineering: encoding, scaling, binning","Time series data manipulation","Matplotlib: subplots, customization, styling","Seaborn: statistical visualizations","Plotly: interactive dashboards"],
      resources: [
  { name: "Pandas Docs", type: "free", url: "https://pandas.pydata.org/docs/" },
  { name: "Seaborn Tutorial", type: "free", url: "https://seaborn.pydata.org/tutorial.html" },
  { name: "Kaggle EDA", type: "free", url: "https://www.kaggle.com/learn/data-visualization" }
],
      projects:["Full EDA report on the Titanic dataset","Create an interactive dashboard with Plotly","Build a feature engineering pipeline for a real dataset"],
      tips:"Learn to tell a story with your visualizations. A chart that requires explanation has failed. Aim for self-explanatory visuals."
    },
    {
      id:"r5", title:"SQL & Databases", desc:"Querying databases for data analysis and feature engineering.", duration:"3–4 weeks",
      overview:"SQL is the most in-demand data skill. It's how you access the vast majority of real-world data stored in relational databases. Data scientists who can't write good SQL are significantly limited.",
      topics:["Advanced SELECT: window functions, CTEs","JOIN types: INNER, LEFT, FULL OUTER, CROSS","Subqueries vs CTEs — when to use which","Aggregations: GROUP BY, HAVING, ROLLUP","Indexing for analytical queries","Working with dates and time in SQL","BigQuery/Snowflake basics for data warehousing"],
      resources: [
  { name: "SQLZoo", type: "free", url: "https://sqlzoo.net/" },
  { name: "Mode SQL Tutorial", type: "free", url: "https://mode.com/sql-tutorial/" },
  { name: "LeetCode SQL", type: "free", url: "https://leetcode.com/problemset/database/" }
],
      projects:["Solve 50 SQL problems on LeetCode/DataLemur","Analyze a public dataset in BigQuery (free tier)","Build a mini-data warehouse for a business scenario"],
      tips:"Window functions are the most underused SQL feature. Master RANK(), LAG(), LEAD(), and running totals — they come up in almost every data job interview."
    },
    {
      id:"r6", title:"NLP / Computer Vision", desc:"Specialize in text or image-based AI applications.", duration:"6–8 weeks",
      overview:"Specialization is what separates generalist ML engineers from in-demand AI specialists. Choose NLP if you're drawn to language, or Computer Vision if you prefer images. Both have enormous industry demand.",
      topics:["NLP: tokenization, embeddings, BERT, GPT fine-tuning","Named entity recognition, text classification","Computer Vision: YOLO, object detection, segmentation","Image generation: diffusion model basics","HuggingFace Transformers ecosystem","Model evaluation for specialized tasks","Deploying specialized models as APIs"],
      resources: [
  { name: "HuggingFace Course", type: "free", url: "https://huggingface.co/learn" },
  { name: "CS231n Stanford", type: "free", url: "https://cs231n.stanford.edu/" },
  { name: "Roboflow", type: "free", url: "https://roboflow.com/" }
],
      projects:["Build a resume parser using NLP","Create a real-time object detector using YOLO","Fine-tune BERT for domain-specific classification"],
      tips:"Use HuggingFace as your starting point — don't reinvent the wheel. Focus on understanding inputs/outputs, fine-tuning, and deployment."
    },
    {
      id:"r7", title:"Kaggle & Projects", desc:"Participate in competitions, build portfolio projects.", duration:"8–12 weeks",
      overview:"Kaggle competitions and projects are your proof of work. They show employers that you can handle real, messy data and produce results. Rankings matter less than the learning and portfolio you build.",
      topics:["Kaggle competition strategy: EDA → baseline → iterate","Ensemble methods: stacking, blending","Feature importance analysis and selection","Cross-validation strategies for leaky data","Writing clear notebooks for portfolio","Deploying models to Hugging Face Spaces or Streamlit","Documenting experiments with MLflow or W&B"],
      resources: [
  { name: "Kaggle Competitions", type: "free", url: "https://www.kaggle.com/competitions" },
  { name: "Streamlit", type: "free", url: "https://streamlit.io/" },
  { name: "HuggingFace Spaces", type: "free", url: "https://huggingface.co/spaces" }
],
      projects:["Top 30% finish in a Kaggle tabular competition","Deploy an interactive ML demo with Streamlit","Build an end-to-end project: data → model → API → UI"],
      tips:"Read Kaggle discussions from top competitors after each competition. They teach more than courses. Document your process, not just your results."
    },
    {
      id:"r8", title:"MLOps Basics", desc:"Model deployment, Docker, APIs, monitoring.", duration:"4–6 weeks",
      overview:"MLOps bridges the gap between research and production. A model that sits in a Jupyter notebook has zero business value. Learning to deploy, monitor, and maintain models makes you genuinely production-ready.",
      topics:["REST API serving: FastAPI + Uvicorn","Docker: containerizing ML models","Model versioning with DVC or MLflow","CI/CD pipelines for ML: GitHub Actions","Cloud deployment: AWS SageMaker, GCP Vertex AI","Model monitoring: data drift, performance decay","Feature stores and ML pipelines"],
      resources: [
  { name: "FastAPI Docs", type: "free", url: "https://fastapi.tiangolo.com/" },
  { name: "Docker Docs", type: "free", url: "https://docs.docker.com/get-started/" },
  { name: "Made With ML", type: "free", url: "https://madewithml.com/" }
],
      projects:["Dockerize a model and deploy to a cloud VM","Build a prediction API with FastAPI + monitoring","Create an automated retraining pipeline"],
      tips:"Learn Docker before Kubernetes. Understand the 'why' of each tool before the 'how'. Many ML projects fail at deployment, not modeling."
    },
    {
      id:"r9", title:"Certifications", desc:"TensorFlow Developer, IBM Data Science, AWS ML.", duration:"1–2 months",
      overview:"AI/ML certifications validate your skills and signal commitment. They're especially valuable early-career when you don't yet have extensive work experience to show.",
      topics:["TensorFlow Developer Certificate — Google","AWS Machine Learning Specialty","IBM Data Science Professional Certificate","Coursera Deep Learning Specialization","Google Professional Data Engineer","Databricks Certified Associate Developer"],
      resources: [
  { name: "TensorFlow Certification", type: "free", url: "https://www.tensorflow.org/certificate" },
  { name: "AWS ML Specialty", type: "paid", url: "https://aws.amazon.com/certification/certified-machine-learning-specialty/" },
  { name: "IBM Data Science", type: "paid", url: "https://www.coursera.org/professional-certificates/ibm-data-science" }
],
      projects:["Pass TensorFlow Developer Certificate exam","Complete IBM Data Science capstone project","Build a portfolio blog documenting your learning journey"],
      tips:"The TensorFlow Developer Certificate is the most accessible starting point. AWS ML Specialty is the most valuable for industry roles."
    },
  ],



  web: [
    {
      id:"r1", title:"HTML & CSS", desc:"Semantic HTML, Flexbox, Grid, responsive design.", duration:"3–4 weeks",
      overview:"HTML and CSS are the foundation of every website. But modern web development requires more than just making things look right — it demands semantic structure, accessibility, and responsive design that works on any device.",
      topics:["Semantic HTML5: nav, article, section, aside","CSS selectors, specificity, cascade","Flexbox: one-dimensional layout mastery","CSS Grid: two-dimensional layouts","Responsive design: media queries, mobile-first","CSS variables, custom properties","Animations and transitions","Accessibility: ARIA, color contrast, keyboard nav"],
      resources: [
  { name: "MDN Web Docs", type: "free", url: "https://developer.mozilla.org/en-US/docs/Web" },
  { name: "freeCodeCamp Responsive Web Design", type: "free", url: "https://www.freecodecamp.org/learn/" },
  { name: "CSS Tricks (Flexbox & Grid)", type: "free", url: "https://css-tricks.com/" },
  { name: "Kevin Powell CSS (YouTube)", type: "free", url: "https://www.youtube.com/@KevinPowell" }
],
      projects:["Clone a real website's layout pixel-perfectly","Build a responsive portfolio landing page","Create an animated component library"],
      tips:"Open Chrome DevTools and inspect real websites constantly. The best way to learn CSS is to break it and understand why."
    },
    {
      id:"r2", title:"JavaScript", desc:"ES6+, DOM, events, fetch API, async/await.", duration:"6–8 weeks",
      overview:"JavaScript is the only programming language that runs natively in browsers. It's also used for backend, mobile, and desktop apps. A deep understanding of JS fundamentals is the foundation of all modern frontend and full-stack development.",
      topics:["ES6+: let/const, arrow functions, destructuring, spread","Closures, scope, hoisting, 'this' keyword","DOM manipulation, event listeners, bubbling","Async JS: promises, async/await, error handling","Fetch API and working with REST APIs","Modules: import/export, bundling concepts","Local storage, session storage","JavaScript design patterns"],
      resources: [
  { name: "JavaScript.info", type: "free", url: "https://javascript.info/" },
  { name: "Eloquent JavaScript", type: "book", url: "https://eloquentjavascript.net/" },
  { name: "30 Days of JavaScript", type: "free", url: "https://github.com/Asabeneh/30-Days-Of-JavaScript" },
  { name: "MDN JavaScript Guide", type: "free", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" }
],
      projects:["Build a weather app using a public API","Create a real-time form with validation","Build a drag-and-drop to-do list"],
      tips:"Master asynchronous JS. Most bugs in production web apps come from async misunderstanding. Understand the event loop deeply."
    },
    {
      id:"r3", title:"React (Frontend)", desc:"Components, hooks, state management, routing.", duration:"6–8 weeks",
      overview:"React is the most popular frontend library. It powers Facebook, Instagram, Airbnb, and thousands of companies. Mastering React's component model, hooks, and ecosystem makes you job-ready for frontend roles.",
      topics:["Components, JSX, props and state","useState, useEffect, useContext, useRef, useMemo","Custom hooks and reusable patterns","React Router for client-side routing","State management: Context API, Zustand, Redux Toolkit","React Query / TanStack Query for server state","Testing: React Testing Library","Performance optimization: memo, lazy loading"],
      resources: [
  { name: "React Official Docs", type: "free", url: "https://react.dev/" },
  { name: "Scrimba React Course", type: "free", url: "https://scrimba.com/learn/learnreact" },
  { name: "React Router Docs", type: "free", url: "https://reactrouter.com/en/main" },
  { name: "React Query (TanStack)", type: "free", url: "https://tanstack.com/query/latest" }
],
      projects:["Multi-page app with React Router + auth","Real-time dashboard consuming a REST API","Reusable component library with Storybook"],
      tips:"Read the new React docs from react.dev — they're the best and most up-to-date. Don't learn class components; hooks are the future and present."
    },
    {
      id:"r4", title:"Node.js & Express", desc:"Server, REST APIs, middleware, authentication.", duration:"5–7 weeks",
      overview:"Node.js brings JavaScript to the server. Express is the minimal, flexible framework used to build REST APIs and web servers. This step transforms you from a frontend developer into a full-stack developer.",
      topics:["Node.js runtime: event loop, modules, npm","Express: routing, middleware, error handling","Building RESTful APIs: CRUD operations","Authentication: JWT, sessions, bcrypt","Input validation and sanitization","Environment variables and config management","File uploads, rate limiting, CORS","Deployment: PM2, Nginx, reverse proxy"],
      resources: [
  { name: "Node.js Docs", type: "free", url: "https://nodejs.org/en/docs" },
  { name: "Express Docs", type: "free", url: "https://expressjs.com/" },
  { name: "JWT Auth Guide", type: "free", url: "https://jwt.io/introduction" },
  { name: "Node.js Crash Course (YouTube)", type: "free", url: "https://www.youtube.com/watch?v=fBNz5xF-Kx4" }
],
      projects:["Build a REST API with full CRUD + JWT auth","Create a file upload service","Build a real-time chat server with Socket.io"],
      tips:"Understand async/await in Node deeply — callback hell is a relic but async patterns still trip people up. Always validate and sanitize user input."
    },
    {
      id:"r5", title:"Databases", desc:"MySQL + MongoDB, ORMs, schema design.", duration:"4–5 weeks",
      overview:"Full-stack developers need to handle both SQL and NoSQL databases. Understanding both paradigms lets you choose the right tool for each use case and communicate effectively with data engineers.",
      topics:["MySQL/PostgreSQL: relational schema design","Sequelize / Prisma ORM for Node.js","MongoDB: document model, aggregation pipeline","Mongoose ODM for Node.js + MongoDB","Database transactions and ACID compliance","Connection pooling and query optimization","Redis for caching and session storage","Database migrations and version control"],
      resources: [
  { name: "PostgreSQL Tutorial", type: "free", url: "https://www.postgresqltutorial.com/" },
  { name: "MongoDB Docs", type: "free", url: "https://www.mongodb.com/docs/" },
  { name: "Prisma ORM Docs", type: "free", url: "https://www.prisma.io/docs" },
  { name: "Redis University", type: "free", url: "https://university.redis.com/" }
],
      projects:["Blog platform with PostgreSQL + Prisma","E-commerce product catalog with MongoDB","Add Redis caching to an existing API"],
      tips:"Use Prisma over raw SQL for most projects — it's safer and more productive. But understand raw SQL well enough to debug what Prisma generates."
    },
    {
      id:"r6", title:"Git & Deployment", desc:"Git, GitHub, Vercel/Netlify/Heroku.", duration:"2–3 weeks",
      overview:"Code that doesn't ship is just a hobby. This step ensures your projects are live on the internet — which makes them real to employers and real users. Modern CI/CD makes deployment painless.",
      topics:["Git branching model for teams","GitHub pull requests and code review","GitHub Actions: automated testing and deployment","Vercel for Next.js / frontend projects","Railway / Render for Node.js backends","Docker basics for containerized deployment","Environment variables and secrets management","Domain setup and SSL certificates (Let's Encrypt)"],
      resources: [
  { name: "GitHub Docs", type: "free", url: "https://docs.github.com/en" },
  { name: "Git Book", type: "free", url: "https://git-scm.com/book/en/v2" },
  { name: "Vercel", type: "free", url: "https://vercel.com/" },
  { name: "Railway", type: "free", url: "https://railway.app/" }
],
      projects:["Deploy a full-stack app with automated CI/CD","Set up staging + production environments","Containerize a Node.js app with Docker"],
      tips:"Every personal project should be deployed. 'I'm still working on it' is the graveyard of good projects. Ship early, iterate publicly."
    },
    {
      id:"r7", title:"UI/UX Basics", desc:"Figma, design principles, accessibility.", duration:"2–3 weeks",
      overview:"Developers who understand design are significantly more effective and more hireable. You don't need to be a designer, but you need to speak the language, understand principles, and produce professional-looking UIs.",
      topics:["Design principles: hierarchy, contrast, alignment","Typography: pairing fonts, sizing scales","Color theory: palettes, accessibility, WCAG","Figma: components, prototyping, design tokens","Responsive design patterns and breakpoints","Accessibility: semantic HTML, keyboard navigation, screen readers","Component design systems (Radix, ShadCN, Headless UI)"],
      resources: [
  { name: "Figma", type: "free", url: "https://www.figma.com/" },
  { name: "Refactoring UI", type: "book", url: "https://www.refactoringui.com/" },
  { name: "A11y Project", type: "free", url: "https://www.a11yproject.com/" },
  { name: "Design Inspiration (Dribbble)", type: "free", url: "https://dribbble.com/" }
],
      projects:["Design a mobile app mockup in Figma","Implement a design system with Tailwind CSS","Audit and fix accessibility on an existing project"],
      tips:"Read Refactoring UI — it will transform your taste and judgment faster than any other resource. Even 20% of its lessons makes a visible difference."
    },
    {
      id:"r8", title:"Full-Stack Projects", desc:"3 full-stack apps with auth, CRUD, and deployment.", duration:"8–12 weeks",
      overview:"Projects are your portfolio, your proof of skills, and your interview talking points. Three strong, deployed full-stack applications will outperform a dozen half-baked ones.",
      topics:["Application architecture: monolith vs microservices","Authentication flows: OAuth, JWT, magic links","Real-time features: WebSockets, Server-Sent Events","Performance: lazy loading, code splitting, CDN","SEO basics for web applications","Error tracking: Sentry integration","Analytics: basic event tracking","Testing: unit + integration + e2e with Playwright"],
      resources: [
  { name: "Full Stack Open", type: "free", url: "https://fullstackopen.com/en/" },
  { name: "The Odin Project", type: "free", url: "https://www.theodinproject.com/" },
  { name: "Frontend Mentor", type: "free", url: "https://www.frontendmentor.io/" },
  { name: "GitHub", type: "free", url: "https://github.com/" }
],
      projects:["SaaS starter: auth + billing + dashboard","Social platform: posts, follows, real-time notifications","Marketplace: listings, search, user reviews + payments"],
      tips:"Choose projects that solve problems you actually care about. Passion shows in code quality. Deploy everything — employers check GitHub."
    },
    {
      id:"r9", title:"Certifications", desc:"Meta Front-End Dev, AWS Cloud Practitioner.", duration:"1–2 months",
      overview:"Web development certifications validate your skills and signal to employers that you're systematic and disciplined. The Meta and Google certificates are well-regarded in the industry.",
      topics:["Meta Front-End Developer Professional Certificate","Google UX Design Certificate","AWS Cloud Practitioner (for DevOps awareness)","MongoDB Associate Developer","Certified Kubernetes Application Developer (CKAD)","Responsive Web Design (freeCodeCamp)"],
      resources: [
  { name: "Meta Front-End Certificate", type: "paid", url: "https://www.coursera.org/professional-certificates/meta-front-end-developer" },
  { name: "Google UX Certificate", type: "paid", url: "https://www.coursera.org/professional-certificates/google-ux-design" },
  { name: "freeCodeCamp Certifications", type: "free", url: "https://www.freecodecamp.org/certification/" },
  { name: "AWS Cloud Practitioner", type: "paid", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/" }
],
      projects:["Complete Meta capstone project","Build your portfolio showcasing all certificates","Write case studies for your top 3 projects"],
      tips:"Free certifications from freeCodeCamp are surprisingly well-respected. Paid ones from Meta/Google are worth it if you're early career and need credentials."
    },
  ],
  mech: [
    {
      id:"r1", title:"Engineering Drawing", desc:"2D/3D sketching, dimensioning, tolerances.", duration:"3–4 weeks",
      overview:"Engineering drawing is the language of mechanical engineering. Every component that gets manufactured was first communicated through precise technical drawings. This is non-negotiable for any mechanical engineering career.",
      topics:["Orthographic projections: first & third angle","Isometric and perspective sketching","Dimensioning standards: ISO, ASME","Geometric Dimensioning & Tolerancing (GD&T)","Section views, detail views, assembly drawings","Limits, fits, and tolerances","Surface finish symbols and notations"],
      resources: [
  { name: "Engineering Drawing Basics (YouTube)", type: "free", url: "https://www.youtube.com/watch?v=qZ9z7ZV1FzY" },
  { name: "MIT Engineering Drawing Notes", type: "free", url: "https://ocw.mit.edu/" },
  { name: "Engineering Drawing by ND Bhatt", type: "book", url: "https://www.amazon.in/dp/8190285757" },
  { name: "AutoCAD Learning Center",type: "free",url: "https://www.autodesk.com/learn"}
],
      projects:["Draw a multi-view orthographic projection of a bracket","Create a complete assembly drawing of a simple mechanism","Dimension a part with proper GD&T callouts"],
      tips:"Sketch by hand first — always. The act of manual drawing builds spatial reasoning that CAD tools alone cannot. Paper before pixels."
    },
    {
      id:"r2", title:"CAD Fundamentals", desc:"AutoCAD 2D, SolidWorks 3D modeling basics.", duration:"4–5 weeks",
      overview:"CAD software is the primary tool of mechanical engineers. SolidWorks is the industry standard for product design; AutoCAD dominates manufacturing drawings. Proficiency in at least one 3D CAD tool is essential.",
      topics:["AutoCAD 2D: layers, blocks, hatching, layouts","SolidWorks: part modeling, sketch constraints","Feature-based modeling: extrude, revolve, sweep, loft","Assemblies: mates, interference detection","Drawing creation from 3D models","Parametric design and design tables","Basic simulation setup (static analysis)"],
      resources: [
  { name: "AutoCAD Tutorials (Autodesk)", type: "free", url: "https://www.autodesk.com/learn" },
  { name: "SolidWorks Tutorial (YouTube)", type: "free", url: "https://www.youtube.com/watch?v=2rH7n5K0X2M" },
  { name: "Fusion 360 Course", type: "free", url: "https://help.autodesk.com/view/fusion360/ENU/courses/" },
  { name: "Coursera SolidWorks for Beginners",type: "paid", url: "https://www.coursera.org/search?query=solidworks"}
],
      projects:["Model a bicycle crank arm in SolidWorks","Create a parametric bolt family with design tables","Full assembly of a simple gear train"],
      tips:"Use student licenses — SolidWorks offers them free through most engineering colleges. Certification (CSWA) costs ~$100 and is very worthwhile."
    },
    {
      id:"r3", title:"Thermodynamics", desc:"Laws of thermodynamics, heat transfer, thermodynamic cycles.", duration:"5–6 weeks",
      overview:"Thermodynamics governs energy conversion and is the foundation of power engineering, HVAC, automotive, and aerospace. Understanding these principles deeply is what separates a good mechanical engineer from a great one.",
      topics:["First law: energy conservation, enthalpy","Second law: entropy, irreversibility","Thermodynamic cycles: Carnot, Rankine, Brayton, Otto","Heat exchangers: types and NTU method","Conduction, convection, radiation heat transfer","Phase diagrams and steam tables","Refrigeration and heat pump cycles"],
      resources: [
  { name: "MIT Thermodynamics Course", type: "free", url: "https://ocw.mit.edu/courses/2-05-thermodynamics-fall-2013/" },
  { name: "Learn Thermodynamics (YouTube)", type: "free", url: "https://www.youtube.com/watch?v=4ZkZ9T5Gk3A" },
  { name: "Thermodynamics by Yunus Cengel", type: "book", url: "https://www.amazon.com/dp/007339817X" }
],
      projects:["Calculate thermal efficiency of a combined cycle plant","Design a shell-and-tube heat exchanger","Simulate an Otto cycle and compare theoretical vs actual efficiency"],
      tips:"Learn to use steam tables fluently before moving to software. The manual calculation builds intuition that MATLAB can't give you."
    },
    {
      id:"r4", title:"Fluid Mechanics", desc:"Fluid statics, Bernoulli's equation, flow analysis.", duration:"4–6 weeks",
      overview:"Fluid mechanics governs everything from pipes to aircraft. It's critical for HVAC, hydraulic systems, turbomachinery, and automotive aerodynamics. Industry applications are vast.",
      topics:["Fluid properties: viscosity, density, surface tension","Hydrostatics: pressure, buoyancy, manometers","Continuity equation and conservation laws","Bernoulli's equation and its applications","Laminar vs turbulent flow: Reynolds number","Pipe flow: Darcy-Weisbach, losses","Pumps and turbines: selection and performance","Boundary layer theory and drag"],
      resources: [
  { name: "Fluid Mechanics MIT OCW", type: "free", url: "https://ocw.mit.edu/courses/2-25-advanced-fluid-mechanics-fall-2013/" },
  { name: "Fluid Mechanics YouTube", type: "free", url: "https://www.youtube.com/watch?v=HE7xQ4qf7cY" },
  { name: "Fox & McDonald Fluid Mechanics", type: "book", url: "https://www.amazon.com/dp/1118881322" }
],
      projects:["Design a pipe system and calculate pressure drop","Size a pump for a given application","Analyze flow around a cylinder (manual + software)"],
      tips:"Dimensional analysis (Buckingham Pi theorem) is underrated. It will help you check answers and understand scaling in any fluid problem."
    },
    {id:"r5",title:"Manufacturing Processes",desc:"Casting, machining, welding, additive manufacturing.",duration:"4–5 weeks",overview:"Manufacturing knowledge is what makes designs buildable. A great design that can't be manufactured efficiently has failed. This step gives you the manufacturing lens that separates academic engineers from industry engineers.",topics:["Casting: sand, die, investment, lost foam","Machining: turning, milling, drilling, tolerances","Welding: MIG, TIG, spot welding, joint design","Sheet metal: bending, forming, stamping","Additive manufacturing: FDM, SLA, DMLS","Design for Manufacturing (DFM) principles","Material selection: metals, polymers, composites"],
      resources: [
  { name: "Manufacturing Processes NPTEL", type: "free", url: "https://nptel.ac.in/courses/112/105/112105126/" },
  { name: "Learn Manufacturing (YouTube)", type: "free", url: "https://www.youtube.com/@LearnEngineering" },
  { name: "Manufacturing Engineering Book", type: "book", url: "https://www.amazon.com/dp/0133128741" },
  {name: "Coursera Manufacturing Fundamentals",type: "paid",url: "https://www.coursera.org/search?query=manufacturing%20engineering"}
],
      projects:["Design a casting with proper draft angles and fillets","Perform a DFM analysis on an existing product","3D print and compare to machined equivalent"],tips:"Visit a machine shop or manufacturing facility if possible. Seeing chips fly from a lathe teaches you more about tolerances than any textbook."},
    {id:"r6",title:"FEA & Simulation",desc:"ANSYS basics, stress analysis, structural simulations.",duration:"4–6 weeks",overview:"FEA enables engineers to virtually test designs before physical prototypes. It's now a core skill expected in most structural, product, and aerospace engineering roles.",topics:["Finite element fundamentals: nodes, elements, DOF","Meshing strategies: element types, quality metrics","Static structural analysis: stress, strain, deformation","Boundary conditions and load application","Modal analysis: natural frequencies, mode shapes","Thermal analysis basics","Interpreting results: stress concentrations, safety factors","ANSYS Mechanical workflow"],
      resources: [
  { name: "ANSYS Tutorials", type: "free", url: "https://www.youtube.com/results?search_query=ansys+tutorial" },
  { name: "SimScale (Free Simulation Tool)", type: "free", url: "https://www.simscale.com/" },
  { name: "FEA Theory Course", type: "free", url: "https://ocw.mit.edu/" }
],
projects:["FEA of a bracket under load — compare to hand calc","Modal analysis of a cantilever beam","Thermal analysis of a heat sink design"],tips:"Always validate FEA results with hand calculations for simple cases. Garbage in = garbage out: mesh quality matters enormously."},
    {id:"r7",title:"Projects & Design",desc:"Design a mechanical component or small system.",duration:"6–10 weeks",overview:"Synthesis projects integrate everything you've learned. They build your portfolio, demonstrate your capability, and prepare you for industry design reviews and internship interviews.",topics:["Design process: requirements → concept → detail","Material selection using CES EduPack","Design for safety: FOS, failure modes","Bill of materials and cost estimation","Technical report writing","Presentation skills for design reviews","Patent search basics"],
      resources: [
  { name: "GrabCAD (Design Library)", type: "free", url: "https://grabcad.com/" },
  { name: "Engineering Projects Ideas", type: "free", url: "https://www.engineeringprojects.com/" },
  { name: "CAD Practice Models", type: "free", url: "https://caddexpert.com/" }
],
      projects:["Design a custom bracket: hand calc + FEA + drawing","Redesign an everyday object for better manufacturability","Build a working physical prototype"],tips:"Document your design decisions with rationale. Interviewers will ask 'why did you choose this material/process?' — have an answer."},
    {id:"r8",title:"Internship",desc:"Industrial exposure in manufacturing or design firms.",duration:"3–6 months",overview:"Industrial internships are irreplaceable. No textbook replicates the experience of standing on a factory floor, attending a design review, or troubleshooting a production issue under deadline pressure.",topics:["Reading and creating engineering change orders","Working with manufacturing tolerances in practice","Engineering BOM and ERP systems (SAP basics)","Cross-functional communication: manufacturing, purchasing, quality","Failure analysis and CAPA processes","Safety standards: ISO, OSHA awareness"],
      resources: [
  {name: "Internshala",type: "free",url: "https://internshala.com/"},
  {name: "LinkedIn Jobs",type: "free",url: "https://www.linkedin.com/jobs/"},
  { name: "GrabCAD (Design Library)", type: "free", url: "https://grabcad.com/" },
  { name: "Engineering Projects Ideas", type: "free", url: "https://www.engineeringprojects.com/" },
  { name: "CAD Practice Models", type: "free", url: "https://caddexpert.com/" }
],
      projects:["Document a real production problem and proposed solution","Create a DFM report for an existing part","Conduct a cost reduction analysis on a component"],tips:"Ask 'why' constantly. Every process in manufacturing exists for a reason — or a historical reason that should be questioned. Curiosity is your biggest asset."},
    {id:"r9",title:"Certifications",desc:"CSWA SolidWorks, Six Sigma Green Belt.",duration:"1–3 months",overview:"Mechanical engineering certifications demonstrate practical skill and quality methodology knowledge. The CSWA is recognized worldwide; Six Sigma is valued in any manufacturing or process improvement role.",topics:["Certified SolidWorks Associate (CSWA)","Certified SolidWorks Professional (CSWP)","Six Sigma Green Belt (IASSC)","Project Management Professional (PMP)","PE License preparation (after graduation)","ASME certifications"],
      resources: [
  { name: "SolidWorks Certification (CSWA)", type: "paid", url: "https://www.solidworks.com/certifications" },
  { name: "Six Sigma Green Belt", type: "paid", url: "https://www.coursera.org/specializations/six-sigma" },
  { name: "Autodesk Certification", type: "paid", url: "https://www.autodesk.com/certification" },
  { name: "IASSC Six Sigma Study Guide",type: "paid",url: "https://www.iassc.org/six-sigma-certification/"}
],
      projects:["Pass CSWA exam","Complete a Six Sigma DMAIC project","Document a 5S workplace organization project"],tips:"CSWA is easily achievable with 2–3 weeks of focused study if you've been using SolidWorks regularly. Schedule it as a goal, not an afterthought."},
  ],
  civil: [
    {id:"r1",title:"Engineering Mathematics",desc:"Calculus, matrices, differential equations.",duration:"4–6 weeks",overview:"Civil engineering relies heavily on mathematical tools for structural analysis, fluid calculations, and geotechnical work. A strong math foundation makes all subsequent technical subjects far more accessible.",topics:["Differential calculus: optimization, related rates","Integral calculus: areas, volumes, centroids","Ordinary differential equations: structural applications","Matrix algebra: stiffness method prerequisite","Fourier series for vibration analysis","Numerical methods: Simpson's rule, Newton-Raphson","Probability and statistics for reliability analysis"],
      resources: [
  { name: "Khan Academy Calculus", type: "free", url: "https://www.khanacademy.org/math/calculus-1" },
  { name: "MIT OCW Mathematics", type: "free", url: "https://ocw.mit.edu/courses/mathematics/" },
  { name: "Engineering Mathematics by B.S. Grewal", type: "book", url: "https://www.amazon.in/dp/819332849X" }
],
      projects:["Solve beam deflection using integration","Apply numerical methods to a structural problem","Statistical analysis of material test data"],
      tips:"Focus on differential equations and matrices — they appear constantly in structural analysis software derivations."},
    {id:"r2",title:"Surveying Basics",desc:"Theodolite, total station, GPS, levelling.",duration:"3–4 weeks",overview:"Surveying is how civil engineers measure and map the physical world. Every construction project begins with a survey. Modern surveying uses GPS, drones, and digital total stations.",topics:["Chain surveying and compass traversing","Differential levelling: benchmark establishment","Theodolite: horizontal and vertical angles","Total station: data collection and processing","GPS/GNSS: coordinate systems, datum","Contour mapping and earthwork calculations","Introduction to drone surveying and LiDAR"],
      resources: [
  { name: "Surveying NPTEL Course", type: "free", url: "https://nptel.ac.in/courses/105107122" },
  { name: "Surveying Basics YouTube", type: "free", url: "https://www.youtube.com/results?search_query=surveying+engineering" },
  { name: "Surveying Book by Bansal", type: "book", url: "https://www.amazon.in/dp/8190639672" }
],
      projects:["Conduct a plane table survey of your campus","Set up a benchmark and perform differential levelling","Process total station data into a digital terrain model"],tips:"Get field experience early. Theoretical surveying and field surveying feel completely different. Every measurement has error — learn to manage it."},
    {id:"r3",title:"Structural Analysis",desc:"Beams, trusses, frames, bending moment diagrams.",duration:"6–8 weeks",overview:"Structural analysis is the core of civil engineering. Understanding how loads flow through structures — from the point of application to the foundation — is what keeps buildings standing.",topics:["Statically determinate structures: beams, trusses","Shear force and bending moment diagrams","Deflection calculations: double integration, Macaulay","Statically indeterminate structures: propped cantilever","Force method and displacement method","Matrix stiffness method fundamentals","Introduction to STAAD.Pro or ETABS","Wind and seismic load concepts"],
      resources: [
  { name: "Structural Analysis NPTEL", type: "free", url: "https://nptel.ac.in/courses/105105166" },
  { name: "Learn Structural Analysis (YouTube)", type: "free", url: "https://www.youtube.com/results?search_query=structural+analysis" },
  { name: "Hibbeler Structural Analysis Book", type: "book", url: "https://www.amazon.com/dp/0134610679" }
],
      projects:["Draw complete SFD/BMD for a continuous beam","Analyze a pin-jointed truss by method of joints","Model and analyze a simple frame in STAAD.Pro"],tips:"Draw free body diagrams for everything. This single habit prevents 90% of structural analysis mistakes."},
    {id:"r4",title:"Soil Mechanics",desc:"Soil classification, bearing capacity, consolidation.",duration:"5–6 weeks",overview:"Soils are the foundation of everything. Poor geotechnical assessment has caused some of history's worst structural failures. This subject blends geology, physics, and engineering judgment.",topics:["Soil classification: USCS, AASHTO","Index properties: Atterberg limits, particle size","Compaction: proctor test, field density","Permeability: Darcy's law, flow nets","Effective stress and pore water pressure","Shear strength: Mohr-Coulomb, direct shear, triaxial","Bearing capacity: Terzaghi, Meyerhof","Consolidation: primary, secondary settlement"],
      resources: [
  { name: "Soil Mechanics NPTEL", type: "free", url: "https://nptel.ac.in/courses/105101084" },
  { name: "Geotechnical Engineering YouTube", type: "free", url: "https://www.youtube.com/results?search_query=soil+mechanics" },
  { name: "Soil Mechanics by K.R. Arora", type: "book", url: "https://www.amazon.in/dp/8121909811" }
],
      projects:["Classify a soil sample with full test data","Calculate bearing capacity for a footing design","Settlement analysis for a building on clay"],tips:"Soil is a material unlike any other in engineering — its behavior is history-dependent, anisotropic, and variable. Develop an intuition for site conditions."},
    {id:"r5",title:"AutoCAD & BIM",desc:"Civil 3D drafting, Revit basics.",duration:"3–4 weeks",overview:"BIM (Building Information Modeling) is transforming civil engineering practice. Most major infrastructure projects now mandate BIM. Revit and Civil 3D skills are increasingly required in job postings.",topics:["AutoCAD Civil 3D: surfaces, alignments, profiles","Grading and earthwork volumes","Storm drain and sanitary sewer design","Revit Structure basics: model creation","Clash detection and coordination","IFC files and open BIM standards","Digital twin concepts"],
      resources: [
  { name: "AutoCAD Learning Center", type: "free", url: "https://www.autodesk.com/learn" },
  { name: "Revit BIM Tutorials", type: "free", url: "https://www.youtube.com/results?search_query=revit+tutorial" },
  { name: "Autodesk Certification", type: "paid", url: "https://www.autodesk.com/certification" }
],
      projects:["Design a road alignment in Civil 3D","Model a simple building structure in Revit","Run a clash detection between structural and MEP models"],tips:"Get an Autodesk Education license while still a student — it gives you access to all Autodesk products for free."},
    {id:"r6",title:"Construction Management",desc:"Project scheduling, cost estimation, contracts.",duration:"4–5 weeks",overview:"Great structures require great management. Construction projects regularly overrun time and budget due to poor management. Understanding PM fundamentals makes engineers indispensable beyond the technical role.",topics:["Work breakdown structure (WBS)","CPM and PERT scheduling techniques","Primavera P6 / MS Project basics","Cost estimation methods: unit rate, parametric","Contract types: lump sum, GMP, cost-plus","BOQ (Bill of Quantities) preparation","Risk management in construction","Quality management and QC plans"],
      resources: [
  { name: "Construction Management Coursera", type: "paid", url: "https://www.coursera.org/specializations/construction-management" },
  { name: "Project Management Basics", type: "free", url: "https://www.youtube.com/results?search_query=construction+management" },
  { name: "PMBOK Guide", type: "book", url: "https://www.amazon.com/dp/1628251840" }
],
      projects:["Create a CPM schedule for a building project","Prepare a BOQ for a structural component","Write a risk register for a hypothetical project"],tips:"Visit construction sites regularly during your studies. Watching real work helps you understand why scheduling and sequencing matter so much."},
    {id:"r7",title:"Site Projects",desc:"Survey an area, design a simple structure.",duration:"6–8 weeks",overview:"Applied projects integrate all disciplines and demonstrate your capability. These projects are exactly the types of problems you'll face in interviews and on job sites.",topics:["Site investigation and reporting","Integrated design: geotechnical + structural + drainage","Material specifications and procurement","Construction drawing set preparation","Sustainability: LEED, green building concepts","Environmental impact assessment basics"],
      resources: [
  { name: "Civil Engineering Projects", type: "free", url: "https://www.engineeringprojects.com/" },
  { name: "Site Work Tutorials", type: "free", url: "https://www.youtube.com/results?search_query=civil+site+execution" },
  { name: "Practical Civil Engineering Guide", type: "book", url: "https://www.amazon.in/" }
],
      projects:["Complete site survey and design a small retaining wall","Design a reinforced concrete slab with drawings","Prepare a full design report for a simple structure"],tips:"Present your projects clearly. The ability to explain technical work to non-technical stakeholders is rare and extremely valued."},
    {id:"r8",title:"Internship",desc:"Work on construction site or consulting firm.",duration:"3–6 months",overview:"Site experience is irreplaceable. The problems you encounter on a real construction site — soil that doesn't match the borehole logs, drawings that conflict, deliveries that don't arrive — are ones no textbook covers.",topics:["Reading and interpreting construction drawings","Supervising concrete pours and quality checks","Working with RFIs and submittals","As-built drawing preparation","Interacting with contractors and clients","Safety: site hazards, PPE, method statements"],
      resources: [
  { name: "Internshala", type: "free", url: "https://internshala.com/" },
  { name: "LinkedIn Jobs", type: "free", url: "https://www.linkedin.com/jobs/" },
  { name: "Indeed Jobs", type: "free", url: "https://www.indeed.com/" }
],
      projects:["Document a real structural element construction sequence","Prepare a site diary for one week","Write a technical report on an observed construction challenge"],tips:"Be curious, be helpful, and be the person who shows up early and asks questions. Internships are long job interviews."},
    {id:"r9",title:"Certifications",desc:"PMP, PE License preparation.",duration:"2–4 months",overview:"Professional certifications in civil engineering signal competency and open doors to senior roles. The PE license is the gold standard for licensed professional engineers in the USA.",topics:["FE (Fundamentals of Engineering) Exam — entry point to PE","PE Civil Examination — structural, geotechnical, or transportation","Project Management Professional (PMP)","LEED Green Associate","Autodesk Certified Professional: Civil 3D"],
      resources: [
  { name: "PMP Certification", type: "paid", url: "https://www.pmi.org/certifications/project-management-pmp" },
  { name: "Autodesk Civil Certification", type: "paid", url: "https://www.autodesk.com/certification" },
  { name: "Six Sigma Certification", type: "paid", url: "https://www.coursera.org/specializations/six-sigma" }
],
      projects:["Pass the FE Exam (first target)","Complete a capstone project per LEED guidelines","Document 36 months of supervised engineering experience for PE"],tips:"Start FE exam prep in your final year. It's manageable if you've kept up with coursework. Don't wait until after graduation."},
  ],
  ee: [
    {id:"r1",title:"Circuit Theory",desc:"KVL, KCL, Thevenin, Norton, AC/DC circuits.",duration:"4–6 weeks",overview:"Circuit theory is the language of electrical engineering. Every electrical and electronic system — from a simple LED circuit to a power grid — is analyzed using these fundamental laws.",topics:["KVL and KCL: node and mesh analysis","Thevenin and Norton equivalent circuits","Superposition and source transformation","AC circuits: phasors, impedance, power factor","Resonance: series and parallel RLC","Power: real, reactive, apparent power","Op-amp circuits: inverting, non-inverting, integrator"],
      resources: [
  { name: "All About Circuits", type: "free", url: "https://www.allaboutcircuits.com/textbook/" },
  { name: "NPTEL Circuit Theory", type: "free", url: "https://nptel.ac.in/courses/108106075" },
  { name: "Engineering Circuit Analysis (Hayt)", type: "book", url: "https://www.amazon.com/dp/0073380572" }
],
      projects:["Analyze a bridge rectifier circuit by hand + PSpice","Design and simulate a bandpass filter","Build a variable power supply on breadboard"],tips:"Simulate everything in LTSpice before building. It's free, powerful, and saves countless hours troubleshooting on the bench."},
    {id:"r2",title:"Electronics",desc:"Diodes, transistors, op-amps, amplifiers.",duration:"5–7 weeks",overview:"Electronics is where circuits become useful. From the diode that prevents reverse polarity to the transistor that amplifies a signal, these devices are the building blocks of everything electronic.",topics:["Diodes: rectification, clipping, clamping, zener","BJT: biasing, small-signal model, amplifier configurations","MOSFET: structure, operation, CMOS logic","Op-amp: ideal model, feedback, practical limitations","Amplifier classes: A, B, AB, D","Oscillators: Wien bridge, Colpitts, crystal","Power electronics: switching regulators, PWM"],
      resources: [
  { name: "Electronics Tutorials", type: "free", url: "https://www.electronics-tutorials.ws/" },
  { name: "Neso Academy Electronics", type: "free", url: "https://www.youtube.com/@nesoacademy" },
  { name: "The Art of Electronics", type: "book", url: "https://www.amazon.com/dp/0521809266" }
],
      projects:["Design a 3-stage BJT amplifier","Build a function generator with an op-amp","Simulate a switching power supply in LTSpice"],tips:"Don't skip BJTs just because MOSFETs dominate modern design. BJT understanding gives you deeper circuit intuition."},
    {id:"r3",title:"Digital Systems",desc:"Logic gates, flip-flops, FSMs, microcontrollers.",duration:"5–7 weeks",overview:"Digital systems underpin all modern computing and control electronics. From your smartphone processor to industrial controllers, digital logic design is everywhere.",topics:["Boolean algebra, minimization, Karnaugh maps","Combinational logic: mux, demux, adders, comparators","Sequential logic: latches, flip-flops, registers","Finite state machines: Moore and Mealy","VHDL/Verilog basics for FPGA programming","Microcontroller architecture: AVR, ARM Cortex","Interrupts, timers, UART, SPI, I2C"],
      resources: [
  { name: "Digital Logic NPTEL", type: "free", url: "https://nptel.ac.in/courses/106106094" },
  { name: "GeeksforGeeks Digital Logic", type: "free", url: "https://www.geeksforgeeks.org/digital-electronics-logic-design-tutorials/" },
  { name: "Digital Design by Morris Mano", type: "book", url: "https://www.amazon.com/dp/0134549899" },
  {name: "NandGame — Learn Logic by Building",type: "free",url: "https://nandgame.com/"}
],
      projects:["Implement a traffic light controller using FSM","Build a digital clock with 7-segment display","Program an Arduino sensor data logger"],tips:"FPGA experience is a significant differentiator. Even a cheap Xilinx Spartan board lets you do serious digital design work."},
    {id:"r4",title:"Power Systems",desc:"Generation, transmission, distribution, transformers.",duration:"6–7 weeks",overview:"Power systems are the infrastructure of modern civilization. Power engineers design and maintain the grids that deliver electricity to everyone. With the global energy transition, power systems skills are more in demand than ever.",topics:["Power system structure: generation to consumer","Transformers: equivalent circuit, per-unit system","Transmission lines: parameters, short/medium/long line","Load flow analysis: Gauss-Seidel, Newton-Raphson","Fault analysis: symmetrical and unsymmetrical","Power system stability: transient, steady-state","Protective relaying: overcurrent, distance, differential","Renewable integration: solar, wind grid connection"],
      resources: [
  { name: "Power Systems NPTEL", type: "free", url: "https://nptel.ac.in/courses/108102047" },
  { name: "Electrical4U Power Systems", type: "free", url: "https://www.electrical4u.com/" },
  { name: "Power System Engineering Book", type: "book", url: "https://www.amazon.com/dp/0073380661" }
],
      projects:["Load flow study for a 5-bus system","Fault level calculation for a substation","Model a solar PV grid connection in PowerWorld"],tips:"Learn per-unit normalization well — it's used universally in power systems and confuses many students initially."},
    {id:"r5",title:"Control Systems",desc:"Feedback, Laplace, PID controllers, MATLAB/Simulink.",duration:"6–8 weeks",overview:"Control systems engineering is behind every automatic system — from a cruise control in a car to an industrial robot arm. Modern control theory is increasingly digital and uses state-space methods.",topics:["Laplace transform and transfer functions","Block diagram algebra and signal flow graphs","Stability: Routh-Hurwitz, root locus","Frequency response: Bode plots, Nyquist criterion","PID controllers: tuning methods","State-space representation","Digital control: z-transform, sampled data","MATLAB Control Systems Toolbox"],
      resources: [
  { name: "Control Systems NPTEL", type: "free", url: "https://nptel.ac.in/courses/108102044" },
  { name: "MATLAB Simulink Tutorials", type: "free", url: "https://www.mathworks.com/learn/tutorials/simulink-onramp.html" },
  { name: "Control Systems Engineering (Nise)", type: "book", url: "https://www.amazon.com/dp/1118170515" }
],
      projects:["Design and tune a PID controller for a DC motor","Stability analysis using root locus in MATLAB","Simulate a cruise control system in Simulink"],tips:"Brian Douglas's YouTube channel is the best control systems resource on the internet. Watch it alongside your textbook."},
    {id:"r6",title:"Signal Processing",desc:"Fourier transform, filters, DSP basics.",duration:"4–6 weeks",overview:"Signal processing is the foundation of communications, audio, medical imaging, and radar. DSP skills are essential for communications engineers, audio engineers, and anyone working with sensor data.",topics:["Continuous-time signals: Fourier series and transform","Sampling theorem and aliasing","Discrete-time signals: DFT, FFT","FIR and IIR filter design","Filter specifications: passband, stopband, ripple","Power spectral density and correlation","Practical DSP with MATLAB or Python (SciPy)","Applications: audio processing, image filtering"],
      resources: [
  { name: "DSP NPTEL Course", type: "free", url: "https://nptel.ac.in/courses/117102060" },
  { name: "Signals & Systems YouTube", type: "free", url: "https://www.youtube.com/results?search_query=signals+and+systems" },
  { name: "Oppenheim DSP Book", type: "book", url: "https://www.amazon.com/dp/0133942899" }
],
      projects:["Design a low-pass filter and analyze frequency response","Implement an FFT-based spectrum analyzer in Python","Audio noise removal using FIR filter"],tips:"Visualize everything in the frequency domain. The ability to think simultaneously in time and frequency is the hallmark of a skilled DSP engineer."},
    {id:"r7",title:"Embedded Projects",desc:"Arduino/Raspberry Pi projects, PCB design.",duration:"6–10 weeks",overview:"Embedded systems are everywhere — from medical devices to smart appliances. Practical hardware experience with microcontrollers and PCB design is highly valued and differentiating.",topics:["Arduino: GPIO, sensors, actuators, serial comms","Raspberry Pi: Linux, Python GPIO, camera","Sensor interfacing: temperature, IMU, ADC","Real-time operating systems (RTOS) basics","PCB design with KiCad: schematic to layout","Design rule check (DRC) and Gerber export","PCB fabrication: JLCPCB, PCBWay","Firmware development: C for ARM Cortex-M"],
      resources: [
  { name: "Arduino Official", type: "free", url: "https://www.arduino.cc/en/Tutorial/HomePage" },
  { name: "Raspberry Pi Projects", type: "free", url: "https://projects.raspberrypi.org/en" },
  { name: "PCB Design (KiCad)", type: "free", url: "https://www.kicad.org/" }
],
      projects:["Design and order your first custom PCB","Build an IoT weather station with dashboard","Create a motor controller with PID feedback"],tips:"Order your first PCB as soon as possible — it's surprisingly affordable (~$5 for 5 boards from JLCPCB) and the experience is invaluable."},
    {id:"r8",title:"Internship",desc:"Power utility, electronics firm, or startup.",duration:"3–6 months",overview:"Industry experience bridges the gap between simulation and reality. Real electrical systems have harmonics, ground loops, EMI, and safety concerns that coursework doesn't fully prepare you for.",topics:["Reading electrical schematics and panel schedules","Safety: arc flash, lockout/tagout, NEC/IEC standards","Using oscilloscopes, multimeters, power analyzers","Troubleshooting real equipment","Industrial communication protocols: Modbus, PROFIBUS","Power quality analysis and reporting"],
      resources: [
  { name: "Internshala", type: "free", url: "https://internshala.com/" },
  { name: "LinkedIn Jobs", type: "free", url: "https://www.linkedin.com/jobs/" },
  { name: "Indeed Jobs", type: "free", url: "https://www.indeed.com/" }
],
      projects:["Document a power quality issue and remediation","Reverse-engineer a circuit from a PCB","Write a technical report on an electrical system audit"],tips:"Prioritize internships where you touch real equipment. Software simulation experience from school; hardware intuition from industry."},
    {id:"r9",title:"Certifications",desc:"CEM, Cisco CCNA, LabVIEW Associate.",duration:"1–3 months",overview:"EE certifications span energy management, networking, and instrumentation. The right certification depends heavily on your chosen specialization.",topics:["Certified Energy Manager (CEM) — energy efficiency","LabVIEW Certified Associate Developer (CLAD)","Cisco CCNA for network-connected systems","PE License (Professional Engineer) — ultimate credential","NABCEP Solar PV certification — renewables","IPC Certified PCB Designer — electronics manufacturing"],
      resources: [
  { name: "Cisco CCNA Certification", type: "paid", url: "https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html" },
  { name: "LabVIEW Certification", type: "paid", url: "https://www.ni.com/en/shop/services/education-services/certification-program.html" },
  { name: "Certified Energy Manager (CEM)", type: "paid", url: "https://www.aeecenter.org/certification/certified-energy-manager/" }
],
      projects:["Pass LabVIEW Associate Developer exam","Complete a comprehensive energy audit project","Build a complete metering and monitoring system"],tips:"Specialization drives certification choice. Energy? Go CEM. Embedded/industrial? CLAD. Networking/IoT? CCNA. Pick your direction first."},
  ],
};

// ═══════════════════════════════════════════════════════════════
// DOMAINS DATA
// ═══════════════════════════════════════════════════════════════
const DOMAINS = [
  { id:"cs",    icon:"💻", name:"Computer Engineering",   desc:"Software development, systems design, algorithms, and computer architecture.", skills:["C/C++","Data Structures","OS","Networks","Algorithms","DBMS"], tools:["VS Code","Git","Linux","Docker"], careers:["Software Engineer","Systems Architect","Backend Developer","DevOps"], future:"AI integration, quantum computing, edge computing.", color:"#6366f1" },
  { id:"ai",    icon:"🤖", name:"AI & Data Science",      desc:"Machine learning, deep learning, data analysis, and intelligent systems.", skills:["Python","Statistics","ML","Deep Learning","SQL","Visualization"], tools:["TensorFlow","PyTorch","Jupyter","Pandas","Scikit-learn"], careers:["ML Engineer","Data Scientist","AI Researcher","NLP Engineer"], future:"LLMs, autonomous systems, edge AI, generative models.", color:"#a78bfa" },
  { id:"mech",  icon:"⚙️", name:"Mechanical Engineering", desc:"Design, manufacturing, thermodynamics, and materials science.", skills:["CAD","Thermodynamics","Fluid Mechanics","Manufacturing","Statics"], tools:["AutoCAD","SolidWorks","ANSYS","MATLAB"], careers:["Design Engineer","Manufacturing Engineer","R&D Engineer","Project Manager"], future:"Robotics, additive manufacturing, smart materials.", color:"#fb923c" },
  { id:"civil", icon:"🏗️", name:"Civil Engineering",       desc:"Infrastructure design, structural analysis, and construction management.", skills:["Structural Analysis","AutoCAD","Surveying","Soil Mechanics","Hydraulics"], tools:["AutoCAD Civil 3D","STAAD.Pro","ETABS","Revit"], careers:["Structural Engineer","Site Engineer","Urban Planner","Project Manager"], future:"Smart cities, sustainable infrastructure, BIM.", color:"#10d9a0" },
  { id:"ee",    icon:"⚡", name:"Electrical Engineering",  desc:"Power systems, electronics, control systems, and signal processing.", skills:["Circuit Theory","Power Systems","Control Systems","Electronics","Signal Processing"], tools:["MATLAB/Simulink","PSpice","LabVIEW","Eagle PCB"], careers:["Power Engineer","Embedded Systems","Control Engineer","RF Engineer"], future:"Renewable energy, EVs, smart grids, IoT.", color:"#fbbf24" },
  { id:"web",   icon:"🌐", name:"Web Development",         desc:"Frontend, backend, full-stack development and modern web technologies.", skills:["HTML/CSS","JavaScript","React","Node.js","SQL/NoSQL","REST APIs"], tools:["VS Code","Git","Figma","Postman","Docker"], careers:["Frontend Dev","Backend Dev","Full Stack Dev","UI/UX Engineer"], future:"WebAssembly, edge computing, Web3, AR/VR web.", color:"#34d399" },
];

const ROADMAPS = {};
Object.entries(ROADMAP_DETAILS).forEach(([k,v]) => { ROADMAPS[k] = v; });

const CERT_SUGGESTIONS = {
  cs:   ["AWS Cloud Practitioner","Google Associate Cloud Engineer","RHCSA","CompTIA Security+"],
  ai:   ["TensorFlow Developer Certificate","AWS ML Specialty","IBM Data Science","Coursera ML Specialization"],
  mech: ["SolidWorks CSWA","Six Sigma Green Belt","Certified Manufacturing Engineer","ANSYS Associate"],
  civil:["Project Management Professional (PMP)","Autodesk Certified Professional","LEED Green Associate"],
  ee:   ["Certified Energy Manager (CEM)","Cisco CCNA","NI LabVIEW Associate","PE License Prep"],
  web:  ["Meta Front-End Developer","Google UX Design","AWS Developer Associate","MongoDB Associate"],
};

// ═══════════════════════════════════════════════════════════════
// STORAGE HELPERS
// ═══════════════════════════════════════════════════════════════
const LS = {
  get: (k, def) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch { return def; } },
  set: (k, v)   => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

const ADMIN_SEED = {
  id:"admin", name:"Administrator", email:"admin@careerpath.com",
  password:"admin123", role:"admin", edu:"—", branch:"—",
  joinedAt:"2024-01-01", status:"active",
};

const getUsers = () => {
  const list = LS.get("cp_users", []);
  if (!list.find(u => u.id === "admin")) { list.unshift(ADMIN_SEED); LS.set("cp_users", list); }
  return list;
};
const saveUsers = (list) => LS.set("cp_users", list);
const uKey = (uid, s) => `cp_${uid}_${s}`;

// ═══════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [session, setSession]   = useState(() => LS.get("cp_session", null));
  const [page, setPage]         = useState("dashboard");
  const [selDomain, setSelDomain] = useState(null);

  const uid = session?.id;
  const [certs,    setCerts]    = useState(() => uid ? LS.get(uKey(uid,"certs"),    []) : []);
  const [progress, setProgress] = useState(() => uid ? LS.get(uKey(uid,"progress"), {}) : {});

  useEffect(() => { if (uid) LS.set(uKey(uid,"certs"),    certs);    }, [certs,    uid]);
  useEffect(() => { if (uid) LS.set(uKey(uid,"progress"), progress); }, [progress, uid]);
  useEffect(() => { LS.set("cp_session", session); }, [session]);

  const login = (user) => {
    setSession(user); setPage("dashboard");
    setCerts(LS.get(uKey(user.id,"certs"), []));
    setProgress(LS.get(uKey(user.id,"progress"), {}));
  };
  const logout = () => { setSession(null); setCerts([]); setProgress({}); setPage("dashboard"); };

  const toggleStep = (domainId, stepId) => {
    setProgress(prev => {
      const done = prev[domainId] || [];
      const next = done.includes(stepId) ? done.filter(s=>s!==stepId) : [...done, stepId];
      return { ...prev, [domainId]: next };
    });
  };
  const addCert    = cert => setCerts(p => [...p, { ...cert, id: Date.now() }]);
  const removeCert = id   => setCerts(p => p.filter(c => c.id !== id));
  const updateSession = (updated) => {
    const users = getUsers();
    const idx = users.findIndex(u => u.id === updated.id);
    if (idx !== -1) { users[idx] = { ...users[idx], ...updated }; saveUsers(users); }
    setSession(updated);
  };

  if (!session) return <><style>{STYLES}</style><AuthPage onLogin={login} /></>;
  const isAdmin = session.role === "admin";

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        <Sidebar page={page} setPage={setPage} user={session} onLogout={logout} isAdmin={isAdmin} />
        <main className="main" key={page}>
          {page==="dashboard"      && <Dashboard user={session} certs={certs} progress={progress} setPage={setPage} />}
          {page==="domains"        && <Domains setPage={setPage} setSelDomain={setSelDomain} progress={progress} />}
          {page==="domain-detail"  && selDomain && <DomainDetail domain={selDomain} setPage={setPage} progress={progress} toggleStep={toggleStep} />}
          {page==="roadmap"        && <RoadmapPage progress={progress} toggleStep={toggleStep} />}
          {page==="certifications" && <CertPage certs={certs} addCert={addCert} removeCert={removeCert} user={session} />}
          {page==="profile"        && <ProfilePage user={session} setUser={updateSession} />}
          {page==="admin"          && (isAdmin ? <AdminPanel /> : <div className="card"><div className="empty-state"><div className="e-icon">🚫</div><p>Access denied.</p></div></div>)}
        </main>
      </div>
    </>
  );
}

// ═══════════════════════════════════════════════════════════════
// AUTH PAGE
// ═══════════════════════════════════════════════════════════════
function AuthPage({ onLogin }) {
  const [tab,  setTab]  = useState("login");
  const [form, setForm] = useState({ name:"", email:"", password:"", edu:"B.Tech", branch:"Computer Engineering" });
  const [err,  setErr]  = useState("");
  const [ok,   setOk]   = useState("");

  useEffect(() => { getUsers(); }, []);
  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const doLogin = () => {
    setErr(""); setOk("");
    if (!form.email || !form.password) { setErr("Email and password are required."); return; }
    const users = getUsers();
    const user  = users.find(u => u.email.toLowerCase() === form.email.toLowerCase());
    if (!user) { setErr("No account found with this email."); return; }
    if (user.password !== form.password) { setErr("Incorrect password."); return; }
    if (user.status === "blocked") { setErr("Your account has been blocked. Contact admin."); return; }
    onLogin(user);
  };

  const doRegister = () => {
    setErr(""); setOk("");
    if (!form.name || !form.email || !form.password) { setErr("All fields are required."); return; }
    if (form.password.length < 6) { setErr("Password must be at least 6 characters."); return; }
    const users = getUsers();
    if (users.find(u => u.email.toLowerCase() === form.email.toLowerCase())) { setErr("An account with this email already exists."); return; }
    const newUser = {
      id: "u_" + Date.now(), name: form.name.trim(), email: form.email.toLowerCase(),
      password: form.password, edu: form.edu, branch: form.branch,
      role: "user", joinedAt: new Date().toISOString().split("T")[0], status: "active",
    };
    saveUsers([...users, newUser]);
    setOk("✅ Account created! You can now log in.");
    setTab("login");
    setForm(f => ({ ...f, name:"", password:"" }));
  };

  return (
    <div className="auth-wrap">
      <div className="auth-grid">
        <div className="auth-left">
          <div className="auth-brand">Career<span>Path</span></div>
          <div className="auth-tagline">Your intelligent career guidance platform for engineering students. Map your journey, track your progress, earn your future.</div>
          <div className="auth-features">
            {[
              {icon:"🗺️", title:"Domain Roadmaps", text:"Step-by-step learning paths for 6 engineering domains"},
              {icon:"📊", title:"Progress Tracking", text:"Visualize your learning journey with real-time dashboards"},
              {icon:"📜", title:"Certification Tracker", text:"Log and manage your professional certifications"},
            ].map(f => (
              <div key={f.title} className="auth-feat">
                <span className="feat-icon">{f.icon}</span>
                <div><div className="feat-title">{f.title}</div><div className="feat-text">{f.text}</div></div>
              </div>
            ))}
          </div>
        </div>
        <div className="auth-right">
          <div className="auth-logo">Career<span>Path</span></div>
          <div className="auth-welcome">{tab === "login" ? "Welcome back 👋" : "Join today 🚀"}</div>
          <div className="auth-sub">{tab === "login" ? "Sign in to continue your journey" : "Create your free account"}</div>
          <div className="auth-tabs">
            <button className={`auth-tab ${tab==="login"?"active":""}`} onClick={()=>{setTab("login");setErr("");}}>Sign In</button>
            <button className={`auth-tab ${tab==="register"?"active":""}`} onClick={()=>{setTab("register");setErr("");}}>Register</button>
          </div>
          {err && <div className="alert alert-err">⚠️ {err}</div>}
          {ok  && <div className="alert alert-ok">{ok}</div>}
          {tab==="register" && (
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className="form-input" name="name" placeholder="John Doe" value={form.name} onChange={handle} />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input className="form-input" name="email" type="email" placeholder="you@email.com" value={form.email} onChange={handle} />
          </div>
          <div className="form-group">
            <label className="form-label">Password *</label>
            <input className="form-input" name="password" type="password" placeholder="••••••••" value={form.password} onChange={handle} />
          </div>
          {tab==="register" && (
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Education</label>
                <select className="form-select" name="edu" value={form.edu} onChange={handle}>
                  <option>B.Tech</option><option>Diploma</option><option>M.Tech</option><option>B.E.</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Branch</label>
                <select className="form-select" name="branch" value={form.branch} onChange={handle}>
                  {DOMAINS.map(d=><option key={d.id}>{d.name}</option>)}
                </select>
              </div>
            </div>
          )}
          <button className="btn btn-primary" onClick={tab==="login"?doLogin:doRegister}>
            {tab==="login" ? "→  Sign In" : "→  Create Account"}
          </button>
          {tab==="login" && (
            <div style={{marginTop:14,padding:"10px 14px",background:"rgba(99,102,241,.07)",borderRadius:10,fontSize:".76rem",color:"var(--muted)",border:"1px solid var(--border)"}}>
              <strong style={{color:"var(--accent4)"}}>Demo Admin:</strong> admin@careerpath.com / admin123
            </div>
          )}
          <div style={{textAlign:"center",marginTop:14,color:"var(--muted)",fontSize:".84rem"}}>
            {tab==="login"?"No account? ":"Already registered? "}
            <span style={{color:"var(--accent)",cursor:"pointer",fontWeight:600}} onClick={()=>{setTab(tab==="login"?"register":"login");setErr("");}}>
              {tab==="login"?"Register here →":"Sign in →"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// SIDEBAR
// ═══════════════════════════════════════════════════════════════
function Sidebar({ page, setPage, user, onLogout, isAdmin }) {
  const items = [
    {id:"dashboard",      icon:"📊", label:"Dashboard"},
    {id:"domains",        icon:"🏢", label:"Career Domains"},
    {id:"roadmap",        icon:"🗺️", label:"Roadmaps"},
    {id:"certifications", icon:"📜", label:"Certifications"},
    {id:"profile",        icon:"👤", label:"Profile"},
  ];
  const isActive = id => page===id || (page==="domain-detail"&&id==="domains");
  const initials = user.name.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-text">
          <div className="logo-icon">🎯</div>
          <div className="logo-name">Career<span>Path</span></div>
        </div>
        {isAdmin && <div className="logo-role">Admin Console</div>}
      </div>
      <nav className="nav">
        <div className="nav-section">Navigation</div>
        {items.map(i => (
          <button key={i.id} className={`nav-item ${isActive(i.id)?"active":""}`} onClick={()=>setPage(i.id)}>
            <span className="nav-icon">{i.icon}</span>{i.label}
          </button>
        ))}
        {isAdmin && <>
          <div className="nav-section" style={{marginTop:10}}>Administration</div>
          <button className={`nav-item ${page==="admin"?"admin-active":""}`} onClick={()=>setPage("admin")}>
            <span className="nav-icon">🛡️</span>Admin Panel<span className="admin-badge">ADMIN</span>
          </button>
        </>}
      </nav>
      <div className="sidebar-user">
        <div className="user-avatar">{initials}</div>
        <div style={{flex:1,minWidth:0}}>
          <div className="user-name" style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user.name}</div>
          <div className="user-role">{user.role==="admin"?"Administrator":`${user.edu || "Student"}`}</div>
        </div>
        <button className="logout-btn" onClick={onLogout}>↩</button>
      </div>
    </aside>
  );
}

// ═══════════════════════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════════════════════
function Dashboard({ user, certs, progress, setPage }) {
  const totalSteps  = Object.values(ROADMAPS).reduce((a,r)=>a+r.length,0);
  const doneSteps   = Object.values(progress).reduce((a,s)=>a+s.length,0);
  const doneCerts   = certs.filter(c=>c.status==="completed").length;
  const overallPct  = Math.round((doneSteps/totalSteps)*100);
  const activeDomains = DOMAINS.map(d=>{
    const done  = (progress[d.id]||[]).length;
    const total = ROADMAPS[d.id]?.length||1;
    return {...d, done, total, pct:Math.round((done/total)*100)};
  }).filter(d=>d.done>0).sort((a,b)=>b.pct-a.pct);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Welcome back, {user.name.split(" ")[0]} 👋</div>
        <div className="page-sub">Here's your learning progress at a glance.</div>
      </div>
      <div className="stat-grid">
        <div className="stat-card acc">
          <div className="stat-value text-accent">{doneSteps}</div>
          <div className="stat-label">Steps Completed</div>
          <div className="stat-trend">of {totalSteps} total</div>
        </div>
        <div className="stat-card grn">
          <div className="stat-value text-green">{doneCerts}</div>
          <div className="stat-label">Certifications Earned</div>
          <div className="stat-trend">{certs.length} total tracked</div>
        </div>
        <div className="stat-card org">
          <div className="stat-value" style={{color:"var(--accent4)"}}>{activeDomains.length}</div>
          <div className="stat-label">Active Domains</div>
          <div className="stat-trend">of {DOMAINS.length} available</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{overallPct}%</div>
          <div className="stat-label">Overall Progress</div>
          <div style={{marginTop:10}}><div className="progress-bar"><div className="progress-fill" style={{width:overallPct+"%"}} /></div></div>
        </div>
      </div>

      {activeDomains.length > 0 ? (
        <div className="mb-3">
          <div className="section-title">🗺️ Active Roadmaps</div>
          <div className="card">
            {activeDomains.map((d,i) => (
              <div key={d.id} style={{marginBottom: i<activeDomains.length-1?18:0}}>
                <div className="progress-label">
                  <span style={{display:"flex",alignItems:"center",gap:7}}>{d.icon} <strong>{d.name}</strong></span>
                  <span className="progress-pct">{d.done}/{d.total} · {d.pct}%</span>
                </div>
                <div className="progress-bar"><div className="progress-fill" style={{width:d.pct+"%"}} /></div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="card mb-3">
          <div className="empty-state">
            <div className="e-icon">🗺️</div>
            <p>No roadmap progress yet.<br/>
              <span className="text-accent" style={{cursor:"pointer",fontWeight:600}} onClick={()=>setPage("domains")}>
                Explore career domains →
              </span>
            </p>
          </div>
        </div>
      )}

      {certs.length > 0 && (
        <div className="mb-3">
          <div className="section-title">📜 Recent Certifications</div>
          <div className="cert-list">
            {certs.slice(-3).reverse().map(c=>(
              <div key={c.id} className="cert-item">
                <div className="cert-icon">📜</div>
                <div style={{flex:1}}><div className="cert-name">{c.name}</div><div className="cert-meta">{c.provider}{c.date?` • ${c.date}`:""}</div></div>
                <div className={`cert-badge ${c.status}`}>{c.status}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card">
        <div className="section-title">⚡ Quick Actions</div>
        <div className="flex gap-2" style={{flexWrap:"wrap"}}>
          {[
            {label:"Explore Domains", page:"domains"},
            {label:"View Roadmap", page:"roadmap"},
            {label:"Add Certification", page:"certifications"},
            {label:"Edit Profile", page:"profile"},
          ].map(a=>(
            <button key={a.label} className="btn btn-ghost btn-sm" onClick={()=>setPage(a.page)}>{a.label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// DOMAINS
// ═══════════════════════════════════════════════════════════════
function Domains({ setPage, setSelDomain, progress }) {
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Career Domains</div>
        <div className="page-sub">Choose a domain to explore skills, tools, and your personalized roadmap.</div>
      </div>
      <div className="card-grid">
        {DOMAINS.map(d => {
          const done = (progress[d.id]||[]).length;
          const total = ROADMAPS[d.id]?.length||1;
          const pct = Math.round((done/total)*100);
          return (
            <div key={d.id} className="domain-card" onClick={()=>{setSelDomain(d);setPage("domain-detail");}}>
              <div className="domain-card-header">
                <div className="domain-icon-wrap" style={{background:`linear-gradient(135deg, ${d.color}22, ${d.color}11)`, borderColor:`${d.color}30`}}>
                  {d.icon}
                </div>
                <span className="domain-arrow">↗</span>
              </div>
              <div className="domain-name">{d.name}</div>
              <div className="domain-desc">{d.desc}</div>
              {done > 0 && (
                <div style={{marginTop:14}}>
                  <div className="progress-label"><span style={{fontSize:".74rem"}}>Progress</span><span className="progress-pct" style={{fontSize:".74rem"}}>{pct}%</span></div>
                  <div className="progress-bar"><div className="progress-fill" style={{width:pct+"%", background:`linear-gradient(90deg, ${d.color}, ${d.color}99)`}} /></div>
                </div>
              )}
              <div className="domain-footer">
                <div className="domain-tag" style={{background:`${d.color}18`, color:d.color, borderColor:`${d.color}30`}}>
                  {total} steps
                </div>
                <div className="domain-steps">{d.skills.length} skills to master</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// DOMAIN DETAIL
// ═══════════════════════════════════════════════════════════════
function DomainDetail({ domain, setPage, progress, toggleStep }) {
  const [stepDetail, setStepDetail] = useState(null);
  const steps = ROADMAPS[domain.id]||[];
  const done  = progress[domain.id]||[];
  const pct   = Math.round((done.length/steps.length)*100);

  return (
    <div>
      <button className="btn btn-ghost btn-sm mb-3" onClick={()=>setPage("domains")}>← Back to Domains</button>
      <div className="domain-detail-hero">
        <div className="hero-icon-big">{domain.icon}</div>
        <div className="page-title">{domain.name}</div>
        <div className="page-sub" style={{marginBottom:16}}>{domain.desc}</div>
        <div className="progress-label" style={{marginBottom:8}}>
          <span style={{fontWeight:600}}>Roadmap Progress</span>
          <span className="progress-pct">{done.length}/{steps.length} steps · {pct}%</span>
        </div>
        <div className="progress-bar" style={{height:8}}><div className="progress-fill" style={{width:pct+"%"}} /></div>
      </div>

      <div className="two-col" style={{marginBottom:20}}>
        <div>
          <div className="card mb-2">
            <div className="section-title">🛠 Required Skills</div>
            <div className="chip-wrap">{domain.skills.map(s=><span key={s} className="chip">{s}</span>)}</div>
          </div>
          <div className="card mb-2">
            <div className="section-title">🔧 Tools & Technologies</div>
            <div className="chip-wrap">{domain.tools.map(t=><span key={t} className="chip green">{t}</span>)}</div>
          </div>
          <div className="card mb-2">
            <div className="section-title">💼 Career Opportunities</div>
            <div className="chip-wrap">{domain.careers.map(c=><span key={c} className="chip purple">{c}</span>)}</div>
          </div>
          <div className="card">
            <div className="section-title">🔮 Future Scope</div>
            <div className="text-sm" style={{color:"var(--text2)",lineHeight:1.7}}>{domain.future}</div>
          </div>
        </div>
        <div>
          <div className="section-title">🗺️ Learning Roadmap</div>
          <div className="roadmap-steps">
            {steps.map((s,i) => {
              const checked = done.includes(s.id);
              return (
                <div key={s.id} className={`step-item ${checked?"done":""}`}>
                  <div className={`step-num ${checked?"checked":""}`} onClick={e=>{e.stopPropagation();toggleStep(domain.id,s.id);}}>{checked?"✓":i+1}</div>
                  <div className="step-content">
                    <div className="step-title" style={{textDecoration:checked?"line-through":"none",opacity:checked?.65:1}}>{s.title}</div>
                    <div className="step-desc">{s.desc}</div>
                    <button className="step-expand-btn" onClick={()=>setStepDetail(s)}>📖 View Details</button>
                  </div>
                  {checked && <span className="step-done-badge">✓ Done</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="section-title">📜 Suggested Certifications</div>
        <div className="chip-wrap">{(CERT_SUGGESTIONS[domain.id]||[]).map(c=><span key={c} className="chip orange">{c}</span>)}</div>
      </div>

      {stepDetail && (
        <StepDetailModal step={stepDetail} domain={domain} stepIndex={steps.findIndex(s=>s.id===stepDetail.id)} onClose={()=>setStepDetail(null)} checked={done.includes(stepDetail.id)} onToggle={()=>toggleStep(domain.id,stepDetail.id)} />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// STEP DETAIL MODAL
// ═══════════════════════════════════════════════════════════════
function StepDetailModal({ step, domain, stepIndex, onClose, checked, onToggle }) {
  const detail = ROADMAP_DETAILS[domain.id]?.find(s=>s.id===step.id) || step;
  return (
    <div className="overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal modal-wide">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:22}}>
          <div className="step-modal-header" style={{margin:0,flex:1}}>
            <div className="step-modal-num">{stepIndex+1}</div>
            <div>
              <div className="step-modal-title">{step.title}</div>
              <div className="step-modal-domain">{domain.icon} {domain.name} — Step {stepIndex+1} of {ROADMAPS[domain.id]?.length}</div>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose} style={{marginLeft:16,flexShrink:0}}>✕ Close</button>
        </div>

        {detail.duration && (
          <div className="duration-badge">⏱ Estimated: {detail.duration}</div>
        )}

        {detail.overview && (
          <div className="step-detail-section">
            <div className="step-detail-label">Overview</div>
            <div className="step-detail-text">{detail.overview}</div>
          </div>
        )}

        {detail.topics && (
          <div className="step-detail-section">
            <div className="step-detail-label">Topics to Cover</div>
            <div className="step-detail-list">
              {detail.topics.map((t,i) => (
                <div key={i} className="step-detail-item">
                  <div className="step-detail-dot" />
                  <span style={{color:"var(--text2)",fontSize:".86rem"}}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {detail.resources && (
          <div className="step-detail-section">
            <div className="step-detail-label">Learning Resources</div>
            {detail.resources.map((r, i) => (
  <a
    key={i}
    href={r.url}
    target="_blank"
    rel="noopener noreferrer"
    className="resource-link"
  >
    <span style={{flex:1}}>{r.name}</span>
    <span className={`resource-type ${r.type}`}>{r.type}</span>
  </a>
))}
          </div>
        )}

        {detail.projects && (
          <div className="step-detail-section">
            <div className="step-detail-label">Practice Projects</div>
            <div className="step-detail-list">
              {detail.projects.map((p,i) => (
                <div key={i} className="step-detail-item">
                  <span style={{color:"var(--accent4)",flexShrink:0}}>⚡</span>
                  <span style={{color:"var(--text2)",fontSize:".86rem"}}>{p}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {detail.tips && (
          <div style={{padding:"14px 16px",background:"rgba(99,102,241,.08)",border:"1px solid rgba(99,102,241,.2)",borderRadius:12,marginBottom:20}}>
            <div style={{fontSize:".72rem",fontWeight:700,letterSpacing:"1.5px",textTransform:"uppercase",color:"var(--accent)",marginBottom:6}}>💡 Pro Tip</div>
            <div style={{fontSize:".87rem",color:"var(--text2)",lineHeight:1.7}}>{detail.tips}</div>
          </div>
        )}

        <div className="flex gap-2">
          <button className={`btn ${checked?"btn-danger":"btn-success"} btn-sm`} style={{flex:1}} onClick={()=>{onToggle();onClose();}}>
            {checked ? "✕ Mark as Incomplete" : "✓ Mark as Complete"}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ROADMAP PAGE
// ═══════════════════════════════════════════════════════════════
function RoadmapPage({ progress, toggleStep }) {
  const [active, setActive] = useState(DOMAINS[0].id);
  const [stepDetail, setStepDetail] = useState(null);
  const domain = DOMAINS.find(d=>d.id===active);
  const steps  = ROADMAPS[active]||[];
  const done   = progress[active]||[];
  const pct    = Math.round((done.length/steps.length)*100);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Learning Roadmaps 🗺️</div>
        <div className="page-sub">Step-by-step paths for each engineering career domain. Click any step to see full details.</div>
      </div>
      <div className="roadmap-tabs">
        {DOMAINS.map(d => {
          const dp = progress[d.id]||[];
          const dt = ROADMAPS[d.id]?.length||1;
          const isActive = active===d.id;
          return (
            <button key={d.id} className={`roadmap-tab ${isActive?"active":""}`} onClick={()=>setActive(d.id)}>
              {d.icon} {d.name.split(" ")[0]}
              {dp.length>0 && <span style={{fontSize:".7rem",opacity:.8}}>({Math.round((dp.length/dt)*100)}%)</span>}
            </button>
          );
        })}
      </div>

      <div className="card mb-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="section-title" style={{margin:0}}>{domain.icon} {domain.name}</div>
            <div className="text-sm text-muted" style={{marginTop:4}}>{domain.desc}</div>
          </div>
          <div style={{textAlign:"right",flexShrink:0}}>
            <div style={{fontSize:"1.5rem",fontWeight:800,color:"var(--accent2)",fontFamily:"var(--font-head)"}}>{pct}%</div>
            <div className="text-sm text-muted">{done.length}/{steps.length} steps</div>
          </div>
        </div>
        <div style={{marginTop:16}}>
          <div className="progress-bar" style={{height:8}}><div className="progress-fill" style={{width:pct+"%"}} /></div>
        </div>
      </div>

      <div className="roadmap-steps">
        {steps.map((s,i) => {
          const checked = done.includes(s.id);
          return (
            <div key={s.id} className={`step-item ${checked?"done":""}`} onClick={()=>setStepDetail(s)}>
              <div className={`step-num ${checked?"checked":""}`} onClick={e=>{e.stopPropagation();toggleStep(active,s.id);}}>{checked?"✓":i+1}</div>
              <div className="step-content">
                <div className="step-title" style={{textDecoration:checked?"line-through":"none",opacity:checked?.6:1}}>{s.title}</div>
                <div className="step-desc">{s.desc}</div>
                {ROADMAP_DETAILS[active]?.find(r=>r.id===s.id)?.duration && (
                  <span style={{fontSize:".72rem",color:"var(--muted)",marginTop:4,display:"inline-block"}}>⏱ {ROADMAP_DETAILS[active]?.find(r=>r.id===s.id)?.duration}</span>
                )}
              </div>
              {checked
                ? <span className="step-done-badge">✓ Done</span>
                : <span style={{color:"var(--muted)",fontSize:".8rem",flexShrink:0}}>→ Details</span>
              }
            </div>
          );
        })}
      </div>

      {stepDetail && (
        <StepDetailModal step={stepDetail} domain={domain} stepIndex={steps.findIndex(s=>s.id===stepDetail.id)} onClose={()=>setStepDetail(null)} checked={done.includes(stepDetail.id)} onToggle={()=>toggleStep(active,stepDetail.id)} />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// CERTIFICATIONS
// ═══════════════════════════════════════════════════════════════
function CertPage({ certs, addCert, removeCert, user }) {
  const [modal,  setModal]  = useState(false);
  const [form,   setForm]   = useState({name:"",provider:"",date:"",status:"completed",domain:""});
  const [filter, setFilter] = useState("all");
  const [ok,     setOk]     = useState(false);
  const handle = e => setForm(f=>({...f,[e.target.name]:e.target.value}));
  const submit = () => {
    if (!form.name||!form.provider) return;
    addCert(form);
    setForm({name:"",provider:"",date:"",status:"completed",domain:""});
    setModal(false); setOk(true); setTimeout(()=>setOk(false),2500);
  };
  const shown = filter==="all"?certs:certs.filter(c=>c.status===filter);
  const userDomain = DOMAINS.find(d=>d.name===user.branch);
  const suggestions = userDomain?CERT_SUGGESTIONS[userDomain.id]||[]:[];

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="page-header" style={{marginBottom:0}}>
          <div className="page-title">Certifications 📜</div>
          <div className="page-sub">Track your professional development and certifications.</div>
        </div>
        <button className="btn btn-success" onClick={()=>setModal(true)}>+ Add Certificate</button>
      </div>
      {ok && <div className="alert alert-ok">✅ Certification added successfully!</div>}
      <div className="flex gap-2 mb-3" style={{flexWrap:"wrap"}}>
        {["all","completed","ongoing"].map(f=>(
          <button key={f} className={`btn btn-sm ${filter===f?"btn-primary":"btn-ghost"}`} onClick={()=>setFilter(f)}>
            {f==="all"?"All":f==="completed"?"✅ Completed":"⏳ Ongoing"}
          </button>
        ))}
        <span style={{marginLeft:"auto",color:"var(--muted)",fontSize:".82rem",display:"flex",alignItems:"center"}}>{shown.length} shown</span>
      </div>
      {shown.length===0 ? (
        <div className="card"><div className="empty-state"><div className="e-icon">📭</div><p>No certifications here yet.<br/>Start adding your achievements!</p></div></div>
      ) : (
        <div className="cert-list mb-3">
          {shown.map(c=>(
            <div key={c.id} className="cert-item">
              <div className="cert-icon">📜</div>
              <div style={{flex:1}}>
                <div className="cert-name">{c.name}</div>
                <div className="cert-meta">{c.provider}{c.domain?` • ${c.domain}`:""}{c.date?` • ${c.date}`:""}</div>
              </div>
              <div className={`cert-badge ${c.status}`}>{c.status}</div>
              <button className="btn btn-sm btn-danger" style={{marginLeft:10}} onClick={()=>removeCert(c.id)}>✕</button>
            </div>
          ))}
        </div>
      )}
      {suggestions.length > 0 && (
        <div className="card">
          <div className="section-title">💡 Suggested for {user.branch||"Your Domain"}</div>
          <div className="chip-wrap">{suggestions.map(s=><span key={s} className="chip orange">{s}</span>)}</div>
        </div>
      )}
      {modal && (
        <div className="overlay" onClick={e=>e.target===e.currentTarget&&setModal(false)}>
          <div className="modal">
            <div className="modal-title">Add Certification</div>
            <div className="form-group"><label className="form-label">Certificate Name *</label><input className="form-input" name="name" placeholder="e.g. AWS Cloud Practitioner" value={form.name} onChange={handle}/></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Provider *</label><input className="form-input" name="provider" placeholder="Amazon, Google…" value={form.provider} onChange={handle}/></div>
              <div className="form-group"><label className="form-label">Date</label><input className="form-input" name="date" type="date" value={form.date} onChange={handle}/></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Status</label><select className="form-select" name="status" value={form.status} onChange={handle}><option value="completed">Completed</option><option value="ongoing">Ongoing</option></select></div>
              <div className="form-group"><label className="form-label">Domain</label><select className="form-select" name="domain" value={form.domain} onChange={handle}><option value="">— Select —</option>{DOMAINS.map(d=><option key={d.id}>{d.name}</option>)}</select></div>
            </div>
            <div className="flex gap-2 mt-2">
              <button className="btn btn-success" style={{flex:1}} onClick={submit}>Save Certification</button>
              <button className="btn btn-ghost" onClick={()=>setModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PROFILE
// ═══════════════════════════════════════════════════════════════
function ProfilePage({ user, setUser }) {
  const [form,  setForm]  = useState({name:user.name,email:user.email,edu:user.edu||"B.Tech",branch:user.branch||"Computer Engineering",password:""});
  const [saved, setSaved] = useState(false);
  const [err,   setErr]   = useState("");
  const handle = e => setForm(f=>({...f,[e.target.name]:e.target.value}));
  const submit = () => {
    setErr("");
    if (!form.name||!form.email) { setErr("Name and email are required."); return; }
    const users = getUsers();
    if (users.find(u=>u.email.toLowerCase()===form.email.toLowerCase()&&u.id!==user.id)) { setErr("Email already in use."); return; }
    const updated = {...user,name:form.name,email:form.email,edu:form.edu,branch:form.branch};
    if (form.password.trim().length > 0) {
      if (form.password.length < 6) { setErr("New password must be at least 6 characters."); return; }
      updated.password = form.password;
    }
    setUser(updated); setSaved(true); setTimeout(()=>setSaved(false),2500);
  };
  const initials = user.name.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();

  return (
    <div>
      <div className="page-header">
        <div className="page-title">My Profile 👤</div>
        <div className="page-sub">Manage your personal and academic information.</div>
      </div>
      <div className="two-col">
        <div>
          <div className="card mb-2">
            <div style={{display:"flex",alignItems:"center",gap:18,marginBottom:20}}>
              <div style={{width:64,height:64,borderRadius:18,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--font-head)",fontWeight:800,fontSize:"1.4rem",color:"#fff",background:"linear-gradient(135deg,var(--accent),var(--accent5))",boxShadow:"0 6px 20px var(--accent-glow)",flexShrink:0}}>{initials}</div>
              <div>
                <div style={{fontFamily:"var(--font-head)",fontSize:"1.1rem",fontWeight:700}}>{user.name}</div>
                <div style={{color:"var(--muted)",fontSize:".84rem",marginTop:3}}>{user.email}</div>
                <div style={{marginTop:6,display:"flex",gap:6}}>
                  <span className="chip" style={{fontSize:".7rem",padding:"3px 10px"}}>{user.edu||"Student"}</span>
                  {user.role==="admin" && <span className="chip orange" style={{fontSize:".7rem",padding:"3px 10px"}}>Admin</span>}
                </div>
              </div>
            </div>
            <div style={{fontSize:".78rem",color:"var(--muted)",padding:"10px 14px",background:"var(--surface)",borderRadius:10,border:"1px solid var(--border)"}}>
              Member since {user.joinedAt ? new Date(user.joinedAt).toLocaleDateString("en-IN",{year:"numeric",month:"long"}) : "—"}
            </div>
          </div>
          <div className="card">
            <div className="section-title">🏢 My Branch</div>
            <div className="text-sm" style={{color:"var(--text2)",marginBottom:10}}>
              {DOMAINS.find(d=>d.name===user.branch)?.desc || "Select a branch to see domain info."}
            </div>
            {user.branch && (
              <div className="chip-wrap">
                {(DOMAINS.find(d=>d.name===user.branch)?.skills||[]).slice(0,4).map(s=><span key={s} className="chip">{s}</span>)}
              </div>
            )}
          </div>
        </div>
        <div>
          <div className="card">
            <div className="section-title">Edit Information</div>
            {err && <div className="alert alert-err">⚠️ {err}</div>}
            {saved && <div className="alert alert-ok">✅ Profile saved successfully!</div>}
            <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input" name="name" value={form.name} onChange={handle}/></div>
            <div className="form-group"><label className="form-label">Email *</label><input className="form-input" name="email" type="email" value={form.email} onChange={handle}/></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Education</label><select className="form-select" name="edu" value={form.edu} onChange={handle}><option>B.Tech</option><option>Diploma</option><option>M.Tech</option><option>B.E.</option></select></div>
              <div className="form-group"><label className="form-label">Branch</label><select className="form-select" name="branch" value={form.branch} onChange={handle}>{DOMAINS.map(d=><option key={d.id}>{d.name}</option>)}</select></div>
            </div>
            <div className="form-group"><label className="form-label">New Password <span className="text-muted">(leave blank to keep current)</span></label><input className="form-input" name="password" type="password" placeholder="New password…" value={form.password} onChange={handle}/></div>
            <button className="btn btn-primary" onClick={submit}>Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ADMIN PANEL
// ═══════════════════════════════════════════════════════════════
function AdminPanel() {
  const [tab, setTab] = useState("users");
  const [users, setUsers] = useState(getUsers());
  const [search, setSearch] = useState("");
  const [editUser, setEditUser] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [delConfirm, setDelConfirm] = useState(null);
  const [addErr, setAddErr] = useState(""); const [addOk, setAddOk] = useState("");
  const [addForm, setAddForm] = useState({name:"",email:"",password:"",edu:"B.Tech",branch:"Computer Engineering",role:"user"});

  const reload = () => setUsers(getUsers());
  const filtered = users.filter(u => {
    const q = search.toLowerCase();
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || (u.branch||"").toLowerCase().includes(q);
  });
  const totalUsers = users.filter(u=>u.role==="user").length;
  const branchMap = {};
  users.filter(u=>u.role==="user"&&u.branch).forEach(u=>{ branchMap[u.branch]=(branchMap[u.branch]||0)+1; });

  const openEdit = (u) => { setEditUser(u); setEditForm({name:u.name,email:u.email,edu:u.edu||"B.Tech",branch:u.branch||"Computer Engineering",role:u.role,password:""}); };
  const saveEdit = () => {
    const us = getUsers();
    const idx = us.findIndex(u=>u.id===editUser.id);
    if (idx!==-1) {
      us[idx] = {...us[idx],name:editForm.name,email:editForm.email,edu:editForm.edu,branch:editForm.branch,role:editForm.role};
      if (editForm.password.length>=6) us[idx].password = editForm.password;
      saveUsers(us); setEditUser(null); reload();
    }
  };
  const toggleBlock = (id) => {
    const us = getUsers();
    const u = us.find(x=>x.id===id);
    if (u) { u.status = u.status==="active"?"blocked":"active"; saveUsers(us); reload(); }
  };
  const deleteUser = (id) => {
    saveUsers(getUsers().filter(u=>u.id!==id)); setDelConfirm(null); reload();
  };
  const doAdd = () => {
    setAddErr(""); setAddOk("");
    if (!addForm.name||!addForm.email||!addForm.password) { setAddErr("All fields required."); return; }
    if (addForm.password.length<6) { setAddErr("Password min 6 chars."); return; }
    const us = getUsers();
    if (us.find(u=>u.email.toLowerCase()===addForm.email.toLowerCase())) { setAddErr("Email already exists."); return; }
    saveUsers([...us,{id:"u_"+Date.now(),...addForm,joinedAt:new Date().toISOString().split("T")[0],status:"active"}]);
    setAddOk("✅ User created!"); setAddForm({name:"",email:"",password:"",edu:"B.Tech",branch:"Computer Engineering",role:"user"}); reload();
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Admin Panel 🛡️</div>
        <div className="page-sub">Manage users, view statistics, and platform settings.</div>
      </div>

      <div className="stat-grid" style={{marginBottom:22}}>
        <div className="stat-card acc"><div className="stat-value text-accent">{users.length}</div><div className="stat-label">Total Users</div></div>
        <div className="stat-card grn"><div className="stat-value text-green">{totalUsers}</div><div className="stat-label">Students</div></div>
        <div className="stat-card org"><div className="stat-value" style={{color:"var(--accent4)"}}>{users.filter(u=>u.status==="blocked").length}</div><div className="stat-label">Blocked</div></div>
        <div className="stat-card"><div className="stat-value">{Object.keys(branchMap).length}</div><div className="stat-label">Branches Active</div></div>
      </div>

      <div className="flex gap-2 mb-3" style={{flexWrap:"wrap"}}>
        {[{id:"users",label:"👥 Users"},{id:"stats",label:"📊 Stats"},{id:"add",label:"➕ Add User"}].map(t=>(
          <button key={t.id} className={`btn btn-sm ${tab===t.id?"btn-primary":"btn-ghost"}`} onClick={()=>setTab(t.id)}>{t.label}</button>
        ))}
      </div>

      {tab==="users" && <>
        <div className="flex items-center justify-between mb-2">
          <div className="section-title" style={{margin:0}}>User Accounts ({filtered.length})</div>
          <input className="search-input" placeholder="Search users…" value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>User</th><th>Branch / Edu</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(u=>(
                <tr key={u.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="avatar-sm" style={{background:`hsl(${(u.id.charCodeAt(0)*50)%360},55%,45%)`}}>{u.name[0].toUpperCase()}</div>
                      <div><div style={{fontWeight:600,fontSize:".88rem"}}>{u.name}</div><div style={{color:"var(--muted)",fontSize:".77rem"}}>{u.email}</div></div>
                    </div>
                  </td>
                  <td style={{fontSize:".84rem"}}>{u.branch||"—"}<br/><span className="text-muted">{u.edu||"—"}</span></td>
                  <td><span className={`tag-pill ${u.role}`}>{u.role==="admin"?"Admin":"Student"}</span></td>
                  <td><span className={`status-badge ${u.status||"active"}`}><span className="glow-dot pulse" style={{background:u.status==="blocked"?"var(--accent3)":"var(--accent2)"}} />{u.status||"active"}</span></td>
                  <td style={{color:"var(--muted)",fontSize:".82rem"}}>{u.joinedAt}</td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-sm btn-ghost" onClick={()=>openEdit(u)}>Edit</button>
                      {u.id!=="admin" && <>
                        <button className={`btn btn-sm ${u.status==="active"?"btn-warn":"btn-success"}`} onClick={()=>toggleBlock(u.id)}>
                          {u.status==="active"?"Block":"Unblock"}
                        </button>
                        <button className="btn btn-sm btn-danger" onClick={()=>setDelConfirm(u)}>Del</button>
                      </>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>}

      {tab==="stats" && <>
        <div className="section-title">Branch Distribution</div>
        <div className="card mb-3">
          {Object.entries(branchMap).sort((a,b)=>b[1]-a[1]).map(([branch,count])=>{
            const dom = DOMAINS.find(d=>d.name===branch);
            const pct = Math.round((count/Math.max(totalUsers,1))*100);
            return (
              <div key={branch} style={{marginBottom:16}}>
                <div className="progress-label"><span>{dom?.icon||"📘"} {branch}</span><span>{count} student{count!==1?"s":""} ({pct}%)</span></div>
                <div className="progress-bar"><div className="progress-fill" style={{width:pct+"%"}} /></div>
              </div>
            );
          })}
          {Object.keys(branchMap).length===0 && <div className="text-muted text-sm">No student data yet.</div>}
        </div>
        <div className="section-title">Education Level Distribution</div>
        <div className="card">
          {["B.Tech","Diploma","M.Tech","B.E."].map(edu=>{
            const cnt = users.filter(u=>u.edu===edu).length;
            const pct = Math.round((cnt/Math.max(users.length,1))*100);
            return (
              <div key={edu} style={{marginBottom:14}}>
                <div className="progress-label"><span>{edu}</span><span>{cnt} user{cnt!==1?"s":""}</span></div>
                <div className="progress-bar"><div className="progress-fill" style={{width:pct+"%",background:"linear-gradient(90deg,var(--accent4),var(--accent3))"}} /></div>
              </div>
            );
          })}
        </div>
      </>}

      {tab==="add" && (
        <div className="card" style={{maxWidth:540}}>
          <div className="section-title">Add New User</div>
          {addErr && <div className="alert alert-err">{addErr}</div>}
          {addOk  && <div className="alert alert-ok">{addOk}</div>}
          <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input" placeholder="John Doe" value={addForm.name} onChange={e=>setAddForm(f=>({...f,name:e.target.value}))}/></div>
          <div className="form-group"><label className="form-label">Email *</label><input className="form-input" type="email" placeholder="john@email.com" value={addForm.email} onChange={e=>setAddForm(f=>({...f,email:e.target.value}))}/></div>
          <div className="form-group"><label className="form-label">Password * (min 6 chars)</label><input className="form-input" type="password" placeholder="••••••••" value={addForm.password} onChange={e=>setAddForm(f=>({...f,password:e.target.value}))}/></div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Education</label><select className="form-select" value={addForm.edu} onChange={e=>setAddForm(f=>({...f,edu:e.target.value}))}><option>B.Tech</option><option>Diploma</option><option>M.Tech</option><option>B.E.</option></select></div>
            <div className="form-group"><label className="form-label">Role</label><select className="form-select" value={addForm.role} onChange={e=>setAddForm(f=>({...f,role:e.target.value}))}><option value="user">Student</option><option value="admin">Admin</option></select></div>
          </div>
          <div className="form-group"><label className="form-label">Branch</label><select className="form-select" value={addForm.branch} onChange={e=>setAddForm(f=>({...f,branch:e.target.value}))}>{DOMAINS.map(d=><option key={d.id}>{d.name}</option>)}</select></div>
          <button className="btn btn-primary" onClick={doAdd}>Create User</button>
        </div>
      )}

      {editUser && (
        <div className="overlay" onClick={e=>e.target===e.currentTarget&&setEditUser(null)}>
          <div className="modal">
            <div className="modal-title">Edit User — {editUser.name}</div>
            <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" value={editForm.name} onChange={e=>setEditForm(f=>({...f,name:e.target.value}))}/></div>
            <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={editForm.email} onChange={e=>setEditForm(f=>({...f,email:e.target.value}))}/></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Education</label><select className="form-select" value={editForm.edu} onChange={e=>setEditForm(f=>({...f,edu:e.target.value}))}><option>B.Tech</option><option>Diploma</option><option>M.Tech</option><option>B.E.</option></select></div>
              <div className="form-group"><label className="form-label">Role</label><select className="form-select" value={editForm.role} onChange={e=>setEditForm(f=>({...f,role:e.target.value}))}><option value="user">Student</option><option value="admin">Admin</option></select></div>
            </div>
            <div className="form-group"><label className="form-label">Branch</label><select className="form-select" value={editForm.branch} onChange={e=>setEditForm(f=>({...f,branch:e.target.value}))}>{DOMAINS.map(d=><option key={d.id}>{d.name}</option>)}</select></div>
            <div className="form-group"><label className="form-label">Reset Password <span className="text-muted">(blank = keep current)</span></label><input className="form-input" type="password" placeholder="New password…" value={editForm.password} onChange={e=>setEditForm(f=>({...f,password:e.target.value}))}/></div>
            <div className="flex gap-2 mt-2">
              <button className="btn btn-primary" style={{flex:1}} onClick={saveEdit}>Save Changes</button>
              <button className="btn btn-ghost" onClick={()=>setEditUser(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {delConfirm && (
        <div className="overlay" onClick={e=>e.target===e.currentTarget&&setDelConfirm(null)}>
          <div className="modal" style={{maxWidth:380}}>
            <div className="modal-title" style={{color:"var(--accent3)"}}>⚠️ Delete User</div>
            <p style={{fontSize:".9rem",color:"var(--muted)",marginBottom:20}}>
              Permanently delete <strong style={{color:"var(--text)"}}>{delConfirm.name}</strong>? This cannot be undone.
            </p>
            <div className="flex gap-2">
              <button className="btn btn-danger" style={{flex:1}} onClick={()=>deleteUser(delConfirm.id)}>Yes, Delete</button>
              <button className="btn btn-ghost" style={{flex:1}} onClick={()=>setDelConfirm(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
