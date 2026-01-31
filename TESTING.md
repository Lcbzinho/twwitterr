# Guia de Testes

Este guia ajuda você a testar a aplicação Twitter Clone e validar que tudo está funcionando.

## ✅ Testes Manuais

### 1. Inicializar a Aplicação

```bash
# Terminal 1 - Backend
cd backend
python -m venv venv
venv\Scripts\activate  # Windows ou: source venv/bin/activate (Linux/Mac)
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

# Terminal 2 - Frontend
cd frontend
npm install
npm start
```

### 2. Testar Autenticação

#### Teste de Registro
1. Acesse http://localhost:3000
2. Clique em "Cadastre-se"
3. Preencha os dados:
   - Username: `testuser1`
   - Email: `test1@example.com`
   - Nome: `Test`
   - Sobrenome: `User`
   - Senha: `TestPass123!`
4. Clique em "Cadastrar"
5. ✅ Esperado: Redirecionar para login

#### Teste de Login
1. Na página de login, use as credenciais:
   - Username: `testuser1`
   - Password: `TestPass123!`
2. Clique em "Entrar"
3. ✅ Esperado: Acessar o feed

#### Verificar Tokens
1. Abra DevTools (F12)
2. Vá para Application/Storage
3. Verifique localStorage:
   - `access_token` deve existir
   - `refresh_token` deve existir

### 3. Testar Feed

#### Criar Post
1. No feed, digite na caixa de texto
2. Escreva: "Olá, este é meu primeiro tweet! 🚀"
3. Clique em "Postar"
4. ✅ Esperado: Post aparece no topo do feed

#### Verifica Limite de Caracteres
1. Tente digitar mais de 280 caracteres
2. ✅ Esperado: Botão de postar fica desabilitado

#### Upload de Imagem
1. Clique no ícone de câmera
2. Selecione uma imagem local
3. Escreva um texto
4. Clique em "Postar"
5. ✅ Esperado: Post com imagem aparece no feed

### 4. Testar Interações

#### Curtir Post
1. Hover em um post seu
2. Clique no coração
3. ✅ Esperado: Coração fica vermelho e contador aumenta

#### Descurtir Post
1. Clique no coração vermelho
2. ✅ Esperado: Coração volta a branco e contador diminui

#### Adicionar Comentário
1. Clique em "Comentar" em um post
2. Digite um comentário
3. Clique em "Responder"
4. ✅ Esperado: Comentário aparece abaixo do post

### 5. Testar Perfil

#### Acessar Perfil
1. Clique na sua foto de perfil (ícone no canto)
2. ✅ Esperado: Página do perfil carrega

#### Editar Perfil
1. Na página do perfil, clique em "Editar Perfil"
2. Mude alguns dados:
   - Nome: "Novo Nome"
   - Bio: "Minha nova bio"
3. Clique em "Salvar"
4. ✅ Esperado: Dados são atualizados

#### Foto de Perfil
1. No formulário de edição, carregue uma nova foto
2. Clique em "Salvar"
3. ✅ Esperado: Foto aparece no perfil

### 6. Testar Seguir

#### Criar Segundo Usuário
1. Logout (se usar a mesma aba)
2. Acesse http://localhost:3000
3. Crie outro usuário:
   - Username: `testuser2`
   - Email: `test2@example.com`
4. Fazer login com `testuser2`

#### Seguir Usuário
1. Tente acessar o perfil de `testuser1`
   - Pode procurar na barra ou ajustar URL para `/profile/testuser1`
2. Clique em "Seguir"
3. ✅ Esperado: Botão muda para "Seguindo"

#### Feed de Seguidos
1. Faça login com `testuser1`
2. Crie um post
3. Faça login com `testuser2`
4. Acesse o Feed
5. ✅ Esperado: Post de `testuser1` aparece no feed

## 🧪 Testes Automatizados

### Testes Backend

```bash
cd backend

# Rodar todos os testes
python manage.py test

# Rodar testes de um app específico
python manage.py test apps.users
python manage.py test apps.posts

# Rodar com verbosidade
python manage.py test --verbosity=2

# Rodar um teste específico
python manage.py test apps.users.tests.UserTestCase.test_user_creation

# Com coverage
pip install coverage
coverage run --source='.' manage.py test
coverage report
coverage html  # Gera relatório HTML
```

### Testes Frontend

```bash
cd frontend

# Rodar testes
npm test

# Com coverage
npm test -- --coverage

# Modo watch
npm test -- --watch

# Teste específico
npm test -- CreatePost
```

## 🔍 Testes com Postman/Insomnia

### Importar Variáveis de Ambiente

Crie um arquivo `postman_env.json`:

```json
{
  "id": "twitter-clone-env",
  "name": "Twitter Clone",
  "values": [
    {
      "key": "BASE_URL",
      "value": "http://localhost:8000/api",
      "enabled": true
    },
    {
      "key": "ACCESS_TOKEN",
      "value": "",
      "enabled": true
    }
  ]
}
```

### Testes de Endpoints

#### 1. Registrar Usuário
```
POST {{BASE_URL}}/users/
Content-Type: application/json

{
  "username": "postmanuser",
  "email": "postman@example.com",
  "first_name": "Postman",
  "last_name": "User",
  "password": "TestPass123!",
  "password2": "TestPass123!"
}
```

#### 2. Login
```
POST {{BASE_URL}}/token/
Content-Type: application/json

{
  "username": "postmanuser",
  "password": "TestPass123!"
}
```
**Copie o `access` e coloque em ACCESS_TOKEN**

#### 3. Obter Usuário Logado
```
GET {{BASE_URL}}/users/me/
Authorization: Bearer {{ACCESS_TOKEN}}
```

#### 4. Criar Post
```
POST {{BASE_URL}}/posts/
Authorization: Bearer {{ACCESS_TOKEN}}
Content-Type: application/json

{
  "content": "Teste via Postman!"
}
```

#### 5. Listar Posts
```
GET {{BASE_URL}}/posts/
```

#### 6. Curtir Post
```
POST {{BASE_URL}}/posts/1/like/
Authorization: Bearer {{ACCESS_TOKEN}}
```

#### 7. Comentar Post
```
POST {{BASE_URL}}/posts/1/comment/
Authorization: Bearer {{ACCESS_TOKEN}}
Content-Type: application/json

{
  "content": "Ótimo post!"
}
```

## 📋 Checklist de Testes

### Autenticação
- [ ] Registro com dados válidos
- [ ] Registro com username duplicado (erro)
- [ ] Registro com email duplicado (erro)
- [ ] Registro com senhas diferentes (erro)
- [ ] Login com credenciais corretas
- [ ] Login com credenciais incorretas (erro)
- [ ] Logout funciona
- [ ] Token refresh automático

### Usuário
- [ ] Carregar perfil próprio
- [ ] Editar perfil próprio
- [ ] Não conseguir editar perfil de outro
- [ ] Upload de foto de perfil
- [ ] Ver lista de seguidores
- [ ] Ver lista de seguindo

### Posts
- [ ] Criar post com texto
- [ ] Criar post com imagem
- [ ] Editar post próprio
- [ ] Não conseguir editar post de outro
- [ ] Deletar post próprio
- [ ] Não conseguir deletar post de outro
- [ ] Ver todos os posts
- [ ] Paginar posts
- [ ] Feed mostra apenas posts de seguidos

### Interações
- [ ] Curtir post
- [ ] Descurtir post
- [ ] Comentar em post
- [ ] Deletar comentário próprio
- [ ] Não conseguir deletar comentário de outro
- [ ] Curtir comentário
- [ ] Descurtir comentário

### Relacionamentos
- [ ] Seguir usuário
- [ ] Deixar de seguir
- [ ] Não conseguir seguir a si mesmo
- [ ] Contador de seguidores atualiza
- [ ] Contador de seguindo atualiza

### Erro e Edge Cases
- [ ] Acessar endpoints sem autenticação (quando requerido)
- [ ] Acessar endpoint que não existe (404)
- [ ] Enviar dados inválidos (400)
- [ ] Tentar editar com token expirado
- [ ] Desconexão e reconexão
- [ ] Múltiplas abas abertas

## 🐛 Verificar Logs

### Backend
```bash
# Ver logs em tempo real
python manage.py runserver 2>&1 | tee debug.log

# Verificar erros específicos
tail -f debug.log | grep ERROR

# Com nívelode debug mais alto
DEBUG=True python manage.py runserver --verbosity=2
```

### Frontend
```bash
# Console do navegador (F12)
# Devtools React (chrome extension)

# Ou em um arquivo
npm start 2>&1 | tee frontend.log
```

## 📊 Testes de Performance

### Backend
```bash
# Instale ferramentas
pip install django-extensions

# Analize queries
python manage.py shell
>>> from django.test.utils import CaptureQueriesContext
>>> from django.db import connection
>>> from apps.posts.models import Post
>>> with CaptureQueriesContext(connection) as context:
...     posts = Post.objects.all()[:10]
>>> print(f"Queries: {len(context)}")
```

### Frontend
```bash
# Lighthouse (integrado no Chrome DevTools)
# - Abra DevTools
# - Clique em "Lighthouse"
# - Analizar página

# Performance API
# No console:
>>> performance.timing
>>> performance.measure('nome', 'start', 'end')
```

## ✅ Testes de Aceitação

### Cenário 1: Novo Usuário
1. Registrar conta
2. Fazer login
3. Completar perfil
4. Criar primeiro post
5. Seguir um usuário
6. Ver feed personalizado

✅ **Esperado:** Fluxo completo funciona

### Cenário 2: Interação Social
1. Dois usuários criam contas
2. Usuário A segue Usuário B
3. Usuário B cria post
4. Usuário A vê post no feed
5. Usuário A curte o post
6. Usuário A comenta
7. Usuário B vê curtida e comentário

✅ **Esperado:** Todas as interações são refletidas em tempo real

### Cenário 3: Segurança
1. Usuário A tenta editar post de Usuário B
2. Sistema nega acesso
3. Usuário A tenta deletar post de Usuário B
4. Sistema nega acesso

✅ **Esperado:** Apenas o autor pode editar/deletar

## 🚨 Testes de Erro

### Teste 500 Error
```bash
# Para simular erro, comentar import importante:
# cd backend/config/settings.py
# Remova um INSTALLED_APPS

# Acesse a API
# ✅ Esperado: Erro 500 no log
```

### Teste 404 Error
```bash
# POST para endpoint inexistente
curl http://localhost:8000/api/inexistente/

# ✅ Esperado: 404 Not Found
```

### Teste 401 Unauthorized
```bash
# GET sem token
curl http://localhost:8000/api/users/me/

# ✅ Esperado: 401 Unauthorized
```

---

**Dica:** Use todos estes testes antes de fazer deploy em produção!
