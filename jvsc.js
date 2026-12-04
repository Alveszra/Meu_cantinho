const menu = document.querySelector("#btnmenu")
const mensaguem = document.querySelector("#mensaguem")

menu.addEventListener("click",function(){
    mensaguem.classList.toggle("mensagemOculta")
})

const scorpiontail = document.getElementById('scorpiontail') || new Audio('sound/scorpion-tail.mp3')
scorpiontail.volume = 0.3

function playScorpiontail () {
    scorpiontail.currenTime = 0 
    scorpiontail.play().catch( () => {})
}

