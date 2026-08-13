document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const iconMenu = document.getElementById("iconMenu");
  const iconClose = document.getElementById("iconClose");

  if (!menuToggle || !mobileMenu) return;

  function toggleMenu() {
    const isOpen = mobileMenu.classList.contains("max-h-0");

    if (isOpen) {
      mobileMenu.classList.remove("max-h-0", "opacity-0");
      mobileMenu.classList.add("max-h-[500px]", "opacity-100");
      if (iconMenu) iconMenu.classList.add("hidden");
      if (iconClose) iconClose.classList.remove("hidden");
    } else {
      closeMenu();
    }
  }

  function closeMenu() {
    mobileMenu.classList.remove("max-h-[500px]", "opacity-100");
    mobileMenu.classList.add("max-h-0", "opacity-0");
    if (iconMenu) iconMenu.classList.remove("hidden");
    if (iconClose) iconClose.classList.add("hidden");
  }

  menuToggle.addEventListener("click", toggleMenu);

  const mobileLinks = mobileMenu.querySelectorAll("a");
  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
});

 function toggleMobileMenu() {
    document.getElementById("mobileMenu").classList.toggle("hidden");
  }
  function closeMobileMenu() {
    document.getElementById("mobileMenu").classList.add("hidden");
  }