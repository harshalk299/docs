// ==================== TripMate Frontend Script ====================

// Backend API URL (change to your deployed backend when live)
let API_URL = "http://localhost:5000/predict";

// ==================== Dark/Light Mode Toggle ====================
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  document.body.classList.toggle("light-theme");
});

// ==================== Lottie Animation Loader ====================
document.addEventListener("DOMContentLoaded", () => {
  if (typeof lottie !== "undefined") {
    lottie.loadAnimation({
      container: document.getElementById("planeAnim"),
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "assets/animations/airplane.json"
    });
  }
});

// ==================== Predict Fare Function ====================
async function predictFare(features) {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(features)
    });
    const data = await res.json();
    return data.predicted_fare;
  } catch (err) {
    console.error("Error connecting to backend:", err);
    alert("⚠️ Backend not reachable!");
  }
}

// ==================== Event Listener for Predict Button ====================
document.getElementById("predict").addEventListener("click", async () => {
  const airline = document.getElementById("airline").value;
  const source = document.getElementById("source")?.value || "Delhi";
  const destination = document.getElementById("destination")?.value || "Mumbai";
  const stops = document.getElementById("stops").value;
  const depTime = document.getElementById("dep").value;
  const arrTime = document.getElementById("arr").value;
  const journeyDate = document.getElementById("journey").value;

  if (!airline || !stops || !depTime || !arrTime || !journeyDate) {
    alert("Please fill in all fields!");
    return;
  }

  // Calculate duration in minutes
  const [dh, dm] = depTime.split(":").map(Number);
  const [ah, am] = arrTime.split(":").map(Number);
  let duration = (ah * 60 + am) - (dh * 60 + dm);
  if (duration < 0) duration += 1440; // handle overnight flights

  const journey = new Date(journeyDate);
  const features = {
    Airline: airline,
    Source: source,
    Destination: destination,
    Total_Stops: stops,
    Duration_mins: duration,
    Journey_day: journey.getDate(),
    Journey_month: journey.getMonth() + 1
  };

  const fareDiv = document.getElementById("fare");
  fareDiv.style.display = "block";
  fareDiv.innerHTML = "🔮 Predicting fare...";

  const price = await predictFare(features);
  if (price) fareDiv.innerHTML = `✈️ Predicted Fare: <b>₹${price.toLocaleString()}</b>`;
});

// ==================== Sample Plotly Chart for Dashboard ====================
document.addEventListener("DOMContentLoaded", () => {
  const chartDiv = document.getElementById("chart");
  if (!chartDiv) return;

  const data = [{
    x: ["IndiGo", "Air India", "SpiceJet", "GoAir"],
    y: [4500, 5200, 4900, 4300],
    type: 'bar',
    marker: { color: 'skyblue' }
  }];

  const layout = {
    title: "Average Fare per Airline",
    plot_bgcolor: document.body.classList.contains("dark-theme") ? "#1e1e1e" : "#fff",
    paper_bgcolor: document.body.classList.contains("dark-theme") ? "#1e1e1e" : "#fff",
    font: { color: document.body.classList.contains("dark-theme") ? "#ddd" : "#333" }
  };

  Plotly.newPlot(chartDiv, data, layout, { responsive: true });
});
