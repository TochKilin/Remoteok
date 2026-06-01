

export function sendbenefits(data) {
  let html = "";

  for (const item of data) {
    if (!item.active) continue;
    html += `<div class="dropdown-item">${item.text}</div>`;
  }

  return html;
}

export function bindbenefits() {
const dropdown = document.getElementById("benefitsdropdown");
const input    = document.getElementById("benefitsin");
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