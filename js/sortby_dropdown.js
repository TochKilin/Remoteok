


export function sendsort(data) {

    let html = "";
  for (const item of data) {
    if (!item.active) continue;
    html += `<div class="dropdown-item-1 main-sort-style-dropdown">${item.text}</div>`;
  }
  return html;
}

export function bindsort() {
  const input    = document.getElementById("shortinput");
  const dropdown = document.getElementById("short");
  input.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("show");
  });
  document.addEventListener("click", (e) => {
    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove("show");
    }
  });
}