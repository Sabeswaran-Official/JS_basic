
const taskInput=document.getElementById("taskInput")
const addBtn=document.getElementById("addBtn")
const taskList=document.getElementById("taskList")

let tasks=JSON.parse(localStorage.getItem("Mytasks")) || []

// Create a task element
function createTaskElement(task,index){
    const li=document.createElement("li");
    li.setAttribute("data-index",index);

    li.innerHTML=`
        <span class="${task.completed?"completed":""}">${task.text}</span>
        <div>
            <button class="toggle">Finished</button>
            <button class="delete">Delete</button>
        </div>
    `;
    return li;
}
tasks.forEach((task,index)=>{
    const li=createTaskElement(task,index);
    taskList.appendChild(li);
});
addBtn.addEventListener("click",()=>{
    const text=taskInput.value.trim();
    if (text!==""){
        const newtask={text:text,completed:false};
        tasks.push(newtask);
        localStorage.setItem("Mytasks",JSON.stringify(tasks));

        const li=createTaskElement(newtask,tasks.length-1);
        taskList.appendChild(li);

        taskInput.value="";
    }
});
taskList.addEventListener("click",(e)=>{
    const li=e.target.closest("li");
    if (!li) return;
    const index=li.getAttribute("data-index");

    if (e.target.classList.contains("toggle")){
        tasks[index].completed=!tasks[index].completed;
        localStorage.setItem("Mytasks",JSON.stringify(tasks));
        li.querySelector("span").classList.toggle("completed")
    }
    if (e.target.classList.contains("delete")){
        
        tasks.splice(index,1);
        localStorage.setItem("Mytasks",JSON.stringify(tasks));
        li.remove();

        [...taskList.children].forEach((li,i) => li.setAttribute("data-index",i));
        // ... is a spread operator  -use to converts from HTMLCollection to new array
    }

});
    



