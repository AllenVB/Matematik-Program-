let score = 0;
let correctAnswer;

function getRandomQuestion() {
    const operators = ["+", "-", "*", "/", "fact"];
    const op = operators[Math.floor(Math.random() * operators.length)];
    let a = Math.floor(Math.random() * 100) + 1;
    let b = Math.floor(Math.random() * 100) + 1;

    if (op === "+") {
        correctAnswer = a + b;
        return `${a} + ${b} = ?`;
    } else if (op === "-") {
        correctAnswer = a - b;
        return `${a} - ${b} = ?`;
    } else if (op === "*") {
        correctAnswer = a * b;
        return `${a} × ${b} = ?`;
    } else if (op === "/") {
        correctAnswer = Math.floor(a / b);
        return `${a} ÷ ${b} = ? (Tam sayı)`;
    } else if (op === "fact") {
        let n = Math.floor(Math.random() * 6) + 1;
        correctAnswer = factorial(n);
        return `${n}! = ?`;
    }
}

function factorial(n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
}

function askQuestion() {
    document.getElementById("question").textContent = getRandomQuestion();
}

document.getElementById("submitBtn").addEventListener("click", function () {
    const userAnswer = document.getElementById("answer").value;
    const feedback = document.getElementById("feedback");

    if (userAnswer == correctAnswer) {
        score += 5;
        feedback.textContent = "Tebrikler! Doğru.";
        feedback.style.color = "green";
    } else {
        score -= 3;
        feedback.textContent = `Yanlış. Doğru cevap: ${correctAnswer}`;
        feedback.style.color = "red";
    }

    document.getElementById("score").textContent = `Skor: ${score}`;
    document.getElementById("answer").value = "";
    askQuestion();
});

askQuestion();
