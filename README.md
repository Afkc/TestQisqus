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
