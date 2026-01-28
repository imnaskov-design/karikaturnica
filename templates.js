document.addEventListener('DOMContentLoaded', () => {
    // Categories Logic
    const catBtns = document.querySelectorAll('.cat-btn');
    const grids = document.querySelectorAll('.templates-grid');

    catBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            catBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');

            // Hide all grids
            grids.forEach(g => g.style.display = 'none');

            // Show target grid (Simulated for now as we only have valentine)
            const target = btn.dataset.category;
            if (target === 'valentine') {
                document.getElementById('grid-valentine').style.display = 'grid';
            } else {
                // Placeholder for empty categories
                alert('Тази категория ще бъде налична скоро!');
                // Revert to valentine for UX in demo
                btn.classList.remove('active');
                catBtns[0].classList.add('active');
                document.getElementById('grid-valentine').style.display = 'grid';
            }
        });
    });

    // Reveal Animation on Scroll (reuse form index)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    });
    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));


    // Modal File Upload Logic
    const miniDrop = document.getElementById('miniDropZone');
    const modalInput = document.getElementById('modalFileInput');
    const modalFileList = document.getElementById('modalFileList');

    if (miniDrop) {
        miniDrop.addEventListener('click', () => modalInput.click());

        modalInput.addEventListener('change', () => {
            if (modalInput.files.length > 0) {
                modalFileList.innerHTML = `✅ Избрани са ${modalInput.files.length} снимки`;
                miniDrop.style.borderColor = 'var(--primary)';
                miniDrop.style.color = 'var(--primary)';
            }
        });
    }

    // Form Submit
    const form = document.getElementById('templateOrderForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.textContent;

            btn.textContent = 'Изпращане...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Благодарим ви! Вашата поръчка за този фон е приета. Ще се свържем с вас за потвърждение.');
                closeOrderModal();
                btn.textContent = originalText;
                btn.disabled = false;
                form.reset();
                modalFileList.innerHTML = '';
            }, 1500);
        });
    }
});

// Modal Open/Close Functions
function openOrderModal(imageSrc, title) {
    const modal = document.querySelector('.modal-backdrop');
    const img = document.getElementById('modalImg');
    const titleEl = document.getElementById('modalTitle');

    img.src = imageSrc;
    titleEl.textContent = `Избран Дизайн: ${title}`;

    modal.style.display = 'flex';
    // Trigger reflow for animation
    void modal.offsetWidth;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeOrderModal() {
    const modal = document.querySelector('.modal-backdrop');
    modal.classList.remove('open');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}
