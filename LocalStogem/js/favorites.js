const conteinerImgs = document.querySelector('#conteinerImgs')

function loadImages(){
    const imagens = JSON.parse(localStorage.getItem('ImgFavorites'))
    imagens.forEach( urlImage => addImages(urlImage) )
}

loadImages()

function addImages(urlImage) {

    let div =  createElement('div',{class:'conteinerImg'})
    
    let img =  createElement('img',{src:urlImage})

    let button = createElement('button',{class:'btnClickDelete'})

    button.innerHTML = 'X'

    div.appendChild(img)
    div.appendChild(button)

    conteinerImgs.appendChild(div)
}

function createElement(elem,attrs){
    let element = document.createElement(elem)
    
    Object.keys(attrs).forEach(key=>{
        element.setAttribute(key,attrs[key])
    })

    return element
}

function click(e){

    let imagens = JSON.parse(localStorage.getItem('ImgFavorites'))

    const conteinerImg = this.parentNode

    let {src} = conteinerImg.querySelector('img')

    let index = imagens.indexOf(src)

    imagens.splice(index,1)

    localStorage.setItem('ImgFavorites',JSON.stringify(imagens))

    conteinerImg.remove()
}

function mousemove(e){
    this.querySelector('button')
        .style.display = 'block'
}

function mouseout(){
    this.querySelector('button')
       .style.display = 'none'
}

function deleteFavoritesImgs(){
    localStorage.removeItem('ImgFavorites')
    conteinerImgs.innerHTML = ''

}

document.querySelectorAll('.conteinerImg').forEach(conteinerImg=>{
    conteinerImg.addEventListener('mousemove',mousemove)
    conteinerImg.addEventListener('mouseout',mouseout)
})

document.querySelectorAll('.btnClickDelete').forEach(btn=>{
    btn.addEventListener('click',click)
})

document.querySelector('#deleteTotal').onclick = ()=> deleteFavoritesImgs()