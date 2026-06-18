# Todo List через Kubernetes deployment.yml

Проект содержит ToDo-приложение с серверным сохранением задач.

## Архитектура

В Kubernetes запускаются два отдельных Deployment:

1. `todo-api` — backend API на Node.js/Express. Он сохраняет задачи в файл `/app/data/todos.json`.
2. `todo-nginx` — отдельный Nginx-сервис. Он отдаёт frontend-файлы и проксирует запросы `/api/*` в backend-сервис `app`.

Для хранения задач используется `PersistentVolumeClaim` `todo-data-pvc`. Благодаря этому задачи сохраняются после перезапуска Pod'ов.

## Структура

```text
Todo-List/
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── css/
│   ├── normalize.css
│   └── style.css
├── img/
│   ├── check.png
│   ├── plus.png
│   ├── trash.png
│   └── uncheck.png
├── nginx/
│   ├── Dockerfile
│   └── default.conf
├── index.html
├── script.js
├── deployment.yml
├── docker-compose.yml
├── .dockerignore
└── README.md
```

## Сборка образов

```bash
docker build -t todo-list-api:latest ./backend
docker build -t todo-list-nginx:latest -f nginx/Dockerfile .
```

## Запуск в Kubernetes

```bash
kubectl apply -f deployment.yml
```

Проверить состояние:

```bash
kubectl get pods
kubectl get services
kubectl get pvc
```

## Открыть приложение

Если используется Docker Desktop Kubernetes, приложение обычно доступно по адресу:

```text
http://localhost:30080
```

Если используется Minikube:

```bash
minikube service todo-nginx-service
```

Или через port-forward:

```bash
kubectl port-forward service/todo-nginx-service 8080:80
```

После этого открыть:

```text
http://localhost:8080
```

## Удаление приложения

```bash
kubectl delete -f deployment.yml
```

Чтобы удалить сохранённые задачи, дополнительно удали PVC:

```bash
kubectl delete pvc todo-data-pvc
```

## API

Backend предоставляет endpoints:

- `GET /api/todos` — получить список задач;
- `POST /api/todos` — создать задачу;
- `PATCH /api/todos/:id` — изменить задачу;
- `DELETE /api/todos/:id` — удалить задачу;
- `GET /api/health` — проверка backend.
