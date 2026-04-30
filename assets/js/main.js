var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

(function () {
  var siteHeader = document.querySelector(".site-header");
  var burger = document.querySelector(".site-header__burger");
  var mobileLinks = document.querySelectorAll(".site-header__mobile-nav a");

  if (!siteHeader) {
    return;
  }

  var lastScrollY = window.scrollY;
  var upwardTravel = 0;
  var ticking = false;
  var hideAfter = 140;
  var downDelta = 10;
  var revealAfterUp = 100;

  function handleHeaderScroll(currentScrollY) {
    if (siteHeader.classList.contains("is-menu-open")) {
      siteHeader.classList.remove("site-header--hidden");
      lastScrollY = currentScrollY;
      return;
    }

    var scrollDiff = currentScrollY - lastScrollY;

    if (currentScrollY <= 40) {
      siteHeader.classList.remove("site-header--hidden", "site-header--glass");
      upwardTravel = 0;
    } else if (scrollDiff > downDelta && currentScrollY > hideAfter) {
      siteHeader.classList.add("site-header--hidden", "site-header--glass");
      upwardTravel = 0;
    } else if (scrollDiff < 0) {
      upwardTravel += Math.abs(scrollDiff);

      if (upwardTravel >= revealAfterUp) {
        siteHeader.classList.remove("site-header--hidden");
        siteHeader.classList.add("site-header--glass");
      }
    } else if (scrollDiff > 0) {
      siteHeader.classList.add("site-header--glass");
      upwardTravel = 0;
    }

    lastScrollY = currentScrollY;
  }

  window.addEventListener("scroll", function () {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(function () {
      handleHeaderScroll(window.scrollY);
      ticking = false;
    });
  }, { passive: true });

  if (burger) {
    burger.addEventListener("click", function () {
      var isOpen = siteHeader.classList.toggle("is-menu-open");
      burger.setAttribute("aria-expanded", String(isOpen));
      siteHeader.classList.add("site-header--glass");
      siteHeader.classList.remove("site-header--hidden");
    });
  }

  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      siteHeader.classList.remove("is-menu-open");

      if (burger) {
        burger.setAttribute("aria-expanded", "false");
      }
    });
  });
})();

(function () {
  var hero = document.querySelector(".banner-hero");

  if (!hero) {
    return;
  }

  var iframe = hero.querySelector(".banner-hero__video");
  var vimeoId = hero.getAttribute("data-vimeo-id");
  var vimeoUrl = hero.getAttribute("data-vimeo-url");

  if (iframe && (vimeoId || vimeoUrl)) {
    var source = vimeoUrl || "https://player.vimeo.com/video/" + vimeoId;
    var separator = source.indexOf("?") === -1 ? "?" : "&";

    iframe.src = source + separator + "background=1&autoplay=1&muted=1&loop=1&playsinline=1&controls=0";
  }

  if (window.gsap && !prefersReducedMotion) {
    gsap.from(".banner-hero__eyebrow, .banner-hero__title, .banner-hero__copy", {
      y: 34,
      opacity: 0,
      duration: 1.05,
      ease: "power3.out",
      stagger: 0.14,
      delay: 0.15
    });
  }
})();

(function () {
  function setupVimeoFrame(container, selector) {
    var iframe = container.querySelector(selector);
    var vimeoId = container.getAttribute("data-vimeo-id");
    var vimeoUrl = container.getAttribute("data-vimeo-url");

    if (!iframe || (!vimeoId && !vimeoUrl)) {
      return;
    }

    var source = vimeoUrl || "https://player.vimeo.com/video/" + vimeoId;
    var separator = source.indexOf("?") === -1 ? "?" : "&";

    iframe.src = source + separator + "background=1&autoplay=1&muted=1&loop=1&playsinline=1&controls=0";
    container.classList.add("has-video");
  }

  document.querySelectorAll("[data-vimeo-card]").forEach(function (card) {
    setupVimeoFrame(card, ".video-card__iframe");
  });
})();

(function () {
  function initAccordions() {
    var accordions = document.querySelectorAll("[data-accordion]");

    accordions.forEach(function (accordion) {
      var items = accordion.querySelectorAll(".product-accordion__item");

      items.forEach(function (item) {
        var button = item.querySelector(".product-accordion__button");

        if (!button || button.dataset.accordionReady === "true") {
          return;
        }

        button.dataset.accordionReady = "true";
        button.addEventListener("click", function () {
          var isOpen = item.classList.contains("is-open");

          items.forEach(function (sibling) {
            sibling.classList.remove("is-open");
            var siblingButton = sibling.querySelector(".product-accordion__button");

            if (siblingButton) {
              siblingButton.setAttribute("aria-expanded", "false");
            }
          });

          if (!isOpen) {
            item.classList.add("is-open");
            button.setAttribute("aria-expanded", "true");
          }
        });
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAccordions);
  } else {
    initAccordions();
  }
})();

(function () {
  function initTitleAnimation() {
    var titles = document.querySelectorAll(".title-animation");

    if (!titles.length || prefersReducedMotion) {
      return;
    }

    if (!window.gsap || !window.ScrollTrigger || !window.SplitType) {
      console.warn("title-animation: requires GSAP, ScrollTrigger, and SplitType.");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    titles.forEach(function (el) {
      if (el.dataset.titleAnimationReady === "true") {
        return;
      }

      var split = new SplitType(el, { types: "words" });
      el.dataset.titleAnimationReady = "true";

      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.22,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            end: "top 42%",
            scrub: true
          }
        }
      );
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTitleAnimation);
  } else {
    initTitleAnimation();
  }
})();

(function () {
  function initRevealOnScroll() {
    var revealEls = document.querySelectorAll(".revealmetop");

    if (!revealEls.length) {
      return;
    }

    if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
      gsap.registerPlugin(ScrollTrigger);

      revealEls.forEach(function (el) {
        if (el.dataset.revealReady === "true") {
          return;
        }

        var delay = parseFloat(getComputedStyle(el).getPropertyValue("--reveal-delay")) || 0;
        el.dataset.revealReady = "true";

        gsap.set(el, {
          autoAlpha: 0,
          y: 56,
          scale: 0.985,
          filter: "blur(10px)",
          force3D: true
        });

        gsap.to(el, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.95,
          delay: delay,
          ease: "power3.out",
          overwrite: "auto",
          scrollTrigger: {
            trigger: el,
            start: "top 94%",
            once: true
          },
          onComplete: function () {
            el.classList.add("is-visible");
            gsap.set(el, { clearProps: "transform,filter,opacity,visibility" });
          }
        });
      });
    } else {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: "0px 0px -6% 0px" });

      requestAnimationFrame(function () {
        revealEls.forEach(function (el) {
          revealObserver.observe(el);
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRevealOnScroll);
  } else {
    initRevealOnScroll();
  }
})();
