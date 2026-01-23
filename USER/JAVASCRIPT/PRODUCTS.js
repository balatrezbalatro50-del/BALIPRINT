document.querySelectorAll('.navigation a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault(); 

    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      document.querySelectorAll('#start, #slide1, #slide2, #slide3, #slide4, #slide5, #slide6, #slide7, #slide8, #slide9, #slide10').forEach(el => {
        el.style.opacity = '0';
      });
      targetElement.style.opacity = '1';

      const offset = 120; 
      const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  });
});

const items = document.querySelectorAll(".item");
const images = document.querySelectorAll(".gallery img");

// Filtrar imágenes
items.forEach(item => {
  item.addEventListener("click", () => {
    const category = item.getAttribute("data-name");

    items.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    images.forEach(img => {
      const imgCategory = img.getAttribute("data-name");

      if (category === "TODO" || imgCategory === category) {
        img.classList.remove("hidden");
      } else {
        img.classList.add("hidden");
      }
    });
  });
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("closeBtn");

images.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});