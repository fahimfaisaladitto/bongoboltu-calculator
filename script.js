// Prevents Flash of Unstyled Text (FOUT)
document.fonts.ready.then(function () {
    document.body.classList.remove('loading');
});

const quizData = [
    { question: "বঙ্গবল্টু একজন ভালো মানুষ ছিলো।", options: ["সম্পূর্ণ দ্বিমত", "কিছুটা দ্বিমত", "মন্তব্য নেই", "কিছুটা একমত", "সম্পূর্ণ একমত"], answerScores: [5, 4, 3, 2, 1] },
    { question: "বঙ্গবল্টু ছোট বেলার অন্যের উপকার করতো।", options: ["সম্পূর্ণ দ্বিমত", "কিছুটা দ্বিমত", "মন্তব্য নেই", "কিছুটা একমত", "সম্পূর্ণ একমত"], answerScores: [5, 4, 3, 2, 1] },
    { question: "বঙ্গবল্টুর ছেলে মেয়েরা অনেক নিষ্পাপ ছিলো।", options: ["সম্পূর্ণ দ্বিমত", "কিছুটা দ্বিমত", "মন্তব্য নেই", "কিছুটা একমত", "সম্পূর্ণ একমত"], answerScores: [5, 4, 3, 2, 1] },
    { question: "বঙ্গবল্টু মুক্তিযুদ্ধের ডাক দিয়েছে।", options: ["সম্পূর্ণ দ্বিমত", "কিছুটা দ্বিমত", "মন্তব্য নেই", "কিছুটা একমত", "সম্পূর্ণ একমত"], answerScores: [5, 4, 3, 2, 1] },
    { question: "বঙ্গবল্টু দেশের হয়ে যুদ্ধ করেছে।", options: ["সম্পূর্ণ দ্বিমত", "কিছুটা দ্বিমত", "মন্তব্য নেই", "কিছুটা একমত", "সম্পূর্ণ একমত"], answerScores: [5, 4, 3, 2, 1] },
    { question: "বঙ্গবল্টুর ক্ষমতার প্রতি লোভ ছিলো না।", options: ["সম্পূর্ণ দ্বিমত", "কিছুটা দ্বিমت", "মন্তব্য নেই", "কিছুটা একমত", "সম্পূর্ণ একমত"], answerScores: [5, 4, 3, 2, 1] },
    { question: "বঙ্গবল্টু কম্বল চুরি করে নি।", options: ["সম্পূর্ণ দ্বিমত", "কিছুটা দ্বিমত", "মন্তব্য নেই", "কিছুটা একমত", "সম্পূর্ণ একমত"], answerScores: [5, 4, 3, 2, 1] },
    { question: "বঙ্গবল্টু ভারতের দালাল ছিলো না।", options: ["সম্পূর্ণ দ্বিমত", "কিছুটা দ্বিমত", "মন্তব্য নেই", "কিছুটা একমত", "সম্পূর্ণ একমত"], answerScores: [5, 4, 3, 2, 1] },
    { question: "বঙ্গবল্টু পাকিস্তানের প্রধানমন্ত্রী হতে চাইতো।", options: ["সম্পূর্ণ দ্বিমত", "কিছুটা দ্বিমত", "মন্তব্য নেই", "কিছুটা একমত", "সম্পূর্ণ একমত"], answerScores: [1, 2, 3, 4, 5] },
    { question: "বঙ্গবল্টু দেশের জন্য প্রাণ দিয়েছে।", options: ["সম্পূর্ণ দ্বিমত", "কিছুটা দ্বিমত", "মন্তব্য নেই", "কিছুটা একমত", "সম্পূর্ণ একমত"], answerScores: [5, 4, 3, 2, 1] }
];

let currentQuestionIndex = 0;
let userAnswers = new Array(quizData.length).fill(null);

const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const prevBtn = document.getElementById('prev-btn');
const progressBar = document.getElementById('progress-bar');
const questionCounter = document.getElementById('question-counter');
const progressPercentage = document.getElementById('progress-percentage');

const quizContainer = document.getElementById('quiz-container');
const resultsContainer = document.getElementById('results-container');
const resultCard = document.getElementById('result-card');
const restartBtn = document.getElementById('restart-btn');
const downloadBtn = document.getElementById('download-btn');

startBtn.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    loadQuestion();
});


function loadQuestion() {
    if (window.nextQuestionTimeout) clearTimeout(window.nextQuestionTimeout);

    const currentQuestion = quizData[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsContainer.innerHTML = '';
    prevBtn.style.visibility = currentQuestionIndex === 0 ? 'hidden' : 'visible';

    currentQuestion.options.forEach((option, index) => {
        const optionId = `option${index}`;
        const optionElement = document.createElement('div');
        optionElement.classList.add('option-container', 'rounded-lg');
        
        const input = document.createElement('input');
        input.type = 'radio';
        input.id = optionId;
        input.name = 'option';
        input.value = currentQuestion.answerScores[index];
        if (userAnswers[currentQuestionIndex] === currentQuestion.answerScores[index]) {
            input.checked = true;
            optionElement.style.borderColor = '#008cff';
            optionElement.style.boxShadow = '0 0 0 2px #008cff';
        }
        
        const label = document.createElement('label');
        label.htmlFor = optionId;
        label.textContent = option;
        label.classList.add('block', 'w-full', 'p-3', 'sm:p-4', 'text-sm', 'sm:text-lg', 'rounded-lg');

        optionElement.appendChild(input);
        optionElement.appendChild(label);
        
        input.addEventListener('change', () => {
            userAnswers[currentQuestionIndex] = parseInt(input.value);
            document.querySelectorAll('.option-container').forEach(div => {
                div.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                div.style.boxShadow = 'none';
            });
            optionElement.style.borderColor = '#008cff';
            optionElement.style.boxShadow = '0 0 0 2px #008cff';
            
            window.nextQuestionTimeout = setTimeout(() => {
                currentQuestionIndex++;
                if (currentQuestionIndex < quizData.length) {
                    loadQuestion();
                } else {
                    showResults();
                }
            }, 400);
        });
        optionsContainer.appendChild(optionElement);
    });
    updateProgress();
}

function updateProgress() {
    const progress = (currentQuestionIndex / quizData.length) * 100;
    progressBar.style.width = `${progress}%`;
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    progressPercentage.textContent = `${Math.round(progress)}% Complete`;
}

function showResults() {
    const userScore = userAnswers.filter(score => score !== null).reduce((acc, score) => acc + score, 0);
    quizContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');

    const minScore = quizData.length * 1;
    const maxScore = quizData.length * 5;
    const percentage = Math.round(((userScore - minScore) / (maxScore - minScore)) * 100);

    document.getElementById('score-percentage-text').textContent = `${percentage}%`;
    document.getElementById('breakdown-bar').style.width = `${percentage}%`;
    
    let message = '';
    if (percentage <= 33) message = "আপনাকে দিয়ে হবে না।";
    else if (percentage <= 66) message = "আপনার মধ্যে সম্ভাবনা রয়েছে।";
    else message = "আপনিই দেশের ভবিষ্যৎ।";
    document.getElementById('result-message').textContent = message;
}

prevBtn.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
});

restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    userAnswers = new Array(quizData.length).fill(null);
    resultsContainer.classList.add('hidden');
    startScreen.classList.remove('hidden'); 
});

downloadBtn.addEventListener('click', () => {
    const logo = document.getElementById('bouncing-logo');
    const card = document.getElementById('result-card');
    
    const originalDisplay = logo ? logo.style.display : '';
    if (logo) logo.style.display = 'none';

    const originalBackground = card.style.background;
    const originalBackdropFilter = card.style.backdropFilter;
    const originalWebkitBackdropFilter = card.style.webkitBackdropFilter;

    card.style.background = 'rgba(12, 26, 30, 0.8)'; 
    card.style.backdropFilter = 'blur(10px)';
    card.style.webkitBackdropFilter = 'blur(10px)';

    html2canvas(card, { 
        useCORS: true, 
        backgroundColor: 'transparent',
        logging: false
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'jbongoboltu-calculator-result.png';
        link.href = canvas.toDataURL('image/png');
        link.click();

        card.style.background = originalBackground;
        card.style.backdropFilter = originalBackdropFilter;
        card.style.webkitBackdropFilter = originalWebkitBackdropFilter;
        if (logo) logo.style.display = originalDisplay;
    });
});


// --- MOVING LOGO ANIMATION ---
document.addEventListener('DOMContentLoaded', () => {
    const logo = document.getElementById('bouncing-logo');
    const animationContainer = document.getElementById('animation-container');
    if (!logo || !animationContainer) return;

    let x, y, dx = 1.2, dy = 1.2;
    let logoWidth, logoHeight;

    function initAnimation() {
        logoWidth = logo.clientWidth;
        logoHeight = logo.clientHeight;
        const containerWidth = animationContainer.clientWidth;
        const containerHeight = animationContainer.clientHeight;
        x = Math.random() * (containerWidth - logoWidth);
        y = Math.random() * (containerHeight - logoHeight);
        animateLogo();
    }

    function animateLogo() {
        const containerWidth = animationContainer.clientWidth;
        const containerHeight = animationContainer.clientHeight;
        logoWidth = logo.clientWidth;
        logoHeight = logo.clientHeight;

        if ((x + logoWidth >= containerWidth && dx > 0) || (x <= 0 && dx < 0)) {
            dx = -dx;
        }
        if ((y + logoHeight >= containerHeight && dy > 0) || (y <= 0 && dy < 0)) {
            dy = -dy;
        }

        x += dx;
        y += dy;
        
        logo.style.transform = `translate(${x}px, ${y}px)`;
        requestAnimationFrame(animateLogo);
    }
    
    if (logo.complete) {
        initAnimation();
    } else {
        logo.onload = initAnimation;
    }
    
    window.addEventListener('resize', () => {
         const containerWidth = animationContainer.clientWidth;
         const containerHeight = animationContainer.clientHeight;
         logoWidth = logo.clientWidth;
         logoHeight = logo.clientHeight;
         x = Math.max(0, Math.min(x, containerWidth - logoWidth));
         y = Math.max(0, Math.min(y, containerHeight - logoHeight));
    });
});

