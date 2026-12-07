/** app*/
//Pegar todos os cards na pagina
const cards = document.querySelectorAll(".card")
const dropzones = document.querySelectorAll(".dropzone")
const span = document.querySelector(".board h3 span")

function log(msg) {
    console.log(">"+msg);
}

function newCard() {

    const div = document.createElement("div")
    div.setAttribute('class','card')
    div.setAttribute("draggable",'true')

    const divStatu = document.createElement("div")
    divStatu.setAttribute("class","status")
    divStatu.classList.add("green")

    const divCont = document.createElement("div")
    divCont.setAttribute("class","content")
    divCont.innerText = 'Do video!'
    div.appendChild(divStatu)
    div.appendChild(divCont)


    return div 
}

span.addEventListener("click",()=>{
    const div = newCard()
    dropzones[0].appendChild(div);
    cards = document.querySelectorAll(".card");
    alert(cards.length);
})


//gragstart: Inicio do movimento
//grag: Quando estar ser movendo
//gragstart: fim do movimento 
cards.forEach(card =>{
    card.addEventListener("dragstart",dragstart)
    card.addEventListener("drag",drag)
    card.addEventListener("dragend",dragend)
})

function dragstart() {
    //log('CARD: Start dragging')
    dropzones.forEach(dropzone => dropzone.classList.add("highlight"))
    this.classList.add("is-dragging")
}

function drag() {
    //log('CARD: Is dragging')
    this.style.backgroundColor = '#FD951Fcc'
}

function dragend() {
    //log('CARD: Stop drag')
    dropzones.forEach(dropzone => dropzone.classList.remove("highlight"))
    this.classList.remove("is-dragging")
    this.style.backgroundColor = '#1A1A1C'
}



//Zona para Soltar o card 

//gragenter: Entrou na zona de soltar
//gragover: Está na zona de soltar
//gragleave: Saiu da zona de soltar
//drop: Foi solto na zona 
dropzones.forEach(dropzone => {
    dropzone.addEventListener("dragenter",dragenter)
    dropzone.addEventListener("dragover",dragover)
    dropzone.addEventListener("dragleave",dragleave)
    dropzone.addEventListener("drop",drop)
})

function dragenter() {
    //log("dropzone: Enter in zone")
}

function dragover() {
    //log("dropzone: Over")
    this.classList.add("over")

    //get dragging card 
    const cardBegingDragged = document.querySelector(".is-dragging")

    this.appendChild(cardBegingDragged)
}
function dragleave() {
    //log("dropzone: Leave")
    this.classList.remove("over")

}
function drop() {
    //log("dropzone: Dropped")
    this.classList.remove("over")
}