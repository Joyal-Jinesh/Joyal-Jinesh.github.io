
// ====== Global helpers ======
const YEAR_EL = document.getElementById('year');
if (YEAR_EL) YEAR_EL.textContent = new Date().getFullYear();

// Time-based greeting
const greet = () => {
  const h = new Date().getHours();
  let g = 'Hello';
  if (h < 5) g = 'Good night';
  else if (h < 12) g = 'Good morning';
  else if (h < 18) g = 'Good afternoon';
  else g = 'Good evening';
  const el = document.getElementById('greeting');
  if (el) el.textContent = g;
};
greet();

// ====== Slideshow ======
(() => {
  const slides = ['images/slide1.svg', 'images/slide2.svg', 'images/slide3.svg'];
  let idx = 0;
  const img = document.getElementById('slide-image');
  const next = document.getElementById('next-slide');
  const prev = document.getElementById('prev-slide');
  const show = (i) => { if (img) img.src = slides[i]; };
  if (next) next.addEventListener('click', () => { idx = (idx+1)%slides.length; show(idx); });
  if (prev) prev.addEventListener('click', () => { idx = (idx-1+slides.length)%slides.length; show(idx); });
  // auto-advance
  setInterval(() => { idx = (idx+1)%slides.length; show(idx); }, 5000);
})();

// ====== Dev.to API (articles) ======
// Set your Dev.to username here:
const DEVTO_USERNAME = 'yourdevto';
(async () => {
  const list = document.getElementById('articles-list');
  const err = document.getElementById('articles-error');
  if (!list) return;
  try {
    const res = await fetch(`https://dev.to/api/articles?username=${DEVTO_USERNAME}&per_page=5`);
    if (!res.ok) throw new Error('Failed to fetch articles');
    const data = await res.json();
    list.innerHTML = '';
    data.slice(0,5).forEach(a => {
      const li = document.createElement('li');
      li.className = 'card';
      li.innerHTML = `<a href="${a.url}" target="_blank" rel="noopener">${a.title}</a>`;
      list.appendChild(li);
    });
    if (data.length === 0) {
      const li = document.createElement('li'); li.className='card muted'; li.textContent = 'No recent articles.'; list.appendChild(li);
    }
  } catch (e) {
    if (err) { err.hidden = false; err.textContent = 'Could not load Dev.to articles. Check the username or your network.'; }
  }
})();

// ====== Weather (OpenWeatherMap) ======
(() => {
  const cityInput = document.getElementById('city-input');
  const keyInput = document.getElementById('owm-key');
  const btn = document.getElementById('get-weather');
  const card = document.getElementById('weather-result');
  const err = document.getElementById('weather-error');
  const cityEl = document.querySelector('.weather-city');
  const tempEl = document.querySelector('.weather-temp');
  const descEl = document.querySelector('.weather-desc');
  const iconEl = document.getElementById('weather-icon');

  const showErr = (m) => { if (err){ err.hidden=false; err.textContent=m; } if (card) card.hidden=true; };
  const showCard = () => { if (err) err.hidden=true; if (card) card.hidden=false; };

  const fetchWeather = async () => {
    const city = cityInput && cityInput.value.trim();
    const key = (keyInput && keyInput.value.trim()) || localStorage.getItem('OWM_KEY') || '';
    if (!city) return showErr('Please enter a city.');
    if (!key) return showErr('Please provide an OpenWeatherMap API key.');
    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${key}&units=metric`);
      if (!res.ok) {
        const j = await res.json().catch(()=>({}));
        throw new Error(j.message || 'Request failed');
      }
      const data = await res.json();
      if (keyInput && key) localStorage.setItem('OWM_KEY', key);
      if (cityEl) cityEl.textContent = data.name;
      if (tempEl) tempEl.textContent = Math.round(data.main.temp) + '°C';
      if (descEl) descEl.textContent = data.weather[0].description;
      if (iconEl) iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
      showCard();
    } catch (e) {
      showErr('Unable to load weather: ' + e.message);
    }
  };

  if (btn) btn.addEventListener('click', fetchWeather);
})();

// ====== Contact form validation ======
(() => {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form) return;
  const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();
    if (name.length < 2) return status.textContent = 'Please enter your name.';
    if (!emailOk(email)) return status.textContent = 'Please enter a valid email.';
    if (msg.length < 10) return status.textContent = 'Message should be at least 10 characters.';
    status.textContent = 'Thanks! Your message has been validated (demo).';
  });
})();
