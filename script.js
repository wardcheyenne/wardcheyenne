/* ============================================================
   FLOATING MATH EQUATIONS  –  subtle background layer
   ============================================================ */
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');

const mathTerms = [
    '∇²f = 0',       'H₁(X)',          '∂σ = 0',
    'e^{iπ} + 1 = 0','Ax = λx',        '∫f(x) dx',
    'Σᵢ xᵢ',         'σ(Wx + b)',       '∂L/∂θ',
    'P(A|B)',         'β₁ = rank(H₁)', 'f: M → N',
    '⟨u, v⟩',        '‖x‖₂',           'arg min L(θ)',
    'ker(∂ₙ)',        'det(A − λI)=0',  '∇ · F = 0',
    'Hₙ(X, A)',       'μ ± 2σ',         'SVD: UΣVᵀ',
    'GNN',            'TDA',            '𝔼[X]',
    '∀x ∈ ℝⁿ',       'ℝᵈ → ℝᵏ',       'C(n,k)',
    'ε-δ',            'lim_{n→∞}',      'φ: G → H',
    'Φ(x) = k(x,·)', 'γ-persistent',   '∮ E · dA',
    'diag(λ₁…λₙ)',   'RFF: cos(ωᵀx)',  'PH₀(X)',
];

function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
}

class MathGlyph {
    constructor(initAnywhere) {
        this.init(initAnywhere);
    }

    init(anywhere) {
        this.text  = mathTerms[Math.floor(Math.random() * mathTerms.length)];
        this.size  = Math.random() * 4 + 11;
        this.alpha = Math.random() * 0.045 + 0.02;
        this.vx    = (Math.random() - 0.5) * 0.15;
        this.vy    = -(Math.random() * 0.3 + 0.1);
        this.rot   = (Math.random() - 0.5) * 0.2;
        this.x     = Math.random() * canvas.width;
        this.y     = anywhere
            ? Math.random() * canvas.height
            : canvas.height + Math.random() * 60 + 20;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.y < -30 || this.x < -120 || this.x > canvas.width + 120) {
            this.init(false);
        }
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rot);
        ctx.font = `${this.size}px 'Courier New', monospace`;
        ctx.fillStyle = 'rgba(26, 74, 94, 1)';
        ctx.fillText(this.text, 0, 0);
        ctx.restore();
    }
}

resize();
const GLYPH_COUNT = Math.min(36, Math.floor((window.innerWidth * window.innerHeight) / 20000));
const glyphs = Array.from({ length: GLYPH_COUNT }, (_, i) => new MathGlyph(i < GLYPH_COUNT * 0.8));

function drawFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    glyphs.forEach(g => { g.update(); g.draw(); });
    requestAnimationFrame(drawFrame);
}
drawFrame();

window.addEventListener('resize', () => {
    resize();
    glyphs.forEach(g => g.init(true));
});

/* ============================================================
   NAV  –  subtle border on scroll
   ============================================================ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

/* ============================================================
   MOBILE MENU
   ============================================================ */
const menuBtn    = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
    });
});

/* ============================================================
   TYPEWRITER
   ============================================================ */
const roles = [
    'Data Scientist',
    'Researcher @ NASA JPL',
    'Researcher @ UC Berkeley',
    'Researcher @ UC San Diego',
    'ML Researcher',
    'AI Engineer',
    'Mathematician',
    'TDA Researcher',
    'Computer Scientist',
];

let roleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.querySelector('.typed');

function typeLoop() {
    const current = roles[roleIdx];
    typedEl.textContent = deleting
        ? current.slice(0, --charIdx)
        : current.slice(0, ++charIdx);

    let delay = deleting ? 50 : 90;

    if (!deleting && charIdx === current.length) {
        delay = 1800; deleting = true;
    } else if (deleting && charIdx === 0) {
        deleting = false;
        roleIdx  = (roleIdx + 1) % roles.length;
        delay    = 400;
    }
    setTimeout(typeLoop, delay);
}
setTimeout(typeLoop, 1600);

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 60);
        }
    });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
    const scrolled = document.documentElement.scrollTop;
    const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progressBar.style.width = (scrolled / total * 100) + '%';
}, { passive: true });

/* ============================================================
   STATS COUNT-UP
   ============================================================ */
function countUp(el) {
    const target  = parseFloat(el.dataset.count);
    const dec     = parseInt(el.dataset.decimals || '0');
    const prefix  = el.dataset.prefix  || '';
    const suffix  = el.dataset.suffix  || '';
    const steps   = 45;
    const delay   = 1000 / steps;
    let step = 0;
    const timer = setInterval(() => {
        step++;
        const val = target * (step / steps);
        el.textContent = prefix + val.toFixed(dec) + suffix;
        if (step >= steps) {
            el.textContent = prefix + target.toFixed(dec) + suffix;
            clearInterval(timer);
        }
    }, delay);
}

let statsAnimated = false;
const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !statsAnimated) {
        statsAnimated = true;
        document.querySelectorAll('.stat-num[data-count]').forEach(el => countUp(el));
    }
}, { threshold: 0.5 });
const statsBar = document.querySelector('.stats-bar');
if (statsBar) statsObserver.observe(statsBar);

/* ============================================================
   RESEARCH FILTER
   ============================================================ */
const filterBtns    = document.querySelectorAll('.filter-btn');
const researchCards = document.querySelectorAll('.research-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        researchCards.forEach(card => {
            const show = filter === 'all' || card.dataset.status === filter;
            card.classList.toggle('hidden', !show);
        });
    });
});

/* ============================================================
   NAV SCROLL SPY
   ============================================================ */
const spySections = ['about', 'research', 'publications', 'experience', 'contact'];
const navAnchors  = document.querySelectorAll('.nav-links a');

const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            navAnchors.forEach(a => {
                a.classList.toggle('active-section', a.getAttribute('href') === '#' + id);
            });
        }
    });
}, { threshold: 0.35 });

spySections.forEach(id => {
    const el = document.getElementById(id);
    if (el) spyObserver.observe(el);
});

/* ============================================================
   CONTACT FORM  –  Formspree async submit
   ============================================================ */
const contactForm   = document.querySelector('.contact-form');
const formStatus    = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.form-submit');
        btn.textContent = 'Sending…';
        btn.disabled = true;

        try {
            const res = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' }
            });
            if (res.ok) {
                formStatus.textContent = 'Message sent — I\'ll be in touch soon!';
                formStatus.className = 'form-note success';
                contactForm.reset();
            } else {
                throw new Error();
            }
        } catch {
            formStatus.textContent = 'Something went wrong. Try emailing me directly.';
            formStatus.className = 'form-note error';
        } finally {
            btn.textContent = 'Send Message';
            btn.disabled = false;
        }
    });
}
