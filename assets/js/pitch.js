(() => {
  const dialog = document.querySelector('#pitch');
  const open = document.querySelector('#showPitch');
  const deck = dialog.querySelector('.pitch-deck');
  const slides = [...deck.querySelectorAll('article')];
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const chapters = dialog.querySelector('.pitch-chapters');
  let index = 0;
  let destination = open;

  const links = slides.map((slide, i) => {
    const link = document.createElement('button');
    link.type = 'button';
    link.dataset.slide = i;
    link.setAttribute('aria-label', 'Слайд ' + (i + 1) + '. ' + slide.querySelector('h2').textContent);
    link.addEventListener('click', () => show(i));
    chapters.append(link);
    return link;
  });

  function show(position) {
    index = Math.min(slides.length - 1, Math.max(0, position));
    slides.forEach((slide, i) => {
      slide.hidden = i !== index;
      if (i === index) links[i].setAttribute('aria-current', 'step');
      else links[i].removeAttribute('aria-current');
    });
    deck.scrollTop = 0;
    const wasFocused = document.activeElement;
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    document.querySelector('#counter').textContent = (index + 1) + ' / ' + slides.length;
    if (dialog.open && (wasFocused.disabled || wasFocused.closest('[hidden]'))) {
      deck.focus({ preventScroll: true });
    }
  }

  if (typeof dialog.showModal === 'function') {
    open.hidden = false;
    open.addEventListener('click', () => {
      destination = open;
      show(0);
      dialog.showModal();
    });
    document.querySelector('#closePitch').addEventListener('click', () => dialog.close());
    document.querySelector('#pitchDemo').addEventListener('click', () => {
      destination = document.querySelector('#advanceDemo');
      dialog.close();
    });
    previous.addEventListener('click', () => show(index - 1));
    next.addEventListener('click', () => show(index + 1));
    document.addEventListener('keydown', event => {
      if (!dialog.open) return;
      const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: slides.length - 1 };
      if (event.altKey || event.ctrlKey || event.metaKey || !Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      show(keys[event.key]);
    });
    dialog.addEventListener('close', () => {
      destination.focus({ preventScroll: true });
      if (destination !== open) destination.scrollIntoView({ block: 'center', behavior: 'instant' });
    });

    let start;
    deck.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    deck.addEventListener('touchend', event => {
      if (!start || event.touches.length) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - start.clientX;
      const dy = end.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) >= 55 && Math.abs(dx) > 2 * Math.abs(dy)) show(index - Math.sign(dx));
    }, { passive: true });

    // Print the entire deck in normal flow, outside the modal top layer.
    let paper;
    document.querySelector('#printPitch').addEventListener('click', () => window.print());
    window.addEventListener('beforeprint', () => {
      if (!dialog.open || paper) return;
      paper = document.createElement('div');
      paper.className = 'pitch-paper';
      slides.forEach((source, i) => {
        const page = document.createElement('div');
        const slide = source.cloneNode(true);
        slide.hidden = false;
        const head = document.createElement('div');
        const number = document.createElement('b');
        number.textContent = (i + 1) + ' / ' + slides.length;
        head.append(dialog.querySelector('.pitch-logo').cloneNode(true), number);
        page.append(head, slide);
        paper.append(page);
      });
      document.body.append(paper);
      document.body.classList.add('pitch-printing');
    });
    window.addEventListener('afterprint', () => {
      if (!paper) return;
      document.body.classList.remove('pitch-printing');
      paper.remove();
      paper = null;
    });
    if (new URLSearchParams(location.search).get('demo') === 'pitch') {
      window.addEventListener('load', () => open.click(), { once: true });
    }
  }

  const tabs = [...document.querySelectorAll('.proto-tab')];
  tabs.forEach((tab, i) => {
    tab.addEventListener('keydown', event => {
      const keys = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: tabs.length - 1 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      const target = tabs[(keys[event.key] + tabs.length) % tabs.length];
      target.focus();
      target.click();
    });
  });
})();
