export function sendboxm(data) {
  if (!data.active) return "";
  let stars = "";
  for (let i = 0; i < Math.floor(data.stars); i++) {
    stars += `<i class="fas fa-star"></i>`;
  }
  if (data.halfStar) {
    stars += `<i class="fas fa-star-half-alt"></i>`;
  }

  return `
    <div class="banner-container">
      <div class="banner-image">
        <img src="${data.image}" alt="${data.imageAlt}">
      </div>
      <div class="banner-content">
        <h1>${data.title} <span>${data.titleSpan}</span></h1>
        <p>
          ${data.desc} <strong>${data.strong1}</strong>
          ${data.desc2} <strong>${data.strong2}</strong>
          ${data.desc3}
        </p>
        <div class="rating">
          <div class="stars">${stars}</div>
          <span>${data.rating}</span>
        </div>
        <a href="${data.btnUrl}" class="btn-access">${data.btnText}</a>
      </div>
    </div>
  `;
}