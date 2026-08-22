let checkQuiz = document.getElementById("checkQuiz");
let result = document.getElementById("result");

checkQuiz.addEventListener("click", function () {

    let score = 0;
    let answered = 0;

    const questions = document.querySelectorAll(".question");

    questions.forEach(function (question) {

        const selected = question.querySelector(
            'input[type="radio"]:checked'
        );

        if (selected) {

            answered++;

            if (selected.value === "correct") {
                score++;
            }

        }

    });

    // التأكد من الإجابة عن جميع الأسئلة

    if (answered < questions.length) {

        result.textContent =
            "من فضلك أجب عن جميع الأسئلة أولًا.";

        result.className = "warning";

        return;
    }

    // حساب النسبة

    const percentage =
        (score / questions.length) * 100;


    // عرض النتيجة

    result.textContent =
        "درجتك: " +
        score +
        " من " +
        questions.length +
        " - النسبة: " +
        percentage +
        "%";


    // الرسالة حسب الدرجة

    if (percentage === 100) {

        result.textContent +=
            " 🎉 ممتاز!";

    } else if (percentage >= 70) {

        result.textContent +=
            " 👍 أحسنت!";

    } else {

        result.textContent +=
            "حاول مجددا";

    }

    
});