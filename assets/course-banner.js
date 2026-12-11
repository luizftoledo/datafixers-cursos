/* Datafixers: aviso de curso, sem rastreamento ou bloqueio da ferramenta. */
(() => {
  'use strict';
  if (window.top !== window.self || window.__dfCourseBannerLoaded) return;
  window.__dfCourseBannerLoaded = true;
  const key = 'df_course_waitlist_v3';
  const form = 'https://docs.google.com/forms/d/e/1FAIpQLSepI2SLGVb9_Jizwzn9kq5rbafKfXpSLDOe7Cu3KGglP6znlQ/viewform';
  const english = /^en(?:-|$)/i.test(document.documentElement.lang);
  const copy = english ? {
    label: 'Journalism courses · Portuguese', title: 'From idea to story',
    text: 'With Luiz Fernando Toledo and Juliana Faddul. Dates to be announced.',
    join: 'Join the waitlist', close: 'Close', info: 'Course details', region: 'Journalism courses'
  } : {
    label: 'Cursos de jornalismo', title: 'Da ideia à reportagem',
    text: 'Com Luiz Fernando Toledo e Juliana Faddul. Próxima turma ainda sem data.',
    join: 'Lista de espera', close: 'Fechar', info: 'Ver cursos', region: 'Cursos de jornalismo'
  };
  function dismissed() {
    try { return sessionStorage.getItem(key) === '1'; } catch { return false; }
  }
  function remember() {
    try { sessionStorage.setItem(key, '1'); } catch { /* O botão funciona sem armazenamento. */ }
  }
  function mount() {
    if (dismissed() || document.querySelector('[data-df-course-banner]')) return;
    const host = document.createElement('df-course-banner');
    host.dataset.dfCourseBanner = 'v1';
    host.setAttribute('role', 'complementary');
    host.setAttribute('aria-label', copy.region);
    const root = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = `
      :host{all:initial;position:fixed;z-index:2147481000;right:20px;bottom:max(20px,env(safe-area-inset-bottom));width:min(370px,calc(100vw - 24px));display:block;font:14px/1.45 Inter,system-ui,sans-serif;color:#153832;color-scheme:light}
      :host([hidden]){display:none!important}*{box-sizing:border-box;margin:0}
      .card{background:#f5faf7;padding:20px 22px 16px;border:1px solid #b8d7cd;border-top:4px solid #227466;box-shadow:0 6px 32px #071e192b;border-radius:6px;max-height:85svh;overflow:auto}
      .label{display:flex;align-items:center;gap:9px;font-size:10px;letter-spacing:.09em;text-transform:uppercase;font-weight:700;color:#22695d;padding-right:25px}
      img{width:24px;height:24px}.title{margin:10px 0 6px;font:600 26px/1.1 Georgia,serif;letter-spacing:-.03em}
      .text{color:#35564d}.actions{display:flex;align-items:center;gap:17px;margin-top:14px;flex-wrap:wrap}
      a{color:inherit;font-weight:600;text-underline-offset:4px;font-size:13px;padding-block:10px}
      .join{background:#11594e;color:white;padding:11px 14px;border-radius:3px;text-decoration:none}
      .join:hover{background:#103c34}.close{position:absolute;top:6px;right:5px;display:grid;place-items:center;width:44px;height:44px;background:transparent;border:0;color:inherit;cursor:pointer}.close svg{width:20px}
      @media(max-width:550px){:host{right:12px;bottom:max(12px,env(safe-area-inset-bottom))}.card{padding:12px 16px}.title{font-size:22px;margin:6px 0}.text{font-size:13px}.actions{margin-top:8px}}
      @media print{:host{display:none!important}}
    `;
    const card = document.createElement('section'); card.className = 'card';
    const content = document.createElement('div');
    const label = document.createElement('p'); label.className = 'label';
    label.innerHTML = '<img alt="" src="/images/datafixers-icon.svg">';
    label.append(document.createTextNode(copy.label));
    const title = document.createElement('h2'); title.className = 'title'; title.textContent = copy.title;
    const body = document.createElement('p'); body.className = 'text'; body.textContent = copy.text;
    content.append(label, title, body);
    const actions = document.createElement('div'); actions.className = 'actions';
    const join = document.createElement('a'); join.className = 'join'; join.href = form; join.target = '_blank'; join.rel = 'noopener noreferrer'; join.textContent = copy.join;
    const info = document.createElement('a');
    info.href = 'https://cursos.datafixers.org/ia-criatividade/';
    info.textContent = copy.info;
    const close = document.createElement('button'); close.type = 'button'; close.className = 'close'; close.setAttribute('aria-label', copy.close);
    close.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    const fullscreen = () => { host.hidden = Boolean(document.fullscreenElement); };
    const escape = event => { if (event.key === 'Escape' && !event.defaultPrevented) dismiss(); };
    function dismiss() {
      remember(); host.remove();
      document.removeEventListener('keydown', escape);
      document.removeEventListener('fullscreenchange', fullscreen);
    }
    close.addEventListener('click', dismiss); info.addEventListener('click', dismiss); join.addEventListener('click', dismiss);
    actions.append(join, info); card.append(content, actions, close); root.append(style, card); document.body.append(host);
    document.addEventListener('keydown', escape); document.addEventListener('fullscreenchange', fullscreen); fullscreen();
  }
  function start() {
    if (dismissed() || location.pathname.startsWith('/ia-criatividade')) return;
    const cover = document.querySelector('.df-home .cover');
    if (!cover) return window.setTimeout(mount, 3500);
    // Only show the notice past the opening. Hide it over the course itself.
    const course = document.querySelector('#cursos');
    function update() {
      if (dismissed()) return window.removeEventListener('scroll', update);
      const bounds = course?.getBoundingClientRect();
      const hide = cover.getBoundingClientRect().bottom > 90 ||
        (bounds && bounds.top < innerHeight && bounds.bottom > 0);
      if (!hide) mount();
      const notice = document.querySelector('df-course-banner');
      if (notice) notice.hidden = hide || Boolean(document.fullscreenElement);
    }
    window.addEventListener('scroll', update, {passive:true});
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
