var nos=[10,20,30,40,50];
var values=[10,20,"rce","ece",true]
console.log(nos)
console.log(values)

nos.push(30)
console.log(nos)

nos.pop()
console.log(nos)

values.unshift(100)
console.log(values)

values.shift()
console.log(values)

nos[2]=464
console.log(nos)
//basic for loop//
var nos1=[10,20,30,40,50]
for(let i=0;i<nos1.length;i++){
    console.log(nos1[i])
}
//forEach loop//
nos.forEach((val,idx)=>{
    console.log(val,idx)
})
//dynamic for loop//
for(let val of nos1){
    console.log(val)
}
//transforming the array//
//filter//
var nos3=[1,29,30,12,77,10,20]
var tmp1=nos3.filter((val)=>val%2===0)
console.log(tmp1)
var tmp2=nos3.filter((val)=>val%2!==0)
console.log(tmp2)
//map//
var tmp4=nos3.map((val,idx)=>{
    return val*2
})
console.log(tmp4)
//reduce//
var tmp5=nos3.reduce((total,val)=>total+val,0)
console.log(tmp5)
var tmp6=nos3.reduce((product,val)=>product*val,1)
console.log(tmp6)
//sort//
var tmp7=nos3.sort()
console.log(tmp7)
//reverse//
var tmp8=nos3.reverse()
console.log(tmp8)
//find//
var tmp9=nos3.find((val)=>val>12)
console.log(tmp9)
//findindex//
var tmp10=nos3.findIndex((val)=>val>6)
console.log(tmp10)
//includes//
var tmp11=nos3.includes
//strings//
var name="chiki"
var city='gudivada'
var msg=`js script is easy`
console.log(name)
console.log(city)
console.log(msg)
console.log(name.length)
console.log(name.toUpperCase())
console.log(msg.toLowerCase())
console.log(city.charAt(3))
console.log(name.indexOf('ki'))
console.log(city.slice(2,5))
console.log(city.slice(2))
console.log(city.slice(7))
console.log(name.includes())
//console.log(name.replace (c,lakshmi))//
console.log(name.repeat(3))
console.log(msg.trim())
console.log(msg.trimStart())
console.log(name.trimEnd())
//object in JS//
var person={
    fullname:"chihinitha",
    city:"gudivada",
    mobileNo:"8978594651",
    age:"19",
    cgpa:9.02
}
console.log(person)
console.log(person.fullname)
console.log(person["mobileNo"])
delete person.city
console.log(person)
person["branch"]="ECE"
console.log(person)
//Nested objects//
var person ={
    fullname:"chihinitha",
    age:19,
    department:"ECE",
    mobileNo:"8978594651",
    address:{
        plotn0:"572",
        city:"gudivada",
        state:"AP",
        pincode:521301
    }
}
console.log(person.age)
console.log(person.address.city)
console.log(person.address.pincode)
var students=[
    {rollNo:464,name:"chihinitha",cgpa:9.02},
    {rollNo:414,name:"vyshnavi",cgpa:9.52},
    {rollNo:464,name:"chihinitha",cgpa:9.02},
    {rollNo:414,name:"krupa",cgpa:9.52},

]
    