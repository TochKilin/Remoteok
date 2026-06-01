
export function sendlogodropdown(data) {
  const logoimg = document.querySelector(".logo");
  if (logoimg && data.logo) {
    logoimg.src = data.logo.img;
    logoimg.alt = data.logo.alt;
  }

  let iconshow = "";
  if (data.icons) {
    for (let i = 0; i < data.icons.length; i++) {
      const icon = data.icons[i];
      iconshow += `
        <div class="menu-icon-item" data-url="${icon.url}">
          <img src="${icon.img}" alt="${icon.alt}">
        </div>
      `;
    }
  }

  let menuhtml = "";
  for (let i = 0; i < data.menu.length; i++) {
    const group = data.menu[i];

    if (group.section) {
      menuhtml += `<div class="menu-divider">${group.section}</div>`;
    }

    menuhtml += `<div class="menu-grid">`;
    for (let j = 0; j < group.items.length; j++) {
      const item = group.items[j];
      menuhtml += `<div class="menu-item" data-url="${item.url}">${item.text}</div>`;
    }
    menuhtml += `</div>`;
  }

  return `
    <div class="menu-icons">${iconshow}</div>
    ${menuhtml}
  `;
}

export function bindlogodropdown() {
  document.querySelector(".logo-section").addEventListener("click", () => {
    document.getElementById("logodropdown").classList.toggle("show");
  });
  document.getElementById("logodropdown").addEventListener("click", (e) => {
    const item = e.target.closest(".menu-item");
    if (item) {
      const url = item.dataset.url;
      if (url) window.location.href = url;
    }

    const icon = e.target.closest(".menu-icon-item");
    if (icon) {
      const url = icon.dataset.url;
      if (url) window.location.href = url;
    }
  });

  document.addEventListener("click", (e) => {
    const logo     = document.querySelector(".logo-section");
    const dropdown = document.getElementById("logodropdown");
    if (!logo.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove("show");
    }
  });
}