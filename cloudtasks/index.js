const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const DB_FILE = './tasks.json';

if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([]));
}

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.post('/api/tasks', (req, res) => {
    const { title, description, owner, status } = req.body;

    if (!title || !description || !owner || !status) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
    }

    const tasks = JSON.parse(fs.readFileSync(DB_FILE));

    const newTask = {
        id: Date.now().toString(),
        title,
        description,
        owner,
        status,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    fs.writeFileSync(DB_FILE, JSON.stringify(tasks, null, 2));

    return res.status(201).json({ message: 'Tarefa salva com sucesso!', id: newTask.id });
});

app.get('/api/tasks', (req, res) => {
    const tasks = JSON.parse(fs.readFileSync(DB_FILE));
    return res.status(200).json({ tasks, total: tasks.length });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});