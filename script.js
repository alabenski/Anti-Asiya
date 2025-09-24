// Parallax effect for hero overlay
window.addEventListener("scroll", () => {
  const offset = window.scrollY * 0.4;
  document.querySelector(".hero-overlay").style.transform = `translateY(${offset}px)`;
});
