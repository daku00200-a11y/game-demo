// 全局变量
let currentUser = null;
let users = JSON.parse(localStorage.getItem('gameUsers')) || {
    'admin_demo': {
        username: 'admin_demo',
        password: 'Demo123456',
        email: 'admin@demogame.com',
        balance: 1000,
        joinDate: '2026-01-01',
        gameHistory: []
    },
    'user_demo': {
        username: 'user_demo',
        password: 'User123456',
        email: 'user@demogame.com',
        balance: 500,
        joinDate: '2026-02-01',
        gameHistory: []
    }
};

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    // 检查是否已登录
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserInterface();
    }

    // 登录表单处理
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            login(username, password);
        });
    }

    // 注册表单处理
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('regUsername').value;
            const password = document.getElementById('regPassword').value;
            const email = document.getElementById('regEmail').value;
            register(username, password, email);
        });
    }
});

// 登录函数
function login(username, password) {
    if (users[username] && users[username].password === password) {
        currentUser = {...users[username]};
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        alert('Login successful!');
        window.location.href = 'home.html';
    } else {
        alert('Invalid username or password');
    }
}

// 注册函数
function register(username, password, email) {
    if (users[username]) {
        alert('Username already exists');
        return;
    }

    users[username] = {
        username: username,
        password: password,
        email: email,
        balance: 100,
        joinDate: new Date().toISOString().split('T')[0],
        gameHistory: []
    };

    localStorage.setItem('gameUsers', JSON.stringify(users));
    alert('Registration successful! Please login.');
    window.location.href = 'index.html';
}

// 登出函数
function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    window.location.href = 'index.html';
}

// 更新用户界面
function updateUserInterface() {
    if (!currentUser) return;

    // 更新用户名显示
    const userNameElements = document.querySelectorAll('#userName');
    userNameElements.forEach(el => {
        el.textContent = `Welcome, ${currentUser.username}`;
    });

    // 更新余额显示
    const balanceElements = document.querySelectorAll('#userBalance');
    balanceElements.forEach(el => {
        el.textContent = currentUser.balance;
    });

    // 更新账户信息
    if (document.getElementById('accountUsername')) {
        document.getElementById('accountUsername').textContent = currentUser.username;
        document.getElementById('accountEmail').textContent = currentUser.email;
        document.getElementById('accountJoinDate').textContent = currentUser.joinDate;
    }

    // 更新游戏历史
    if (document.getElementById('historyBody')) {
        updateGameHistory();
    }
}

// 充值函数
function selectRecharge(coins) {
    // 移除所有选中状态
    document.querySelectorAll('.recharge-item').forEach(item => {
        item.classList.remove('selected');
    });

    // 添加当前选中状态
    event.currentTarget.classList.add('selected');
    document.getElementById('selectedCoins').textContent = coins;
    document.getElementById('rechargeBtn').disabled = false;
}

function processRecharge() {
    const coins = parseInt(document.getElementById('selectedCoins').textContent);
    if (coins <= 0) return;

    // 模拟支付成功
    alert(`Successfully recharged ${coins} coins!`);
    currentUser.balance += coins;
    updateUserInterface();
    saveUserData();
    window.location.href = 'home.html';
}

// 保存用户数据
function saveUserData() {
    if (!currentUser) return;
    users[currentUser.username] = {...currentUser};
    localStorage.setItem('gameUsers', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
}

// 更改密码
function changePassword() {
    const newPassword = prompt('Enter new password:');
    if (newPassword && newPassword.length >= 6) {
        currentUser.password = newPassword;
        saveUserData();
        alert('Password changed successfully!');
    } else {
        alert('Invalid password. Must be at least 6 characters.');
    }
}

// 更新游戏历史
function updateGameHistory() {
    if (!currentUser || currentUser.gameHistory.length === 0) {
        return;
    }

    const historyBody = document.getElementById('historyBody');
    historyBody.innerHTML = '';

    currentUser.gameHistory.forEach(game => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${game.gameName}</td>
            <td>${game.date}</td>
            <td>${game.result}</td>
            <td>${game.coins > 0 ? '+' : ''}${game.coins}</td>
        `;
        historyBody.appendChild(row);
    });
}

// 添加游戏记录
function addGameHistory(gameName, result, coins) {
    if (!currentUser) return;

    const gameRecord = {
        gameName: gameName,
        date: new Date().toLocaleString(),
        result: result,
        coins: coins
    };

    currentUser.gameHistory.unshift(gameRecord);
    if (currentUser.gameHistory.length > 20) {
        currentUser.gameHistory.pop();
    }

    saveUserData();
    updateUserInterface();
}

// 检查余额是否足够
function checkBalance(requiredCoins) {
    if (!currentUser) {
        alert('Please login first!');
        window.location.href = 'index.html';
        return false;
    }

    if (currentUser.balance < requiredCoins) {
        alert('Insufficient balance! Please recharge.');
        window.location.href = 'recharge.html';
        return false;
    }

    return true;
}