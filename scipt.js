function setTheme(theme){

    document.body.classList.remove(
        "brown-theme",
        "beige-theme",
        "dark-theme"
    );

    if(theme === "brown"){

        document.body.classList.add("brown-theme");

    }

    if(theme === "beige"){

        document.body.classList.add("beige-theme");

    }

    if(theme === "dark"){

        document.body.classList.add("dark-theme");

    }

}