const db = require("../config/db");

exports.getMedia = async (req, res) => {
  const sql = `
    SELECT m.*, g.nombre genero, d.nombres director,
    p.nombre productora, t.nombre tipo
    FROM media m
    JOIN genero g ON m.genero_id=g.id
    JOIN director d ON m.director_id=d.id
    JOIN productora p ON m.productora_id=p.id
    JOIN tipo t ON m.tipo_id=t.id`;
  try {
    const [result] = await db.query(sql);
    res.json(result);
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.createMedia = async (req, res) => {
  const {
    serial, titulo, sinopsis, url, imagen,
    anio_estreno, genero_id, director_id, productora_id, tipo_id
  } = req.body;
  const sql = `
    INSERT INTO media
    (serial,titulo,sinopsis,url,imagen,anio_estreno,genero_id,director_id,productora_id,tipo_id)
    VALUES (?,?,?,?,?,?,?,?,?,?)`;
  try {
    await db.query(sql, [serial, titulo, sinopsis, url, imagen, anio_estreno, genero_id, director_id, productora_id, tipo_id]);
    res.send("Media creada");
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.updateMedia = async (req, res) => {
  const { id } = req.params;
  const { titulo, sinopsis, url, imagen, anio_estreno } = req.body;
  try {
    await db.query(
      `UPDATE media SET titulo=?,sinopsis=?,url=?,imagen=?,anio_estreno=? WHERE id=?`,
      [titulo, sinopsis, url, imagen, anio_estreno, id]
    );
    res.send("Media actualizada");
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.deleteMedia = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM media WHERE id=?", [id]);
    res.send("Media eliminada");
  } catch (err) {
    res.status(500).send(err);
  }
};