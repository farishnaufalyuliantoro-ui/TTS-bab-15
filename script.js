// Menambahkan interaksi sederhana pada kartu kegiatan
document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".activity-card");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const text = card.querySelector("p")?.textContent || "Kegiatan";
      alert("Kamu mengklik: " + text);
    });
  });
});
