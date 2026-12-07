const html = document.querySelector('html')
const chekbox = document.querySelector('#switch')



const lightMode = {
    br:getStyle(html,'--bg'),
    bgPanel:getStyle(html,'--bg-panel'),
    colorHeadings:getStyle(html,'--color-headings'),
    colorText:getStyle(html,'--color-text')
}

const darkMode = {
    br:'#3333',
    bgPanel:'#434343',
    colorHeadings:'#3664ff',
    colorText:'#b5b5b5'
}


function getStyle(element,style){
    return window.getComputedStyle(element).getPropertyValue(style)
}

function transformKey(key = ''){
    return `--${key.replace(/([A-Z])/,'-$1').toLowerCase()}`
}

function changeColors(colors){
    Object.keys(colors).map(key=>{
        html.style.setProperty(transformKey(key),colors[key])
    })
}


chekbox.addEventListener('change',({target})=>{
   target.checked 
   ? changeColors(darkMode)
   : changeColors(lightMode)
})