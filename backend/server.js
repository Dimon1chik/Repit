const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');
const express = require('express');

const app = express();
const port = Number(process.env.PORT || 3000);
const dataDir = process.env.DATA_DIR || path.join(__dirname, 'data');
const dataFile = path.join(dataDir, 'todos.json');

app.use(express.json());

async function ensureDataDir() {
  await fs.mkdir(dataDir, { recursive: true });
}

function normalizeTodo(item) {
  if (!item || typeof item !== 'object') {
    return null;
  }

  const task = String(item.task || item.text || item.title || '').trim();

  if (!task) {
    return null;
  }

  return {
    id: String(item.id || crypto.randomUUID()),
    task,
    completed: Boolean(item.completed),
    createdAt: item.createdAt || new Date().toISOString(),
  };
}

async function readTodos() {
  await ensureDataDir();

  try {
    const content = await fs.readFile(dataFile, 'utf8');
    const parsed = JSON.parse(content);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map(normalizeTodo).filter(Boolean);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }

    throw error;
  }
}

async function writeTodos(todos) {
  await ensureDataDir();
  const tempFile = `${dataFile}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(todos, null, 2), 'utf8');
  await fs.rename(tempFile, dataFile);
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/todos', async (req, res, next) => {
  try {
    const todos = await readTodos();
    res.json(todos);
  } catch (error) {
    next(error);
  }
});

app.post('/api/todos', async (req, res, next) => {
  try {
    const task = String(req.body.task || '').trim();

    if (!task) {
      return res.status(400).json({ message: 'Текст задачи не может быть пустым' });
    }

    const todos = await readTodos();
    const todo = {
      id: crypto.randomUUID(),
      task,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    todos.push(todo);
    await writeTodos(todos);

    res.status(201).json(todo);
  } catch (error) {
    next(error);
  }
});

app.patch('/api/todos/:id', async (req, res, next) => {
  try {
    const todos = await readTodos();
    const todo = todos.find((item) => item.id === req.params.id);

    if (!todo) {
      return res.status(404).json({ message: 'Задача не найдена' });
    }

    if (Object.prototype.hasOwnProperty.call(req.body, 'completed')) {
      todo.completed = Boolean(req.body.completed);
    }

    if (Object.prototype.hasOwnProperty.call(req.body, 'task')) {
      const task = String(req.body.task || '').trim();

      if (!task) {
        return res.status(400).json({ message: 'Текст задачи не может быть пустым' });
      }

      todo.task = task;
    }

    await writeTodos(todos);
    res.json(todo);
  } catch (error) {
    next(error);
  }
});

app.delete('/api/todos/:id', async (req, res, next) => {
  try {
    const todos = await readTodos();
    const nextTodos = todos.filter((item) => item.id !== req.params.id);

    if (nextTodos.length === todos.length) {
      return res.status(404).json({ message: 'Задача не найдена' });
    }

    await writeTodos(nextTodos);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: 'Внутренняя ошибка сервера' });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Todo API is running on port ${port}`);
});
