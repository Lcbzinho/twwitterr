# Arquitetura do Sistema

## 🏗️ Arquitetura Geral

```
┌─────────────────────────────────────────────────────────────────┐
│                        Browser/Cliente                          │
└────────────────────────────────┬────────────────────────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │   React Frontend       │
                    │  (Port 3000)           │
                    │                        │
                    │ - Components           │
                    │ - Pages                │
                    │ - Services (Axios)     │
                    │ - Context (Auth)       │
                    └────────────┬────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │   HTTP/HTTPS           │
                    │   REST API             │
                    └────────────┬────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │  Django REST API       │
                    │  (Port 8000)           │
                    │                        │
                    │ - Users App            │
                    │ - Posts App            │
                    │ - JWT Auth             │
                    └────────────┬────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │   Database             │
                    │  SQLite/PostgreSQL     │
                    │                        │
                    │ - Users                │
                    │ - Posts                │
                    │ - Comments             │
                    │ - Relationships        │
                    └────────────────────────┘
```

## 🔄 Fluxo de Autenticação

```
┌──────────────┐
│   Usuário    │
└──────┬───────┘
       │
       │ 1. Registrar/Login
       ▼
┌──────────────────────────┐
│   Frontend (LoginPage)   │
│                          │
│ - Email/Senha            │
│ - Validação              │
└──────┬───────────────────┘
       │
       │ 2. POST /api/token/
       ▼
┌──────────────────────────┐
│  Backend (AuthService)   │
│                          │
│ - Validar credenciais    │
│ - Gerar JWT tokens       │
└──────┬───────────────────┘
       │
       │ 3. Access + Refresh Token
       ▼
┌──────────────────────────┐
│   Frontend (LocalStorage)│
│                          │
│ - Salva access_token     │
│ - Salva refresh_token    │
└──────┬───────────────────┘
       │
       │ 4. Requisições futuras com Authorization header
       ▼
┌──────────────────────────┐
│   JWT Validation         │
│                          │
│ - Validar signature      │
│ - Validar expiração      │
└──────┬───────────────────┘
       │
       ├─ Token válido ──▶ Autorizar requisição
       └─ Token expirado ─▶ Usar refresh token
```

## 🔀 Fluxo de Requisição de Post

```
┌────────────────────┐
│  Usuário digita    │
│  novo post        │
└────────┬───────────┘
         │
         ▼
┌────────────────────────────┐
│  Frontend - CreatePost     │
│                            │
│ - Valida conteúdo          │
│ - Prepara FormData         │
│ - Adiciona authorization   │
└────────┬───────────────────┘
         │
         │ POST /api/posts/
         ▼
┌────────────────────────────┐
│  Backend - PostViewSet     │
│                            │
│ - Autenticação JWT         │
│ - Validação de dados       │
│ - perform_create()         │
└────────┬───────────────────┘
         │
         ▼
┌────────────────────────────┐
│  Banco de Dados            │
│                            │
│ - Criar objeto Post        │
│ - Salvar no DB             │
└────────┬───────────────────┘
         │
         │ Response: Post criado
         ▼
┌────────────────────────────┐
│  Frontend - FeedPage       │
│                            │
│ - Recebe novo post         │
│ - Atualiza feed            │
│ - Exibe para usuário       │
└────────────────────────────┘
```

## 📱 Estrutura de Componentes React

```
App
├── AuthProvider
│   └── AppRoutes
│       ├── LoginPage
│       ├── RegisterPage
│       ├── FeedPage
│       │   ├── CreatePost
│       │   └── PostCard (map)
│       │       ├── CommentSection
│       │       │   └── CommentCard (map)
│       │       └── Actions (Like, Comment, Share)
│       └── ProfilePage
│           ├── UserInfo
│           ├── FollowButton
│           ├── Stats
│           └── UserPosts
└── useAuth Hook (Global State)
    ├── user
    ├── isAuthenticated
    ├── login()
    ├── logout()
    └── updateUser()
```

## 🗄️ Estrutura de Dados

### Tabelas do Banco de Dados

#### users_customuser
```sql
id                 INTEGER (PK)
username           VARCHAR(150) UNIQUE
email              VARCHAR(254) UNIQUE
password           VARCHAR(128)
first_name         VARCHAR(150)
last_name          VARCHAR(150)
bio                TEXT
profile_image      ImageField
cover_image        ImageField
location           VARCHAR(100)
website            URLField
birth_date         DateField
is_verified        BOOLEAN
created_at         DATETIME
updated_at         DATETIME
followers          ManyToMany (self)
following          ManyToMany (self.followers)
```

#### posts_post
```sql
id                 INTEGER (PK)
author_id          FK(users_customuser)
content            VARCHAR(280)
image              ImageField
created_at         DATETIME
updated_at         DATETIME
liked_by           ManyToMany (users_customuser)
```

#### posts_comment
```sql
id                 INTEGER (PK)
post_id            FK(posts_post)
author_id          FK(users_customuser)
content            VARCHAR(280)
created_at         DATETIME
updated_at         DATETIME
liked_by           ManyToMany (users_customuser)
```

## 🔌 Endpoints da API

### Users
```
GET    /api/users/                    # Listar usuários
POST   /api/users/                    # Registrar novo usuário
GET    /api/users/{id}/               # Obter dados de um usuário
PATCH  /api/users/{id}/               # Atualizar perfil
DELETE /api/users/{id}/               # Deletar conta
GET    /api/users/me/                 # Obter dados do logado
POST   /api/users/{id}/follow/        # Seguir usuário
POST   /api/users/{id}/unfollow/      # Deixar de seguir
GET    /api/users/{id}/followers/     # Listar seguidores
GET    /api/users/{id}/following/     # Listar seguindo
POST   /api/users/change_password/    # Mudar senha
```

### Posts
```
GET    /api/posts/                    # Listar todos os posts
POST   /api/posts/                    # Criar novo post
GET    /api/posts/{id}/               # Obter um post
PATCH  /api/posts/{id}/               # Editar post próprio
DELETE /api/posts/{id}/               # Deletar post próprio
GET    /api/posts/feed/               # Feed do usuário
GET    /api/posts/trending/           # Posts em tendência
POST   /api/posts/{id}/like/          # Curtir post
POST   /api/posts/{id}/unlike/        # Descurtir post
POST   /api/posts/{id}/comment/       # Adicionar comentário
```

### Comments
```
GET    /api/comments/                 # Listar comentários
GET    /api/comments/{id}/            # Obter comentário
PATCH  /api/comments/{id}/            # Editar comentário próprio
DELETE /api/comments/{id}/            # Deletar comentário próprio
POST   /api/comments/{id}/like/       # Curtir comentário
POST   /api/comments/{id}/unlike/     # Descurtir comentário
```

### Autenticação
```
POST   /api/token/                    # Login (obter tokens)
POST   /api/token/refresh/            # Renovar access token
```

## 🔐 Fluxo de Segurança

```
┌─────────────────────────────────────┐
│   Usuário faz requisição            │
│   com Authorization header          │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│   JWT Middleware valida token       │
│   - Verifica assinatura             │
│   - Verifica expiração              │
└────────────┬────────────────────────┘
             │
       ┌─────┴──────┐
       │             │
       ▼             ▼
   Válido      Expirado
       │             │
       │             ├─▶ Tentar refresh
       │             │   ├─ Se sucesso ──▶ Autorizar
       │             │   └─ Se falhar ──▶ 401 Unauthorized
       │             │
       ▼             ▼
   Autorizar   Logout obrigatório
   requisição  Retornar ao login
       │
       ▼
┌─────────────────────────────────────┐
│   Validar permissões                │
│   - Usuário autenticado?            │
│   - Pode editar este recurso?       │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│   Executar lógica                   │
│   Retornar resposta                 │
└─────────────────────────────────────┘
```

## 🚀 Fluxo de Deployment

```
┌──────────────────┐
│   Desenvolvimento │
│   (Local)         │
└────────┬──────────┘
         │
         │ git push origin main
         ▼
┌──────────────────────────┐
│   GitHub Repository      │
│   - Trigger CI/CD        │
│   - Run tests            │
│   - Build artifacts      │
└────────┬─────────────────┘
         │
         │ Deploy automaticamente
         ▼
┌──────────────────────────┐
│   Backend (Railway/      │
│   Heroku/Render)         │
│   - Build app            │
│   - Migrate DB           │
│   - Start server         │
└────────┬─────────────────┘
         │
         │ Deploy frontend
         ▼
┌──────────────────────────┐
│   Frontend (Vercel/      │
│   Netlify)               │
│   - Build React app      │
│   - Deploy assets        │
│   - Configure DNS        │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│   Produção               │
│   - Users acessam app    │
│   - Monitoramento ativo  │
│   - Logs centralizados   │
└──────────────────────────┘
```

## 📊 Relacionamentos de Dados

```
┌──────────────────────┐
│    CustomUser        │
├──────────────────────┤
│ id                   │
│ username             │
│ email                │
│ password             │
│ profile_image        │
│ followers (M2M)◄──┐  │
│ following (M2M) ──┼─►│
└──────────────────────┘
         ▲ 1      ▲ N
         │        │
         │  Post  │ Comment
         │  (FK)  │ (FK)
         │        │
┌────────┴──────────────┐         ┌──────────────────┐
│      Post            │◄────────┤  Comment         │
├──────────────────────┤ 1      N├──────────────────┤
│ id                   │         │ id               │
│ author (FK)          │◄────────│ author (FK)      │
│ content              │         │ content          │
│ image                │         │ post (FK)        │
│ created_at           │         │ created_at       │
│ liked_by (M2M)◄──┐   │         │ liked_by (M2M)   │
└──────────────────┼───┘         └──────────────────┘
                   │
            CustomUser (M2M)
```

---

Esta arquitetura garante escalabilidade, segurança e boas práticas de desenvolvimento web moderno!
