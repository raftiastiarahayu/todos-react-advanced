# 📝 Dashboard Todo App

Halo! 👋  
Ini adalah project Dashboard Todo yang saya buat menggunakan React dan Redux sebagai bagian dari latihan state management dan asynchronous data handling.

Aplikasi ini mengambil data dari API eksternal, lalu memungkinkan user untuk menambahkan, menghapus, dan mengubah status todo.

Project ini juga sudah menggunakan redux-thunk untuk menangani proses async dan sudah dideploy ke Vercel.

---

## 🚀 Live Demo

🔗 https://todos-react-advanced.vercel.app

---

## 🎯 Fitur Utama

- Mengambil dan menampilkan data todo dari API eksternal
- Menambahkan todo baru
- Menghapus todo
- Mengubah status todo (complete / incomplete)
- Menampilkan loading state dan error handling
- Menggunakan Redux untuk pengelolaan state global
- Menggunakan redux-thunk untuk operasi asynchronous
- Menggunakan Semantic HTML
- Tampilan responsif dan mengikuti prinsip UX sederhana
- Deployment menggunakan Vercel

---

## 🛠 Teknologi yang Digunakan

- React
- Redux
- Redux-Thunk
- Tailwind CSS
- JSONPlaceholder API
- Vercel

---

## 🌐 API yang Digunakan

Data todo diambil dari:

https://jsonplaceholder.typicode.com/todos

---

# 🧠 Penjelasan Arsitektur

Project ini menggunakan pola arsitektur berbasis Redux dengan pemisahan yang jelas antara:

- Component (UI)
- Action
- Reducer
- Store

Struktur folder dibuat modular agar mudah dikembangkan dan dipahami.

```
src/
 ├── components/
 │    ├── TodoList.jsx
 │    ├── TodoItem.jsx
 ├── redux/
 │    ├── actions/
 │    │    └── todoAction.js
 │    ├── reducers/
 │    │    ├── todoReducer.js
 │    │    └── rootReducer.js
 │    └── store.js
 ├── assets/
 └── App.js
```

Dengan struktur ini, logic dan tampilan dipisahkan agar lebih scalable dan maintainable.

---

# 🔄 Penjelasan Alur Redux (Redux Flow)

Alur kerja Redux di project ini:

1. Component melakukan dispatch action  
2. Action dikirim ke reducer  
3. Reducer memproses perubahan state  
4. Store menyimpan state terbaru  
5. Component otomatis re-render sesuai state baru  

Contoh alur saat fetch data:

ComponentDidMount → dispatch(fetchTodos) →  
redux-thunk menjalankan async fetch →  
dispatch(FETCH_TODOS_SUCCESS) →  
reducer update state →  
UI menampilkan data

---

# ❓ Kenapa Menggunakan Redux-Thunk?

Saya menggunakan redux-thunk karena:

- Fetch data dari API bersifat asynchronous
- Redux secara default hanya menerima action object biasa
- Thunk memungkinkan action berupa function
- Memudahkan pengelolaan loading dan error state

Dengan thunk, saya bisa melakukan:

```
dispatch(FETCH_TODOS_REQUEST)
fetch API
dispatch(FETCH_TODOS_SUCCESS)
```

Semua tetap dalam satu alur Redux yang terkontrol.

---

# ⚙️ Cara Menjalankan Project

1. Clone repository

```
git clone https://github.com/username/nama-repository.git
```

2. Install dependency

```
npm install
```

3. Jalankan project

```
npm run dev
```

---

# 📦 Deployment

Project ini sudah berhasil dideploy menggunakan Vercel.

---

# 📌 Insight Pribadi

Melalui project ini saya jadi lebih memahami:

- Konsep global state management
- Perbedaan local state dan global state
- Cara menangani asynchronous flow di Redux
- Pentingnya struktur folder yang rapi
- Pentingnya semantic HTML dan UX sederhana

Project ini menjadi salah satu milestone saya dalam belajar React dan Redux.

---
