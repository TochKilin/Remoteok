
export function sendlocation(data) {
  let html = `<div class="region">REGIONS</div>`;
  for (const item of data) {
    if (!item.active) continue;
    html += `<div class="dropdown-item drop-down-item-style">${item.text}</div>`;
  }

  return html;
}

export function bindlocation() {
const input    = document.getElementById("locationInput");
const dropdown = document.getElementById("locationDropdown");
const value = input.value.toLowerCase();
const items = document.querySelectorAll("#locationDropdown .dropdown-item");

  input.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("show");
  });
  input.addEventListener("input", () => {
    for (const item of items) {
      const match = item.textContent.toLowerCase().includes(value);
      item.style.display = match ? "block" : "none";
    }
  });
  document.addEventListener("click", (e) => {
    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove("show");
    }
  });
}