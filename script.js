/* =========================================
   LOGIN ELEMENTS
========================================= */

const loginBox =
    document.getElementById("loginBox");

const registerBox =
    document.getElementById("registerBox");

const createAccount =
    document.getElementById("createAccount");

const backToLogin =
    document.getElementById("backToLogin");


/* =========================================
   LOGIN
========================================= */

const loginForm =
    document.getElementById("loginForm");

const username =
    document.getElementById("username");

const password =
    document.getElementById("password");

const loginMessage =
    document.getElementById("loginMessage");

const passwordIcon =
    document.getElementById("passwordIcon");


/* =========================================
   REGISTER
========================================= */

const registerForm =
    document.getElementById("registerForm");

const registerMessage =
    document.getElementById("registerMessage");

const fullName =
    document.getElementById("fullName");

const registerUsername =
    document.getElementById("registerUsername");

const email =
    document.getElementById("email");

const phone =
    document.getElementById("phone");

const dob =
    document.getElementById("dob");

const gender =
    document.getElementById("gender");

const country =
    document.getElementById("country");

const registerPassword =
    document.getElementById("registerPassword");

const confirmPassword =
    document.getElementById("confirmPassword");

const terms =
    document.getElementById("terms");

const registerPasswordIcon =
    document.getElementById(
        "registerPasswordIcon"
    );


/* =========================================
   CREATE ACCOUNT CLICK
========================================= */

createAccount.addEventListener(
    "click",
    function (event) {

        event.preventDefault();

        loginBox.style.display = "none";

        registerBox.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


/* =========================================
   BACK TO LOGIN
========================================= */

backToLogin.addEventListener(
    "click",
    function (event) {

        event.preventDefault();

        registerBox.style.display = "none";

        loginBox.style.display = "block";

    }
);


/* =========================================
   LOGIN PASSWORD SHOW / HIDE
========================================= */

passwordIcon.addEventListener(
    "click",
    function () {

        if (password.type === "password") {

            password.type = "text";

            passwordIcon.className =
                "ri-eye-line";

        } else {

            password.type = "password";

            passwordIcon.className =
                "ri-lock-line";

        }

    }
);


/* =========================================
   REGISTER PASSWORD SHOW / HIDE
========================================= */

registerPasswordIcon.addEventListener(
    "click",
    function () {

        if (
            registerPassword.type ===
            "password"
        ) {

            registerPassword.type =
                "text";

            registerPasswordIcon.className =
                "ri-eye-off-line eye";

        } else {

            registerPassword.type =
                "password";

            registerPasswordIcon.className =
                "ri-eye-line eye";

        }

    }
);


/* =========================================
   LOGIN FORM
========================================= */
   
/* =========================================
   SUCCESS POPUP
========================================= */

const successPopup =
    document.getElementById("successPopup");

const closePopup =
    document.getElementById("closePopup");


/* =========================================
   LOGIN FORM
========================================= */

loginForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        loginMessage.textContent = "";


        /* Check username */

        if (username.value.trim() === "") {

            loginMessage.textContent =
                "Please enter your username.";

            loginMessage.style.color =
                "#ff5757";

            username.focus();

            return;

        }


        /* Check password */

        if (password.value.trim() === "") {

            loginMessage.textContent =
                "Please enter your password.";

            loginMessage.style.color =
                "#ff5757";

            password.focus();

            return;

        }


        /* =================================
           LOGIN SUCCESS
        ================================= */

        const loginButton =
            document.querySelector(
                ".login-btn"
            );


        /* Change button */

        loginButton.textContent =
            "Login Successful ✓";

        loginButton.classList.add(
            "success"
        );


        /* Show popup */

        successPopup.classList.add(
            "show"
        );


        /* Automatically hide popup */

        setTimeout(function () {

            successPopup.classList.remove(
                "show"
            );

        }, 4000);

    }
);


/* =========================================
   CLOSE POPUP
========================================= */

closePopup.addEventListener(
    "click",
    function () {

        successPopup.classList.remove(
            "show"
        );

    }
);


/* =========================================
   REGISTER FORM
========================================= */

registerForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        registerMessage.textContent = "";


        /* Full Name */

        if (fullName.value.trim() === "") {

            showError(
                "Please enter your full name.",
                fullName
            );

            return;
        }


        /* Username */

        if (
            registerUsername.value.trim() === ""
        ) {

            showError(
                "Please create a username.",
                registerUsername
            );

            return;
        }


        /* Email */

        if (email.value.trim() === "") {

            showError(
                "Please enter your email.",
                email
            );

            return;
        }


        /* Phone */

        if (phone.value.trim() === "") {

            showError(
                "Please enter your phone number.",
                phone
            );

            return;
        }


        /* DOB */

        if (dob.value === "") {

            showError(
                "Please select your date of birth.",
                dob
            );

            return;
        }


        /* Gender */

        if (gender.value === "") {

            showError(
                "Please select your gender.",
                gender
            );

            return;
        }


        /* Country */

        if (country.value === "") {

            showError(
                "Please select your country.",
                country
            );

            return;
        }


        /* Password */

        if (
            registerPassword.value.length < 6
        ) {

            showError(
                "Password must contain at least 6 characters.",
                registerPassword
            );

            return;
        }


        /* Confirm Password */

        if (
            registerPassword.value !==
            confirmPassword.value
        ) {

            showError(
                "Passwords do not match.",
                confirmPassword
            );

            return;
        }


        /* Terms */

        if (!terms.checked) {

            registerMessage.textContent =
                "Please accept the Terms & Conditions.";

            registerMessage.style.color =
                "#ff5757";

            return;
        }


        /* SUCCESS */

        registerMessage.textContent =
            "Account created successfully ✓";

        registerMessage.style.color =
            "#20e58a";


        const registerButton =
            document.querySelector(
                ".register-btn"
            );


        registerButton.innerHTML =
            "Account Created ✓";


        registerButton.style.background =
            "linear-gradient(90deg,#00c878,#20e58a)";


        /* Save basic profile */

        localStorage.setItem(
            "username",
            registerUsername.value
        );

        localStorage.setItem(
            "fullName",
            fullName.value
        );

        localStorage.setItem(
            "email",
            email.value
        );

    }
);


/* =========================================
   ERROR FUNCTION
========================================= */

function showError(text, element) {

    registerMessage.textContent =
        text;

    registerMessage.style.color =
        "#ff5757";

    element.focus();

}