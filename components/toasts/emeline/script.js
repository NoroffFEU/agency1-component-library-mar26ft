const toastContainer = document.getElementById("toastContainer");
const showToastBtn = document.getElementById("showToast");

function showToast(message, type = "default") {
  const toast = document.createElement("div");
  toast.classList.add("toast");
  toast.textContent = message;

  if (type === "success") {
    toast.classList.add("success");
  } else if (type === "error") {
    toast.classList.add("error");
  } else if (type === "warning") {
    toast.classList.add("warning");
  }
  const closeBtn = document.createElement("button");
  closeBtn.textContent = "X";
  closeBtn.classList.add("close-btn");
  closeBtn.setAttribute("aria-label", "Close notification");
  closeBtn.addEventListener("click", () => {
    removeToast(toast);
  });
  toast.appendChild(closeBtn);

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 10);

  setTimeout(() => {
    removeToast(toast);
  }, 4000);
}

function removeToast(toast) {
  toast.classList.remove("show");
  setTimeout(()=> {
    toast.remove();
  }, 500);
}

const demoToasts = [
    { type: "default", message: "This is a default message" },
    { type: "success", message: "This is a success message" },
    { type: "error", message: "This is an error message" },
    { type: "warning", message: "This is a warning message" },
];

let demoIndex = 0;

showToastBtn.addEventListener("click", () => {
  const current = demoToasts[demoIndex];
  showToast(current.message, current.type);
  demoIndex = (demoIndex + 1) % demoToasts.length;
});
