
document.addEventListener('DOMContentLoaded',()=>{  
  const taskInput = document.getElementById('input-task'); 
  const inputbtn = document.getElementById('add-task-btn');
  const tasklist = document.getElementById('tasklist');
  const emptyImage=document.querySelector('.empty-image');
  const todoscontainer=document.querySelector('.todos-container');
  const progressBar=document.getElementById('progress');
  const progressNumbers=document.getElementById('numbers');
  const toggleEmptySpace = () => {
    emptyImage.style.display = tasklist.children.length===0 ? 'block' : 'none';
    todoscontainer.style.width=tasklist.children.length>0 ? '100%' : '50%';
  }
  const updateProgress=(checkCompletion=true) => {
    const totalTask=tasklist.children.length;
    const completedTask=tasklist.querySelectorAll('.checkbox:checked').length;
    progressBar.style.width=totalTask ? `${(completedTask/totalTask)*100}%` : '0%';
    progressNumbers.textContent= `${completedTask} / ${totalTask}`;
    if(checkCompletion && totalTask > 0 && completedTask === totalTask){
        launchConfetti();
    }
  }
  const addTask=(text, completed = false, checkCompletion = true) =>{
    const taskText = text || taskInput.value.trim();
    if(!taskText){
      alert('Please enter something ');
      return;
    }
    const li = document.createElement('li');
    li.innerHTML=`
      <input type="checkbox" class="checkbox" ${completed ? 'checked' : ''}/>
      <span>${taskText}</span>
      <div class="task-btn">
        <button class="edit-btn"><i class="fa-solid fa-pencil"></i></button>
        <button class="del-btn"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
    // li.textContent=taskText;
    const checkbox=li.querySelector('.checkbox');
    const editBtn=li.querySelector('.edit-btn');
    if(completed){
      li.classList.add('completed');
      editBtn.disabled=true;
      editBtn.style.opacity='.5';
      editBtn.style.pointerEvents='none';
    }
    checkbox.addEventListener('change' , () => {
      const ischecked=checkbox.checked;
      li.classList.toggle('completed' , ischecked);
      editBtn.disabled=ischecked;
      editBtn.style.opacity=ischecked ? '.8' : '1';
      editBtn.style.pointerEvents=ischecked ? 'none' : 'auto';
      updateProgress();
    });
    editBtn.addEventListener('click' , ()=>{
        if(!checkbox.checked){
          taskInput.value=li.querySelector('span').textContent;
          li.remove();
          toggleEmptySpace();
          updateProgress(false);
        }
    });
    li.querySelector('.del-btn').addEventListener('click',()=>{
      li.remove();
      toggleEmptySpace();
      updateProgress();
    });
    tasklist.appendChild(li);
    taskInput.value = '';
    toggleEmptySpace();
    updateProgress(checkCompletion);
  };
  inputbtn.addEventListener('click', () => addTask());
  taskInput.addEventListener('keypress',(e)=>{
    if(e.key==='Enter'){
      e.preventDefault();
      addTask();
    }
  });
});
const launchConfetti = () =>{
  const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
};