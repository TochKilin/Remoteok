
export function sendjobs(data) {
  let html = "";
  for (const item of data) {
    if (!item.active) continue;
    let tags = "";
    for (const tag of item.tags) {
      tags += `<span class="tag-position">${tag.text}</span>`;
    }
    let categories = "";
    for (const cat of item.categories) {
      categories += `
        <span class="status-3 tooltip">${cat.text}
          <span class="tooltip-text">add to filter</span>
        </span>
      `;
    }

    html += `
      <div class="job-card featured-blue magin-top-12" data-id="${item.id}">
        <div class="logo-circle">
          <img src="${item.logo}" alt="${item.alt}">
        </div>
        <div class="job-info">
          <h3>
            ${item.title}
            ${item.verified ? `<span class="badge-verified">VERIFIED</span>` : ""}
          </h3>
          <p class="company-name">${item.company}</p>
          <div class="tage-row">${tags}</div>
        </div>
        <div class="job-catego job-catego-close">${categories}</div>
        <div class="job-time-18d">🔗 ${item.posted}</div>
        <div class="job-meta job-meta-hov">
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

export function bindjobs() {
  const card = e.target.closest(".job-card");
  document.getElementById("job-list").addEventListener("click", (e) => {
    if (!card) return;
    console.log("job id:", card.dataset.id);
  });
}