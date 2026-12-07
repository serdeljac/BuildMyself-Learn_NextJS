{
  const KEY = 'marketmap-guide-v1';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let done = new Set();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) done = new Set(JSON.parse(raw));
  } catch (e) {}
  const steps = $$('.step');
  const lastPhase = $$('.phase').filter((p) => /^p\d+$/.test(p.id)).pop();
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch (e) {}
  };

  function render() {
    let n = 0;
    let next = null;
    steps.forEach((st) => {
      const on = done.has(st.id);
      $('.tick input', st).checked = on;
      st.classList.toggle('done', on);
      if (on) n++;
      else if (!next) next = st;
    });
    const total = steps.length;
    $('#doneN').textContent = n;
    $$('[data-total]').forEach((e) => { e.textContent = total; });
    $('#barCount').textContent = n + '/' + total;
    $('#fill').style.width = (total ? (n / total) * 100 : 0) + '%';

    const [barNext, heroNext] = $$('[data-next]');
    if (next) {
      const num = $('h3 .n', next).textContent;
      const title = $('h3', next).textContent.replace(num, '').trim();
      barNext.href = heroNext.href = '#' + next.id;
      $('.nn', barNext).textContent = 'Next: ' + num;
      $('.nt', barNext).textContent = ' ' + title;
      $('.nn2', heroNext).textContent = ' ' + num;
      heroNext.firstChild.textContent = 'Continue at';
    } else {
      barNext.href = heroNext.href = '#' + (lastPhase ? lastPhase.id : 'top');
      $('.nn', barNext).textContent = 'All steps done';
      $('.nt', barNext).textContent = '';
      heroNext.firstChild.textContent = 'All done. Back to the finish';
      $('.nn2', heroNext).textContent = '';
    }

    $$('.phase').forEach((ph) => {
      const list = $$('.step', ph);
      const d = list.filter((s) => done.has(s.id)).length;
      const full = list.length > 0 && d === list.length;
      const li = $('.route li[data-p="' + ph.id.slice(1) + '"]');
      if (li) {
        li.style.setProperty('--p', list.length ? Math.round((d / list.length) * 100) : 0);
        li.classList.toggle('done', full);
        $('.c', li).textContent = d + '/' + list.length;
      }
      const t = $('.toc a[href="#' + ph.id + '"]');
      if (t) {
        $('.c', t).textContent = d + '/' + list.length;
        t.classList.toggle('full', full);
      }
      const pc = $('[data-pc]', ph);
      if (pc) pc.textContent = d + ' of ' + list.length + ' steps done';
    });

    $$('.toc .sub li').forEach((li) => {
      const on = done.has(li.dataset.step);
      li.classList.toggle('done', on);
      $('.vh', li).textContent = on ? ' (done)' : ' (not done)';
    });
  }

  // Contents: clicking a phase opens the list of its steps, each with a tick box
  const tocItems = $$('.toc > ol > li').map((li) => {
    const a = $('a', li);
    const ph = document.getElementById(a.getAttribute('href').slice(1));
    if (!ph) return null;
    const sub = document.createElement('ol');
    sub.className = 'sub';
    sub.id = 'toc-' + ph.id;
    $$('.step', ph).forEach((st) => {
      const num = $('h3 .n', st).textContent;
      const item = document.createElement('li');
      item.dataset.step = st.id;
      const link = document.createElement('a');
      link.href = '#' + st.id;
      [['ck', '✓'], ['sn', num], ['st', $('h3', st).textContent.replace(num, '').trim()], ['vh', '']].forEach(([cls, text]) => {
        const span = document.createElement('span');
        span.className = cls;
        span.textContent = text;
        if (cls === 'ck') span.setAttribute('aria-hidden', 'true');
        link.appendChild(span);
      });
      item.appendChild(link);
      sub.appendChild(item);
    });
    li.appendChild(sub);
    a.setAttribute('aria-controls', sub.id);
    return { li, a, sub, ph };
  }).filter(Boolean);

  const openPhase = (item, open) => {
    item.sub.hidden = !open;
    item.a.setAttribute('aria-expanded', open);
    item.li.classList.toggle('open', open);
  };
  tocItems.forEach((item) => {
    openPhase(item, false);
    item.a.addEventListener('click', () => {
      const wasOpen = !item.sub.hidden;
      tocItems.forEach((x) => openPhase(x, false));
      if (!wasOpen) openPhase(item, true);
    });
  });
  // Start with the phase you're on open: the one in the address, or the one with your next step
  {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    const from = (target && target.closest('.phase')) || (steps.find((st) => !done.has(st.id)) || steps[0]).closest('.phase');
    const item = tocItems.find((x) => x.ph === from);
    if (item) openPhase(item, true);
  }

  document.addEventListener('change', (e) => {
    const box = e.target.closest('.tick input');
    if (!box) return;
    const id = box.closest('.step').id;
    if (box.checked) done.add(id);
    else done.delete(id);
    save();
    render();
  });

  const reset = $('#reset');
  let armed = null;
  reset.addEventListener('click', () => {
    if (armed) {
      clearTimeout(armed);
      armed = null;
      done = new Set();
      save();
      render();
      reset.textContent = 'Ticks cleared';
      setTimeout(() => { reset.textContent = 'Reset ticks'; }, 2000);
      return;
    }
    reset.textContent = 'Click again to clear all';
    armed = setTimeout(() => { armed = null; reset.textContent = 'Reset ticks'; }, 4000);
  });

  // Keep each Copy button on the code itself: below a file label, and clear of the
  // scroll bar a long block gets
  const fitCopy = () => $$('.code > .copy').forEach((b) => {
    const pre = $('pre', b.parentNode);
    b.style.top = pre.offsetTop + 7 + 'px';
    b.style.right = 7 + pre.offsetWidth - pre.clientWidth + 'px';
  });

  // Several files at once: turn each file label into a tab and show one file at a time
  $$('.tabs').forEach((box, t) => {
    const panels = $$(':scope > .code', box);
    const list = document.createElement('div');
    list.className = 'tablist';
    list.setAttribute('role', 'tablist');
    const tabs = panels.map((panel, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.id = 'tab' + t + '-' + i;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', b.id + 'p');
      b.textContent = $('.file', panel).textContent;
      panel.id = b.id + 'p';
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', b.id);
      list.appendChild(b);
      return b;
    });
    const show = (n, focus) => {
      tabs.forEach((b, i) => {
        b.setAttribute('aria-selected', i === n);
        b.tabIndex = i === n ? 0 : -1;
        panels[i].hidden = i !== n;
      });
      if (focus) tabs[n].focus();
      fitCopy();
    };
    tabs.forEach((b, i) => b.addEventListener('click', () => show(i)));
    list.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      show((n + tabs.length) % tabs.length, true);
    });
    box.insertBefore(list, panels[0]);
    box.classList.add('on');
    show(0);
  });

  $$('.code.sh, .code.cp').forEach((wrap) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'copy';
    b.textContent = 'Copy';
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText($('pre', wrap).innerText.trim());
        b.textContent = 'Copied';
      } catch (e) {
        b.textContent = 'Select it';
      }
      setTimeout(() => { b.textContent = 'Copy'; }, 1600);
    });
    wrap.appendChild(b);
  });
  fitCopy();
  addEventListener('resize', fitCopy);
  document.addEventListener('toggle', fitCopy, true); // a solution opening shows its code
  document.fonts?.ready.then(fitCopy);

  render();
}
