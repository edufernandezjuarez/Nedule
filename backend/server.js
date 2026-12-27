const express = require("express");
const cors = require("cors");
require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const listsRouter = require("./routes/lists");
const moviesRouter = require("./routes/movies");
const authRouter = require("./routes/auth");
const requireAuth = require("./middleware/requireAuth");

const app = express();

app.use(cors());
app.use(express.json());
const path = require("path");

// App privada: que los buscadores y bots que respetan robots.txt no la recorran
app.get("/robots.txt", (req, res) => {
  res.type("text/plain").send("User-agent: *\nDisallow: /\n");
});

app.use(express.static(path.join(__dirname, "../frontend/dist")));

// Login es lo único público; todo lo demás de /api necesita token
app.use("/api/auth", authRouter);
app.use("/api", requireAuth);

app.use("/api/lists", listsRouter);
app.use("/api/movies", moviesRouter);

const PORT = process.env.PORT || 3000;
// Solo local: desde afuera se entra por Nginx, no directo al puerto
app.listen(PORT, "127.0.0.1", () => console.log(`Servidor corriendo en http://localhost:${PORT}`));

const tmdbRouter = require("./routes/tmdb");
app.use("/api/tmdb", tmdbRouter);

const reviewsRouter = require("./routes/reviews");
app.use("/api/reviews", reviewsRouter);

const progressRouter = require("./routes/progress");
app.use("/api/progress", progressRouter);

const hiddenRouter = require("./routes/hidden");
app.use("/api/hidden", hiddenRouter);

app.use("/api/watched", require("./routes/watched"));

app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});
