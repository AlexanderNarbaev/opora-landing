// Offline exercise. The offer and order exist in this tab only.
(() => {
  'use strict'
  const byId = id => document.getElementById(id)
  const panel = byId('firstOrder')
  const paused = byId('bakerPaused')
  const next = byId('bakerNext')
  const other = byId('bakerOther')
  const contact = byId('bakerContact')
  const clock = byId('bakerClock')
  const hours = byId('bakerHours')
  const result = byId('bakerResult')
  const discovery = byId('bakerDiscovery')
  const buyer = byId('bakerBuyer')
  const seller = byId('bakerSeller')
  const answers = byId('bakerAnswers')
  const reset = byId('bakerReset')
  const filters = byId('bakerSearch')
  const region = byId('bakerRegion')
  const product = byId('bakerProduct')
  const withdraw = byId('bakerWithdraw')
  const steps = {
    draft: {
      status: 'Черновик', role: 'Пекарь', title: 'Предложите партию булочек',
      help: 'Участники увидят десять булочек за 400 ₽ в регионе 61. ИНН и код профиля останутся скрытыми.',
      action: 'Опубликовать на 7 дней', to: 'search', check: true,
      alternative: 'Заказать по коду', back: 'direct'
    },
    search: {
      status: 'В поиске', role: 'Покупатель', title: 'Найдите выпечку в своём регионе',
      help: 'Пекарь опубликовал предложение. Попробуйте найти его без кода профиля.',
      action: 'Найти предложения', to: 'found'
    },
    empty: {
      status: 'В поиске', role: 'Покупатель', title: 'Ничего не нашли',
      help: 'Сейчас по этим условиям предложений нет. Проверьте регион и товар или повторите поиск позже.',
      action: 'Найти предложения', to: 'found'
    },
    found: {
      status: 'В поиске', role: 'Покупатель', title: 'Булочки · 10 шт. за 400 ₽',
      help: 'Пекарь из Ростовской области. Цена за всю партию.',
      action: 'Заказать партию', to: 'open', check: true, alternative: 'Изменить поиск', back: 'search'
    },
    hidden: {
      status: 'Показ прекращён', role: 'Пекарь', title: 'Предложение снято',
      help: 'Новые заказы по этой карточке больше не принимаются. Для другой цены нужно новое предложение.'
    },
    direct: {
      status: 'Черновик', role: 'Покупатель', title: 'Отправьте заказ',
      help: 'Пекарь передал вам код профиля. Сервис проверит, может ли он принять новый заказ.',
      action: 'Отправить заказ', to: 'open', check: true
    },
    open: {
      status: 'Ждёт ответа', role: 'Пекарь', title: 'Принять заказ на 400 ₽?',
      help: 'При приёме сервис снова проверит статус. Пока вы не ответили, покупатель может отозвать заказ.',
      action: 'Принять заказ', to: 'accepted', check: true, alternative: 'Отозвать заказ', back: 'closed'
    },
    closed: {
      status: 'Заказ закрыт', role: 'Покупатель', title: 'Заказ отозван',
      help: 'Пекарь ещё не принял заказ. В истории останется запись без чека.'
    },
    accepted: {
      status: 'Заказ принят', role: 'Покупатель', title: 'Как забрать булочки?',
      help: 'Предложите обменяться почтой. Адреса откроются только с согласия обоих участников и только по этому заказу.',
      action: 'Предложить обмен', to: 'invited', alternative: 'Уже договорились', back: 'paid'
    },
    invited: {
      status: 'Заказ принят', role: 'Пекарь', title: 'Открыть почту?',
      help: 'Покупатель согласен. Обмен действует до 48 часов с его запроса. Отказ не отменит заказ.',
      action: 'Разрешить обмен', to: 'shared', alternative: 'Отказаться от обмена', back: 'refused'
    },
    shared: {
      status: 'Заказ принят', role: 'Покупатель', title: 'Оба участника согласились',
      help: 'Уточните место и время. Адрес вымышленный. Отзыв не удалит сохранённые копии.',
      action: 'Договорились', to: 'paid', alternative: 'Отозвать согласие', back: 'refused'
    },
    refused: {
      status: 'Заказ принят', role: 'Пекарь', title: 'Обмен закрыт',
      help: 'Почта скрыта, заказ на 400 ₽ сохранился. Предположим, вы договорились о выдаче лично, а покупатель уже забрал и оплатил булочки.',
      action: 'Запросить чек', to: 'lost', check: true
    },
    paid: {
      status: 'Заказ принят', role: 'Пекарь', title: 'Покупатель забрал булочки',
      help: 'Предположим, покупатель уже заплатил вам напрямую. Теперь можно запросить чек.',
      action: 'Запросить чек', to: 'lost', check: true
    },
    lost: {
      status: 'Нет ответа', role: 'Пекарь', title: 'Связь прервалась',
      help: 'Касса не ответила. Поищите чек по этому заказу. Поиск доступен и после приостановки профиля.',
      action: 'Найти выданный чек', to: 'issued'
    },
    issued: {
      status: 'Чек выдан', role: 'Пекарь и покупатель', title: 'Чек найден по номеру заказа',
      help: 'Касса успела выдать чек до сбоя. В обоих кабинетах виден тот же номер. Если пекарь вернул деньги, можно отменить чек.',
      action: 'Отменить чек', to: 'confirm'
    },
    confirm: {
      status: 'Чек выдан', role: 'Пекарь', title: 'Покупатель получил деньги обратно?',
      help: 'После подтверждения кассы сумма уйдёт из выручки за месяц выдачи. Отменять чек можно только после сверки.',
      action: 'Подтвердить отмену', to: 'cancelled', alternative: 'Оставить чек', back: 'issued'
    },
    cancelled: {
      status: 'Чек отменён', role: 'Пекарь и покупатель', title: 'Касса подтвердила отмену',
      help: 'Обе стороны видят отмену. Номер остался в истории. В выручке по заказу теперь 0 ₽.'
    }
  }

  let stage = 'draft'
  let published = false
  let fromSearch = false
  const browsing = () => ['search', 'empty', 'found'].includes(stage)
  function updateTiming() {
    clock.hidden = browsing() || ['draft', 'direct', 'hidden'].includes(stage)
    if (clock.hidden) {
      result.textContent = ''
      return
    }
    const origin = fromSearch ? 'По карточке' : 'По коду'
    const term = Number(hours.value) <= 48 ? 'в срок' : 'позже срока'
    const receipt = stage === 'cancelled' ? 'Чек отменён'
      : stage === 'issued' || stage === 'confirm' ? 'Чек действует' : 'Чек пока не подтверждён'
    result.textContent = origin + ' · ' + term + '. ' + receipt + '.'
  }
  hours.addEventListener('change', updateTiming)

  function updateDiscovery() {
    discovery.hidden = stage !== 'issued'
    if (stage === 'draft' || stage === 'cancelled') {
      buyer.value = seller.value = 'NONE'
      answers.textContent = ''
      discovery.open = false
    }
    if (discovery.hidden) return
    if (buyer.value === 'NONE' || seller.value === 'NONE') {
      answers.textContent = 'Пока нет двух ответов. По заказу нельзя судить, где люди познакомились.'
    } else if (buyer.value !== seller.value) {
      answers.textContent = 'Ответы различаются. Такую пару учитываем отдельно.'
    } else if (buyer.value === 'HERE') {
      answers.textContent = 'Оба указали площадку. Даже если покупатель вернётся, пару учтём один раз.'
    } else {
      answers.textContent = 'Оба указали другое место. Они знали друг друга до заказа на площадке.'
    }
  }
  discovery.addEventListener('change', updateDiscovery)

  function render(blocked = false) {
    updateDiscovery()
    updateTiming()
    const step = steps[stage]
    const counted = stage === 'issued' || stage === 'confirm'
    filters.hidden = stage !== 'search' && stage !== 'empty'
    withdraw.hidden = !published || !(browsing() || stage === 'open')
    byId('bakerCaption').textContent = browsing() || stage === 'draft' || stage === 'hidden'
      ? 'Предложение пекаря' : 'Учебный заказ № 01 · ' + (fromSearch ? 'Из поиска' : 'По коду')
    byId('bakerStatus').textContent = step.status
    byId('bakerReceipt').textContent = counted || stage === 'cancelled' ? 'LOCAL-400' : '—'
    byId('bakerRevenue').textContent = counted ? '400 ₽' : '0 ₽'
    byId('bakerRole').textContent = step.role
    byId('bakerTask').textContent = blocked ? 'Действие недоступно' : step.title
    byId('bakerHelp').textContent = blocked
      ? 'Профиль приостановлен. Снимите отметку и повторите действие. Покупатель не увидит причину отказа.'
      : stage === 'open' && fromSearch && !published
        ? 'Карточка снята с показа. Заказ сохранился. Пекарь может принять его на прежних условиях.'
        : step.help
    paused.closest('label').hidden = ['accepted', 'invited', 'shared'].includes(stage)
    contact.hidden = stage !== 'shared'
    contact.textContent = contact.hidden ? '' : 'Почта пекаря · pekar@example.test'
    other.hidden = !step.alternative
    other.textContent = step.alternative || ''
    next.hidden = !step.action
    next.textContent = step.action || ''
  }

  function advance(blocked = false) {
    render(blocked)
    const target = next.hidden ? reset : next
    target.focus({ preventScroll: true })
    const controls = target.closest('.baker-control')
    const title = byId('bakerTask')
    const space = window.innerHeight - 112
    if (window.innerWidth > 820 && panel.offsetHeight <= space) {
      const box = panel.getBoundingClientRect()
      if (box.top < 88 || box.bottom > innerHeight - 16) {
        window.scrollBy({ top: box.top - 92, behavior: 'instant' })
      }
    } else if (controls.offsetHeight <= space) {
      controls.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    } else if (target.getBoundingClientRect().bottom - controls.getBoundingClientRect().top <= space) {
      window.scrollBy({ top: controls.getBoundingClientRect().top - 92, behavior: 'instant' })
    } else if (target.getBoundingClientRect().bottom - title.getBoundingClientRect().top <= space) {
      window.scrollBy({ top: title.getBoundingClientRect().top - 92, behavior: 'instant' })
    } else {
      target.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    }
  }

  next.addEventListener('click', () => {
    const step = steps[stage]
    if (!step.to) return
    if (paused.checked && step.check) return advance(true)
    if (stage === 'draft') published = true
    if (stage === 'found') fromSearch = true
    const matches = !paused.checked && region.value === '61' && product.value === 'BUN'
    stage = step.to === 'found' && !matches ? 'empty' : step.to
    advance()
  })
  other.addEventListener('click', () => {
    if (!steps[stage].back) return
    stage = steps[stage].back
    advance()
  })
  filters.addEventListener('change', () => {
    if (!browsing()) return
    stage = 'search'
    render()
  })
  withdraw.addEventListener('click', () => {
    if (withdraw.hidden) return
    published = false
    if (browsing()) stage = 'hidden'
    advance()
  })
  paused.addEventListener('change', () => render())
  reset.addEventListener('click', () => {
    stage = 'draft'
    fromSearch = published = false
    hours.value = '36'
    region.value = '61'
    product.value = 'BUN'
    paused.checked = false
    advance()
  })
  paused.checked = false
  render()
  panel.hidden = false
})()
