// One offline demonstration. No account, storage or external requests.
(function () {
  'use strict';
  const desk = document.getElementById('fairDesk');
  if (!desk) return;

  const options = [
    ['Какие документы нужны?', 'Подготовьте перечень товаров. Организатор уточнит, какие документы нужны для каждого из них.'],
    ['Кто может участвовать?', 'На эту ярмарку приглашаем местных производителей. Укажите, что вы делаете и где.'],
    ['До какого числа можно подать заявку?', 'Организатор ждёт заявки по 15 мая включительно. Сообщение в этом окне не заменяет заявку.']
  ];
  const panel = document.getElementById('fairPanel');
  const roles = desk.querySelectorAll('[data-fair-role]');
  const initial = new URLSearchParams(location.search).get('role') === 'resident' ? 'resident' : 'bakery';
  let current = initial;
  let withdrawn = false;
  let confirming = false;
  let queue = [];

  function element(tag, value, style) {
    const item = document.createElement(tag);
    if (value) item.textContent = value;
    if (style) item.className = style;
    return item;
  }

  function action(label, handler, style = 'fair-choice') {
    const button = element('button', label, style);
    button.type = 'button';
    button.addEventListener('click', () => {
      handler();
      show(true);
    });
    return button;
  }

  function describe(row) {
    const box = element('div', '', 'fair-message');
    box.append(element('strong', options[row.index][0]));
    if (row.answered) box.append(element('p', options[row.index][1]));
    else if (current === 'office') {
      box.append(element('p', options[row.index][1], 'fair-draft'));
      box.append(action('Ответить на вопрос ' + row.number, () => { row.answered = true; }, 'action primary'));
    } else box.append(element('p', 'Ждём ответа региона.'));
    panel.append(box);
  }

  function show(focus) {
    const office = current === 'office';
    for (const role of roles) role.setAttribute('aria-pressed', String(role.dataset.fairRole === current));
    const own = queue.filter(row => row.user === current);
    const pending = queue.filter(row => !row.answered);
    const title = element('h3', withdrawn ? 'Программа снята с публикации'
      : office ? (confirming ? 'Снять программу с публикации?' : 'Вопросы участников')
      : own.length ? 'Ваши вопросы' : 'Что хотите узнать?');
    title.tabIndex = -1;
    panel.replaceChildren(title);
    if (withdrawn) {
      panel.append(element('p', 'Приём вопросов закрыт. Участники больше не видят переписку.'));
    } else if (office && confirming) {
      panel.append(element('p', 'Вопросы и ответы исчезнут у обоих участников.'),
        action('Подтвердить снятие', () => { withdrawn = true; }, 'action primary'),
        action('Оставить программу', () => { confirming = false; }, 'fair-link'));
    } else if (office) {
      panel.append(element('p', pending.length ? 'Сотрудник видит тему без имени автора. Проверьте текст ответа.'
        : queue.length ? 'Ответы отправлены. Откройте кабинет участника, чтобы увидеть его переписку.'
        : 'Вопросов пока нет. Задайте вопрос от пекарни или жителя.'));
      pending.forEach(describe);
      panel.append(action('Снять с публикации', () => { confirming = true; }, 'fair-link'));
    } else {
      panel.append(element('p', own.some(row => !row.answered)
        ? 'Откройте «Центр поддержки», чтобы ответить за сотрудника.'
        : 'Ответ увидите только вы и сотрудник центра поддержки.'));
      own.forEach(describe);
      options.forEach(([question], index) => {
        if (own.some(row => row.index === index)) return;
        panel.append(action(question, () => {
          queue.push({ user: current, number: queue.length + 1, index, answered: false });
        }));
      });
    }
    if (focus) title.focus();
  }

  for (const button of roles) {
    button.addEventListener('click', () => {
      current = button.dataset.fairRole;
      confirming = false;
      show(true);
    });
  }
  document.getElementById('fairReset').addEventListener('click', () => {
    current = initial;
    queue = [];
    withdrawn = confirming = false;
    show(true);
  });
  show(false);
  desk.hidden = false;
}());
