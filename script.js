function analyzeFood() {
  const foodSelect = document.getElementById("foodSelect");
  const foodImage = document.getElementById("foodImage");
  const status = document.getElementById("status");
  const message = document.getElementById("message");
  const loader = document.getElementById("loader");
  const button = document.getElementById("analyzeBtn");

  const riskBarContainer = document.getElementById("riskBarContainer");
  const riskFill = document.getElementById("riskFill");
  riskBarContainer.style.display = "none";
  riskFill.style.width = "0%";

  let food = foodSelect.value;
  if (!food && foodImage.files.length > 0) {
    food = "image";
  }

  if (!food) {
    status.className = "caution";
    status.innerText = "Please select a food or upload an image.";
    message.innerText = "";
    return;
  }

  status.innerText = "";
  message.innerText = "";
  status.className = "";

  loader.style.display = "block";
  button.disabled = true;
  button.innerText = "Analyzing...";

  setTimeout(() => {
    let result = "";
    let reason = "";
    let chemical = "";
    let riskPercent = 0;
    let riskColor = "green";

    if (food === "apple" || food === "banana") {
      result = "SAFE";
      reason = "This food is generally safe to eat when fresh.";
      chemical = "No hazardous compounds detected.";
      riskPercent = 10;
      riskColor = "green";
    } else if (food === "groundnuts") {
      result = "CAUTION";
      reason = "Groundnuts may contain aflatoxins if poorly stored.";
      chemical = "Aflatoxin (toxic fungal metabolite)";
      riskPercent = 50;
      riskColor = "orange";
    } else if (food === "cassava") {
      result = "NOT SAFE";
      reason = "Raw cassava contains cyanogenic glycosides releasing hydrogen cyanide (HCN).";
      chemical = "Hydrogen Cyanide (HCN)";
      riskPercent = 90;
      riskColor = "red";
    } else if (food === "mushroom") {
      result = "NOT SAFE";
      reason = "Some mushrooms contain deadly toxins. Identification is unreliable.";
      chemical = "Amatoxins (α-amanitin)";
      riskPercent = 90;
      riskColor = "red";
    } else if (food === "image") {
      result = "CAUTION";
      reason = "Image uploaded. Future AI vision will identify food type automatically.";
      chemical = "Unknown — requires AI vision analysis.";
      riskPercent = 50;
      riskColor = "orange";
    }

    if (result === "SAFE") {
      status.classList.add("safe");
    } else if (result === "CAUTION") {
      status.classList.add("caution");
    } else {
      status.classList.add("not-safe");
    }

    status.innerText = `Food: ${food.toUpperCase()} | Status: ${result}`;
    message.innerText = `${reason}\nChemical: ${chemical}`;

    riskFill.style.width = `${riskPercent}%`;
    riskFill.style.backgroundColor = riskColor;
    riskBarContainer.style.display = "block";

    loader.style.display = "none";
    button.disabled = false;
    button.innerText = "Analyze Food";
  }, 1500);
}

document.getElementById("foodImage").addEventListener("change", function(event) {
  const preview = document.getElementById("preview");
  const file = event.target.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      preview.src = e.target.result;
      preview.style.display = "block";
    };
    reader.readAsDataURL(file);
  } else {
    preview.src = "";
    preview.style.display = "none";
  }
});
