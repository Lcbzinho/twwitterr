# Guia de Deploy

Este guia fornece instruções passo a passo para fazer deploy da aplicação Twitter Clone em diferentes plataformas.

## 🚀 Opções de Deploy

### Backend

#### 1. Heroku (Recomendado para iniciantes)

**Pré-requisitos:**
- Conta no Heroku
- Heroku CLI instalado
- Git instalado

**Passos:**

```bash
# 1. Fazer login no Heroku
heroku login

# 2. Criar aplicação
cd backend
heroku create seu-app-name

# 3. Adicionar banco de dados PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev

# 4. Configurar variáveis de ambiente
heroku config:set SECRET_KEY=sua-chave-secreta-aqui
heroku config:set DEBUG=False
heroku config:set ALLOWED_HOSTS=seu-app-name.herokuapp.com

# 5. Deploy
git push heroku main
```

#### 2. Railway

**Pré-requisitos:**
- Conta no Railway
- Projeto conectado ao GitHub

**Passos:**

1. Acesse [railway.app](https://railway.app)
2. Novo Projeto > GitHub Repo
3. Configure as variáveis de ambiente
4. O deploy é automático ao fazer push no GitHub

#### 3. Render

**Passos:**

1. Acesse [render.com](https://render.com)
2. New Web Service
3. Conecte seu repositório GitHub
4. Configure:
   - Build Command: `pip install -r requirements.txt && python manage.py migrate`
   - Start Command: `gunicorn config.wsgi:application`
5. Adicione variáveis de ambiente
6. Deploy

### Frontend

#### 1. Vercel (Recomendado)

**Pré-requisitos:**
- Conta no Vercel
- Vercel CLI instalado (opcional)

**Via GitHub:**
1. Acesse [vercel.com](https://vercel.com)
2. Import Project
3. Selecione seu repositório
4. Configure:
   - Build Command: `npm run build`
   - Output Directory: `build`
5. Deploy

**Via CLI:**
```bash
cd frontend
vercel
```

#### 2. Netlify

1. Acesse [netlify.com](https://netlify.com)
2. New site from Git
3. Conecte GitHub
4. Configure:
   - Build Command: `npm run build`
   - Publish Directory: `build`
5. Deploy

#### 3. GitHub Pages

```bash
# Adicione ao package.json
"homepage": "https://seu-usuario.github.io/twitter-clone",

# Instale gh-pages
npm install --save-dev gh-pages

# Adicione scripts
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

## 🗄️ Banco de Dados

### PostgreSQL

#### PostgreSQL.com (Gerenciado)

```bash
# 1. Criar banco de dados
# Acesse postgresql.com e crie um cluster

# 2. Obter URL de conexão
# DATABASE_URL=postgresql://user:password@host:port/dbname

# 3. Usar no backend
# Adicione a URL nas variáveis de ambiente
```

#### AWS RDS

```bash
# 1. Acesse AWS Console
# 2. RDS > Create Database
# 3. PostgreSQL Engine
# 4. Configure e create
# 5. Copie o endpoint
```

## 📋 Checklist de Deploy

### Antes de fazer deploy:

- [ ] Remover DEBUG=True
- [ ] Configurar SECRET_KEY forte
- [ ] Configurar ALLOWED_HOSTS
- [ ] Configurar CORS_ALLOWED_ORIGINS
- [ ] Testar localmente tudo funcionando
- [ ] Executar testes
- [ ] Verificar variáveis de ambiente
- [ ] Banco de dados migrado
- [ ] Státicos coletados
- [ ] Imagens com HTTPS

### Backend:

```bash
# 1. Testar
python manage.py test

# 2. Criar arquivo .env com variáveis
cp .env.example .env

# 3. Executar migrações localmente
python manage.py migrate

# 4. Coletar estáticos
python manage.py collectstatic

# 5. Fazer push
git add .
git commit -m "Deploy: Preparando para produção"
git push origin main
```

### Frontend:

```bash
# 1. Testar
npm test

# 2. Build
npm run build

# 3. Testar build localmente
npm install -g serve
serve -s build

# 4. Fazer push
git add .
git commit -m "Deploy: Build pronto para produção"
git push origin main
```

## 🔧 Variáveis de Ambiente (Produção)

### Backend

```env
DEBUG=False
SECRET_KEY=gerar-uma-chave-secreta-forte-aqui
ALLOWED_HOSTS=seu-domain.com,www.seu-domain.com
DATABASE_URL=postgresql://user:password@host:port/dbname
CORS_ALLOWED_ORIGINS=https://seu-frontend.com
ACCESS_TOKEN_LIFETIME=3600
REFRESH_TOKEN_LIFETIME=604800
```

### Frontend

Se o frontend estiver em domínio diferente:
- Configure a URL da API no arquivo de ambiente
- Certifique-se de que CORS está configurado no backend

## 📊 Monitoramento

### Backend
- Configure Sentry para error tracking
- Configure logging
- Monitor de performance

### Frontend
- Configure Google Analytics
- Monitor de erros
- Performance tracking

## 🔐 Segurança em Produção

### Backend
1. Usar HTTPS obrigatório
2. Configurar CSRF protection
3. Adicionar rate limiting
4. Validar inputs
5. Usar variáveis de ambiente
6. Backup automático do banco

### Frontend
1. Usar HTTPS
2. CSP Headers
3. Sanitizar inputs
4. Remover console.logs em produção

## 🚨 Troubleshooting

### Static files não aparecem
```bash
python manage.py collectstatic --clear --noinput
```

### Erro de CORS
Verifique CORS_ALLOWED_ORIGINS no settings.py

### Erro de banco de dados
1. Verifique DATABASE_URL
2. Verifique se o banco está acessível
3. Execute as migrações no banco remoto

### Erro 500 no servidor
1. Verifique logs
2. Verifique variáveis de ambiente
3. Execute migrations
4. Reinicie o serviço

## 📞 Suporte

Se tiver problemas durante o deploy:
1. Verifique os logs
2. Abra uma issue no GitHub
3. Consult a documentação da plataforma

---

**Bom deployment!** 🎉
