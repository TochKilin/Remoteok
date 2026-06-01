export function sendfooter(data) {
  if (!data.active) return "";
  const text    = data.text     ? `<span class="subscribe-text">${data.text} &nbsp;</span>` : "";
  const input   = data.placeholder ? `<input type="email" placeholder="${data.placeholder}" class="email-input">` : "";
  const btn     = data.btnText  ? `<button class="btn-subscribe">${data.btnText}</button>` : "";
  const close   = data.closeText ? `<button class="close-btn" id="footer-close">${data.closeText}</button>` : "";
  const group   = (input || btn) ? `<div class="input-group">${input}${btn}</div>` : "";
  return `${text}${group}${close}`;
}

export function bindfooter() {
  document.addEventListener("click", (e) => {
    if (e.target.id === "footer-close") {
      document.getElementById("subscribe-bar").style.display = "none";
    }
  });
}