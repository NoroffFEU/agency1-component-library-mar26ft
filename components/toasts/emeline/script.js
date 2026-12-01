const toastContainer = document.getElementById('toastContainer');
const showToastBtn = document.getElementById('showToast');

function showToast(message) {
  const toast = document.createElement('div');
  toast.classList.add('toast');
  toast.textContent = message;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

showToastBtn.addEventListener('click', () => {
  showToast('This is a demo toast message!'); // Edit this message to your own message
});
