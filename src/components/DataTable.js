export default function DataTable(el) {
  el.innerHTML = `
    <h2>Data Input Table</h2>
    <table>
      <tr><th>Value 1</th><th>Value 2</th></tr>
      <tr>
        <td><input type="number" id="val1" /></td>
        <td><input type="number" id="val2" /></td>
      </tr>
    </table>
  `;
}