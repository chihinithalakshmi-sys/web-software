var btn=document.querySelector('#btn')
var contanier=document.querySelector('#contanier')
var cards=[
    {
        banner:'https://tse4.mm.bing.net/th/id/OIP.9-vGhi9-AcnL1D7nRxTSbQHaIc?pid=Api&h=220&P=0',
        Name:'chariminar ',
        About:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officia, consectetur iste quia, inventore illum nisi eveniet qui ipsam minima, aut velit maiores voluptatibus. Vitae maxime, eveniet quidem molestiae sint sapiente!',
    },
    {
        banner:'http://2.bp.blogspot.com/-GTI-anIVRwI/TkAtW-k0VbI/AAAAAAAAMW8/Jr-exlVg5II/s1600/GOLKONDA-8.jpg',
        Name:'golkonda ',
        About:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officia, consectetur iste quia, inventore illum nisi eveniet qui ipsam minima, aut velit maiores voluptatibus. Vitae maxime, eveniet quidem molestiae sint sapiente!',
    },
    {
        banner:'https://tse2.mm.bing.net/th/id/OIP.BbL1oYXVT2cgJcW1OTSBAwHaEK?pid=Api&h=220&P=0',
        Name:'Taj Mahal ',
        About:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officia, consectetur iste quia, inventore illum nisi eveniet qui ipsam minima, aut velit maiores voluptatibus. Vitae maxime, eveniet quidem molestiae sint sapiente!',
    }
]
console.log(cards)
btn.addEventListener('click',()=>{
    
    cards.forEach((card,idx)=>{
        let div=document.createElement('div')
        div.classList.add('card')
        // create img
        let img=document.createElement('img')
        img.src=card.banner
        div.appendChild(img)
        //// create title
        let title=document.createElement("h3")
        title.innerHTML=card.Name
        div.appendChild(title)
        //// create about
        let about=document.createElement('p')
        about.innerHTML=card.About
        div.appendChild(about)
        contanier.appendChild(div)

    })
})