//variable
let favorites = JSON.parse(localStorage.getItem('ImgFavorites')) || []

const imgContent = document.querySelector('.image')
const button = document.querySelector('#random')

//events
button.onclick = ()=> updateImage()
imgContent.onclick = ()=> updateAll()

function updateAll() {
    updateFavorites()
    updateClass()
}
function getState(){
    const imageSource = document.querySelector('.image img').src

    const index = favorites.indexOf(imageSource)

    const exitirInLocalStogem = index != -1

    return {imageSource,index,exitirInLocalStogem}
}

function updateFavorites() {

    const {index,exitirInLocalStogem,imageSource} = getState()
    
    exitirInLocalStogem ? favorites.splice(index,1) : favorites.push(imageSource)

    localStorage.setItem('ImgFavorites',JSON.stringify(favorites)) 
}

function updateClass() {

    const {exitirInLocalStogem} = getState()

    imgContent.classList.remove('fav')

    if (exitirInLocalStogem) {
         imgContent.classList.add('fav')
    }
}

async function updateImage(){
    await getExternalImages()
    updateClass()
}

async function getExternalImages(){
    const res = await fetch('http://source.unsplash.com/random')
    
    imgContent.innerHTML = `<img src="${res.url}"/>`
}

getExternalImages()