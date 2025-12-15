function SignIn() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (email === "" || password === "") {
        Toastify({
            text: "Please enter email and password",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#ef4444",
            close: true
        }).showToast();
    } else {
        const auth = firebase.auth();
        auth.signInWithEmailAndPassword(email, password)
            .then((userData) => {
                Toastify({
                    text: "Login successful!",
                    duration: 3000,
                    gravity: "top",
                    position: "right",
                    backgroundColor: "#22c55e",
                    close: true
                }).showToast();
                email.value= "";
                password.value= "";
                console.log(userData.user.uid);
                setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 2000);
            })
            .catch((e) => {
                Toastify({
                    text: e.message,
                    duration: 3000,
                    gravity: "top",
                    position: "right",
                    backgroundColor: "#ef4444",
                    close: true
                }).showToast();
            });
    }
}
