export default function PredictionTool(el) {
  el.innerHTML = `
    <h2>Future Prediction Tool</h2>
    <button id="predictBtn">Predict</button>
    <div id="predictionResult"></div>
  `;
  document.getElementById("predictBtn").onclick = () => {
    document.getElementById("predictionResult").textContent = "Predicted value: " + (Math.floor(Math.random()*100)+1);
  };
}