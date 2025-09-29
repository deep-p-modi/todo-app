document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');

    const API_URL = '/todos/';

    // Fetch todos from the backend
    async function fetchTodos() {
        try {
            const response = await fetch(API_URL);
            const todos = await response.json();
            renderTodos(todos);
        } catch (error) {
            console.error('Error fetching todos:', error);
        }
    }

    // Render todos in the list
    function renderTodos(todos) {
        todoList.innerHTML = '';
        todos.forEach(todo => {
            const li = document.createElement('li');
            li.textContent = todo.title;
            li.dataset.id = todo.id;
            if (todo.completed) {
                li.classList.add('completed');
            }

            // Toggle completion status
            li.addEventListener('click', async () => {
                const updatedTodo = { ...todo, completed: !todo.completed };
                await updateTodo(updatedTodo);
            });

            // Delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.classList.add('delete-btn');
            deleteBtn.addEventListener('click', async (e) => {
                e.stopPropagation(); // Prevent li click event
                await deleteTodo(todo.id);
            });

            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });
    }

    // Create a new todo
    todoForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = todoInput.value.trim();
        if (title) {
            const newTodo = {
                id: Date.now(), // Simple ID generation
                title,
                completed: false
            };
            await createTodo(newTodo);
            todoInput.value = '';
        }
    });

    // API Functions
    async function createTodo(todo) {
        try {
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(todo)
            });
            fetchTodos();
        } catch (error) {
            console.error('Error creating todo:', error);
        }
    }

    async function updateTodo(todo) {
        try {
            await fetch(`${API_URL}${todo.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(todo)
            });
            fetchTodos();
        } catch (error) {
            console.error('Error updating todo:', error);
        }
    }

    async function deleteTodo(id) {
        try {
            await fetch(`${API_URL}${id}`, {
                method: 'DELETE'
            });
            fetchTodos();
        } catch (error) {
            console.error('Error deleting todo:', error);
        }
    }

    // Initial fetch
    fetchTodos();
});