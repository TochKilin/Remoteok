export function sendtag(data) {
  let html = "";

  for (const item of data) {
    if (!item.active) continue;
    html += `
      <button class="tbox slek-icon curser-plus">
        ${item.text}
        <span class="tooltip">${item.tooltip}</span>
      </button>
    `;
  }

  return html;
}

export function bindtag() {
  document.getElementById("box-7").addEventListener("click", (e) => {
    const btn = e.target.closest(".tbox");
    if (!btn) return;
    btn.classList.toggle("active");
  });
}