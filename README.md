# 🎓 Portal Institucional - ETE Monteiro Lobato (CIMOL)

![PHP](https://img.shields.io/badge/PHP-8.1%2B-777BB4?style=for-the-badge&logo=php&logoColor=white)
![CodeIgniter](https://img.shields.io/badge/CodeIgniter-4.x-EF4223?style=for-the-badge&logo=codeigniter&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0%2B-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

Sistema web institucional e administrativo desenvolvido em **PHP (CodeIgniter 4)** e **MySQL** para a **Escola Técnica Estadual Monteiro Lobato (CIMOL)**. 

O projeto integra a comunicação pública da instituição com áreas restritas personalizadas por perfil de usuário e um painel administrativo isolado para gestão completa de conteúdo.

---

## 📋 Índice

- [Funcionalidades](#-funcionalidades)
- [Perfis de Acesso](#-perfis-de-acesso)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura e Estrutura de Pastas](#-arquitetura-e-estrutura-de-pastas)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação e Configuração](#-instalação-e-configuração)
- [Boas Práticas e Segurança](#-boas-práticas-e-segurança)
- [Contribuição](#-contribuição)
- [Licença](#-licença)

---

## 🚀 Funcionalidades

### 🌐 Área Pública (Comunidade Escolar e Visitantes)
* **Institucional:** Apresentação da escola, história, missão, valores, infraestrutura e equipe diretiva.
* **Catálogo de Cursos Técnicos:**
  * Separação clara entre as modalidades **Técnico Integrado ao Ensino Médio** e **Técnico Concomitante**.
  * Páginas individuais para cada curso com perfil profissional, duração, turno e objetivos.
  * Exibição detalhada da **grade curricular (disciplinas)** por semestre/ano para cada curso.
* **Portal de Notícias:**
  * Publicações categorizadas por assunto (*Feiras, Visitas Técnicas, Palestras, Hackathons, Editais, etc.*).
  * Suporte a **múltiplas imagens (galeria)** associadas a cada notícia.
  * Filtro por categoria e busca por palavras-chave.
* **Calendário Escolar (Eventos Públicos):**
  * Visualização de datas importantes para toda a comunidade (início das aulas, entrega de boletins, feiras, interséries, feriados).
* **Canal de Contato:**
  * Formulário de contato direto com validação e encaminhamento por setor, além de endereço, mapa e telefones institucionais.

### 🔐 Área Restrita (Autenticada)
* **Portal do Estudante:**
  * Acesso mediante login institucional para consulta atualizada dos **horários de aula** da respectiva turma/curso.
* **Portal de Docentes e Funcionários:**
  * Acesso a informações internas e visualização dos **eventos privados** no calendário escolar (reuniões pedagógicas, conselhos de classe, prazos de entrega de notas).

### ⚙️ Painel Administrativo Isolado
* Ambiente separado da interface pública com controle rigoroso de sessão e permissões:
  * Gestão de cursos técnicos, modalidades e matrizes curriculares (disciplinas).
  * Publicação de notícias, gestão de categorias e upload múltiplo de imagens.
  * Gerenciamento do calendário escolar (definição de visibilidade: *Público* ou *Privado*).
  * Cadastro e atualização de grades de horários de aula.
  * Controle de usuários e atribuição de perfis de acesso.
  * Gestão de mensagens recebidas pelo canal de contato.

---

## 👥 Perfis de Acesso

| Perfil | Escopo de Acesso | Principais Permissões |
| :--- | :--- | :--- |
| **Visitante (Público)** | Área Pública | Visualizar informações institucionais, cursos, grades, notícias, eventos públicos e enviar mensagens. |
| **Estudante** | Público + Área do Aluno | Tudo do perfil público + consulta aos horários de aula da sua turma. |
| **Docente / Funcionário** | Público + Área Interna | Tudo do perfil público + visualização de eventos privados no calendário e comunicados internos. |
| **Administrador** | Painel Administrativo | Controle total (CRUD) sobre conteúdos, calendário, horários, notícias e usuários do sistema. |

---

## 🛠 Tecnologias Utilizadas

* **Back-end:** PHP 8.2+ com Framework **CodeIgniter 4** (Arquitetura MVC)
* **Banco de Dados:** MySQL 8.0+ (ou MariaDB 10.6+)
* **Front-end:** HTML5, CSS3, JavaScript (Bootstrap 5 / Tailwind CSS)
* **Gerenciador de Dependências:** Composer
* **Controle de Versão:** Git

---

## 📂 Arquitetura e Estrutura de Pastas

A organização segue o padrão do CodeIgniter 4, segregando lógicas públicas, restritas e administrativas:

```text
cimol-portal/
├── app/
│   ├── Config/             # Rotas (Routes.php), Filtros (Filters.php) e configurações
│   ├── Controllers/
│   │   ├── Publico/        # Home, Cursos, Noticias, Calendario, Contato
│   │   ├── Restrito/       # AreaEstudante, AreaDocente
│   │   └── Admin/          # Dashboard, AdminCursos, AdminNoticias, AdminEventos, AdminHorarios
│   ├── Database/
│   │   ├── Migrations/     # Controle de versão da estrutura do banco MySQL
│   │   └── Seeds/          # Dados iniciais (usuário admin padrão, categorias)
│   ├── Filters/            # Middlewares de autenticação (AuthFilter, AdminFilter, StudentFilter, StaffFilter)
│   ├── Models/             # Interação com o banco de dados (CursoModel, NoticiaModel, EventoModel, etc.)
│   └── Views/
│       ├── layouts/        # Templates base (publico.php, restrito.php, admin.php)
│       ├── publico/        # Telas da área institucional
│       ├── restrito/       # Telas de horários e eventos privados
│       └── admin/          # Telas do painel administrativo isolado
├── public/                 # Diretório raiz acessível via web (index.php, assets, uploads/)
├── writable/               # Logs, cache e arquivos temporários
├── .env                    # Variáveis de ambiente (não versionado)
└── composer.json           # Dependências do projeto
```

---

## 📋 Pré-requisitos

Antes de iniciar, certifique-se de ter instalado em seu ambiente:
* **PHP >= 8.2** (com extensões `curl`, `gd`, `intl`, `mbstring`, `mysqli`, `pdo_mysql` e `zip` habilitadas)
* **Composer**
* **MySQL >= 8.0** ou **MariaDB >= 10.6**
* Servidor Web (**Apache** com `mod_rewrite` ativo ou **Nginx**)

---

## 🐳 Instalação com Docker

```powershell
Copy-Item .env.example .env
docker compose up --build
docker compose exec php-fpm php spark migrate
docker compose exec php-fpm php spark db:seed InitialSetupSeeder
```

Se a porta externa `3306` estiver ocupada, use outra sem alterar a porta interna do MySQL:

```powershell
$env:MYSQL_HOST_PORT = '3307'
docker compose up --build
```

---

## ⚙️ Instalação e Configuração

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/portal-cimol.git
   cd portal-cimol
   ```

2. **Instale as dependências via Composer:**
   ```bash
   composer install
   ```

3. **Configure as variáveis de ambiente:**
   Copie o arquivo de exemplo `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```
   Troque `SEED_DEFAULT_PASSWORD` no `.env` antes de usar os usuários de demonstração.

4. **Crie o banco de dados e execute as Migrations:**
   Com o banco vazio configurado no `.env`, execute:
   ```bash
   php spark migrate
   ```

5. **Popule os dados iniciais (Seeds) *(opcional)*:**
   ```bash
   php spark db:seed InitialSetupSeeder
   ```
   O seeder é idempotente. Em `development` e `testing`, ele também executa os dados acadêmicos de demonstração; em `production`, o seeder acadêmico não é executado.

6. **Configure permissões de escrita:**
   Garanta que o servidor web tenha permissão de escrita nas pastas `writable/` e `public/uploads/`:
   ```bash
   chmod -R 775 writable/ public/uploads/
   ```

7. **Inicie o servidor de desenvolvimento:**
   ```bash
   php spark serve
   ```
   Acesse no navegador: `http://localhost:8080`
