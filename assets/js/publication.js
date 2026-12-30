// Offline example. A rejection closes this card, a withdrawal keeps its number.
(function () {
  'use strict'
  const desk = document.getElementById('publication')
  if (!desk) return
  const field = id => desk.querySelector('#' + id)
  const primary = field('cardAction')
  const reject = field('cardReject')
  const reset = field('cardReset')
  let number = 1
  let revision = 0
  let state = 'draft'

  function render(next, message, focus) {
    state = next
    const published = state === 'published'
    const rejected = state === 'rejected'
    field('cardNumber').textContent = 'Карточка № ' + String(number).padStart(2, '0')
    field('cardVersion').textContent = 'Версия ' + revision
    field('cardState').textContent = published ? 'На витрине' : rejected ? 'Отклонён' : 'Черновик'
    field('cardNote').textContent = message
    field('buyerView').hidden = !published
    primary.textContent = published ? 'Снять с витрины' : rejected ? 'Новый черновик' : 'Одобрить'
    reject.hidden = state !== 'draft'
    reset.hidden = number === 1 && revision === 0
    if (focus) {
      primary.focus({ preventScroll: true })
      if (primary.getBoundingClientRect().bottom > window.innerHeight - 16) {
        primary.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      }
    }
  }

  function start(focus) {
    number = 1
    revision = 0
    render('draft', 'Товар виден только сыроварне и администратору. Примите решение за администратора.', focus)
  }

  primary.addEventListener('click', function () {
    if (state === 'rejected') {
      number += 1
      revision = 0
      render('draft', 'Сыроварня указала вес в новой карточке. Проверьте её перед публикацией.', true)
    } else if (state === 'published') {
      revision += 1
      render('draft', 'Сыр исчез из поиска. В истории сыроварни появилась запись «Сверьте состав с этикеткой». После сверки можно одобрить эту же карточку.', true)
    } else {
      revision += 1
      render('published', 'Покупатель может открыть паспорт сыра. Историю решений видят только сыроварня и администратор.', true)
    }
  })
  reject.addEventListener('click', function () {
    revision += 1
    render('rejected', 'Сыроварня получила отказ с пояснением «Укажите вес упаковки». Подайте новую карточку с весом.', true)
  })
  reset.addEventListener('click', () => start(true))
  start(false)
  desk.hidden = false
})()
