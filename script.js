const questions = [
    {
        question: "Which is largest animal in the world?",
        answers :[
        {text: "Shark",correct: false},
        {text: "Blue Whale",correct: true},
        {text: "Elephant",correct: false},
        {text: "Giraffe",correct: false},  
        ]
    },

    {
        question: "Which is smallest country in the world?",
        answers :[
        {text: "Vetican City",correct: true},
        {text: "Nepal",correct: false},
        {text: "Bhupal",correct: false},
        {text: "Sri Lanka",correct: false},
        ]
    },

    {
        question: "Which is largest desert in the world?",
        answers :[
        {text: "Kalahari",correct: false},
        {text: "Gobi",correct: false},
        {text: "Sahara",correct: false},
        {text: "Antarctica",correct: true},
        ]
    },
    
    {
         question: "Which is smallest continent in the world?",
        answers :[
        {text: "Asia",correct: false},
        {text: "Aurstralia ",correct: true},
        {text: "Arctic",correct: false},
        {text: "Africa",correct: false},
        ]
    },

    {
     question:  "What is the capital of India?",
        answers :[
        {text: "Mumbai",correct: false},
        {text: "New Delhi" ,correct: true},
        {text: "Kolkata",correct: false},
        {text: "Chennai",correct: false},
        ]
    },

    {
     question: "Which planet is known as the Red Planet?",
        answers :[
        {text: "Venus",correct: false},
        {text: "Jupitar ",correct: false},
        {text: "Mars",correct: true},
        {text: "Saturn",correct: false},
        ]
    },

    {
         question: "Which planet is known as the Red Planet?",
        answers :[
        {text: "Pacific Ocean ",correct: true},
        {text: "Atlantic Ocean ",correct: false },
        {text: "Indian Ocean",correct: false},
        {text: "Arctic Ocean",correct: false},
        ]
    },

    {
         question: "Who Invented the Telephone?",
        answers :[
        {text: "Issac Newton",correct: false},
        {text: "Thomas Edison ",correct: false},
        {text: "Nikola Tesla",correct: false},
        {text: "Alexander Graham Bell",correct: true},
        ]
    },

    {
         question: "What is the currency of Japan?",
        answers :[
        {text: "Won",correct: false},
        {text: "Yuan ",correct: false},
        {text: "Yen",correct: true},
        {text: "Dollar",correct: false},
        ]
    }

];
const questionElement= document.getElementById("question");
const answerButtons = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

 function startQuiz(){
    currentQuestionIndex = 0;
    score= 0;
    nextButton.innerHTML="Next";
    showQuestion();
 }
 function showQuestion()
 {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct
        }
        button.addEventListener("click", selectAnswer)
        
    });
 }


function resetState(){
    nextButton.style.display="none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("Incorrect")
    }
      Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
            button.disabled = "true";  
      });
      nextButton.style.display = "block";

    }

function showScore(){
    resetState();
    if(score >= 4){
   message = "🏆 Excellent!";
}
else if(score >= 2){
   message = "👍 Good Job!";
}
else{
   message = "📚 Keep Practicing!";
}
    questionElement.innerHTML = `You Scored ${score} out of ${questions.length} <br> Better Luck next time !`;
    nextButton.innerHTML = "Restart Quiz";
    nextButton.style.display = "block";
}
function handlenextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
}


nextButton.addEventListener("click",() =>{
    if(currentQuestionIndex < questions.length){
        handlenextButton();
    }else{
        startQuiz();
    }
    

});



 startQuiz();