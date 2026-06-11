const thumbs =
    document.querySelectorAll(".thumbs img");

const mainImage =
    document.getElementById("mainImage");

thumbs.forEach(img => {

    img.addEventListener("click", () => {

        mainImage.src = img.src;

    });

});