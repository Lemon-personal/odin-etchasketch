const clearCanvas = function(){
    let pixels = canvas.querySelectorAll(".pixel")
    pixels.forEach(pixel => canvas.removeChild(pixel))
}

const randomPercent = function(){
    
    return (Math.random()*100)
}

const canvas = document.body.querySelector(".canvas")
const changeButton = document.body.querySelector("#change-button")
const CANVASSIZE = canvas.clientHeight

let pixelAmt = 64

initCanvas(pixelAmt, CANVASSIZE)

changeButton.addEventListener('click', changePixelsPrompt)


function initCanvas(pixels, canvasSize){

    let label = document.body.querySelector("#canvas-label")
    label.textContent = "Canvas Size: " + canvasSize + " | Pixel per Side: " + pixels
    label.style.fontWeight = "Bold"

    for (let i = 0; i < pixels * pixels; i++){
        let newDiv = document.createElement("div")
        newDiv.className = "pixel"
        newDiv.style.width = `${canvasSize/pixels}px`
        newDiv.style.height = `${canvasSize/pixels}px`
        newDiv.style.backgroundColor = "white"
        
        newDiv.addEventListener('mouseenter', colorPixel)


        canvas.appendChild(newDiv)
    }
}

function changePixelsPrompt(){
    let input = document.body.querySelector("#change-input")

    let newAmt = Number(input.value)

    if (newAmt <= 100){
        clearCanvas()
        initCanvas(newAmt, CANVASSIZE)
    }
    else{
        let labelCont = document.body.querySelector("#canvas-label").textContent

        document.body.querySelector("#canvas-label").textContent = "Invalid pixel amount, please enter a whole number amount between 1-100"

        setTimeout(() => document.body.querySelector("#canvas-label").textContent = labelCont, 4000)
    }

}

function colorPixel(e){
    e.target.style.backgroundColor = `rgb(${randomPercent()}, ${randomPercent()}, ${randomPercent()})`
}