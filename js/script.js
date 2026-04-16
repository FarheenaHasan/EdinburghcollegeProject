// script.js ============
// SIMPLE UI EFFECTS
// ======================

// Smooth scroll for links
document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function () {
    console.log("Navigating to:", this.href);
  });
});

// Add to cart demo
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    alert("Added to cart🛒");
  });
});  // =========================
