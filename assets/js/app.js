






const cl = console.log;

// Get DOM elements
const todoForm = document.querySelector('form'); // or use id if added
const todoInput = document.getElementById('todoTtem');
const todoList = document.getElementById('todoList');

// Function to create and display a todo item
function createTodoItem(todoText) {
  // Create list item
  const li = document.createElement('li');
  li.className = 'list-group-item d-flex justify-content-between align-items-center';

  // Todo text
  const strong = document.createElement('strong');
  strong.textContent = todoText;

  // Create div for icons
  const iconDiv = document.createElement('div');

  // Trash icon
  const delIcon = document.createElement('i');
  delIcon.className = 'fas fa-trash-alt text-danger mr-3';
  delIcon.style.cursor = 'pointer';

  // Edit icon
  const editIcon = document.createElement('i');
  editIcon.className = 'fas fa-edit text-success';
  editIcon.style.cursor = 'pointer';

  // Add icons inside div
  iconDiv.appendChild(delIcon);
  iconDiv.appendChild(editIcon);

  // Add text and icons inside li
  li.appendChild(strong);
  li.appendChild(iconDiv);

  // Add li to the list
  todoList.appendChild(li);

  // Delete event
  delIcon.addEventListener('click', () => {
    li.remove();
  });

  // Edit event
  editIcon.addEventListener('click', () => {
    const updatedText = prompt('Edit your task:', strong.textContent);
    if (updatedText && updatedText.trim() !== '') {
      strong.textContent = updatedText.trim();
    }
  });
}

// Handle form submit
todoForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const todoText = todoInput.value.trim();

  if (todoText === '') {
    alert('Please enter a task!');
    return;
  }

  createTodoItem(todoText);

  // Clear input field
  todoInput.value = '';
});
