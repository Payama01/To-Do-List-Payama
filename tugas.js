const toDoList = [{
  name: 'Bermimpi Indah',
  date: '2025-09-17'
}];

toDoListFunc();

function toDoListFunc () {
  let htmlToDoList = '';

  for (let i = 0; i < toDoList.length;i++) {
    const toDoActivities = toDoList[i];
    const {name,date} = toDoActivities
    const html = `
            <div>${name}</div>
            <div>${date}</div>
            <button onclick="
                toDoList.splice(${i}, 1);
                toDoListFunc();
            " class="delete-button">Delete</button>
        `;
        htmlToDoList += html;
  }
  document.querySelector('.js-todo-list').innerHTML = htmlToDoList;
}

function addButton() {
  const inputElement = document.querySelector('.js-input-name');
    // mengambil <input placeholder="Todo name" class="js-input-name" >
    const name = inputElement.value; // mengambil yang ada di box

    const dateInputElement = document.querySelector('.js-input-date');
    const date = dateInputElement.value;
    
    toDoList.push({
        name: name,
        date: date
    });


    inputElement.value = '';
    toDoListFunc ();
}