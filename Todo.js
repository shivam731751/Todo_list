const addTaskBtn = document.getElementById('addTaskBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', function() {
    const taskText = taskInput.value;
    if (taskText !== "") {
        const li = document.createElement('li');
        li.textContent = taskText;

        // Delete Button
        const delBtn = document.createElement('button');
        delBtn.textContent = "Delete";
        delBtn.addEventListener('click', function() {
            taskList.removeChild(li); // delete logic
        });

        // Toggle Completed
        li.addEventListener('click', function() {
            li.classList.toggle('completed'); // toggle class
        });

        li.appendChild(delBtn);
        taskList.appendChild(li);
        taskInput.value = ""; // clear input
    }else {
    alert("Please enter a task!");
}
});
