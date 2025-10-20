# Wizard Form (Laravel-Svelte Project)

## 🧰 Requirements

- PHP 8.0 or higher
- MySQL or MariaDB
- Node.js 22.13+ and npm 10.9+
- Composer 2.8 or higher

## ⚙️ Installation

### 1. Install Dependencies

```bash
composer install
```

### 2. Environment Setup

```bash
cp .env.example .env
```

Edit the .env file to configure your environment variables (database, app key, sessions, etc.):

```bash
php artisan key:generate
```

### 3. Install JS dependencies

```bash
npm install
npm run dev
```

### 4. Database Setup

1. Connect to MySQL server:

```bash
mysql -u root -p
```

2. Create the database:

```bash
CREATE DATABASE wizardForm CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

3. Exit MySQL:

```bash
exit
```

4. Open your command prompt (cmd).

5. Navigate to the project directory, for example:

```bash
cd path\to\your\project
```

6. Run the import command:

```bash
mysql -u root -p wizardForm < dump.sql
```

### 5. Seed the database

```bash
php artisan db:seed
```

### 6. Create the storage symbolic link

```bash
php artisan storage:link
```

### 7. Copy default-image

```bash
php artisan app:default-image
```

### 8. Start Local Server

```bash
php artisan serve
```

Project will be accessible at:
http://localhost:8000

The database contains a default admin user seeded
with email: admin@gmail.com and password: 12345.

You can access the admin login page at:
http://localhost:8000/login
