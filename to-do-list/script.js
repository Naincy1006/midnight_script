const input=document.querySelector("#taskInput");
const addBtn=document.getElementById("addBtn");
const taskList=document.getElementById("taskList");
let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
addBtn.addEventListener("click",()=>{
    let task=input.value.trim();
    if(task!==""){
        tasks.push({text:task,completed:false});
        saveTasks();
        renderTasks();
        input.value="";
    }
   
});
input.addEventListener("keydown",(event)=>{
    if(event.key ==="Enter"){
        addBtn.click();
    }
});
function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}
function renderTasks(){
    taskList.innerHTML="";
    if(tasks.length===0){
        taskList.innerHTML='<p class="empty-message">No tasks yet. Add one!</p>';
        return;
    }
    tasks.forEach((item)=>{
        const li=document.createElement("li");
        const taskText=document.createElement("span");
        taskText.textContent=item.text;
        if (item.completed){
            taskText.classList.add("completed");
        }
        taskText.addEventListener("click",()=>{
            item.completed= !item.completed;
            saveTasks();
            renderTasks();
            
        })  
        const button=document.createElement("button");
        button.textContent="Delete";
        button.addEventListener("click",()=>{
            tasks=tasks.filter((t)=>t !==item);
            saveTasks();
            renderTasks();
        });  
        li.appendChild(taskText);
        li.appendChild(button);
        taskList.appendChild(li);
    });
}
renderTasks();