var content = document.querySelector('#content')
var taskName = document.querySelector('#taskName input')
var btnAction = document.querySelector('#btnAction')
var taskList = document.querySelector('.test-list')
var tasks = []
btnAction.addEventListener('click', () => {
    let temp = taskName.value
    if(temp){
        tasks.push(temp)
        taskList.innerHTML = ''
        console.log(tasks)
        tasks.forEach((val,idx) => {
            let liEle = document.createElement('li')
            liEle.innerHTML = val
            liEle.addEventListener('click', () => {
                liEle.classList.toggle('completed')
            })
            taskList.appendChild(liEle)
        })
        taskName.value = ''
    }
})