// ----------------------------
// Theme handling
// ----------------------------
function toggleTheme() {
    const currentTheme = document.body.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.body.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
}

window.onload = () => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.body.setAttribute("data-theme", savedTheme);
};

// ----------------------------
// Prediction
// ----------------------------
async function predict() {
    const payload = {
        "Age": Number(age.value),
        "Experience": Number(experience.value),
        "Income": Number(income.value),
        "Family": Number(family.value),
        "CCAvg": Number(ccavg.value),
        "Education": Number(education.value),
        "Mortgage": Number(mortgage.value),
        "Securities Account": Number(securities.value),
        "CD Account": Number(cd.value),
        "Online": Number(online.value),
        "CreditCard": Number(creditcard.value)
    };

    const res = await fetch("/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    const data = await res.json();

    document.getElementById("result").innerText =
        `Decision: ${data.decision} | Probability: ${(data.probability * 100).toFixed(2)}%`;
}

async function predict_keras() {
    const payload = {
        "Age": Number(age.value),
        "Experience": Number(experience.value),
        "Income": Number(income.value),
        "Family": Number(family.value),
        "CCAvg": Number(ccavg.value),
        "Education": Number(education.value),
        "Mortgage": Number(mortgage.value),
        "Securities Account": Number(securities.value),
        "CD Account": Number(cd.value),
        "Online": Number(online.value),
        "CreditCard": Number(creditcard.value)
    };

    const res = await fetch("/predict_keras", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    const data = await res.json();

    document.getElementById("result").innerText =
        `K-Decision: ${data.decision} | K-Probability: ${(data.probability * 100).toFixed(2)}%`;
}

// ----------------------------
// Clear form
// ----------------------------
function clearForm() {
    document.querySelectorAll("input").forEach(i => i.value = "");
    document.querySelectorAll("select").forEach(s => s.selectedIndex = 0);
    document.getElementById("result").innerText = "";
}
