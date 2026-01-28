// Supabase Configuration - IMPORTANT: User needs to fill these in Netlify Env Vars
// or we can use placeholders for now
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseKey = 'YOUR_SUPABASE_ANON_KEY';
let supabase = null;

if (typeof supabasejs !== 'undefined' && supabaseUrl !== 'YOUR_SUPABASE_URL') {
    supabase = supabasejs.createClient(supabaseUrl, supabaseKey);
}

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {

    // --- Animation System ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));

    // --- Mobile Menu ---
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            // Toggle Logic would go here, simple alert for prototype
            // meaningful implementation usually requires adding a class to nav
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'white';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        });
    }

    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close others 
            // faqItems.forEach(i => {
            //     if(i !== item) i.classList.remove('active');
            // });
            // Toggle current
            item.classList.toggle('active');
        });
    });

    // --- Order Wizard Logic ---
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        initWizard();

    }
});

function initWizard() {
    let currentStep = 0; // Starts at 0 now
    const totalSteps = 5;

    // State
    let state = {
        type: 'digital',
        faces: 1,
        size: 'A4',
        speed: 'standard',
        price: 40
    };

    // Elements
    const steps = document.querySelectorAll('.form-step');
    const nextBtns = document.querySelectorAll('.next-step');
    const prevBtns = document.querySelectorAll('.prev-step');
    const progressFill = document.getElementById('progressFill');
    const stepIndicators = document.querySelectorAll('.steps-indicator .step');

    // Price Elements
    const summaryProduct = document.getElementById('summaryProduct');
    const summaryFaces = document.getElementById('summaryFaces');
    const summaryPrice = document.getElementById('summaryPrice');

    // Inputs
    const productRadios = document.querySelectorAll('input[name="productType"]');
    const facesInput = document.getElementById('facesCount');
    const incFaces = document.getElementById('incFaces');
    const decFaces = document.getElementById('decFaces');
    const sizeGroup = document.getElementById('sizeGroup');

    // --- Event Listeners ---

    // Next Button
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentStep === 0) {
                // If on Step 0 check selection
                const isPersonalized = document.querySelector('input[name="orderType"]:checked');
                if (isPersonalized && isPersonalized.value === 'personalized') {
                    currentStep++;
                    updateWizard();
                } else {
                    // This case is actually handled by the link, but just in case
                }
            } else if (validateStep(currentStep)) {
                if (currentStep < totalSteps) {
                    currentStep++;
                    updateWizard();
                }
            }
        });
    });

    // Prev Button
    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // If going back from Step 1, go to Step 0
            if (currentStep >= 1) {
                currentStep--;
                updateWizard();
            }
        });
    });

    // Product Type Change
    productRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            state.type = e.target.value;
            // Show/Hide Size if digital
            if (state.type === 'digital') {
                sizeGroup.style.display = 'none';
            } else {
                sizeGroup.style.display = 'block';
            }
            calculatePrice();
        });
    });

    // Faces Counter
    incFaces.addEventListener('click', () => {
        if (state.faces < 20) {
            state.faces++;
            facesInput.value = state.faces;
            calculatePrice();
        }
    });

    decFaces.addEventListener('click', () => {
        if (state.faces > 1) {
            state.faces--;
            facesInput.value = state.faces;
            calculatePrice();
        }
    });

    // Upload Logic
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');

    if (dropZone) {
        dropZone.addEventListener('click', () => fileInput.click());

        fileInput.addEventListener('change', handleFiles);

        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.style.borderColor = 'var(--primary)';
        });

        dropZone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            dropZone.style.borderColor = 'var(--light-gray)';
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.style.borderColor = 'var(--light-gray)';
            if (e.dataTransfer.files.length) {
                fileInput.files = e.dataTransfer.files;
                handleFiles();
            }
        });
    }

    // --- Functions ---

    async function handleFiles() {
        const files = fileInput.files;
        const fileList = document.getElementById('fileList');
        fileList.innerHTML = ''; // clear

        if (files.length > 0) {
            const list = document.createElement('ul');
            list.style.marginTop = '20px';
            Array.from(files).forEach(file => {
                const li = document.createElement('li');
                li.innerHTML = `<span>📷 ${file.name}</span> <span class="upload-status" data-filename="${file.name}"></span>`;
                li.style.display = 'flex';
                li.style.justifyContent = 'space-between';
                li.style.marginBottom = '5px';
                li.style.color = 'var(--gray)';
                list.appendChild(li);
            });
            fileList.appendChild(list);
        }
    }

    async function uploadAllFiles() {
        if (!supabase) return [];

        const files = fileInput.files;
        const urls = [];

        for (const file of files) {
            const statusEl = document.querySelector(`.upload-status[data-filename="${file.name}"]`);
            if (statusEl) statusEl.textContent = '(качване...)';

            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `orders/${Date.now()}_${fileName}`;

            let { error, data } = await supabase.storage
                .from('order-images')
                .upload(filePath, file);

            if (error) {
                console.error('Error uploading:', error);
                if (statusEl) statusEl.textContent = '(грешка)';
            } else {
                const { data: publicUrlData } = supabase.storage
                    .from('order-images')
                    .getPublicUrl(filePath);

                urls.push(publicUrlData.publicUrl);
                if (statusEl) statusEl.textContent = '(готово)';
            }
        }
        return urls;
    }

    function updateWizard() {
        // Hide all steps
        steps.forEach(s => s.classList.remove('active'));
        // Show current
        document.getElementById(`step${currentStep}`).classList.add('active');

        // Update Progress
        const percent = ((currentStep - 1) / (totalSteps - 1)) * 100;
        progressFill.style.width = `${percent}%`;

        // Update Indicators
        stepIndicators.forEach(step => {
            const stepNum = parseInt(step.dataset.step);
            if (stepNum <= currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });

        // Summary Update on Review Step
        if (currentStep === 5) {
            updateSummary();
        }

        // Scroll to top of form
        document.querySelector('.order-main').scrollIntoView({ behavior: 'smooth' });
    }

    function calculatePrice() {
        let base = 0;
        if (state.type === 'digital') base = 40;
        if (state.type === 'frame') base = 65;
        if (state.type === 'canvas') base = 80;

        // Extra faces
        const extraFacesCost = (state.faces - 1) * 20;

        // Size & Speed (simplified logic for prototype)
        // In real app, check values of other inputs

        state.price = base + extraFacesCost;
        // Check Speed
        const speed = document.querySelector('input[name="speed"]:checked');
        if (speed && speed.value === 'express') {
            state.price += 20;
        }

        updateSummary();
    }

    function updateSummary() {
        summaryProduct.textContent = state.type === 'digital' ? 'Дигитален' : (state.type === 'frame' ? 'Рамка' : 'Канава');
        summaryFaces.textContent = state.faces;
        summaryPrice.textContent = `${state.price} лв.`;
    }

    function validateStep(step) {
        // Simple validation
        if (step === 3) {
            const desc = document.querySelector('textarea[name="description"]').value;
            if (desc.trim().length < 5) {
                alert('Моля добавете описание на идеята си.');
                return false;
            }
        }
        if (step === 4) {
            if (fileInput.files.length === 0) {
                alert('Моля качете поне една снимка.');
                return false;
            }
        }
        return true;
    }

    // --- Submission Handler ---
    orderForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Show loading state
        const submitBtn = orderForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="loader"></i> Изпращане...';

        try {
            // 1. Upload files to Supabase Storage first (if supabase is configured)
            let imageUrls = [];
            if (supabase) {
                imageUrls = await uploadAllFiles();
            } else {
                console.warn('Supabase not configured, skipping image upload.');
            }

            const formData = new FormData(orderForm);
            const orderData = Object.fromEntries(formData.entries());

            // Add images and order details from the wizard state
            orderData.imageUrls = imageUrls;
            orderData.totalPrice = state.price;
            orderData.facesCount = state.faces;
            orderData.productType = state.type;
            orderData.printSize = state.size;
            orderData.speed = state.speed;

            // 2. Send data to our Netlify Function
            const response = await fetch('/.netlify/functions/submit-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });

            const result = await response.json();

            if (result.success) {
                // Show success message
                document.querySelector('.order-container').innerHTML = `
                    <div class="success-message center fade-in-up" style="padding: 60px 20px;">
                        <div class="success-icon" style="font-size: 5rem; color: var(--primary); margin-bottom: 20px;">
                            <i data-lucide="check-circle"></i>
                        </div>
                        <h2 style="margin-bottom: 20px; font-size: 2.5rem;">Поръчката е приета!</h2>
                        <p style="font-size: 1.25rem; color: var(--gray); margin-bottom: 30px; max-width: 600px; margin-left: auto; margin-right: auto;">
                            Благодарим ви, ${formData.get('fullName')}! Превръщаме вашата идея в изкуство. <br>
                            Изпратихме потвърждение на <strong>${formData.get('email')}</strong>.
                        </p>
                        <div style="background: var(--bg-light); padding: 20px; border-radius: var(--radius); margin-bottom: 30px; display: inline-block;">
                            <p style="margin: 0;">Очаквайте обаждане за потвърждение на: <strong>${formData.get('phone')}</strong></p>
                        </div>
                        <br>
                        <a href="index.html" class="btn btn-primary btn-lg">Обратно към началото</a>
                    </div>
                `;
                lucide.createIcons();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                throw new Error(result.message || 'Възникна грешка при изпращането.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Грешка: ' + error.message);
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    });
}
