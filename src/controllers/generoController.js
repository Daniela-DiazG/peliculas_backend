const db = require("../config/db");

exports.getGeneros = async (req, res) => {
  try {
    const [result] = await db.query("SELECT * FROM genero");
    res.json(result);
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.getGenero = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query("SELECT * FROM genero WHERE id=?", [id]);
    res.json(result);
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.createGenero = async (req, res) => {
  const { nombre, descripcion } = req.body;
  try {
    await db.query("INSERT INTO genero (nombre,descripcion) VALUES (?,?)", [nombre, descripcion]);
    res.send("Genero creado");
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.updateGenero = async (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion, estado } = req.body;
  try {
    await db.query("UPDATE genero SET nombre=?,descripcion=?,estado=? WHERE id=?", [nombre, descripcion, estado, id]);
    res.send("Genero actualizado");
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.deleteGenero = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM genero WHERE id=?", [id]);
    res.send("Genero eliminado");
  } catch (err) {
    res.status(500).send(err);
  }
};