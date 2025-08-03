document.getElementById("loginForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const response = await fetch("https://your-backend-url.com/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password })
  });

  const result = await response.json();
  if (result.success) {
    alert("Login Successful!");
    window.location.href = "/dashboard.html";
  } else {
    alert("Login failed: " + result.message);
  }
});
