var inputText =document.querySelector('#inputText')
var timer=document.querySelector('#timer')
var btn=document.querySelector('#btn')
var totalSec=0
var interValId=null;

btn.addEventListener('click',()=>{
    if(btn.innerHTML==='start'){
        let min=Number.parseInt(inputText.value)
        totalSec=min*60
        btn.innerHTML='stop'
        interValId=setInterval(()=>{
            let newSec =totalSec %60
            let newMin =Math.floor (totalSec/60)
            newSec=newSec<10? `0${newSec}`:newSec
            newMin=newMin<10 ?`0${newMin}`:newMin
            let str=`${newMin}: ${newSec}`
            timer.innerHTML=str
            totalSec -=1
            if(totalSec<0){
                clearInterval(interValId);
                timer.innerHTML="00:00"
                btn.innerText='start'
                inputText.value=""
            }
            console.log('str')
            timer.innerHTML=str
        },1000);
    } else {
        clearInterval(interValId);
        timer.innerHTML="00:00"
        
        btn.innerHTML='start'
        inputText.value=""
    }

})