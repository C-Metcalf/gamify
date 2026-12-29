# Stage 1: build the Tailwind stylesheet.
FROM node:24-slim AS css
WORKDIR /app/theme/static_src
COPY theme/static_src/package.json theme/static_src/package-lock.json ./
RUN npm ci
# Tailwind scans the templates and Python files for class names.
COPY . /app
RUN npm run build

# Stage 2: install the Python dependencies.
FROM ghcr.io/astral-sh/uv:0.14.0 AS uv

FROM python:3.14-slim AS deps
COPY --from=uv /uv /usr/local/bin/uv
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN UV_PYTHON_DOWNLOADS=0 uv sync --frozen --no-dev --no-install-project

# Stage 3: the image that runs.
FROM python:3.14-slim
ENV PYTHONUNBUFFERED=1 \
    PATH=/app/.venv/bin:$PATH \
    DEBUG=false \
    ALLOWED_HOSTS=localhost,127.0.0.1 \
    SQLITE_PATH=/app/data/db.sqlite3
WORKDIR /app
COPY --from=deps /app/.venv .venv
COPY . .
COPY --from=css /app/theme/static/css/dist theme/static/css/dist
# The key is only needed to load the settings while collecting static files.
RUN SECRET_KEY=build-only python manage.py collectstatic --noinput \
    && useradd --system app \
    && mkdir data \
    && chown app data
USER app
EXPOSE 8000
CMD ["sh", "-c", "python manage.py migrate --noinput && exec gunicorn gamify.wsgi:application --bind 0.0.0.0:8000 --no-control-socket"]
