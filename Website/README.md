# Website FoodDrone

Website statis (HTML + CSS + JS), tanpa build, tanpa install.

## Isi folder
- `index.html`   halaman utama
- `style.css`    tampilan
- `script.js`    menu mobile, animasi, demo tracker
- `assets/logo-mark.svg`  logo drone (dibuat ulang dari logo FoodDrone)
- `assets/favicon.svg`    ikon tab browser

## Deploy ke Netlify (paling gampang)
1. Buka https://app.netlify.com/drop
2. Drag & drop seluruh folder `fooddrone-site` ke halaman itu
3. Selesai, dapat link `xxx.netlify.app`. Nama bisa diganti di Site settings.

## Deploy ke Vercel
1. Upload folder ke GitHub, atau pakai Vercel CLI: `npm i -g vercel` lalu `vercel` di dalam folder
2. Framework Preset: **Other**, Build Command dikosongkan, Output Directory: `.`

## Yang perlu kamu ganti
- Email di bagian Kontak (`index.html`, cari `GANTI-EMAIL-KAMU@example.com`)
- Kalau punya file logo asli (PNG/SVG wordmark), taruh di `assets/` lalu ganti `logo-mark.svg`
