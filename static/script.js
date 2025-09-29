document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');

    const API_URL = '/todos/';

    /**
     * Fetches all To-Do items from the backend API and renders them.
     */
    async function fetchTodos() {
        try {
            const response = await fetch(API_URL);
            const todos = await response.json();
            renderTodos(todos);
        } catch (error) {
            console.error('Error fetching todos:', error);
        }
    }

    /**
     * Renders a list of To-Do items in the UI.
     * @param {Array<Object>} todos - The list of To-Do items to render. Each item should have an id, title, and completed property.
     */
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

    /**
     * Creates a new To-Do item via the backend API.
     * @param {Object} todo - The To-Do item to create. It should have an id, title, and completed property.
     */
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

    /**
     * Updates an existing To-Do item via the backend API.
     * @param {Object} todo - The To-Do item to update. It should have an id, title, and completed property.
     */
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

    /**
     * Deletes a To-Do item via the backend API.
     * @param {number} id - The ID of the To-Do item to delete.
     */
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