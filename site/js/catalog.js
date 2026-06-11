 
const filterButtons =
    document.querySelectorAll("[data-filter]");

const products =
    document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", (e) => {

        e.preventDefault();

        const filter =
            button.dataset.filter;

        products.forEach(product => {

            const category =
                product.dataset.category;

            if (
                filter === "all" ||
                category === filter
            ) {

                product.style.display = "block";

            } else {

                product.style.display = "none";
            }

        });

    });

});