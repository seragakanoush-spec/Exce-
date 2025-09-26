export default function Chart(el) {
  el.innerHTML = `
    <h2>Data Chart</h2>
    <canvas id="chartCanvas" width="400" height="200"></canvas>
    <button id="drawChartBtn">Draw Chart</button>
  `;
  document.getElementById("drawChartBtn").onclick = () => {
    const canvas = document.getElementById("chartCanvas");
    const ctx = canvas.getContext("2d");
    // Demo: Draws a simple bar
    ctx.clearRect(0,0,400,200);
    ctx.fillStyle = "#2d3a4a";
    ctx.fillRect(50, 100, 50, -80);
    ctx.fillRect(150, 100, 50, -40);
    ctx.fillRect(250, 100, 50, -120);
  };
}