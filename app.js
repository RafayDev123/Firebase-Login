function SignUp() {
    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
        Toastify({
            text: "Please enter email and password",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#ef4444",
            close: true
        }).showToast();
        return;
    }

    const auth = firebase.auth();
    auth.createUserWithEmailAndPassword(email, password)
        .then((userData) => {

            // clear inputs
            document.getElementById("email").value = "";
            document.getElementById("password").value = "";

            Toastify({
                text: "Account created successfully!",
                duration: 2000,
                gravity: "top",
                position: "right",
                backgroundColor: "#22c55e",
                close: true
            }).showToast();

            // redirect to dashboard
            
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
