console.log("Welcome to Omelo");
let songIndex=0;
let audioElement = new Audio('music/1.mp3');
let masterPlay= document.getElementById('masterPlay');
let myProgressBar=document.getElementById('myProgressBar');
let gif=document.getElementById('gif');
let masterSongName=document.getElementById('masterSongName');
let songItem= Array.from(document.getElementsByClassName('songItem'));
let songs=[
    {songName:"Salam-e-Ishq",filepath:"music/1.mp3",coverPath:"/1.jpg" },
    {songName:"kyuu",filepath:"music/2.mp3",coverPath:"/2.jpg" },
    {songName:"tu hai",filepath:"music/3.mp3",coverPath:"/3.jpg" },
    {songName:"kya baat ay",filepath:"music/4.mp3",coverPath:"/4.jpg" },
    {songName:"aashiqi",filepath:"music/5.mp3",coverPath:"/5.jpg" },
    {songName:"gaadi-peeche-gaadi",filepath:"music/6.mp3",coverPath:"/6.jpg" },
    {songName:"ishq hua",filepath:"music/7.mp3",coverPath:"/7.jpg" },
    {songName:"bekhudi",filepath:"music/8.mp3",coverPath:"/8.jpg" },
    {songName:"dariya",filepath:"music/9.mp3",coverPath:"/9.jpg" },
    {songName:"yaari",filepath:"music/10.mp3",coverPath:"/10.jpg" }
]
songItem.forEach((element,i)=>{
 
 element.getElementsByTagName("img")[0].src = songs[i].coverPath;
 element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
})
//handle play pause click
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity=1;
    }
    else{
         audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity=0;
    }
})


//listen to events
audioElement.addEventListener('timeupdate',()=>{
   
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    
    myProgressBar.value = progress;
})

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime= myProgressBar.value * audioElement.duration/100;
})

const makeAllPlays=()=>{
    
   
   Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
   element.classList.remove('fa-circle-pause');
    element.classList.add('fa-circle-play');
    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
  element.addEventListener('click',(e)=>{
     makeAllPlays();
    songIndex=parseInt(e.target.id);
    e.target.classList.remove('fa-circle-play');
     e.target.classList.add('fa-circle-pause');
   audioElement.src= 'music/${songIndex+1}.mp3';
   masterSongName.innerText=songs[songIndex].songName;
   audioElement.currentTime=0;
   audioElement.play();
   gif.style.opacity =1;
   masterPlay.classList.remove(fa-circle-play);
    masterPlay.classList.add(fa-circle-pause);
  })
})

document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=9){
        songName=0;

    }
    else{
        songIndex += 1;
    }

    audioElement.src= 'music/$(songIndex+1).mp3';
    masterSongName.innerText=songs[songIndex].songName;
   audioElement.currentTime=0;
   audioElement.play();
   masterPlay.classList.remove(fa-circle-play);
    masterPlay.classList.add(fa-circle-pause);
})


document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex<=0){
        songName=0;

    }
    else{
        songIndex -= 1;
    }

    audioElement.src= 'music/$(songIndex+1).mp3';
masterSongName.innerText=songs[songIndex].songName;
   audioElement.currentTime=0;
   audioElement.play();
   masterPlay.classList.remove(fa-circle-play);
    masterPlay.classList.add(fa-circle-pause);
})