
export function sendtypedropdown(data) {
  let html = "";
  for (const item of data) {
    html += `<div class="dropdown-item drop-down-item-style">${item.text}</div>`;
  }

  return html;
}
export function bindsearch() {
const input    = document.getElementById("filterinput");
const dropdown = document.getElementById("typedropdown");
const value = input.value.toLowerCase();
const items = document.querySelectorAll("#list-search .dropdown-item"); 
const wrapper = document.querySelector(".filter-item");
  document.querySelector(".filter-item").addEventListener("click", () => {
    dropdown.classList.toggle("show");
  });
  input.addEventListener("input", () => {
    for (const item of items) {
      const match = item.textContent.toLowerCase().includes(value);
      item.style.display = match ? "block" : "none";
    }
  });
  document.addEventListener("click", (e) => {
    if (!wrapper.contains(e.target)) {
      dropdown.classList.remove("show");
    }
  });
}