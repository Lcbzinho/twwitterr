# Twitter Clone - Rede Social

Um clone completo do Twitter construído com Django REST Framework no backend e React no frontend.

## 🚀 Recursos

### ✅ Implementados
- ✓ Sistema de autenticação com JWT
- ✓ Cadastro e login de usuários
- ✓ Criação e edição de perfil
- ✓ Seguir/Deixar de seguir usuários
- ✓ Feed de posts (tweets)
- ✓ Criar, editar e deletar posts
- ✓ Curtir posts
- ✓ Comentários em posts
- ✓ Upload de imagens
- ✓ Pagginação
- ✓ API REST completa

## 📋 Requisitos do Projeto

- [x] Sistema de Autenticação e Criação de Conta
- [x] Configuração de Perfil
- [x] Sistema de Seguir e Feed de Notícias
- [x] Interações nas Postações (Curtidas e Comentários)
- [ ] Implantação e Entrega Final (Em desenvolvimento)

## 🛠️ Tecnologias

### Backend
- Python 3.9+
- Django 4.2.8
- Django REST Framework 3.14.0
- Django JWT (djangorestframework-simplejwt)
- PostgreSQL / SQLite

### Frontend
- React 18.2.0
- React Router DOM 6.20.0
- Axios 1.6.0
- Tailwind CSS 3.4.0

## 📁 Estrutura do Projeto

```
twitter-clone/
├── backend/
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   ├── apps/
│   │   ├── users/
│   │   │   ├── models.py
│   │   │   ├── serializers.py
│   │   │   ├── views.py
│   │   │   └── urls.py
│   │   └── posts/
│   │       ├── models.py
│   │       ├── serializers.py
│   │       ├── views.py
│   │       └── urls.py
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## 🚀 Como Iniciar

### Backend

1. **Clonar o repositório**
```bash
git clone <repository-url>
cd twitter-clone/backend
```

2. **Criar ambiente virtual**
```bash
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

3. **Instalar dependências**
```bash
pip install -r requirements.txt
```

4. **Configurar variáveis de ambiente**
```bash
cp .env.example .env
```

5. **Executar migrações**
```bash
python manage.py makemigrations
python manage.py migrate
```

6. **Criar superusuário (Admin)**
```bash
python manage.py createsuperuser
```

7. **Executar servidor**
```bash
python manage.py runserver
```

O backend estará disponível em `http://localhost:8000`

### Frontend

1. **Navegar para a pasta do frontend**
```bash
cd twitter-clone/frontend
```

2. **Instalar dependências**
```bash
npm install
```

3. **Iniciar o servidor de desenvolvimento**
```bash
npm start
```

O frontend estará disponível em `http://localhost:3000`

## 📚 API Documentation

### Autenticação

#### Login
```
POST /api/token/
Content-Type: application/json

{
  "username": "seu_usuario",
  "password": "sua_senha"
}

Response:
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Registrar
```
POST /api/users/
Content-Type: application/json

{
  "username": "novo_usuario",
  "email": "usuario@email.com",
  "first_name": "Nome",
  "last_name": "Sobrenome",
  "password": "senha123",
  "password2": "senha123"
}
```

### Usuários

#### Obter dados do usuário logado
```
GET /api/users/me/
Authorization: Bearer {access_token}
```

#### Obter perfil de usuário
```
GET /api/users/{user_id}/
```

#### Atualizar perfil
```
PATCH /api/users/{user_id}/
Authorization: Bearer {access_token}
Content-Type: multipart/form-data

{
  "first_name": "Novo Nome",
  "bio": "Nova bio",
  "profile_image": <arquivo>,
  ...
}
```

#### Seguir usuário
```
POST /api/users/{user_id}/follow/
Authorization: Bearer {access_token}
```

#### Deixar de seguir usuário
```
POST /api/users/{user_id}/unfollow/
Authorization: Bearer {access_token}
```

#### Listar seguidores
```
GET /api/users/{user_id}/followers/
```

#### Listar pessoas que o usuário segue
```
GET /api/users/{user_id}/following/
```

### Posts

#### Listar todos os posts
```
GET /api/posts/
```

#### Obter feed do usuário
```
GET /api/posts/feed/
Authorization: Bearer {access_token}
```

#### Obter posts em tendência
```
GET /api/posts/trending/
```

#### Criar post
```
POST /api/posts/
Authorization: Bearer {access_token}
Content-Type: multipart/form-data

{
  "content": "Meu novo tweet",
  "image": <arquivo> (opcional)
}
```

#### Curtir post
```
POST /api/posts/{post_id}/like/
Authorization: Bearer {access_token}
```

#### Descurtir post
```
POST /api/posts/{post_id}/unlike/
Authorization: Bearer {access_token}
```

#### Adicionar comentário
```
POST /api/posts/{post_id}/comment/
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "content": "Meu comentário"
}
```

## 🔐 Autenticação

O sistema utiliza **JWT (JSON Web Tokens)** para autenticação:

1. Login retorna `access_token` (curta duração) e `refresh_token` (longa duração)
2. `access_token` deve ser enviado no header: `Authorization: Bearer {token}`
3. Quando expirar, use o `refresh_token` para obter um novo `access_token`

## 🌍 Variáveis de Ambiente (Backend)

Crie um arquivo `.env` na pasta `backend/`:

```env
DEBUG=True
SECRET_KEY=sua-chave-secreta-aqui
ALLOWED_HOSTS=localhost,127.0.0.1

DATABASE_URL=sqlite:///db.sqlite3
# ou para PostgreSQL:
# DATABASE_URL=postgresql://usuario:senha@localhost:5432/twitter_clone

CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:8000

ACCESS_TOKEN_LIFETIME=3600
REFRESH_TOKEN_LIFETIME=604800
```

## 📦 Deployment

### Opções recomendadas:

- **Backend**: Heroku, Render, Railway, PythonAnywhere
- **Frontend**: Vercel, Netlify, GitHub Pages
- **Banco de Dados**: PostgreSQL na nuvem (Railway, Heroku, AWS RDS)

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é licenciado sob a MIT License - veja o arquivo LICENSE para detalhes.

## 👨‍💻 Autor

Criado como projeto educacional para fins de aprendizado.

## 🐛 Issues e Sugestões

Se encontrar algum bug ou tiver sugestões, abra uma issue no repositório.

---

**Status**: Em Desenvolvimento 🚧
