export default function Login(root) {
  root.innerHTML = `
    <div class="login-container">
      <h2>Company Sign In</h2>
      <form id="loginForm">
        <input type="text" id="username" placeholder="Username" required />
        <input type="password" id="password" placeholder="Password" required />
        <button type="submit">Sign In</button>
      </form>
    </div>
  `;

  document.getElementById("loginForm").onsubmit = async (e) => {
    e.preventDefault();
    // Demo login
    localStorage.setItem("token", "demo-token");
    window.location.reload();
  };
}