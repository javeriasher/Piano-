let key1=document.getElementById(`key1`)
let key2=document.getElementById(`key2`)
let key3=document.getElementById(`key3`)
let key4=document.getElementById(`key4`)
let key5=document.getElementById(`key5`)
let key6=document.getElementById(`key6`)
let key7=document.getElementById(`key7`)
//creat all veriable for add music 
let sound1= new Audio('sound1.mp3')
let sound2= new Audio(`sound2.mp3`)
let sound3= new Audio(`sound3.mp3`)
let sound4= new Audio(`sound4.mp3`)
let sound5= new Audio(`sound5.mp3`)
let sound6= new Audio(`sound6.mp3`)
let sound7= new Audio(`sound.mp3`)

key1.addEventListener(`click`,()=>{
    sound1.play();
    sound1.currentTime=0
})

key2.addEventListener(`click`,()=>{
    sound2.play();
    sound2.currentTime
})
key3.addEventListener(`click`,()=>{
    sound3.play();
    sound3.currentTime=0
})
key4.addEventListener(`click`,()=>{
    sound4.play();
    sound4.currentTime=0
})
key5.addEventListener(`click`,()=>{
    sound5.play();
    sound5.currentTime=0
})
key6.addEventListener(`click`,()=>{
    sound6.play();
    sound6.currentTime=0
})
key7.addEventListener(`click`,()=>{
    sound7.play();
    sound7.currentTime=0
})