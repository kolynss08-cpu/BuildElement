const images = [
    "img/slide1.jpg",
    "img/slide2.jpg",
    "img/slide3.jpeg"
];

let current = 0;

const sliderImage =
    document.getElementById("sliderImage");

const nextBtn =
    document.querySelector(".next");

const prevBtn =
    document.querySelector(".prev");

nextBtn.addEventListener("click", () => {

    current++;

    if(current >= images.length){
        current = 0;
    }

    sliderImage.src = images[current];

});

prevBtn.addEventListener("click", () => {

    current--;

    if(current < 0){
        current = images.length - 1;
    }

    sliderImage.src = images[current];

});

setInterval(() => {

    current++;

    if(current >= images.length){
        current = 0;
    }

    sliderImage.src = images[current];

}, 5000);