
// ========================================
// PORTFOLIO CONFIGURATION
// ========================================

const AVATAR_IMAGE = "images/Ramos_headshot.jpg";

/*
    HOW TO ADD NEW CONTENT

    Available types:

    quiz     = Quizzes
    activity = Activities
    exam     = Examinations
    project  = Project Scores

    Date format: YYYY-MM-DD

    Each item must have a unique ID.

    Images must always be inside an array,
    even if there is only one photo.
*/

// ========================================
// PORTFOLIO DATA
// ========================================

const portfolioItems = [

    // ====================================
    // QUIZZES
    // ====================================

    {
        id: 1,
        type: "quiz",
        title: "Quiz 1: Emerging Technologies",
        description: "Short quiz about Emerging Technologies.",
        date: "2026-08-25",
        score: "19/20",
        images: [
            "images/Quizzes/Quiz1_DCIT26_front.jpg",
            "images/Quizzes/Quiz1_DCIT26_back.jpg"
        ]
    },

    {
        id: 2,
        type: "quiz",
        title: "Quiz 2: Requirements Analysis & Unified Modeling Language",
        description: "Online quiz covering requirements analysis and UML.",
        date: "2026-08-25",
        score: "20/20",
        images: [
            "images/Quizzes/RAMOS_DCIT26_QUIZ2_MIDTERM.jpg"
        ]
    },

    {
        id: 3,
        type: "quiz",
        title: "Quiz 3: The SOLID Principles",
        description: "Online quiz about the SOLID Principles.",
        date: "2026-10-08",
        score: "20/20",
        images: [
            "images/Quizzes/RAMOS_DCIT26_QUIZ3_MIDTERMS.jpg"
        ]
    },

    {
        id: 4,
        type: "quiz",
        title: "Long Quiz: Emerging Technologies, Requirements Analysis, SOLID Principles & Design Patterns",
        description: "Long quiz in preparation for the midterm examination.",
        date: "2026-10-05",
        score: "43/45",
        images: [
            "images/Quizzes/RAMOS_DCIT26_LONGQUIZ_MIDTERM.jpg"
        ]
    },

    {
        id: 5,
        type: "quiz",
        title: "Quiz 4: Software Review & Inspection",
        description: "Online Quiz about Software Review & Inspection.",
        date: "2026-11-21",
        score: "20/20",
        images: [
            "images/Quizzes/RAMOS_DCIT26_QUIZ4.jpg"
        ]
    },

    {
        id: 6,
        type: "quiz",
        title: "Quiz 5: Advanced Software Architecture and Design Principles",
        description: "Online Quiz about Advanced Software Architecture and Design Principles.",
        date: "2026-11-21",
        score: "20/20",
        images: [
            "images/Quizzes/RAMOS_DCIT26_QUIZ5.jpg"
        ]
    },

    

    


    

    // ====================================
    // ACTIVITIES
    // ====================================

    // Add future activities here.


    // ====================================
    // EXAMINATIONS
    // ====================================

    {
        id: 7,
        type: "exam",
        title: "Midterm Examination",
        description: "Midterm examination covering Emerging Technologies, Requirements Analysis, SOLID Principles and Design Patterns.",
        date: "2026-08-25",
        score: "68/70",
        images: [
            "images/Exams/RAMOS_DCIT26_MIDTERMS_EXAM.jpg"
        ]
    },

    // ====================================
    // PROJECT SCORES
    // ====================================

    {
        id: 8,
        type: "project",
        title: "DIT Faculty Project Evaluation",
        description: "Project assessment conducted by designated DIT instructors.",
        date: "2026-12-11",
        score: "98/100",
        images: [
            "images/Project Scores/DIT_INSTRUCTOR_EVALUATION_SCORE_1.jpg",
            "images/Project Scores/DIT_INSTRUCTOR_EVALUATION_SCORE_2.jpg"
        ]
    },

    {
        id: 9,
        type: "project",
        title: "Final Project Evaluation",
        description: "Final assessment of the developed system.",
        date: "2026-12-11",
        score: "97/100",
        images: [
            "images/Project Scores/FINAL_PROJECT_EVALUATION_SCORE_1.jpg",
            "images/Project Scores/FINAL_PROJECT_EVALUATION_SCORE_2.jpg"

        ]
    }

];


// ========================================
// APPLICATION STATE
// ========================================

let currentView = "quiz";
let selectedItem = null;
let photoIndex = 0;
let lastFocusedElement = null;


// ========================================
// HTML ELEMENTS
// ========================================

const grid = document.getElementById("grid");

const emptyState =
    document.getElementById("empty-state");

const portfolioTitle =
    document.getElementById("portfolio-title");

const portfolioHint =
    document.getElementById("portfolio-hint");

const aboutCard =
    document.getElementById("about");

const portfolioSection =
    document.getElementById("portfolio");

const navItems =
    document.querySelectorAll(".nav-item");


// ========================================
// CATEGORY LABELS
// ========================================

const viewLabels = {
    quiz: "Quizzes",
    activity: "Activities",
    exam: "Examinations",
    project: "Project Scores"
};

const badgeLabels = {
    quiz: "Quiz",
    activity: "Activity",
    exam: "Exam",
    project: "Project"
};


// ========================================
// HELPER FUNCTIONS
// ========================================

function formatDate(dateString) {

    if (!dateString) return "";

    const date = new Date(dateString + "T00:00:00");

    if (Number.isNaN(date.getTime())) {
        return dateString;
    }

    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

}

function currentItems() {

    const items = portfolioItems.filter(
        item => item.type === currentView
    );

    // Keep project evaluations in their configured order.
    if (currentView === "project") {
        return items;
    }

    // Display newest quizzes and activities first.
    return items.sort((a, b) => {

        const dateA = Date.parse(a.date) || 0;
        const dateB = Date.parse(b.date) || 0;

        return dateB - dateA;

    });

}

function setBackgroundImage(element, source) {

    element.style.backgroundImage = "";
    element.textContent = "";

    const request = (element._imageRequest || 0) + 1;

    element._imageRequest = request;

    if (!source) {
        element.textContent = "No photo available";
        return;
    }

    const image = new Image();

    image.onload = () => {

        if (element._imageRequest !== request) return;

        element.style.backgroundImage =
            `url("${source}")`;

        element.textContent = "";

    };

    image.onerror = () => {

        if (element._imageRequest !== request) return;

        element.style.backgroundImage = "";
        element.textContent = "Photo unavailable";

    };

    image.src = source;

}


// ========================================
// RENDER PORTFOLIO CARDS
// ========================================

function renderGrid() {

    const items = currentItems();

    grid.innerHTML = "";

    grid.classList.toggle(
        "project-grid",
        currentView === "project"
    );

    emptyState.hidden = items.length > 0;

    items.forEach(item => {

        const card = document.createElement("article");

        const isProject = item.type === "project";

        card.className = isProject
            ? "card project-card"
            : "card";

        card.innerHTML = `
            <button
                class="card-thumb thumb-${item.type}"
                type="button"
            ></button>

            <div class="card-body">

                <div class="card-top">

                    <span class="badge badge-${item.type}">
                        ${badgeLabels[item.type]}
                    </span>

                    <span class="card-date">
                        ${formatDate(item.date)}
                    </span>

                </div>

                <p class="card-title"></p>

                <p class="card-desc"></p>

                <div class="card-bottom">
                    <span class="score-pill"></span>
                </div>

            </div>
        `;

        card.querySelector(".card-title").textContent =
            item.title;

        card.querySelector(".card-desc").textContent =
            item.description;

        card.querySelector(".score-pill").textContent =
            `Score: ${item.score || "Pending"}`;

        const thumbnail =
            card.querySelector(".card-thumb");

        thumbnail.setAttribute(
            "aria-label",
            `Open ${item.title} gallery`
        );

        setBackgroundImage(
            thumbnail,
            item.images?.[0]
        );

        if (isProject) {

            // Entire project card is clickable.
            card.addEventListener("click", () => {
                openLightbox(item);
            });

        } else {

            // Existing portfolio cards open through their images.
            thumbnail.addEventListener("click", () => {
                openLightbox(item);
            });

        }

        grid.appendChild(card);

    });

}


// ========================================
// NAVIGATION
// ========================================

navItems.forEach(button => {

    button.addEventListener("click", () => {

        const view = button.dataset.view;

        navItems.forEach(navButton => {
            navButton.classList.remove("active");
        });

        button.classList.add("active");

        if (view === "about") {

            aboutCard.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            return;

        }

        currentView = view;

        portfolioTitle.textContent =
            viewLabels[view];

        portfolioHint.textContent =
            view === "project"
                ? "Select a card to view its photos and score"
                : "Tap a photo to open the gallery";

        renderGrid();

        portfolioSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// ========================================
// IMAGE GALLERY ELEMENTS
// ========================================

const lightboxOverlay =
    document.getElementById("lightbox-overlay");

const lightboxClose =
    document.getElementById("lightbox-close");

const lightboxPrev =
    document.getElementById("lightbox-prev");

const lightboxNext =
    document.getElementById("lightbox-next");

const lightboxImage =
    document.getElementById("lightbox-image");

const lightboxCounter =
    document.getElementById("lightbox-counter");

const lightboxEyebrow =
    document.getElementById("lightbox-eyebrow");

const lightboxTitle =
    document.getElementById("lightbox-title");

const lightboxDate =
    document.getElementById("lightbox-date");

const lightboxScore =
    document.getElementById("lightbox-score");

const lightboxDesc =
    document.getElementById("lightbox-desc");


// ========================================
// FULL-SIZE IMAGE VIEWER
// ========================================

const fullimageOverlay =
    document.getElementById("fullimage-overlay");

const fullimageImg =
    document.getElementById("fullimage-img");

const fullimageClose =
    document.getElementById("fullimage-close");

const fullimagePrev =
    document.getElementById("fullimage-prev");

const fullimageNext =
    document.getElementById("fullimage-next");

const fullimageCounter =
    document.getElementById("fullimage-counter");


// ========================================
// OPEN IMAGE GALLERY
// ========================================

function openLightbox(item) {

    selectedItem = item;
    photoIndex = 0;

    lastFocusedElement = document.activeElement;

    renderLightbox();

    lightboxOverlay.classList.add("open");

    document.body.style.overflow = "hidden";

    lightboxClose.focus();

}


// ========================================
// UPDATE GALLERY CONTENT
// ========================================

function renderLightbox() {

    if (!selectedItem) return;

    const images = selectedItem.images || [];

    lightboxEyebrow.textContent =
        viewLabels[selectedItem.type];

    lightboxTitle.textContent =
        selectedItem.title;

    lightboxDate.textContent =
        formatDate(selectedItem.date);

    lightboxScore.textContent =
        `Score: ${selectedItem.score || "Pending"}`;

    lightboxDesc.textContent =
        selectedItem.description;

    lightboxImage.className =
        `lightbox-image thumb-${selectedItem.type}`;

    setBackgroundImage(
        lightboxImage,
        images[photoIndex]
    );

    const multipleImages = images.length > 1;

    lightboxImage.disabled = images.length === 0;

    lightboxPrev.hidden = !multipleImages;

    lightboxNext.hidden = !multipleImages;

    lightboxCounter.hidden = !multipleImages;

    lightboxCounter.textContent =
        `${photoIndex + 1} / ${images.length}`;

    // Update full-size viewer if it is currently open.
    if (fullimageOverlay.classList.contains("open")) {
        renderFullImage();
    }

}


// ========================================
// PHOTO NAVIGATION
// ========================================

function changePhoto(direction) {

    const images = selectedItem?.images || [];

    if (images.length < 2) return;

    photoIndex = (
        photoIndex + direction + images.length
    ) % images.length;

    renderLightbox();

}

function showPrevPhoto() {
    changePhoto(-1);
}

function showNextPhoto() {
    changePhoto(1);
}


// ========================================
// CLOSE IMAGE GALLERY
// ========================================

function closeLightbox() {

    fullimageOverlay.classList.remove("open");

    lightboxOverlay.classList.remove("open");

    document.body.style.overflow = "";

    selectedItem = null;

    lastFocusedElement?.focus();

}


// ========================================
// OPEN FULL-SIZE IMAGE
// ========================================

function openFullImage() {

    const images = selectedItem?.images || [];

    if (!images[photoIndex]) return;

    fullimageOverlay.classList.add("open");

    renderFullImage();

    fullimageClose.focus();

}

function renderFullImage() {

    const images = selectedItem?.images || [];

    const source = images[photoIndex];

    if (!source) return;

    fullimageImg.src = source;

    fullimageImg.alt =
        `${selectedItem.title} - Photo ${photoIndex + 1}`;

    const multipleImages = images.length > 1;

    fullimagePrev.hidden = !multipleImages;

    fullimageNext.hidden = !multipleImages;

    fullimageCounter.hidden = !multipleImages;

    fullimageCounter.textContent =
        `${photoIndex + 1} / ${images.length}`;

}

function closeFullImage() {

    fullimageOverlay.classList.remove("open");

    lightboxImage.focus();

}


// ========================================
// GALLERY EVENT LISTENERS
// ========================================

lightboxClose.addEventListener(
    "click",
    closeLightbox
);

lightboxPrev.addEventListener(
    "click",
    showPrevPhoto
);

lightboxNext.addEventListener(
    "click",
    showNextPhoto
);

lightboxImage.addEventListener(
    "click",
    openFullImage
);

lightboxOverlay.addEventListener("click", event => {

    if (event.target === lightboxOverlay) {
        closeLightbox();
    }

});

fullimageClose.addEventListener(
    "click",
    closeFullImage
);

fullimagePrev.addEventListener(
    "click",
    showPrevPhoto
);

fullimageNext.addEventListener(
    "click",
    showNextPhoto
);

fullimageOverlay.addEventListener("click", event => {

    if (event.target === fullimageOverlay) {
        closeFullImage();
    }

});


// ========================================
// KEYBOARD CONTROLS
// ========================================

document.addEventListener("keydown", event => {

    const fullImageOpen =
        fullimageOverlay.classList.contains("open");

    const galleryOpen =
        lightboxOverlay.classList.contains("open");

    if (!galleryOpen && !fullImageOpen) return;

    if (event.key === "Escape") {

        if (fullImageOpen) {
            closeFullImage();
        } else {
            closeLightbox();
        }

    }

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        showPrevPhoto();

    }

    if (event.key === "ArrowRight") {

        event.preventDefault();

        showNextPhoto();

    }

});


// ========================================
// PROFILE IMAGE
// ========================================

function loadAvatar() {

    const avatarImg =
        document.getElementById("avatar-img");

    const avatarFallback =
        document.getElementById("avatar-fallback");

    if (!AVATAR_IMAGE) return;

    avatarImg.onload = () => {

        avatarImg.hidden = false;

        avatarFallback.hidden = true;

    };

    avatarImg.onerror = () => {

        avatarImg.hidden = true;

        avatarFallback.hidden = false;

    };

    avatarImg.src = AVATAR_IMAGE;

}


// ========================================
// INITIALIZE WEBSITE
// ========================================

renderGrid();

loadAvatar();
