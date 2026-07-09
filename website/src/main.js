import './style.css';

// --- Localization ---
const dict = {
  en: {
    nav_how_it_works: "How it works",
    nav_features: "Features",
    hero_title_1: "Write your",
    hero_title_2: "Universe",
    hero_desc: "Create interactive AI-driven stories with deep memory and world-building capabilities.",
    hero_download: "Download for Windows",
    
    prob_title: "Why HAIstorier?",
    prob_bad_title: "Standard AI Chatbots",
    prob_bad_desc: "Web interfaces like standard Gemini aren't built for infinite novels. After a few chapters, they forget your protagonist's name, the rules of your world, and the plot direction.",
    prob_good_title: "HAIstorier Memory Engine",
    prob_good_desc: "Built specifically for interactive fiction. It automatically summarizes past events into a dedicated 'Memory' block, sending it to Gemini with every request. Your lore is never forgotten.",
    
    hiw_title: "How it works",
    hiw_step1_title: "1. Setup World",
    hiw_step1_desc: "Define genre, tone, setting, and world rules. Bring characters to life.",
    hiw_step2_title: "2. Co-Write",
    hiw_step2_desc: "The AI generates the plot. You choose the next steps or type your own actions.",
    hiw_step3_title: "3. Experience",
    hiw_step3_desc: "Enjoy an infinite novel where the AI remembers everything.",
    
    ux_title: "Designed for Writers",
    ux_desc: "We stripped away the complexity of prompt engineering. You get a clean, distraction-free interface where you can focus on the story.",
    ux_card1_title: "Distraction-Free UI",
    ux_card1_desc: "Dark mode, beautiful typography, and intuitive controls.",
    ux_card2_title: "Seamless Prompts",
    ux_card2_desc: "No need to write 'Act as a writer' ever again. The app formats everything.",
    ux_card3_title: "Instant Saves",
    ux_card3_desc: "Never lose a single word with instant local autosaves.",
    
    feat_title: "Core Features",
    feat_memory_title: "Infinite AI Memory",
    feat_memory_desc: "HAIstorier constantly summarizes previous chapters, allowing the AI to remember your lore without token limits.",
    feat_custom_title: "Deep Customization",
    feat_custom_desc: "Control the AI creativity (Temperature), genre, narrative perspective, and general pacing of your story.",
    feat_rules_title: "World Rules",
    feat_rules_desc: "Establish strict laws of physics, magic, or society. The AI respects your global rules during plot generation.",
    feat_chars_title: "Character Management",
    feat_chars_desc: "Add unlimited characters, assign their roles, personalities, and backgrounds for consistent interactions.",
    feat_branching_title: "Branching Narrative",
    feat_branching_desc: "Choose from multiple AI-generated directions, or write your own custom action to steer the plot entirely.",
    feat_save_title: "Local Save & Edit",
    feat_save_desc: "Your books are saved locally. You can have multiple universes and jump between them at any time.",
    
    faq_title: "Frequently Asked Questions",
    faq_1_q: "Is it really free?",
    faq_1_a: "Yes! HAIstorier is an open-source project. You just need to provide your own Gemini API key (which has a generous free tier).",
    faq_2_q: "Do I need a powerful PC?",
    faq_2_a: "Not at all. The heavy AI lifting is done by Google's Gemini servers. If your PC runs a modern OS, it will run HAIstorier flawlessly.",
    faq_3_q: "Can I write in any language?",
    faq_3_a: "Absolutely. Gemini understands and generates text in dozens of languages. You can set your universe up in any language.",
    faq_4_q: "Where are my stories saved?",
    faq_4_a: "All your universes and books are saved securely as local JSON files right on your own computer. No cloud databases, 100% privacy.",
    
    cta_title: "Ready to start your journey?",
    cta_subtitle: "Download HAIstorier today and bring your universe to life.",
    cta_btn: "Get Started for Free",
    
    footer_copy: "&copy; 2026 HAIstorier Project. Made for Interactive Fiction."
  },
  uk: {
    nav_how_it_works: "Як це працює",
    nav_features: "Можливості",
    hero_title_1: "Створіть свій",
    hero_title_2: "Всесвіт",
    hero_desc: "Створюйте інтерактивні історії за допомогою ШІ з глибокою пам'яттю та детально продуманим світом.",
    hero_download: "Завантажити для Windows",
    
    prob_title: "Чому HAIstorier?",
    prob_bad_title: "Звичайні ШІ-чати",
    prob_bad_desc: "Веб-інтерфейси стандартного Gemini чи інших чатів не створені для нескінченних новел. Вже через пару розділів вони забувають імена героїв, правила світу та логіку сюжету.",
    prob_good_title: "Движок Пам'яті",
    prob_good_desc: "Програма створена саме для письменників. Вона автоматично конспектує минулі події в 'Пам'ять' і відправляє їх ШІ з кожним запитом. Ваш лор ніколи не загубиться.",
    
    hiw_title: "Як це працює",
    hiw_step1_title: "1. Створіть світ",
    hiw_step1_desc: "Оберіть жанр, тон, сетінг і правила. Додайте персонажів.",
    hiw_step2_title: "2. Співавторство",
    hiw_step2_desc: "ШІ генерує сюжет. Ви обираєте наступний крок або пишете власний варіант.",
    hiw_step3_title: "3. Занурення",
    hiw_step3_desc: "Насолоджуйтеся нескінченною новелою, де ШІ пам'ятає абсолютно все.",
    
    ux_title: "Створено для Письменників",
    ux_desc: "Ми прибрали складність написання ідеальних промптів. Ви отримуєте чистий інтерфейс, де можна зосередитися виключно на сюжеті.",
    ux_card1_title: "Фокус на Історії",
    ux_card1_desc: "Темна тема, красива типографіка та зручне керування.",
    ux_card2_title: "Ідеальні Промпти",
    ux_card2_desc: "Більше не треба писати 'Дій як автор книги'. Програма формує всі інструкції за вас.",
    ux_card3_title: "Швидкі Збереження",
    ux_card3_desc: "Жодне слово не зникне завдяки системі миттєвих локальних збережень.",
    
    feat_title: "Основні можливості",
    feat_memory_title: "Нескінченна Пам'ять ШІ",
    feat_memory_desc: "HAIstorier постійно аналізує та зберігає попередні події, тому ШІ ніколи не забуде ваш лор.",
    feat_custom_title: "Глибока Кастомізація",
    feat_custom_desc: "Керуйте креативністю ШІ, жанром, перспективою та темпом вашої оповіді.",
    feat_rules_title: "Правила Світу",
    feat_rules_desc: "Встановіть закони фізики, магії чи суспільства. ШІ завжди їх дотримуватиметься.",
    feat_chars_title: "Керування Персонажами",
    feat_chars_desc: "Додавайте нескінченну кількість героїв, задавайте їм ролі, характери та біографію.",
    feat_branching_title: "Гіллястий Сюжет",
    feat_branching_desc: "Обирайте з-поміж варіантів розвитку подій від ШІ, або впишіть власну дію, щоб кардинально змінити хід історії.",
    feat_save_title: "Локальне Збереження",
    feat_save_desc: "Всі книги надійно зберігаються на вашому ПК. Ви можете створити безліч всесвітів.",
    
    faq_title: "Часті запитання",
    faq_1_q: "Це дійсно безкоштовно?",
    faq_1_a: "Так! HAIstorier — це проект з відкритим кодом. Вам потрібен лише власний API ключ Gemini (який має щедрий безкоштовний ліміт).",
    faq_2_q: "Чи потрібен потужний комп'ютер?",
    faq_2_a: "Зовсім ні. Всю важку роботу з генерації тексту виконують сервери Gemini від Google. Вашому ПК достатньо вміти запускати звичайні програми.",
    faq_3_q: "Чи можу я писати будь-якою мовою?",
    faq_3_a: "Звісно. Gemini ідеально розуміє та генерує текст багатьма мовами, включаючи українську.",
    faq_4_q: "Де зберігаються мої книги?",
    faq_4_a: "Всі ваші всесвіти зберігаються виключно на вашому ПК у вигляді локальних JSON файлів. Повна приватність і жодних хмарних баз даних.",
    
    cta_title: "Готові створити свій Всесвіт?",
    cta_subtitle: "Завантажте HAIstorier просто зараз та розпочніть власну історію.",
    cta_btn: "Почати Безкоштовно",
    
    footer_copy: "&copy; 2026 HAIstorier Project. Створено для Інтерактивних Історій."
  }
};

const btnEn = document.getElementById('lang-en');
const btnUk = document.getElementById('lang-uk');

function setLanguage(lang) {
  if (lang === 'en') {
    btnEn.classList.add('active');
    btnUk.classList.remove('active');
  } else {
    btnUk.classList.add('active');
    btnEn.classList.remove('active');
  }

  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[lang] && dict[lang][key]) {
      el.innerHTML = dict[lang][key];
    }
  });
}

btnEn.addEventListener('click', () => setLanguage('en'));
btnUk.addEventListener('click', () => setLanguage('uk'));

// Initialize
setLanguage('en');

// --- Glass Card Tilt Effect ---
const tiltCards = document.querySelectorAll('[data-tilt]');
tiltCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  });
});

// --- Neural Network Canvas Background ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
const heroSection = document.getElementById('hero');

let width, height;

function resize() {
  width = heroSection.clientWidth;
  height = heroSection.clientHeight;
  canvas.width = width;
  canvas.height = height;
}

window.addEventListener('resize', resize);
resize();

const particles = [];
const particleCount = 100;
const connectionDistance = 150;

let mouse = { x: null, y: null };

heroSection.addEventListener('mousemove', (e) => {
  const rect = heroSection.getBoundingClientRect();
  mouse.x = e.clientX - rect.left;
  mouse.y = e.clientY - rect.top;
});

heroSection.addEventListener('mouseleave', () => {
  mouse.x = null;
  mouse.y = null;
});

class Particle {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 1;
    this.vy = (Math.random() - 0.5) * 1;
    this.radius = Math.random() * 2 + 1;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = '#ccff00';
    ctx.fill();
  }
}

for (let i = 0; i < particleCount; i++) {
  particles.push(new Particle());
}

function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();

    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < connectionDistance) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(204, 255, 0, ${1 - dist / connectionDistance})`;
        ctx.lineWidth = 1;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }

    if (mouse.x !== null && mouse.y !== null) {
      const dx = particles[i].x - mouse.x;
      const dy = particles[i].y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < connectionDistance) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(204, 255, 0, ${1 - dist / connectionDistance})`;
        ctx.lineWidth = 1.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
        
        // Repel from mouse instead of attract
        if (dist > 0.1) {
          const force = (connectionDistance - dist) / connectionDistance;
          // dx/dist and dy/dist give normalized direction vector AWAY from mouse
          particles[i].x += (dx / dist) * force * 4;
          particles[i].y += (dy / dist) * force * 4;
        }
      }
    }
  }
}

animate();
