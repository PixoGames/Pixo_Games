// ====== کنترل سایدبار کشویی سمت چپ ======
const sidebar = document.getElementById('left-sidebar');
const sidebarTrigger = document.getElementById('sidebar-trigger');
const sidebarHandle = document.getElementById('sidebar-handle');
const closeSidebarBtn = document.getElementById('close-sidebar-btn');

function openSidebar() {
  sidebar.classList.add('open');
  sidebarHandle.classList.add('hide');
}

function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarHandle.classList.remove('hide');
}

sidebarTrigger.addEventListener('mouseenter', openSidebar);
sidebarTrigger.addEventListener('click', () => {
  sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
});

sidebar.addEventListener('mouseleave', closeSidebar);
closeSidebarBtn.addEventListener('click', closeSidebar);

// ====== جابه‌جایی بین خانه و پنل تمام بازی‌ها ======
const homeView = document.getElementById('home-view');
const allGamesPanel = document.getElementById('all-games-panel');

function showView(viewName) {
  closeSidebar();
  if (viewName === 'all-games') {
    homeView.classList.add('hidden');
    allGamesPanel.classList.remove('hidden');
    renderGames();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    allGamesPanel.classList.add('hidden');
    homeView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

document.querySelectorAll('.sidebar-link').forEach(link => {
  link.addEventListener('click', (e) => {
    const view = link.getAttribute('data-view');
    if (!view) return;
    e.preventDefault();
    showView(view);
  });
});

document.getElementById('hero-all-games-btn').addEventListener('click', () => showView('all-games'));
document.getElementById('back-home-btn').addEventListener('click', () => showView('home'));

// ====== ذخیره‌سازی محلی و اکانت پیش‌فرض Owner ======
const OWNER_USER = {
  name: 'Amir',
  username: 'amirgamer1264',
  password: 'amir*2626',
  role: 'owner'
};

const DEFAULT_GAMES = [
  {
    id: 1,
    title: 'MOTO CITY',
    genre: 'رانندگی',
    image: 'images/s.jpg',
    link: 'https://s101.picofile.com/d/Hk_42JwUUJ5rqYzkzscnjCyK4T8s9Tgj6RPh1T4rXrEc9gmE9pAD65Fyzwar4m0UDa503t7rT26ekHL9TdeNkS1DdLSQAlKPCgsawQ/MotoCity%20.PIXO%20GAMES.zip',
    desc: ' برو صحرا یا شهر با موتور رانندگی خفن'
  },
  {
    id: 2,
    title: 'Wolf Recing',
    genre: 'مسابقه ای',
    image: 'images/IMG_20261106_003620_622.jpg',
    link: 'https://s101.picofile.com/d/0eFlbbT2seYUgDNw8bhkcxgjTJ9V5xRzdyuQYgcdty4kXLMQk7nwEgZSeNI3zmStWhmlbxTOhafyeov9CUv5ioDE/pixo%20games.zip',
    desc: 'با سرعت بالا و گرافیک بالا یه رانندگی حرفه ای'
  },
  {
    id: 3,
    title: '',
    genre: '',
    image: 'images/game3.jpg',
    link: 'https://rubika.ir/Pixo_Games',
    desc: ''
  },
  {
    id: 4,
    title: '',
    genre: '',
    image: 'images/game4.jpg',
    link: 'https://rubika.ir/Pixo_Games',
    desc: ''
  }
];

function getUsers() {
  let users = JSON.parse(localStorage.getItem('pixo_users') || '[]');
  if (!users.some(u => u.username === OWNER_USER.username)) {
    users.unshift(OWNER_USER);
    localStorage.setItem('pixo_users', JSON.stringify(users));
  }
  return users;
}

function saveUsers(users) {
  localStorage.setItem('pixo_users', JSON.stringify(users));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('pixo_current_user') || 'null');
}

function setCurrentUser(user) {
  if (user) {
    localStorage.setItem('pixo_current_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('pixo_current_user');
  }
  updateUI();
}

function getGames() {
  const raw = localStorage.getItem('pixo_games');
  if (!raw) {
    localStorage.setItem('pixo_games', JSON.stringify(DEFAULT_GAMES));
    return DEFAULT_GAMES;
  }
  const games = JSON.parse(raw);
  return games.slice(0, 4);
}

function saveGames(games) {
  localStorage.setItem('pixo_games', JSON.stringify(games.slice(0, 4)));
  renderGames();
}

function isSafeUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function updateUI() {
  const user = getCurrentUser();
  const guestActions = document.getElementById('guest-actions');
  const panelBtn = document.getElementById('user-panel-btn');
  const headerUsername = document.getElementById('header-username');
  const headerOwnerBadge = document.getElementById('header-owner-badge');

  if (user) {
    guestActions.classList.add('hidden');
    panelBtn.classList.remove('hidden');
    panelBtn.classList.add('flex');
    headerUsername.textContent = user.username;
    if (user.role === 'owner' || user.username === OWNER_USER.username) {
      headerOwnerBadge.classList.remove('hidden');
    } else {
      headerOwnerBadge.classList.add('hidden');
    }
  } else {
    guestActions.classList.remove('hidden');
    panelBtn.classList.add('hidden');
    panelBtn.classList.remove('flex');
  }
  renderGames();
}

// ====== مودال ورود و ثبت‌نام ======
const authModal = document.getElementById('auth-modal');
const panelModal = document.getElementById('panel-modal');

function openAuthModal(tab = 'login') {
  closeSidebar();
  authModal.classList.remove('hidden');
  switchAuthTab(tab);
  showAuthMsg('', '');
}

function closeAuthModal() {
  authModal.classList.add('hidden');
}

function switchAuthTab(tab) {
  const loginForm = document.getElementById('login-form');
  const regForm = document.getElementById('register-form');
  const tabLogin = document.getElementById('tab-login');
  const tabReg = document.getElementById('tab-register');

  if (tab === 'login') {
    loginForm.classList.remove('hidden');
    regForm.classList.add('hidden');
    tabLogin.className = 'py-2 rounded-lg text-sm font-bold bg-cyan-600/30 text-cyan-300 border border-cyan-500/40';
    tabReg.className = 'py-2 rounded-lg text-sm font-bold text-gray-400 hover:text-white';
  } else {
    loginForm.classList.add('hidden');
    regForm.classList.remove('hidden');
    tabReg.className = 'py-2 rounded-lg text-sm font-bold bg-purple-600/30 text-purple-300 border border-purple-500/40';
    tabLogin.className = 'py-2 rounded-lg text-sm font-bold text-gray-400 hover:text-white';
  }
  showAuthMsg('', '');
}

function showAuthMsg(text, type) {
  const el = document.getElementById('auth-msg');
  if (!text) {
    el.classList.add('hidden');
    return;
  }
  el.textContent = text;
  el.className = `text-center text-xs mt-4 ${type === 'error' ? 'text-red-400' : 'text-cyan-400'}`;
  el.classList.remove('hidden');
}

document.getElementById('open-login-btn').addEventListener('click', () => openAuthModal('login'));
document.getElementById('open-register-btn').addEventListener('click', () => openAuthModal('register'));
document.getElementById('close-auth-btn').addEventListener('click', closeAuthModal);
document.getElementById('tab-login').addEventListener('click', () => switchAuthTab('login'));
document.getElementById('tab-register').addEventListener('click', () => switchAuthTab('register'));

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const found = getUsers().find(u => u.username === username && u.password === password);

  if (!found) {
    showAuthMsg('نام کاربری یا رمز عبور اشتباه است.', 'error');
    return;
  }

  setCurrentUser(found);
  showAuthMsg('ورود با موفقیت انجام شد!', 'success');
  setTimeout(() => {
    closeAuthModal();
    openPanelModal();
  }, 600);
});

document.getElementById('register-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const username = document.getElementById('reg-username').value.trim();
  const password = document.getElementById('reg-password').value;
  const users = getUsers();

  if (users.some(u => u.username === username)) {
    showAuthMsg('این نام کاربری قبلاً ثبت شده است. از بخش ورود وارد شوید.', 'error');
    return;
  }

  const newUser = {
    name,
    username,
    password,
    role: username === OWNER_USER.username ? 'owner' : 'user'
  };
  users.push(newUser);
  saveUsers(users);
  setCurrentUser(newUser);

  showAuthMsg('حساب کاربری با موفقیت ساخته شد!', 'success');
  setTimeout(() => {
    closeAuthModal();
    openPanelModal();
  }, 600);
});

// ====== پنل کاربری و ادمین ======
function openPanelModal() {
  closeSidebar();
  const user = getCurrentUser();
  if (!user) return;

  document.getElementById('panel-avatar').textContent = (user.name || user.username).charAt(0).toUpperCase();
  document.getElementById('panel-name').textContent = user.name;
  document.getElementById('panel-username').textContent = user.username;

  const isOwner = user.role === 'owner' || user.username === OWNER_USER.username;
  const ownerBadge = document.getElementById('panel-owner-badge');
  const roleText = document.getElementById('panel-role-text');
  const adminSection = document.getElementById('admin-section');

  if (isOwner) {
    ownerBadge.classList.remove('hidden');
    roleText.textContent = 'مالک و مدیر کل سایت (دسترسی کامل)';
    adminSection.classList.remove('hidden');
    renderAdminUsers();
  } else {
    ownerBadge.classList.add('hidden');
    roleText.textContent = 'کاربر عضو pixo games';
    adminSection.classList.add('hidden');
  }

  panelModal.classList.remove('hidden');
}

function closePanelModal() {
  panelModal.classList.add('hidden');
}

document.getElementById('user-panel-btn').addEventListener('click', openPanelModal);
document.getElementById('close-panel-btn').addEventListener('click', closePanelModal);
document.getElementById('logout-btn').addEventListener('click', () => {
  setCurrentUser(null);
  closePanelModal();
});

function renderAdminUsers() {
  const users = getUsers();
  document.getElementById('users-count').textContent = users.length;
  const list = document.getElementById('admin-users-list');
  list.innerHTML = users.map(u => `
    <div class="flex items-center justify-between bg-black/50 p-2.5 rounded-lg border border-white/5">
      <div>
        <span class="font-bold text-white">${u.name}</span>
        <span class="text-gray-400 mr-1">(@${u.username})</span>
        ${u.role === 'owner' ? '<span class="owner-badge mr-2">owner site</span>' : ''}
      </div>
      ${u.role !== 'owner' ? `<button onclick="deleteUser('${u.username}')" class="text-red-400 hover:text-red-300 px-2 py-1 rounded bg-red-500/10">حذف</button>` : ''}
    </div>
  `).join('');
}

window.deleteUser = function(username) {
  saveUsers(getUsers().filter(u => u.username !== username));
  renderAdminUsers();
};

document.getElementById('add-game-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('new-game-title').value.trim();
  const genre = document.getElementById('new-game-genre').value.trim();
  const image = document.getElementById('new-game-image').value.trim() || 'images/s.jpg';
  const linkInput = document.getElementById('new-game-link').value.trim();
  const link = isSafeUrl(linkInput) ? linkInput : 'https://rubika.ir/Pixo_Games';
  const desc = document.getElementById('new-game-desc').value.trim();
  const games = getGames();
  games.unshift({ id: Date.now(), title, genre, image, link, desc });
  saveGames(games);
  e.target.reset();
});

window.deleteGame = function(id) {
  saveGames(getGames().filter(g => g.id !== id));
};

function renderGames() {
  const container = document.getElementById('games-container');
  const games = getGames();
  const user = getCurrentUser();
  const isOwner = user && (user.role === 'owner' || user.username === OWNER_USER.username);

  container.innerHTML = `
    <div class="grid sm:grid-cols-2 gap-6">
      ${games.map(g => {
        const safeHref = isSafeUrl(g.link) ? g.link : 'https://rubika.ir/Pixo_Games';
        return `
          <div class="neon-card rounded-2xl p-5 flex flex-col justify-between space-y-4">
            <div class="space-y-3">
              <img
                src="${g.image || 'images/s.jpg'}"
                alt="${g.title}"
                class="w-full aspect-[1000/562] object-cover rounded-xl border border-cyan-500/20"
                onerror="this.style.display='none'"
              />
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">${g.genre}</span>${isOwner ? `<button onclick="deleteGame(${g.id})" class="text-xs text-red-400 hover:text-red-300">حذف بازی</button>` : ''}
              </div>
              <h3 class="text-xl font-black text-white">${g.title}</h3>
              <p class="text-gray-400 text-sm leading-relaxed">${g.desc}</p>
            </div>
            <a
              href="${safeHref}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl border border-cyan-400/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-sm font-bold transition"
            >
              مشاهده / دانلود ${g.title} ←
            </a>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

getUsers();
updateUI();

// ====== ان
