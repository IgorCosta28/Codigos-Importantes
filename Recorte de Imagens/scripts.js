const photoFile = document.getElementById('photo-file')
let photoPreview = document.getElementById('photo-preview')
let image;
let photoName;
//Select and Preview
//Seleciona a imagens 
document.getElementById('select-image').onclick = ()=>{
    photoFile.click()
}

//Evento que ira carregar toda a arvore do DOM 
window.addEventListener('DOMContentLoaded',()=>{
    photoFile.addEventListener('change',()=>{
        let file = photoFile.files.item(0)
        photoName = file.name
        //ler um arquivo 
        let reader = new FileReader() //criar uma leitor de arquivo 
        reader.readAsDataURL(file)//Ler a o arquivo 
        reader.onload = e =>{
            image = new Image()
            image.src = e.target.result
            image.onload = onLoadImage
        }
    })
})

//Selection tool
const selection = document.getElementById('selection-tool')

let startX , startY, relativeStartX, relativeStartY,
endX,endY,relativeEndX,relativeEndY

let startSelection = false 
const events = {
    mouseover(){//Quando entra no elemeto
        this.style.cursor = 'crosshair'//cursor de movimento
    },
    mousedown(event){//quando o mouser e presionado dentro no elemento
        //gravar  as posicoes do mouse absoluta e relativa 
        const {clientX,clientY,offsetX,offsetY} = event

        startX = clientX
        startY = clientY
        relativeStartX = offsetX
        relativeStartY = offsetY

        startSelection = true

    },
    mousemove(e){//quando o elemento se movimento dentro do elemento 
        endX = e.clientX
        endY = e.clientY

        if(startSelection){
            selection.style.display = 'initial'
            selection.style.top = startY + 'px'
            selection.style.left = startX + 'px'

            selection.style.width = (endX - startX) +'px'
            selection.style.height = (endY - startY) +'px'
        }
        

    },
    mouseup(e){//quando e solto dentro do elemento
        startSelection =  false

        relativeEndX = e.layerX
        relativeEndY = e.layery

        cropButton.style.display = 'initial'
    }
}

Object.keys(events).forEach(eventName=>{
    photoPreview.addEventListener(eventName, events[eventName])
})

//canvas 
const canvas = document.createElement('canvas')

const ctx = canvas.getContext('2d')//contexto 

function onLoadImage() {
    const {width,height} = image

    canvas.width = width
    canvas.height = height

    ctx.clearRect(0,0,width,height)//limpa o contexto

    ctx.drawImage(image, 0 , 0)// desenha a imagem

    photoPreview.src = canvas.toDataURL()

}

//corta a imagem
const cropButton = document.getElementById('crop-image')
cropButton.onclick = () =>{
    const {width:imgW,height:imgH} = image
    const {width:previewW,height:previewH} = photoPreview

    const [ widthFactor,heightFactor] = [
        +(imgW/previewW),
        +(imgH/previewH)
    ]

    const [selectionWidth, selectionHeight] = [
        +selection.style.width.replace('px',''),
        +selection.style.height.replace('px','')
    ]

    const [croppedWidth,croppedHeight] = [
        +(selectionWidth * widthFactor),
        +(selectionHeight * heightFactor)
    ]


    const [actualX,actualY] = [
        +(relativeStartX*widthFactor),
        +(relativeStartY*heightFactor)
    ]

    //pegar no ctx a imagens cortada 
    const croppedImage = ctx.getImageData(actualX,actualY,croppedWidth,croppedHeight)

    //limpar o canvas 

    ctx.clearRect(0,0,ctx.width,ctx.height)

    image.width = canvas.width = croppedWidth
    image.height = canvas.height = croppedHeight

    //adicionar a imagens corta do ctx
    ctx.putImageData(croppedImage,0,0)

    //esconder a ferramenta de seleção
    selection.style.display = 'none'

    //atualizar o preview na imagem
    photoPreview.src = canvas.toDataURL()

    //botao de download 
    downloardButton.style.display = 'initial'

}


const downloardButton = document.getElementById('download')
downloardButton.onclick = function (){
    let a = document.createElement('a')

    a.download = photoName + '-cropped.png'

    a.href = canvas.toDataURL()
    a.click()
}