console.log("behavior.js is running");
const phoneElement = document.querySelector(".phone");
const copyPhoneButton = document.querySelector(".copy-phone");

function copyPhone() {
  const phoneText = phoneElement.innerText;
  navigator.clipboard.writeText(phoneText);
}

copyPhoneButton.addEventListener("click", copyPhone);