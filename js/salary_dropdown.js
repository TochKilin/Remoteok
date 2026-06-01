
export function sendsalary(data) {
  return `
    <div class="salary-header salary-header-1">
      <strong class="minimume-text">${data.header}</strong>
      <span class="salary-dollaryok" id="salaryValue">
        ${data.currency}${data.default}${data.unit}
      </span>
    </div>
    <input class="input-range-salary" type="range"
      min="${data.min}"
      max="${data.max}"
      value="${data.default}"
      id="salaryrange"
    >
  `;
}

export function bindsalary() {
const input    = document.getElementById("salaryinput");
const dropdown = document.getElementById("salarydropdown");
  input.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("show");
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "salaryrange") {
      document.getElementById("salaryValue").textContent = `$${e.target.value}k/year`;
    }
  });
  document.addEventListener("click", (e) => {
    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove("show");
    }
  });
}