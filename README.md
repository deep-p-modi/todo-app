# To-Do List Application

This is a simple To-Do List application built with a FastAPI backend and a plain HTML, CSS, and JavaScript frontend.

## Features

*   Create, Read, Update, and Delete (CRUD) To-Do items.
*   Simple and intuitive web interface.
*   RESTful API for managing To-Do items.

## Project Structure

```
.
├── static/
│   ├── index.html  # The main HTML file for the frontend.
│   ├── style.css   # The CSS file for styling the frontend.
│   └── script.js   # The JavaScript file for frontend logic.
├── main.py         # The FastAPI backend application.
└── requirements.txt# The Python dependencies for the project.
```

## Setup

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Create a virtual environment and activate it:**

    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
    ```

3.  **Install the required Python packages:**

    ```bash
    pip install -r requirements.txt
    ```

## Running the Application

1.  **Start the FastAPI backend server:**

    ```bash
    uvicorn main:app --reload
    ```

2.  **Open your web browser and navigate to:**

    [http://127.0.0.1:8000](http://127.0.0.1:8000)

## API Endpoints

The following API endpoints are available:

*   `POST /todos/`: Creates a new To-Do item.
*   `GET /todos/`: Retrieves all To-Do items.
*   `GET /todos/{todo_id}`: Retrieves a single To-Do item by its ID.
*   `PUT /todos/{todo_id}`: Updates a To-Do item by its ID.
*   `DELETE /todos/{todo_id}`: Deletes a To-Do item by its ID.