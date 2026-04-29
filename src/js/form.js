export function initQueryForm() {
  const form = document.getElementById("queryForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const destination = document.getElementById("destination");
    const travelDate = document.getElementById("travelDate");
    const message = document.getElementById("message");

    clearErrors();

    // Name Validation
    if (fullName.value.trim() === "") {
      showError("nameError", "Full name is required");
      isValid = false;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
      showError("emailError", "Email is required");
      isValid = false;
    } else if (!emailRegex.test(email.value)) {
      showError("emailError", "Enter valid email");
      isValid = false;
    }

    // Destination
    if (destination.value.trim() === "") {
      showError("destinationError", "Destination is required");
      isValid = false;
    }

    // Date
    if (travelDate.value.trim() === "") {
      showError("dateError", "Travel date is required");
      isValid = false;
    }

    // Message
    if (message.value.trim().length < 10) {
      showError("messageError", "Minimum 10 characters required");
      isValid = false;
    }

    if (isValid) {
      document.getElementById("successMessage").classList.remove("hidden");

      form.reset();

      setTimeout(() => {
        document.getElementById("successMessage").classList.add("hidden");
      }, 3000);
    }
  });

  function showError(id, msg) {
    const el = document.getElementById(id);
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function clearErrors() {
    document.querySelectorAll("#queryForm p.text-red-500").forEach((el) => {
      el.classList.add("hidden");
      el.textContent = "";
    });
  }
}

export function initSubscribeForm() {
  const form = document.getElementById("subscribeForm");
  const emailInput = document.getElementById("subscribeEmail");
  const msg = document.getElementById("formMessage");

  console.log(form);
  console.log(emailInput);
  console.log(msg);

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    console.log("Submit fired");

    const email = emailInput.value.trim();

    if (email === "") {
      // msg.textContent = "Email is required";
      // msg.className = "text-sm mt-2 text-red-500";
      alert("Enter your email...");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      msg.textContent = "Invalid email address";
      msg.className = "text-sm mt-2 text-red-500";
      return;
    }

    alert("Subscribed successfully!");
  });
}
