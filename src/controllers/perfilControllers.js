const { Perfil } = require("../models");

// GET all perfil
exports.getAll = async (req, res) => {
  try {
    const perfil = await Perfil.findAll();
    console.log(perfil);
    res.json(perfil);
  } catch (error) {
    console.error("Erro ao buscar perfis:", error);
    res.status(500).json({ error: "Erro ao buscar perfis" });
  }
};

