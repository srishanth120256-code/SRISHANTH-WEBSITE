const openSidebar = document.getElementById("openSidebar");
const closeSidebar = document.getElementById("closeSidebar");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const searchInput = document.getElementById("sidebarSearch");
const sidebarLinks = document.querySelectorAll(".sidebar-links a");
const navLinks = document.querySelectorAll(".nav-bar a");
const sidebarLinksContainer = document.getElementById("sidebarLinks");

function toggleSidebar(show) {
  if (!sidebar || !overlay) {
    return;
  }

  sidebar.classList.toggle("active", show);
  overlay.classList.toggle("show", show);
}

if (openSidebar) {
  openSidebar.addEventListener("click", () => {
    toggleSidebar(true);
  });
}

if (closeSidebar) {
  closeSidebar.addEventListener("click", () => {
    toggleSidebar(false);
  });
}

if (overlay) {
  overlay.addEventListener("click", () => {
    toggleSidebar(false);
  });
}

document.querySelectorAll(".sidebar-links a").forEach(link => {
  link.addEventListener("click", () => {
    toggleSidebar(false);
  });
});

if (searchInput && sidebarLinks.length) {
  const emptyState = document.createElement("p");
  emptyState.className = "search-empty";
  emptyState.textContent = "No matching sections found.";

  searchInput.addEventListener("input", event => {
    const query = event.target.value.trim().toLowerCase();
    let visibleCount = 0;

    sidebarLinks.forEach((link, index) => {
      const matches = link.textContent.toLowerCase().includes(query);
      link.classList.toggle("hidden", !matches);

      if (navLinks[index]) {
        navLinks[index].classList.toggle("hidden", !matches);
      }

      if (matches) {
        visibleCount += 1;
      }
    });

    if (!visibleCount && sidebarLinksContainer && !sidebarLinksContainer.contains(emptyState)) {
      sidebarLinksContainer.appendChild(emptyState);
    }

    if (visibleCount && sidebarLinksContainer && sidebarLinksContainer.contains(emptyState)) {
      sidebarLinksContainer.removeChild(emptyState);
    }
  });
}
