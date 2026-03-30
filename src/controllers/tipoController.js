const db = require("../config/db");

exports.getTipos = async (req, res) => {
  try {
    const [result] = await db.query("SELECT * FROM tipo");
    res.json(result);
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.createTipo = async (req, res) => {
  const { nombre, descripcion } = req.body;
  try {
    await db.query("INSERT INTO tipo (nombre,descripcion) VALUES (?,?)", [nombre, descripcion]);
    res.send("Tipo creado");
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.updateTipo = async (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion } = req.body;
  try {
    await db.query("UPDATE tipo SET nombre=?,descripcion=? WHERE id=?", [nombre, descripcion, id]);
    res.send("Tipo actualizado");
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.deleteTipo = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM tipo WHERE id=?", [id]);
    res.send("Tipo eliminado");
  } catch (err) {
    res.status(500).send(err);
  }
};