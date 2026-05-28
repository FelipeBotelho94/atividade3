document.getElementById('taskForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const messageDiv = document.getElementById('message');
    messageDiv.className = '';
    messageDiv.textContent = '';

    const payload = {
        title: document.getElementById('title').value.trim(),
        description: document.getElementById('description').value.trim(),
        owner: document.getElementById('owner').value.trim(),
        status: document.getElementById('status').value
    };

    try {
        const response = await fetch('/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok) {
            messageDiv.textContent = '✅ ' + data.message + ' (ID: ' + data.id + ')';
            messageDiv.className = 'success';
            document.getElementById('taskForm').reset();
        } else {
            messageDiv.textContent = '❌ Erro: ' + data.error;
            messageDiv.className = 'error';
        }
    } catch (err) {
        messageDiv.textContent = '❌ Erro de conexão com o servidor.';
        messageDiv.className = 'error';
    }
});