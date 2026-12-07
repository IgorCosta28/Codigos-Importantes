const div = document.getElementById('block')
const position = document.getElementById('position')
const p = document.querySelector('#block p')

let flag = true

const pos ={
    x:null,
    y:null
}

const events = {
    click(){
        div.style.backgroundColor = '#f52'
        
        p.style.left = pos.x +'px'
        p.style.top = pos.y +'px'

        flag = false 

    },
    mouseover(){//quando entra no elemento
        div.style.backgroundColor = '#0f2'
        p.style.position = 'absolute'
    },
    mousemove(e){//quando estar ser movento dentro do elemento 
        const {clientX,clientY} = e

        

        let pxy = `(${clientX},${clientY})`
        position.innerHTML = pxy

        if(flag){
            pos.x = clientX
            pos.y = clientY

            p.style.left = clientX + 'px'
            p.style.top = clientY + 'px'
            
        }
    },
    mouseout(){//quando sai do elemento 
        p.style.left = pos.x + 'px'
        p.style.top = pos.y + 'px'

        flag = false 
        
    },

    mousedown(e){
        const {offsetX,offsetY,clientX,clientY} = e
        console.log(`segurou:(${clientX},${clientY})`);
        console.log(`segurouRelativo:(${offsetX},${offsetY})`);

    },
    mouseup(e){
        const {clientX,clientY} = e
        console.log(`soltou:(${clientX},${clientY})`);
    }

}

// Object.keys(events).forEach((e)=>{
//     div.addEventListener(e,events[e])
// })
let click = false
document.querySelector('#bloco button')
.onclick = function (){
    const bloco = document.getElementById('bloco')
    let lis = bloco.querySelectorAll('li')
    let t = 100
    let {style} = bloco
    
    if(!click){
        
        style.width  = '160px'
        style.height  = '190px'

        
        setTimeout(()=>{
            lis.forEach(li=>{
                let {style} = li
                const time = setTimeout(()=>{
                    style.width = '90%'
                    style.opacity = 1
                },t)
                t+=200
            })
        },100)

        click = true
        this.innerHTML = 'x'
    }else {
        const arrayHTMLlis = Array.from(lis).reverse()    
        arrayHTMLlis.forEach(li=>{
            let {style} = li
            setTimeout(() => {
                style.width = '0%'
                style.opacity = 0
            }, t);
            t+=180
        })
        setTimeout(() => {
            style.width  = '40px'
            style.height  = '40px'
            this.innerHTML = '...'
        },700);
        click = false
        
    
    }
    



}   