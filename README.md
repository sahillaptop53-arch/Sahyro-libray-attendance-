# Sahyro Library Attendance 📚

Copy (register) wali attendance khatam — QR code se online attendance system, bilkul free.
A free, open-source QR attendance system for libraries and coaching centres.
Student QR scan karta hai, naam + batch + seat daalta hai, aur IN/OUT time
seedha Google Sheet me chala jata hai. Koi server nahi, koi monthly kharcha nahi.

## Features

- 📷 **QR scan se attendance** — student apne phone se scan kare, koi app install nahi
- 🟢🔴 **IN / OUT dono time** — aate waqt AAYA (IN), jaate waqt GAYA (OUT)
- 📅 **Har din ki alag tab** — Google Sheet me date ke naam ki tab khud banti hai
- 🗂️ **Har mahine ki alag sheet** — "Library Attendance — Month Year" naam ki nayi
  spreadsheet har mahine khud ban jati hai
- 🚫 **Duplicate IN rukta hai** — ek student din me do baar IN nahi kar sakta,
  aur bina IN ke OUT bhi nahi hota
- 🌙 **Dark / Light mode** — phone ke theme se khud khulta hai, toggle bhi hai
- ✨ **Frosted-glass clean minimal design** — mobile-first, Apple jaisa saaf look
- 💾 **Naam/batch/seat yaad rehta hai** — student ko har baar type nahi karna padta

## Kaise kaam karta hai

```
Student phone ──QR scan──▶ index.html (static website, Vercel/Netlify free)
                              │  naam + batch + seat + IN/OUT
                              ▼
                     Google Apps Script Web App (apps-script.gs)
                              │
                              ▼
                     Google Sheet (har din alag tab, har mahina alag sheet)
```

## Setup (10 minute)

### 1. Google Sheet + Apps Script

1. [sheets.google.com](https://sheets.google.com) par ek nayi Google Sheet banao
   (naam kuch bhi rakho, jaise "Library Attendance").
2. Sheet me **Extensions → Apps Script** kholo.
3. Wahan ka purana code hata kar is repo ki **`apps-script.gs`** file ka poora
   code paste karo aur save karo.
4. **Deploy → New deployment → Web app** chuno:
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Deploy karo, Google jo permission mange wo allow karo, aur jo
   **Web App URL** mile (`.../exec` wala) use copy kar lo.

> ⚠️ Ye URL tumhara apna hai — ise public jagah share mat karo, warna koi bhi
> tumhari sheet me attendance daal sakta hai.

### 2. Website

1. `index.html` kholo aur upar `SCRIPT_URL` ki jagah apna Web App URL daal do:
   ```js
   var SCRIPT_URL = 'YOUR_APPS_SCRIPT_WEB_APP_URL'; // ← yahan apna /exec URL
   ```
2. Batch ke naam badalne hon to `index.html` me batch wali list edit kar lo.
3. Poora folder [Vercel](https://vercel.com) ya [Netlify](https://netlify.com)
   par free deploy kar do (drag-and-drop se bhi ho jata hai).

### 3. QR Poster

1. Apni deployed website ke URL ka QR code banao (koi bhi free QR generator).
2. QR image ko **`qr.png`** naam se is folder me rakho.
3. `poster.html` kholo aur print karke library ke gate par laga do. ✅

## Files

| File | Kaam |
|---|---|
| `index.html` | Student wali attendance website (single file, koi build nahi) |
| `apps-script.gs` | Google Apps Script backend — Sheet me tab/sheet banata hai, IN/OUT likhta hai |
| `poster.html` | Print karne wala QR poster page |
| `logo.svg` | SahyroTech logo (apna logo lagana ho to ye file badal do) |

## Dhyaan do

- Timezone default **Asia/Kolkata** hai; dusri jagah ke liye `apps-script.gs`
  me badal lo.
- Abhi login nahi hai — student apna naam khud daalta hai. Bade setup ke liye
  student ID/PIN wala system aage joda ja sakta hai.
- Student ke phone me internet chahiye hoga.

## License

[MIT](LICENSE) — free use karo, badlo, apni library/coaching me lagao.
Bas copyright notice rehne do.

---

Made with ❤️ by **SahyroTech** — technology ko aasan banana hi mission hai.
