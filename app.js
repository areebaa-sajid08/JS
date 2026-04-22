// var questionsArray = [
//     {
//         question: "Which keyword is used to declare a variable in JavaScript?",
//         option1: "var",
//         option2: "init",
//         option3: "string",
//         option4: "declare",
//         answer: "var"
//     },

//     {
//         question: "What will typeof null return?",
//         option1: "null",
//         option2: "object",
//         option3: "undefined",
//         option4: "number",
//         answer: "object"
//     },

//     {
//         question: "Which symbol is used for comments in JavaScript (single line)?",
//         option1: "<!-- -->",
//         option2: "//",
//         option3: "##",
//         option4: "**",
//         answer: "//"
//     },

//     {
//         question: "What will this code output? \nconsole.log(2 + '2');",
//         option1: 4,
//         option2: 22,
//         option3: "error",
//         option4: "undefined",
//         answer: "22"
//     },

//     {
//         question: "Which method converts JSON to a JavaScript object?",
//         option1: "JSON.stringify()",
//         option2: "JSON.parse()",
//         option3: "JSON.convert()",
//         option4: "JSON.toObject()",
//         answer: "JSON.parse()"
//     },

//     {
//         question: "What type of language is JavaScript?",
//         option1: "Programming Language",
//         option2: "Markup Language",
//         option3: "Styling Language",
//         option4: "Database",
//         answer: "Programming Language"
//     },

//     {
//         question: "Which function is used to display output in the console?",
//         option1: "print()",
//         option2: "console.log()",
//         option3: "echo()",
//         option4: "write()",
//         answer: "console.log()"
//     },

//     {
//         question: "What is the file extension of JavaScript?",
//         option1: ".java",
//         option2: ".js",
//         option3: ".html",
//         option4: ".css",
//         answer: ".js"
//     },

//     {
//         question: "Where does JavaScript run?",
//         option1: "Server",
//         option2: "Database",
//         option3: "Browser",
//         option4: "compiler",
//         answer: "Browser"
//     },

//     {
//         question: "What is let used for?",
//         option1: "Creating functions",
//         option2: "Declaring variables",
//         option3: "Loops",
//         option4: "Objects",
//         answer: "Declaring variables"
//     },

// ]
// var index = 0;
// var result = 0;
// function displayQuestion() {
//     var elements = document.getElementById("quizzContainer");
//     var option = document.getElementsByName("option");
//     for (var i = 0; i < option.length; i++) {

//         if (option[i].checked) {

//             if (option[i].value == questionsArray[index - 1].answer) {
//                 result++
//                 console.log(result);

//             }

//         }

//     }


//     elements.innerHTML = `<p class="question">${questionsArray[index].question}</p>
//          <label><input type="radio" name="option" value="${questionsArray[index].option1}"> ${questionsArray[index].option1}</label><br>
//          <label><input type="radio" name="option" value="${questionsArray[index].option2}"> ${questionsArray[index].option2}</label><br>
//          <label><input type="radio" name="option" value="${questionsArray[index].option3}"> ${questionsArray[index].option3}</label><br>
//          <label><input type="radio" name="option" value="${questionsArray[index].option4}"> ${questionsArray[index].option4}</label><br>
//          <button class="btn btn-success w-25 mx-auto" onclick="displayQuestion()">Next</button>`
//      index++
// }

// displayQuestion()


// function login() {
//     var userName = document.getElementById("name");
//     var password = document.getElementById("password");

//     if (userName.value.trim() && password.value.trim()) {
//         Swal.fire({
//             icon: "success",
//             title: "Login Successful!",
//             showConfirmButton: false,
//             timer: 1000
//         }).then(() => {
//             window.location.href = "quiz.html"
//         })
//     } else {
//         Swal.fire({
//             icon: "error",
//             title: "Error",
//             text: "Name & Roll Number cannot be empty!"
//         })
//     }
// }

// var questionsArray = [
//     {
//         question: "Which keyword is used to declare a variable in JavaScript?",
//         option1: "var",
//         option2: "init",
//         option3: "string",
//         option4: "declare",
//         answer: "var"
//     },
//     {
//         question: "What will typeof null return?",
//         option1: "null",
//         option2: "object",
//         option3: "undefined",
//         option4: "number",
//         answer: "object"
//     },
//     {
//         question: "Which symbol is used for comments in JavaScript (single line)?",
//         option1: "<!-- -->",
//         option2: "//",
//         option3: "##",
//         option4: "**",
//         answer: "//"
//     },
//     {
//         question: "What will this code output? \nconsole.log(2 + '2');",
//         option1: 4,
//         option2: 22,
//         option3: "error",
//         option4: "undefined",
//         answer: "22"
//     },
//     {
//         question: "Which method converts JSON to a JavaScript object?",
//         option1: "JSON.stringify()",
//         option2: "JSON.parse()",
//         option3: "JSON.convert()",
//         option4: "JSON.toObject()",
//         answer: "JSON.parse()"
//     },
//     {
//         question: "What type of language is JavaScript?",
//         option1: "Programming Language",
//         option2: "Markup Language",
//         option3: "Styling Language",
//         option4: "Database",
//         answer: "Programming Language"
//     },
//     {
//         question: "Which function is used to display output in the console?",
//         option1: "print()",
//         option2: "console.log()",
//         option3: "echo()",
//         option4: "write()",
//         answer: "console.log()"
//     },
//     {
//         question: "What is the file extension of JavaScript?",
//         option1: ".java",
//         option2: ".js",
//         option3: ".html",
//         option4: ".css",
//         answer: ".js"
//     },
//     {
//         question: "Where does JavaScript run?",
//         option1: "Server",
//         option2: "Database",
//         option3: "Browser",
//         option4: "compiler",
//         answer: "Browser"
//     },
//     {
//         question: "What is let used for?",
//         option1: "Creating functions",
//         option2: "Declaring variables",
//         option3: "Loops",
//         option4: "Objects",
//         answer: "Declaring variables"
//     }
// ];
// var index = 0;
// var result = 0;
// var userAnswers = [];
// function displayQuestion() {

//     var option = document.getElementsByName("option");

//     var selected = false;

//     for (var i = 0; i < option.length; i++) {
//         if (option[i].checked) {
//             selected = true;
//             break;
//         }
//     }

//     if (index > 0 && !selected) {
//         Swal.fire({
//             icon: 'info',
//             title: 'Oops...',
//             text: 'Please select an option first!'
//         });
//         return;
//     }
//     if (index > 0) {
//         for (var i = 0; i < option.length; i++) {
//             if (option[i].checked) {
//                 if (option[i].value === questionsArray[index - 1].answer) {
//                     result++;
//                     console.log(result);
//                 }
//             }
//         }
//     }

//     var elements = document.getElementById("quizzContainer");

//     if (index >= questionsArray.length) {

//         for (var i = 0; i < questionsArray.length; i++) {
//             if (userAnswers[i] === questionsArray[i].answer) {
//                 result++;
//             }
//         }

//         elements.innerHTML = `<h2>Your Score: ${result}</h2>`;
//         return;
//     }
//     elements.innerHTML = `<p class="question">${questionsArray[index].question}</p>
//          <label><input type="radio" name="option" value="${questionsArray[index].option1}"> ${questionsArray[index].option1}</label><br>
//          <label><input type="radio" name="option" value="${questionsArray[index].option2}"> ${questionsArray[index].option2}</label><br>
//          <label><input type="radio" name="option" value="${questionsArray[index].option3}"> ${questionsArray[index].option3}</label><br>
//          <label><input type="radio" name="option" value="${questionsArray[index].option4}"> ${questionsArray[index].option4}</label><br>
//           <div class="d-grid gap-2 d-md-flex justify-content-md-end">
//              <button  class="btn btn-primary" type="button" onclick="previous()">Previous</button>
//              <button id="next" class="btn btn-primary me-md-2" type="button" onclick="displayQuestion(true)">Next</button>
//           </div>`;
//     if (index === questionsArray.length - 1) {
//         var next = document.getElementById("next")
//         next.innerHTML = "Submit"
//         next.classList.add("btn-danger")

//     }
//     index++;
// }

// displayQuestion();
// function previous() {
//     if (index > 1) {
//         index = index - 2;
//         displayQuestion(false);
//     }
// }

function login() {
    var userName = document.getElementById("name");
    var password = document.getElementById("password");

    if (userName.value.trim() && password.value.trim()) {
        Swal.fire({
            icon: "success",
            title: "Login Successful!",
            showConfirmButton: false,
            timer: 1000
        }).then(() => {
            window.quizWindow = window.open("quiz.html", "QuizWindow", "width=800,height=600,left=320,top=100scrollbars=yes,resizable=yes");
        })
    } else {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "Name & Roll Number cannot be empty!"
        })
    }
}

var questionsArray = [
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        option1: "var",
        option2: "init",
        option3: "string",
        option4: "declare",
        answer: "var"
    },
    {
        question: "What will typeof null return?",
        option1: "null",
        option2: "object",
        option3: "undefined",
        option4: "number",
        answer: "object"
    },
    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        option1: "<!-- -->",
        option2: "//",
        option3: "##",
        option4: "**",
        answer: "//"
    },
    {
        question: "What will this code output? \nconsole.log(2 + '2');",
        option1: 4,
        option2: 22,
        option3: "error",
        option4: "undefined",
        answer: "22"
    },
    {
        question: "Which method converts JSON to a JavaScript object?",
        option1: "JSON.stringify()",
        option2: "JSON.parse()",
        option3: "JSON.convert()",
        option4: "JSON.toObject()",
        answer: "JSON.parse()"
    },
    {
        question: "What type of language is JavaScript?",
        option1: "Programming Language",
        option2: "Markup Language",
        option3: "Styling Language",
        option4: "Database",
        answer: "Programming Language"
    },
    {
        question: "Which function is used to display output in the console?",
        option1: "print()",
        option2: "console.log()",
        option3: "echo()",
        option4: "write()",
        answer: "console.log()"
    },
    {
        question: "What is the file extension of JavaScript?",
        option1: ".java",
        option2: ".js",
        option3: ".html",
        option4: ".css",
        answer: ".js"
    },
    {
        question: "Where does JavaScript run?",
        option1: "Server",
        option2: "Database",
        option3: "Browser",
        option4: "compiler",
        answer: "Browser"
    },
    {
        question: "What is let used for?",
        option1: "Creating functions",
        option2: "Declaring variables",
        option3: "Loops",
        option4: "Objects",
        answer: "Declaring variables"
    }
];

var index = 0;
var result = 0;
var userAnswers = [];

function displayQuestion(nextClicked = true) {
    var option = document.getElementsByName("option");
    var selected = false;

    if (index > 0 && nextClicked) {
        for (var i = 0; i < option.length; i++) {
            if (option[i].checked) {
                selected = true;
                userAnswers[index - 1] = option[i].value;
                break;
            }
        }

        if (!selected) {
            Swal.fire({
                icon: 'info',
                title: 'Oops...',
                text: 'Please select an option first!'
            });
            return;
        }
    }

    var elements = document.getElementById("quizzContainer");

    if (index >= questionsArray.length) {
        result = 0;
        for (var i = 0; i < questionsArray.length; i++) {
            if (userAnswers[i] === questionsArray[i].answer) {
                result++;
            }
        }

        elements.innerHTML = `<h2>Your Score: ${result} / ${questionsArray.length}</h2>
        <button class="btn btn-success" onclick="closeQuizWindow()">Close Quiz</button>`;
        return;
    }

    elements.innerHTML = `<p class="question">${questionsArray[index].question}</p>
         <label><input type="radio" name="option" value="${questionsArray[index].option1}" ${userAnswers[index] === questionsArray[index].option1 ? 'checked' : ''}> ${questionsArray[index].option1}</label><br>
         <label><input type="radio" name="option" value="${questionsArray[index].option2}" ${userAnswers[index] === questionsArray[index].option2 ? 'checked' : ''}> ${questionsArray[index].option2}</label><br>
         <label><input type="radio" name="option" value="${questionsArray[index].option3}" ${userAnswers[index] === questionsArray[index].option3 ? 'checked' : ''}> ${questionsArray[index].option3}</label><br>
         <label><input type="radio" name="option" value="${questionsArray[index].option4}" ${userAnswers[index] === questionsArray[index].option4 ? 'checked' : ''}> ${questionsArray[index].option4}</label><br>
          <div class="d-grid gap-2 d-md-flex justify-content-md-end">
             <button class="btn btn-primary" type="button" onclick="previous()">Previous</button>
             <button id="next" class="btn btn-primary me-md-2" type="button" onclick="displayQuestion(true)">Next</button>
          </div>`;

    if (index === questionsArray.length - 1) {
        var next = document.getElementById("next");
        next.innerHTML = "Submit";
        next.classList.add("btn-danger");
    }

    if (nextClicked !== false) {
        index++;
    }
}

function closeQuizWindow() {
    Swal.fire({
        icon: 'success',
        title: 'Quiz Completed!',
        text: 'Thank you for participating!',
        showConfirmButton: true
    }).then(() => {
        if (window.opener) {
            window.close();
        } else {
            window.close();
        }
    });
}

function previous() {
    if (index > 1) {
        index = index - 2;
        displayQuestion(false);
    }
}

displayQuestion();