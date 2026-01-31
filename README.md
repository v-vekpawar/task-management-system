# Task Management System

This is a professional task management designed to help users organize their daily tasks efficiently. It features a modern, responsive web interface backed by a robust RESTful API.

## Tech Stack

- **Backend**: Python, Flask, Flask-SQLAlchemy
- **Database**: MySQL
- **Frontend**: HTML5, Vanilla CSS, JavaScript

## Prerequisites

Before you begin, ensure you have the following installed:
- [Python 3.x](https://www.python.org/)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/)

## Installation & Setup

1.  **Clone the Repository** (or download the source code)
    ```bash
    git clone <repository-url>
    cd Task_Managment_System
    ```

2.  **Set Up a Virtual Environment**
    It adheres to best practices to use a virtual environment for Python projects.
    ```bash
    # Windows
    python -m venv venv
    venv\Scripts\activate

    # macOS/Linux
    python3 -m venv venv
    source venv/bin/activate
    ```

3.  **Install Dependencies**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Database Configuration**
    
    1.  Ensure your MySQL server is running.
    2.  Create a new database for the project (e.g., `task_flow_db`).
    3.  Create a `.env` file in the root directory (if it doesn't already exist) and configure your database credentials. 

    **Example `.env` file:**
    ```ini
    mysql_user=your_username
    mysql_password=your_password
    mysql_host=localhost
    mysql_db=your_database_name
    ```
    *Note: The application will automatically create the necessary database tables when first run.*

5.  **Run the Application**
    ```bash
    python app.py
    ```
    
    The server will start at `http://127.0.0.1:5000/`.

## API Endpoints

The application exposes the following RESTful API endpoints:

| Method | Endpoint | Description | Payload Example |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tasks` | Retrieve all tasks | N/A |
| `POST` | `/api/tasks` | Create a new task | `{"title": "Buy groceries", "description": "Milk, Eggs", "status": "pending"}` |
| `PUT` | `/api/tasks/<id>` | Update an existing task | `{"title": "Buy groceries", "status": "completed"}` |
| `DELETE` | `/api/tasks/<id>` | Delete a task | N/A |

## Project Structure

```
Task_Managment_System/
├── app.py              # Main Flask application and database models
├── requirements.txt    # Python dependencies
├── .env                # Environment variables (Database credentials)
├── static/             # Static assets
│   ├── style.css       # Application styling
│   └── script.js       # Frontend logic (AJAX, DOM manipulation)
└── templates/          # HTML Templates
    └── index.html      # Main application page
```
