const container = document.getElementById("carteContainer");
const data = JSON.parse(localStorage.getItem("carRegistrationData"));

if (!data) {
  container.innerHTML = "<h3>No registration data found. Please return to the form.</h3>";
} else {
  container.innerHTML = `
    <div class="carte">
      <h2>OFFICIAL CARTE GRISE</h2>
      <hr>
      <h3>Owner Information</h3>
      <p><strong>Name:</strong> ${data.ownerFirstName} ${data.ownerLastName}</p>
      <p><strong>ID:</strong> ${data.ownerIdentity}</p>
      <p><strong>Email:</strong> ${data.ownerEmail}</p>

      <hr>
      <h3>Vehicle Information</h3>
      <p><strong>Make:</strong> ${data.vehicleMake} | <strong>Model:</strong> ${data.vehicleModel}</p>
      <p><strong>Type:</strong> ${data.vehicleType} | <strong>Year:</strong> ${data.vehicleYear}</p>
      <p><strong>Color:</strong> ${data.vehicleColor} | <strong>Engine:</strong> ${data.engineType}</p>
      <p><strong>VIN:</strong> ${data.vin}</p>

      <hr>
      <div style="display:flex; justify-content: space-between; align-items: center;">
        <div>
           <p><strong>Plate Number:</strong></p>
           <h2 style="color:#1f2a44; margin:0;">${data.plate}</h2>
        </div>
        <p class="valid">VALID</p>
      </div>
    </div>
  `;
}