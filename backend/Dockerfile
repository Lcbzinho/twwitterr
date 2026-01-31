FROM python:3.11-slim

WORKDIR /app

# Instalar dependências do sistema
RUN apt-get update && apt-get install -y \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

# Copiar requirements
COPY requirements.txt .

# Instalar dependências Python
RUN pip install --no-cache-dir -r requirements.txt

# Copiar código da aplicação
COPY . .

# Criar diretórios de mídia e estáticos
RUN mkdir -p /app/media /app/staticfiles

# Expor porta
EXPOSE 8000

# Comando para rodar
CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000"]
