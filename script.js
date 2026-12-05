const toggleBtn = document.getElementById("theme-toggle");
const form = document.getElementById("Form_Kontak");
const Kalimat = document.getElementById("Kalimat");

// 1. Dark mode
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  toggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// 2. Form
form.addEventListener('submit', (event) => {
  event.preventDefault ();

  if(form && Kalimat){
    const inputNama= document.querySelector("#nama")
    const inputEmail= document.querySelector("#email")
    const inputPesan= document.querySelector("#pesan")

    const nama=inputNama.value.trim()
    const email=inputEmail.value.trim()
    const pesan=inputPesan.value.trim()
   
    if (!nama||!email||!pesan) {
      Kalimat.textContent="Mohon periksa kembali"
      return 
      
    }
    alert(`Halo ${nama} pesan telah berhasil dikirim`)
    Kalimat.textContent=`Halo ${nama} pesan telah berhasil dikirim`
    form.reset()
  }
}) 

// 3. Smooth scroll (JS) - opsional kalau CSS scroll-behavior sudah dipakai
document.querySelectorAll('nav a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});