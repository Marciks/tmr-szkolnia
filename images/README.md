# Folder na obrazy

Ten folder jest przeznaczony na wszystkie obrazy używane na stronie.

## Struktura

```
images/
├── logo.png              # Logo TMR Szkolenia
├── logo-white.png        # Logo białe (do użycia na ciemnym tle)
├── favicon.ico           # Favicon
├── hero/
│   └── hero-bg.jpg       # Tło sekcji hero
├── training/
│   ├── bls-training.jpg  # Zdjęcie szkolenia BLS
│   ├── als-training.jpg  # Zdjęcie szkolenia ALS
│   ├── mannequin.jpg     # Zdjęcie fantoma
│   └── team.jpg          # Zdjęcie zespołu/trenera
├── icons/
│   └── (opcjonalne ikony SVG)
└── og/
    └── og-image.jpg      # Obraz dla social media (1200x630px)
```

## Wymagania

### Logo
- **Format:** PNG z przezroczystym tłem
- **Rozmiar:** 200x60px (lub proporcjonalnie)
- **Wersje:** normalna + biała

### Hero Background
- **Format:** JPG lub WebP
- **Rozmiar:** 1920x1080px
- **Optymalizacja:** <300KB
- **Temat:** Szkolenie medyczne, fantom, sprzęt resuscytacyjny

### Zdjęcia Szkoleń
- **Format:** JPG lub WebP
- **Rozmiar:** 1200x800px
- **Optymalizacja:** <200KB każde
- **Zawartość:**
  - Uczestnicy podczas ćwiczeń
  - Trener instruujący
  - Fantomy i sprzęt medyczny
  - Obsługa AED/defibrylatora

### Favicon
- **Format:** ICO lub PNG
- **Rozmiar:** 32x32px, 64x64px
- **Generuj:** [realfavicongenerator.net](https://realfavicongenerator.net/)

### Open Graph Image
- **Format:** JPG
- **Rozmiar:** 1200x630px (wymagane przez Facebook/LinkedIn)
- **Optymalizacja:** <500KB
- **Zawartość:** Logo + kluczowy przekaz + kontakt

## Optymalizacja Obrazów

### Narzędzia Online:
- [TinyPNG](https://tinypng.com/) - kompresja PNG/JPG
- [Squoosh](https://squoosh.app/) - kompresja + konwersja do WebP
- [Compress JPEG](https://compressjpeg.com/)

### Narzędzia Offline:
```bash
# ImageMagick (resize + compress)
convert input.jpg -resize 1200x800 -quality 85 output.jpg

# WebP conversion
cwebp -q 80 input.jpg -o output.webp
```

## Przykład użycia w HTML

```html
<!-- Hero background -->
<div class="hero" style="background-image: url('images/hero/hero-bg.jpg')">

<!-- Logo -->
<img src="images/logo.png" alt="TMR Szkolenia Logo" width="200" height="60">

<!-- Training photos -->
<img src="images/training/bls-training.jpg" 
     alt="Szkolenie BLS z fantomem" 
     loading="lazy">

<!-- WebP with fallback -->
<picture>
  <source srcset="images/training/bls-training.webp" type="image/webp">
  <img src="images/training/bls-training.jpg" alt="Szkolenie BLS">
</picture>
```

## Uwagi

⚠️ **Nie commituj** dużych plików graficznych do Git (>1MB)  
✅ **Używaj** Git LFS dla dużych plików  
✅ **Zawsze optymalizuj** przed uplodem  
✅ **Dodaj alt text** dla każdego obrazu (SEO + accessibility)

---

**Status:** 📁 Folder gotowy - oczekuje na pliki graficzne