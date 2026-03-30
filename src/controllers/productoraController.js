const db = require("../config/db");

exports.getProductoras = async (req, res) => {
  try {
    const [result] = await db.query("SELECT * FROM productora");
    res.json(result);
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.createProductora = async (req, res) => {
  const { nombre, slogan, descripcion } = req.body;
  try {
    await db.query("INSERT INTO productora (nombre,slogan,descripcion) VALUES (?,?,?)", [nombre, slogan, descripcion]);
    res.send("Productora creada");
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.updateProductora = async (req, res) => {
  const { id } = req.params;
  const { nombre, slogan, descripcion, estado } = req.body;
  try {
    await db.query("UPDATE productora SET nombre=?,slogan=?,descripcion=?,estado=? WHERE id=?", [nombre, slogan, descripcion, estado, id]);
    res.send("Productora actualizada");
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.deleteProductora = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM productora WHERE id=?", [id]);
    res.send("Productora eliminada");
  } catch (err) {
    res.status(500).send(err);
  }
};