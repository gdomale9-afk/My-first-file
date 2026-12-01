document.addEventListener("DOMContentLoaded", function () {
  if (localStorage.getItem("dark") === "yes") {
    document.body.classList.add("dark");
  }
});

function toggleDark() {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("dark", "yes");
  } else {
    localStorage.setItem("dark", "no");
  }
}