const script = document.createElement('script')

//carregar a API do youtube 
script.src = 'http://www.youtube.com/iframe_api'

const API_YT = document.getElementsByTagName('script')[0]

API_YT.parentNode.insertBefore(script,API_YT)

let play
function  onYouTubeIframeAPIReady(){
    play = new YT.Player('player', {
        height:'360',
        width:'640',
        //videoId:"zsq-tAz54Pg",//Carregar o video pelo id
        events: { //parametro que carrega eventos 
            'onReady': onPlayerReady
        //     'onStateChange': onPlayerStateChange
        }
    })
}

function onPlayerReady(){
    play.cuePlaylist({ //carregar e reproduz a playlist 
        'listType':'playlist',//valores: playlist:id da lista ou arrays de id do youtube; search: busca um lista,user_uploads: indentificar o usuaria e retorna a lista
        'list': 'PLdetHfw8gB6iNNkVLTpV6zpa6qxf-uBux',//id da lista  do youtube
        'index':0,
        'startSeconds':0,
        'suggestedQuality': 'large'
    })

}




document.getElementById('next').onclick = () => {
    play.nextVideo()
}


document.getElementById('previous').onclick = () => {
    play.previousVideo()
}

document.getElementById('buscarVideo').onclick = () =>{
    const indexVideo  =  document.getElementById('IDVideo').value

    play.playVideoAt(indexVideo)

}

document.querySelector('#tocar').onclick = () => {

    console.log(play.getPlaylist());

    if(play.getPlayerState() == 5){
       timeVideo = 
        setInterval(() => {
            let stopVideo = parseInt(play.getCurrentTime());

            if(stopVideo >= 15){
                play.stopVideo()
                clearInterval(timeVideo)
            }
        
        }, 1000);
    }

    play.playVideo()
    
    // play.loadVideoById({ // carrega e reproduz o video com id especificado
    //     'videoId': '0OcN30pHXs8',
    //     'startSeconds': 5,
    //     'endSeconds': 10,
    //     'suggestedQuality': 'large'}
    // )

    // play.cueVideoById({ //Carregar o video no player 
    //     'videoId': '0OcN30pHXs8',
    //     'startSeconds': 5,
    //     'endSeconds': 10,
    //     'suggestedQuality': 'large'
    // })

    // play.playVideo()
    // play.cueVideoByUrl({ //caregar um video pela sua url
    //     'mediaContentUrl':'http://www.youtube.com/v/8CdcCD5V-d8?version=3',
    //     'startSeconds':5,
    //     'endSeconds':10,
    //     'suggestedQuality': 'large'
    // })

    // play.playVideo()

    //funcoes para infileiramento de reproducao 
    // play.cuePlaylist({ //carregar a play list no video 
    //     'listType':'playlist',//valores: playlist:id da lista ou arrays de id do youtube; search: busca um lista,user_uploads: indentificar o usuaria e retorna a lista
    //     'list': 'RDxLb0LqGtFO4',//id da lista  do youtube
    //     'index':0,
    //     'startSeconds':5,
    //     'endSeconds':10,
    //     'suggestedQuality': 'large'
    // })
    // play.playVideo()

    // play.loadPlaylist({ //carregar e reproduz a playlist 
    //     'listType':'playlist',//valores: playlist:id da lista ou arrays de id do youtube; search: busca um lista,user_uploads: indentificar o usuaria e retorna a lista
    //     'list': 'RDxLb0LqGtFO4',//id da lista  do youtube
    //     'index':0,
    //     'startSeconds':5,
    //     'endSeconds':10,
    //     'suggestedQuality': 'large'
    // })


}

