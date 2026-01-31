# Troubleshooting - Guia de Resolução de Problemas

Este documento ajuda você a resolver problemas comuns que podem surgir durante o desenvolvimento.

## 🚨 Problemas Backend (Django)

### Erro: ModuleNotFoundError

**Problema:** `ModuleNotFoundError: No module named 'apps.users'`

**Solução:**
```bash
# Certifique-se de estar no diretório backend
cd backend

# Ative o ambiente virtual
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate

# Instale as dependências
pip install -r requirements.txt
```

### Erro: No such table

**Problema:** `django.db.utils.OperationalError: no such table: apps_users_customuser`

**Solução:**
```bash
cd backend

# Execute as migrações
python manage.py makemigrations
python manage.py migrate

# Se ainda não funcionar, apague o banco e comece novamente
rm db.sqlite3
python manage.py migrate
python manage.py createsuperuser
```

### Erro: Secret key not found

**Problema:** `Erro relacionado a SECRET_KEY`

**Solução:**
```bash
# Crie arquivo .env
cp .env.example .env

# Edit .env e adicione uma SECRET_KEY
# Pode gerar uma assim:
python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())'
```

### Erro de CORS

**Problema:** `Access to XMLHttpRequest at 'http://localhost:8000/api/...' from origin 'http://localhost:3000' has been blocked by CORS policy`

**Solução:**
```python
# No backend/config/settings.py
CORS_ALLOWED_ORIGINS = [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
]

# Certifique-se de que django-cors-headers está instalado
pip install django-cors-headers

# E que CORS middleware está ativo em settings.py
MIDDLEWARE = [
    ...
    'corsheaders.middleware.CorsMiddleware',
    ...
]
```

### Erro ao fazer upload de imagem

**Problema:** `IOError: [Errno 2] No such file or directory: '/path/to/media/...`

**Solução:**
```bash
cd backend

# Crie as pastas de mídia
mkdir -p media/profile_images
mkdir -p media/post_images

# Atribua permissões (Linux/Mac)
chmod -R 755 media/
```

### Erro de Migração

**Problema:** `Conflicting migrations detected`

**Solução:**
```bash
# Liste as migrações
python manage.py showmigrations

# Se houver conflitos, remova arquivos de migração problemáticos
# e recrie as migrações

python manage.py makemigrations --noinput
python manage.py migrate

# Se tudo falhar, comece do zero
python manage.py migrate --zero
python manage.py makemigrations
python manage.py migrate
```

### Erro de Autenticação JWT

**Problema:** `Authentication credentials were not provided` ou `Invalid token`

**Solução:**
```bash
# Verifique se está enviando o token correto
# No frontend, o token deve estar em localStorage

# Verifique no navegador:
# localStorage.getItem('access_token')

# Se não existir, faça login novamente
```

### Porta 8000 já está em uso

**Problema:** `Address already in use`

**Solução:**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :8000
kill -9 <PID>

# Ou use uma porta diferente
python manage.py runserver 8001
```

## 🎨 Problemas Frontend (React)

### Erro: npm command not found

**Problema:** `npm: command not found`

**Solução:**
- Instale Node.js de [nodejs.org](https://nodejs.org)
- Reinicie seu terminal
- Verifique: `node --version` e `npm --version`

### Erro: React is not defined

**Problema:** `'React' is not defined`

**Solução:**
```javascript
// Adicione no topo do arquivo
import React from 'react';
```

### Módulo CSS não encontrado

**Problema:** `Error: Can't resolve './App.css'`

**Solução:**
```bash
cd frontend

# Verifique se o arquivo existe
ls src/App.css

# Certifique-se de que o caminho está correto
# e que o arquivo é um .css válido
```

### Erro de dependência

**Problema:** `Could not resolve 'react-router-dom'`

**Solução:**
```bash
cd frontend

# Limpe cache e reinstale
rm -rf node_modules
npm install

# Ou instale apenas o pacote faltante
npm install react-router-dom
```

### Hot reload não funciona

**Problema:** O navegador não atualiza automaticamente

**Solução:**
```bash
# Reinicie o servidor
npm start

# Se não funcionar, limpe cache
rm -rf node_modules/.cache
npm start
```

### Porta 3000 já está em uso

**Problema:** `Something is already running on port 3000`

**Solução:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :3000
kill -9 <PID>

# Ou use uma porta diferente
PORT=3001 npm start
```

### Build falha

**Problema:** Erro durante `npm run build`

**Solução:**
```bash
cd frontend

# Limpe cache
npm cache clean --force

# Atualize dependências
npm install

# Tente novamente
npm run build

# Se persistir, verifique erros
npm run build 2>&1 | head -50
```

### Axios não consigue conectar

**Problema:** `Error: Network Error`

**Solução:**
1. Verifique se o backend está rodando (`http://localhost:8000`)
2. Verifique se CORS está configurado
3. Verificar console do navegador (F12)
4. Verifique se a URL da API está correta em `src/services/api.js`

## 🔗 Problemas de Conexão

### Frontend não consegue conectar ao Backend

**Solução:**
```bash
# 1. Verifique se ambos estão rodando
# Terminal 1 (Backend)
cd backend
python manage.py runserver

# Terminal 2 (Frontend)
cd frontend
npm start

# 2. Verifique URLs
# No src/services/api.js:
const API_BASE_URL = 'http://localhost:8000/api';

# 3. Verifique CORS no backend
# settings.py deve ter:
CORS_ALLOWED_ORIGINS = ['http://localhost:3000']
```

### Erro 404 em endpoints

**Problema:** `POST http://localhost:8000/api/users/ 404`

**Solução:**
```bash
# Verifique se as URLs estão configuradas corretamente
# backend/config/urls.py deve ter:
path('api/users/', include('apps.users.urls')),
path('api/posts/', include('apps.posts.urls')),

# Verifique se os apps estão instalados
# settings.py deve ter:
INSTALLED_APPS = [
    ...
    'apps.users',
    'apps.posts',
    ...
]
```

## 🐛 Debugging

### Ativar modo debug

**Django:**
```python
# settings.py
DEBUG = True  # Apenas em desenvolvimento!

# Para logs detalhados
import logging
logging.basicConfig(level=logging.DEBUG)
```

**React:**
```javascript
// Instale React DevTools
// Chrome: React Developer Tools extension

// Logs no console
console.log('Debug:', variable);
console.error('Error:', error);
```

### Verificar banco de dados

```bash
# SQLite
cd backend
sqlite3 db.sqlite3

# PostgreSQL
psql -U postgres -d twitter_clone
SELECT * FROM apps_users_customuser;
```

## 📝 Logs e Monitoring

### Backend logs

```bash
# Ver logs do servidor
python manage.py runserver --verbosity=2

# Salvar logs em arquivo
python manage.py runserver > debug.log 2>&1
```

### Frontend logs

```bash
# Abrir DevTools (F12)
# Console tab mostra todos os logs
```

## 🆘 Quando Tudo Falha

### Reset completo

```bash
# Backend
cd backend
rm db.sqlite3
rm -rf __pycache__
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser

# Frontend
cd frontend
rm -rf node_modules
npm install
npm start
```

### Verificar ambiente

```bash
# Python version
python --version  # Deve ser 3.8+

# Node version
node --version  # Deve ser 14+
npm --version   # Deve ser 6+

# Dependências
pip list  # Backend
npm list  # Frontend
```

## 📞 Obtendo Ajuda

Se nenhuma solução funcionar:

1. Procure no [Stack Overflow](https://stackoverflow.com)
2. Verifique a [documentação do Django](https://docs.djangoproject.com)
3. Verifique a [documentação do React](https://react.dev)
4. Abra uma issue no [repositório do GitHub](https://github.com)

---

**Dica:** Ative o console do navegador (F12) para ver erros detalhados!
