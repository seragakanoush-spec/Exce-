export default function FormulaInput(el) {
  el.innerHTML = `
    <h2>Excel Formula</h2>
    <input type="text" id="formulaText" placeholder="e.g., =SUM(4,5)" />
    <button id="calcBtn">Calculate</button>
    <div id="formulaResult"></div>
  `;
  document.getElementById("calcBtn").onclick = () => {
    const formula = document.getElementById("formulaText").value;
    // Demo: Only handles =SUM(a,b)
    let result = "Invalid formula";
    if (/^=SUM\((\d+),(\d+)\)$/i.test(formula)) {
      const [, a, b] = formula.match(/^=SUM\((\d+),(\d+)\)$/i);
      result = Number(a) + Number(b);
    }
    document.getElementById("formulaResult").textContent = "Result: " + result;
  };
}