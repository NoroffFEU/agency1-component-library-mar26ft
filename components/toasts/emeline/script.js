const toastContainer = document.getElementById('toastContainer');
const showToastBtn = document.getElementById('showToast');

function showToast(message, type = 'default') {
  const toast = document.createElement('div');
  toast.classList.add('toast');
  toast.textContent = message;

  if (type === 'success') {
    toast.classList.add('success');
  } else if (type === 'error') {
    toast.classList.add('error');
  } else if (type === 'warning') {
    toast.classList.add('warning');
  }

  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('show');  
    
    setTimeout(() => {
      toast.classList.remove('show');

      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3700);
  }, 10);

}

showToastBtn.addEventListener('click', () => {
  showToast('This is a default toast message!', 'default'); // Edit this message to your own message, and change the type to 'success', 'error', or 'warning' as needed. If the second argument is left blank it is automatically set to 'default'.
});
