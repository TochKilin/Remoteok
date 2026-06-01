export function sendad(data) {
  let html = "";
  for (const item of data) {
    if (!item.active) continue;
    html += `
      <div class="job-card ad-row bg-blue-pink">
        <div class="logo-circle">
          <img src="${item.logo}" alt="${item.alt}">
        </div>
        <div class="job-info">
          <h3>${item.title}</h3>
          <p class="company-name">${item.desc}</p>
        </div>
        <div class="job-meta">
          <span class="ad-tag">Ad</span>
          <button class="btn-signup" 
            onclick="window.location.href='${item.btnUrl}'">
            ${item.btnText}
          </button>
        </div>
      </div>
    `;
  }

  return html;
}