document.addEventListener("DOMContentLoaded", function () {
    const achieved = 75; // Example: 75% completed
    const goal = 100; 
    const remaining = goal - achieved;

    // Update text data
    document.getElementById("achievedPercentage").textContent = achieved + "%";
    document.getElementById("remainingPercentage").textContent = remaining + "%";

    // Check interview readiness
    const interviewStatus = achieved >= 80 ? "✅ Ready" : "❌ Not Ready";
    document.getElementById("interviewStatus").textContent = interviewStatus;

    // Create the Pie Chart
    const ctx = document.getElementById("performanceChart").getContext("2d");
    new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Achieved", "Remaining"],
            datasets: [{
                data: [achieved, remaining],
                backgroundColor: ["#4CAF50", "#FF5733"]
            }]
        }
    });
});
