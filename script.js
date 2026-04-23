function registerEvent(eventName) {
    document.getElementById("eventName").value = eventName;
    window.location.href = "#register";
}

document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let event = document.getElementById("eventName").value;

    if(name && email && event) {
        alert("✅ Registered Successfully for " + event);
        document.getElementById("regForm").reset();
    } else {
        alert("❌ Please fill all fields");
    }
});