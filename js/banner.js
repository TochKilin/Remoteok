export function sendbanner(data) {
  let html = "";

  for (const item of data) {
    html += `
      <div class="banner-text">
        ${item.text1}
        <span class="underline">${item.highlight}</span>
        ${item.text2}
      </div>
      <div class="banner-actions">
        <button class="btn-post btn-post-btn-hide"
          onclick="window.location.href='${item.btnurl}'">
          ${item.btntext}
        </button>
        <button class="btn-hide btn-post-btn-hide" id="btn-hide">
          ${item.hidetext}
        </button>
      </div>
    `;
  }

  return html;
}

export function bindbanner() {
  document.addEventListener("click", (e) => {
    if (e.target.id === "btn-hide") {
      document.getElementById("hiring-banner").style.display = "none";
    }
  });
}