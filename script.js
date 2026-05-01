const TIMES = {
    pomodoro:      { minutes: 25, seconds: 0 },
    'short-break': { minutes: 5,  seconds: 0 },
    'long-break':  { minutes: 15, seconds: 0 }
};

const themeColors = {
    pomodoro:      '#2f6a95',
    'short-break': '#36b89a',
    'long-break':  '#4a7fa5'
};

let currentMode   = 'pomodoro';
let timeLeft      = { minutes: 25, seconds: 0 };
let timerInterval = null;
let isRunning     = false;
let customTimes   = { ...TIMES };
let tempColors    = { ...themeColors };

const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const startBtn  = document.getElementById('start');
const skipBtn   = document.getElementById('skip');
const centerTxt = document.querySelector('.center');

const modeMessages = {
    pomodoro:      'Time to focus!',
    'short-break': 'Time for a break!',
    'long-break':  'Time for a long break!'
};

function updateDisplay() {
    const m = String(timeLeft.minutes).padStart(2, '0');
    const s = String(timeLeft.seconds).padStart(2, '0');
    minutesEl.textContent = m;
    secondsEl.textContent = s;
    document.title = m + ':' + s + ' - Pomofocus';
}

function tick() {
    if (timeLeft.seconds > 0) {
        timeLeft.seconds--;
    } else if (timeLeft.minutes > 0) {
        timeLeft.minutes--;
        timeLeft.seconds = 59;
    } else {
        clearInterval(timerInterval);
        timerInterval = null;
        isRunning = false;
        startBtn.textContent = 'START';
        skipBtn.style.display = 'none';
        const next = currentMode === 'pomodoro' ? 'short-break' : 'pomodoro';
        switchMode(next);
        return;
    }
    updateDisplay();
}

function startTimer() {
    isRunning = true;
    startBtn.textContent = 'PAUSE';
    skipBtn.style.display = 'flex';
    timerInterval = setInterval(tick, 1000);
}

function switchMode(mode) {
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;

    currentMode = mode;
    timeLeft = { ...customTimes[mode] };

    startBtn.textContent = 'START';
    skipBtn.style.display = 'none';
    centerTxt.textContent = modeMessages[mode];
    document.body.style.backgroundColor = themeColors[mode];

    updateDisplay();

    const modeButtonIds = {
        pomodoro:      'pomodoro',
        'short-break': 'short_break',
        'long-break':  'long_break'
    };

    document.querySelectorAll('.time_btns .start').forEach(btn => btn.blur());
    const activeBtn = document.getElementById(modeButtonIds[mode]);
    if (activeBtn) activeBtn.focus();
}

startBtn.addEventListener('click', function() {
    if (isRunning) {
        clearInterval(timerInterval);
        timerInterval = null;
        isRunning = false;
        startBtn.textContent = 'START';
        skipBtn.style.display = 'none';
    } else {
        startTimer();
    }
});

skipBtn.addEventListener('click', function() {
    const next = currentMode === 'pomodoro' ? 'short-break' : 'pomodoro';
    switchMode(next);
});

document.getElementById('pomodoro').addEventListener('click', function() {
    switchMode('pomodoro');
});
document.getElementById('short_break').addEventListener('click', function() {
    switchMode('short-break');
});
document.getElementById('long_break').addEventListener('click', function() {
    switchMode('long-break');
});


const reportOverlay = document.getElementById('report-modal');

document.getElementById('report').addEventListener('click', function() {
    reportOverlay.classList.add('open');
});
document.querySelector('.report-close').addEventListener('click', function() {
    reportOverlay.classList.remove('open');
});
reportOverlay.addEventListener('click', function(e) {
    if (e.target === reportOverlay) {
        reportOverlay.classList.remove('open');
    }
});


const settingsOverlay = document.getElementById('settings-modal');

document.getElementById('settings').addEventListener('click', function() {
    settingsOverlay.classList.add('open');
});
document.querySelector('.settings-close').addEventListener('click', function() {
    settingsOverlay.classList.remove('open');
});
settingsOverlay.addEventListener('click', function(e) {
    if (e.target === settingsOverlay) {
        settingsOverlay.classList.remove('open');
    }
});

document.querySelector('.ok-btn').addEventListener('click', function() {
    const inputs = document.querySelectorAll('.time-input-col input');
    customTimes = {
        pomodoro:      { minutes: parseInt(inputs[0].value) || 25, seconds: 0 },
        'short-break': { minutes: parseInt(inputs[1].value) || 5,  seconds: 0 },
        'long-break':  { minutes: parseInt(inputs[2].value) || 15, seconds: 0 }
    };

    Object.assign(themeColors, tempColors);

    if (!isRunning) {
        timeLeft = { ...customTimes[currentMode] };
        updateDisplay();
    }

    document.body.style.backgroundColor = themeColors[currentMode];
    settingsOverlay.classList.remove('open');
});


document.querySelectorAll('.color-swatch-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const popup = btn.nextElementSibling;
        document.querySelectorAll('.color-picker-popup').forEach(function(p) {
            if (p !== popup) p.classList.remove('open');
        });
        popup.classList.toggle('open');
    });
});

document.querySelectorAll('.color-picker-option').forEach(function(option) {
    option.addEventListener('click', function(e) {
        e.stopPropagation();
        const color    = option.dataset.color;
        const popup    = option.closest('.color-picker-popup');
        const swatchBtn = popup.previousElementSibling;
        const mode     = swatchBtn.dataset.mode;

        popup.querySelectorAll('.color-picker-option').forEach(function(o) {
            o.classList.remove('selected');
        });
        option.classList.add('selected');
        swatchBtn.style.background = color;
        tempColors[mode] = color;
        popup.classList.remove('open');
    });
});

document.addEventListener('click', function() {
    document.querySelectorAll('.color-picker-popup').forEach(function(p) {
        p.classList.remove('open');
    });
});


const addBtn    = document.getElementById('add');
const taskCard  = document.getElementById('task-card');
const cancelBtn = document.getElementById('cancel-task');
const saveBtn   = document.getElementById('save-task');
const taskList  = document.getElementById('task-list');
const taskInput = document.querySelector('.task-input');
const estInput  = document.querySelector('.est-input');

addBtn.addEventListener('click', function() {
    taskCard.style.display = 'block';
    addBtn.style.display   = 'none';
    taskInput.focus();
});

cancelBtn.addEventListener('click', function() {
    taskCard.style.display = 'none';
    addBtn.style.display   = 'flex';
    taskInput.value = '';
    estInput.value  = '1';
});

saveBtn.addEventListener('click', function() {
    const title = taskInput.value.trim();
    if (!title) return;

    const est = parseInt(estInput.value) || 1;

    const item = document.createElement('div');
    item.className = 'task-item';
    item.innerHTML =
        '<div class="task-item-left">' +
            '<span class="check-icon">○</span>' +
            '<span class="task-title">' + title + '</span>' +
        '</div>' +
        '<div class="task-item-right">' +
            '<span>0 / ' + est + '</span>' +
            '<button class="dots-btn">···</button>' +
        '</div>';

    taskList.appendChild(item);

    taskCard.style.display = 'none';
    addBtn.style.display   = 'flex';
    taskInput.value = '';
    estInput.value  = '1';
});

const stepBtns = document.querySelectorAll('.step-btn');

stepBtns[0].addEventListener('click', function() {
    const current = parseInt(estInput.value) || 1;
    estInput.value = Math.min(current + 1, 99);
});

stepBtns[1].addEventListener('click', function() {
    const current = parseInt(estInput.value) || 1;
    estInput.value = Math.max(current - 1, 1);
});


updateDisplay();
document.getElementById('pomodoro').focus();

// Select all buttons with the "start" class AND the main "start" button
const allButtons = document.querySelectorAll('.start, #start, #skip');
const clickSound = document.getElementById('click-sound');

allButtons.forEach(button => {
    button.addEventListener('click', () => {
        clickSound.currentTime = 0; // Reset to start
        clickSound.play();
    });
});
