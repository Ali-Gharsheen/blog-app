import express from "express";
import methodOverride from "method-override";
import db from "./db.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// Only allow numeric post IDs; anything else shows 404
app.param("id", (req, res, next, id) => {
  if (!/^\d+$/.test(id)) return res.status(404).render("404");
  next();
});

const validate = ({ title, author, content }) => {
  const errors = [];
  if (!title?.trim()) errors.push("Title is required.");
  if (!author?.trim()) errors.push("Author is required.");
  if (!content?.trim()) errors.push("Content is required.");
  if (title?.length > 200) errors.push("Title must be under 200 characters.");
  return errors;
};

// List all posts
app.get("/", async (req, res, next) => {
  try {
    const { rows } = await db.query(
      "SELECT * FROM posts ORDER BY created_at DESC",
    );
    res.render("index", { posts: rows });
  } catch (err) {
    next(err);
  }
});

// New post form
app.get("/posts/new", (req, res) => {
  res.render("form", {
    post: {},
    errors: [],
    action: "/posts",
    method: "POST",
  });
});

// Create post
app.post("/posts", async (req, res, next) => {
  const errors = validate(req.body);
  if (errors.length) {
    return res.status(400).render("form", {
      post: req.body,
      errors,
      action: "/posts",
      method: "POST",
    });
  }
  try {
    const { title, author, content } = req.body;
    const { rows } = await db.query(
      "INSERT INTO posts (title, author, content) VALUES ($1, $2, $3) RETURNING id",
      [title.trim(), author.trim(), content.trim()],
    );
    res.redirect(`/posts/${rows[0].id}`);
  } catch (err) {
    next(err);
  }
});

// View single post
app.get("/posts/:id", async (req, res, next) => {
  try {
    const { rows } = await db.query("SELECT * FROM posts WHERE id = $1", [
      req.params.id,
    ]);
    if (!rows.length) return res.status(404).render("404");
    res.render("post", { post: rows[0] });
  } catch (err) {
    next(err);
  }
});

// Edit form
app.get("/posts/:id/edit", async (req, res, next) => {
  try {
    const { rows } = await db.query("SELECT * FROM posts WHERE id = $1", [
      req.params.id,
    ]);
    if (!rows.length) return res.status(404).render("404");
    res.render("form", {
      post: rows[0],
      errors: [],
      action: `/posts/${rows[0].id}?_method=PUT`,
      method: "POST",
    });
  } catch (err) {
    next(err);
  }
});

// Update post
app.put("/posts/:id", async (req, res, next) => {
  const errors = validate(req.body);
  const action = `/posts/${req.params.id}?_method=PUT`;
  if (errors.length) {
    return res.status(400).render("form", {
      post: { ...req.body, id: req.params.id },
      errors,
      action,
      method: "POST",
    });
  }
  try {
    const { title, author, content } = req.body;
    const { rowCount } = await db.query(
      "UPDATE posts SET title = $1, author = $2, content = $3, updated_at = NOW() WHERE id = $4",
      [title.trim(), author.trim(), content.trim(), req.params.id],
    );
    if (!rowCount) return res.status(404).render("404");
    res.redirect(`/posts/${req.params.id}`);
  } catch (err) {
    next(err);
  }
});

// Delete post
app.delete("/posts/:id", async (req, res, next) => {
  try {
    await db.query("DELETE FROM posts WHERE id = $1", [req.params.id]);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
});

// 404 and error handlers
app.use((req, res) => res.status(404).render("404"));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("error");
});

app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`));
