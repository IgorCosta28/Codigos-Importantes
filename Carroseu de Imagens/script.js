const items = document.querySelector('#items')
items.addEventListener('wheel',function(e){
    const {deltaY} = e
    if (deltaY > 0) {
        e.target.scrollBy(300,0)
    }else {
        e.target.scrollBy(-300,0)
    }
})


window.onload = () =>{
    let indexItems = 1
    const{length} = items.children

     var scrollTime = setInterval(()=>{
         console.log(indexItems);
        if (indexItems >= length) {
            items.scrollTo(0,0)
            indexItems = 0

        }else {
            items.scrollBy(300,0)

        }

        indexItems++
     },2000)
}

