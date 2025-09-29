from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

class ToDo(BaseModel):
    """Represents a single To-Do item.

    Attributes:
        id: The unique identifier for the To-Do item.
        title: The title or description of the To-Do item.
        completed: A boolean indicating whether the To-Do item is completed.
    """
    id: int
    title: str
    completed: bool

app = FastAPI()

todos = []

@app.post("/todos/", response_model=ToDo)
def create_todo(todo: ToDo):
    """Creates a new To-Do item.

    Args:
        todo: The To-Do item to create.

    Returns:
        The created To-Do item.
    """
    todos.append(todo)
    return todo

@app.get("/todos/", response_model=list[ToDo])
def read_todos():
    """Reads all To-Do items.

    Returns:
        A list of all To-Do items.
    """
    return todos

@app.get("/todos/{todo_id}", response_model=ToDo)
def read_todo(todo_id: int):
    """Reads a single To-Do item by its ID.

    Args:
        todo_id: The ID of the To-Do item to read.

    Returns:
        The To-Do item with the specified ID.

    Raises:
        HTTPException: If no To-Do item with the specified ID is found.
    """
    for todo in todos:
        if todo.id == todo_id:
            return todo
    raise HTTPException(status_code=404, detail="ToDo not found")

@app.put("/todos/{todo_id}", response_model=ToDo)
def update_todo(todo_id: int, updated_todo: ToDo):
    """Updates a To-Do item.

    Args:
        todo_id: The ID of the To-Do item to update.
        updated_todo: The updated To-Do item.

    Returns:
        The updated To-Do item.

    Raises:
        HTTPException: If no To-Do item with the specified ID is found.
    """
    for i, todo in enumerate(todos):
        if todo.id == todo_id:
            todos[i] = updated_todo
            return updated_todo
    raise HTTPException(status_code=404, detail="ToDo not found")

@app.delete("/todos/{todo_id}")
def delete_todo(todo_id: int):
    """Deletes a To-Do item.

    Args:
        todo_id: The ID of the To-Do item to delete.

    Returns:
        A message indicating that the To-Do item was deleted.

    Raises:
        HTTPException: If no To-Do item with the specified ID is found.
    """
    for i, todo in enumerate(todos):
        if todo.id == todo_id:
            del todos[i]
            return {"message": "ToDo deleted"}
    raise HTTPException(status_code=404, detail="ToDo not found")

app.mount("/", StaticFiles(directory="static", html=True), name="static")