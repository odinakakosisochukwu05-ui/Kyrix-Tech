/* ==========================================
   KYRIX TECH
   MAIN JAVASCRIPT
========================================== */


document.addEventListener("DOMContentLoaded", () => {


    /* ======================================
       CURRENT YEAR
    ====================================== */

    document.querySelectorAll(".current-year").forEach(element => {

        element.textContent = new Date().getFullYear();

    });



    /* ======================================
       WELCOME PAGE LOADING SCREEN
    ====================================== */

    const loader = document.getElementById("loader");


    if (loader) {

        const hideLoader = () => {

            setTimeout(() => {

                loader.classList.add("hide");

            }, 1800);

        };


        if (document.readyState === "complete") {

            hideLoader();

        } else {

            window.addEventListener("load", hideLoader, { once: true });

        }

    }



    /* ======================================
       WELCOME PAGE LETTER-BY-LETTER TEXT
    ====================================== */

    const welcomeText = document.getElementById("welcomeText");


    if (welcomeText) {

        const textToType = "Welcome to Kyrix Tech";

        let index = 0;


        function typeWelcome() {

            if (index < textToType.length) {

                welcomeText.textContent += textToType.charAt(index);

                index++;

                setTimeout(typeWelcome, 120);

            }

        }


        setTimeout(() => {

            typeWelcome();

        }, 2300);

    }



    /* ======================================
       HERO TYPING ANIMATION
    ====================================== */

    const heroTyping = document.getElementById("heroTyping");


    if (heroTyping) {

        const words = [

            "modern websites.",

            "interactive experiences.",

            "responsive interfaces.",

            "digital solutions."

        ];


        let wordIndex = 0;

        let characterIndex = 0;

        let deleting = false;


        function typeHero() {

            const currentWord = words[wordIndex];


            if (!deleting) {

                heroTyping.textContent =
                    currentWord.substring(0, characterIndex + 1);

                characterIndex++;


                if (characterIndex === currentWord.length) {

                    deleting = true;

                    setTimeout(typeHero, 1500);

                    return;

                }

            } else {

                heroTyping.textContent =
                    currentWord.substring(0, characterIndex - 1);

                characterIndex--;


                if (characterIndex === 0) {

                    deleting = false;

                    wordIndex = (wordIndex + 1) % words.length;

                }

            }


            const speed = deleting ? 45 : 85;

            setTimeout(typeHero, speed);

        }


        typeHero();

    }



    /* ======================================
       MOBILE NAVIGATION
    ====================================== */

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.getElementById("navLinks");


    if (menuToggle && navLinks) {


        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });



        document.querySelectorAll(".nav-link").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("open");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });



        document.addEventListener("click", event => {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {

                navLinks.classList.remove("open");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }



    /* ======================================
       HEADER SCROLL EFFECT
    ====================================== */

    const header = document.getElementById("siteHeader");


    window.addEventListener("scroll", () => {

        if (!header) return;


        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });



    /* ======================================
       SCROLL PROGRESS INDICATOR
    ====================================== */

    const scrollProgress = document.getElementById("scrollProgress");


    window.addEventListener("scroll", () => {

        if (!scrollProgress) return;


        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight - window.innerHeight;


        const progress = documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;


        scrollProgress.style.width = progress + "%";

    });



    /* ======================================
       SCROLL REVEAL ANIMATIONS
    ====================================== */

    const revealElements = document.querySelectorAll(".reveal");


    if ("IntersectionObserver" in window) {


        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }



    /* ======================================
       ACTIVE NAVIGATION ON SCROLL
    ====================================== */

    const sections = document.querySelectorAll("main section[id]");

    const navigationLinks = document.querySelectorAll(".nav-link");


    if ("IntersectionObserver" in window) {


        const sectionObserver = new IntersectionObserver(entries => {


            entries.forEach(entry => {


                if (entry.isIntersecting) {


                    const sectionId = entry.target.getAttribute("id");


                    navigationLinks.forEach(link => {


                        link.classList.remove("active");


                        if (
                            link.getAttribute("href") === "#" + sectionId
                        ) {

                            link.classList.add("active");

                        }

                    });

                }

            });


        }, {

            threshold: 0.35

        });


        sections.forEach(section => {

            sectionObserver.observe(section);

        });

    }



    /* ======================================
       CONTACT FORM
    ====================================== */

    const contactForm = document.getElementById("contactForm");


    if (contactForm) {


        contactForm.addEventListener("submit", event => {


            event.preventDefault();


            const name = document.getElementById("contactName").value.trim();

            const email = document.getElementById("contactEmail").value.trim();

            const subject = document.getElementById("contactSubject").value.trim();

            const message = document.getElementById("contactMessage").value.trim();



            if (!name || !email || !subject || !message) {

                alert("Please complete all fields.");

                return;

            }



            const emailSubject = encodeURIComponent(subject);


            const emailBody = encodeURIComponent(

                "Hello Kyrix Tech,\n\n" +

                message +

                "\n\nFrom: " + name +

                "\nEmail: " + email

            );



            const mailtoLink =

                "mailto:techkyrix@gmail.com" +

                "?subject=" + emailSubject +

                "&body=" + emailBody;



            window.location.href = mailtoLink;


            contactForm.reset();


        });

    }



    /* ======================================
       CUSTOM CURSOR
    ====================================== */

    const customCursor = document.getElementById("customCursor");


    if (

        customCursor &&

        window.matchMedia("(hover: hover) and (pointer: fine)").matches

    ) {


        customCursor.style.display = "block";


        document.addEventListener("mousemove", event => {

            customCursor.style.left = event.clientX + "px";

            customCursor.style.top = event.clientY + "px";

        });



        const interactiveElements = document.querySelectorAll(

            "a, button, input, textarea, .service-card, .skill-item"

        );


        interactiveElements.forEach(element => {


            element.addEventListener("mouseenter", () => {

                customCursor.classList.add("hovering");

            });


            element.addEventListener("mouseleave", () => {

                customCursor.classList.remove("hovering");

            });


        });

    }



});