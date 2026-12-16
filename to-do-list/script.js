const input=document.querySelector("#taskInput");
const addBtn=document.getElementById("addBtn");
const taskList=document.getElementById("taskList");
const allBtn=document.getElementById("allBtn");
const activeBtn=document.getElementById("activeBtn");
const completedBtn=document.getElementById("completedBtn"); 
let currentFilter="all";
const clear=document.getElementById("clear");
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
    let remainingTasks=tasks.filter((item)=>{
        return item.completed===false;
    });
    document.getElementById("taskCount").textContent=`${remainingTasks.length} tasks left`;
    /**filter logic */
    
    let filteredTasks=tasks.filter((item)=>{
        if(currentFilter==="active"){
            return item.completed===false;
        }
        if(currentFilter==="completed"){
            return item.completed===true;
        } 
        return true; 
        
    });
    if(filteredTasks.length===0){
        taskList.innerHTML='<p class="empty-message">No tasks yet. Add one!</p>';
        return;
    }
    filteredTasks.forEach((item)=>{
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
allBtn.addEventListener("click",()=>{
    currentFilter="all";
    renderTasks();
});
activeBtn.addEventListener("click",()=>{
    currentFilter="active";
    renderTasks();
});
completedBtn.addEventListener("click",()=>{
    currentFilter="completed";
    renderTasks();
});
clear.addEventListener("click",()=>{
    tasks=tasks.filter((item)=>{
        return item.completed===false;
    });
    saveTasks();
    renderTasks();
});