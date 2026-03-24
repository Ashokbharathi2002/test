// Disable right-click context menu globally
document.addEventListener('contextmenu', event => event.preventDefault());

// Disable all keyboard shortcuts (Ctrl, Alt, Cmd, Windows, and F-keys)
document.addEventListener('keydown', event => {
    // Prevent all F1 through F12 keys
    if (event.key.match(/^F\d+$/)) {
        event.preventDefault();
    }
    // Prevent any key combinations using Ctrl, Alt, or Meta
    if (event.ctrlKey || event.altKey || event.metaKey) {
        event.preventDefault();
    }
});

// Disable copy, cut, paste
['copy', 'cut', 'paste'].forEach(evt => 
    document.addEventListener(evt, e => e.preventDefault())
);

// Anti-cheat: Detect tab switching
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && quizScreen.classList.contains('active')) {
        warningCount++;
        if (warningCount > MAX_WARNINGS) {
            alert("Assessment auto-submitted due to tab switching or minimizing the browser.");
            showResults();
        } else {
            alert(`WARNING: You are not allowed to switch tabs or open new windows. This is warning ${warningCount} of ${MAX_WARNINGS}. Your assessment will be auto-submitted next time.`);
        }
    }
});

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const candidateForm = document.getElementById('candidate-form');
const candidateNameInput = document.getElementById('candidate-name');
const candidateEmailInput = document.getElementById('candidate-email');
const candidatePhoneInput = document.getElementById('candidate-phone');
const candidateCourseInput = document.getElementById('candidate-course');
const candidateDeptInput = document.getElementById('candidate-department');
const testTypeSelect = document.getElementById('test-type');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const retakeBtn = document.getElementById('retake-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQNum = document.getElementById('current-q-num');
const totalQNum = document.getElementById('total-q-num');
const progressBar = document.getElementById('progress-bar');
const timeLeftEl = document.getElementById('time-left');

const scoreText = document.getElementById('score-text');
const scoreMessage = document.getElementById('score-message');
const correctAnswersEl = document.getElementById('correct-answers');
const totalQuestionsEl = document.getElementById('total-questions');
const scoreCircle = document.querySelector('.score-circle');

// State Variables
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let selectedOptionIndex = null;
let timerInterval;
const TIME_LIMIT = 1800; // 30 minutes in seconds
let timeRemaining = TIME_LIMIT;
let candidateData = { name: '', email: '', phone: '', course: '', department: '', testType: 'web' };
let activeQuestions = [];
let warningCount = 0;
const MAX_WARNINGS = 1;

// Initialize
function init() {
    candidateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        candidateData.name = candidateNameInput.value.trim();
        candidateData.email = candidateEmailInput.value.trim();
        candidateData.phone = candidatePhoneInput.value.trim();
        candidateData.course = candidateCourseInput.value.trim();
        candidateData.department = candidateDeptInput.value.trim();
        candidateData.testType = testTypeSelect.value;
        
        if(candidateData.name && candidateData.email && candidateData.phone && candidateData.course && candidateData.department) {
            
            // Set the active question pool based on selection
            let baseQuestions = candidateData.testType === 'excel' ? excelQuestions : questions;
            
            // Shuffle the questions array randomly
            activeQuestions = [...baseQuestions].sort(() => Math.random() - 0.5);
            
            totalQNum.textContent = activeQuestions.length;
            totalQuestionsEl.textContent = activeQuestions.length;
            
            // optionally update title
            if (candidateData.testType === 'excel') {
                document.querySelector('.logo + h1').textContent = "Excel Initial Assessment";
            }
            
            startQuiz();
        }
    });
    nextBtn.addEventListener('click', handleNextQuestion);
    retakeBtn.addEventListener('click', resetQuiz);
}

function startQuiz() {
    startScreen.classList.remove('active');
    quizScreen.classList.active = true;
    quizScreen.classList.add('active');
    
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    timeRemaining = TIME_LIMIT;
    warningCount = 0;
    
    startTimer();
    loadQuestion();
}

function startTimer() {
    updateTimerDisplay();
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            showResults();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    timeLeftEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    if (timeRemaining <= 300) {
        timeLeftEl.parentElement.style.color = 'var(--error)';
        timeLeftEl.parentElement.style.background = '#FEE2E2';
    } else {
        timeLeftEl.parentElement.style.color = 'var(--primary)';
        timeLeftEl.parentElement.style.background = 'var(--primary-light)';
    }
}

function loadQuestion() {
    // Reset selection
    selectedOptionIndex = null;
    nextBtn.disabled = true;
    
    const currentQuestion = activeQuestions[currentQuestionIndex];
    
    // Update UI
    currentQNum.textContent = currentQuestionIndex + 1;
    questionText.textContent = currentQuestion.question;
    
    // Update Progress
    const progress = ((currentQuestionIndex + 1) / activeQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    // Clear options
    optionsContainer.innerHTML = '';
    
    // Create options
    const optionLetters = ['A', 'B', 'C', 'D'];
    currentQuestion.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.classList.add('option');
        
        // Use textContent to safely render HTML tags as text
        const letterSpan = document.createElement('span');
        letterSpan.classList.add('option-letter');
        letterSpan.textContent = optionLetters[index];
        
        const textSpan = document.createElement('span');
        textSpan.classList.add('option-text');
        textSpan.textContent = option;
        
        optionDiv.appendChild(letterSpan);
        optionDiv.appendChild(textSpan);
        
        optionDiv.addEventListener('click', () => selectOption(index, optionDiv));
        
        optionsContainer.appendChild(optionDiv);
    });
}

function selectOption(index, optionElement) {
    // Remove selected class from all options
    const allOptions = optionsContainer.querySelectorAll('.option');
    allOptions.forEach(opt => opt.classList.remove('selected'));
    
    // Add selected class to chosen option
    optionElement.classList.add('selected');
    
    selectedOptionIndex = index;
    nextBtn.disabled = false;
}

function handleNextQuestion() {
    // Save answer
    userAnswers.push(selectedOptionIndex);
    
    // Check if correct
    if (selectedOptionIndex === activeQuestions[currentQuestionIndex].answer) {
        score++;
    }
    
    // Move to next
    currentQuestionIndex++;
    
    if (currentQuestionIndex < activeQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    clearInterval(timerInterval);
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');
    
    const percentage = Math.round((score / activeQuestions.length) * 100);
    document.getElementById('result-title').textContent = `${candidateData.name}'s Results`;
    
    scoreText.textContent = `${percentage}%`;
    correctAnswersEl.textContent = score;
    
    // Set circle progress via CSS variable
    scoreCircle.style.setProperty('--score-pct', percentage);
    
    // Custom message
    if (percentage >= 90) {
        scoreMessage.textContent = "Excellent work! You are a Web Dev pro! 🌟";
    } else if (percentage >= 70) {
        scoreMessage.textContent = "Great job! You passed the assessment! 👍";
    } else if (percentage >= 50) {
        scoreMessage.textContent = "Good effort, but there's room to grow! 📚";
    } else {
        scoreMessage.textContent = "Keep studying! Review the fundamentals. 💪";
    }
}

function resetQuiz() {
    clearInterval(timerInterval);
    resultsScreen.classList.remove('active');
    startScreen.classList.add('active');
}

// Start the application
init();
