// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle")
const mobileMenu = document.getElementById("mobileMenu")
const navLinks = document.querySelectorAll(".mobile-nav .nav-link")

menuToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.style.display === "block"
  mobileMenu.style.display = isOpen ? "none" : "block"
})

// Close mobile menu when clicking on a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.style.display = "none"
  })
})

// Contact form submission
const contactForm = document.getElementById("contactForm")
const successMessage = document.getElementById("successMessage")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Reset form
  contactForm.reset()

  // Show success message
  successMessage.style.display = "block"

  // Hide message after 3 seconds
  setTimeout(() => {
    successMessage.style.display = "none"
  }, 3000)
})

// Smooth scroll behavior for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#") {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    }
  })
})
