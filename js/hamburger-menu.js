const openSidebarBtn = document.getElementById("open-sidebar-btn");
const closeSidebarBtn = document.getElementById("close-sidebar-btn");
const mobileSidebar = document.getElementById("mobile-sidebar");
const sidebarBackdrop = document.getElementById("sidebar-backdrop");

if (openSidebarBtn && closeSidebarBtn && mobileSidebar && sidebarBackdrop) {
  const DESKTOP_BREAKPOINT = 1024;

  const isSidebarOpen = () =>
    !mobileSidebar.classList.contains("translate-x-full");

  const openSidebar = () => {
    mobileSidebar.classList.remove("translate-x-full");
    sidebarBackdrop.classList.remove("opacity-0", "pointer-events-none");

    mobileSidebar.setAttribute("aria-hidden", "false");
    openSidebarBtn.setAttribute("aria-expanded", "true");

    document.body.style.overflow = "hidden";

    closeSidebarBtn.focus();
  };

  const closeSidebar = () => {
    mobileSidebar.classList.add("translate-x-full");
    sidebarBackdrop.classList.add("opacity-0", "pointer-events-none");

    mobileSidebar.setAttribute("aria-hidden", "true");
    openSidebarBtn.setAttribute("aria-expanded", "false");

    document.body.style.overflow = "";

    openSidebarBtn.focus();
  };

  openSidebarBtn.setAttribute("aria-expanded", "false");
  openSidebarBtn.addEventListener("click", openSidebar);

  closeSidebarBtn.addEventListener("click", closeSidebar);

  sidebarBackdrop.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isSidebarOpen()) {
      closeSidebar();
    }
  });

  mobileSidebar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeSidebar);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= DESKTOP_BREAKPOINT && isSidebarOpen()) {
      closeSidebar();
    }
  });
}