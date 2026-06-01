export function sendheader(data) {
  let html = "";

  for (let i = 0; i < data.length; i++) {
    html += `<a href="${data[i].url}" class="${data[i].class}">${data[i].text}</a>`;
  }
  return html;
}