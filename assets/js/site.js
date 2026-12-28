/**
 * Опора — shared interactions for index + audience pages
 * Vanilla JS, no dependencies
 *
 * Handles: mobile nav, scroll shadow, smooth anchor scroll, mailto contact form.
 * The clickable MVP prototype is handled separately by assets/js/prototype.js.
 */

(function () {
    'use strict';

    /* ---- Navigation: scroll shadow ---- */
    var nav = document.getElementById('nav');
    if (nav) {
        window.addEventListener('scroll', function () {
            nav.classList.toggle('nav--scrolled', window.scrollY > 10);
        }, { passive: true });
    }

    /* ---- Mobile menu toggle ---- */
    var toggle = document.getElementById('navToggle');
    var links = document.getElementById('navLinks');

    if (toggle && links) {
        toggle.addEventListener('click', function () {
            var isOpen = links.classList.toggle('nav__links--open');
            toggle.classList.toggle('nav__toggle--active');
            toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        links.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                links.classList.remove('nav__links--open');
                toggle.classList.remove('nav__toggle--active');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && links.classList.contains('nav__links--open')) {
                links.classList.remove('nav__links--open');
                toggle.classList.remove('nav__toggle--active');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.focus();
            }
        });
    }

    /* ---- Smooth scroll for same-page anchor links ---- */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href === '#') return;
            var target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                var offset = nav ? nav.offsetHeight + 12 : 12;
                if (a.id === 'openDemo' && !document.querySelector('#walkthrough').hidden) {
                    target = document.querySelector('#walkthrough');
                    target.querySelector('button[aria-pressed="true"]').focus({ preventScroll: true });
                }
                var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
            }
        });
    });

    /* ---- Contact form -> mailto (no backend) ---- */
    var CONTACT_EMAIL = 'alexander.narbayev@yandex.ru';

    document.querySelectorAll('form.js-mailto-form').forEach(function (form) {
        var formStatus = form.querySelector('.form-status');

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = (form.elements.name.value || '').trim();
            var contact = (form.elements.contact.value || '').trim();
            var topic = form.elements.topic.value || 'Другое';
            var message = (form.elements.message.value || '').trim();

            var subject = 'Опора. ' + topic;
            var body = 'Имя: ' + name + '\n'
                + 'Контакт: ' + contact + '\n'
                + 'Тема: ' + topic + '\n\n'
                + message + '\n\n—\nПисьмо со страницы проекта';

            var mailto = 'mailto:' + CONTACT_EMAIL
                + '?subject=' + encodeURIComponent(subject)
                + '&body=' + encodeURIComponent(body);

            if (formStatus) {
                formStatus.textContent = 'Открываем почтовый клиент… Если письмо не открылось, напишите напрямую: ' + CONTACT_EMAIL;
                formStatus.style.color = '#233370';
            }

            window.location.href = mailto;
        });
    });
})();
