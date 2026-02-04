const addTask = document.getElementById('add-task');
const taskList = document.querySelector('#task-list ul');
const search = document.getElementById('search-book')

let tasks = []
// taskList.addEventListener('click',(event) => {
//     if(event.target.className == "delete"){
//         const li = event.target.parentElement
//         li.remove()
//     }
// } )





addTask.addEventListener('submit',(event) => {
    event.preventDefault()
    const inputValue = addTask.querySelector("input").value.trim()

    if(inputValue.length != "") {
        const li = document.createElement("li")
       
        const secondSpanTag = document.createElement("span")
        const checkBox = document.createElement("input")
        secondSpanTag.textContent = "❌"
        checkBox.type = "checkBox"
        const firstSpanTag = document.createElement("span")
        li.appendChild(firstSpanTag)
        li.appendChild(secondSpanTag)
        li.prepend(checkBox)
       tasks.push(inputValue)
        secondSpanTag.style.cursor = "pointer"
        saveTasks()

        
       
        
        secondSpanTag.classList.add("delete")
        firstSpanTag.classList.add("name")
        
        secondSpanTag.addEventListener('click', ()=> {
            taskList.removeChild(li)
        })
        taskList.appendChild(li)
        firstSpanTag.textContent = inputValue
    }

        

        
    else{
        alert("Please enter a task!!!")
    }
    
    
   

});


function saveTasks (){
    localStorage.setItem('Tasks',JSON.stringify(tasks))
}


function displayTasks(){
  const saved = localStorage.getItem('Tasks')  
  const savedTasks = JSON.parse(saved)
  console.log(saveTasks)
}

console.log(displayTasks())


search.addEventListener('keyup',(event) =>{
    event.preventDefault
    const searchTerm = search.querySelector("input").value.toLowerCase()
     const tasks = taskList.getElementsByTagName("li")
    Array.from(tasks).forEach((task) => {
        const title = task.firstElementChild.textContent.toLowerCase()
        if(title.indexOf(searchTerm) != -1) {
            task.style.display = "block"
        } else {
            task.style.display = "none"
        }
    })
})






