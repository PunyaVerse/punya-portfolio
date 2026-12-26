const menuToggle = document.getElementById("menuToggle");

const nav = document.getElementById("nav");

 

menuToggle.addEventListener("click", () => {

  const isOpen = nav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");

});

 

document.querySelectorAll(".nav-link").forEach(link => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

  });

});

 

document.getElementById("year").textContent = new Date().getFullYear();

 

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      observer.unobserve(entry.target);

    }

  });

}, { threshold: 0.12 });

 

document.querySelectorAll(".reveal").forEach(element => observer.observe(element));

 

const sections = document.querySelectorAll("main section[id]");

const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      navLinks.forEach(link => {

        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);

      });

    }

  });

}, { rootMargin: "-35% 0px -55% 0px" });

 

sections.forEach(section => sectionObserver.observe(section));