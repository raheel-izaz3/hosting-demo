
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll('button[data-filter]');
  const cards = document.querySelectorAll('#productGrid .card');

  if (buttons.length && cards.length) {
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.filter;

        cards.forEach(card => {
          card.classList.remove('fade-in', 'fade-out');
          if (category === 'ALL' || card.dataset.category === category) {
            card.classList.remove('hide');
            card.classList.add('fade-in');
          } else {
            card.classList.add('fade-out');
            setTimeout(() => card.classList.add('hide'), 400);
          }
        });
      });
    });
  }

  
  const contactForm = document.getElementById("contactForm");
  const successMsg = document.getElementById("successMsg");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.getElementById("email").value.trim();
      const name = document.getElementById("name").value.trim();
      const message = document.getElementById("message").value.trim();

   
      const emailRegex = /^[A-Za-z][A-Za-z0-9._%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
      if (!emailRegex.test(email)) {
        showToast("❌ Email must start with a letter and be valid.", "error");
        return;
      }

      if (name === "" || message === "") {
        showToast("⚠️ Please fill in all fields.", "error");
        return;
      }

      showToast("✅ Message sent successfully!");
      successMsg.style.display = "block";
      setTimeout(() => (successMsg.style.display = "none"), 4000);
      contactForm.reset();
    });
  }


  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector("input[type='email']");
      const email = emailInput.value.trim();

      const emailRegex = /^[A-Za-z][A-Za-z0-9._%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
      if (!emailRegex.test(email)) {
        showToast("❌ Email must start with a letter and be valid.", "error");
        return;
      }

      showToast(`✅ Thank you for subscribing, ${email}!`, "success");
      emailInput.value = "";
    });
  }

 
  if (typeof ScrollReveal !== "undefined") {
    const sr = ScrollReveal({
      distance: "60px",
      duration: 1200,
      easing: "ease-out",
      reset: false
    });

  
    sr.reveal("h1, h2, h3, p", { origin: "bottom", interval: 100 });
    sr.reveal(".hero, .hero-content, .about, .card, .contact-form, .footer-col", {
      origin: "bottom",
      interval: 150
    });
    sr.reveal("img", { origin: "top", interval: 120 });
  }
});


function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 100);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}





document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("header nav");
  let overlay = document.querySelector(".overlay");

  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "overlay";
    document.body.appendChild(overlay);
  }

  let menuOpen = false;


  menuToggle.addEventListener("click", () => {
    menuOpen = !menuOpen;
    navMenu.classList.toggle("active", menuOpen);
    overlay.classList.toggle("show", menuOpen);
    menuToggle.classList.toggle("open", menuOpen);
  });


  document.querySelectorAll("header nav a").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = link.getAttribute("href");

      menuOpen = false;
      navMenu.classList.remove("active");
      overlay.classList.remove("show");
      menuToggle.classList.remove("open");

   
      window.location.href = target;
    });
  });

 
  overlay.addEventListener("click", () => {
    menuOpen = false;
    navMenu.classList.remove("active");
    overlay.classList.remove("show");
    menuToggle.classList.remove("open");
  });
});
