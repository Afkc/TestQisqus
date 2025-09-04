# TestQisqus
Rencana pengerjaan (step-by-step dan cara mulai)

Desain & ERD

Gambar alur & komponen: Client (Web/Mobile) → API Gateway → Chat Service → Database + Media Storage (S3/Cloud Storage) + Push Notifications (opsional).

ERD: tabel utama users, chats, chat_members, messages, attachments.

Buat ERD di draw.io / diagrams.net / dbdiagram.io lalu export PNG/SVG.

Backend (opsional untuk tugas ini)

Tidak wajib bila tutor hanya mengevaluasi UI; tapi sebaiknya sediakan endpoint statis (file JSON) yang merepresentasikan responses.

Frontend

Pilihan cepat: React (create-react-app / Vite) atau vanilla HTML+JS.

Baca JSON (fetch), render list percakapan, support tipe text, image, video, pdf.

Responsif: gunakan CSS Flexbox + media queries (breakpoint ~768px).

File & Deploy

Simpan berkas: index.html, styles.css, app.js, conversation.json.

Jalankan lokal: python -m http.server 8000 (di folder file) atau npx serve ..

Deploy: GitHub Pages / Netlify / Vercel (drag & drop atau push repo).

Cara mulai (cara start gmn) — langsung:

Buat folder proyek.

Simpan conversation.json (content di bawah).

Simpan index.html, styles.css, app.js (kode contoh di bawah).

Jalankan python -m http.server 8000 lalu buka http://localhost:8000.
Copy folder chat-demo ke C:\xampp\htdocs\chat-demo.

Pastikan file: index.html, conversation.json, styles.css (atau single index.html bila sudah digabung).

Jalankan Apache via XAMPP Control Panel.

Buka browser ke: http://localhost/chat-demo
Jika menggunakan Python (opsional):

cd path\to\chat-demo
py -m http.server 8000
# buka http://localhost:8000


Jika ada backend Node (opsional):

npm install
npm start
# buka http://localhost:3000


4. Daftar File (lampiran)

index.html — UI chat (HTML + CSS + JS) — main file.

conversation.json — dummy JSON (extended to include image/video/pdf).

styles.css — styling (jika tidak inlined).

server.js — (opsional) Node.js server untuk upload + socket (jika disertakan).

README.md — instruksi singkat & cara deploy.

screenshot-desktop.png, screenshot-mobile.png — tampilan UI untuk evaluasi.
