const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
const cartCount = document.getElementById("cartCount");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

let cart = 0;
document.querySelectorAll(".add-btn").forEach((button) => {
  button.addEventListener("click", () => {
    cart += 1;
    cartCount.textContent = cart;
    button.textContent = "Added ✓";
    setTimeout(() => {
      button.textContent = "Add to cart";
    }, 1200);
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    products.forEach((product) => {
      const match = filter === "all" || product.dataset.category === filter;
      product.classList.toggle("hide", !match);
    });
  });
});

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("active");
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((element) => observer.observe(element));
