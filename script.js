function pulse() {
    $(".title")
        .animate({ fontSize: "4rem" }, 500)
        .animate({ fontSize: "2rem" }, 500, pulse);
}

function changeBackgroundColor() {
    let colors = ["#f0e68c", "#ffb6c1", "#87cefa", "#98fb98"];
    let randomColor = Math.floor(Math.random() * colors.length);
    $(".container").css("background-color", colors[randomColor]);
}

$(document).ready(function () {

    $(".button").click(function () {        
        $(".button").fadeOut();
        $(".title").text("Surprise!");

        setInterval(changeBackgroundColor, 2000);

        pulse();
    });
});