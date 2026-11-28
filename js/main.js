// Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
        burger.classList.remove('open');
        nav.classList.remove('open');
    })
);

// Тест
const QUESTIONS = [
    {
        q: 'Вам позвонили из «банка» и просят назвать код из СМС, чтобы «спасти деньги». Ваши действия?',
        opts: ['Называю код — банку можно доверять', 'Кладу трубку и перезваниваю в банк по номеру с официального сайта', 'Прошу перезвонить позже и ищу информацию в интернете'],
        correct: 1,
        why: 'Банк никогда не запрашивает коды из СМС. Положите трубку и перезвоните по официальному номеру сами.'
    },
    {
        q: 'В письме «от маркетплейса» просят срочно перейти по ссылке и подтвердить данные карты. Что делать?',
        opts: ['Перейти по ссылке, но быстро', 'Перейти и проверить, что сайт похож на настоящий', 'Не переходить, а зайти на сайт самостоятельно через адресную строку'],
        correct: 2,
        why: 'Фишинговые письма создают ощущение срочности. Всегда открывайте сайт самостоятельно, вводя адрес вручную.'
    },
    {
        q: 'Какой пароль является надёжным?',
        opts: ['123456', 'Petrov1990', 'K7#mQ2!vLp9$', 'qwerty'],
        correct: 2,
        why: 'Надёжный пароль — от 12 символов, с буквами разного регистра, цифрами и специальными знаками, и он уникален для каждого сервиса.'
    },
    {
        q: 'Вы в кафе с открытым Wi-Fi и хотите оплатить покупку картой. Как безопаснее?',
        opts: ['Оплатить через Wi-Fi кафе — ничего не случится', 'Подключиться к Wi-Fi и быстро оплатить', 'Использовать мобильный интернет вместо открытого Wi-Fi'],
        correct: 2,
        why: 'В открытых сетях трафик можно перехватить. Операции с деньгами выполняйте только через мобильный интернет.'
    },
    {
        q: 'Незнакомец в мессенджере предлагает встретиться и просит прислать фото и адрес. Ваши действия?',
        opts: ['Прислать фото, но не адрес', 'Согласиться на встречу в людном месте', 'Не отвечать и рассказать об этом взрослым'],
        correct: 2,
        why: 'Не все в интернете являются теми, за кого себя выдают. Общение с незнакомцами без взрослых — риск.'
    }
];

let current = 0;
let score = 0;

const card = document.getElementById('quizCard');
const result = document.getElementById('quizResult');
const progress = document.getElementById('quizProgress');

function renderProgress() {
    progress.innerHTML = QUESTIONS.map((_, i) =>
        `<i class="${i < current ? 'done' : ''}"></i>`).join('');
}

function renderQuestion() {
    const item = QUESTIONS[current];
    renderProgress();
    card.innerHTML = `
        <div class="quiz__q">${current + 1}. ${item.q}</div>
        <div class="quiz__opts">
            ${item.opts.map((o, i) => `<button class="quiz__opt" data-i="${i}">${o}</button>`).join('')}
        </div>
        <div class="quiz__why" id="why" hidden></div>
        <button class="quiz__next" id="next" hidden>${current === QUESTIONS.length - 1 ? 'Показать результат' : 'Следующий вопрос'}</button>
    `;
    card.querySelectorAll('.quiz__opt').forEach(btn => {
        btn.addEventListener('click', () => pickAnswer(+btn.dataset.i, btn));
    });
    const next = card.querySelector('#next');
    next.addEventListener('click', () => {
        current++;
        if (current < QUESTIONS.length) renderQuestion(); else renderResult();
    });
}

function pickAnswer(i, btn) {
    const item = QUESTIONS[current];
    card.querySelectorAll('.quiz__opt').forEach(b => b.disabled = true);
    const opts = card.querySelectorAll('.quiz__opt');
    opts[item.correct].classList.add('correct');
    if (i === item.correct) {
        score++;
    } else {
        btn.classList.add('wrong');
    }
    const why = card.querySelector('#why');
    why.textContent = item.why;
    why.hidden = false;
    card.querySelector('#next').hidden = false;
}

function renderResult() {
    renderProgress();
    const verdicts = [
        'Начните с изучения правил безопасности — этот сайт поможет.',
        'База есть, но стоит повторить правила и быть внимательнее.',
        'Хороший результат! Вы знаете основные угрозы.',
        'Отличный результат! Вы уверенно распознаёте угрозы.',
        'Превосходно! Вы готовы защитить себя и близких в сети.'
    ];
    card.innerHTML = '';
    result.hidden = false;
    result.innerHTML = `
        <div class="quiz__score">${score} / ${QUESTIONS.length}</div>
        <p>${verdicts[score]}</p>
        <button class="quiz__restart" id="restart">Пройти ещё раз</button>
    `;
    result.querySelector('#restart').addEventListener('click', () => {
        current = 0; score = 0;
        result.hidden = true;
        result.innerHTML = '';
        renderQuestion();
    });
}

renderQuestion();
