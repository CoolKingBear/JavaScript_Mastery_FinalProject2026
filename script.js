const switcher = document.querySelector("#switcher")
const body = document.querySelector("body")

window.addEventListener("load", () => {
    const theme = localStorage.getItem("theme")
    if (theme == "light") {
        body.classList.add("light-theme")
        changeIcon()
    }
})

switcher.addEventListener("click", () => {
    body.classList.toggle("light-theme")
    changeIcon()
    save()
})

function isLight() {
    return body.classList.toString().includes("light-theme")
}

function changeIcon() {
    const dark = body.classList.toString().includes("light-theme")
    if (dark) {
        switcher.innerHTML = "🌙"
    }
    else {
        switcher.innerHTML = "☀️"
    }
}

function save() {
    localStorage.setItem("theme",  isLight() ? "light" : "dark")
}