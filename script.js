window.onload = function() {
    // 1) Question set (35 questions)
    const questions = [
        { question: "What is the capital city of Australia?", answers: [
            { text: "Sydney", correct: false },
            { text: "Melbourne", correct: false },
            { text: "Canberra", correct: true },
            { text: "Perth", correct: false }
        ]},
        { question: "Which planet is closest to the Sun?", answers: [
            { text: "Venus", correct: false },
            { text: "Earth", correct: false },
            { text: "Mars", correct: false },
            { text: "Mercury", correct: true }
        ]},
        { question: "What is the name of the longest river in the world?", answers: [
            { text: "Amazon River", correct: false },
            { text: "Nile River", correct: true },
            { text: "Mississippi River", correct: false },
            { text: "Yangtze River", correct: false }
        ]},
        { question: "How many legs does a spider have?", answers: [
            { text: "Six", correct: false },
            { text: "Eight", correct: true },
            { text: "Ten", correct: false },
            { text: "Twelve", correct: false }
        ]},
        { question: "Which is the largest animal in the world?", answers: [
            { text: "African elephant", correct: false },
            { text: "Blue whale", correct: true },
            { text: "Polar bear", correct: false },
            { text: "Great white shark", correct: false }
        ]},
        { question: "Which continent is the largest by area?", answers: [
            { text: "Africa", correct: false },
            { text: "Asia", correct: true },
            { text: "Europe", correct: false },
            { text: "North America", correct: false }
        ]},
        { question: "What is the color of an emerald gemstone?", answers: [
            { text: "Red", correct: false },
            { text: "Green", correct: true },
            { text: "Blue", correct: false },
            { text: "Yellow", correct: false }
        ]},
        { question: "What is the common name for the patella?", answers: [
            { text: "Shoulder blade", correct: false },
            { text: "Kneecap", correct: true },
            { text: "Ankle bone", correct: false },
            { text: "Elbow bone", correct: false }
        ]},
        { question: "Who painted the Mona Lisa?", answers: [
            { text: "Vincent van Gogh", correct: false },
            { text: "Pablo Picasso", correct: false },
            { text: "Leonardo da Vinci", correct: true },
            { text: "Michelangelo", correct: false }
        ]},
        { question: "How many days are in a leap year?", answers: [
            { text: "360", correct: false },
            { text: "365", correct: false },
            { text: "366", correct: true },
            { text: "367", correct: false }
        ]},
        { question: "Which planet is known for its prominent rings?", answers: [
            { text: "Mars", correct: false },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: true },
            { text: "Uranus", correct: false }
        ]},
        { question: "The Colosseum is a famous landmark in which city?", answers: [
            { text: "Paris", correct: false },
            { text: "London", correct: false },
            { text: "Rome", correct: true },
            { text: "Athens", correct: false }
        ]},
        { question: "What is the chemical symbol for gold?", answers: [
            { text: "Ag", correct: false },
            { text: "Au", correct: true },
            { text: "Fe", correct: false },
            { text: "Pb", correct: false }
        ]},
        { question: "What is the center of an atom called?", answers: [
            { text: "Proton", correct: false },
            { text: "Electron", correct: false },
            { text: "Neutron", correct: false },
            { text: "Nucleus", correct: true }
        ]},
        { question: "What are the three states of matter?", answers: [
            { text: "Solid, liquid, and gas", correct: true },
            { text: "Solid, liquid, and plasma", correct: false },
            { text: "Solid, gas, and plasma", correct: false },
            { text: "Solid, liquid, gas, and plasma", correct: false }
        ]},
        { question: "What is the process by which plants convert sunlight into energy?", answers: [
            { text: "Respiration", correct: false },
            { text: "Photosynthesis", correct: true },
            { text: "Transpiration", correct: false },
            { text: "Decomposition", correct: false }
        ]},
        { question: "How many hearts does an octopus have?", answers: [
            { text: "One", correct: false },
            { text: "Two", correct: false },
            { text: "Three", correct: true },
            { text: "Four", correct: false }
        ]},
        { question: "What is the boiling point of water in degrees Celsius?", answers: [
            { text: "0°C", correct: false },
            { text: "50°C", correct: false },
            { text: "100°C", correct: true },
            { text: "212°C", correct: false }
        ]},
        { question: "What element is essential for human breathing?", answers: [
            { text: "Hydrogen", correct: false },
            { text: "Oxygen", correct: true },
            { text: "Carbon dioxide", correct: false },
            { text: "Nitrogen", correct: false }
        ]},
        { question: "How many bones are in the adult human body?", answers: [
            { text: "106", correct: false },
            { text: "206", correct: true },
            { text: "306", correct: false },
            { text: "406", correct: false }
        ]},
        { question: "What is the study of rocks called?", answers: [
            { text: "Biology", correct: false },
            { text: "Geology", correct: true },
            { text: "Chemistry", correct: false },
            { text: "Physics", correct: false }
        ]},
        { question: "Which celestial body is the Earth's natural satellite?", answers: [
            { text: "Sun", correct: false },
            { text: "Moon", correct: true },
            { text: "Mars", correct: false },
            { text: "Venus", correct: false }
        ]},
        { question: "In what country is the Kremlin located?", answers: [
            { text: "Russia", correct: true },
            { text: "Belarus", correct: false },
            { text: "Ukraine", correct: false },
            { text: "Poland", correct: false }
        ]},
        { question: "What type of leaf is on the Canadian flag?", answers: [
            { text: "Oak", correct: false },
            { text: "Maple", correct: true },
            { text: "Birch", correct: false },
            { text: "Aspen", correct: false }
        ]},
        { question: "What holiday is celebrated on December 25th?", answers: [
            { text: "Thanksgiving", correct: false },
            { text: "Halloween", correct: false },
            { text: "Christmas", correct: true },
            { text: "Easter", correct: false }
        ]},
        { question: "The Eiffel Tower is located in which city?", answers: [
            { text: "London", correct: false },
            { text: "Berlin", correct: false },
            { text: "Paris", correct: true },
            { text: "Madrid", correct: false }
        ]},
        { question: "Which country is famous for its pyramids?", answers: [
            { text: "Mexico", correct: false },
            { text: "Egypt", correct: true },
            { text: "China", correct: false },
            { text: "Greece", correct: false }
        ]},
        { question: "What language is most commonly spoken in Brazil?", answers: [
            { text: "Spanish", correct: false },
            { text: "Portuguese", correct: true },
            { text: "French", correct: false },
            { text: "English", correct: false }
        ]},
        { question: "What is the most followed sport in the world?", answers: [
            { text: "American Football", correct: false },
            { text: "Basketball", correct: false },
            { text: "Soccer (Football)", correct: true },
            { text: "Baseball", correct: false }
        ]},
        { question: "Who was the first man to walk on the moon?", answers: [
            { text: "Buzz Aldrin", correct: false },
            { text: "Neil Armstrong", correct: true },
            { text: "Alan Shepard", correct: false },
            { text: "John Glenn", correct: false }
        ]},
        { question: "What is the name of the large desert in northern Africa?", answers: [
            { text: "Gobi Desert", correct: false },
            { text: "Atacama Desert", correct: false },
            { text: "Sahara Desert", correct: true },
            { text: "Arabian Desert", correct: false }
        ]},
        { question: "Which European country is shaped like a boot?", answers: [
            { text: "Spain", correct: false },
            { text: "Italy", correct: true },
            { text: "Greece", correct: false },
            { text: "France", correct: false }
        ]},
        { question: "Which is the most common surname in the United States?", answers: [
            { text: "Johnson", correct: false },
            { text: "Williams", correct: false },
            { text: "Smith", correct: true },
            { text: "Brown", correct: false }
        ]},
        { question: "What is the fear of spiders called?", answers: [
            { text: "Ailurophobia", correct: false },
            { text: "Ophidiophobia", correct: false },
            { text: "Arachnophobia", correct: true },
            { text: "Claustrophobia", correct: false }
        ]},
        { question: "Which is the only body part that is fully grown from birth?", answers: [
            { text: "Nose", correct: false },
            { text: "Ears", correct: false },
            { text: "Eyes", correct: true },
            { text: "Brain", correct: false }
        ]}
    ];

    //  Game state
    let score = 0;
    let usedQuestions = [];

    const nextButton = document.getElementById("nextButton");
    const scoreDisplay = document.getElementById("score");
    const beginButton = document.getElementById("beginButton");
    const questionArea = document.getElementById("questionArea");
    const progressDisplay = document.getElementById("progress");
    const statusDisplay = document.getElementById("status");
    const bar = document.getElementById("bar");
    
    beginButton.onclick = () => {
        beginButton.disabled = true;
        usedQuestions = [];
        score = 0;
        updateScore();
        questionArea.classList.remove("hidden");
        loadQuestion();
    };

    //  Next
    nextButton.onclick = () => {
        nextButton.style.display = "none";
        loadQuestion();
    };

    //Load random question
    function loadQuestion() {
        questionArea.innerHTML = "";

        if (usedQuestions.length === questions.length) {
            showResults();
            return;
        }

        let randomNum;
        do {
            randomNum = Math.floor(Math.random() * questions.length);
        } while (usedQuestions.includes(randomNum));
        usedQuestions.push(randomNum);

        const newQuestion = questions[randomNum];
        const question = document.createElement("h2");
        question.innerText = newQuestion.question;
        questionArea.appendChild(question);

        const shuffledAnswers = shuffle([...newQuestion.answers]);
        shuffledAnswers.forEach(element => {
            const button = document.createElement("button");
            button.innerText = element.text;
            button.className = "answer";
            button.onclick = () => {
                if (element.correct) {
                    button.classList.add("correct");
                    score++;
                    updateScore();
                } else {
                    button.classList.add("wrong");
                }
                document.querySelectorAll(".answer").forEach(b => b.disabled = true);
                statusDisplay.innerText = "Locked";
                nextButton.style.display = "inline-block";
            };
            questionArea.appendChild(button);
        });

        progressDisplay.innerText = `${usedQuestions.length} / ${questions.length}`;
        bar.style.width = (usedQuestions.length / questions.length) * 100 + "%";
        statusDisplay.innerText = "Answering";
    }

    
    function updateScore() {
        scoreDisplay.innerText = score;
    }

    
    function shuffle(array) {
        return array.sort(() => Math.random() - 0.5);
    }

    // Results
    function showResults() {
        questionArea.innerHTML = `<h2>All done!</h2>
            <p class="meta">Your final score: ${score} / ${questions.length}</p>`;
        nextButton.style.display = "none";
        beginButton.disabled = false;
        beginButton.innerText = "Play Again";
        statusDisplay.innerText = "Finished";
    }
};
