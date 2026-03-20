// 猜数字游戏变量
let secretNumber = 0;
let guessAttempts = 0;
let gameActive = false;

// 初始化游戏
function startGuessGame() {
    if (!checkBalance(5)) return;
    
    // 扣除游戏费用
    currentUser.balance -= 5;
    saveUserData();
    updateUserInterface();
    
    secretNumber = Math.floor(Math.random() * 100) + 1;
    guessAttempts = 0;
    gameActive = true;
    
    document.getElementById('guessAttempts').textContent = guessAttempts;
    document.getElementById('guessInput').disabled = false;
    document.querySelector('.btn:nth-child(1)').disabled = false;
    document.getElementById('guessFeedback').textContent = '';
    document.getElementById('guessFeedback').className = 'guess-feedback';
    
    document.getElementById('guessInput').value = '';
    document.getElementById('guessInput').focus();
}

// 猜数字
function makeGuess() {
    if (!gameActive) return;
    
    const guess = parseInt(document.getElementById('guessInput').value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        document.getElementById('guessFeedback').textContent = 'Please enter a valid number between 1-100';
        document.getElementById('guessFeedback').className = 'guess-feedback';
        return;
    }
    
    guessAttempts++;
    document.getElementById('guessAttempts').textContent = guessAttempts;
    
    if (guess === secretNumber) {
        // 猜对了
        let coinsWon = 0;
        
        if (guessAttempts <= 5) {
            coinsWon = 20;
        } else if (guessAttempts <= 10) {
            coinsWon = 15;
        } else {
            coinsWon = 10;
        }
        
        currentUser.balance += coinsWon;
        saveUserData();
        updateUserInterface();
        
        document.getElementById('guessFeedback').textContent = `Congratulations! You guessed it in ${guessAttempts} attempts! You won ${coinsWon} coins!`;
        document.getElementById('guessFeedback').className = 'guess-feedback feedback-correct';
        
        addGameHistory('Guess the Number', `Won in ${guessAttempts} attempts`, coinsWon - 5);
        
        // 更新最佳成绩
        const bestScore = parseInt(document.getElementById('bestScore').textContent) || 999;
        if (guessAttempts < bestScore) {
            document.getElementById('bestScore').textContent = guessAttempts;
        }
        
        endGuessGame();
    } else if (guess < secretNumber) {
        document.getElementById('guessFeedback').textContent = 'Too low! Try a higher number.';
        document.getElementById('guessFeedback').className = 'guess-feedback feedback-too-low';
    } else {
        document.getElementById('guessFeedback').textContent = 'Too high! Try a lower number.';
        document.getElementById('guessFeedback').className = 'guess-feedback feedback-too-high';
    }
    
    document.getElementById('guessInput').value = '';
    document.getElementById('guessInput').focus();
    
    // 如果尝试次数超过20次，游戏结束
    if (guessAttempts >= 20) {
        document.getElementById('guessFeedback').textContent = `Game Over! The secret number was ${secretNumber}. You used all 20 attempts.`;
        document.getElementById('guessFeedback').className = 'guess-feedback feedback-too-high';
        addGameHistory('Guess the Number', 'Lost after 20 attempts', -5);
        endGuessGame();
    }
}

// 结束游戏
function endGuessGame() {
    gameActive = false;
    document.getElementById('guessInput').disabled = true;
    document.querySelector('.btn:nth-child(1)').disabled = true;
}

// 页面加载时初始化
window.addEventListener('DOMContentLoaded', function() {
    // 加载最佳成绩
    const bestScore = localStorage.getItem(`bestScore_${currentUser?.username}`) || '-';
    document.getElementById('bestScore').textContent = bestScore;
    
    // 回车键提交猜测
    document.getElementById('guessInput')?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            makeGuess();
        }
    });
});