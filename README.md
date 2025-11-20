# DQMS - Digital Queue Management System

A modern web application built with **Next.js 14** (frontend) and **Laravel 12** (backend) to efficiently manage and book digital service tokens. The system features user authentication, city-based token booking, and advanced queue management capabilities.

---

## Dependencies

### Frontend

- Next.js v14.2.3  
- React v18.3.1  
- Tailwind CSS v3.4.4  
- Material UI v15  
- Node.js v24.9.0  
- pnpm 10.22.0

### Backend

- Laravel v12
- MySQL v8.0.43  
- Composer

---

## Getting Started

Clone the repository using SSH or HTTPS. Replace `<branch-name>` with your working branch:

```bash
git clone -b <branch-name> git@gitlab.com:wajishah786/dqms.git
cd dqms

## Frontend Setup
npm install -g pnpm
pnpm install
cp .env.example .env
pnpm run dev

## Backend Setup
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve --host=0.0.0.0
