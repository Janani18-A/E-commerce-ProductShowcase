
document.getElementById("login-button").addEventListener("click", function (event) {
  event.preventDefault(); 

  const emailInput = document.querySelector("input[type='email']");
  const phoneInput = document.querySelector("input[type='tel']");
  const passwordInput = document.querySelector("input[type='password']");

  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();
  const password = passwordInput.value;


  document.querySelectorAll(".error-msg").forEach(el => el.remove());

  let valid = true;

  function showError(input, message) {
    const error = document.createElement("p");
    error.textContent = message;
    error.style.color = "red";
    error.classList.add("error-msg");
    error.style.fontSize = "14px";
    error.style.margin = "0 0 5px 0";
    input.insertAdjacentElement("afterend", error);
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[0-9]{10}$/;

  if (email === "" && phone === "") {
  
    showError(emailInput, "Enter email & password OR phone number");
    showError(phoneInput, "Enter phone number OR email & password");
  } 
  else if (email !== "") {
    // Email login mode 
    if (!emailPattern.test(email)) {
      showError(emailInput, "Enter a valid email address");
    }
    if (password === "") {
      showError(passwordInput, "Please enter a password");
    } else if (password.length < 8) {
      showError(passwordInput, "Password must have at least 8 characters");
    }
  } 
  else if (phone !== "") {
    // Phone login mode 
    if (!phonePattern.test(phone)) {
      showError(phoneInput, "Enter a valid 10-digit phone number");
    }
  }

 

  if (valid) {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let matchedUser = users.find(user => {
      if (email !== "") {
        return user.emailEnter === email && user.passwords === password;
      } else if (phone !== "") {
        return user.phoneNumber === phone;
      }
    });

    if (matchedUser) {
      alert(`Welcome back, ${matchedUser.username} ✅`);
   
      localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));

     
      window.location.href = "index.html"; 
    } else {
      showError(passwordInput, "Invalid email/phone or password");
    }
  }
  
});


