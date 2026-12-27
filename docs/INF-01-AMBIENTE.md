# Ambiente de desenvolvimento

## Requisitos

- Docker Desktop com Compose v2; ou PHP 8.2+ com `curl`, `gd`, `intl`, `mbstring`, `mysqli`, `pdo_mysql` e `zip`, Composer 2, Node.js 22+ e MySQL 8+.

## Docker

```powershell
Copy-Item .env.example .env
docker compose up --build
```

Abra <http://localhost:8080/>. O phpMyAdmin opcional fica em <http://localhost:8081/>:

```powershell
docker compose --profile tools up
```

Se a porta `3306` já estiver ocupada na máquina, escolha outra porta externa sem alterar a conexão interna entre os containers:

```powershell
$env:MYSQL_HOST_PORT = '3307'
docker compose up --build
```

Nesse caso, a aplicação continua usando o host `mysql` e a porta interna `3306`.

## CLI local

```powershell
composer install
npm install
npm run build
composer lint
composer analyse
composer test
php spark serve
```

No Docker, o volume `vendor-data` mantém as dependências fora da montagem do código-fonte. O entrypoint instala as dependências automaticamente na primeira inicialização, evitando que o bind mount esconda o `vendor/` criado durante o build da imagem.

O diretório `public/uploads/` contém somente `.gitkeep`; arquivos enviados ficam ignorados pelo Git. As pastas de `writable/` também preservam sua estrutura sem versionar artefatos de execução.

O build de assets usa Bootstrap 5.3 e Bootstrap Icons. Bibliotecas específicas de calendário, galeria ou editor rico serão adicionadas somente junto dos módulos que precisarem delas.

## Branches e proteção

O fluxo esperado é `feature/*` ou `fix/*` a partir de `develop`, com PR para `develop`; `main` representa produção. No GitHub, aplicar proteção nas duas branches com PR obrigatório, uma aprovação, conversas resolvidas, o check `Quality / quality` obrigatório, bloqueio de push direto e bloqueio de force-push.
