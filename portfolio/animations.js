const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let pageTimeline;

function animatePage(pageId) {
    if (reducedMotion || typeof gsap === "undefined") return;

    const page = document.getElementById(pageId);
    if (!page) return;

    // Finaliza a animação anterior
    if (pageTimeline) {
        pageTimeline.kill();
    }

    pageTimeline = gsap.timeline({
        defaults: {
        duration: 0.5,
        ease: "power3.out"
        }
    });

    // HOME
    if (pageId === "home") {
        pageTimeline
        .fromTo(".home h1",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0 }
        )
        .fromTo(".home .about",
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0 },
            "-=0.35"
        )
        .fromTo(".home .actions",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0 },
            "-=0.35"
        )
        .fromTo(".home .boxes",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0 },
            "-=0.35"
        )
        .fromTo(".mosaic .tile",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, stagger: 0.08 },
            "-=0.4"
        );
    }

    // EXPERIENCE
    if (pageId === "experience") {
        pageTimeline
        .fromTo("#experience .intro",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0 }
        )
        .fromTo("#experience .layout",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0 },
            "-=0.3"
        )
        .fromTo("#experience .entry",
            { opacity: 0, x: -12 },
            { opacity: 1, x: 0, stagger: 0.1 },
            "-=0.3"
        );
    }

    // PROJECTS
    if (pageId === "projects") {
        pageTimeline
        .fromTo("#projects .intro",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0 }
        )
        .fromTo("#projects .project",
            { opacity: 0, y: 25 },
            { opacity: 1, y: 0, stagger: 0.08 },
            "-=0.3"
        );
    }

    // CONTACT
    if (pageId === "contact") {
        pageTimeline
        .fromTo("#contact .intro",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0 }
        )
        .fromTo("#contact .panel",
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, stagger: 0.08 },
            "-=0.3"
        );
    }
}

if (!reducedMotion && typeof gsap !== "undefined") {
    document.querySelectorAll(".mosaic .tile").forEach(tile => {
        const image = tile.querySelector("img");

        if (!image) return;

        tile.addEventListener("mouseenter", () => {
        gsap.to(image, {
            scale: 1.04,
            duration: 0.5,
            ease: "power2.out",
            overwrite: "auto"
        });
        });

        tile.addEventListener("mouseleave", () => {
        gsap.to(image, {
            scale: 1,
            duration: 0.5,
            ease: "power2.out",
            overwrite: "auto"
        });
        });
    });
}