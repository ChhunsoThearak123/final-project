
const languageSelect =
    document.getElementById("language");


function changeLanguage(language) {

    const elements =
        document.querySelectorAll("[data-en][data-km]");


    elements.forEach(element => {

        if (language === "km") {

            element.textContent =
                element.getAttribute("data-km");

        } else {

            element.textContent =
                element.getAttribute("data-en");

        }

    });



    const inputs =
        document.querySelectorAll(
            "[data-placeholder-en][data-placeholder-km]"
        );


    inputs.forEach(input => {

        if (language === "km") {

            input.placeholder =
                input.getAttribute("data-placeholder-km");

        } else {

            input.placeholder =
                input.getAttribute("data-placeholder-en");

        }

    });




    document.documentElement.lang = language;



    if (language === "km") {

        document.title =
            "Kimmab - ហាងអេឡិចត្រូនិក";

    } else {

        document.title =
            "Kimmab - Electronics Store";

    }




    localStorage.setItem(
        "websiteLanguage",
        language
    );

}



languageSelect.addEventListener(
    "change",
    function () {

        changeLanguage(this.value);

    }
);




const savedLanguage =
    localStorage.getItem("websiteLanguage");


if (savedLanguage) {

    languageSelect.value =
        savedLanguage;

    changeLanguage(savedLanguage);

} else {

    changeLanguage("en");

}




const mobileMenu =
    document.querySelector(".mobile-menu");

const navMenu =
    document.querySelector(".nav-menu");


mobileMenu.addEventListener(
    "click",
    function () {

        navMenu.classList.toggle("mobile-active");

    }
);




const heartButtons =
    document.querySelectorAll(".heart-btn");


heartButtons.forEach(button => {

    button.addEventListener(
        "click",
        function () {

            const icon =
                this.querySelector("i");


            icon.classList.toggle(
                "fa-regular"
            );

            icon.classList.toggle(
                "fa-solid"
            );


            this.classList.toggle(
                "liked"
            );

        }
    );

});



const filterButtons =
    document.querySelectorAll(".filter");


filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        function () {

            filterButtons.forEach(btn => {

                btn.classList.remove(
                    "active"
                );

            });


            this.classList.add("active");

        }
    );

});



let cartCount = 0;


const addButtons =
    document.querySelectorAll(".add-btn");


const cartCounter =
    document.querySelector(".cart span");


addButtons.forEach(button => {

    button.addEventListener(
        "click",
        function () {

            cartCount++;

            cartCounter.textContent =
                cartCount;




            this.style.transform =
                "scale(1.2)";


            setTimeout(() => {

                this.style.transform =
                    "scale(1)";

            }, 150);

        }
    );

});




const newsletter =
    document.querySelector(".newsletter-form");


newsletter.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const input =
            this.querySelector("input");


        if (input.value.trim() !== "") {

            alert(
                "Thank you for subscribing!"
            );

            input.value = "";

        }

    }
);