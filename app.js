
// Hero background fallback
(function(){
  const img = new Image();
  img.src = 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1400&q=90';
  img.onerror = function() {
    const hero = document.querySelector('.hero');
    if(hero) hero.style.background = 'linear-gradient(135deg, #3d0020 0%, #7b0035 40%, #3d0020 100%)';
  };
})();
function heartSVG(color, size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="hg${Math.random().toString(36).slice(2)}" cx="35%" cy="30%" r="65%">
        <stop offset="0%" stop-color="#fff" stop-opacity="0.5"/>
        <stop offset="40%" stop-color="${color}" stop-opacity="1"/>
        <stop offset="100%" stop-color="${color}" stop-opacity="0.7"/>
      </radialGradient>
    </defs>
    <path d="M50 85 C50 85 5 55 5 28 C5 12 17 2 30 2 C38 2 46 7 50 14 C54 7 62 2 70 2 C83 2 95 12 95 28 C95 55 50 85 50 85Z"
      fill="url(#hg${Math.random().toString(36).slice(2)})" stroke="${color}" stroke-width="1" stroke-opacity="0.4"/>
  </svg>`;
}
function createHearts(container) {
  const colors = ['#e91e8c','#c0392b','#f06292','#f8a5c2','#ff4081','#e53935'];
  for(let i = 0; i < 22; i++) {
    const h = document.createElement('span');
    h.className = 'heart-drop';
    const size = 18 + Math.random() * 32;
    const color = colors[Math.floor(Math.random() * colors.length)];
    h.innerHTML = heartSVG(color, size);
    h.style.left = Math.random() * 100 + 'vw';
    h.style.animationDuration = (5 + Math.random() * 9) + 's';
    h.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(h);
  }
}
createHearts(document.getElementById('heartsContainer'));

// Loader
let loaderPhase = 0;
const loaderText = document.getElementById('loader-text');
const phases = ['جاري التحميل...', 'ثواني يا روحي ❤️'];

function runLoader() {
  setTimeout(() => {
    loaderPhase = 1;
    loaderText.textContent = phases[1];
    setTimeout(() => {
      document.getElementById('loader-screen').style.opacity = '0';
      document.getElementById('loader-screen').style.transition = 'opacity 0.8s';
      setTimeout(() => {
        document.getElementById('loader-screen').style.display = 'none';
        document.getElementById('login-screen').classList.add('active');
        createHearts(document.querySelector('#login-screen .hearts-container'));
      }, 800);
    }, 2000);
  }, 2500);
}
runLoader();

// Login
document.getElementById('passInput').addEventListener('keydown', e => {
  if(e.key === 'Enter') checkPassword();
});

function checkPassword() {
  const val = document.getElementById('passInput').value.trim().toLowerCase();
  if(val === 'love') {
    document.getElementById('login-screen').style.opacity = '0';
    document.getElementById('login-screen').style.transition = 'opacity 0.8s';
    setTimeout(() => {
      document.getElementById('login-screen').style.display = 'none';
      document.getElementById('main-page').classList.add('active');
      document.getElementById('audioPlayer').style.display = 'flex';
      startMusic();
      updateTimer();
      setInterval(updateTimer, 1000);
    }, 800);
  } else {
    const err = document.getElementById('errorMsg');
    err.classList.add('show');
    document.getElementById('passInput').style.borderColor = '#ff6b8a';
    setTimeout(() => {
      err.classList.remove('show');
      document.getElementById('passInput').style.borderColor = '';
    }, 2500);
  }
}

// Timer
function updateTimer() {
  const start = new Date('2021-02-14T00:00:00');
  const now = new Date();
  let diff = Math.floor((now - start) / 1000);

  const secs = diff % 60; diff = Math.floor(diff / 60);
  const mins = diff % 60; diff = Math.floor(diff / 60);
  const hours = diff % 24; diff = Math.floor(diff / 24);

  const years = Math.floor(diff / 365);
  const remaining = diff % 365;
  const months = Math.floor(remaining / 30);
  const days = remaining % 30;

//   document.getElementById('yearsNum').textContent = years;
//   document.getElementById('monthsNum').textContent = months;
//   document.getElementById('daysNum').textContent = days;
  document.getElementById('hoursNum').textContent = hours;
  document.getElementById('minsNum').textContent = mins;
  document.getElementById('secsNum').textContent = secs;
}

// Music
let playing = false;
function startMusic() {
  const music = document.getElementById('bgMusic');
  music.volume = 0.4;
  music.play().then(() => {
    playing = true;
    document.getElementById('audioIcon').textContent = '🎵';
    document.getElementById('audioLabel').textContent = 'موسيقى رومانسية';
  }).catch(() => {});
}

function toggleMusic() {
  const music = document.getElementById('bgMusic');
  if(playing) {
    music.pause();
    playing = false;
    document.getElementById('audioIcon').textContent = '🔇';
    document.getElementById('audioLabel').textContent = 'اضغط للتشغيل';
  } else {
    music.play();
    playing = true;
    document.getElementById('audioIcon').textContent = '🎵';
    document.getElementById('audioLabel').textContent = 'موسيقى رومانسية';
  }
}

// Modal
function openModal() {
  document.getElementById('modal').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modal').classList.remove('active');
  document.body.style.overflow = '';
}
document.getElementById('modal').addEventListener('click', function(e) {
  if(e.target === this) closeModal();
});

// Toast
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  clearTimeout(toastTimer);
  t.textContent = msg;
  t.style.opacity = '1';
  t.style.transform = 'translateX(-50%) translateY(0)';
  toastTimer = setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateX(-50%) translateY(20px)';
  }, 2500);
}

// Photos Slider (mobile)
let currentSlide = 0;
const photoCards = document.querySelectorAll('.photo-card');
const dotsWrap = document.getElementById('sliderDots');

// Build dots
photoCards.forEach((_, i) => {
  const d = document.createElement('span');
  d.className = 'slider-dot' + (i === 0 ? ' active' : '');
  d.onclick = () => goToSlide(i);
  dotsWrap.appendChild(d);
});

function isMobile() { return window.innerWidth <= 600; }

function goToSlide(n) {
  if(!isMobile()) return;
  photoCards.forEach(c => c.classList.remove('active-slide'));
  document.querySelectorAll('.slider-dot').forEach(d => d.classList.remove('active'));
  currentSlide = (n + photoCards.length) % photoCards.length;
  photoCards[currentSlide].classList.add('active-slide');
  document.querySelectorAll('.slider-dot')[currentSlide].classList.add('active');
}

function slidePhotos(dir) { goToSlide(currentSlide + dir); }

// Touch swipe support
let touchStartX = 0;
document.getElementById('photosSliderWrap').addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
}, {passive:true});
document.getElementById('photosSliderWrap').addEventListener('touchend', e => {
  if(!isMobile()) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if(Math.abs(dx) > 40) slidePhotos(dx > 0 ? 1 : -1);
}, {passive:true});
