(() => {
  'use strict'
  const byId = id => document.getElementById(id)
  const demo = byId('batchExample')
  if (!demo) return
  const root = demo.querySelector('.batch-desk')
  const sent = 24
  const input = byId('batchCount')
  const advance = byId('batchAction')
  const cancel = byId('batchCancel')
  const review = byId('batchReview')
  const reset = byId('batchReset')
  const title = byId('batchTitle')
  const packs = Array.from({ length: sent }, () => document.createElement('span'))
  byId('batchLots').append(...packs)
  const plurals = new Intl.PluralRules('ru')
  const format = new Intl.NumberFormat('ru-RU')
  function quantity(n, accusative = false) {
    const words = { one: accusative ? 'упаковку' : 'упаковка', few: 'упаковки', many: 'упаковок' }
    return format.format(n) + ' ' + words[plurals.select(n)]
  }

  let stage = 'ready'
  let received = null
  let firstReceipt = null
  let note = 'closed'
  const check = byId('batchCheck')
  const noteForm = byId('noteForm')
  const ref = byId('noteNumber')
  const amount = byId('noteQuantity')
  const propose = byId('notePropose')
  const approve = byId('noteApprove')
  const decline = byId('noteDecline')
  const history = byId('noteHistory')

  function show(focus = true) {
    const receiving = stage === 'sent'
    const cancelled = stage === 'cancelled'
    const ended = stage === 'done' || cancelled
    const delta = received === null ? null : received - sent
    packs.forEach((box, i) => {
      box.className = cancelled ? 'cancelled' : received === null ? '' : i < received ? 'received' : 'missing'
    })
    byId('batchSent').textContent = stage === 'ready' ? '—' : String(sent)
    byId('batchIn').textContent = received === null ? '—' : format.format(received)
    byId('batchDelta').textContent = delta === null ? '—' : (delta > 0 ? '+' : '') + format.format(delta)
    let label = 'Кабинет сыроварни'
    let headline = '24 упаковки сыра'
    let text = 'Магазин «Соседи» ждёт первую партию. После отправки сотрудник магазина запишет, сколько упаковок он получил.'
    let action = 'Отправить 24 упаковки'
    if (receiving) {
      label = 'Кабинет магазина'
      headline = 'Сколько упаковок приняли?'
      text = 'Сыроварня отправила 24 упаковки. Если партия не пришла, введите 0.'
      action = 'Записать приёмку'
    } else if (stage === 'filed') {
      label = 'Кабинет магазина'
      headline = 'Сыроварня открыла обращение'
      text = 'Ваша запись отличается от данных поставщика. Проверяющий пока не видит обращение. Передать ему обе записи?'
      action = 'Передать на разбор'
    } else if (stage === 'review') {
      label = 'Кабинет проверяющего'
      headline = 'Что предложить сторонам?'
      text = received === 0
        ? 'Магазин не получил товар. Предложите обеим сторонам сверить время отправки и связаться с перевозчиком.'
        : 'Расходятся записи о количестве. Предложите сторонам вместе пересчитать упаковки и сверить накладную.'
      action = 'Сохранить рекомендацию'
    } else if (stage === 'disputed' || stage === 'advised') {
      if (received === 0) {
        headline = 'Товар не пришёл'
      } else if (delta > 0) {
        headline = 'На ' + quantity(delta, true) + ' больше'
      } else {
        headline = 'Не хватает ' + format.format(-delta) + (delta === -1 || delta === -21 ? ' упаковки' : ' упаковок')
      }
      text = 'Сверьте количество с магазином. Если договориться не удалось, можно пригласить проверяющего.'
      if (stage === 'advised') {
        headline = 'Рекомендация для обеих сторон'
        text = (received === 0
          ? 'Сверьте время отправки и свяжитесь с перевозчиком.'
          : 'Вместе пересчитайте упаковки и сверьте накладную.') + ' Запись магазина осталась прежней. Подтвердите её после сверки.'
      }
      action = received ? 'Подтвердить ' + quantity(received, true) : 'Подтвердить отсутствие товара'
    } else if (ended) {
      label = 'Итог поставки'
      headline = cancelled ? 'Отправку отменили' : delta === 0 ? 'Магазин принял всю партию' : 'Количество сверили'
      text = cancelled ? 'Сыроварня отменила отправку до приёмки. Запись об отмене осталась в истории.'
        : received === 0 ? 'Обе стороны отметили, что товар не пришёл.'
        : delta === 0 ? 'Обе стороны указали по 24 упаковки. Можно отправлять следующую партию.'
        : 'Сыроварня подтвердила, что магазин принял ' + quantity(received, true) + '. В истории видны обе отметки. Можно оформлять следующую партию.'
    }
    if (note !== 'closed') {
      label = 'Кабинет магазина'
      if (note === 'entry' || note === 'different') {
        headline = note === 'entry' ? 'Сверьте свой экземпляр' : 'Экземпляры различаются'
        text = note === 'entry'
          ? 'Проверьте номер и количество по накладной магазина.'
          : 'Проверьте номер, включая начальные нули, и количество упаковок. Приёмка осталась прежней.'
      } else if (note === 'approval') {
        label = 'Кабинет сыроварни'
        headline = 'Согласовать пересчёт?'
        text = 'Сначала магазин указал ' + quantity(received, true) + '. После пересчёта он предлагает записать 24 упаковки. Решение за поставщиком.'
      } else if (note === 'matched') {
        label = 'Итог сверки'
        headline = 'Накладная совпала с приёмкой'
        text = 'Обе стороны указали один номер, дату и количество. Магазин принял 24 упаковки.'
      } else {
        headline = 'В накладной другое количество'
        text = (note === 'declined' ? 'Сыроварня оставила прежнюю отметку. ' : '') +
          'Оба экземпляра на 24 упаковки. Магазин указал ' + quantity(received, true) +
          '. Если при пересчёте нашли ровно 24, предложите исправить приёмку.'
      }
    }
    check.hidden = stage !== 'done' || note !== 'closed'
    byId('batchSlip').hidden = note === 'closed'
    noteForm.hidden = note !== 'entry' && note !== 'different'
    demo.classList.toggle('checking', !noteForm.hidden)
    propose.hidden = note !== 'quantity' && note !== 'declined'
    approve.hidden = decline.hidden = note !== 'approval'
    history.hidden = firstReceipt === null
    history.textContent = firstReceipt === null ? '' :
      'Сначала магазин указал ' + quantity(firstReceipt, true) + '. После пересчёта обе стороны подтвердили 24.'
    byId('batchRole').textContent = label
    title.textContent = headline
    byId('batchHelp').textContent = text
    byId('batchInput').hidden = input.disabled = !receiving
    cancel.hidden = !receiving
    review.hidden = stage !== 'disputed' && stage !== 'filed'
    review.textContent = stage === 'filed' ? 'Закрыть от имени сыроварни' : 'Открыть обращение'
    advance.textContent = action
    advance.hidden = ended
    if (focus) {
      const target = receiving ? input : title
      target.focus({ preventScroll: true })
      if (!noteForm.hidden) {
        const slip = byId('batchSlip').getBoundingClientRect()
        const first = Math.min(slip.top, byId('batchRole').getBoundingClientRect().top)
        const bottom = Math.max(slip.bottom, byId('noteCompare').getBoundingClientRect().bottom)
        const margin = byId('nav').getBoundingClientRect().bottom + 12
        const totals = byId('batchSent').previousElementSibling.getBoundingClientRect().top
        const top = bottom - totals + 10 <= window.innerHeight - margin ? Math.min(first, totals) : first
        const space = Math.max(0, window.innerHeight - margin - (bottom - top))
        window.scrollBy({ top: top - margin - space / 2, behavior: 'instant' })
        return
      }
      const desk = root.getBoundingClientRect()
      const margin = byId('nav').getBoundingClientRect().bottom + 12
      const room = window.innerHeight - margin - 10
      const totals = byId('batchSent').previousElementSibling.getBoundingClientRect().top
      const start = desk.bottom - totals <= room ? Math.min(desk.top, totals) : desk.top
      if (start < margin || desk.bottom > window.innerHeight) {
        const gap = Math.max(0, room - (desk.bottom - start))
        window.scrollBy({ top: start - margin - gap / 2, behavior: 'instant' })
      }
    }
  }

  byId('batchForm').addEventListener('submit', event => {
    event.preventDefault()
    if (stage === 'ready') stage = 'sent'
    else if (stage === 'sent') {
      received = input.valueAsNumber
      if (!Number.isInteger(received) || received < 0 || received > 1000000) return
      stage = received === sent ? 'done' : 'disputed'
    } else if (stage === 'filed') stage = 'review'
    else if (stage === 'review') stage = 'advised'
    else if (stage === 'disputed' || stage === 'advised') stage = 'done'
    show()
  })
  review.addEventListener('click', () => {
    if (stage === 'disputed') stage = 'filed'
    else if (stage === 'filed') stage = 'disputed'
    else return
    show()
  })
  cancel.addEventListener('click', () => {
    if (stage !== 'sent') return
    stage = 'cancelled'
    show()
  })
  check.addEventListener('click', () => {
    if (stage !== 'done' || note !== 'closed') return
    note = 'entry'
    show()
  })
  noteForm.addEventListener('submit', event => {
    event.preventDefault()
    if (note !== 'entry' && note !== 'different') return
    if (ref.value !== '0024' || amount.valueAsNumber !== sent) note = 'different'
    else note = received === sent ? 'matched' : 'quantity'
    show()
  })
  propose.addEventListener('click', () => {
    if (note !== 'quantity' && note !== 'declined') return
    note = 'approval'
    show()
  })
  approve.addEventListener('click', () => {
    if (note !== 'approval') return
    firstReceipt = received
    received = sent
    note = 'matched'
    show()
  })
  decline.addEventListener('click', () => {
    if (note !== 'approval') return
    note = 'declined'
    show()
  })
  reset.addEventListener('click', () => {
    noteForm.reset()
    firstReceipt = null
    note = 'closed'
    stage = 'ready'
    received = null
    input.value = '22'
    show()
  })
  demo.hidden = reset.hidden = false
  show(false)
})()

// This public example never transmits a choice or records consent.
;(() => {
  'use strict'
  const board = document.querySelector('#offers .offer-board')
  if (!board) return
  const rows = [...board.querySelectorAll('[data-offer]')]
  const result = board.querySelector('#offerResult')
  const next = board.querySelector('#offerNext')
  const initial = result.textContent
  const start = next.querySelector('#offerStart')
  const ledger = next.querySelector('#offerLedger')
  const progress = ledger.querySelector('progress')
  const total = progress.max
  const first = 16
  const stage = ledger.querySelector('#offerStage')
  const actions = ledger.querySelector('#offerActions')
  let previous

  function show(title, details, accepted, choices = []) {
    stage.textContent = title
    ledger.querySelector('#offerUpdate').textContent = details
    progress.value = accepted
    ledger.querySelector('#offerIn').textContent = accepted
    ledger.querySelector('#offerLeft').textContent = total - accepted
    actions.replaceChildren()
    for (const [label, act] of choices) {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'action ghost'
      button.textContent = label
      button.addEventListener('click', act)
      actions.append(button)
    }
    stage.focus()
  }

  function confirmed(count) {
    const rest = total - count
    show('Вторая партия', 'Магазин и пекарня сверили первую партию. Оставшиеся упаковки приехали второй партией. Их столько, сколько указано в накладной.', count, [
      [`Принять ещё ${rest}`, () => show('Заказ выполнен', `Магазин принял все ${total} упаковки. В первой партии было ${count}, во второй ${rest}. Пекарня видит тот же итог.`, total)],
      ['Проверить отправку пекарни', () => checkDispatch(count)],
    ])
  }

  function checkDispatch(count) {
    const rest = total - count
    show('Пекарня ждёт подтверждения', 'Пекарь записал вторую отправку, но связь прервалась. Теперь он может проверить, сохранилась ли запись.', count, [
      ['Найти партию в истории', () => show('Партия № 2 в истории заказа',
        `Пекарня отправила ${rest} упаковок. Магазин ещё не отметил приёмку. В итог заказа вошла только первая партия.`, count, [
          ['К приёмке', () => confirmed(count)],
        ])],
    ])
  }

  start.addEventListener('click', () => {
    start.hidden = true
    ledger.hidden = false
    ledger.querySelector('#offerSupplier').textContent = previous.closest('[data-offer]').querySelector('span').textContent + ' · Заказ на ' + total + ' уп.'
    show('Первая партия', 'В примере стороны уже договорились о поставке. В накладной 16 упаковок. Сколько пришло в магазин?', 0, [
      ['Принять 16', () => confirmed(first)],
      ['Принять 14', () => show('Не хватает двух упаковок', 'Магазин насчитал 14 из 16. Теперь вы в роли поставщика. До сверки эта партия не входит в итог.', 0, [
        ['Подтвердить 14 упаковок', () => confirmed(14)],
      ])],
    ])
  })
  for (const row of rows) {
    const button = row.querySelector('button')
    button.hidden = false
    button.addEventListener('click', () => {
      previous = button
      for (const item of rows) item.querySelector('button').hidden = true
      row.classList.add('chosen')
      result.textContent = row.dataset.offer === 'fast'
        ? 'Вы выбрали поставщика «Пекарня». Весь заказ обойдётся на 10,05 ₽ дороже. Булочки испекут на 2 дня раньше.'
        : 'Вы выбрали поставщика «Сдоба». Весь заказ обойдётся на 10,05 ₽ дешевле. Булочки испекут на 2 дня позже.'
      next.hidden = false
      start.focus()
    })
  }
  next.querySelector('#offerReset').addEventListener('click', () => {
    next.hidden = true
    ledger.hidden = true
    start.hidden = false
    result.textContent = initial
    for (const row of rows) {
      row.classList.remove('chosen')
      row.querySelector('button').hidden = false
    }
    previous.focus()
  })
})()
