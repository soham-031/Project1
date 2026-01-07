function showMessage() {
    alert("Welcome to Online Classes!");
}

function submitForm() {
    const name = document.getElementById("name").value;
    document.getElementById("formMessage").innerText =
        "Thank you, " + name + "! We will contact you soon.";
    return false; // prevents page refresh
}

