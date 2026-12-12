# Blog Web App

A full-stack blog where users can create, read, edit and delete posts. Built with Node.js, Express, EJS and PostgreSQL.

**Live demo:** https://blog.syedali.live

![Blog App screenshot](screenshot.png)

## Features

- Full CRUD: create, view, edit and delete posts
- Posts stored in PostgreSQL (hosted on Neon)
- Server-side validation with clear error messages
- Parameterized SQL queries to prevent SQL injection
- RESTful routes using PUT and DELETE via method-override
- Reusable EJS layout partials (header and footer)
- Custom 404 and error pages, with numeric ID validation
- Delete confirmation and "edited" label on updated posts
- Responsive layout for mobile and desktop
- SSL database connection with full certificate verification

## Tech Stack

- **Backend:** Node.js, Express.js (ES modules)
- **Database:** PostgreSQL (Neon), node-postgres (`pg`)
- **Templating:** EJS
- **Styling:** CSS3 (Grid, Flexbox, custom properties)
- **Hosting:** Hostinger (auto-deploy from GitHub)

## Routes

| Method | Route             | Description    |
| ------ | ----------------- | -------------- |
| GET    | `/`               | List all posts |
| GET    | `/posts/new`      | New post form  |
| POST   | `/posts`          | Create a post  |
| GET    | `/posts/:id`      | View a post    |
| GET    | `/posts/:id/edit` | Edit form      |
| PUT    | `/posts/:id`      | Update a post  |
| DELETE | `/posts/:id`      | Delete a post  |

## Getting Started

1. Clone the repo

   ```bash
   git clone https://github.com/Ali-Gharsheen/blog-app.git
   cd blog-app
   npm install
   ```

2. Create the table in your PostgreSQL database

   ```sql
   CREATE TABLE posts (
     id SERIAL PRIMARY KEY,
     title VARCHAR(200) NOT NULL,
     author VARCHAR(100) NOT NULL,
     content TEXT NOT NULL,
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );
   ```

3. Create a `.env` file in the project root

   ```
   DATABASE_URL=postgresql://user:password@host/dbname?sslmode=verify-full
   ```

4. Run the app

   ```bash
   node index.js
   ```

   Open http://localhost:3000

## Project Structure

```
blog-app/
├── index.js            # Express server and routes
├── db.js               # PostgreSQL connection pool
├── views/
│   ├── partials/       # Header and footer
│   ├── index.ejs       # All posts
│   ├── post.ejs        # Single post
│   ├── form.ejs        # Create / edit form
│   ├── 404.ejs
│   └── error.ejs
├── public/
│   └── styles.css
└── package.json
```

## Author

**Syed Muhammad Ali**
[Portfolio](https://syedali.live) · [LinkedIn](https://www.linkedin.com/in/ali-gharsheen) · [GitHub](https://github.com/Ali-Gharsheen)
