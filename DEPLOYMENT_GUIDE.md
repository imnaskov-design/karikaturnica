# 🚀 Ръководство за Публикуване на Karikaturnica.shop

## 📋 Съдържание
1. Хостинг и Домейн
2. Обработка на Поръчки (Backend)
3. Email Notifications
4. Email Marketing
5. Стъпка по Стъпка Deployment

---

## 1️⃣ ХОСТИНГ И ДОМЕЙН

### Препоръчани Хостинг Опции:

#### **Опция А: Netlify (Най-лесно за начинаещи) - БЕЗПЛАТНО**
- ✅ Безплатен SSL сертификат
- ✅ Автоматичен deploy от GitHub
- ✅ CDN за бързина
- ✅ Лесна настройка на custom domain
- ❌ Няма backend (трябва external service за форми)

**Стъпки:**
1. Отидете на netlify.com
2. Регистрирайте се безплатно
3. Drag & drop цялата папка `karikaturnica-redesign`
4. В Settings > Domain Management > Add custom domain > karikaturnica.shop
5. Следвайте инструкциите за DNS настройки

#### **Опция Б: Hostinger / SiteGround (Пълен контрол)**
- ✅ PHP/MySQL support за backend
- ✅ Email hosting включен
- ✅ cPanel за лесно управление
- 💰 ~3-5 EUR/месец

**Стъпки:**
1. Закупете хостинг план
2. Свържете домейна karikaturnica.shop
3. Качете файловете чрез FTP (FileZilla) или cPanel File Manager
4. Настройте email акаунти (hello@karikaturnica.shop)

---

## 2️⃣ ОБРАБОТКА НА ПОРЪЧКИ

### Решение 1: Formspree (Най-бързо) - БЕЗПЛАТНО до 50 поръчки/месец

**Какво прави:**
- Изпраща поръчките директно на вашия email
- Поддържа file uploads (снимки)
- Без нужда от backend код

**Интеграция:**
1. Отидете на formspree.io
2. Регистрирайте се
3. Създайте нова форма
4. Копирайте endpoint URL (напр: https://formspree.io/f/xyzabc123)
5. Обновете `order.html` и `templates.html` с този URL

**Пример промяна в order.html:**
```html
<form id="orderForm" action="https://formspree.io/f/ВАШИЯТ_КОД" method="POST" enctype="multipart/form-data">
```

### Решение 2: EmailJS (По-гъвкаво) - БЕЗПЛАТНО до 200 emails/месец

**Предимства:**
- Изпраща emails от JavaScript (без backend)
- Можете да персонализирате email templates
- Поддържа attachments

**Интеграция:** (Ще създам готов код по-долу)

### Решение 3: Custom PHP Backend (Пълен контрол)

**Ако имате PHP хостинг, ще създам:**
- `submit-order.php` - обработва поръчки
- `submit-template-order.php` - за готови фонове
- Email notifications с HTML templates
- Запазване на данни в MySQL база (опционално)

---

## 3️⃣ EMAIL NOTIFICATIONS

### Автоматични Emails при Поръчка:

**Какво ще получавате:**
- Email на вас с всички детайли
- Прикачени снимки
- Име, телефон, адрес на клиента
- Избрани опции

**Какво ще получава клиентът:**
- Потвърждение за поръчката
- Очаквано време за изработка
- Следващи стъпки

---

## 4️⃣ EMAIL MARKETING

### Препоръчани Платформи:

#### **Mailchimp (Най-популярен)**
- ✅ Безплатно до 500 subscribers
- ✅ Готови templates
- ✅ Automation (welcome emails, abandoned cart)
- ✅ Analytics

**Как да интегрирате:**
1. Създайте Mailchimp акаунт
2. Създайте Audience (email list)
3. Добавете signup форма на сайта
4. Настройте automation за нови клиенти

#### **Brevo (бивш Sendinblue) - По-евтин**
- ✅ Безплатно до 300 emails/ден
- ✅ SMS marketing
- ✅ CRM включен

### Newsletter Signup Форма
Ще добавя красива форма в footer-а на сайта.

---

## 5️⃣ СТЪПКА ПО СТЪПКА DEPLOYMENT

### План А: Netlify + Formspree (Препоръчвам за начало)

**Ден 1:**
1. ✅ Регистрация в Netlify
2. ✅ Deploy на сайта
3. ✅ Свързване на karikaturnica.shop домейн
4. ✅ SSL автоматично активиран

**Ден 2:**
1. ✅ Регистрация в Formspree
2. ✅ Интеграция на формите
3. ✅ Тестване на поръчки

**Ден 3:**
1. ✅ Настройка на email (hello@karikaturnica.shop)
2. ✅ Mailchimp setup за newsletter
3. ✅ Google Analytics (опционално)

### План Б: Traditional Hosting (Hostinger/SiteGround)

**Ден 1:**
1. Закупете хостинг
2. Качете файловете чрез FTP
3. Настройте DNS

**Ден 2:**
1. Създайте PHP backend файлове (ще ви ги дам)
2. Настройте email акаунти
3. Тестване

---

## 📧 НАСТРОЙКА НА ПРОФЕСИОНАЛЕН EMAIL

### Опция 1: Включен в хостинга
Ако ползвате Hostinger/SiteGround:
- Отидете в cPanel > Email Accounts
- Създайте: hello@karikaturnica.shop
- Настройте в Gmail/Outlook като external account

### Опция 2: Google Workspace (Професионално)
- 6 EUR/месец
- Gmail интерфейс с вашия домейн
- 30GB storage
- Професионален вид

---

## 🎯 СЛЕДВАЩИ СТЪПКИ

Кажете ми кой план предпочитате:

**А) Бърз старт (Netlify + Formspree)**
- Ще обновя формите с Formspree integration
- Ще добавя newsletter signup
- Готово за deploy за 30 минути

**Б) Пълен контрол (PHP Hosting)**
- Ще създам PHP backend
- MySQL база данни за поръчки
- Admin panel за управление
- Отнема 2-3 часа setup

**В) Hybrid (Netlify + External Backend)**
- Netlify за сайта
- Отделен backend service (Railway/Render)
- Най-модерен подход
- Средна сложност

---

## 📊 ДОПЪЛНИТЕЛНИ ИНСТРУМЕНТИ

### Analytics:
- Google Analytics 4 (безплатно)
- Facebook Pixel за реклами
- Hotjar за heatmaps

### Payment Processing (ако искате онлайн плащания):
- Stripe (международни карти)
- PayPal
- ePay.bg (български)

### Customer Support:
- Tawk.to (безплатен live chat)
- Crisp (по-модерен)
- Вашият AI chatbot (вече готов!)

---

## 💡 МОЯТА ПРЕПОРЪКА

За **karikaturnica.shop** препоръчвам:

1. **Хостинг:** Netlify (безплатно, бързо)
2. **Форми:** Formspree (лесно, работи веднага)
3. **Email:** Google Workspace (професионално)
4. **Marketing:** Mailchimp (безплатно за начало)

**Общи разходи:** ~6 EUR/месец (само за email)
**Време за setup:** 1-2 часа

Кажете ми кое решение предпочитате и ще го имплементирам веднага! 🚀
