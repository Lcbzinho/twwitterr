# Inicializar Git e Push para GitHub

Este guia ajuda você a configurar o repositório Git e fazer o primeiro push para o GitHub.

## 1️⃣ Criar Repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Clique em "New" ou "+"
3. Clique em "New repository"
4. Preencha:
   - Repository name: `twitter-clone`
   - Description: "Um clone funcional do Twitter com Django e React"
   - Public (para fins educacionais)
5. **Não** inicialize com README (já temos um)
6. Clique em "Create repository"

## 2️⃣ Configurar Git Localmente

```bash
# Navegar para a pasta do projeto
cd twitter-clone

# Inicializar repositório Git
git init

# Configurar usuário (se não estiver configurado)
git config user.name "Seu Nome"
git config user.email "seu.email@example.com"

# Adicionar remote (substitua seu-usuario)
git remote add origin https://github.com/seu-usuario/twitter-clone.git

# Verificar remote
git remote -v
```

## 3️⃣ Criar .gitignore

Um `.gitignore` já existe em `backend/` e `frontend/`, mas vamos criar um global:

```bash
# Criar na raiz do projeto
cat > .gitignore << EOF
# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
env/
venv/
ENV/
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
*.egg-info/
.installed.cfg
*.egg

# Django
*.log
local_settings.py
/media
/staticfiles
db.sqlite3

# Node
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment variables
.env
.env.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Arquivos temporários
*.tmp
*.temp
EOF
```

## 4️⃣ Fazer o Primeiro Commit

```bash
# Adicionar todos os arquivos
git add .

# Ver status
git status

# Fazer commit
git commit -m "feat: Inicializa projeto Twitter Clone

- Configura estrutura Django REST
- Configura Frontend React
- Implementa modelos de usuário e posts
- Implementa autenticação JWT
- Adiciona documentação e guias"

# Renomear branch para main (se necessário)
git branch -M main

# Fazer push para GitHub
git push -u origin main
```

## 5️⃣ Configurações de Segurança no GitHub

1. Vá para Settings do repositório
2. Ative "Require a pull request review before merging"
3. Ative "Require status checks to pass before merging"
4. Configure Actions (CI/CD)

## 6️⃣ Criar GitHub Actions (CI/CD)

Crie `.github/workflows/tests.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  backend:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5

    steps:
    - uses: actions/checkout@v2
    
    - name: Set up Python
      uses: actions/setup-python@v2
      with:
        python-version: 3.11
    
    - name: Install dependencies
      run: |
        cd backend
        pip install -r requirements.txt
    
    - name: Run tests
      run: |
        cd backend
        python manage.py test

  frontend:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Set up Node
      uses: actions/setup-node@v2
      with:
        node-version: 18
    
    - name: Install dependencies
      run: |
        cd frontend
        npm ci
    
    - name: Run tests
      run: |
        cd frontend
        npm test -- --coverage
```

## 7️⃣ Tags e Releases

```bash
# Criar tag para versão
git tag -a v0.1.0 -m "Primeira versão - MVP"

# Fazer push de tags
git push origin v0.1.0

# No GitHub: Ir para Releases e criar Release
```

## 8️⃣ Branches de Desenvolvimento

Recomendações de branches:

```bash
# Criar branch develop
git checkout -b develop
git push -u origin develop

# Para features
git checkout -b feature/nome-da-feature develop

# Para bugfixes
git checkout -b bugfix/nome-do-bug develop
```

## 9️⃣ Colaboradores

Para adicionar colaboradores:

1. Settings > Collaborators
2. Clique em "Add people"
3. Procure o usuário
4. Escolha permissão

## 🔟 Webhook para Deploy Automático

Você pode configurar um webhook para deploy automático:

1. Settings > Webhooks
2. Add webhook
3. URL: sua-url-de-deploy
4. Events: Push events
5. Save

## 📋 Estrutura de Issues

Para manter o projeto organizado, use templates:

1. Settings > Issues > Set up templates
2. Crie templates para:
   - Bug report
   - Feature request
   - Documentation improvement

## 🔐 Segredos do GitHub

Para variáveis sensíveis (API keys, senhas):

1. Settings > Secrets and variables
2. New repository secret
3. Adicione o nome e valor

Usar em Actions:
```yaml
env:
  SECRET_KEY: ${{ secrets.SECRET_KEY }}
```

## 📊 Monitoramento

Ative:
1. Settings > Code security and analysis
2. Enable "Dependabot alerts"
3. Enable "Dependabot security updates"

## 🎯 Primeiros Passos Após Push

1. Abra issues para features futuras
2. Crie um Projects board
3. Configure milestones
4. Convide colaboradores

---

**Parabéns!** Seu projeto está no GitHub e pronto para colaboração! 🚀
