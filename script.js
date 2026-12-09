(() => {
  const WHATSAPP_NUMBER = "917975155594";

  // 1. Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Mobile navigation drawer
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  const closeMobileMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMobileMenu();
    });
  }

  // 3. Subdomain helper
  const sanitizeSubdomain = (value) => {
    return value
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "")
      .replace(/^-+|-+$/g, "")
      .slice(0, 24);
  };

  const desiredSubdomainInput = document.getElementById("desired-subdomain");
  const mockupUrlBar = document.getElementById("mockup-url-bar");
  let activeMockupView = "guest";

  const viewPaths = {
    guest: "/room/204",
    table: "/table/08",
    kitchen: "/admin/orders",
    standee: "/admin/qr-studio",
  };

  const getActiveBrandSlug = () => {
    return sanitizeSubdomain(desiredSubdomainInput?.value || "") || "yourhotel";
  };

  const updateMockupUrl = () => {
    if (!mockupUrlBar) return;
    const slug = getActiveBrandSlug();
    const path = viewPaths[activeMockupView] || "/room/204";
    mockupUrlBar.textContent = `${slug}.petabuk.com${path}`;
  };

  if (desiredSubdomainInput) {
    desiredSubdomainInput.addEventListener("input", () => {
      updateMockupUrl();
      updateBriefPreview();
    });
  }

  // 4. Interactive Hero Mockup View Switcher
  const mockupTabs = document.querySelectorAll(".mockup-tab");
  mockupTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetView = tab.getAttribute("data-view");
      if (!targetView) return;
      activeMockupView = targetView;

      mockupTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      document.querySelectorAll(".mockup-body").forEach((panel) => {
        const isMatch = panel.id === `view-${targetView}`;
        panel.hidden = !isMatch;
        panel.classList.toggle("active", isMatch);
      });

      updateMockupUrl();
    });
  });

  // 5. Platform Explorer Tabs
  const explorerTabs = document.querySelectorAll(".explorer-tab");
  explorerTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const panelId = tab.getAttribute("data-panel");
      if (!panelId) return;

      explorerTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      document.querySelectorAll(".explorer-panel").forEach((panel) => {
        const isMatch = panel.id === `panel-${panelId}`;
        panel.hidden = !isMatch;
        panel.classList.toggle("active", isMatch);
      });
    });
  });

  // 6. Custom Order Brief Builder
  const orderForm = document.getElementById("custom-order-form");
  const briefPreview = document.getElementById("brief-preview");
  const copyBriefBtn = document.getElementById("copy-brief-btn");
  const formFeedback = document.getElementById("form-feedback");

  function getOrderBriefText() {
    if (!orderForm) return "";
    const clientName = document.getElementById("client-name")?.value.trim() || "Not provided yet";
    const businessName = document.getElementById("business-name")?.value.trim() || "Not provided yet";
    const clientPhone = document.getElementById("client-phone")?.value.trim() || "Not provided yet";
    const venueType = document.getElementById("venue-type")?.value || "Hotel / Resort";
    const themeStyle = document.getElementById("theme-style")?.value || "Custom Theme";
    const rawSubdomain = document.getElementById("desired-subdomain")?.value.trim() || "";
    const cleanSubdomain = sanitizeSubdomain(rawSubdomain);
    const subdomainText = cleanSubdomain ? `${cleanSubdomain}.petabuk.com` : "yourbrand.petabuk.com";
    const unitCount = document.getElementById("unit-count")?.value.trim() || "To be discussed";
    const customNotes = document.getElementById("custom-notes")?.value.trim() || "Standard custom branding & setup";

    const selectedModules = Array.from(
      orderForm.querySelectorAll('input[name="modules"]:checked')
    ).map((checkbox) => `- ${checkbox.value}`);

    return [
      "PETABHUK CUSTOM SOFTWARE ORDER",
      "------------------------------",
      `Contact Name: ${clientName}`,
      `Business / Venue: ${businessName}`,
      `Phone / WhatsApp: ${clientPhone}`,
      `Venue Type: ${venueType}`,
      `Preferred Subdomain: ${subdomainText}`,
      `Rooms / Tables / QR Points: ${unitCount}`,
      `Design Style: ${themeStyle}`,
      "",
      "Requested Modules & Customizations:",
      selectedModules.length ? selectedModules.join("\n") : "- Custom consultation",
      "",
      `Custom Notes:\n${customNotes}`,
    ].join("\n");
  }

  function updateBriefPreview() {
    if (!briefPreview) return;
    briefPreview.textContent = getOrderBriefText();
  }

  if (orderForm) {
    orderForm.addEventListener("input", updateBriefPreview);
    orderForm.addEventListener("change", updateBriefPreview);

    orderForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!orderForm.reportValidity()) return;

      const brief = getOrderBriefText();
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(brief)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      if (formFeedback) {
        formFeedback.textContent =
          "Opening WhatsApp with your custom software order brief. You can also call +91 79751 55594 directly.";
      }
    });

    updateBriefPreview();
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener("click", async () => {
      const brief = getOrderBriefText();
      try {
        await navigator.clipboard.writeText(brief);
        if (formFeedback) {
          formFeedback.textContent = "Order summary copied to clipboard!";
        }
      } catch {
        if (formFeedback) {
          formFeedback.textContent = "Copy unavailable in this browser—please select the summary text manually.";
        }
      }
    });
  }

  updateMockupUrl();
})();
