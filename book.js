/* Opens the Calendly booking page in a pop-up. Any <a data-book href="https://calendly.com/..."> works.
   Nothing loads from Calendly until someone clicks. Without this script, the link simply opens Calendly. */
(() => {
  let d, f, from;
  const build = () => {
    const s = document.createElement('style');
    s.textContent = `
#book{position:fixed;inset:0;margin:auto;padding:0;border:0;width:min(1000px,calc(100vw - 32px));height:min(780px,calc(100dvh - 32px));max-width:none;max-height:none;border-radius:24px;background:#fff;color:#1a1a1a;overflow:hidden;box-shadow:0 40px 120px #0009;font:500 15px/1.3 system-ui,sans-serif}
#book[open]{display:flex;flex-direction:column}
#book::backdrop{background:#000a}
#book .bk-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 8px 8px 22px;border-bottom:1px solid #0001}
#book .bk-top a{color:inherit;padding:12px 0;text-underline-offset:4px}
#book .bk-x{width:44px;height:44px;flex:none;padding:0;border:0;border-radius:50%;background:#0000000d;color:inherit;display:grid;place-items:center;cursor:pointer}
#book .bk-x:hover{background:#0000001a}
#book .bk-x svg{width:18px;height:18px;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;fill:none}
#book .bk-body{position:relative;flex:1;min-height:0}
#book .bk-body p{position:absolute;inset:0;margin:0;max-width:none;display:grid;place-items:center;color:#666;font-size:16px}
#book .bk-body p[hidden]{display:none}
#book iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
@media(max-width:600px){#book{width:100vw;height:calc(100dvh - 20px);margin:auto 0 0;border-radius:20px 20px 0 0}}`;
    document.head.append(s);
    d = document.createElement('dialog');
    d.id = 'book';
    d.setAttribute('aria-label', 'Book a 20-minute call with Madhu');
    d.innerHTML = '<div class="bk-top"><a target="_blank" rel="noopener">Open in a new tab</a><button type="button" class="bk-x" aria-label="Close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16"/></svg></button></div><div class="bk-body"><p>Loading free times…</p></div>';
    document.body.append(d);
    d.querySelector('.bk-x').onclick = () => d.close();
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { if (d.open) return; document.documentElement.style.overflow = ''; f.remove(); from?.focus({ preventScroll: true }); });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[data-book]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || !window.HTMLDialogElement) return;
    e.preventDefault();
    if (!d) build();
    from = a;
    d.querySelector('.bk-top a').href = a.href;
    f?.remove();
    f = document.createElement('iframe');
    const wait = d.querySelector('.bk-body p');
    wait.hidden = false;
    f.onload = () => { wait.hidden = true; };
    f.title = 'Calendly, pick a time';
    const u = new URL(a.href);
    u.searchParams.set('embed_domain', location.hostname);
    u.searchParams.set('embed_type', 'PopupText');
    f.src = u;
    d.querySelector('.bk-body').append(f);
    document.documentElement.style.overflow = 'hidden';
    d.showModal();
  });
})();
