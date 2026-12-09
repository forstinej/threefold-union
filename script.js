

// SUPABASE CONNECTION
const SUPABASE_URL = "https://mcpvvqsttplhvyeospuj.supabase.co/rest/v1/                                                   ";
const SUPABASE_ANON_KEY = "sb_publishable_Yp0tRve7fndMSdgiLP9-lg__dsJ_XYC
";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// MEMBER REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async event => {
    event.preventDefault();

    const message = document.getElementById("registerMessage");
    const fullName = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const gender = document.getElementById("registerGender").value;
    const password = document.getElementById("registerPassword").value;

    message.textContent = "Creating your account...";

    try {
      const { error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            gender: gender
          },
          emailRedirectTo: window.location.origin
        }
      });

      if (error) throw error;

      message.textContent =
        "Registration submitted! Please check your email to verify your account.";
      registerForm.reset();

    } catch (error) {
      message.textContent = error.message;
    }
  });
}

// MEMBER LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const message = document.getElementById("loginMessage");
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    message.textContent = "Signing in...";

    try {
      const { error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      message.textContent = "Welcome! You are now signed in.";

    } catch (error) {
      message.textContent = error.message;
    }
  });
}

