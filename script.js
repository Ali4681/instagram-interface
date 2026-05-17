// ── Phone Slideshow ──────────────────────────────────────────────
const screens = document.querySelectorAll(".phone-screen");
let currentScreen = 0;

function nextScreen() {
  screens[currentScreen].classList.remove("active");
  currentScreen = (currentScreen + 1) % screens.length;
  screens[currentScreen].classList.add("active");
}

setInterval(nextScreen, 3000);

// ── Login Button Enable/Disable ───────────────────────────────────
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

function checkInputs() {
  const hasUsername = usernameInput.value.trim().length > 0;
  const hasPassword = passwordInput.value.trim().length > 0;
  loginBtn.disabled = !(hasUsername && hasPassword);
}

usernameInput.addEventListener("input", checkInputs);
passwordInput.addEventListener("input", checkInputs);

// ── Show/Hide Password ────────────────────────────────────────────
const showBtn = document.getElementById("showBtn");

showBtn.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  showBtn.textContent = isPassword ? "Hide" : "Show";
});

// ── Form Submit → NestJS Backend ─────────────────────────────────
const loginForm = document.getElementById("loginForm");
const API_URL = "https://instagram-interface-back.vercel.app/login";

async function handleLogin(e) {
  e.preventDefault();

  loginBtn.textContent = "Logging in…";
  loginBtn.disabled = true;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: usernameInput.value.trim(),
        password: passwordInput.value.trim(),
      }),
    });

    const data = await res.json();

    if (res.ok) {
      loginBtn.textContent = "✓ Done";
      console.log("Saved:", data);
    } else {
      loginBtn.textContent = "Log in";
      alert("Error: " + (data.message || "Something went wrong"));
      checkInputs();
    }
  } catch (err) {
    loginBtn.textContent = "Log in";
    alert("Cannot reach server. Is the backend running?");
    checkInputs();
  }
}

loginForm.addEventListener("submit", (e) => void handleLogin(e));
