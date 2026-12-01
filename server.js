const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

app.get("/", (req, res) => {
  res.send("Microservicio funcionando");
});

app.get("/comentarios", async (req, res) => {
  try {
    const resultado = await pool.query(
      "SELECT * FROM comentarios ORDER BY id DESC"
    );

    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: "Error"
    });
  }
});

app.post("/comentarios", async (req, res) => {

  try {

    const { usuario, comentario } = req.body;

    const resultado = await pool.query(
      "INSERT INTO comentarios(usuario, comentario) VALUES($1,$2) RETURNING *",
      [usuario, comentario]
    );

    res.json(resultado.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      mensaje: "Error al guardar"
    });

  }

});

const puerto = process.env.PORT || 3000;

app.listen(puerto, () => {
  console.log("Servidor iniciado");
});