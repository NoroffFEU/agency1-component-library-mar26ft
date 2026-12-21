document.addEventListener("click", (event) => {
  const cardOpen = document.querySelector(".lineup-card details[open]");

  if (cardOpen && !cardOpen.contains(event.target)) {
    cardOpen.open = false;
  }
});