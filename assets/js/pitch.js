(() => {
  const dialog = document.querySelector('#pitch');
  const open = document.querySelector('#showPitch');
  const slides = [...dialog.querySelectorAll('article')];
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  let index = 0;

  function show(position) {
    index = Math.min(slides.length - 1, Math.max(0, position));
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    document.querySelector('#counter').textContent = (index + 1) + ' / ' + slides.length;
  }

  if (typeof dialog.showModal === 'function') {
    open.hidden = false;
    open.addEventListener('click', () => {
      show(0);
      dialog.showModal();
    });
    document.querySelector('#closePitch').addEventListener('click', () => dialog.close());
    previous.addEventListener('click', () => show(index - 1));
    next.addEventListener('click', () => show(index + 1));
    dialog.addEventListener('keydown', event => {
      const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: slides.length - 1 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      show(keys[event.key]);
    });
    dialog.addEventListener('close', () => open.focus());
    if (new URLSearchParams(location.search).get('demo') === 'pitch') open.click();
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
