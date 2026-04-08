console.log('first')
console.log('second')
console.log('third')

setTimeout( ()=>{
    console.log('fourth')
    var count=0

},1500)
console.log('fifth')
console.log('sixth')
setInterval(()=>{
    console.log('this is my message')
    count+=1
},2000)