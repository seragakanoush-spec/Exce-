import DataTable from "../components/DataTable.js";
import Chart from "../components/Chart.js";
import FormulaInput from "../components/FormulaInput.js";
import PredictionTool from "../components/PredictionTool.js";
import ReportExport from "../components/ReportExport.js";
import ShareDialog from "../components/ShareDialog.js";
import TeamworkPanel from "../components/TeamworkPanel.js";

export default function Dashboard(root) {
  root.innerHTML = `
    <div class="dashboard">
      <h1>Excel App Dashboard</h1>
      <div id="datatable"></div>
      <div id="formula"></div>
      <div id="chart"></div>
      <div id="prediction"></div>
      <div id="report"></div>
      <div id="share"></div>
      <div id="teamwork"></div>
      <button id="logoutBtn" style="margin-top:20px;">Logout</button>
    </div>
  `;
  DataTable(document.getElementById("datatable"));
  FormulaInput(document.getElementById("formula"));
  Chart(document.getElementById("chart"));
  PredictionTool(document.getElementById("prediction"));
  ReportExport(document.getElementById("report"));
  ShareDialog(document.getElementById("share"));
  TeamworkPanel(document.getElementById("teamwork"));
  document.getElementById("logoutBtn").onclick = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };
}