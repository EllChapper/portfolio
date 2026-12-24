/*==================================================
    PORTFOLIO SCRIPT.JS
    Premium Portfolio
==================================================*/

"use strict";

/*==================================================
                PRELOADER
==================================================*/

window.addEventListener("load", () => {

    const preloader = document.querySelector(".preloader");

    if (!preloader) return;

    setTimeout(() => {

        preloader.style.opacity = "0";

        preloader.style.pointerEvents = "none";

        setTimeout(() => {

            preloader.remove();

        }, 800);

    }, 700);

});

/*==================================================
                CUSTOM CURSOR
==================================================*/

const cursor = document.querySelector(".cursor");
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    if(cursor){

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    }

    if(glow){

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";

    }

});

document.querySelectorAll("a,button,.btn,.project-card,.stat,.skill").forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        cursor?.classList.add("hover");

    });

    item.addEventListener("mouseleave",()=>{

        cursor?.classList.remove("hover");

    });

});

/*==================================================
                MOUSE LIGHT
==================================================*/

document.addEventListener("mousemove",(e)=>{

    document.documentElement.style.setProperty("--x",e.clientX+"px");

    document.documentElement.style.setProperty("--y",e.clientY+"px");

});

/*==================================================
            SMOOTH ACTIVE NAVIGATION
==================================================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-150;

        const height=section.offsetHeight;

        if(pageYOffset>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

/*==================================================
                REVEAL
==================================================*/

const revealItems=document.querySelectorAll(

".reveal,.fade-up,.fade-left,.fade-right,.fade-down,.scale-in"

);

const revealObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

},{

threshold:.18

});

revealItems.forEach(item=>{

revealObserver.observe(item);

});

/*==================================================
            TYPING ANIMATION
==================================================*/

const typing=document.querySelector(".typing");

if(typing){

const words=[

"Frontend Developer",

"Python Developer",

"UI Designer",

"Freelancer"

];

let wordIndex=0;

let charIndex=0;

let deleting=false;

function type(){

const current=words[wordIndex];

if(!deleting){

typing.textContent=current.substring(0,charIndex++);

if(charIndex>current.length){

deleting=true;

setTimeout(type,1400);

return;

}

}else{

typing.textContent=current.substring(0,charIndex--);

if(charIndex===0){

deleting=false;

wordIndex=(wordIndex+1)%words.length;

}

}

setTimeout(type,deleting?45:90);

}

type();

}
/*==================================================
                COUNTERS
==================================================*/

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = Number(counter.dataset.target);

        const duration = 1800;

        const step = target / (duration / 16);

        let value = 0;

        function updateCounter() {

            value += step;

            if (value >= target) {

                counter.textContent = target;

                return;

            }

            counter.textContent = Math.floor(value);

            requestAnimationFrame(updateCounter);

        }

        updateCounter();

        counterObserver.unobserve(counter);

    });

}, {

    threshold: .6

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/*==================================================
            PROGRESS BAR ANIMATION
==================================================*/

const progressBars = document.querySelectorAll(".progress span");

const progressObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const bar = entry.target;

        const width = bar.dataset.width;

        bar.style.width = width + "%";

        progressObserver.unobserve(bar);

    });

}, {

    threshold: .5

});

progressBars.forEach(bar => {

    progressObserver.observe(bar);

});

/*==================================================
            PROJECT FILTER
==================================================*/

const filterButtons = document.querySelectorAll(".filter-btn");

const cards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        cards.forEach(card => {

            const category = card.dataset.category;

            if (filter === "all" || category === filter) {

                card.style.display = "block";

                requestAnimationFrame(() => {

                    card.style.opacity = "1";

                    card.style.transform = "scale(1)";

                });

            } else {

                card.style.opacity = "0";

                card.style.transform = "scale(.92)";

                setTimeout(() => {

                    card.style.display = "none";

                }, 250);

            }

        });

    });

});

/*==================================================
                RIPPLE EFFECT
==================================================*/

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function(e) {

        const ripple = document.createElement("span");

        ripple.className = "ripple";

        const rect = this.getBoundingClientRect();

        ripple.style.left = e.clientX - rect.left + "px";

        ripple.style.top = e.clientY - rect.top + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 700);

    });

});

/*==================================================
            BACK TO TOP
==================================================*/

const topButton = document.querySelector(".top-btn");

window.addEventListener("scroll", () => {

    if (!topButton) return;

    if (window.scrollY > 500) {

        topButton.classList.add("show");

    } else {

        topButton.classList.remove("show");

    }

});

topButton?.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
/*==================================================
                3D CARD TILT
==================================================*/

const tiltCards = document.querySelectorAll(".tilt");

tiltCards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 10;
        const rotateX = ((centerY - y) / centerY) * 10;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.03)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            scale(1)
        `;

    });

});

/*==================================================
                    PARALLAX
==================================================*/

const parallaxItems = document.querySelectorAll("[data-speed]");

window.addEventListener("scroll", () => {

    const scroll = window.pageYOffset;

    parallaxItems.forEach(item => {

        const speed = Number(item.dataset.speed);

        item.style.transform =
            `translateY(${scroll * speed}px)`;

    });

});

/*==================================================
            FLOATING PARTICLES
==================================================*/

const particleContainer = document.querySelector(".particles");

if (particleContainer) {

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left = Math.random() * 100 + "%";

        particle.style.animationDuration =
            8 + Math.random() * 12 + "s";

        particle.style.animationDelay =
            Math.random() * 8 + "s";

        particle.style.width =
            3 + Math.random() * 7 + "px";

        particle.style.height =
            particle.style.width;

        particleContainer.appendChild(particle);

    }

}

/*==================================================
                BURGER MENU
==================================================*/

const burger = document.querySelector(".burger");

const mobileMenu = document.querySelector(".nav-links");

burger?.addEventListener("click", () => {

    burger.classList.toggle("active");

    mobileMenu?.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        burger?.classList.remove("active");

        mobileMenu?.classList.remove("active");

    });

});

/*==================================================
            NAVBAR SCROLL EFFECT
==================================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

/*==================================================
            CONTACT FORM
==================================================*/

const contactForm = document.querySelector(".contact-form");

contactForm?.addEventListener("submit", e => {

    e.preventDefault();

    const button = contactForm.querySelector("button");

    const originalText = button.textContent;

    button.disabled = true;

    button.textContent = "Отправляется...";

    setTimeout(() => {

        button.textContent = "✓ Отправлено";

        setTimeout(() => {

            contactForm.reset();

            button.disabled = false;

            button.textContent = originalText;

        }, 1800);

    }, 1200);

});

/*==================================================
            HERO FLOAT ELEMENTS
==================================================*/

const floating = document.querySelectorAll(".floating");

window.addEventListener("mousemove", e => {

    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    floating.forEach((item, index) => {

        const speed = (index + 1) * 12;

        item.style.transform = `
            translate(
                ${(x - .5) * speed}px,
                ${(y - .5) * speed}px
            )
        `;

    });

});

/*==================================================
                CONSOLE MESSAGE
==================================================*/

console.log(
"%cPortfolio by Sergey",
"color:#00eaff;font-size:22px;font-weight:bold;"
);

console.log(
"%cDesigned with HTML, CSS & Vanilla JavaScript",
"color:#9aa8c7;font-size:14px;"
);

/*==================================================
                END OF SCRIPT.JS
==================================================*/