const taskList = document.getElementById('task-list');
const inputfield = document.getElementById('task-input');
const btn = document.getElementById('btn');
 
// dodawanie li po kliknięciu przycisku

btn.addEventListener('click', function(e) {
    const task = document.createElement('li');
    const span = document.createElement('span');   
    const btnEdit = document.createElement('button'); 
    const btnDelete = document.createElement('button');
    e.preventDefault();
    if(inputfield.value === '') {
        alert('Wpisz zadanie!');
    }
    taskList.appendChild(task);
    task.appendChild(span);
    task.appendChild(btnEdit);
    task.appendChild(btnDelete)
    span.textContent = inputfield.value;
    btnEdit.textContent = 'Edytuj';
    btnDelete.textContent = 'Usuń'; 
    task.setAttribute('class', 'task');
    inputfield.value = '';

    // usuwanie li po kliknięciu przycisku Usuń
    deleteElement(btnDelete, task); 
    
    // edytowanie li po kliknięciu przycisku Edytuj
    editElement(btnEdit, span, task);
});



function editElement(btnEdit, span, task) {
    btnEdit.addEventListener('click', function () {
        const input = document.createElement('input');
        input.value = span.textContent; // wstawia do inputa tekst z <span>
        task.replaceChild(input, span); // zamienia <span> na <input>
        btnEdit.textContent = 'Zatwierdź zmiany'; // zmienia tekst przycisku Ed
        btnEdit.addEventListener('click', function () {
            if(input.value === '') {
                alert('Wpisz zadanie!');
                return;
            }
            span.textContent = input.value;
            task.replaceChild(span, input);
            btnEdit.textContent = 'Edytuj';
        });
    });
}
function deleteElement(btnDelete, task) {
    btnDelete.addEventListener('click', function () {
        taskList.removeChild(task);
    });
}
