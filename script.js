
const overlay = document.getElementById("galleryOverlay");
const content = document.getElementById("galleryContent");

if (overlay && content) {

    // Open de galerij wanneer je op een projectafbeelding klikt
    document.querySelectorAll(".image-wrapper").forEach(wrapper => {

        wrapper.addEventListener("click", () => {

            const project = wrapper.closest(".project");
            const description = project?.querySelector(".description");

            const images = (wrapper.dataset.images || "")
                .split(",")
                .map(src => src.trim())
                .filter(Boolean);

            // Maak de galerij leeg
            content.innerHTML = "";

            // Toon de beschrijving alleen op mobiel
            if (window.matchMedia("(max-width: 900px)").matches && description) {

                const descriptionCopy = description.cloneNode(true);
                descriptionCopy.classList.add("gallery-description");

                content.appendChild(descriptionCopy);
            }

            // Voeg alle projectafbeeldingen toe
            images.forEach(src => {

                const img = document.createElement("img");

                img.src = src;
                img.alt = "";

                content.appendChild(img);

            });

            // Open de galerij
            overlay.classList.remove("hidden");
            document.body.style.overflow = "hidden";

        });

    });


    // Sluit de galerij
    function closeGallery() {

        overlay.classList.add("hidden");
        content.innerHTML = "";
        document.body.style.overflow = "";

    }


    // Sluit de galerij bij iedere klik of tik,
    // ook wanneer je op een afbeelding of beschrijving klikt
    overlay.addEventListener("click", closeGallery);


    // Sluit de galerij ook met Escape op desktop
    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            !overlay.classList.contains("hidden")
        ) {

            closeGallery();

        }

    });

}

function updateMobileImages() {
    const isMobile = window.matchMedia("(max-width: 900px)").matches;

    document.querySelectorAll(".image-wrapper").forEach(wrapper => {
        const img = wrapper.querySelector("img");
        const mobileImage = wrapper.dataset.mobile;
        const desktopImage = wrapper.dataset.images.split(",")[0].trim();

        if (mobileImage) {
            img.src = isMobile ? mobileImage : desktopImage;
        }
    });
}

updateMobileImages();

window.addEventListener("resize", updateMobileImages);