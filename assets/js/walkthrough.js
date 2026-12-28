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

  function render() {
    const region = role === 'region'
    const brand = role === 'brand'
    const paid = stage >= 2 && stage < 7
    const refunded = stage === 7
    roles.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.role === role)))
    bind('cheeseIcon').toggleAttribute('hidden', region)
    bind('chartIcon').toggleAttribute('hidden', !region)
    bind('demoLabel').textContent = region ? 'Центр поддержки бизнеса' : 'Ростовская область'
    bind('demoName').textContent = region ? 'Покупки за месяц' : brand ? 'Сыры на Дону' : 'Фермерский сыр'
    const stats = region
      ? stage < 5 ? [['Период', 'Февраль'], ['Отчёт', 'Месяц ещё открыт']]
        : [['Бренды', '2'], ['Покупатели', '4'], ['Покупали у одного бренда в разные дни', refunded ? 'Разбивка скрыта' : '2']]
      : brand
        ? [['Товар', 'Фермерский сыр'], ['Происхождение', stage ? 'Подтверждено' : 'На проверке'],
          ...(stage >= 2 ? [['Покупки за месяц', paid ? '2' : '1'], ['После возвратов', paid ? '700 ₽' : '300 ₽']] : [['Цена', '400 ₽']]),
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

    let guide
    if (region) {
      guide = stage < 5
        ? ['Когда появится отчёт', 'Центр поддержки увидит общие показатели после закрытия месяца. В отчёте нет имён покупателей и сумм чеков.']
        : refunded
          ? ['Исправленный отчёт', 'После возврата в одной группе осталось слишком мало покупателей. В новой версии видны только общие итоги.', 'Пройти ещё раз']
          : ['Кто вернулся за покупкой', 'Двое из четырёх покупателей снова выбрали тот же бренд. Два чека за один день мы бы посчитали за одну покупку. Посмотрите, что изменит возврат.', 'Перейти к возврату']
    } else if (brand) {
      guide = !stage
        ? ['Проверить сыроварню', 'Сверьте ИНН производителя и категорию товара с учебным реестром. Если они совпадут, покупатель увидит карточку сыра.', 'Сверить с реестром']
        : stage === 1
          ? ['Карточка доступна', 'Производитель и категория совпали. Теперь покупатель может открыть карточку товара.']
          : stage < 4
            ? ['Магазин ищет поставщика', 'В начале месяца покупатель взял сыра на 300 ₽, а сегодня ещё на 400 ₽. Магазин «Соседи» предложил обсудить поставки. Он разрешил передать свои контакты.', 'Согласиться на знакомство']
            : refunded
              ? ['Продажи после возврата', 'После исправления отчёта осталась одна покупка на 300 ₽. Магазин по-прежнему может связаться с сыроварней.', 'Посмотреть отчёт региона']
              : stage >= 5
                ? ['Месяц закрыт', 'Пекарня и сыроварня попали в отчёт центра поддержки. Поздний возврат изменит итоги обоих отчётов.']
                : ['Обе стороны согласны', 'Теперь сыроварня и магазин могут обсудить первую поставку. В конце месяца центр поддержки получит сводку по региону.', 'Закрыть учебный месяц']
    } else {
      guide = !stage
        ? ['Товар проходит проверку', 'Начните в кабинете производителя. Только после сверки появится возможность добавить учебный чек.']
        : refunded
          ? ['Возврат прошёл', 'С баланса списали 20 баллов за возвращённый сыр. Операторы уже пересчитали оба отчёта.', 'Что увидит производитель']
          : stage >= 5
            ? ['Покупатель вернул сыр', 'Месяц уже закрыт. Оформите полный возврат по учебному чеку за 400 ₽.', 'Вернуть покупку']
            : stage === 4
              ? ['Покупка учтена', 'Откройте кабинет производителя, чтобы закрыть учебный месяц.']
              : paid
              ? ['Чек принят один раз', 'В этом примере начисляем 5% от суммы покупки. Повторная отправка того же чека не добавит баллов.', 'Открыть кабинет производителя']
              : ['Производитель проверен', 'В учебном реестре совпали производитель и категория товара. Добавьте чек на 400 ₽, чтобы получить баллы.', 'Добавить учебный чек']
    }
    const step = [1, 2, 3, 4, 5, 6, 7, 7][stage]
    bind('demoIndex').textContent = refunded ? 'Итоги возврата' : 'Шаг ' + step + ' из 7'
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
    if (stage === 7) {
      if (role === 'region') return restart()
      role = role === 'buyer' ? 'brand' : 'region'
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
