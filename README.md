# Certificate Generator

Config-driven ekta A4 training certificate. Shob text, color, font size ar position ek file (`js/config.js`) theke change kora jay. Kono build tool ba install lage na, sudhu browser.

## Project structure

```
certificate-generator/
├── index.html          # main page (eta khulte hoy)
├── supabase-config.js  # Supabase URL ar key ekhane boshan (root e thakbe)
├── css/style.css       # layout ar print style
├── js/
│   ├── config.js          # shob data ekhane edit korun
│   ├── render.js          # certificate banay
 Supabase URL ar key ekhane boshan
# Supabase URL ar key ekhane boshan
│   ├── supabase-client.js # Supabase connection
├── supabase/schema.sql    # database table er SQL
├── assets/logos/       # logo image ekhane rakhun
├── LICENSE
└── README.md
```

## Run korar niyom

1. Project download ba clone korun.
2. `index.html` browser e double-click kore khulun.
3. "Print / Save as PDF" button chapun (A4, margin none).

## Kivabe data edit korben

`js/config.js` khulun. Prottek text e ei property ache:

| Property | Mane |
|---|---|
| `text` | lekha |
| `color` | rong (hex, jemon `#22a73a`) |
| `size` | font size (px) |
| `weight` | `400` normal, `700` bold |
| `style` | `normal` ba `italic` |
| `align` | `left`, `center`, `right` |
| `top` | upor theke doori (px) |

### Student name change
`student` section e `"DEMO STUDENT"` replace korun.

### Competency add / remove
`competencies.items` array te line add ba delete korun.

### Logo boshano
1. Image `assets/logos/` e rakhun.
2. `logos` section e `src: "assets/logos/logo1.png"` din.

## GitHub e upload

```bash
cd certificate-generator
git init
git add .
git commit -m "Initial commit: certificate generator"
git branch -M main
git remote add origin https://github.com/<your-username>/certificate-generator.git
git push -u origin main
```

## GitHub Pages diye online kora

1. Repo te **Settings → Pages** e jan.
2. **Source:** `Deploy from a branch`, branch `main`, folder `/ (root)` select korun.
3. Save korun. Kichukkhon pore link pabeen: `https://<your-username>.github.io/certificate-generator/`

## Supabase connect

1. Supabase Dashboard → **SQL Editor** e `supabase/schema.sql` paste kore Run korun.
2. **Project Settings → API** theke Project URL ar Publishable key copy korun.
3. root er `supabase-config.js` e duto boshan.
4. Certificate dekhte: `index.html?serial=DEMO-001`

Shudhu Publishable (anon) key boshaben. `service_role` / secret key kokhono na.

## License
MIT
