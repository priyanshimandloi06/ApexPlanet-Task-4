function scrollToSection() {
  alert("Welcome to my portfolio!");
}

function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("Please fill all fields!");
    return false;
  }

  alert("Message sent successfully!");
  return true;
}



