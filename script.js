// 🔐 Saved username & password (login success varradhuku)
localStorage.setItem("savedUser", "gokul");
localStorage.setItem("savedPass", "gokul123");

function analyze() {

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let response = document.getElementById("response");
    let log = document.getElementById("log");

    // clear old messages
    response.innerHTML = "";
    log.innerHTML = "";

    // 🚨 Suspicious / attack patterns
    let suspiciousPatterns = [
        "'", "--", "OR 1=1", "DROP", "SELECT", "<SCRIPT>"
    ];

    let userUpper = user.toUpperCase();
    let passUpper = pass.toUpperCase();

    let isAttack = suspiciousPatterns.some(pattern =>
        userUpper.includes(pattern) || passUpper.includes(pattern)
    );

    // ⚠️ ATTACK DETECTED (HONEYPOT)
    if (isAttack) {

        alert("⚠ Suspicious activity detected!");

        response.innerHTML = "⚠ Intrusion Detected (Honeypot)";
        response.style.color = "orange";

        log.innerHTML =
            "🚨 Attack detected & logged<br>" +
            "Username: " + user + "<br>" +
            "Password: " + pass;
    }

    // ✅ CORRECT LOGIN (SUCCESS)
    else if (
        user === localStorage.getItem("savedUser") &&
        pass === localStorage.getItem("savedPass")
    ) {

        alert("✅ Login Successful!");

        response.innerHTML = "✅ Login Successful!";
        response.style.color = "#22c55e";
        log.innerHTML = "";
    }

    // ❌ WRONG LOGIN
    else {

        alert("❌ Login failed!");

        response.innerHTML = "❌ Invalid Username or Password";
        response.style.color = "#f87171";
        log.innerHTML = "";
    }
}
