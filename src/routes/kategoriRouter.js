const express = require("express");
const kategoriRouter = express.Router();

// const {
//   readKategori,
//   readKategoriById,
//   createKategori,
//   updateKategori,
//   deleteKategori,

// } = require("../controllers/kategoriController.js");

const { authJWT } = require("../middleware/auth.js");
const { readKategori, readKategoriById, createKategori, updateKategori, deleteKategori } = require("../controllers/kategoriController.js");

kategoriRouter.get("/kategori", readKategori);
kategoriRouter.get("/kategori/:id", readKategoriById);

kategoriRouter.post(`/kategori`, createKategori);

kategoriRouter.put("/kategori/:id", updateKategori);

kategoriRouter.delete("/kategori/:id", deleteKategori);

module.exports = kategoriRouter;
