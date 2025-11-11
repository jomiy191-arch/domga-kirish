document.querySelectorAll(".card").forEach((card) => {
  let number = card.querySelector(".number");
  let qosh = card.querySelector(".qosh");
  let ayir = card.querySelector(".ayir");
  let reset = card.querySelector(".ochirish");
  let savatcha = card.querySelector(".savatcha i");

  let count = 0;

  function update() {
    number.textContent = count;
    if (count <= 0) {
      count = 0;
      ayir.style.opacity = "0.5";
      ayir.style.pointerEvents = "none";
    } else {
      ayir.style.opacity = "1";
      ayir.style.pointerEvents = "auto";
    }
  }

  qosh.addEventListener("click", () => {
    count++;
    update();
  });

  ayir.addEventListener("click", () => {
    count--;
    update();
  });

  reset.addEventListener("click", () => {
    count = 0;
    update();
  });

  card.querySelector(".savatcha").addEventListener("click", () => {
    savatcha.style.transform = "scale(1.4) rotate(-15deg)";
    setTimeout(() => {
      savatcha.style.transform = "scale(1) rotate(0)";
    }, 300);
  });

  update();
});
