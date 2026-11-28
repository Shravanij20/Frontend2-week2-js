const email = document.getElementById("email");
const password = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const success = document.getElementById("successMsg");
const signupForm = document.getElementById("signupForm");

let isEmailValid = false;
let isPasswordValid = false;

function validateEmail() {
    const value = email.value.trim();

    if (value.length > 3 && value.includes("@") && value.includes(".")) {
        emailError.style.display = "none";
        isEmailValid = true;
    }else {
        emailError.style.display = "block";
        isEmailValid = false;
    }
    updateStatus();
}

function validatePassword(){
    const value = password.value;

    if (value.length > 8){
        passwordError.style.display = "none";
        isPasswordValid = true;
    }else{
        passwordError.style.display = "block";
        isPasswordValid = false;
    }
    updateStatus();
}

function updateStatus(){
    if (isEmailValid && isPasswordValid) {
        success.style.display = "block";
    }else{
        successMsg.style.display = "none";
    }
}

function handleSubmit() {
  if (!isEmailValid || !isPasswordValid) {
    alert("Please enter a valid email and password first.");
    return;
  }

  if (confirm("Are you sure you want to submit?")) {
    alert("Successful signup!");
  } else {
    // Reloading the page automatically clears all inputs and resets errors!
    location.reload();
  }
}

