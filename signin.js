
  document.getElementById("button-sign").addEventListener("click", function (event) {
    event.preventDefault();

    const username = document.querySelector("input[type='text']").value.trim();
    const emailEnter = document.querySelector("input[type='email']").value.trim();
    const passwords = document.querySelector("input[type='password']").value;
    const phoneNumber = document.querySelectorAll("input[type='text']")[1].value.trim(); // second text input (phone)

 
    document.querySelectorAll(".error-msg").forEach(el => el.remove());

    let valid = true;

    function showError(input, message) {
      const error = document.createElement("p");
      error.textContent = message;
      error.style.color = "red";
      error.classList.add("error-msg");
      error.style.margin = "0 0 5px 0";
      input.insertAdjacentElement("afterend", error);
      valid = false;
    }

    // Username validation
    if (username === "") {
      showError(document.querySelector("input[type='text']"), "Please enter your name");
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailEnter)) {
      showError(document.querySelector("input[type='email']"), "Enter a valid email address");
    }

    // Password validation
    const passwordInput = document.querySelector("input[type='password']");
    if (passwords === "") {
      showError(passwordInput, "Please enter a password");
    } else if (passwords.length < 8) {
      showError(passwordInput, "Password must contain at least 8 characters");
    } else if (!/[a-z]/.test(passwords)) {
      showError(passwordInput, "Password must contain at least one lowercase letter");
    } else if (!/[A-Z]/.test(passwords)) {
      showError(passwordInput, "Password must contain at least one uppercase letter");
    } else if (!/[0-9]/.test(passwords)) {
      showError(passwordInput, "Password must contain at least one digit");
    } else if (!/[!@#$%^&*(),.?\":{}|<>]/.test(passwords)) {
      showError(passwordInput, "Password must contain at least one special character");
    }

    // Phone validation
    const phonePattern = /^[0-9]{10}$/;
    const phoneInput = document.querySelectorAll("input[type='text']")[1];
    if (!phonePattern.test(phoneNumber)) {
      showError(phoneInput, "Enter a valid 10-digit phone number");
    }

  
    if (valid) {
      
      //document.querySelector("form").submit();
    
let users=JSON.parse(localStorage.getItem("users")) || [];


    let newUsers={
      username,
      emailEnter,
      passwords,
      phoneNumber
    }
    users.push(newUsers);
    localStorage.setItem("users",JSON.stringify(users));
    alert("Account created successfully");
    window.location.href="index.html";
  }
  });



