export default function TeamworkPanel(el) {
  el.innerHTML = `
    <h2>Teamwork Panel</h2>
    <div id="comments"></div>
    <input type="text" id="commentText" placeholder="Add comment" />
    <button id="addCommentBtn">Add</button>
  `;
  let comments = [];
  function renderComments() {
    document.getElementById("comments").innerHTML = comments.map(c => `<div>- ${c}</div>`).join("");
  }
  document.getElementById("addCommentBtn").onclick = () => {
    const val = document.getElementById("commentText").value;
    if (val) comments.push(val);
    document.getElementById("commentText").value = "";
    renderComments();
  };
  renderComments();
}