const registrationForm = document.getElementById("carForm");
const plateInput = document.getElementById("plate");
const platePattern = /^\d{3}\sTN\s\d{4}$/;

// AUTO FORMAT PLATE (123 TN 4567)
plateInput.addEventListener("input", function () {
  let value = plateInput.value.toUpperCase().replace(/\s+/g, "");
  value = value.replace(/[^0-9TN]/g, "");

  let firstPart = value.substring(0, 3).replace(/[^0-9]/g, "");
  let secondPart = value.substring(3).replace(/[^0-9]/g, "");

  if (value.includes("TN")) {
    let split = value.split("TN");
    firstPart = split[0].replace(/[^0-9]/g, "").substring(0, 3);
    secondPart = split[1].replace(/[^0-9]/g, "").substring(0, 4);
  }

  let formatted = "";
  if (firstPart.length > 0) formatted += firstPart;
  if (firstPart.length === 3) formatted += " TN";
  if (secondPart.length > 0) formatted += " " + secondPart;

  plateInput.value = formatted.substring(0, 11).trim();
});

// FORM SUBMIT
registrationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const plate = document.getElementById("plate").value.trim().toUpperCase();

  if (!platePattern.test(plate)) {
    alert("Invalid plate format: 123 TN 4567");
    return;
  }

  const registrationData = {
    ownerFirstName: document.getElementById("owner").value.trim(),
    ownerLastName: document.getElementById("ownerLastName").value.trim(),
    ownerIdentity: document.getElementById("ownerID").value.trim(),
    ownerEmail: document.getElementById("ownerEmail").value.trim(),
    vehicleMake: document.getElementById("carMake").value.trim(),
    vehicleModel: document.getElementById("carModel").value.trim(),
    vehicleType: document.getElementById("carType").value,
    vehicleYear: document.getElementById("year").value,
    vehicleColor: document.getElementById("color").value.trim(),
    vin: document.getElementById("vin").value.trim(),
    engineType: document.getElementById("engineType").value,
    plate: plate
  };

  localStorage.setItem("carRegistrationData", JSON.stringify(registrationData));
  window.location.href = "carte.html";
});