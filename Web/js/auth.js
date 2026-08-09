/* ========================================
   毛食堂 MAO SHOKUDO - Auth Script
   ======================================== */

(function () {
  'use strict';

  /* ---------- Config ---------- */
  var AUTH_CONFIG = {
    username: 'maomao_admin',
    password: 'sheila',
    sessionKey: 'mao_admin_session',
    sessionExpiry: 24 * 60 * 60 * 1000 // 24 hours
  };

  /* ---------- Check if already logged in ---------- */
  function isLoggedIn() {
    var session = localStorage.getItem(AUTH_CONFIG.sessionKey);
    if (!session) return false;
    
    try {
      var data = JSON.parse(session);
      if (Date.now() > data.expiry) {
        localStorage.removeItem(AUTH_CONFIG.sessionKey);
        return false;
      }
      return true;
    } catch (e) {
      localStorage.removeItem(AUTH_CONFIG.sessionKey);
      return false;
    }
  }

  /* ---------- Login ---------- */
  function login(username, password) {
    if (username === AUTH_CONFIG.username && password === AUTH_CONFIG.password) {
      var session = {
        username: username,
        loginTime: Date.now(),
        expiry: Date.now() + AUTH_CONFIG.sessionExpiry
      };
      localStorage.setItem(AUTH_CONFIG.sessionKey, JSON.stringify(session));
      return true;
    }
    return false;
  }

  /* ---------- Logout ---------- */
  function logout() {
    localStorage.removeItem(AUTH_CONFIG.sessionKey);
    window.location.href = 'login.html';
  }

  /* ---------- Get current page ---------- */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';

  /* ---------- Login Page Logic ---------- */
  if (currentPage === 'login.html' || currentPage === '') {
    /* Redirect if already logged in */
    if (isLoggedIn()) {
      window.location.href = 'admin.html';
      return;
    }

    var loginForm = document.getElementById('loginForm');
    var loginBtn = document.getElementById('loginBtn');
    var loginError = document.getElementById('loginError');

    if (loginForm) {
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        var username = document.getElementById('username').value.trim();
        var password = document.getElementById('password').value;
        
        if (!username || !password) {
          loginError.textContent = '請輸入帳號和密碼';
          loginError.classList.add('show');
          return;
        }
        
        loginBtn.disabled = true;
        loginBtn.textContent = '登入中...';
        
        setTimeout(function () {
          if (login(username, password)) {
            window.location.href = 'admin.html';
          } else {
            loginError.textContent = '帳號或密碼錯誤，請重試';
            loginError.classList.add('show');
            loginBtn.disabled = false;
            loginBtn.textContent = '登入';
            
            loginForm.style.animation = 'shake 0.5s ease';
            setTimeout(function () {
              loginForm.style.animation = '';
            }, 500);
          }
        }, 500);
      });
    }
  }

  /* ---------- Admin Page Logic ---------- */
  if (currentPage === 'admin.html') {
    /* Check authentication */
    if (!isLoggedIn()) {
      window.location.href = 'login.html';
      return;
    }

    /* Logout button */
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', logout);
    }
  }

  /* ---------- Add shake animation ---------- */
  var style = document.createElement('style');
  style.textContent = '@keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }';
  document.head.appendChild(style);

})();
