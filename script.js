document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.todo-control');
  const input = document.querySelector('.header-input');
  const addButton = document.getElementById('add');
  const todoList = document.getElementById('todo');
  const completedList = document.getElementById('completed');
  const storageKey = 'todoData';
  const apiUrl = '/api/todos';

  if (!form || !input || !addButton || !todoList || !completedList) {
    console.error('Не найдены необходимые элементы ToDo-приложения');
    return;
  }

  let todoData = [];
  let isLoading = false;

  async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });

    if (!response.ok) {
      let message = 'Ошибка запроса к серверу';

      try {
        const error = await response.json();
        message = error.message || message;
      } catch (_) {
        // Сервер мог вернуть пустой или не JSON-ответ.
      }

      throw new Error(message);
    }

    if (response.status === 204) {
      return null;
    }

    return response.json();
  }

  function normalizeLocalStorageTodo(item) {
    if (typeof item === 'string') {
      const task = item.trim();
      return task ? { task, completed: false } : null;
    }

    if (item && typeof item === 'object') {
      const task = String(item.task || item.text || item.title || '').trim();
      return task ? { task, completed: Boolean(item.completed) } : null;
    }

    return null;
  }

  function readOldLocalStorageTodos() {
    try {
      const savedTodos = JSON.parse(localStorage.getItem(storageKey));

      if (!Array.isArray(savedTodos)) {
        return [];
      }

      return savedTodos.map(normalizeLocalStorageTodo).filter(Boolean);
    } catch (error) {
      console.warn('Не удалось прочитать старые данные из localStorage.', error);
      return [];
    }
  }

  async function migrateLocalStorageTodosIfNeeded() {
    const oldTodos = readOldLocalStorageTodos();

    if (!oldTodos.length || todoData.length) {
      return;
    }

    for (const item of oldTodos) {
      const createdTodo = await apiRequest(apiUrl, {
        method: 'POST',
        body: JSON.stringify({ task: item.task }),
      });

      if (item.completed) {
        await apiRequest(`${apiUrl}/${createdTodo.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ completed: true }),
        });
      }
    }

    localStorage.removeItem(storageKey);
    todoData = await apiRequest(apiUrl);
  }

  async function loadTodos() {
    setLoading(true);

    try {
      todoData = await apiRequest(apiUrl);
      await migrateLocalStorageTodosIfNeeded();
      render();
    } catch (error) {
      console.error(error);
      alert('Не удалось загрузить задачи с сервера. Проверьте, что backend-сервис запущен.');
    } finally {
      setLoading(false);
    }
  }

  function setLoading(value) {
    isLoading = value;
    input.disabled = value;
    addButton.disabled = value;
  }

  function createTodoItem(item) {
    const li = document.createElement('li');
    li.classList.add('todo-item');

    const text = document.createElement('span');
    text.classList.add('text-todo');
    text.textContent = item.task;

    const buttons = document.createElement('div');
    buttons.classList.add('todo-buttons');

    const removeButton = document.createElement('button');
    removeButton.classList.add('todo-remove');
    removeButton.type = 'button';
    removeButton.setAttribute('aria-label', 'Удалить задачу');

    const completeButton = document.createElement('button');
    completeButton.classList.add('todo-complete');
    completeButton.type = 'button';
    completeButton.setAttribute('aria-label', 'Переключить статус задачи');

    removeButton.addEventListener('click', async () => {
      if (isLoading) {
        return;
      }

      setLoading(true);

      try {
        await apiRequest(`${apiUrl}/${item.id}`, { method: 'DELETE' });
        todoData = todoData.filter((todo) => todo.id !== item.id);
        render();
      } catch (error) {
        console.error(error);
        alert('Не удалось удалить задачу на сервере.');
      } finally {
        setLoading(false);
      }
    });

    completeButton.addEventListener('click', async () => {
      if (isLoading) {
        return;
      }

      setLoading(true);

      try {
        const updatedTodo = await apiRequest(`${apiUrl}/${item.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ completed: !item.completed }),
        });

        todoData = todoData.map((todo) => (todo.id === item.id ? updatedTodo : todo));
        render();
      } catch (error) {
        console.error(error);
        alert('Не удалось изменить статус задачи на сервере.');
      } finally {
        setLoading(false);
      }
    });

    buttons.append(removeButton, completeButton);
    li.append(text, buttons);

    return li;
  }

  function render() {
    todoList.innerHTML = '';
    completedList.innerHTML = '';

    todoData.forEach((item) => {
      const li = createTodoItem(item);
      const list = item.completed ? completedList : todoList;
      list.append(li);
    });
  }

  async function addTodo() {
    const task = input.value.trim();

    if (!task || isLoading) {
      input.focus();
      return;
    }

    setLoading(true);

    try {
      const createdTodo = await apiRequest(apiUrl, {
        method: 'POST',
        body: JSON.stringify({ task }),
      });

      todoData.push(createdTodo);
      input.value = '';
      render();
    } catch (error) {
      console.error(error);
      alert('Не удалось сохранить задачу на сервере.');
    } finally {
      setLoading(false);
      input.focus();
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    addTodo();
  });

  addButton.addEventListener('click', (event) => {
    event.preventDefault();
    addTodo();
  });

  loadTodos();
});
