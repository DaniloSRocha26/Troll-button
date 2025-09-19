// Variáveis de armazenamento do DOM
const btnStart = document.getElementById("start")
const resultado = document.getElementById("resultado")
const timer = document.getElementById("timer")
const btnLeave = document.getElementById("leave")
const h1 = document.getElementById("h1")

const area = document.querySelector(".containerButton")

//Pegando o valor das áreas
const containerRect = area.getBoundingClientRect()
const buttonRectS = btnStart.getBoundingClientRect()
const buttonRectL = btnLeave.getBoundingClientRect()

//Array de Frases ao clicar no botão
phrasesStart = [
    "Dá próxima vez você consegue",
    "Vamos lá, clique em mim",
    "Tente denovo, você consegue",
    "Você consegue mano, não desista"
]

//Variáveis padrões

let timeLeft = 120
let contador = 0
let isPlaying = false
let intervalTime = 1000
let moveID
let changeInterval = intervalTime

//Add event + function ao clicar no botão pra jogar
btnStart.addEventListener("click", function () {
    isPlaying = true
    contador++
    resultado.textContent = contador

    intervalTime = Math.max(400, intervalTime - 50)
    changeSpeed()

    speedUp()
})

const timerInterval = setInterval(function () {
    if (isPlaying && timeLeft > 0) {
        const minutes = Math.floor(timeLeft / 60)
        const remainingSeconds = timeLeft % 60

        timer.textContent = `${minutes}:${remainingSeconds
            .toString()
            .padStart(2, "0")}`
        timeLeft--
    } else if (timeLeft === 0) {
        isPlaying = false
        alert("Sem tempo dog")
    }
}, 1000)

//Lógica pro botão fugir quando você passar o mouse por cima dele para clicar
btnLeave.addEventListener("mouseover", function () {
    const i = Math.floor(
        Math.random() * (containerRect.width - buttonRectS.width)
    )
    const j = Math.floor(
        Math.random() * (containerRect.height - buttonRectS.height)
    )
    btnLeave.style.left = i + "px"
    btnLeave.style.top = j + "px"
    btnLeave.textContent =
        "Acha que pode desistir tão fácil? Tente clicar em mim primeiro"
})

//Aumentar velocidade de movimentação do botão
myInterval = setInterval(speedUp(), 1000)

function speedUp() {
    if (isPlaying) {
        const i = Math.floor(
            Math.random() * (containerRect.width - buttonRectS.width)
        )
        const j = Math.floor(
            Math.random() * (containerRect.height - buttonRectS.height)
        )
        btnStart.style.left = i + "px"
        btnStart.style.top = j + "px"

        if (contador <= 10) {
            btnStart.textContent = "Tá meio fácil ainda né"
        } else if (contador > 10 && contador <= 20) {
            const i = Math.floor(
                Math.random() * (containerRect.width - buttonRectS.width)
            )
            const j = Math.floor(
                Math.random() * (containerRect.height - buttonRectS.height)
            )
            btnStart.style.left = i + "px"
            btnStart.style.top = j + "px"

            btnStart.textContent =
                phrasesStart[Math.floor(Math.random() * phrasesStart.length)]
        }
    }
}

function changeSpeed() {
    clearInterval(moveID)
    moveID = setInterval(() => {
        speedUp()
        console.log("interval running with delay", intervalTime)
    }, intervalTime)
}
