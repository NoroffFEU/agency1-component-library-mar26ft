const overlay = document.getElementById("modalOverlay");
const openBtn = document.getElementById("openModal");
const cancelBtn = document.getElementById("cancelBtn");
const confirmBtn = document.getElementById("confirmBtn");

function openModal() {
  overlay.classList.add("active");
}

function closeModal() {
  overlay.classList.remove("active");
}

openBtn.addEventListener("click", openModal);
cancelBtn.addEventListener("click", closeModal);
confirmBtn.addEventListener("click", function () {
  alert("Account deleted (just a demo!)");
  closeModal();
});

// Close on overlay click (but not if clicking inside the modal)
overlay.addEventListener("click", function (event) {
  if (event.target === overlay) {
    closeModal();
  }
});

// Close on Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
  }
});