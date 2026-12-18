# Autor
Rafael Ignacio Torretta Pinilla
# DirEmp — Directorio de Empresas

Aplicación web full stack de directorio de empresas: un visitante puede explorar
empresas por categoría, buscarlas por nombre, ver las más visitadas y comentarlas;
un usuario registrado (rol *client*) gestiona sus propias empresas desde un panel;
y un administrador (rol *admin*) gestiona empresas, categorías y usuarios.

El backend es una API REST en Laravel y el frontend una SPA en React servida por
el propio Laravel (ruta catch-all que devuelve la vista `app.blade.php`).

## Características

### Área pública
- Página de inicio con las empresas más visitadas (ordenadas por el contador
  `visitas`) y carrusel con Swiper.
- Listado de categorías y detalle de categoría por `slug`, con sus empresas.
- Buscador de empresas por nombre (coincidencia por prefijo).
- Contador de visitas por empresa, que se incrementa al consultar su ficha.
- Comentarios por empresa: listar, crear, editar y eliminar (la edición y el
  borrado comprueban en el controlador que el comentario pertenece al usuario).

### Autenticación y roles
- Registro y login con token de Laravel Sanctum; el token y el rol se guardan en
  `sessionStorage` y Axios lo envía como `Authorization: Bearer …`.
- Roles con `spatie/laravel-permission`: al registrarse, el usuario recibe el rol
  `client`; el login exige tener rol `client` o `admin`.
- Rutas del frontend protegidas con `ProtectedRoutes` y layouts diferenciados
  para el área pública, el panel de cliente y el panel de administración.

### Panel de cliente
- CRUD de las empresas del usuario autenticado (el listado se filtra por
  `user_id`): nombre, email, teléfono, dirección, descripción, categoría,
  website y redes sociales (Facebook, YouTube, TikTok).
- Subida de imagen de la empresa en base64; el backend la decodifica y la guarda
  en `public/img/empresa/` con nombre derivado del slug de la empresa.

### Panel de administración
- CRUD completo de empresas y de categorías (con imagen en
  `public/img/categoria/` y `slug` generado automáticamente).
- Listado de usuarios con rol `client` y edición de usuario (nombre y campo
  `aprobado`).

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Backend | PHP ^8.2, Laravel ^11.31 |
| API / Auth | Laravel Sanctum ^4.0, spatie/laravel-permission, laravel/ui |
| Base de datos | Eloquent ORM + migraciones (SQLite por defecto; MySQL/MariaDB y PostgreSQL configurables en `config/database.php`) |
| Frontend | React 18.2, React Router DOM 6.29, Axios |
| Estilos | Bootstrap 5.3, Sass, Tailwind CSS 3.4 (configurado en el proyecto) |
| Build | Vite 6 con `laravel-vite-plugin` y `@vitejs/plugin-react` |
| Extras | Swiper 11 (carrusel) |

## Arquitectura y estructura

Monolito Laravel + SPA React: Laravel expone la API JSON bajo `/api/v1` y sirve
la SPA para cualquier otra ruta (`routes/web.php`).

```
├── app/
│   ├── Http/
│   │   ├── Controllers/Api/
│   │   │   ├── AuthController.php        # Registro, login y logout (Sanctum)
│   │   │   ├── FrontController.php       # Endpoints públicos y comentarios
│   │   │   ├── CommentController.php
│   │   │   ├── Admin/                    # Categoria, Empresa y User (admin)
│   │   │   └── Client/                   # CompanyController (cliente)
│   │   └── Middleware/EnsureUserIsAdmin.php
│   └── Models/                           # User, Empresa, Categoria, Comment
├── config/                               # auth, cors, database, sanctum, permission…
├── database/
│   ├── migrations/                       # users, categorias, empresas, comments,
│   │                                     # permisos (Spatie) y personal_access_tokens
│   └── seeders/DatabaseSeeder.php
├── public/img/{empresa,categoria}/       # Imágenes subidas desde los paneles
├── resources/
│   ├── js/
│   │   ├── App.jsx                       # Rutas de la SPA (React Router)
│   │   ├── Config.jsx                    # Cliente Axios y llamadas a la API
│   │   ├── pagepublic/                   # Home, categorías, categoría, 404
│   │   ├── pageauth/                     # Login, registro, rutas protegidas
│   │   ├── PageClient/                   # Panel y CRUD de empresas del cliente
│   │   ├── pageAdmin/                    # Panel admin: usuarios, categorías, empresas
│   │   ├── layouts/                      # LayoutPublic / LayoutClient / LayoutAdmin
│   │   └── components/                   # Navbar, Footer, Modal, Select
│   ├── sass/  ·  css/
│   └── views/app.blade.php               # Vista que monta la SPA (@vite)
├── routes/
│   ├── api.php                           # API v1 (pública + auth:sanctum)
│   └── web.php                           # Catch-all → SPA
├── vite.config.js · tailwind.config.js
└── composer.json · package.json
```

### Modelo de datos

- **User** — `name`, `email`, `password`, `aprobado`; tiene muchas empresas y
  comentarios; roles vía Spatie (`HasRoles`) y tokens vía Sanctum (`HasApiTokens`).
- **Categoria** — `nombre`, `slug` único, `descripcion`, `menu`, `orden`,
  `urlfoto`; tiene muchas empresas.
- **Empresa** — `nombre`, `email` único, `telefono`, `direccion`, `website`,
  `facebook`, `youtube`, `tiktok`, `descripcion`, `urlfoto`, `publicado`,
  `orden`, `visitas`; pertenece a una categoría y a un usuario (borrado en cascada).
- **Comment** — `user_id`, `empresa_id`, `comment`; pertenece a un usuario y a
  una empresa.

## Requisitos

- PHP 8.2 o superior, con las extensiones habituales de Laravel.
- Composer.
- Node.js y npm (para Vite/React).
- Una base de datos: SQLite (opción por defecto) o MySQL/MariaDB.

## Instalación y ejecución local

```bash
git clone https://github.com/DarkfireLycaon/DirEmp-company-directory.git
cd DirEmp-company-directory

# Dependencias
composer install
npm install

# Configuración
cp .env.example .env
php artisan key:generate
```

Edita `.env` con tu conexión de base de datos. Si usas SQLite (por defecto),
crea el archivo y ejecuta las migraciones:

```bash
touch database/database.sqlite
php artisan migrate
```

> **Roles:** el seeder incluido solo crea un usuario de prueba; los roles
> `admin` y `client` no se siembran automáticamente (en `routes/web.php` queda
> comentada su creación). Hay que crearlos una vez, por ejemplo con Tinker:
>
> ```bash
> php artisan tinker
> >>> Spatie\Permission\Models\Role::create(['name' => 'admin']);
> >>> Spatie\Permission\Models\Role::create(['name' => 'client']);
> ```
>
> Sin el rol `client` el registro de usuarios fallará al asignarlo. Para tener
> un administrador, asigna el rol `admin` a un usuario desde Tinker con
> `$user->assignRole('admin')`.

Antes de arrancar, ajusta la URL base de la API en `resources/js/Config.jsx`
(`base_api_url` está fijada en el código) para que apunte a tu servidor local,
por ejemplo `http://localhost:8000/api/v1`.

Levanta el entorno de desarrollo (servidor Laravel + Vite en paralelo, script
definido en `composer.json`):

```bash
composer run dev
```

O por separado, en dos terminales:

```bash
php artisan serve     # http://localhost:8000
npm run dev           # Vite con HMR
```

Para compilar los assets de producción:

```bash
npm run build
```

Tests (solo se incluyen los tests de ejemplo de Laravel):

```bash
php artisan test
```

## Variables de entorno

Nombres definidos en `.env.example` (sin valores):

- **Aplicación:** `APP_NAME`, `APP_ENV`, `APP_KEY`, `APP_DEBUG`,
  `APP_TIMEZONE`, `APP_URL`, `APP_LOCALE`, `APP_FALLBACK_LOCALE`,
  `APP_FAKER_LOCALE`, `APP_MAINTENANCE_DRIVER`, `PHP_CLI_SERVER_WORKERS`,
  `BCRYPT_ROUNDS`
- **Logs:** `LOG_CHANNEL`, `LOG_STACK`, `LOG_DEPRECATIONS_CHANNEL`, `LOG_LEVEL`
- **Base de datos:** `DB_CONNECTION` (y, según el motor, `DB_HOST`, `DB_PORT`,
  `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`)
- **Sesión:** `SESSION_DRIVER`, `SESSION_LIFETIME`, `SESSION_ENCRYPT`,
  `SESSION_PATH`, `SESSION_DOMAIN`
- **Servicios internos:** `BROADCAST_CONNECTION`, `FILESYSTEM_DISK`,
  `QUEUE_CONNECTION`, `CACHE_STORE`, `CACHE_PREFIX`, `MEMCACHED_HOST`,
  `REDIS_CLIENT`, `REDIS_HOST`, `REDIS_PASSWORD`, `REDIS_PORT`
- **Correo:** `MAIL_MAILER`, `MAIL_SCHEME`, `MAIL_HOST`, `MAIL_PORT`,
  `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM_ADDRESS`, `MAIL_FROM_NAME`
- **AWS (opcional):** `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`,
  `AWS_DEFAULT_REGION`, `AWS_BUCKET`, `AWS_USE_PATH_STYLE_ENDPOINT`
- **Frontend:** `VITE_APP_NAME`

## Endpoints principales

Base: `/api/v1`. Las rutas privadas requieren cabecera
`Authorization: Bearer <token>` (Sanctum).

### Públicos

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/public/company/{quantity}` | Empresas más visitadas (cantidad indicada) |
| POST | `/public/companies/search` | Buscar empresas por nombre (`text`) |
| GET | `/public/categories` | Listado de categorías |
| GET | `/public/categories/{slug}` | Categoría con sus empresas |
| POST | `/public/company/{companyId}/increment-visits` | Incrementar visitas |
| GET | `/public/company/{companyId}/comments` | Comentarios de una empresa |
| POST | `/public/company/{companyId}/comments` | Crear comentario |
| PUT | `/public/company/comments/{id}` | Editar comentario propio |
| DELETE | `/public/company/{companyId}/comments/{commentId}` | Eliminar comentario propio |

### Autenticación

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/auth/register` | Registro (asigna rol `client`, devuelve token) |
| POST | `/auth/login` | Login (devuelve token y usuario) |
| POST | `/auth/logout` | Cerrar sesión (elimina el token actual) |

### Privados (auth:sanctum)

Recursos REST completos (`GET` colección, `POST`, `GET /{id}`, `PUT /{id}`,
`DELETE /{id}`) registrados con `apiResource`:

| Recurso | Descripción |
|---|---|
| `/client/company` | CRUD de empresas del cliente autenticado |
| `/admin/company` | CRUD de empresas (administración) |
| `/admin/category` | CRUD de categorías (administración) |
| `/admin/user` | Usuarios con rol `client`: listado, detalle y edición (crear/eliminar no están implementados) |

### Rutas del frontend (SPA)

- Públicas: `/`, `/categories`, `/categories/:slug`, `/login`, `/register`
- Cliente: `/client`, `/client/company`, `/client/company/create`,
  `/client/company/edit/:id`
- Administración: `/admin`, `/admin/user`, `/admin/user/edit/:id`,
  `/admin/category` (+ `create` / `edit/:id`), `/admin/company`
  (+ `create` / `edit/:id`)

## Notas sobre el estado del proyecto

- Existe un middleware `EnsureUserIsAdmin`, pero las rutas `/admin/*` de la API
  solo están protegidas por `auth:sanctum`; aplicar ese middleware (y verificar
  la propiedad en el CRUD de cliente) es el siguiente paso de endurecimiento.
- Los endpoints de escritura de comentarios cuelgan del prefijo público; el
  controlador usa el usuario autenticado y comprueba la propiedad, pero conviene
  moverlos bajo `auth:sanctum`.
- `vite.config.js` y `app.blade.php` referencian `resources/js/app.jsx`, mientras
  que el punto de entrada real es `resources/js/App.jsx` (cargado desde
  `resources/js/app.js`); en sistemas de archivos sensibles a mayúsculas puede
  ser necesario corregir esa ruta.

## Autor

**Rafael Torretta** — Full Stack Developer

- Portafolio: https://torretta-portfolio.netlify.app/
- LinkedIn: https://www.linkedin.com/in/rafael-torretta/
- GitHub: https://github.com/DarkfireLycaon
