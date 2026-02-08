// ===== Stars Background =====
function createStars() {
    const container = document.getElementById('stars');
    const count = 80;
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.setProperty('--duration', (2 + Math.random() * 4) + 's');
        star.style.setProperty('--max-opacity', (0.3 + Math.random() * 0.7));
        star.style.animationDelay = Math.random() * 4 + 's';
        container.appendChild(star);
    }
}

createStars();

// ===== Scroll to Types =====
function scrollToTypes() {
    document.getElementById('types').scrollIntoView({ behavior: 'smooth' });
}

// ===== Show Result Modal =====
function showResult(type) {
    const data = mbtiData[type];
    if (!data) return;

    const overlay = document.getElementById('modalOverlay');
    const header = document.getElementById('modalHeader');
    const icon = document.getElementById('modalIcon');
    const typeEl = document.getElementById('modalType');
    const nameEl = document.getElementById('modalName');
    const descEl = document.getElementById('modalDescription');
    const gridEl = document.getElementById('foodGrid');
    const reasonEl = document.getElementById('foodReason');

    // Set header group class
    header.className = 'modal-header ' + data.group;

    // Set content
    icon.textContent = data.icon;
    typeEl.textContent = type;
    nameEl.textContent = data.name;
    descEl.textContent = data.description;
    reasonEl.textContent = data.reason;

    // Build food grid
    gridEl.innerHTML = '';
    data.foods.forEach(food => {
        const item = document.createElement('div');
        item.className = 'food-item';
        item.innerHTML = `
            <span class="food-emoji">${food.emoji}</span>
            <div class="food-name">${food.name}</div>
            <div class="food-desc">${food.desc}</div>
        `;
        gridEl.appendChild(item);
    });

    // Show modal
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Store current type for sharing
    overlay.dataset.currentType = type;
}

// ===== Close Modal =====
function closeResult() {
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

function closeModal(event) {
    if (event.target === event.currentTarget) {
        closeResult();
    }
}

// ===== Keyboard support =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeResult();
    }
});

// ===== Share Result =====
function shareResult() {
    const overlay = document.getElementById('modalOverlay');
    const type = overlay.dataset.currentType;
    const data = mbtiData[type];

    const text = `🧠 私のMBTIタイプは ${type}（${data.name}）！\n🍽️ おすすめの食べ物：${data.foods.map(f => f.emoji + f.name).join('、')}\n\n#MBTI #MBTIFood`;

    if (navigator.share) {
        navigator.share({
            title: `MBTI × Food - ${type}`,
            text: text,
        }).catch(() => {});
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            const btn = document.querySelector('.share-button');
            const originalText = btn.textContent;
            btn.textContent = '✅ コピーしました！';
            setTimeout(() => {
                btn.textContent = originalText;
            }, 2000);
        });
    }
}

// ===== Card entrance animation =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.type-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.5s ease ${i * 0.05}s`;
    observer.observe(card);
});
