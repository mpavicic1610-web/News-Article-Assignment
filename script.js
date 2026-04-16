const page = document.body.dataset.page;

document.querySelectorAll("[data-nav]").forEach((link) => {
  if (link.dataset.nav === page) {
    link.classList.add("active");
  }
});

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}
