
/* ========================================
   KORVEN TENN — PARALLAXE INTERACTIF
======================================== */

const landscape = document.querySelector(
    ".hero-illustration"
);

const motionAllowed = window.matchMedia(
    "(prefers-reduced-motion: no-preference)"
);

const desktopPointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
);

if (landscape) {

    let currentX = 0;
    let currentY = 0;

    let targetX = 0;
    let targetY = 0;

    let frameId = null;

    const intensity = 8;
    const smoothness = 0.055;

    function animateLandscape() {

        currentX += (targetX - currentX) * smoothness;
        currentY += (targetY - currentY) * smoothness;

        landscape.style.setProperty(
            "--move-x",
            `${currentX}px`
        );

        landscape.style.setProperty(
            "--move-y",
            `${currentY}px`
        );

        if (
            Math.abs(targetX - currentX) > 0.02 ||
            Math.abs(targetY - currentY) > 0.02
        ) {
            frameId = requestAnimationFrame(
                animateLandscape
            );
        } else {
            frameId = null;
        }

    }

    function startAnimation() {
        if (frameId === null) {
            frameId = requestAnimationFrame(
                animateLandscape
            );
        }
    }

    window.addEventListener("pointermove", (event) => {

        if (!motionAllowed.matches ||
            !desktopPointer.matches) return;

        const x = event.clientX / window.innerWidth;
        const y = event.clientY / window.innerHeight;

        targetX = -x * intensity;
        targetY = -y * intensity;

        startAnimation();

    });

    document.documentElement.addEventListener(
        "pointerleave",
        () => {

            targetX = 0;
            targetY = 0;

            startAnimation();

        }
    );

}


/* ========================================
   NUGEKO — ANIMATION DU BOUTON ACCUEIL
======================================== */

const homeButton = document.querySelector(
    ".home-button"
);

if (homeButton) {

    let isBlinking = false;

    homeButton.addEventListener("click", (event) => {

        // Conserver les raccourcis d'ouverture d'onglet

        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) return;

        event.preventDefault();

        if (isBlinking) return;

        const destination = homeButton.href;

        // Respect des préférences d'accessibilité

        isBlinking = true;

        homeButton.classList.add("is-blinking");


        // Yeux à moitié fermés

        homeButton.dataset.frame = "2";


        // Yeux fermés

        setTimeout(() => {

            homeButton.dataset.frame = "3";

        }, 70);


        // Réouverture progressive

        setTimeout(() => {

            homeButton.dataset.frame = "2";

        }, 170);


        // Yeux ouverts

        setTimeout(() => {

            homeButton.dataset.frame = "1";

            homeButton.classList.remove(
                "is-blinking"
            );

        }, 240);


        // Retour à l'accueil

        setTimeout(() => {

            window.location.href = destination;

        }, 320);

    });

}


/* ========================================
   VATHINI — FLIPBOOK INTERACTIF
======================================== */

const bookElement = document.getElementById(
    "vathini-book"
);

if (bookElement && window.St) {

    const totalPages = 22;

    const pageImages = [];


    // Chargement des 22 pages

    for (let i = 1; i <= totalPages; i++) {

        const number = String(i).padStart(2, "0");

        pageImages.push(
            `assets/charte-vathini/page-${number}.webp`
        );

    }


    // Configuration du livre

    const pageFlip = new St.PageFlip(
        bookElement,
        {

            width: 1440,
            height: 810,

            size: "stretch",

            minWidth: 250,
            maxWidth: 1100,

            minHeight: 140,
            maxHeight: 619,

            drawShadow: true,
            maxShadowOpacity: 0.35,

            flippingTime: 850,

            usePortrait: true,
            startPage: 0,

            showCover: false,

            mobileScrollSupport: false,

            clickEventForward: true,
            useMouseEvents: true,

            swipeDistance: 30,

            showPageCorners: true,

            disableFlipByClick: false

        }
    );


    // Commandes

    const prevButton = document.getElementById(
        "book-prev"
    );

    const nextButton = document.getElementById(
        "book-next"
    );

    const counter = document.getElementById(
        "book-counter"
    );


    // Mise à jour du compteur

    function updateBookCounter() {

        const current = pageFlip.getCurrentPageIndex();

        counter.textContent =
            String(current + 1).padStart(2, "0")
            + " / "
            + totalPages;

        prevButton.disabled = current === 0;

        nextButton.disabled =
            current >= totalPages - 1;

    }


    // Événements

    pageFlip.on("init", updateBookCounter);

    pageFlip.on("flip", updateBookCounter);


    // Navigation manuelle

    prevButton.addEventListener("click", () => {

        pageFlip.flipPrev();

    });

    nextButton.addEventListener("click", () => {

        pageFlip.flipNext();

    });


    // Affichage des pages

    pageFlip.loadFromImages(pageImages);

}



/* ========================================
   VATHINI — MANÈGE DES LOGOS
======================================== */

(() => {

    const carousel = document.getElementById(
        "vathini-carousel"
    );

    if (!carousel) return;

    const stage = carousel.querySelector(
        ".logo-carousel-stage"
    );

    const slides = Array.from(
        carousel.querySelectorAll(".logo-slide")
    );

    const pauseButton = document.getElementById(
        "logo-pause"
    );


    /* PARAMÈTRES */

    const rotationDuration = 18000;

    const total = slides.length;

    let angle = -Math.PI / 3;
    let lastTime = null;

    let paused = false;

    let visible = false;


    /* DIMENSIONS */

    let width = stage.clientWidth;
    let height = stage.clientHeight;

    const resizeObserver = new ResizeObserver(() => {

        width = stage.clientWidth;
        height = stage.clientHeight;

    });

    resizeObserver.observe(stage);


    /* VISIBILITÉ DU MANÈGE */

    const observer = new IntersectionObserver(
        ([entry]) => {

            visible = entry.isIntersecting;

        },
        {
            threshold: 0.1
        }
    );

    observer.observe(stage);


    /* ANIMATION CIRCULAIRE */

    function animate(time) {

        const delta = lastTime === null
            ? 0
            : Math.min(time - lastTime, 50);

        lastTime = time;

        if (
        !paused &&
        visible &&
        !document.hidden
        ) {

            angle += delta *
                (Math.PI * 2 / rotationDuration);

            angle %= Math.PI * 2;

        }

        slides.forEach((slide, index) => {

            const position = angle +
                index * (Math.PI * 2 / total);


            /* PROFONDEUR */

            const depth =
                (Math.cos(position) + 1) / 2;


            /* POSITION HORIZONTALE */

            const x =
                Math.sin(position) * width * 0.36;


            /* POSITION VERTICALE */

            const y =
                (depth - 0.5) * height * 0.29;


            /* TAILLE */

            const scale =
                0.43 + depth * 0.57;


            /* APPLICATION */

            slide.style.transform = `
                translate(-50%, -50%)
                translate(${x}px, ${y}px)
                scale(${scale})
            `;

            slide.style.zIndex =
                1 + Math.round(depth * 100);

            slide.style.opacity =
                0.5 + depth * 0.5;

        });

        requestAnimationFrame(animate);

    }


    /* PAUSE AU SURVOL */

    stage.addEventListener("mouseenter", () => {

        hovered = true;

    });

    stage.addEventListener("mouseleave", () => {

        hovered = false;

    });


    /* BOUTON PAUSE */

    function updatePauseButton() {

        pauseButton.textContent = paused
            ? "Reprendre la rotation"
            : "Mettre en pause";

        pauseButton.setAttribute(
            "aria-pressed",
            String(paused)
        );

    }

    pauseButton.addEventListener("click", () => {

        paused = !paused;

        updatePauseButton();

    });


    /* LOGOS NON INTERACTIFS */

    slides.forEach((slide) => {

        slide.disabled = true;
        slide.tabIndex = -1;

    });


    /* INITIALISATION */

    updatePauseButton();

    requestAnimationFrame(animate);

})();


/* ========================================
   VATHINI — MOCKUPS INTERACTIFS
======================================== */

(() => {

    const device = document.getElementById(
        "web-device"
    );

    if (!device) return;

    const iframe = document.getElementById(
        "vathini-preview"
    );

    const stand = document.getElementById(
        "web-device-stand"
    );

    const screen = device.querySelector(
        ".web-device-screen"
    );

    const buttons = document.querySelectorAll(
        ".web-device-button"
    );


    /* RÉSOLUTIONS DES APPAREILS */

    const resolutions = {

        desktop: {
            width: 1920,
            height: 1080
        },

        tablet: {
            width: 768,
            height: 1024
        },

        phone: {
            width: 390,
            height: 844
        }

    };


    let currentDevice = "desktop";


    /* ADAPTATION DE L'IFRAME */

    function resizePreview() {

        const resolution =
            resolutions[currentDevice];

        const scale =
            screen.clientWidth / resolution.width;

        iframe.style.width =
            `${resolution.width}px`;

        iframe.style.height =
            `${resolution.height}px`;

        iframe.style.transform =
            `scale(${scale})`;

    }


    /* CHANGEMENT D'APPAREIL */

    function changeDevice(type) {

        if (!resolutions[type]) return;

        currentDevice = type;

        device.classList.remove(
            "desktop",
            "tablet",
            "phone"
        );

        device.classList.add(type);

        stand.hidden = type !== "desktop";


        buttons.forEach((button) => {

            const active =
                button.dataset.device === type;

            button.classList.toggle(
                "is-active",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });


        resizePreview();

    }


    /* SÉLECTEUR */

    buttons.forEach((button) => {

        button.addEventListener("click", () => {

            changeDevice(button.dataset.device);

        });

    });


    /* REDIMENSIONNEMENT AUTOMATIQUE */

    const resizeObserver = new ResizeObserver(
        resizePreview
    );

    resizeObserver.observe(screen);


    /* INITIALISATION */

    changeDevice("desktop");

})();


/* ========================================
   VATHINI — GALERIE RÉSEAUX
======================================== */

(() => {

    const lightbox = document.getElementById(
        "social-lightbox"
    );

    if (!lightbox) return;

    const image = document.getElementById(
        "social-lightbox-image"
    );

    const posts = document.querySelectorAll(
        ".social-grid img"
    );

    const close = lightbox.querySelector(
        ".social-lightbox-close"
    );

    function openPost(post) {

        image.src = post.src;
        image.alt = post.alt;

        lightbox.showModal();

    }

    posts.forEach((post) => {

        post.tabIndex = 0;
        post.setAttribute("role", "button");

        post.addEventListener("click", () => {
            openPost(post);
        });

        post.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();
                openPost(post);

            }

        });

    });

    close.addEventListener("click", () => {

        lightbox.close();

    });

    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {

            lightbox.close();

        }

    });

})();

/* =========================================
   MAISON JOUFFE — VISIONNEUSE
========================================= */

(() => {

    const galleryImages = Array.from(
        document.querySelectorAll(
            ".jouffe-gallery img, .jouffe-ai-gallery img"
        )
    );

    const lightbox = document.getElementById("jouffe-lightbox");

    if (!lightbox || !galleryImages.length) return;

    const image = document.getElementById("jouffe-lightbox-image");
    const caption = document.getElementById("jouffe-lightbox-caption");

    const closeButton = lightbox.querySelector(".jouffe-lightbox-close");
    const prevButton = lightbox.querySelector(".jouffe-lightbox-prev");
    const nextButton = lightbox.querySelector(".jouffe-lightbox-next");

    let currentIndex = 0;
    let previousOverflow = "";

    function showImage(index) {

        currentIndex =
            (index + galleryImages.length) % galleryImages.length;

        const selectedImage = galleryImages[currentIndex];

        image.src = selectedImage.src;
        image.alt = selectedImage.alt;

        caption.textContent =
            `${selectedImage.alt} — ${currentIndex + 1}/${galleryImages.length}`;
    }

    function openLightbox(index) {

        showImage(index);

        previousOverflow = document.body.style.overflow;

        lightbox.showModal();
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.close();
    }

    galleryImages.forEach((img, index) => {

        img.tabIndex = 0;
        img.setAttribute("role", "button");

        img.addEventListener("click", () => {
            openLightbox(index);
        });

        img.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(index);
            }

        });

    });

    closeButton.addEventListener("click", closeLightbox);

    prevButton.addEventListener("click", () => {
        showImage(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
        showImage(currentIndex + 1);
    });

    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    lightbox.addEventListener("close", () => {
        document.body.style.overflow = previousOverflow;
        galleryImages[currentIndex].focus();
    });

    document.addEventListener("keydown", (event) => {

        if (!lightbox.open) return;

        if (event.key === "ArrowRight") {
            showImage(currentIndex + 1);
        }

        if (event.key === "ArrowLeft") {
            showImage(currentIndex - 1);
        }

    });

})();

/* ========================================
   CARROUSEL CRÉAPILLS
======================================== */

(() => {

    const screen = document.getElementById("bts-screen");
    const image = document.getElementById("bts-screenshot");
    const pagination = document.getElementById("bts-pagination");
    const prev = document.getElementById("bts-prev");
    const next = document.getElementById("bts-next");

    if (!screen || !image || !pagination || !prev || !next) return;

    const total = 9;

    let current = 0;
    let startX = 0;
    let dragging = false;

    const images = Array.from(
        { length: total },
        (_, i) => `assets/projets-bts/ss${i + 1}.jpg`
    );

    // Préchargement des images

    images.forEach(src => {
        const preload = new Image();
        preload.src = src;
    });

    // Création des indicateurs

    images.forEach((_, index) => {

        const dot = document.createElement("button");

        dot.setAttribute(
            "aria-label",
            `Afficher la publication ${index + 1}`
        );

        dot.addEventListener("click", () => {
            showImage(index);
        });

        pagination.appendChild(dot);

    });

    function showImage(index) {

        current = (index + total) % total;

        image.src = images[current];

        image.alt =
            `Publication Créapills ${current + 1} sur ${total}`;

        [...pagination.children].forEach((dot, i) => {

            dot.classList.toggle("active", i === current);

            dot.setAttribute(
                "aria-current",
                i === current ? "true" : "false"
            );

        });

    }

    // Navigation avec les flèches

    prev.addEventListener("click", () => {
        showImage(current - 1);
    });

    next.addEventListener("click", () => {
        showImage(current + 1);
    });

    // Swipe tactile et souris

    screen.addEventListener("pointerdown", event => {

        if (event.button !== 0) return;

        startX = event.clientX;
        dragging = true;

        screen.setPointerCapture(event.pointerId);

    });

    screen.addEventListener("pointerup", event => {

        if (!dragging) return;

        const distance = event.clientX - startX;

        if (distance < -35) {
            showImage(current + 1);
        }

        if (distance > 35) {
            showImage(current - 1);
        }

        dragging = false;

    });

    screen.addEventListener("pointercancel", () => {
        dragging = false;
    });

    screen.addEventListener("lostpointercapture", () => {
        dragging = false;
    });

    showImage(0);

})();

/* ========================================
   MES PROJETS — APPARITION AU DÉFILEMENT
======================================== */

(() => {

    if (!document.body.classList.contains("projects-page")) return;

    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll(`

        .project-section-title,
        .project-section-description,

        .flipbook-container,
        .logo-carousel,
        .web-showcase,

        .social-description > p,
        .social-description > ul,
        .social-gallery,

        .brand-showcase,

        .project-separator,
        .bts-project-separator,

        .jouffe-header,
        .jouffe-introduction > p,
        .jouffe-skills,
        .jouffe-gallery,
        .jouffe-ai-gallery,
        .jouffe-caption,

        .bts-project-title,
        .bts-project-intro > p,
        .bts-exhibit,
        .bts-disclaimer

    `);

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "is-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0,
            rootMargin: "0px 0px -40px 0px"
        }

    );

    elements.forEach((element) => {

    element.classList.add("project-reveal");

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            observer.observe(element);
        });
    });

});


    /* APPARITION SUCCESSIVE DES PROJETS BTS */

    document.querySelectorAll(".bts-exhibit")
        .forEach((element, index) => {

            element.style.setProperty(
                "--reveal-delay",
                `${index * 150}ms`
            );

        });

})();


/* =========================================
   PAGE CONTACT — INTERACTIONS
========================================= */

(() => {

    if (!document.body.classList.contains("contact-page")) return;

    /* =====================================
       COPIE DES COORDONNÉES
    ===================================== */

    const copyButtons = document.querySelectorAll(".copy-button");
    const notification = document.getElementById("copy-notification");

    let notificationTimer;

    function showNotification(message) {

        if (!notification) return;

        clearTimeout(notificationTimer);

        notification.textContent = message;
        notification.classList.add("is-visible");

        notificationTimer = setTimeout(() => {
            notification.classList.remove("is-visible");
        }, 2000);

    }

    copyButtons.forEach(button => {

        button.addEventListener("click", async () => {

            const text = button.dataset.copy;

            try {

                await navigator.clipboard.writeText(text);

                showNotification("Copié dans le presse-papiers !");

                button.classList.add("is-copied");

                setTimeout(() => {
                    button.classList.remove("is-copied");
                }, 1500);

            } catch (error) {

                showNotification("Impossible de copier le texte.");

            }

        });

    });


    /* =====================================
       CV — PERSPECTIVE 3D INTERACTIVE
    ===================================== */

    const scene = document.getElementById("cv-scene");
    const paper = document.getElementById("cv-paper");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (scene && paper) {

        scene.addEventListener("pointermove", event => {

            if (reducedMotion.matches || event.pointerType === "touch") return;

            const rect = scene.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 40;
            const rotateX = (0.5 - y) * 40;

            paper.classList.add("is-interactive");

            paper.style.transform = `
                translateZ(65px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale(1.05)
            `;

            paper.style.boxShadow = `
                ${(0.5 - x) * 30}px
                ${15 + (0.5 - y) * 20}px
                25px rgba(0, 0, 0, 0.30)
            `;

        });

        function resetPaper() {

            paper.classList.remove("is-interactive");

            paper.style.transform = "";
            paper.style.boxShadow = "";

        }

        scene.addEventListener("pointerleave", resetPaper);
        scene.addEventListener("pointercancel", resetPaper);

    }


    /* =====================================
       CV — APERÇU AGRANDI
    ===================================== */

    const lightbox = document.getElementById("cv-lightbox");
    const closeButton = document.getElementById("cv-close");

    if (paper && lightbox && closeButton) {

        paper.addEventListener("click", () => {

            paper.classList.remove("is-interactive");
            paper.style.transform = "";
            paper.style.boxShadow = "";

            lightbox.showModal();

        });

        closeButton.addEventListener("click", () => {

            lightbox.close();

        });

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {
                lightbox.close();
            }

        });

        lightbox.addEventListener("close", () => {

            paper.focus({ preventScroll: true });

        });

    }

})();


/* =========================================
   PRÉFÉRENCES D'AFFICHAGE — GLOBAL
========================================= */

(() => {

    const storageKey = "korven-motion-preference";

    let preference = "auto";

    try {
        preference = localStorage.getItem(storageKey) || "auto";
    } catch (error) {}

    if (!["auto", "on", "off"].includes(preference)) {
        preference = "auto";
    }

    document.documentElement.dataset.motion = preference;

    /* CRÉATION DU MENU */

    const settings = document.createElement("div");

    settings.className = "display-settings";

    settings.innerHTML = `

        <div class="display-panel" id="display-panel" hidden>

            <div class="display-panel-header">

                <strong>Préférences d'affichage</strong>

                <button type="button"
                        class="display-close"
                        aria-label="Fermer">
                    &times;
                </button>

            </div>

            <div class="display-options">

                <p>Animations</p>

                <label>
                    <input type="radio"
                           name="motion-preference"
                           value="auto">
                    Paramètres du système
                </label>

                <label>
                    <input type="radio"
                           name="motion-preference"
                           value="on">
                    Toujours activées
                </label>

                <label>
                    <input type="radio"
                           name="motion-preference"
                           value="off">
                    Toujours désactivées
                </label>

            </div>

            <small>
                Votre préférence est enregistrée automatiquement.
            </small>

        </div>

        <button type="button"
                class="display-toggle"
                aria-label="Préférences d'affichage"
                aria-expanded="false"
                aria-controls="display-panel"
                title="Préférences d'affichage">

            <img src="assets/images/parametre.png"
     alt=""
     class="display-icon">

        </button>

    `;

    document.body.appendChild(settings);

    const toggle = settings.querySelector(".display-toggle");
    const panel = settings.querySelector(".display-panel");
    const close = settings.querySelector(".display-close");

    const radios = settings.querySelectorAll(
        'input[name="motion-preference"]'
    );

    function setPanel(open) {

        panel.hidden = !open;

        toggle.setAttribute("aria-expanded", String(open));

    }

    toggle.addEventListener("click", () => {
        setPanel(panel.hidden);
    });

    close.addEventListener("click", () => {
        setPanel(false);
        toggle.focus();
    });

    radios.forEach(radio => {

        radio.checked = radio.value === preference;

        radio.addEventListener("change", () => {

            preference = radio.value;

            document.documentElement.dataset.motion = preference;

            try {
                localStorage.setItem(storageKey, preference);
            } catch (error) {}

            window.location.reload();

        });

    });

    document.addEventListener("click", event => {

        if (!settings.contains(event.target)) {
            setPanel(false);
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && !panel.hidden) {
            setPanel(false);
            toggle.focus();
        }

    });

})();


/* =========================================
   QUI SUIS-JE ? — ANIMATIONS AU SCROLL
========================================= */

(() => {

    if (!document.body.classList.contains("about-page")) return;

    const elements = document.querySelectorAll(
        ".about-description, .about-portrait"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    elements.forEach(element => {
        observer.observe(element);
    });

})();

/* =========================================
   DOUBLE CARROUSEL — OUTILS ET COMPÉTENCES
========================================= */

(() => {

    const section = document.querySelector(".about-tools");

    if (!section) return;

    const base = "assets/a-propos/outils/";

    const logos = [
        ["Photoshop", "photoshop.webp"],
        ["Visual Studio Code", "vscode.webp"],
        ["Pinterest", "pinterest.webp"],
        ["Facebook", "facebook.webp"],
        ["Behance", "behance.webp"],
        ["Cloudflare", "cloudflare.webp"],
        ["Meta", "meta.webp"],
        ["Instagram", "instagram.svg"],
        ["LinkedIn", "linkedin.webp"],
        ["Freepik", "freepik.webp"],
        ["Trello", "trello.svg"],
        ["Adobe", "adobe.webp"],
        ["Affinity", "affinity.webp"],
        ["Canva", "canva.webp"],
        ["Illustrator", "illustrator.webp"],
        ["InDesign", "indesign.webp"],
        ["Office 365", "office365.webp"]
    ];

    function createTrack(id, offset) {

        const track = document.getElementById(id);

        if (!track) return;

        const ordered = [
            ...logos.slice(offset),
            ...logos.slice(0, offset)
        ];

        const group = document.createElement("div");

        group.className = "tools-group";

        ordered.forEach(([name, file]) => {

            const img = document.createElement("img");

            img.src = base + file;
            img.alt = name;
            img.title = name;
            img.decoding = "async";
            img.draggable = false;

            group.appendChild(img);

        });

        const duplicate = group.cloneNode(true);

        duplicate.setAttribute("aria-hidden", "true");

        track.replaceChildren(group, duplicate);

    }

    createTrack("tools-track-left", 0);
    createTrack("tools-track-right", 8);

    /* ANIMATION D'APPARITION */

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        { threshold: 0.05 }
    );

    observer.observe(section);

})();

/* =========================================
   CARNET DE DESSIN INTERACTIF
========================================= */

(() => {

    const section = document.querySelector(".about-origins");

    if (!section) return;

    const base = "assets/carnet/";

    const pages = [
        ["pokemons.webp", "Dessin Pokémon"],
        ["r-and-m.webp", "Dessin Rick et Morty"],
        ["caricature.webp", "Caricature"],
        ["cartoon.webp", "Dessin cartoon"],
        ["draw.webp", "Dessin manga"],
        ["minimaliste.webp", "Dessin minimaliste"]
    ];

    const rings = document.getElementById("sketchbook-rings");
    const paper = document.getElementById("sketchbook-paper");
    const sheet = document.getElementById("sketchbook-sheet");
    const image = document.getElementById("sketchbook-image");
    const nextImage = document.getElementById("sketchbook-next");
    const counter = document.getElementById("sketchbook-counter");

    const prev = document.getElementById("sketchbook-prev");
    const next = document.getElementById("sketchbook-forward");

    let current = 0;
    let turning = false;

    /* CRÉATION DES SPIRALES */

    for (let i = 0; i < 10; i++) {

        const ring = document.createElement("span");

        ring.className = "sketchbook-ring";

        rings.appendChild(ring);

    }

    /* PRÉCHARGEMENT DES DESSINS */

    pages.forEach(([file]) => {

        const preload = new Image();

        preload.src = base + file;

    });

    /* CHANGEMENT DE PAGE */

    async function turnPage(direction) {

        if (turning) return;

        turning = true;

        const target =
            (current + direction + pages.length) % pages.length;

        const [file, alt] = pages[target];

        nextImage.src = base + file;

        try {
            await nextImage.decode();
        } catch {
            turning = false;
            return;
        }

        function finish() {

            current = target;

            image.src = base + file;
            image.alt = alt;

            counter.textContent =
                `${current + 1} / ${pages.length}`;

            sheet.classList.remove("is-turning");

            turning = false;

        }

        /* RESPECT DES PRÉFÉRENCES D'ACCESSIBILITÉ */

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {

            finish();
            return;

        }

        sheet.addEventListener(
            "animationend",
            finish,
            { once: true }
        );

        sheet.classList.add("is-turning");

    }

    /* COMMANDES */

    paper.addEventListener("click", () => turnPage(1));

    next.addEventListener("click", () => turnPage(1));

    prev.addEventListener("click", () => turnPage(-1));

    /* NAVIGATION AU CLAVIER */

    section.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {

            event.preventDefault();
            turnPage(1);

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();
            turnPage(-1);

        }

    });

    /* ANIMATION D'APPARITION */

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    section.classList.add("is-visible");

                    observer.unobserve(section);

                }

            });

        },
        { threshold: 0.05 }
    );

    observer.observe(section);

})();

/* =========================================
   DEUXIÈME CARNET — EXPLORATION ARTISTIQUE
========================================= */

(() => {

    const section = document.querySelector(".about-exploration");

    if (!section) return;

    const base = "assets/carnet-2/";

    const pages = [
    ["sharp.webp", "Illustration de requin"],
    ["doodle.webp", "Illustration Doodle"],
    ["croquis-1.webp", "Étude graphique 1"],
    ["croquis-2.webp", "Étude graphique 2"],
    ["croquis-3.webp", "Étude graphique 3"],
    ["croquis-4.webp", "Étude graphique 4"],
    ["croquis-5.webp", "Étude graphique 5"],
    ["croquis-6.webp", "Étude graphique 6"],
    ["croquis-7.webp", "Étude graphique 7"],
    ["croquis-8.webp", "Étude graphique 8"]
];

    const rings = document.getElementById("sketchbook2-rings");
    const paper = document.getElementById("sketchbook2-paper");
    const sheet = document.getElementById("sketchbook2-sheet");
    const image = document.getElementById("sketchbook2-image");
    const nextImage = document.getElementById("sketchbook2-next");
    const counter = document.getElementById("sketchbook2-counter");

    const prev = document.getElementById("sketchbook2-prev");
    const next = document.getElementById("sketchbook2-forward");

    let current = 0;
    let turning = false;

    /* CRÉATION DES SPIRALES */

    for (let i = 0; i < 10; i++) {

        const ring = document.createElement("span");

        ring.className = "sketchbook-ring";

        rings.appendChild(ring);

    }

    /* PRÉCHARGEMENT */

    pages.forEach(([file]) => {

        const preload = new Image();

        preload.src = base + file;

    });

    /* CHANGEMENT DE PAGE */

    async function turnPage(direction) {

        if (turning) return;

        turning = true;

        const target =
            (current + direction + pages.length) % pages.length;

        const [file, alt] = pages[target];

        nextImage.src = base + file;

        try {
            await nextImage.decode();
        } catch {
            turning = false;
            return;
        }

        function finish() {

            current = target;

            image.src = base + file;
            image.alt = alt;

            counter.textContent =
                `${current + 1} / ${pages.length}`;

            sheet.classList.remove("is-turning");

            turning = false;

        }

        /* PRÉFÉRENCES D'AFFICHAGE */

        const preference =
            document.documentElement.dataset.motion;

        const reducedMotion =
            preference === "off" ||
            (
                preference !== "on" &&
                window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches
            );

        if (reducedMotion) {

            finish();
            return;

        }

        sheet.classList.add("is-turning");

        const animation = sheet.getAnimations()[0];

        if (animation) {
            animation.finished.then(finish, finish);
        } else {
            finish();
        }

    }

    /* COMMANDES */

    paper.addEventListener("click", () => turnPage(1));

    next.addEventListener("click", () => turnPage(1));

    prev.addEventListener("click", () => turnPage(-1));

    /* NAVIGATION AU CLAVIER */

    section.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {

            event.preventDefault();
            turnPage(1);

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();
            turnPage(-1);

        }

    });

    /* ANIMATION D'APPARITION */

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    section.classList.add("is-visible");

                    observer.unobserve(section);

                }

            });

        },
        { threshold: 0.05 }
    );

    observer.observe(section);

})();

/* =========================================
   TROISIÈME CARNET INTERACTIF
========================================= */

(() => {

    const section = document.querySelector(".about-evolution");

    if (!section) return;

    const paper = document.getElementById("sketchbook3-paper");
    const sheet = document.getElementById("sketchbook3-sheet");
    const image = document.getElementById("sketchbook3-image");
    const nextImage = document.getElementById("sketchbook3-next");
    const rings = document.getElementById("sketchbook3-rings");

    const prev = document.getElementById("sketchbook3-prev");
    const next = document.getElementById("sketchbook3-forward");
    const counter = document.getElementById("sketchbook3-counter");

    const pages = [

        { src: "logo-college.webp", alt: "Logo du collège Sainte-Marie" },
        { src: "wwf.webp", alt: "Reproduction du logo WWF" },
        { src: "nuages.webp", alt: "Illustration de nuages" },
        { src: "montagnes.webp", alt: "Étude graphique de montagnes" },
        { src: "arbres.webp", alt: "Étude graphique des arbres" },
        { src: "mode.webp", alt: "Illustration de mode" }

    ];

    const folder = "assets/carnet-3/";

    let current = 0;
    let animating = false;

    /* CRÉATION DES SPIRALES */

    for (let i = 0; i < 10; i++) {

        const ring = document.createElement("span");
        rings.appendChild(ring);

    }

    /* PRÉCHARGEMENT DES IMAGES */

    pages.forEach(page => {

        const preload = new Image();
        preload.src = folder + page.src;

    });

    /* AFFICHAGE INITIAL */

    image.src = folder + pages[0].src;
    image.alt = pages[0].alt;
    nextImage.src = image.src;

    counter.textContent = `1 / ${pages.length}`;

    /* CHANGEMENT DE PAGE */

    function turnPage(direction) {

        if (animating) return;

        animating = true;

        const target =
            (current + direction + pages.length) % pages.length;

        nextImage.src = folder + pages[target].src;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const animation = sheet.animate(

            [
                {
                    transform: "perspective(1200px) rotateX(0deg)",
                    opacity: 1
                },
                {
                    transform: "perspective(1200px) rotateX(100deg)",
                    opacity: 0
                }
            ],

            {
                duration: reducedMotion ? 0 : 650,
                easing: "cubic-bezier(0.65, 0, 0.35, 1)",
                fill: "forwards"
            }

        );

        animation.onfinish = () => {

            current = target;

            image.src = folder + pages[current].src;
            image.alt = pages[current].alt;

            counter.textContent =
                `${current + 1} / ${pages.length}`;

            animation.cancel();

            animating = false;

        };

    }

    /* COMMANDES */

    paper.addEventListener("click", () => turnPage(1));

    next.addEventListener("click", () => turnPage(1));

    prev.addEventListener("click", () => turnPage(-1));

    /* NAVIGATION AU CLAVIER */

    section.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {

            event.preventDefault();
            turnPage(1);

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();
            turnPage(-1);

        }

    });

    /* ANIMATION D'APPARITION */

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    section.classList.add("is-visible");
                    observer.unobserve(section);

                }

            });

        },

        { threshold: 0.05 }

    );

    observer.observe(section);

})();

/* =========================================
   NUGEKO — ANIMATION D'APPARITION
========================================= */

(() => {

    const section = document.querySelector(".about-nugeko");

    if (!section) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                section.classList.add("is-visible");
                observer.unobserve(section);

            }

        });

    }, { threshold: 0.05 });

    observer.observe(section);

})();

/* ========================================
   GALERIE ARTISTIQUE
======================================== */

(() => {

    const gallery = document.querySelector(".art-gallery");

    if (!gallery) return;

    const images = gallery.querySelectorAll(".art-gallery-grid > img");

    const lightbox = document.getElementById("art-lightbox");

    const lightboxImage = document.getElementById("art-lightbox-image");

    const closeButton = lightbox.querySelector(".art-lightbox-close");


    /* Agrandissement des illustrations */

    images.forEach(image => {

        const openImage = () => {

            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            lightbox.showModal();

        };

        image.tabIndex = 0;
        image.setAttribute("role", "button");

        image.addEventListener("click", openImage);

        image.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();
                openImage();

            }

        });

    });


    /* Fermeture */

    closeButton.addEventListener("click", () => {

        lightbox.close();

    });

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            lightbox.close();

        }

    });


    /* Apparition progressive */

    const elements = gallery.querySelectorAll(
        ".art-gallery-grid img, .art-applications-grid img"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    elements.forEach(element => {

        element.classList.add("art-reveal");

        observer.observe(element);

    });

})();

/* =========================================
   MENU HAMBURGER RESPONSIVE
========================================= */

(() => {

    const toggle = document.querySelector(
        ".mobile-menu-toggle"
    );

    const navigation = document.querySelector(
        ".header .navigation"
    );

    if (!toggle || !navigation) return;

    const mobileScreen = window.matchMedia(
        "(max-width: 768px)"
    );

    function setMenu(open) {

        toggle.classList.toggle("is-open", open);
        navigation.classList.toggle("is-open", open);

        toggle.setAttribute("aria-expanded", String(open));

        toggle.setAttribute(
            "aria-label",
            open ? "Fermer le menu" : "Ouvrir le menu"
        );
    }

    toggle.addEventListener("click", () => {

        setMenu(!toggle.classList.contains("is-open"));

    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            setMenu(false);
        });

    });

    document.addEventListener("click", event => {

        if (
            !toggle.contains(event.target) &&
            !navigation.contains(event.target)
        ) {
            setMenu(false);
        }

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            toggle.classList.contains("is-open")
        ) {
            setMenu(false);
            toggle.focus();
        }

    });

    mobileScreen.addEventListener("change", () => {
        setMenu(false);
    });

})();


