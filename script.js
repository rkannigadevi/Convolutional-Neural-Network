// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Theme Toggle ---
    const themeBtn = document.getElementById('theme-toggle');
    const rootHtml = document.documentElement;
    const themeIcon = themeBtn.querySelector('.icon');

    // Check localStorage for preferred theme, default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    rootHtml.setAttribute('data-theme', currentTheme);
    themeIcon.textContent = currentTheme === 'light' ? '🌙' : '☀️';

    themeBtn.addEventListener('click', () => {
        const newTheme = rootHtml.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        rootHtml.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeIcon.textContent = newTheme === 'light' ? '🌙' : '☀️';
    });


    // --- 2. Scroll Progress Tracker ---
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById('myBar').style.width = scrolled + '%';
    });


    // --- 3. Interactive Convolution Simulator ---
    const stageItems = document.querySelectorAll('.stage-item');
    const simFrames = document.querySelectorAll('.sim-frame');
    const btnNextStep = document.getElementById('btnNextStep');
    const btnResetSim = document.getElementById('btnResetSim');
    
    let currentStage = 0;
    const maxStage = stageItems.length - 1;

    function renderStage(stage) {
        // Update sidebar highlights
        stageItems.forEach(item => item.classList.remove('active'));
        document.querySelector(`.stage-item[data-stage="${stage}"]`).classList.add('active');

        // Update main viewing frames
        simFrames.forEach(frame => frame.classList.remove('active-frame'));
        document.getElementById(`frame-${stage}`).classList.add('active-frame');

        // Handle button states
        if(stage === maxStage) {
            btnNextStep.innerHTML = '🏁 Finish';
            btnNextStep.disabled = true;
            btnNextStep.classList.add('disabled');
        } else {
            btnNextStep.innerHTML = '👉 Next Step';
            btnNextStep.disabled = false;
            btnNextStep.classList.remove('disabled');
        }
    }

    // Sidebar clicking
    stageItems.forEach(item => {
        item.addEventListener('click', () => {
            currentStage = parseInt(item.getAttribute('data-stage'));
            renderStage(currentStage);
        });
    });

    // Next button
    btnNextStep.addEventListener('click', () => {
        if(currentStage < maxStage) {
            currentStage++;
            renderStage(currentStage);
        }
    });

    // Reset button
    btnResetSim.addEventListener('click', () => {
        currentStage = 0;
        renderStage(currentStage);
    });

    // --- 4. Interactive Quiz ---
    const quizQuestions = document.querySelectorAll('.quiz-question');
    const btnNextQ = document.getElementById('btnNextQ');
    const btnPrevQ = document.getElementById('btnPrevQ');
    const btnSubmitQuiz = document.getElementById('btnSubmitQuiz');
    const quizResult = document.getElementById('quizResult');
    const scoreText = document.getElementById('scoreText');
    const scoreMessage = document.getElementById('scoreMessage');

    let currentQIndex = 0;
    const maxQIndex = quizQuestions.length - 1;

    // Correct Answers Map
    const correctAnswers = {
        q1: 'B',
        q2: 'A',
        q3: 'B',
        q4: 'A',
        q5: 'B'
    };

    function renderQuiz() {
        // Toggle question visibility
        quizQuestions.forEach((q, index) => {
            if(index === currentQIndex) {
                q.classList.add('active');
            } else {
                q.classList.remove('active');
            }
        });

        // Toggle buttons
        btnPrevQ.style.display = currentQIndex > 0 ? 'inline-block' : 'none';
        
        if(currentQIndex === maxQIndex) {
            btnNextQ.style.display = 'none';
            btnSubmitQuiz.style.display = 'inline-block';
        } else {
            btnNextQ.style.display = 'inline-block';
            btnSubmitQuiz.style.display = 'none';
        }
    }

    btnNextQ.addEventListener('click', () => {
        if(currentQIndex < maxQIndex) {
            currentQIndex++;
            renderQuiz();
        }
    });

    btnPrevQ.addEventListener('click', () => {
        if(currentQIndex > 0) {
            currentQIndex--;
            renderQuiz();
        }
    });

    btnSubmitQuiz.addEventListener('click', () => {
        let score = 0;
        let total = Object.keys(correctAnswers).length;

        // Tally score
        for (let q in correctAnswers) {
            const selected = document.querySelector(`input[name="${q}"]:checked`);
            if (selected && selected.value === correctAnswers[q]) {
                score++;
            }
        }

        // Hide questions and controls
        document.getElementById('quizForm').classList.add('hide');
        quizResult.classList.remove('hide');
        
        // Show score
        scoreText.textContent = `You scored ${score} out of ${total}!`;
        
        if(score === total) {
            scoreMessage.textContent = "Amazing! You are truly a CNN master! 🎉";
        } else if(score >= total / 2) {
            scoreMessage.textContent = "Good job! You understand the basics. Keep learning! 👍";
        } else {
            scoreMessage.textContent = "Keep practicing! Review the concepts above and try again. 💪";
        }
    });

});
