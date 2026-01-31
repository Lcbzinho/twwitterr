#!/bin/bash

# Instalar dependências
pip install -r requirements.txt

# Criar migrações
python manage.py makemigrations

# Aplicar migrações
python manage.py migrate

# Coletar arquivos estáticos
python manage.py collectstatic --noinput

# Criar superusuário (opcional)
# python manage.py createsuperuser

echo "Backend configurado com sucesso!"
