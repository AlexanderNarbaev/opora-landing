// Offline demonstration. Only the order state and the profile switch live in this tab.
(() => {
  'use strict'
  const byId = id => document.getElementById(id)
  const panel = byId('firstOrder')
  const paused = byId('bakerPaused')
  const next = byId('bakerNext')
  const other = byId('bakerOther')
  const reset = byId('bakerReset')
  const steps = {
    draft: {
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
  function render(blocked = false) {
    const step = steps[stage]
    const counted = stage === 'issued' || stage === 'confirm'
    byId('bakerStatus').textContent = step.status
    byId('bakerReceipt').textContent = counted || stage === 'cancelled' ? 'LOCAL-400' : '—'
    byId('bakerRevenue').textContent = counted ? '400 ₽' : '0 ₽'
    byId('bakerRole').textContent = step.role
    byId('bakerTask').textContent = blocked ? 'Действие недоступно' : step.title
    byId('bakerHelp').textContent = blocked
      ? 'Профиль приостановлен. Снимите отметку и повторите действие. Покупатель не увидит причину отказа.'
      : step.help
    other.hidden = !step.alternative
    other.textContent = step.alternative || ''
    next.hidden = !step.action
    next.textContent = step.action || ''
  }

  next.addEventListener('click', () => {
    const step = steps[stage]
    if (paused.checked && step.check) return render(true)
    stage = step.to
    render()
    if (next.hidden) reset.focus({ preventScroll: true })
  })
  other.addEventListener('click', () => {
    stage = steps[stage].back
    render()
    const target = next.hidden ? reset : next
    target.focus({ preventScroll: true })
  })
  paused.addEventListener('change', () => render())
  reset.addEventListener('click', () => {
    stage = 'draft'
    paused.checked = false
    render()
    next.focus({ preventScroll: true })
  })
  paused.checked = false
  render()
  panel.hidden = false
})()
