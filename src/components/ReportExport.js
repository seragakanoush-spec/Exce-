export default function ReportExport(el) {
  el.innerHTML = `
    <h2>Export Reports</h2>
    <button id="exportBtn">Export as PDF</button>
  `;
  document.getElementById("exportBtn").onclick = () => {
    alert("Report exported (demo)");
  };
}