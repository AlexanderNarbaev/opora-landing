// All names and identifiers belong to the local exercise.
(() => {
  'use strict'
  const byId = id => document.getElementById(id)
  if (!byId('receiptBrand')) return

  const grades = {
    bronze: { label: 'Бронза', rate: 3 },
    silver: { label: 'Серебро', rate: 5 },
    gold: { label: 'Золото', rate: 7 }
  }
  const catalog = [
    ['7700000001', 'Сыры на Дону', 'Сыры', 'silver', 'Ростовская область'],
    ['7700000002', 'Пекарня у Дона', 'Хлеб и выпечка', 'silver', 'Ростовская область'],
    ['9999000001', 'Мастерская Липовая', 'Изделия из дерева', 'silver', 'Москва'],
    ['9999000002', 'Сыр с перевала', 'Сыры', 'gold', 'Северная Осетия'],
    ['9999000003', 'Игрушки с откоса', 'Игрушки', 'gold', 'Нижний Новгород'],
    ['9999000004', 'Узоры Посада', 'Текстиль', 'silver', 'Московская область'],
    ['9999000005', 'Глина и мята', 'Керамика', 'gold', 'Московская область'],
    ['9999000006', 'Запах ламбы', 'Парфюмерия', 'silver', 'Карелия'],
    ['9999000007', 'Ивантеевский трикотаж', 'Текстиль', 'bronze', 'Московская область'],
    ['9999000008', 'Огурцы с Пахры', 'Овощи', 'gold', 'Московская область'],
    ['9999100001', 'Ложка в киновари', 'Народные промыслы', 'gold', 'Нижегородская область'],
    ['9999100002', 'Игрушки с Вятки', 'Народные промыслы', 'gold', 'Киров'],
    ['9999100003', 'Синяя каёмка', 'Народные промыслы', 'gold', 'Московская область'],
    ['9999100004', 'Тульский пряник', 'Кондитерские изделия', 'gold', 'Тула'],
    ['9999100005', 'Луговой поднос', 'Народные промыслы', 'silver', 'Московская область'],
    ['9999100006', 'Перо и лак', 'Народные промыслы', 'silver', 'Ивановская область'],
    ['9999100007', 'Волжская роспись', 'Народные промыслы', 'silver', 'Нижегородская область'],
    ['9999100008', 'Кружево на окне', 'Народные промыслы', 'silver', 'Вологда'],
    ['9999100009', 'Платок у реки', 'Текстиль', 'silver', 'Московская область'],
    ['9999100010', 'Шкатулка из Мстёры', 'Народные промыслы', 'silver', 'Владимирская область'],
    ['9999200001', 'Портовая цифра', 'Цифровые сервисы', 'gold', 'Калининград'],
    ['9999200002', 'Код на Пресне', 'Цифровые сервисы', 'gold', 'Москва'],
    ['9999200003', 'Мастерская точек', 'Цифровые сервисы', 'silver', 'Московская область'],
    ['9999300001', 'Какао на Яузе', 'Кондитерские изделия', 'gold', 'Москва'],
    ['9999300002', 'Вологодский кувшин', 'Молочные продукты', 'gold', 'Вологда'],
    ['9999300003', 'Владимирский погребок', 'Мясные деликатесы', 'gold', 'Владимирская область'],
    ['9999300004', 'Травы у озера', 'Напитки', 'gold', 'Московская область'],
    ['9999300005', 'Балтийский хмель', 'Пиво', 'gold', 'Санкт-Петербург'],
    ['9999300006', 'Городская коптильня', 'Мясо', 'gold', 'Москва'],
    ['9999300007', 'Макароны с Урала', 'Макаронные изделия', 'silver', 'Челябинск'],
    ['9999300008', 'Ложка сливок', 'Молочные продукты', 'silver', 'Московская область'],
    ['9999300009', 'Печка во дворе', 'Хлеб и выпечка', 'silver', 'Москва'],
    ['9999300010', 'Сырная слобода', 'Сыры', 'silver', 'Московская область'],
    ['9999400001', 'Бег по набережной', 'Спорттовары', 'gold', 'Москва'],
    ['9999400002', 'Шаг за МКАД', 'Обувь', 'silver', 'Москва'],
    ['9999400003', 'Летняя колодка', 'Обувь', 'silver', 'Москва'],
    ['9999400004', 'Дворовая кладовая', 'Продукты питания', 'silver', 'Москва'],
    ['9999400005', 'Смоленские шнурки', 'Обувь', 'silver', 'Смоленск'],
    ['9999400006', 'Шаг над Невой', 'Обувь', 'silver', 'Санкт-Петербург'],
    ['9999400007', 'Самарские сандалии', 'Обувь', 'bronze', 'Самара'],
    ['9999400008', 'Маленькая стелька', 'Обувь', 'silver', 'Москва'],
    ['9999400009', 'Семёновская чашка', 'Народные промыслы', 'silver', 'Нижегородская область'],
    ['9999400010', 'Пастила у пруда', 'Кондитерские изделия', 'silver', 'Москва'],
    ['9999500001', 'Мята в ладонях', 'Косметика', 'gold', 'Москва'],
    ['9999500002', 'Крем у сирени', 'Косметика', 'silver', 'Москва'],
    ['9999500003', 'Мыльная полка', 'Бытовая химия', 'silver', 'Москва'],
    ['9999500004', 'Сибирская капля', 'Косметика', 'silver', 'Новосибирск'],
    ['9999500005', 'Цветки у дома', 'Косметика', 'gold', 'Москва'],
    ['9999500006', 'Утро на рынке', 'Продукты питания', 'gold', 'Москва'],
    ['9999500007', 'Ягодный бисквит', 'Кондитерские изделия', 'gold', 'Московская область'],
    ['9999500008', 'Травы в баночке', 'Косметика', 'bronze', 'Москва'],
    ['9999500009', 'Капля аромата', 'Косметика', 'silver', 'Москва'],
    ['9999500010', 'Крем с опушки', 'Косметика', 'bronze', 'Московская область'],
  ].map(([inn, name, category, grade, region]) => ({ inn, name, category, grade, region, ...grades[grade] }))

  function node(tag, text, className) {
    const el = document.createElement(tag)
    if (text != null) el.textContent = text
    if (className) el.className = className
    return el
  }
  const tabs = [...document.querySelectorAll('.proto-tab')]
  function activate(target, focus = false) {
    for (const tab of tabs) {
      const active = tab.dataset.tab === target
      tab.tabIndex = active ? 0 : -1
      tab.setAttribute('aria-selected', String(active))
      tab.classList.toggle('proto-tab--active', active)
      const panel = byId(tab.getAttribute('aria-controls'))
      panel.hidden = !active
      panel.classList.toggle('proto-panel--active', active)
      if (active && focus) {
        tab.focus({ preventScroll: true })
        tab.scrollIntoView({ block: 'start' })
      }
    }
    if (focus || location.hash.startsWith('#proto-')) history.replaceState(null, '', '#proto-' + target)
    window.dispatchEvent(new CustomEvent('opora:tabchange', { detail: { tab: target } }))
  }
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
  tabs.forEach(tab => tab.addEventListener('click', () => activate(tab.dataset.tab, true)))
  byId('openCatalog').onclick = () => activate('catalog', true)
  const linkedTab = () => tabs.find(tab => '#proto-' + tab.dataset.tab === location.hash)
  activate(linkedTab()?.dataset.tab || 'verify')
  window.addEventListener('hashchange', () => {
    const tab = linkedTab()
    if (tab) activate(tab.dataset.tab, true)
  })

  const input = byId('verifyInput')
  const result = byId('verifyResult')
  const suggestions = byId('verifySuggest')
  const selector = byId('receiptBrand')
  const price = byId('purchaseAmount')
  const normalized = text => text.trim().toLowerCase().replaceAll('ё', 'е')
  const matches = (brand, query) => [brand.inn, brand.name].some(value => normalized(value).includes(query))
  const rateLabel = grade => grade.label + ' · ' + grade.rate + '%'
  const badge = brand => node('span', rateLabel(brand), 'badge badge-' + brand.grade)
  function info(label, value) {
    const row = node('div', null, 'brand-card__row')
    row.append(node('span', label, 'brand-card__label'), node('span', value, 'brand-card__value'))
    return row
  }
  function showBrand(brand, source) {
    suggestions.hidden = true
    input.value = brand.name
    const card = node('div', null, 'brand-card')
    const header = node('div', null, 'brand-card__header')
    header.append(node('strong', brand.name, 'brand-card__name'), badge(brand))
    const calculate = node('button', 'Рассчитать баллы', 'proto-btn proto-btn--primary')
    calculate.id = 'calculateBrand'
    calculate.onclick = () => {
      selector.value = brand.inn
      price.value = '400'
      reset()
      activate('points', true)
    }
    card.append(header, info('Учебный ИНН', brand.inn), info('Регион', brand.region),
      info('Отрасль', brand.category), node('p', 'ИНН и вид продукции совпали в учебном реестре.'), calculate)
    if (source) {
      const back = node('button', 'Вернуться в каталог', 'catalog-link')
      back.onclick = () => {
        activate('catalog', true)
        const target = source.isConnected ? source : search
        target.focus({ preventScroll: true })
        target.scrollIntoView({ block: 'center' })
      }
      card.append(back)
    }
    result.replaceChildren(card)
    if (source) {
      const name = card.querySelector('.brand-card__name')
      name.tabIndex = -1
      name.focus({ preventScroll: true })
      card.scrollIntoView({ block: 'center' })
    } else if (innerWidth <= 840) card.scrollIntoView({ block: 'nearest' })
  }
  function verify() {
    suggestions.hidden = true
    const query = normalized(input.value)
    const found = catalog.find(b => b.inn === query || normalized(b.name) === query)
    if (found) return showBrand(found)
    const list = query ? catalog.filter(b => normalized(b.name).includes(query)) : []
    if (list.length === 1) return showBrand(list[0])
    if (list.length > 1) suggest()
    const hint = !query ? 'Введите ИНН или название.' : list.length
      ? 'Подходят несколько производителей. Уточните название или выберите из списка.'
      : 'Такого производителя нет в учебном каталоге. Во вкладке «Каталог» доступны 53 примера.'
    result.replaceChildren(node('p', hint, 'proto-placeholder'))
  }
  function suggest() {
    const query = normalized(input.value)
    const list = query.length < 2 ? [] : catalog.filter(b => matches(b, query)).slice(0, 5)
    suggestions.hidden = !list.length
    suggestions.replaceChildren(...list.map(brand => {
      const option = node('button', brand.name + ' · ' + brand.inn)
      option.onclick = () => { showBrand(brand); input.focus() }
      return option
    }))
  }
  input.oninput = () => {
    result.replaceChildren(node('p', 'Результат проверки появится здесь', 'proto-placeholder'))
    suggest()
  }
  input.onkeydown = event => { if (event.key === 'Enter') verify() }
  input.closest('.proto-form').addEventListener('keydown', event => {
    if (event.key === 'Escape') { suggestions.hidden = true; input.focus() }
  })
  document.addEventListener('click', event => {
    if (!input.closest('.proto-form').contains(event.target)) suggestions.hidden = true
  })
  byId('verifyBtn').onclick = verify
  document.querySelectorAll('.proto-chip').forEach(chip => {
    chip.onclick = () => showBrand(catalog.find(b => b.inn === chip.dataset.inn))
  })

  const search = byId('catalogSearch')
  const region = byId('catalogRegion')
  const clear = byId('catalogReset')
  const grid = byId('catalogGrid')
  const filters = document.querySelectorAll('[data-grade-filter]')
  const places = [...new Set(catalog.map(b => b.region))].sort((a, b) => a.localeCompare(b, 'ru'))
  for (const place of places) region.add(new Option(place, place))
  let grade = 'all'
  function renderCatalog() {
    filters.forEach(filter => {
      const active = filter.dataset.gradeFilter === grade
      filter.classList.toggle('proto-filter--active', active)
      filter.setAttribute('aria-pressed', String(active))
    })
    const words = normalized(search.value).split(/\s+/).filter(Boolean)
    const list = catalog.filter(b => {
      if (grade !== 'all' && b.grade !== grade) return false
      if (region.value && b.region !== region.value) return false
      const text = normalized([b.inn, b.name, b.category, b.region].join(' '))
      return words.every(word => text.includes(word))
    })
    clear.disabled = !search.value && !region.value && grade === 'all'
    byId('catalogCount').textContent = list.length ? 'Найдено ' + list.length + ' из ' + catalog.length : 'Нет совпадений'
    grid.replaceChildren(...list.map(brand => {
      const card = node('button', null, 'catalog-card')
      card.dataset.inn = brand.inn
      card.dataset.grade = brand.grade
      const head = node('span', null, 'catalog-card__head')
      head.append(node('strong', brand.name), badge(brand))
      card.append(head, node('span', brand.category), node('span', brand.region),
        node('small', 'Учебный ИНН ' + brand.inn), node('span', 'Проверить бренд', 'catalog-card__action'))
      card.onclick = () => {
        activate('verify', true)
        showBrand(brand, card)
      }
      return card
    }))
    if (!list.length) grid.append(node('p', 'Измените запрос или сбросьте фильтры, чтобы увидеть всех производителей.', 'catalog-empty'))
    grid.scrollTop = 0
  }
  for (const filter of filters) {
    const value = filter.dataset.gradeFilter
    if (value !== 'all') filter.textContent = rateLabel(grades[value])
    filter.onclick = () => { grade = value; renderCatalog() }
  }
  search.oninput = renderCatalog
  search.onkeydown = event => {
    if (event.key !== 'Enter' || event.isComposing) return
    event.preventDefault()
    grid.querySelector('button')?.focus()
  }
  region.onchange = renderCatalog
  clear.onclick = () => {
    search.value = ''
    region.value = ''
    grade = 'all'
    renderCatalog()
    search.focus()
  }
  renderCatalog()

  // Apply the threshold once per producer, after adding up its lines.
  for (const brand of catalog) selector.add(new Option(brand.name, brand.inn))
  const feed = byId('pointsFeed')
  let posted, returned, breadReturned, reward, mismatch
  const stages = {
    pending: ['Магазин', 'Покупатель показал номер заказа. Что увидит сотрудник, если связь пропадёт при выдаче?', 'issueReward'],
    lost: ['Магазин', 'Связь прервалась. Прежде чем отдать подарок, проверьте тот же номер.', 'checkReward'],
    recorded: ['Магазин', 'Магазин уже отметил выдачу в 14:35. Повторно не выдавайте награду. В этом примере покупатель ушёл без подарка.', 'checkReward', 'voidReward'],
    voided: ['Покупатель', 'Касса отменила операцию. Для возврата баллов сообщите магазину, что произошло.', 'claimReward'],
    open: ['Магазин', 'Покупатель не получил подарок. Сотрудник проверил выдачу и нашёл подарок у стойки.', 'confirmClaim'],
    confirmed: ['Администратор', 'Магазин подтвердил обращение. Касса отменила операцию. Администратор проверил списание по заявке № 17.', 'refundReward'],
    refunded: ['Покупатель', 'Администратор вернул 10 баллов. Заявка закрыта. Проверьте остаток и историю операций.']
  }
  const desk = byId('rewardDesk')
  function renderDesk() {
    desk.hidden = !reward
    desk.dataset.step = reward
    const [role = '', note = '', ...actions] = stages[reward] || []
    byId('checkReward').textContent = reward === 'recorded' ? 'Проверить ещё раз' : 'Проверить заявку № 17'
    byId('rewardRole').textContent = role
    byId('rewardNote').textContent = note
    for (const button of desk.querySelectorAll('button')) button.hidden = !actions.includes(button.id)
  }
  function focusDesk() {
    const button = desk.querySelector('button:not([hidden])')
    const target = button || byId('rewardNote')
    target.focus({ preventScroll: true })
    desk.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    target.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }
  function nextStep(from, to) {
    if (reward !== from && !(reward === 'recorded' && to === 'recorded')) return
    reward = to
    if (from === 'pending') byId('walletMessage').textContent = 'За подарок списали 10 баллов. Проверка номера не меняет остаток.'
    renderDesk()
    byId('cancelReward').hidden = true
    focusDesk()
  }
  const mixed = () => selector.value === 'basket'
  function receipt() {
    const rows = mixed()
      ? [['Сыры на Дону', 'Фермерский сыр', 400, 5],
         ['Пекарня у Дона', breadReturned ? 'Одна буханка' : 'Две буханки по 60 ₽', breadReturned ? 60 : 120, 5],
         ['Пакет', 'Вне программы', 10, 0]]
      : [[selector.selectedOptions[0].text, 'Один производитель', price.valueAsNumber,
          catalog.find(b => b.inn === selector.value).rate]]
    return rows.map(([name, label, amount, rate]) => {
      if (returned || !Number.isInteger(amount) || amount < 1 || amount > 999999) amount = 0
      return { name, label, amount, rate, points: amount < 100 ? 0 : Math.floor(amount * rate / 100) }
    })
  }
  const sum = (rows, key) => rows.reduce((value, row) => value + row[key], 0)
  const earned = () => posted ? sum(receipt(), 'points') : 0
  function render(message) {
    const lines = receipt()
    const points = sum(lines, 'points')
    const net = earned() - (reward && reward !== 'refunded' ? 10 : 0)
    const invalid = !mixed() && !price.validity.valid
    selector.disabled = price.disabled = posted
    byId('amountEdit').hidden = mixed()
    byId('receiptItems').replaceChildren(...lines.map(row => {
      const line = node('div', null, 'receipt-line')
      if (mismatch && row.name === 'Пекарня у Дона') {
        line.classList.add('receipt-line--issue')
        row.label = 'Буханка № 2 · в чеке указан сыр'
      }
      line.append(node('strong', row.name), node('span', row.amount + ' ₽'), node('small', row.label),
        node('small', mismatch ? '—' : row.rate ? row.rate + '% · +' + row.points : '0'))
      return line
    }))
    byId('receiptTotal').textContent = returned ? 'Покупка возвращена' : 'Итого ' + sum(lines, 'amount') + ' ₽'
    byId('receiptPoints').textContent = mismatch ? '0' : '+' + points
    byId('receiptMismatch').hidden = !mixed() || posted || mismatch
    byId('receiptIssue').hidden = !mismatch
    byId('pointsBalance').textContent = String(Math.max(0, net))
    byId('pointsDebt').hidden = net >= 0
    byId('pointsDebt').textContent = net < 0 ? 'Долг в баллах · ' + -net : ''
    byId('pointsEarn').disabled = invalid
    byId('pointsEarn').hidden = returned || breadReturned
    byId('pointsEarn').textContent = mismatch ? 'Проверить исправленный чек'
      : posted ? 'Проверить повторно' : 'Добавить чек'
    byId('returnBread').hidden = !posted || !mixed() || returned || breadReturned
    byId('returnAll').hidden = !posted || returned
    byId('returnAll').textContent = breadReturned ? 'Вернуть остаток' : 'Вернуть всё'
    byId('pointsSpend').hidden = Boolean(reward)
    byId('pointsSpend').disabled = net < 10
    byId('cancelReward').hidden = reward !== 'pending'
    renderDesk()
    byId('walletMessage').textContent = invalid ? 'Введите целое число от 1 до 999 999 ₽.' : message
    byId('emptyFeed').hidden = Boolean(feed.children.length)
  }
  function record(title, change, message) {
    const line = node('li')
    line.append(node('span', title), node('strong', (change > 0 ? '+' : '') + change))
    feed.prepend(line)
    render(message)
    if (innerWidth <= 840) byId('walletMessage').scrollIntoView({ block: 'nearest' })
  }
  function reset() {
    posted = returned = breadReturned = mismatch = false
    reward = ''
    feed.replaceChildren()
    render(mixed() ? 'У сыроварни и пекарни ставка 5%. За пакет баллы не начисляем.'
      : 'Измените сумму покупки и проверьте, сколько баллов даст этот производитель.')
  }
  selector.onchange = () => { price.value = '400'; reset() }
  price.oninput = reset
  byId('walletReset').onclick = () => {
    reset()
    selector.focus()
  }
  byId('receiptMismatch').onclick = () => {
    if (posted || !mixed()) return
    mismatch = true
    render('В чеке ошибка. Баланс не изменился.')
    byId('pointsEarn').focus({ preventScroll: true })
    byId('pointsEarn').scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }
  byId('pointsEarn').onclick = () => {
    if (posted) return render('Этот чек уже учтён. Баланс остался прежним.')
    const corrected = mismatch
    mismatch = false
    posted = true
    if (corrected) return record('Покупка', earned(), 'Касса исправила номер. За сыр начислено 20 баллов, за хлеб ещё 6.')
    record('Покупка', earned(), earned() >= 10 ? 'Можно заказать награду за 10 баллов или вернуть товар.'
      : 'Для заказа награды нужно не меньше 10 баллов.')
  }
  byId('pointsSpend').onclick = () => {
    if (reward || earned() < 10 || returned) return
    reward = 'pending'
    record('Заказ награды', -10, 'Заказали подарок за 10 баллов. До выдачи заказ можно отменить.')
    focusDesk()
  }
  byId('cancelReward').onclick = () => {
    if (reward !== 'pending') return
    reward = ''
    record('Отмена заказа', 10, earned() ? 'Баллы вернулись на счёт.' : 'Возвращённые баллы погасили долг.')
  }
  byId('issueReward').onclick = () => nextStep('pending', 'lost')
  byId('checkReward').onclick = () => nextStep('lost', 'recorded')
  byId('voidReward').onclick = () => nextStep('recorded', 'voided')
  byId('claimReward').onclick = () => nextStep('voided', 'open')
  byId('confirmClaim').onclick = () => nextStep('open', 'confirmed')
  byId('refundReward').onclick = () => {
    if (reward !== 'confirmed') return
    reward = 'refunded'
    record('Возврат по заявке № 17', 10, earned() >= 10 ? 'Все 10 баллов снова доступны.'
      : earned() ? 'Часть баллов погасила долг. Остаток снова доступен.' : 'Все 10 баллов пошли на погашение долга.')
    focusDesk()
  }
  byId('returnBread').onclick = () => {
    if (!posted || !mixed() || returned || breadReturned) return
    const before = earned()
    breadReturned = true
    record('Возврат одной буханки', earned() - before, 'Осталась одна буханка за 60 ₽. Это меньше 100 ₽, поэтому мы списали все 6 баллов за хлеб.')
  }
  byId('returnAll').onclick = () => {
    if (!posted || returned) return
    const before = earned()
    returned = true
    const message = reward === 'pending' ? 'Баллы за покупку списаны. Отмените заказ награды, чтобы погасить долг.'
      : reward && reward !== 'refunded' ? 'Баллы за покупку списаны. Долг в 10 баллов сохранится до возврата баллов или следующего начисления.'
        : 'Возврат завершён. Для другого расчёта нажмите «Начать заново».'
    record(breadReturned ? 'Возврат остатка' : 'Возврат покупки', -before, message)
  }
  reset()

  const demo = new URLSearchParams(location.search).get('demo')
  if (demo === 'mismatch') {
    activate('points', true)
    byId('receiptMismatch').click()
    // A fragment can move the page after the first layout.
    window.addEventListener('load', () => requestAnimationFrame(() => {
      if (mismatch && !byId('proto-points').hidden) {
        const button = byId('pointsEarn')
        if (document.activeElement === document.body) button.focus({ preventScroll: true })
        button.scrollIntoView({ block: 'end', behavior: 'instant' })
      }
    }), { once: true })
  }
  if (demo === 'points') { activate('points', true); byId('pointsEarn').click() }
  if (demo === 'reward') {
    activate('points', true)
    byId('pointsEarn').click()
    byId('pointsSpend').click()
    window.addEventListener('load', () => requestAnimationFrame(() => {
      if (reward === 'pending' && !byId('proto-points').hidden &&
        [document.body, byId('issueReward'), byId('proto-points')].includes(document.activeElement)) focusDesk()
    }), { once: true })
  }
  if (demo === 'catalog') activate('catalog', true)
  if (['verify-sber', 'verify-cheese', 'verify-ivanteev'].includes(demo)) {
    activate('verify', true)
    showBrand(catalog.find(b => b.inn === (demo === 'verify-ivanteev' ? '9999000007' : '7700000001')))
  }
})()
