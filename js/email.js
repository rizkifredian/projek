document.addEventListener("DOMContentLoaded", function () {
    emailjs.init("pdoDfQ0e3iQxQX_Nm"); // Ganti dengan Public Key dari EmailJS

    document.querySelector(".site-form").addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.querySelector('input[name="user_name"]').value.trim();
        let email = document.querySelector('input[name="user_email"]').value.trim();
        let phone = document.querySelector('input[name="phone"]').value.trim();
        let message = document.querySelector('textarea[name="message"]').value.trim();

        if (!name || !email || !phone || !message) {
            alert("Harap isi semua bidang sebelum mengirim.");
            return;
        }

        let templateParams = {
            user_name: name,
            user_email: email,
            user_phone: phone,
            message: message
        };

        emailjs.send("service_talgkeo", "template_5dtfunf", templateParams)
            .then(response => {
                alert("Pesan berhasil dikirim!");
                document.querySelector(".site-form").reset();
            }, error => {
                alert("Gagal mengirim pesan. Coba lagi nanti.");
                console.error("Error:", error);
            });
    });
});