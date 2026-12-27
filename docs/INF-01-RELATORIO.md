# Relatório técnico da INF-01

## Escopo

A branch `feature/inf-01-ambiente` prepara a base do portal CIMOL para o desenvolvimento futuro em CodeIgniter 4, sem antecipar regras de negócio que pertencem às issues de autenticação, banco, conteúdo e administração.

## Decisões adotadas

### PHP e CodeIgniter

- PHP 8.2+ foi adotado como requisito mínimo, conforme a issue INF-01 e a recomendação da stack.
- CodeIgniter 4.6 foi declarado no Composer, mantendo a aplicação no ramo estável 4.x.
- A estrutura inicial contém `app/Config`, `app/Controllers`, `app/Views`, `public/index.php` e `spark`.
- Os arquivos PHP novos usam `declare(strict_types=1)`.

### Banco de dados

- O serviço usa MySQL 8.4, compatível com o requisito MySQL 8.0+.
- A conexão padrão usa charset `utf8mb4` e collation `utf8mb4_unicode_ci`.
- As credenciais de desenvolvimento ficam parametrizadas no `.env`; o arquivo `.env` real é ignorado pelo Git.

### Ambiente conteinerizado

O `docker-compose.yml` separa responsabilidades em quatro serviços:

- `php-fpm`: executa a aplicação PHP;
- `nginx`: publica somente a pasta `public/` e encaminha PHP para o FPM;
- `mysql`: fornece o banco com volume persistente;
- `phpmyadmin`: ferramenta opcional, habilitada pelo profile `tools`.

O Dockerfile instala PHP 8.2 com `curl`, `gd`, `intl`, `mbstring`, `mysqli`, `pdo_mysql` e `zip`. `gd` foi incluído para as futuras galerias e thumbnails de notícias; `curl` atende integrações e chamadas HTTP previstas na stack.

### Front-end

- Bootstrap 5.3 foi mantido como base visual.
- Bootstrap Icons foi adicionado como dependência oficial e importado pelo entrypoint do Vite.
- FullCalendar, GLightbox/Lightbox2 e editor rico não foram adicionados nesta etapa. Eles serão escolhidos e instalados junto dos módulos que efetivamente os utilizarem.

### Proteção de uploads

- `public/uploads/` permanece no Git somente com `.gitkeep`.
- O `.gitignore` bloqueia arquivos enviados e artefatos de execução.
- O Nginx nega requisições a arquivos PHP dentro de `/uploads/`.
- O `.htaccess` complementar desabilita execução de scripts quando o projeto for servido por Apache.

### Qualidade e governança

- `composer lint` executa PHP_CodeSniffer com PSR-12.
- `composer analyse` executa PHPStan.
- `composer test` executa PHPUnit.
- O workflow `Quality` repete instalação, build, lint, análise e testes em Pull Requests para `main` e `develop`.
- O template de PR exige issue relacionada, comandos de validação e verificação de segredos.
- O Compose usa um volume separado para `vendor/`; o entrypoint instala as dependências caso o volume ainda esteja vazio.
- O autoload registra os namespaces `App\` e `Config\`, necessários para o CodeIgniter e para os testes.
- O `.gitattributes` fixa LF nos arquivos PHP e shell, evitando falhas de lint e execução do entrypoint em Alpine.
- A porta externa do MySQL pode ser alterada por `MYSQL_HOST_PORT`, mantendo a porta interna do serviço em `3306`.
- O filtro CSRF está registrado como alias e ativo globalmente antes das requisições.
- A proteção efetiva das branches no GitHub ainda precisa ser aplicada por um administrador do repositório; o código e o workflow já estão preparados para os checks obrigatórios.

## Como validar

Com Docker Desktop instalado:

```powershell
Copy-Item .env.example .env
docker compose up --build
```

Depois, acessar `http://localhost:8080/`. Para o phpMyAdmin:

```powershell
docker compose --profile tools up
```

Os checks de qualidade podem ser executados no container PHP com:

```powershell
docker compose exec php-fpm composer lint
docker compose exec php-fpm composer analyse
docker compose exec php-fpm composer test
```

O `composer.lock` deverá ser gerado e versionado quando o Composer for executado pela primeira vez em um ambiente com acesso ao registry. O Docker consegue instalar as dependências sem ele, mas o lockfile é recomendado para garantir versões idênticas entre máquinas e CI.

## Limitação desta validação

O ambiente local usado para preparar a branch não possui PHP, Composer ou Docker instalados. Por isso, a validação executada nesta sessão foi estrutural, incluindo conferência dos arquivos e dos JSONs. A validação de runtime deve ser feita assim que o Docker Desktop estiver disponível.
