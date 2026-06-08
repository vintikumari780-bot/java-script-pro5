let btn = document.querySelector("#btn")
let heading = document.querySelector("#heading")

let colors = ["red", "green", "blue", "black", "parrot", "skyBlue"]
btn.addEventListener("click", function() {
    let randomIndex = Math.floor(Math.random() * colors.length)

    heading.style.color = colors[randomIndex]
})