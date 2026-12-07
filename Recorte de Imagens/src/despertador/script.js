const inputTime = document.querySelector('#conteiner-clock-save #timeSave')
const stop = document.getElementById('stop')

let listHoursSave = [],time = null

function objectTime(h=null,m=null,s=null){
    return {
        hora:h < 10 ? '0' + h: h,
        minuto:m < 10 ? '0' + m: m,
        segundo:s
    }
}

function clockTime(){
    let proptsTime

    const clock = document.querySelector("#conteiner-clock h2")

    const time = setInterval(()=>{
        const timeToDay = new Date()

        proptsTime =  objectTime(timeToDay.getHours(),timeToDay.getMinutes(),timeToDay.getSeconds())
        
        alertTime(proptsTime)
        
        clock.innerHTML = timeToDay.toLocaleTimeString()

    },1000)

    return time
}

time = clockTime()

let clickTime = true
stop.onclick = () => {
    if(clickTime){
        stop.innerHTML = 'start'
        clearInterval(time)
        clickTime = false
    }else {
        stop.innerHTML = 'stop'
        time = clockTime()
        clickTime = true
    }

}

function alertTime(time){
    let {hora,minuto,segundo} = time

    if(segundo == 0){

        let hourFormat = `${hora}:${minuto}`

        for (const hour of listHoursSave) {
            if(hour == hourFormat){
                alert('trimmmmmm')
            }
        }
    }   
}

document.getElementById('buttonSaveTime').onclick = () => {
    listHoursSave.push(inputTime.value)
    elementList()
}

function elementList(){

    const li = document.createElement('li')

    li.innerHTML = inputTime.value
    
    document.getElementById('listTime').appendChild(li)
}