# Guia de Inicialização Rápida

## Para Windows

### Backend

```bash
# 1. Navegar para a pasta
cd backend

# 2. Criar ambiente virtual
python -m venv venv

# 3. Ativar ambiente virtual
venv\Scripts\activate

# 4. Instalar dependências
pip install -r requirements.txt

# 5. Copiar arquivo .env
copy .env.example .env

# 6. Executar migrações
python manage.py makemigrations
python manage.py migrate

# 7. Criar superusuário
python manage.py createsuperuser

# 8. Iniciar servidor
python manage.py runserver
```

### Frontend

```bash
# Em outro terminal
cd frontend

# Instalar dependências
npm install

# Iniciar servidor
npm start
```

## Para Linux/Mac

### Backend

```bash
cd backend

python3 -m venv venv
source venv/bin/activate

pip install -r requirements.txt

cp .env.example .env

python manage.py makemigrations
python manage.py migrate

python manage.py createsuperuser

python manage.py runserver
```

### Frontend

```bash
cd frontend

npm install
npm start
```

## Testes Rápidos

1. Acesse `http://localhost:3000`
2. Clique em "Cadastre-se"
3. Crie uma nova conta
4. Explore o feed
5. Crie posts
6. Siga outros usuários

## Admin Django

Acesse `http://localhost:8000/admin` com as credenciais do superusuário.
