# Tech Engineering Mastery — Interactive Bilingual Learning Path

Static, zero-dependency web application transforming `ebook_data.json` into an interactive learning platform with:

- **8 Domains · 35 Chapters · 106 Structured Lessons**
- **Sequential 80% Mastery Unlocking** (175 bilingual quiz questions + 106 inline quick checks)
- **English ↔ Roman Urdu** instant toggle (preserves progress)
- **3 Themes**: Light, Balanced, Dark
- **Animated SVG Diagrams** tailored to each engineering domain
- **Client-side Persistence** via `localStorage`

## Run Locally or on Your Server

### Quick Python Server
```bash
cd app
python3 -m http.server 8080 --bind 0.0.0.0
```
Open `http://<YOUR_SERVER_IP>:8080` in your browser.

### With `npx serve`
```bash
npx serve app -l 8080
```

### Nginx (Recommended for Permanent Production Hosting)
Point your server block `root` to the `app/` directory:
```nginx
server {
    listen 80;
    server_name your-domain-or-ip;
    root /path/to/ebook-raw-data/app;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Regenerating Data (if `ebook_data.json` changes)
```bash
python3 app/build_data.py
```
