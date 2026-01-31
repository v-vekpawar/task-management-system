const API_URL = '/api/tasks';

// 1. READ: Fetch tasks
async function fetchTasks() {
    const response = await fetch(API_URL);
    const tasks = await response.json();
    renderTasks(tasks);
}

// 2. CREATE or UPDATE: Handle Form Submit
document.getElementById('taskForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = document.getElementById('taskId').value;
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const status = document.getElementById('status').value;

    if (id) {
        // --- UPDATE MODE (PUT) ---
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, description, status })
        });
    } else {
        // --- CREATE MODE (POST) ---
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, description, status })
        });
    }

    resetForm(); // Clear form and go back to normal
    fetchTasks(); // Refresh list
});

// 3. EDIT: Load task into form
window.loadTaskIntoForm = (id, title, description, status) => {
    // Fill the inputs
    document.getElementById('taskId').value = id;
    document.getElementById('title').value = title;
    document.getElementById('description').value = description;
    document.getElementById('status').value = status;

    // Change Button Text and Show Cancel
    document.getElementById('submitBtn').innerText = 'Update Task';
    document.getElementById('cancelBtn').style.display = 'block';
};

// 4. RESET: Clear form and exit Edit Mode
window.resetForm = () => {
    document.getElementById('taskForm').reset();
    document.getElementById('taskId').value = ''; 
    document.getElementById('submitBtn').innerText = 'Create Task';
    document.getElementById('cancelBtn').style.display = 'none';
};

// 5. DELETE
window.deleteTask = async (id) => {
    if(!confirm('Are you sure you want to delete this task?')) return;
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchTasks();
};

// Render Function
function renderTasks(tasks) {
    const list = document.getElementById('taskList');
    list.innerHTML = '';
    
    tasks.forEach(task => {
        const badgeClass = `badge-${task.status}`;
        
        // Note: I added a new "Edit" button below
        list.innerHTML += `
            <li class="task-item">
                <div class="task-content">
                    <div class="task-title">${task.title}</div>
                    <div class="task-desc">${task.description}</div>
                    <span class="badge ${badgeClass}">${task.status}</span>
                </div>
                <div style="display: flex; gap: 0.5rem;">
                    <button onclick="loadTaskIntoForm(${task.id}, '${escapeHtml(task.title)}', '${escapeHtml(task.description)}', '${task.status}')" 
                            class="delete-btn" style="color: var(--primary);">
                        Edit
                    </button>
                    <button onclick="deleteTask(${task.id})" class="delete-btn">
                        Delete
                    </button>
                </div>
            </li>
        `;
    });
}

// Helper to prevent quotes breaking the function arguments
function escapeHtml(text) {
    if (!text) return '';
    return text.replace(/'/g, "\\'"); 
}

// Initial Load
fetchTasks();
