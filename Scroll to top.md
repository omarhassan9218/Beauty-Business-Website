<!-- Scroll To Top Button -->
<button id="scrollTopBtn" class="scroll-top-btn" aria-label="Scroll to top">
  <i class="fa-solid fa-arrow-up"></i>
</button>

<style>
  .scroll-top-btn {
    position: fixed;
    right: 1.5rem;
    bottom: 6.25rem; /* keeps clear of your floating actions */
    width: 46px;
    height: 46px;
    border: 1px solid var(--color-border);
    border-radius: 50%;
    background: var(--gradient-button);
    color: var(--btn-text);
    box-shadow: var(--shadow-md);
    cursor: pointer;
    z-index: 1200;
    opacity: 0;
    visibility: hidden;
    transform: translateY(8px);
    transition: var(--transition);
  }

  .scroll-top-btn:hover {
    box-shadow: var(--shadow-lg);
    transform: translateY(-2px);
  }

  .scroll-top-btn.show {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
</style>

<script>
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("show", window.scrollY > 300);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
</script>
