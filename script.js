/* =========================================================
   PORTFOLIO JAVASCRIPT
   Jai Krishna Senthil
========================================================= */


/* =========================================================
   PRELOADER
========================================================= */

window.addEventListener("load", function() {

    const preloader =
        document.getElementById("preloader");

    setTimeout(() => {

        preloader.classList.add("hide");

        document.body.classList.remove("no-scroll");

    }, 700);

});


document.body.classList.add("no-scroll");


/* =========================================================
 NAVBAR
========================================================= */

const navbar =
    document.getElementById("navbar");


function updateNavbar() {

    if (window.scrollY > 30) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    updateNavbar, { passive: true }
);


updateNavbar();


/* =========================================================
 MOBILE MENU
========================================================= */

const menuButton =
    document.getElementById("menuButton");

const navMenu =
    document.getElementById("navMenu");


menuButton.addEventListener(
    "click",
    () => {

        navMenu.classList.toggle("open");

    }
);


const navLinks =
    document.querySelectorAll(".nav-link");


navLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            navMenu.classList.remove("open");

        }
    );

});


/* =========================================================
 TYPING EFFECT
========================================================= */

const typingElement =
    document.getElementById("typingText");


const typingWords = [

    "UI/UX Designer",

    "Frontend Developer",

    "AI Enthusiast",

    "Engineering Student",

    "Creative Problem Solver"

];


let wordIndex = 0;

let charIndex = 0;

let deleting = false;


function typeEffect() {

    const currentWord =
        typingWords[wordIndex];


    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(
                0,
                charIndex + 1
            );

        charIndex++;


        if (
            charIndex ===
            currentWord.length
        ) {

            deleting = true;

            setTimeout(
                typeEffect,
                1400
            );

            return;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(
                0,
                charIndex - 1
            );

        charIndex--;


        if (charIndex === 0) {

            deleting = false;

            wordIndex =
                (wordIndex + 1) %
                typingWords.length;

        }

    }


    const speed =
        deleting ? 45 : 85;


    setTimeout(
        typeEffect,
        speed
    );

}


typeEffect();


/* =========================================================
 PROJECT FILTER
========================================================= */

const filterButtons =
    document.querySelectorAll(".filter");


const projectCards =
    document.querySelectorAll(".project-card");


filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            filterButtons.forEach(
                item =>
                item.classList.remove(
                    "active"
                )
            );


            button.classList.add("active");


            const filter =
                button.dataset.filter;


            projectCards.forEach(card => {

                const categories =
                    card.dataset.category;


                if (
                    filter === "all" ||
                    categories.includes(filter)
                ) {

                    card.classList.remove(
                        "hidden"
                    );

                } else {

                    card.classList.add(
                        "hidden"
                    );

                }

            });

        }
    );

});


/* =========================================================
 ACTIVE NAVIGATION
========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navigationLinks =
    document.querySelectorAll(
        ".nav-link"
    );


function updateActiveNavigation() {

    let currentSection = "";


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 180;


        const sectionHeight =
            section.offsetHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");


        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation, { passive: true }
);


/* =========================================================
 SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".skill-card, .project-card, .timeline-item, .service-item, .process-card, .about-content, .about-side, .section-heading, .contact-box"
    );


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "revealed"
                    );

                }

            });

        }, {
            threshold: 0.1
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
 ADD REVEAL CSS DYNAMICALLY
========================================================= */

const revealStyle =
    document.createElement("style");


revealStyle.textContent = `

  .skill-card,
  .project-card,
  .timeline-item,
  .service-item,
  .process-card,
  .about-content,
  .about-side,
  .section-heading,
  .contact-box {

      opacity: 0;

      transform:
          translateY(25px);

      transition:
          opacity .8s ease,
          transform .8s ease;

  }


  .revealed {

      opacity: 1 !important;

      transform:
          translateY(0) !important;

  }

`;


document.head.appendChild(
    revealStyle
);


/* =========================================================
 BACK TO TOP
========================================================= */

const backTop =
    document.getElementById("backTop");


function updateBackTop() {

    if (window.scrollY > 600) {

        backTop.classList.add("show");

    } else {

        backTop.classList.remove("show");

    }

}


window.addEventListener(
    "scroll",
    updateBackTop, { passive: true }
);


backTop.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


/* =========================================================
 CONTACT FORM
========================================================= */

const contactForm =
    document.getElementById(
        "contactForm"
    );


const formMessage =
    document.getElementById(
        "formMessage"
    );


contactForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document.getElementById(
                "name"
            ).value.trim();


        const email =
            document.getElementById(
                "email"
            ).value.trim();


        const message =
            document.getElementById(
                "message"
            ).value.trim();


        if (!name ||
            !email ||
            !message
        ) {

            formMessage.textContent =
                "Please complete all fields.";

            return;

        }


        formMessage.textContent =
            `Thanks ${name}! Your message is ready to be connected to an email service.`;


        contactForm.reset();

    }
);


/* =========================================================
 CURRENT YEAR
========================================================= */

const yearElement =
    document.getElementById("year");


yearElement.textContent =
    new Date().getFullYear();


/* =========================================================
 CUSTOM CURSOR
========================================================= */

const cursorDot =
    document.querySelector(
        ".cursor-dot"
    );


const cursorOutline =
    document.querySelector(
        ".cursor-outline"
    );


let mouseX = 0;

let mouseY = 0;

let outlineX = 0;

let outlineY = 0;


document.addEventListener(
    "mousemove",
    event => {

        mouseX = event.clientX;

        mouseY = event.clientY;


        cursorDot.style.left =
            `${mouseX}px`;

        cursorDot.style.top =
            `${mouseY}px`;

    }
);


function animateCursor() {

    outlineX +=
        (mouseX - outlineX) *
        0.15;


    outlineY +=
        (mouseY - outlineY) *
        0.15;


    cursorOutline.style.left =
        `${outlineX}px`;

    cursorOutline.style.top =
        `${outlineY}px`;


    requestAnimationFrame(
        animateCursor
    );

}


animateCursor();


/* =========================================================
 CURSOR HOVER EFFECT
========================================================= */

const interactiveElements =
    document.querySelectorAll(
        "a, button, input, textarea"
    );


interactiveElements.forEach(element => {

    element.addEventListener(
        "mouseenter",
        () => {

            cursorOutline.style.width =
                "50px";

            cursorOutline.style.height =
                "50px";

        }
    );


    element.addEventListener(
        "mouseleave",
        () => {

            cursorOutline.style.width =
                "35px";

            cursorOutline.style.height =
                "35px";

        }
    );

});


/* =========================================================
 SMOOTH ANCHOR SCROLL
========================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(event) {

            const targetId =
                this.getAttribute(
                    "href"
                );


            if (
                targetId === "#"
            ) {

                event.preventDefault();

                return;

            }


            const target =
                document.querySelector(
                    targetId
                );


            if (!target) {

                return;

            }


            event.preventDefault();


            const offset =
                75;


            const targetPosition =
                target.offsetTop -
                offset;


            window.scrollTo({

                top: targetPosition,

                behavior: "smooth"

            });

        }
    );

});


/* =========================================================
 PROJECT CARD MICRO INTERACTION
========================================================= */

projectCards.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            if (
                window.innerWidth < 900
            ) {

                return;

            }


            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;


            const y =
                event.clientY -
                rect.top;


            const centerX =
                rect.width / 2;


            const centerY =
                rect.height / 2;


            const rotateX =
                (y - centerY) /
                50;


            const rotateY =
                (centerX - x) /
                50;


            card.style.transform =
                `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "";

        }
    );

});


/* =========================================================
 PARALLAX HERO
========================================================= */

const heroVisual =
    document.querySelector(
        ".hero-visual"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.innerWidth < 900
        ) {

            return;

        }


        const scroll =
            window.scrollY;


        if (scroll < window.innerHeight) {

            heroVisual.style.transform =
                `translateY(${scroll * 0.08}px)`;

        }

    }, { passive: true }
);


/* =========================================================
 CONSOLE MESSAGE
========================================================= */

console.log(
    "%c Jai Krishna Senthil ",
    "background:#8b5cf6;color:white;font-size:20px;padding:10px;"
);


console.log(
    "Welcome to my portfolio."
);


console.log(
    "Designed with HTML, CSS & JavaScript."
);


/* =========================================================
 END
========================================================= */