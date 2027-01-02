(() => {
  'use strict'
  const root = document.querySelector('#walkthrough')
  if (!root) return
  const roles = [...root.querySelectorAll('[data-role]')]
  const bind = id => root.querySelector('#' + id)
  const advance = bind('advanceDemo')
  const reset = bind('restartDemo')
  const rows = bind('demoRows')
  let role = 'brand'
  let stage = 0
  const paths = ['brand', 'buyer', 'buyer', 'brand', 'brand', 'region', 'buyer', 'buyer']
  const names = { brand: 'К производителю', buyer: 'К покупателю', region: 'К отчёту региона' }

  const panel = bind('regionStep')
  const choose = bind('regionChoose')
  const options = bind('regionOptions')
  const save = bind('regionSave')
  const result = bind('regionResult')
  const choices = [...options.querySelectorAll('input')]
  const decisions = new Map()

  function showInView(target) {
    const margin = document.querySelector('#nav').getBoundingClientRect().bottom + 12
    const space = innerHeight - margin - 12
    const sheet = bind('demoSheet').getBoundingClientRect()
    const block = target.getBoundingClientRect()
    const end = Math.max(block.bottom, advance.getBoundingClientRect().bottom)
    let start = block.top
    const tabs = root.getBoundingClientRect().top
    if (target === choose && stage === 5 && block.bottom - tabs <= space) {
      start = tabs
    } else if (sheet.height <= space) start = sheet.top - (space - sheet.height) / 2
    else if (end - block.top <= space) start = Math.max(sheet.top, end - space)
    window.scrollBy({ top: start - margin, behavior: 'instant' })
  }

  function showDecision() {
    const edition = stage === 9 ? 2 : 1
    const current = decisions.get(edition)
    const stale = stage === 7 || stage === 8
    panel.hidden = role !== 'region' || stage < 5 || (stale && !current)
    choose.hidden = stale || Boolean(current)
    options.hidden = true
    save.disabled = true
    choices.forEach(input => { input.checked = false })
    bind('regionExpand').hidden = edition === 2
    result.hidden = !current
    result.classList.toggle('outdated', stale)
    bind('regionStatus').textContent = stale ? 'Решение требует пересмотра' : 'Выбор по версии ' + edition
    bind('regionProposal').textContent = current || ''
  }

  choose.addEventListener('click', () => {
    choose.hidden = true
    options.hidden = false
    choices[0].focus({ preventScroll: true })
    showInView(options)
  })
  options.addEventListener('change', () => { save.disabled = !options.querySelector('input:checked') })
  bind('regionCancel').addEventListener('click', () => {
    showDecision()
    choose.focus({ preventScroll: true })
    showInView(choose)
  })
  save.addEventListener('click', () => {
    const selected = options.querySelector('input:checked')
    if (!selected || panel.hidden || options.hidden || selected.closest('[hidden]')) return
    decisions.set(stage === 9 ? 2 : 1, selected.parentElement.textContent.trim())
    render()
    result.focus({ preventScroll: true })
    showInView(result)
  })

  function guideFor(role, stage) {
    if (role === 'region') {
      if (stage < 5) return ['Когда появится отчёт', 'Центр поддержки увидит общие показатели после закрытия месяца. В отчёте нет имён покупателей и сумм чеков.']
      if (stage === 7) return ['В отчёте есть расхождение', 'Цифры пока прежние. После возврата координатор поручил сверить оба отчёта с чеками.', 'Показать пересчёт']
      if (stage === 8) return ['Сводка на проверке', 'Отчёт производителя уже исправлен. Для региона автор подготовил сводку без разбивки. Пока второй сотрудник сверяет расчёт, здесь остаются прежние цифры.', 'Показать решение']
      if (stage === 9 && decisions.has(2)) return ['Новый выбор региона', 'Вы записали предложение для коллег по исправленной сводке. Разбивка по визитам осталась скрытой.', 'Пройти ещё раз']
      if (stage === 9) return ['Исправленный отчёт', 'После возврата одна из групп стала слишком мала для публикации. Регион видит общие итоги без разбивки по повторным покупкам. Выберите следующий шаг заново.', 'Пройти ещё раз']
      if (decisions.has(1)) return ['Что изменит возврат', 'Вы записали предложение для коллег. Проверьте, можно ли на него опираться, если покупатель вернёт товар.', 'Перейти к возврату']
      return ['Повторные покупки', 'Двое из четырёх покупателей вернулись за товаром той же марки. Что предложить коллегам?', 'Перейти к возврату']
    }
    if (role === 'brand') {
      if (!stage) return ['Проверить сыроварню', 'Сверьте ИНН производителя и категорию товара с учебным реестром. Если они совпадут, покупатель увидит карточку сыра.', 'Сверить с реестром']
      if (stage === 1) return ['Карточка доступна', 'Производитель и категория совпали. Теперь покупатель может открыть карточку товара.']
      if (stage < 4) return ['Магазин ищет поставщика', 'Магазин «Соседи» ищет местный сыр. Он разрешил передать свои контакты, чтобы обсудить поставки.', 'Согласиться на знакомство']
      if (stage === 7) return ['Продажи нужно уточнить', 'В отчёте ещё две покупки на 700 ₽. После возврата сыроварня увидела предупреждение. Теперь сотрудники сверят продажи с чеками.', 'Что увидит регион']
      if (stage >= 8) return ['Продажи после возврата', 'После исправления отчёта осталась одна покупка на 300 ₽. Магазин по-прежнему может связаться с сыроварней.', 'Посмотреть отчёт региона']
      if (stage >= 5) return ['Месяц закрыт', 'Сыроварня видит итоги по чекам программы за февраль. В отчёте нет имён и истории покупок отдельных людей.']
      return ['Обе стороны согласны', 'Сыроварня и магазин могут обсудить первую поставку. Когда оператор закроет месяц, сыроварня увидит число покупок и общую сумму.', 'Дождаться итогов месяца']
    }
    if (!stage) return ['Товар проходит проверку', 'Начните в кабинете производителя. Только после сверки появится возможность добавить учебный чек.']
    if (stage >= 7) return ['Возврат прошёл', 'С вашего счёта списали 20 баллов. Итоги февраля изменятся после сверки.', 'Что увидит производитель']
    if (stage >= 5) return ['Февраль уже закрыт', 'Оформите полный возврат по учебному чеку за 400 ₽.', 'Вернуть покупку']
    if (stage === 4) return ['Покупка учтена', 'Перейдите к производителю и дождитесь итогов месяца.']
    if (stage >= 2) return ['Чек принят один раз', 'В этом примере начисляем 5% от суммы покупки. Повторная отправка того же чека не добавит баллов.', 'Открыть кабинет производителя']
    return ['Данные совпали', '3 февраля вы купили сыр этой марки на 300 ₽. Добавьте второй чек от 12 февраля на 400 ₽, чтобы получить баллы.', 'Добавить учебный чек']
  }

  function render() {
    const region = role === 'region'
    const brand = role === 'brand'
    const paid = stage >= 2 && stage < 7
    const refunded = stage >= 7
    const salesCorrected = stage >= 8
    const regionCorrected = stage === 9
    roles.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.role === role)))
    bind('cheeseIcon').toggleAttribute('hidden', region)
    bind('chartIcon').toggleAttribute('hidden', !region)
    bind('demoLabel').textContent = region ? 'Центр поддержки бизнеса' : 'Учебный регион'
    bind('demoName').textContent = region ? 'Покупки за месяц' : brand ? 'Сыры на Дону' : 'Фермерский сыр'
    const stats = region
      ? stage < 5 ? [['Период', 'Февраль'], ['Отчёт', 'Месяц ещё открыт']]
        : [['Бренды', '2'], ['Покупатели', '4'], ['Покупали у одного бренда в разные дни', regionCorrected ? 'Разбивка скрыта' : '2']]
      : brand
        ? [['Товар', 'Фермерский сыр'], ['Учебный реестр', stage ? 'Данные совпали' : 'На проверке'],
          ...(stage < 2 ? [['Цена', '400 ₽']] : stage < 5 ? [['Отчёт', 'Месяц ещё открыт']]
            : [['Покупки за месяц', salesCorrected ? '1' : '2'], ['После возвратов', salesCorrected ? '300 ₽' : '700 ₽']]),
          ...(stage >= 4 ? [['Магазин', 'Контакт открыт']] : [])]
        : [['Производитель', 'Сыры на Дону'], ['Цена', '400 ₽'],
          ['Чек', refunded ? 'Полный возврат' : paid ? 'Подтверждён' : 'Нет покупки'],
          ['За этот чек', paid ? '20 баллов' : '0 баллов']]
    rows.replaceChildren(...stats.map(([term, value]) => {
      const row = document.createElement('div')
      const label = document.createElement('dt')
      const amount = document.createElement('dd')
      label.textContent = term
      amount.textContent = value
      row.append(label, amount)
      return row
    }))

    showDecision()
    const guide = guideFor(role, stage)
    const step = stage + 1
    bind('demoIndex').textContent = 'Шаг ' + step + ' из ' + bind('demoProgress').max
    bind('demoProgress').value = step
    bind('demoTitle').textContent = guide[0]
    bind('demoHint').textContent = guide[1]
    advance.textContent = guide[2] || names[paths[stage]]
    bind('introShipment').hidden = !brand || stage !== 4
  }

  function restart() {
    decisions.clear()
    role = 'brand'
    stage = 0
    render()
  }

  roles.forEach(button => button.addEventListener('click', () => {
    role = button.dataset.role
    render()
  }))
  advance.addEventListener('click', () => {
    if (stage >= 7) {
      if (role === 'region') {
        if (stage === 9) return restart()
        stage++
      } else {
        role = role === 'buyer' ? 'brand' : 'region'
      }
    } else {
      if (role === 'brand' && stage === 2) stage = 3
      if (role === 'buyer' && stage === 5) stage = 6
      if (role === paths[stage]) stage++
      role = paths[stage]
    }
    render()
    if (!panel.hidden) showInView(result.hidden ? choose : result)
  })
  reset.addEventListener('click', restart)
  restart()
  const start = new URLSearchParams(location.search).get('demo')
  if (start === 'meeting') {
    stage = 3
    render()
    window.addEventListener('load', () => {
      if (location.hash !== '#walkthrough' || stage !== 3 || role !== 'brand') return
      advance.focus({ preventScroll: true })
      showInView(bind('demoTitle'))
    }, { once: true })
  }
  if (start === 'region') {
    stage = 5
    role = 'region'
    render()
    window.addEventListener('load', () => {
      if (location.hash === '#walkthrough' && stage === 5) showInView(choose)
    }, { once: true })
  }
  root.hidden = false
})()
