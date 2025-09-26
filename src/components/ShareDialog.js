export default function ShareDialog(el) {
  el.innerHTML = `
    <h2>Share Data</h2>
    <input type="email" id="shareEmail" placeholder="Team member email" />
    <button id="shareBtn">Share</button>
    <div id="shareResult"></div>
  `;
  document.getElementById("shareBtn").onclick = () => {
    const email = document.getElementById("shareEmail").value;
    document.getElementById("shareResult").textContent = "Shared with: " + email;
  };
}