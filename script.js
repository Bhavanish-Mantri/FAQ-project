const faqs = document.querySelectorAll(".faq");

faqs.forEach(faq => {
  const button = faq.querySelector(".faq-toggle");

  button.addEventListener("click", () => {
    faqs.forEach(item => {
      if (item !== faq) {
        item.classList.remove("active");
        item.querySelector(".faq-toggle")
            .setAttribute("aria-expanded", "false");
      }
    });

    const isOpen = faq.classList.toggle("active");
    button.setAttribute("aria-expanded", isOpen);
  });
});
