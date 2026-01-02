(function () {
  const slider = document.getElementById("slider");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");
  const dotsContainer = document.getElementById("dotsContainer");
  const cards = document.querySelectorAll(".testimonial-card");

  cards.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      slider.scrollLeft = cards[i].offsetLeft - slider.offsetLeft;
    });
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".dot");

  nextBtn.onclick = () => {
    const cardWidth = cards[0].offsetWidth + 20;
    slider.scrollLeft += cardWidth;
  };

  prevBtn.onclick = () => {
    const cardWidth = cards[0].offsetWidth + 20;
    slider.scrollLeft -= cardWidth;
  };

  slider.addEventListener("scroll", () => {
    let scrollPos = slider.scrollLeft;
    let cardWidth = cards[0].offsetWidth + 20;
    let activeIndex = Math.round(scrollPos / cardWidth);

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === activeIndex);
    });

    cards.forEach((card, i) => {
      card.classList.toggle("active", i === activeIndex);
    });
  });
})();
