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
  reset.addEventListener('click', () => {
    stage = 'ready'
    received = null
    input.value = '22'
    show()
  })
  demo.hidden = reset.hidden = false
  show(false)
})()
