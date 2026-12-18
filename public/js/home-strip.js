/* ================================================
   Home: due righe di prodotti che scorrono in direzioni opposte (data-dir="right" sulla seconda), la seconda un po' più piano.
   Senza JS o con "riduci movimento" restano due righe da scorrere a mano.
   ================================================ */
(() => {
  const gal = document.getElementById('gal');
  if (!gal || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gal.querySelectorAll('.gal__view').forEach((view) => {
    const strip = view.querySelector('.gal__track');
    const originals = [...strip.children];
    if (originals.length < 4) return;
    const pace = Number(view.dataset.pace) || 1;
    const dir = view.dataset.dir === 'right' ? -1 : 1;

    const addCopy = () => originals.forEach((el) => {
      const copy = el.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.tabIndex = -1;
      strip.append(copy);
    });
    addCopy();

    let period = 0;
    const measure = () => {
      period = strip.children[originals.length].offsetLeft - originals[0].offsetLeft;
      // Abbastanza copie da riempire anche gli schermi molto larghi.
      while (period > 0 && strip.children.length / originals.length < Math.ceil(view.clientWidth / period) + 1) addCopy();
    };

    let x = 0, velocity = 0, last = 0, raf = 0;
    let hovering = false, focused = false, dragging = false, placed = false;

    const draw = () => {
      if (period > 0) x = ((x % period) + period) % period;
      strip.style.transform = `translate3d(${-x}px,0,0)`;
    };
    const frame = (now) => {
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      if (!period) { measure(); place(); }
      if (!dragging && period) {
        if (Math.abs(velocity) > 8) {
          x += velocity * dt;
          velocity *= Math.exp(-3 * dt);
        } else {
          velocity = 0;
          // Con il mouse sopra rallenta, così si può cliccare, ma non si blocca mai.
          if (!focused) x += dir * pace * (hovering ? 0.3 : 1) * (view.clientWidth < 769 ? 46 : 64) * dt;
        }
        draw();
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    // Ogni visita parte da un prodotto diverso.
    const place = () => {
      if (placed || !period) return;
      placed = true;
      x = originals[Math.floor(Math.random() * originals.length)].offsetLeft - originals[0].offsetLeft;
      draw();
    };

    measure();
    place();
    // Conta solo l'ultimo avviso: scorrendo in fretta ne arrivano più di uno insieme.
    new IntersectionObserver((entries) => (entries[entries.length - 1].isIntersecting ? start() : stop())).observe(view);
    // Tornando alla pagina con "indietro" la striscia riparte.
    window.addEventListener('pageshow', (e) => { if (e.persisted) { hovering = dragging = focused = false; pointer = null; } });
    window.addEventListener('resize', () => { measure(); draw(); }, { passive: true });

    // Le foto si caricano poco prima di entrare in vista, da entrambi i lati.
    const preload = () => {
      if (!raf) return;
      const w = window.innerWidth;
      strip.querySelectorAll('img[loading="lazy"]').forEach((img) => {
        const r = img.getBoundingClientRect();
        if (r.right > -w / 2 && r.left < 1.5 * w) img.loading = 'eager';
      });
    };
    setInterval(preload, 500);

    view.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovering = true; });
    view.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hovering = false; });

    // Da tastiera: ferma la striscia e porta in vista il prodotto selezionato.
    view.addEventListener('focusin', (e) => {
      if (!e.target.matches(':focus-visible')) return;
      focused = true;
      view.scrollLeft = 0;
      x = Math.max(0, e.target.offsetLeft - 24);
      draw();
    });
    view.addEventListener('focusout', () => { focused = false; });

    // Trascinamento con mouse o dito; lo scorrimento verticale della pagina resta libero.
    let startX = 0, fromX = 0, lastX = 0, lastT = 0, pointer = null, moved = false;
    view.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      pointer = e.pointerId; moved = false; velocity = 0;
      startX = lastX = e.clientX; fromX = x; lastT = e.timeStamp;
    });
    view.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pointer) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) { moved = dragging = true; view.setPointerCapture(pointer); view.classList.add('is-dragging'); }
      const dt = Math.max(1, e.timeStamp - lastT);
      velocity = 0.7 * velocity + 0.3 * (-(e.clientX - lastX) / dt * 1000);
      lastX = e.clientX; lastT = e.timeStamp;
      x = fromX - dx;
      draw();
    });
    const release = (e) => {
      if (e.pointerId !== pointer) return;
      if (e.timeStamp - lastT > 120) velocity = 0;
      velocity = Math.max(-1500, Math.min(1500, velocity));
      pointer = null; dragging = false;
      view.classList.remove('is-dragging');
    };
    view.addEventListener('pointerup', release);
    view.addEventListener('pointercancel', release);
    view.addEventListener('click', (e) => {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);

    // Trackpad: solo i gesti orizzontali muovono la striscia.
    view.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      velocity = 0;
      x += e.deltaX;
      draw();
    }, { passive: false });

    gal.classList.add('is-live');
  });
})();
