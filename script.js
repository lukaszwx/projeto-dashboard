gsap.registerPlugin(ScrollTrigger);

// Loader
window.addEventListener("load", () => {
    gsap.to(".loader-circle", { scale: 1.5, opacity: 0, duration: 0.6, ease: "power2.out" });
    gsap.to(".loader", { opacity: 0, delay: 0.4, duration: 0.6, onComplete: () => document.querySelector(".loader").remove() });
});

// Scroll reveal
gsap.utils.toArray(".reveal").forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 85%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    });
});

gsap.utils.toArray(".reveal-stagger").forEach(container => {
    gsap.from(container.children, {
        scrollTrigger: {
            trigger: container,
            start: "top 85%",
        },
        y: 30,
        opacity: 0,
        stagger: 0.15
    });
});

// Cards hover microinteractions
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        gsap.to(card, { y: -10, boxShadow: "0 20px 40px rgba(31,75,255,.25)", duration: 0.3 });
    });
    card.addEventListener("mouseleave", () => {
        gsap.to(card, { y: 0, boxShadow: "none", duration: 0.3 });
    });
});

// Logo glow
gsap.to(".logo", {
    filter: "drop-shadow(0 0 14px rgba(31,75,255,.6))",
    duration: 2.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});
document.querySelector(".logo").addEventListener("mouseenter", () => gsap.to(".logo", { scale: 1.05, duration: 0.25 }));
document.querySelector(".logo").addEventListener("mouseleave", () => gsap.to(".logo", { scale: 1, duration: 0.25 }));

// Contador animado nos cards
document.querySelectorAll(".stat-number").forEach(el => {
    let target = +el.dataset.target;
    gsap.fromTo(el, { innerText: 0 }, {
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        scrollTrigger: { trigger: el, start: "top 90%" }
    });
});
