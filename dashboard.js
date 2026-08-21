function saveProfile(){

    localStorage.setItem(
        "name",
        document.getElementById("name").value
    );

    localStorage.setItem(
        "age",
        document.getElementById("age").value
    );

    localStorage.setItem(
        "height",
        document.getElementById("height").value
    );

    localStorage.setItem(
        "weight",
        document.getElementById("weight").value
    );

    localStorage.setItem(
        "sport",
        document.getElementById("sport").value
    );

    localStorage.setItem(
        "city",
        document.getElementById("city").value
    );

    alert("Profile Saved Successfully");

}

function analyse(){

    let score =

    Math.floor(
        Math.random()*21
    ) + 80;

    localStorage.setItem(
        "score",
        score
    );

    window.location.href =
    "result.html";

}