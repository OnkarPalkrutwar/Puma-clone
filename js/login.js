$(document).ready(function () {
    let toastTimeout;

    function showToast(message, duration = 5000) {
        clearTimeout(toastTimeout);
        const toast = $("#toastNotification");
        toast.text(message).stop(true, true).css("display", "block").fadeIn(300);

        toastTimeout = setTimeout(function () {
            toast.fadeOut(400);
        }, duration);
    }

    $(document).on("input", ".phone-box input", function () {
        this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10);
    });

    $(document).on("click", ".switch-view", function (e) {
        e.preventDefault();
        const targetView = $(this).data("view");
        $(".login-view").addClass("d-none");
        $("#" + targetView).removeClass("d-none");
    });

    $(document).on("click", ".toggle-password", function () {
        const passwordInput = $(this).siblings("input");
        const type = passwordInput.attr("type") === "password" ? "text" : "password";
        passwordInput.attr("type", type);
        $(this).toggleClass("bi-eye bi-eye-slash");
    });

    $(document).on("click", ".open-forgot-modal", function (e) {
        e.preventDefault();
        $("#forgotSuccessMsg").hide().text("");
        $("#forgotEmailInput").val("");
        $("#forgotPasswordModal").addClass("active").fadeIn(200);
    });

    $(document).on("click", "#closeForgotModal, #forgotPasswordOverlay", function (e) {
        e.preventDefault();
        $("#forgotPasswordModal").removeClass("active").fadeOut(200);
        $("#forgotSuccessMsg").hide().text("");
    });

    $(document).on("click", "#view-otp .btn-puma-primary", function (e) {
        e.preventDefault();
        const phoneVal = $("#phone").val().trim();

        if (!/^\d{10}$/.test(phoneVal)) {
            showToast("Please enter a valid 10-digit mobile number", 5000);
            return;
        }

        const otp = Math.floor(100000 + Math.random() * 900000);
        showToast("Your OTP is: " + otp, 5000);
    });

    $(document).on("click", "#submitForgotBtn", function (e) {
        e.preventDefault();
        const emailVal = $("#forgotEmailInput").val().trim();

        if (emailVal === "") {
            $("#forgotSuccessMsg")
                .css({ "color": "#dc3545", "display": "block" })
                .text("Please enter your email address")
                .show();
            return;
        }

        $("#forgotSuccessMsg")
            .css({ "color": "#198754", "display": "block" })
            .text("Email sent successfully")
            .show();

        showToast("Email sent successfully", 5000);
    });
});
