function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    const users = {
        "srh": { password: "300", page: "page1.html" },
        "gt": { password: "03", page: "page2.html" },
        "rr": { password: "08", page: "page3.html" },
        "rcb": { password: "49", page: "page4.html" }
    };

    if (users[username] && users[username].password === password) {
        window.location.href = users[username].page;
    } else {
        message.innerText = "Invalid Username or Password!";
    }
}