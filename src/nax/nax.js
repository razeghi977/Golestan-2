const images = document.querySelectorAll(".reveal");

setTimeout(() => {
  images.forEach((image) => {
    image.classList.remove(
      "opacity-0",
      "-translate-y-20",
      "-translate-x-20",
      "translate-x-20"
    );

    image.classList.add(
      "opacity-100",
      "translate-x-0",
      "translate-y-0"
    );
  });

  const made = document.querySelector(".made");

  if (made) {
    made.classList.add("lg:-translate-x-50");
  }
}, 500);