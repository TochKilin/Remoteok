let detaildata = [];
export function sendjob(data) {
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
      <div class="job-catego job-catego-close">
        <span class="three-small-btn-card ${item.statusclass} tooltip">
          ${cat.text}
          <span class="tooltip-text">add to filter</span>
        </span>
        </div>  
      `;
    }
    html += `
      <div class="job-card ${item.cardclass} magin-top-12" data-id="${item.id}">
        <div class="logo-circle">
          <img src="${item.logo}" alt="${item.alt}">
        </div>
        <div class="job-info">
          <h3>
            ${item.title}
            ${item.verified ? `<span class="badge-verified">VERIFIED</span>` : ""}
          </h3>
          <p class="company-name">
            ${item.company} 
            <img src="../images/new2x.webp" alt="pic">
          </p>
          <div class="tage-row">${tags}</div>
        </div>
        <div class="job-catego job-catego-close">${categories}</div>
        <div class="job-time">🔗 ${item.posted}</div>
        <div class="job-meta job-meta-hov">
          <button class="${item.btnclass}"
            onclick="window.location.href='${item.btnurl}'">
            ${item.btntext}
          </button>
        </div>
      </div>
    `;
  }
  return html;
}

export async function bindjob() {
  const res = await fetch("../js/data/jobdetail_data.json");
  detaildata = await res.json();

  document.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;

    const card = e.target.closest(".job-card");
    if (!card) return;
    if (card.classList.contains("ad-row")) return;

    const id = card.dataset.id;
    const existing = document.querySelector(".job-detail-inline");

    if (existing && existing.dataset.id === String(id)) {
      existing.remove();
      card.classList.remove("detail-open");
      return;
    }

    if (existing) existing.remove();
    document.querySelectorAll(".job-card:not(.ad-row)").forEach(c => {
      c.classList.remove("detail-open");
    });

    card.classList.add("detail-open");

    const job = detaildata.find(j => String(j.id) === String(id));
    if (!job) return;

    const detail = document.createElement("div");
    detail.className  = "job-detail job-detail-inline";
    detail.dataset.id = String(id);
    detail.innerHTML  = renderDetail(job);
    detail.style.display = "flex";

    card.insertAdjacentElement("afterend", detail);
    detail.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function renderDetail(job) {
  let responsibilities = "";
  for (let i = 0; i < job.responsibilities.length; i++) {
    responsibilities += `<li>${job.responsibilities[i]}</li>`;
  }

    let weoffer = "";
  for (let i = 0; i < job.weoffer.length; i++) {
    weoffer += `<li>${job.weoffer[i]}</li>`;
  }

  let mention = "";
  for (let i = 0; i < job.mention.length; i++) {
    mention += `<div>${job.mention[i]}</div>`;
  }

  let whoyou = "";
  for (let i = 0; i < job.whoyou.length; i++) {
    whoyou += `<li>${job.whoyou[i]}</li>`;
  }

  let benefitTags = "";
  for (let i = 0; i < job.benefits.length; i++) {
    benefitTags += `<p class="five-5-emoji">${job.benefits[i]}</p>`;
  }

  return `
    <div class="content">
      <h1 class="element">${job.company} is hiring a</h1>
      <h2 class="job-title">${job.title}</h2>
      <p>${job.description}</p>
      <h3>Your Responsibilities</h3>
      <ul>${responsibilities}</ul>
    </div>
    <div class="sidebar">
      <div class="logo-circle logo-circle-1">
        <span class="logo-e">${job.company?.charAt(0) || "J"}</span>
    </div>
      <h2 class="brand-name">${job.company}</h2>
      <a href="${job.applyLink}" class="website-link" target="_blank">
        ${job.company.toLowerCase().replace(/\s/g, "")}.com
      </a>
      <button class="apply-btn">Apply now</button>
      <div class="share-section">
        <p>Share this job:</p>
        <div class="qr-placeholder">
          <img src="images/qr.png" alt="QR Code">
        </div>
      </div>
      <button class="btn-url">Apply Link</button>
  
    </div>
    <div class="footer-detail">
    <h3 cl="nor-wrap-ul">What We Offer</h3>
      <ul>${weoffer}</ul>
      <h3>Who you are</h3>
      <ul>${whoyou}</ul>
      <div class="please-mention">${mention}</div>
      <h1 class="salary-compan-1">Salary and compensation</h1>
      <div class="salary">
      <p class="dollar-50">${job.salary}</p>
      </div>

      <h1 class="bani-mobile font-system">Benefits</h1>
      <div class="salary">${benefitTags}</div>

          <div class="apply-section">
      <div class="apply-card">
      <h2>How do you apply?</h2>
      <div class="link-box">
      <a href="${job.applyLink}" target="_blank">
      ${job.applyLink}
      </a>
      </div>
      <button class="btn-apply-job">Apply for this job</button>
      </div>
      </div>
    </div>
  `;
}