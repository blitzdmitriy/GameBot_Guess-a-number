let unknownNumber = Math.round(Math.random() * 100)
let lifes = 10

function isNumber(num) {
    return !isNaN(parseFloat(num)) && isFinite(num) && !num.toString().includes(" ")
}

function restartGame() {
    guessNum(Math.round(Math.random() * 100), 10)
}

function guessNum(num, attempts) {
    let usersNum
    function guessing() {
        if (attempts === 0) {
            if (confirm("Попытки закончились, хотите сыграть еще?")) {
                restartGame()
            }
        } else {
            usersNum = prompt("Угадай целое число от 1 до 100")
            if (usersNum === null) {
                alert("Игра окончена")
            } else if (!isNumber(usersNum)) {
                alert("Вы ввели не число!")
                guessing()
            } else if (usersNum % 1 !== 0) {
                alert("Вы ввели дробное число!")
                guessing()
            } else if (usersNum > num) {
                attempts--
                alert(`Загаданное число меньше, попыток осталось ${attempts}`)
                guessing()
            } else if (usersNum < num) {
                attempts--
                alert(`Загаданное число больше, попыток осталось ${attempts}`)
                guessing()
            } else if (usersNum == num) {
                if (confirm("Поздравляю, Вы угадали!!! Хотели бы сыграть еще?")) {
                    restartGame()
                }
            }
        }
    }
    guessing()
}

guessNum(unknownNumber, lifes)