// 记忆游戏变量
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let attempts = 0;
let gameStarted = false;
let timer = 0;
let timerInterval = null;

// 卡片图标
const cardIcons = ['🎈', '🎨', '🎭', '🎪', '🎯', '🎲', '🎸', '🎺'];

// 初始化游戏
function initMemoryGame() {
    const gameBoard = document.getElementById('memoryGame');
    gameBoard.innerHTML = '';
    
    // 创建卡片对
    cards = [...cardIcons, ...cardIcons];
    shuffleArray(cards);
    
    // 创建卡片元素
    cards.forEach((icon, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.icon = icon;
        card.dataset.index = index;
        
        card.innerHTML = `
            <div class="card-face card-front">?</div>
            <div class="card-face card-back">${icon}</div>
        `;
        
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

// 洗牌函数
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// 翻转卡片
function flipCard() {
    if (!gameStarted) return;
    if (this.classList.contains('flipped') || this.classList.contains('matched')) return;
    if (flippedCards.length >= 2) return;
    
    this.classList.add('flipped');
    flippedCards.push(this);
    
    if (flippedCards.length === 2) {
        attempts++;
        document.getElementById('attempts').textContent = attempts;
        checkMatch();
    }
}

// 检查匹配
function checkMatch() {
    const [card1, card2] = flippedCards;
    const match = card1.dataset.icon === card2.dataset.icon;
    
    if (match) {
        setTimeout(() => {
            card1.classList.add('matched');
            card2.classList.add('matched');
            matchedPairs++;
            flippedCards = [];
            
            if (matchedPairs === cardIcons.length) {
                endGame(true);
            }
        }, 300);
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

// 开始游戏
function startGame() {
    if (!checkBalance(10)) return;
    
    // 扣除游戏费用
    currentUser.balance -= 10;
    saveUserData();
    updateUserInterface();
    
    gameStarted = true;
    attempts = 0;
    matchedPairs = 0;
    flippedCards = [];
    timer = 0;
    
    document.getElementById('attempts').textContent = attempts;
    document.getElementById('gameStatus').textContent = 'Playing';
    
    // 重置计时器
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);
    
    initMemoryGame();
}

// 重置游戏
function resetGame() {
    gameStarted = false;
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    
    document.getElementById('attempts').textContent = 0;
    document.getElementById('timer').textContent = '00:00';
    document.getElementById('gameStatus').textContent = 'Ready';
    
    initMemoryGame();
}

// 更新计时器
function updateTimer() {
    timer++;
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    document.getElementById('timer').textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// 结束游戏
function endGame(won) {
    gameStarted = false;
    if (timerInterval) clearInterval(timerInterval);
    
    let coinsWon = 0;
    let result = '';
    
    if (won) {
        coinsWon = 20; // 胜利奖励20金币
        currentUser.balance += coinsWon;
        result = `Completed in ${attempts} attempts and ${timer} seconds`;
        document.getElementById('gameStatus').textContent = 'Won!';
        alert(`Congratulations! You won ${coinsWon} coins!`);
    } else {
        result = 'Game Over';
        document.getElementById('gameStatus').textContent = 'Lost';
        alert('Game over! Better luck next time.');
    }
    
    saveUserData();
    updateUserInterface();
    addGameHistory('Memory Game', result, coinsWon - 10);
}

// 页面加载时初始化
window.addEventListener('DOMContentLoaded', function() {
    initMemoryGame();
});