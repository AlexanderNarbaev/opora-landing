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

  function guideFor(role, stage) {
    if (role === 'region') {
      if (stage < 5) return ['Когда появится отчёт', 'Центр поддержки увидит общие показатели после закрытия месяца. В отчёте нет имён покупателей и сумм чеков.']
      if (stage === 7) return ['В отчёте есть расхождение', 'После возврата прежнюю разбивку нужно проверить. Пока видны итоги закрытого месяца. Координатор поручил сотрудникам сверить оба отчёта с чеками.', 'Показать пересчёт']
      if (stage === 8) return ['Сводка на проверке', 'Отчёт производителя уже исправлен. Для региона автор подготовил сводку без разбивки. Пока второй сотрудник сверяет расчёт, здесь остаются прежние цифры.', 'Показать решение']
      if (stage === 9) return ['Исправленный отчёт', 'После возврата в одной группе осталось слишком мало покупателей. В новой версии видны только общие итоги.', 'Пройти ещё раз']
      return ['Кто вернулся за покупкой', 'Двое из четырёх покупателей снова выбрали тот же бренд. Два чека за один день мы бы посчитали за одну покупку. Посмотрите, что изменит возврат.', 'Перейти к возврату']
    }
    if (role === 'brand') {
      if (!stage) return ['Проверить сыроварню', 'Сверьте ИНН производителя и категорию товара с учебным реестром. Если они совпадут, покупатель увидит карточку сыра.', 'Сверить с реестром']
      if (stage === 1) return ['Карточка доступна', 'Производитель и категория совпали. Теперь покупатель может открыть карточку товара.']
      if (stage < 4) return ['Магазин ищет поставщика', 'В начале месяца покупатель взял сыра на 300 ₽, а сегодня ещё на 400 ₽. Магазин «Соседи» предложил обсудить поставки. Он разрешил передать свои контакты.', 'Согласиться на знакомство']
      if (stage === 7) return ['Продажи нужно уточнить', 'В отчёте ещё две покупки на 700 ₽. После возврата сыроварня увидела предупреждение. Теперь сотрудники сверят продажи с чеками.', 'Что увидит регион']
      if (stage >= 8) return ['Продажи после возврата', 'После исправления отчёта осталась одна покупка на 300 ₽. Магазин по-прежнему может связаться с сыроварней.', 'Посмотреть отчёт региона']
      if (stage >= 5) return ['Месяц закрыт', 'Пекарня и сыроварня попали в отчёт центра поддержки. Поздний возврат изменит итоги обоих отчётов.']
      return ['Обе стороны согласны', 'Теперь сыроварня и магазин могут обсудить первую поставку. В конце месяца центр поддержки получит сводку по региону.', 'Закрыть учебный месяц']
    }
    if (!stage) return ['Товар проходит проверку', 'Начните в кабинете производителя. Только после сверки появится возможность добавить учебный чек.']
    if (stage >= 7) return ['Возврат прошёл', 'С баланса списали 20 баллов за возвращённый сыр. В отчётах за закрытый месяц возврат учитывают после проверки.', 'Что увидит производитель']
    if (stage >= 5) return ['Покупатель вернул сыр', 'Месяц уже закрыт. Оформите полный возврат по учебному чеку за 400 ₽.', 'Вернуть покупку']
    if (stage === 4) return ['Покупка учтена', 'Откройте кабинет производителя, чтобы закрыть учебный месяц.']
    if (stage >= 2) return ['Чек принят один раз', 'В этом примере начисляем 5% от суммы покупки. Повторная отправка того же чека не добавит баллов.', 'Открыть кабинет производителя']
    return ['Производитель проверен', 'В учебном реестре совпали производитель и категория товара. Добавьте чек на 400 ₽, чтобы получить баллы.', 'Добавить учебный чек']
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
    bind('demoLabel').textContent = region ? 'Центр поддержки бизнеса' : 'Ростовская область'
    bind('demoName').textContent = region ? 'Покупки за месяц' : brand ? 'Сыры на Дону' : 'Фермерский сыр'
    const stats = region
      ? stage < 5 ? [['Период', 'Февраль'], ['Отчёт', 'Месяц ещё открыт']]
        : [['Бренды', '2'], ['Покупатели', '4'], ['Покупали у одного бренда в разные дни', regionCorrected ? 'Разбивка скрыта' : '2']]
      : brand
        ? [['Товар', 'Фермерский сыр'], ['Происхождение', stage ? 'Подтверждено' : 'На проверке'],
          ...(stage >= 2 ? [['Покупки за месяц', salesCorrected ? '1' : '2'], ['После возвратов', salesCorrected ? '300 ₽' : '700 ₽']] : [['Цена', '400 ₽']]),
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

    const guide = guideFor(role, stage)
    const step = stage + 1
    bind('demoIndex').textContent = 'Шаг ' + step + ' из ' + bind('demoProgress').max
    bind('demoProgress').value = step
    bind('demoTitle').textContent = guide[0]
    bind('demoHint').textContent = guide[1]
    advance.textContent = guide[2] || names[paths[stage]]
  }

  function restart() {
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
  })
  reset.addEventListener('click', restart)
  restart()
  if (new URLSearchParams(location.search).get('demo') === 'region') {
    stage = 5
    role = 'region'
    render()
  }
  root.hidden = false
})()
