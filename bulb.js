var container = document.querySelector('#container');
var icon = document.querySelector('#icon');
var box = document.querySelector('#box');

box.addEventListener('click',()=> {

    if (container.classList.contains('dark')) {
        container.classList.remove('dark');
        container.classList.add('light');

        icon.classList.remove('ri-lightbulb-line');
        icon.classList.add('ri-lightbulb-ai-fill');

        box.innerHTML = "OFF";

    } else {
        container.classList.remove('light');
        container.classList.add('dark');

        icon.classList.remove('ri-lightbulb-ai-fill');
        icon.classList.add('ri-lightbulb-line');

        box.innerHTML = "ON";
    }
});