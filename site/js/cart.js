const buttons =
    document.querySelectorAll(
        ".product-info button"
    );

buttons.forEach(button => {

    button.addEventListener("click", () => {

        alert(
            "Товар добавлен в корзину"
        );

    });

});