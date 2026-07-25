const connectionPool = require("../config/db.js");

const readKategori = (req, res) => {
  let queryText = "SELECT * FROM tb_kategori";

  connectionPool.query(queryText, (err, data) => {
    if (err) {
      console.log(err);
      return;
    }

    res.json(data);
  });
};

const readKategoriById = (req, res) => {
  let { id } = req.params;
  let queryText = `SELECT * FROM tb_kategori WHERE idtb_kategori = ${id}`;

  connectionPool.query(queryText, (err, data) => {
    if (err) {
      console.log(err);
      return;
    }

    res.json(data);
  });
};

const createKategori = (req, res) => {
  let { name, deskripsi } = req.body;
  let queryText = `INSERT INTO tb_kategori (name_kategori, deskripsi_kategori)
  VALUE ("${name}", "${deskripsi}")`;

  connectionPool.query(queryText, (err, data) => {
    if (err) {
      console.log(err);
      return;
    }

    res.json({ Message: "Berhasil" });
  });
};

const updateKategori = (req, res) => {
  let { name, deskripsi } = req.body;
  let { id } = req.params;
  let queryText = `UPDATE tb_kategori
                   SET name_kategori = "${name}", deskripsi_kategori = "${deskripsi}"
                   WHERE idtb_kategori = ${id}`;

  connectionPool.query(queryText, (err, data) => {
    if (err) {
      console.log(err);
      return;
    }

    res.json({ Message: "Berhasil" });
  });
};

const deleteKategori = (req, res) => {
  let { id } = req.params;
  let queryText = `DELETE FROM tb_kategori WHERE idtb_kategori = ${id}`;

  connectionPool.query(queryText, (err, data) => {
    if (err) {
      console.log(err);
      return;
    }

    res.json(data);
  });
};
module.exports = {
  readKategori,
  readKategoriById,
  createKategori,
  updateKategori,
  deleteKategori,
};
