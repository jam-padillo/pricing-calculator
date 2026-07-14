class PricingCalculator {
  constructor() {
    // Elements
    this.slider = document.querySelector(".pricing-calculator__range");
    this.price = document.getElementById("price");
    this.users = document.getElementById("user-count");
    this.period = document.getElementById("billing-period");
    this.tabs = document.querySelectorAll(".pricing-calculator__tab");

    // State
    this.billing = "monthly";
  }

  init() {
    // Ensure required elements exist
    if (!this.slider || !this.price || !this.users || !this.period) {
      console.warn("Pricing Calculator: Required elements not found.");
      return;
    }

    this.bindSlider();
    this.bindTabs();
    this.updatePricing();
    this.updateSliderFill();
  }

  bindSlider() {
    this.slider.addEventListener("input", () => {
      this.updatePricing();
      this.updateSliderFill();
    });
  }

  bindTabs() {
    this.tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        // Update active state
        this.tabs.forEach((button) => {
          button.classList.remove("pricing-calculator__tab--active");
          button.setAttribute("aria-selected", "false");
        });

        tab.classList.add("pricing-calculator__tab--active");
        tab.setAttribute("aria-selected", "true");

        // Update billing mode
        this.billing = tab.dataset.billing;

        this.updatePricing();
      });
    });
  }

  updatePricing() {
    const plan = pricingData[Number(this.slider.value)];

    if (!plan) return;

    this.animatePrice();

    this.users.textContent = `${plan.users} Users`;

    if (this.billing === "monthly") {
      this.price.textContent = plan.monthly;
      this.period.textContent = "/month";
    } else {
      this.price.textContent = plan.annual;
      this.period.textContent = "/year";
    }
  }

  updateSliderFill() {
    const min = Number(this.slider.min);
    const max = Number(this.slider.max);
    const value = Number(this.slider.value);

    const percentage = ((value - min) / (max - min)) * 100;

    this.slider.style.setProperty("--progress", `${percentage}%`);
  }

  animatePrice() {
    this.price.animate(
      [
        {
          opacity: 0.5,
          transform: "translateY(6px)",
        },
        {
          opacity: 1,
          transform: "translateY(0)",
        },
      ],
      {
        duration: 200,
        easing: "ease-out",
      }
    );
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const calculator = new PricingCalculator();
  calculator.init();
});