const hamburger =
    document.getElementById("hamburger");

const navMenu =
    document.querySelector(".nav-menu");


hamburger.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    hamburger.classList.toggle("active");

});


const navLinks =
    document.querySelectorAll(".nav-menu a");


navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");

        hamburger.classList.remove("active");

    });

});

/* =========================
   GALLERY LIGHTBOX
========================= */

function openGallery(card) {

    const image =
        card.querySelector("img");

    const modal =
        document.getElementById("galleryModal");

    const modalImage =
        document.getElementById("modalImage");


    modalImage.src = image.src;

    modalImage.alt = image.alt;

    modal.classList.add("active");

    document.body.style.overflow = "hidden";
}


/* =========================
   CLOSE GALLERY
========================= */

function closeGallery() {

    const modal =
        document.getElementById("galleryModal");

    modal.classList.remove("active");

    document.body.style.overflow = "";
}


/* =========================
   CLOSE CLICK OUTSIDE
========================= */

document
    .getElementById("galleryModal")
    ?.addEventListener(
        "click",
        function(event) {

            if (
                event.target === this
            ) {

                closeGallery();

            }

        }
    );


/* =========================
   ESC TO CLOSE
========================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape"
        ) {

            closeGallery();

        }

    }
);