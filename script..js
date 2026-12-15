
const form = document.getElementById("sevaForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const seva = document.getElementById("service").value;

  document.getElementById("message").textContent =
    "Thank you " + name + "! Your " + seva + " enquiry is received in this demo.";

  form.reset();
});
