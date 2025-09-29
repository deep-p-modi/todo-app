from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

class ToDo(BaseModel):
    id: int
    title: str
    completed: bool

app = FastAPI()

todos = []

@app.post("/todos/", response_model=ToDo)
def create_todo(todo: ToDo):
    todos.append(todo)
    return todo

@app.get("/todos/", response_model=list[ToDo])
def read_todos():
    return todos

@app.get("/todos/{todo_id}", response_model=ToDo)
def read_todo(todo_id: int):
    for todo in todos:
        if todo.id == todo_id:
            return todo
    raise HTTPException(status_code=404, detail="ToDo not found")

@app.put("/todos/{todo_id}", response_model=ToDo)
def update_todo(todo_id: int, updated_todo: ToDo):
    for i, todo in enumerate(todos):
        if todo.id == todo_id:
            todos[i] = updated_todo
            return updated_todo
    raise HTTPException(status_code=404, detail="ToDo not found")

@app.delete("/todos/{todo_id}")
def delete_todo(todo_id: int):
    for i, todo in enumerate(todos):
        if todo.id == todo_id:
            del todos[i]
            return {"message": "ToDo deleted"}
    raise HTTPException(status_code=404, detail="ToDo not found")

app.mount("/", StaticFiles(directory="static", html=True), name="static")