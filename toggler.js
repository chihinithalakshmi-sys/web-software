var container=document.querySelector('#container')
var btn=document.querySelector('#btn')
var count=1
btn.addEventListener('click',()=>{
    let pEle=document.createElement('p')
    pEle.textContent=`paragraph-${count}`
    container.appendChild(pEle)
    count+=1
    
})
