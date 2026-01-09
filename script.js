let unknownNumber = 57

function isNumber(num) {
    return !isNaN(parseFloat(num)) && isFinite(num) && !num.toString().includes(" ")
}


function guessNum(num) {
    let usersNum
    function guessing() {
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
            alert("Загаданное число меньше")
            guessing()
        } else if (usersNum < num) {
            alert("Загаданное число больше")
            guessing()
        } else if (usersNum == num) {
            alert("Поздравляю, Вы угадали!!!")
        }        
    }
    guessing()    
}

guessNum(unknownNumber)