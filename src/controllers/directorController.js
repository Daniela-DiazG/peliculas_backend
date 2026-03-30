const db = require("../config/db");

exports.getDirectores = async (req, res) => {
  try {
    const [result] = await db.query("SELECT * FROM director");
    res.json(result);
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.createDirector = async (req, res) => {
  const { nombres } = req.body;
  try {
    await db.query("INSERT INTO director (nombres) VALUES (?)", [nombres]);
    res.send("Director creado");
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.updateDirector = async (req, res) => {
  const { id } = req.params;
  const { nombres, estado } = req.body;
  try {
    await db.query("UPDATE director SET nombres=?,estado=? WHERE id=?", [nombres, estado, id]);
    res.send("Director actualizado");
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.deleteDirector = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM director WHERE id=?", [id]);
    res.send("Director eliminado");
  } catch (err) {
    res.status(500).send(err);
  }
};