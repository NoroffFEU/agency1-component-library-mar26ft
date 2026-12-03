const counter = document.querySelector('.click-counter');
const buttons = document.querySelectorAll('.button');

let count = 0;

function updateCounter() {
  count++;
  counter.textContent = count;
}

buttons.forEach(button => {
  button.addEventListener('click', updateCounter);
});
