// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-links a");

// Add background when scrolling
window.addEventListener("scroll", () => {

  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // ===== ACTIVE LINK HIGHLIGHT =====
  let currentSection = "";

  document.querySelectorAll("section, header").forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });

});


// ===== SMOOTH SCROLL (Professional touch) =====
navLinks.forEach(link => {

  link.addEventListener("click", function(e) {

    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    targetSection.scrollIntoView({
      behavior: "smooth"
    });

  });

});
