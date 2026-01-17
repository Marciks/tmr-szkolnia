# 🚀 Przewodnik Szybkiego Startu - TMR Szkolenia

Ten dokument pomoże Ci szybko uruchomić stronę TMR Szkolenia.

---

## ✅ Checklist Przed Wdrożeniem

### 1. **Przygotowanie Treści**

- [ ] Dodaj prawdziwe logo firmy (`images/logo.png`)
- [ ] Dodaj zdjęcia szkoleń (`images/training/`)
- [ ] Przygotuj tło hero (`images/hero/hero-bg.jpg`)
- [ ] Stwórz favicon (`images/favicon.ico`)
- [ ] Przygotuj PDF z programem szkolenia

### 2. **Konfiguracja Kontaktu**

- [ ] Zweryfikuj email: `szkoleniatmr@gmail.com` (index.html, linijka 767)
- [ ] Dodaj numer telefonu (opcjonalnie)
- [ ] Skonfiguruj FormSpree lub inny backend dla formularza (js/script.js)

### 3. **Personalizacja**

- [ ] Sprawdź wszystkie ceny w sekcji Oferta
- [ ] Zaktualizuj statystyki (jeśli się zmieniły)
- [ ] Dodaj prawdziwe testimoniale (opcjonalnie)
- [ ] Dostosuj kolory marki (css/style.css, linia 10-30)

### 4. **SEO i Marketing**

- [ ] Zarejestruj domenę (np. szkoleniatmr.pl)
- [ ] Skonfiguruj Google Analytics
- [ ] Dodaj Facebook Pixel (opcjonalnie)
- [ ] Stwórz obraz Open Graph (1200x630px)
- [ ] Zweryfikuj meta tagi

### 5. **Testowanie**

- [ ] Przetestuj na desktop (Chrome, Firefox, Safari)
- [ ] Przetestuj na mobile (iOS, Android)
- [ ] Przetestuj formularz kontaktowy
- [ ] Sprawdź wszystkie linki
- [ ] Test PageSpeed Insights (cel: >90)

---

## 🎯 Szybki Start (5 minut)

### Krok 1: Pobierz Pliki
```bash
# Sklonuj repozytorium LUB pobierz ZIP
git clone https://github.com/username/tmr-szkolenia.git
cd tmr-szkolenia
```

### Krok 2: Otwórz Lokalnie
```bash
# Użyj prostego serwera HTTP
python -m http.server 8000
# LUB
php -S localhost:8000
# LUB po prostu otwórz index.html w przeglądarce
```

### Krok 3: Zobacz w Przeglądarce
```
http://localhost:8000
```

### Krok 4: Edytuj Dane
1. Otwórz `index.html` w edytorze kodu
2. Znajdź i zamień `szkoleniatmr@gmail.com` na swój email
3. Zapisz i odśwież przeglądarkę

---

## 📝 Najczęstsze Edycje

### 1. Zmiana Emaila Kontaktowego

**Plik:** `index.html`  
**Linie:** 767, 1008, 1098, 1256, 1286

**Znajdź:**
```html
<a href="mailto:szkoleniatmr@gmail.com">szkoleniatmr@gmail.com</a>
```

**Zamień na:**
```html
<a href="mailto:twoj@email.pl">twoj@email.pl</a>
```

### 2. Dodanie Numeru Telefonu

**Plik:** `index.html`  
**Linia:** ~1262 (sekcja Contact)

**Dodaj:**
```html
<div class="contact-item">
    <div class="contact-icon">
        <i class="fas fa-phone"></i>
    </div>
    <div class="contact-text">
        <h4>Telefon</h4>
        <a href="tel:+48123456789">+48 123 456 789</a>
    </div>
</div>
```

### 3. Zmiana Cen w Ofercie

**Plik:** `index.html`  
**Linie:** 644 (Basic), 688 (Standard), 745 (Premium)

**Znajdź:**
```html
<span class="price-amount">299 zł</span>
```

**Zamień na swoją cenę**

### 4. Aktualizacja Statystyk

**Plik:** `index.html`  
**Linie:** 806-870 (sekcja Stats)

**Edytuj atrybuty `data-target`:**
```html
<div class="stat-number" data-target="14">0</div>  <!-- lata doświadczenia -->
<div class="stat-number" data-target="2500">0</div> <!-- przeszkoleni medycy -->
```

### 5. Zmiana Kolorów Marki

**Plik:** `css/style.css`  
**Linie:** 10-30

```css
:root {
    --primary-color: #0066CC;      /* Twój kolor główny */
    --secondary-color: #E53935;    /* Twój kolor akcent */
    --success-color: #28A745;      /* Zielony (pozostaw) */
}
```

---

## 🌐 Wdrożenie na Hosting

### Opcja A: Nazwa.pl / Home.pl

1. **Zaloguj się** do panelu hosting
2. **Przejdź** do Menedżera Plików
3. **Otwórz** katalog `public_html/` lub `www/`
4. **Upload** wszystkie pliki:
   - index.html
   - thank-you.html
   - css/ (folder)
   - js/ (folder)
   - images/ (folder z grafikami)
5. **Ustaw uprawnienia** (jeśli potrzeba): 755 dla folderów, 644 dla plików
6. **Otwórz** swoją domenę w przeglądarce

### Opcja B: Netlify (zalecane, darmowe)

1. Idź na [netlify.com](https://netlify.com)
2. Zarejestruj się (darmowe)
3. **Drag & Drop** całego folderu projektu na stronę
4. Gotowe! Otrzymasz URL: `nazwa-projektu.netlify.app`
5. **Dodaj własną domenę** w Settings → Domain Management

### Opcja C: GitHub Pages (darmowe)

```bash
# W folderze projektu
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/twojnick/tmr-szkolenia.git
git push -u origin main
```

Następnie:
1. Idź do Settings → Pages
2. Wybierz branch: `main`
3. Zapisz
4. Strona dostępna: `https://twojnick.github.io/tmr-szkolenia/`

---

## 🔧 Konfiguracja Formularza

### Opcja 1: Mailto (domyślna - już działa)

✅ Działa od razu  
❌ Wymaga klienta email u użytkownika  
❌ Nie ma potwierdzenia wysłania

### Opcja 2: FormSpree (zalecane)

1. **Zarejestruj się:** [formspree.io](https://formspree.io)
2. **Utwórz formularz** (kliknij "New Form")
3. **Skopiuj Endpoint URL:** `https://formspree.io/f/xyzabc123`
4. **Edytuj `js/script.js`** (linia ~125):

```javascript
// ZASTĄP sekcję "Create mailto link" tym kodem:

const response = await fetch('https://formspree.io/f/xyzabc123', {
    method: 'POST',
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
});

if (response.ok) {
    showSuccessMessage();
    contactForm.reset();
} else {
    alert('Wystąpił błąd podczas wysyłania. Spróbuj ponownie.');
}
```

### Opcja 3: Własny Backend (PHP)

Utwórz plik `send-email.php`:

```php
<?php
header('Content-Type: application/json');

$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

$to = 'szkoleniatmr@gmail.com';
$subject = 'Nowe zapytanie ze strony';
$body = "Imię: $name\nEmail: $email\n\nWiadomość:\n$message";

if (mail($to, $subject, $body)) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false]);
}
?>
```

---

## 📊 Dodanie Google Analytics

1. **Zarejestruj się** na [analytics.google.com](https://analytics.google.com)
2. **Utwórz właściwość** (Property)
3. **Skopiuj Measurement ID** (np. `G-XXXXXXXXXX`)
4. **Dodaj do `index.html`** przed `</head>`:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🎨 Dodanie Logo

1. **Przygotuj logo:**
   - Format: PNG z przezroczystym tłem
   - Rozmiar: ~200x60px
   - Zapisz jako: `images/logo.png`

2. **Dodaj favicon:**
   - Rozmiar: 32x32px
   - Zapisz jako: `images/favicon.ico`

3. **Edytuj HTML:**

**W `<head>`:**
```html
<link rel="icon" type="image/x-icon" href="images/favicon.ico">
```

**W nawigacji (linia ~32):**
```html
<div class="logo">
    <img src="images/logo.png" alt="TMR Szkolenia Logo" height="40">
</div>
```

---

## 🐛 Najczęstsze Problemy

### Problem: Formularz nie wysyła maili
**Rozwiązanie:** 
- Sprawdź czy masz skonfigurowanego klienta email
- LUB użyj FormSpree (zobacz sekcję Konfiguracja Formularza)

### Problem: Strona ładuje się wolno
**Rozwiązanie:**
- Skompresuj obrazy (TinyPNG)
- Użyj formatu WebP zamiast JPG
- Włącz cache na hostingu

### Problem: Menu mobilne nie działa
**Rozwiązanie:**
- Sprawdź czy `js/script.js` jest poprawnie podłączony
- Otwórz Konsole (F12) i sprawdź błędy JavaScript

### Problem: Animacje nie działają
**Rozwiązanie:**
- Sprawdź czy CSS jest poprawnie podłączony
- Wyczyść cache przeglądarki (Ctrl+F5)

---

## 📞 Wsparcie

**Pytania? Problemy?**

📧 **Email:** szkoleniatmr@gmail.com  
💬 **GitHub Issues:** (link do repo)

---

## ✨ Gotowe!

Twoja strona jest teraz gotowa! 🎉

**Następne kroki:**
1. Przetestuj wszystkie funkcje
2. Dodaj prawdziwe zdjęcia
3. Skonfiguruj domenę
4. Włącz Analytics
5. Promuj w social media!

---

**Powodzenia!** 🚀

© 2025 TMR Szkolenia