# 🚀 Quick Start Deployment Guide

## ВАРИАНТ 1: NETLIFY + FORMSPREE (Препоръчвам!)
### ⏱️ Време: 30 минути | 💰 Цена: БЕЗПЛАТНО

### Стъпка 1: Netlify Setup (10 мин)
1. Отидете на [netlify.com](https://netlify.com)
2. Sign up with GitHub/Email
3. Click "Add new site" > "Deploy manually"
4. Drag & drop цялата папка `karikaturnica-redesign`
5. Сайтът е live на random URL (напр. `random-name-123.netlify.app`)

### Стъпка 2: Custom Domain (5 мин)
1. В Netlify dashboard > Domain settings
2. Click "Add custom domain"
3. Въведете: `karikaturnica.shop`
4. Netlify ще ви даде DNS настройки
5. Отидете при вашия domain provider (където сте купили домейна)
6. Добавете DNS records:
   ```
   Type: A
   Name: @
   Value: 75.2.60.5
   
   Type: CNAME
   Name: www
   Value: random-name-123.netlify.app
   ```
7. Изчакайте 5-30 минути за DNS propagation
8. SSL сертификат се активира автоматично ✅

### Стъпка 3: Formspree за Поръчки (10 мин)
1. Отидете на [formspree.io](https://formspree.io)
2. Sign up безплатно
3. Create new form: "Karikaturnica Orders"
4. Copy endpoint URL (напр: `https://formspree.io/f/xyzabc123`)
5. Отворете `order.html` и `templates.html`
6. Намерете `<form id="orderForm"` и добавете:
   ```html
   <form id="orderForm" action="https://formspree.io/f/ВАШИЯТ_КОД" method="POST" enctype="multipart/form-data">
   ```
7. Upload updated files to Netlify (drag & drop отново)

### Стъпка 4: Email Setup (5 мин)
**Опция А: Gmail Forwarding (Безплатно)**
- В domain settings създайте email forward
- `hello@karikaturnica.shop` → вашият Gmail

**Опция Б: Google Workspace (6 EUR/месец)**
- Професионален Gmail с вашия домейн
- [workspace.google.com](https://workspace.google.com)

### ✅ ГОТОВО! Сайтът е live на karikaturnica.shop

---

## ВАРИАНТ 2: TRADITIONAL HOSTING (PHP)
### ⏱️ Време: 2 часа | 💰 Цена: ~3-5 EUR/месец

### Стъпка 1: Купете Hosting
Препоръчвам:
- [Hostinger](https://hostinger.com) - 2.99 EUR/месец
- [SiteGround](https://siteground.com) - 3.99 EUR/месец

### Стъпка 2: Upload Files
1. Login to cPanel
2. File Manager > public_html
3. Upload всички файлове от `karikaturnica-redesign`
4. Upload `backend` папката

### Стъпка 3: Configure Backend
1. Отворете `backend/submit-order.php`
2. Променете:
   ```php
   $to_email = "ВАШИЯТ_EMAIL@karikaturnica.shop";
   ```
3. Запазете файла

### Стъпка 4: Update Forms
В `order.html` и `templates.html`:
```html
<form id="orderForm" action="backend/submit-order.php" method="POST" enctype="multipart/form-data">
```

### Стъпка 5: Create Email Account
1. cPanel > Email Accounts
2. Create: `hello@karikaturnica.shop`
3. Setup in Gmail/Outlook

### ✅ ГОТОВО!

---

## 📧 EMAIL MARKETING SETUP

### Mailchimp (Безплатно до 500 subscribers)

1. **Регистрация:**
   - [mailchimp.com](https://mailchimp.com)
   - Create free account

2. **Create Audience:**
   - Audience > Create Audience
   - Name: "Karikaturnica Subscribers"

3. **Get API Key:**
   - Account > Extras > API Keys
   - Create new key
   - Copy key

4. **Configure Backend:**
   - Отворете `backend/newsletter-subscribe.php`
   - Paste API key:
     ```php
     $api_key = 'YOUR_KEY_HERE';
     $list_id = 'YOUR_LIST_ID'; // From Audience settings
     ```

5. **Add Signup Form to Website:**
   - Ще добавя форма във footer-а
   - Клиентите се абонират с 1 клик

6. **Create Welcome Email:**
   - Automations > Create > Welcome new subscribers
   - Customize email template
   - Activate

---

## 📊 ANALYTICS & TRACKING

### Google Analytics 4 (Безплатно)

1. [analytics.google.com](https://analytics.google.com)
2. Create property: "Karikaturnica"
3. Copy Measurement ID (G-XXXXXXXXXX)
4. Добавете в `<head>` на всички HTML файлове:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🎯 СЛЕДВАЩИ СТЪПКИ

### След Deploy:

1. **Тествайте всичко:**
   - Направете тест поръчка
   - Проверете дали получавате email
   - Тествайте на мобилен

2. **SEO Optimization:**
   - Google Search Console
   - Submit sitemap
   - Verify ownership

3. **Social Media:**
   - Facebook Page
   - Instagram Business
   - Add social links to website

4. **Marketing:**
   - Facebook Ads
   - Google Ads
   - Instagram promotion

---

## ❓ ЧЕСТО ЗАДАВАНИ ВЪПРОСИ

**Q: Колко струва всичко?**
A: 
- Netlify вариант: 0 EUR (само домейн ~10 EUR/година)
- Hosting вариант: 3-5 EUR/месец
- Email (Google Workspace): 6 EUR/месец (опционално)

**Q: Мога ли да сменя хостинга после?**
A: Да, лесно. Просто копирайте файловете.

**Q: Как да обновя сайта?**
A: 
- Netlify: Drag & drop нови файлове
- cPanel: Upload през File Manager

**Q: Ще получавам ли снимките от клиентите?**
A: Да, в email attachment или на сървъра в `uploads/` папката.

---

## 🆘 НУЖДА ОТ ПОМОЩ?

Ако имате въпроси или проблеми:
1. Проверете този guide отново
2. Погледнете DEPLOYMENT_GUIDE.md за детайли
3. Пишете ми тук!

---

**Препоръка:** Започнете с Netlify + Formspree. Безплатно е, бързо е, и работи перфектно. После, ако искате повече контрол, можете да мигрирате към PHP hosting.

Кажете ми кой вариант избирате и ще ви помогна стъпка по стъпка! 🚀
