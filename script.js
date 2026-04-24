gsap.registerPlugin(ScrollTrigger);

// ================= LOADER =================
const loaderTl = gsap.timeline();

loaderTl
.to(".loader-circle", {
    scale: 8,
    duration: 0.8,
    ease: "power4.inOut"
})
.to(".loader", {
    opacity: 0,
    duration: 0.5
}, "-=0.3")
.to(".loader", {
    display: "none"
});

// ================= REVEAL =================
gsap.utils.toArray(".reveal").forEach(el => {
    gsap.fromTo(el,
        { opacity: 0, y: 60, filter: "blur(10px)" },
        {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

gsap.utils.toArray(".reveal-stagger").forEach(container => {
    gsap.from(container.children, {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.8,
        scrollTrigger: {
            trigger: container,
            start: "top 85%"
        }
    });
});

// ================= CARDS INTERAÇÃO =================
document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        gsap.to(card, {
            rotateY: (x / rect.width - 0.5) * 8,
            rotateX: -(y / rect.height - 0.5) * 8,
            transformPerspective: 800,
            duration: 0.3
        });
    });

    card.addEventListener("mouseleave", () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.4
        });
    });
});

// ================= LOGO =================
document.querySelector(".logo").addEventListener("mouseenter", () => {
    gsap.to(".logo", { scale: 1.08, duration: 0.25 });
});

document.querySelector(".logo").addEventListener("mouseleave", () => {
    gsap.to(".logo", { scale: 1, duration: 0.25 });
});

// ================= CONTADOR =================
document.querySelectorAll(".stat-number").forEach(el => {
    let target = +el.dataset.target;

    gsap.fromTo(el,
        { innerText: 0 },
        {
            innerText: target,
            duration: 2,
            snap: { innerText: 1 },
            ease: "power1.out",
            scrollTrigger: {
                trigger: el,
                start: "top 90%"
            }
        }
    );
});
