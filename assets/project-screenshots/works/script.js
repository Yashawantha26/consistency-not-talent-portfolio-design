/* =================================
   Yashawantha H M Portfolio
================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* Current year */
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* Smooth navigation */
    const navigationLinks =
        document.querySelectorAll('a[href^="#"]');

    navigationLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId =
                link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    /* Navbar shadow */
    const navbar =
        document.querySelector(".navbar");

    if (navbar) {

        const updateNavbar = () => {

            if (window.scrollY > 30) {
                navbar.style.boxShadow =
                    "0 10px 35px rgba(0, 0, 0, 0.3)";
            } else {
                navbar.style.boxShadow = "none";
            }

        };

        window.addEventListener(
            "scroll",
            updateNavbar
        );

        updateNavbar();
    }


    /* Profile image error handling */
    const profileImage =
        document.querySelector(".profile-image img");

    if (profileImage) {

        profileImage.addEventListener(
            "error",
            () => {
                console.warn(
                    "Profile image could not be loaded."
                );
            }
        );

    }

});