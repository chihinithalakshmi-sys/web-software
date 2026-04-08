var profilepic=document.querySelector('#profilepic')
var fullName=document.querySelector('#fullName')
var email=document.querySelector('#email')
var phone=document.querySelector('#phone')
var Gender=document.querySelector('#Gender')  

fullName.innerHTML=''
email.innerHTML=''
phone.innerHTML=''
gender.innerHTML=''

async function fetchUser(){
    const rawRes = await fetch('https://randomuser.me/api')
    const data =await rawRes.json()
    console.log(data)
    profilepic.src=data.results[0].picture.large;
    fullName.innerHTML=`${data.results[0].name.first} ${data.results[0].name.last}`
    email.innerHTML=data.results[0].email
    phone.innerHTML=data.results[0].cell
    gender.innerHTML=data.results[0].gender

}
fetchUser()
