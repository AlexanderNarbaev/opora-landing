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

    // This example never reads the wallet, persistent storage or visitor data.
    var trial = document.getElementById('data-choice');
    if (trial) {
        var share = document.getElementById('shareTotals');
        var credit = document.getElementById('trialCredit');
        var revoke = document.getElementById('trialRevoke');
        var credited = false;
        function showTrial() {
            credit.disabled = !share.checked || credited;
            credit.hidden = credited;
            share.disabled = credited && !share.checked;
            revoke.hidden = !credited || !share.checked;
            document.getElementById('trialStatement').hidden = !credited;
            document.getElementById('trialBalance').textContent = credited ? '50 баллов' : '0 баллов';
            document.getElementById('trialNote').textContent = credited
                ? (share.checked ? 'Попробуйте отозвать разрешение. Сводка уже у сыроварни.' : 'Разрешение отозвано. Начисленные баллы остались.')
                : (share.checked ? 'В каждой группе по два участника. Теперь можно проверить расчёт.' : 'Для расчёта включите платную передачу статистики.');
        }
        function resetTrial() {
            trial.querySelectorAll('input').forEach(function (input) { input.checked = false; });
            credited = false;
            showTrial();
        }
        share.addEventListener('change', showTrial);
        credit.addEventListener('click', function () {
            if (!share.checked || credited) return;
            credited = true;
            showTrial();
            focusResult();
        });
        revoke.addEventListener('click', function () {
            share.checked = false;
            showTrial();
            focusResult();
        });
        function focusResult() {
            const result = document.getElementById('trialBalance');
            result.focus({ preventScroll: true });
            const start = result.parentElement.getBoundingClientRect().top;
            const top = nav.getBoundingClientRect().bottom + 12;
            if (start < top || result.parentElement.getBoundingClientRect().bottom > innerHeight) {
                window.scrollBy({ top: start - top, behavior: 'instant' });
            }
        }
        document.getElementById('trialReset').addEventListener('click', function () {
            resetTrial();
            trial.querySelector('input').focus({ preventScroll: true });
            const target = trial.querySelector('fieldset');
            const top = nav.getBoundingClientRect().bottom + 12;
            window.scrollBy({ top: target.getBoundingClientRect().top - top, behavior: 'instant' });
        });
        window.addEventListener('pageshow', resetTrial);
        trial.hidden = false;
        document.getElementById('tryData').hidden = false;
    }

    // Hypothetical cohorts only. No wallet, storage or network access.
    const example = document.getElementById('repeat');
    if (example) {
        const byId = id => example.querySelector('#' + id);
        const buyers = byId('repeatBuyers');
        const returns = byId('repeatReturns');
        const cost = byId('repeatCost');
        const comparison = byId('comparisonGroup');
        const format = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
        const rubles = value => format.format(value) + ' ₽';
        const signed = value => (value < 0 ? '−' : value > 0 ? '+' : '') + format.format(Math.abs(value));

        function compare() {
            returns.max = buyers.value;
            const kept = buyers.valueAsNumber - returns.valueAsNumber;
            const [repeats, size] = comparison.value.split('/').map(Number);
            const baseline = 100 * repeats / size;
            const extra = kept - baseline;
            byId('baselineMeter').value = baseline;
            byId('baselinePercent').textContent = format.format(baseline) + '%';
            byId('keptPercent').textContent = format.format(kept) + '%';
            byId('groupDifference').textContent = signed(extra) + ' п. п.';
            const margin = extra * 120;
            const spent = cost.valueAsNumber;
            byId('buyersLabel').textContent = buyers.value;
            byId('returnsLabel').textContent = returns.value;
            byId('costLabel').textContent = rubles(spent);
            cost.setAttribute('aria-valuetext', rubles(spent));
            byId('keptCount').textContent = kept;
            byId('keptMeter').value = kept;
            byId('extraCount').textContent = signed(extra);
            byId('unitCost').textContent = extra > 0 ? rubles(spent / extra) : 'Нет прироста';
            byId('marginDelta').textContent = signed(margin) + ' ₽';
            byId('brandNet').textContent = signed(margin - spent) + ' ₽';
            byId('quickNet').textContent = byId('brandNet').textContent;
            byId('brandNet').classList.toggle('shortfall', margin < spent);
        }

        function restart() {
            comparison.selectedIndex = 0;
            buyers.value = buyers.defaultValue;
            returns.max = buyers.value;
            returns.value = returns.defaultValue;
            cost.value = cost.defaultValue;
            compare();
        }

        example.addEventListener('input', compare);
        byId('repeatReset').addEventListener('click', restart);
        example.querySelector('.repeat-grid').hidden = false;
        restart();
    }

    const issues = document.getElementById('issueMonth');
    if (issues) {
        const next = document.getElementById('issueNext');
        const both = document.getElementById('issueBoth');
        const restart = document.getElementById('issueRestart');
        const steps = {
            pending: {
                amounts: [4, 0, 2, 0, 0], title: 'Две выдачи ждут сверки',
                help: 'По четырём выдачам касса подтвердила списание 40 баллов. Запросите ответ по оставшимся двум или посмотрите пример без расхождений.',
                action: 'Получить ответ кассы', to: 'voided'
            },
            voided: {
                amounts: [5, 0, 0, 0, 1], title: 'Касса отменила одну операцию',
                help: 'Магазин отметил шесть выдач, а касса подтвердила пять. Найдите заявку, по которой у покупателя списали 10 баллов и пока не вернули.',
                action: 'Найти расхождение', to: 'found'
            },
            found: {
                amounts: [5, 0, 0, 0, 1], title: 'Уточните, выдали ли сыр',
                help: 'Касса отменила операцию в 14:37. Покупатель может сообщить о проблеме из истории обменов.',
                action: 'Открыть обращение', to: 'claim'
            },
            claim: {
                amounts: [5, 0, 0, 1, 0], title: 'Покупатель не получил награду',
                help: 'Сотрудник подтвердил, что набор остался на стойке. Администратор сверил списание и отмену на кассе.',
                action: 'Вернуть 10 баллов', to: 'refunded'
            },
            refunded: {
                amounts: [5, 1, 0, 0, 0], title: '10 баллов вернулись на счёт',
                help: 'Касса подтвердила пять выдач на 50 баллов. Шестая осталась в истории с отметкой о возврате. Повторно вернуть баллы по ней нельзя.'
            },
            complete: {
                amounts: [6, 0, 0, 0, 0], title: 'Все шесть выдач подтверждены',
                help: 'На кассе и в истории списаний по 60 баллов. Открытых обращений нет. Если покупатель позже сообщит о проблеме, отчёт за этот месяц изменится.'
            }
        };
        let current;
        function show(key, moveFocus = true) {
            current = steps[key];
            const marks = issues.querySelectorAll('.issue-strip i');
            let index = 0;
            issues.querySelectorAll('tbody tr').forEach((row, n) => {
                const count = current.amounts[n];
                row.cells[1].textContent = count;
                row.cells[2].textContent = count * 10;
                row.classList.toggle('in-use', count > 0);
                for (let i = 0; i < count; i++) marks[index++].dataset.group = n;
            });
            document.getElementById('issueStep').textContent = current.title;
            document.getElementById('issueEntry').hidden = key !== 'found' && key !== 'claim';
            document.getElementById('issueHelp').textContent = current.help;
            both.hidden = key !== 'pending';
            restart.hidden = key === 'pending';
            next.hidden = !current.action;
            next.textContent = current.action || '';
            if (moveFocus) {
                const focus = next.hidden ? restart : next;
                focus.focus({ preventScroll: true });
                const panel = issues.querySelector('.issue-case');
                const top = nav.getBoundingClientRect().bottom + 12;
                const target = panel.offsetHeight + top + 14 <= innerHeight ? panel : focus;
                const box = target.getBoundingClientRect();
                if (box.top < top || box.bottom > innerHeight - 12) {
                    window.scrollBy({ top: box.top - top, behavior: 'instant' });
                }
            }
        }
        next.addEventListener('click', () => { if (current.to) show(current.to); });
        both.addEventListener('click', () => show('complete'));
        restart.addEventListener('click', () => show('pending'));
        show('pending', false);
        issues.hidden = false;
        document.getElementById('goIssues').hidden = false;
    }

    var demoLink = document.querySelector('a[data-demo-href]');
    if (demoLink) demoLink.href = demoLink.dataset.demoHref;

    /* ---- Smooth scroll for same-page anchor links ---- */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href === '#') return;
            var target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                var offset = nav ? nav.offsetHeight + 12 : 12;
                if (target === example || target === issues) target.focus({ preventScroll: true });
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
        form.hidden = false;
    });
})();
