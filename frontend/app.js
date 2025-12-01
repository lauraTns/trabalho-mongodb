
const API_BASE = 'http://localhost:3000';
let usersCache = [];

function showTab(tabId) {
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
}

// Status
async function checkHealth() {
    const response = await fetch(`${API_BASE}/health`);
    const data = await response.text();
    document.getElementById('healthStatus').textContent = `Status: ${data}`;
}

// Usuários
async function fetchUsers() {
    const response = await fetch(`${API_BASE}/users`);
    const users = await response.json();
    usersCache = users;
    const container = document.getElementById('userCards');
    container.innerHTML = '';
    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'user-card';
        card.innerHTML = `<strong>${user.name}</strong><br>${user.email}`;
        const btnDelete = document.createElement('button');
        btnDelete.className = 'btn-delete';
        btnDelete.innerHTML = '<i class="fa-solid fa-trash"></i>'; 
        btnDelete.onclick = () => deleteUser(user._id);
        card.appendChild(btnDelete);
        container.appendChild(card);
    });
    loadUserOptions(users);
}

async function addUser() {
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    if (!name || !email) return alert('Preencha nome e email!');
    await fetch(`${API_BASE}/users`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email }) });
    document.getElementById('nameInput').value = '';
    document.getElementById('emailInput').value = '';
    fetchUsers();
}

async function deleteUser(id) {
    await fetch(`${API_BASE}/users/${id}`, { method: 'DELETE' });
    fetchUsers();
}

function loadUserOptions(users) {
    const select = document.getElementById('userSelect');
    const filterSelect = document.getElementById('filterUserSelect');
    const analyticsSelect = document.getElementById('analyticsUserSelect');
    select.innerHTML = ''; filterSelect.innerHTML = '<option value="">Todos</option>'; analyticsSelect.innerHTML = '<option value="">Todos</option>';
    users.forEach(user => {
        const option = document.createElement('option');
        option.value = user._id;
        option.textContent = user.name;
        select.appendChild(option);
        const option2 = document.createElement('option');
        option2.value = user._id;
        option2.textContent = user.name;
        filterSelect.appendChild(option2);
        const option3 = document.createElement('option');
        option3.value = user._id;
        option3.textContent = user.name;
        analyticsSelect.appendChild(option3);
    });
}

// Tarefas
async function fetchTasks(userId = '') {
    const url = userId ? `${API_BASE}/tasks?userId=${userId}` : `${API_BASE}/tasks`;
    const response = await fetch(url);
    const tasks = await response.json();
    const container = document.getElementById('taskCards');
    container.innerHTML = '';
    tasks.forEach(task => {
        const userName = usersCache.find(u => u._id === task.userId)?.name || 'Desconhecido';
        const card = document.createElement('div');
        card.className = 'task-card';
        card.innerHTML = `<h3>${task.title} ${task.done ? '(✅)' : ''}</h3>`;
        const details = document.createElement('div');
        details.className = 'task-details';
        details.innerHTML = `
            <p><strong>Responsável:</strong> ${userName}</p>
            <p><strong>Status:</strong> ${task.done ? 'Concluída' : 'Pendente'}</p>
            <p><strong>Tags:</strong> ${task.tags.join(', ') || 'Nenhuma'}</p>
            <p><strong>Data de Entrega:</strong> ${task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'Não definida'}</p>
            <p><strong>Criada em:</strong> ${new Date(task.createdAt).toLocaleString()}</p>
        `;
        const actions = document.createElement('div');
        actions.className = 'task-actions';
        const btnDelete = document.createElement('button');
        btnDelete.className = 'btn-delete';
        btnDelete.innerHTML = '<i class="fa-solid fa-trash"></i>'; 
        btnDelete.onclick = () => deleteTask(task._id);
        const btnComplete = document.createElement('button');
        btnComplete.className = 'btn-complete';
        btnComplete.innerHTML = '<i class="fa-solid fa-check"></i>'; 
        btnComplete.onclick = () => markDone(task._id);
        actions.appendChild(btnDelete);
        if (!task.done) actions.appendChild(btnComplete);
        card.appendChild(details);
        card.appendChild(actions);
        card.onclick = () => card.classList.toggle('expanded');
        container.appendChild(card);
    });
}

async function addTask() {
    const title = document.getElementById('taskInput').value.trim();
    const tags = document.getElementById('tagsInput').value.split(',').map(t => t.trim()).filter(t => t);
    const dueDate = document.getElementById('dueDateInput').value;
    const userId = document.getElementById('userSelect').value;
    if (!title || !userId) return alert('Título e usuário são obrigatórios!');
    await fetch(`${API_BASE}/tasks`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, tags, dueDate, userId }) });
    document.getElementById('taskInput').value = ''; document.getElementById('tagsInput').value = ''; document.getElementById('dueDateInput').value = '';
    fetchTasks();
}

async function deleteTask(id) {
    await fetch(`${API_BASE}/tasks/${id}`, { method: 'DELETE' });
    fetchTasks();
}

async function markDone(id) {
    await fetch(`${API_BASE}/tasks/${id}/done`, { method: 'PATCH' });
    fetchTasks();
}

function filterTasks() {
    const userId = document.getElementById('filterUserSelect').value;
    fetchTasks(userId);
}

// Analytics
async function fetchAnalytics() {
    const userId = document.getElementById('analyticsUserSelect').value;
    const url = userId ? `${API_BASE}/tasks/analytics/top-tags?userId=${userId}` : `${API_BASE}/tasks/analytics/top-tags`;
    const response = await fetch(url);
    const data = await response.json();
    const list = document.getElementById('analyticsList');
    list.innerHTML = '';
    if (data.length === 0) {
        list.innerHTML = '<li>Nenhuma tag encontrada.</li>';
        return;
    }
    data.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.tag}: ${item.count}`;
        list.appendChild(li);
    });
}

fetchUsers();
fetchTasks();
