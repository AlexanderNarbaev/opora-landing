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
    } else if (stage === 'disputed') {
      if (received === 0) {
        headline = 'Товар не пришёл'
      } else if (delta > 0) {
        headline = 'На ' + quantity(delta, true) + ' больше'
      } else {
        headline = 'Не хватает ' + format.format(-delta) + (delta === -1 || delta === -21 ? ' упаковки' : ' упаковок')
      }
      text = 'Магазин указал другое количество. Свяжитесь с ним и сверьте данные перед подтверждением.'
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
      if (desk.bottom > window.innerHeight || desk.top < 82) root.scrollIntoView({ block: 'center' })
    }
  }

  byId('batchForm').addEventListener('submit', event => {
    event.preventDefault()
    if (stage === 'ready') stage = 'sent'
    else if (stage === 'sent') {
      received = input.valueAsNumber
      if (!Number.isInteger(received) || received < 0 || received > 1000000) return
      stage = received === sent ? 'done' : 'disputed'
    } else if (stage === 'disputed') stage = 'done'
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
