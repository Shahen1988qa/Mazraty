document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".card");

  cards.forEach(function (card) {
    card.style.cursor = "pointer";

    card.addEventListener("click", function () {
      alert("قريباً سيتم تشغيل هذا القسم في تطبيق مزرعتي 🌱");
    });
  });

  console.log("Mazraty App Started Successfully");
});
