const Material = require('../models/Material');

exports.createMaterial = async (req, res) => {
  try {
    // قاعدة عمل: عند الإضافة أول مرة، النسخ المتاحة تساوي إجمالي النسخ
    const materialData = { ...req.body, availableCopies: req.body.totalCopies };
    const material = new Material(materialData);
    await material.save();
    res.status(201).json({ success: true, data: material });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.getMaterials = async (req, res) => {
  try {
    const materials = await Material.find();
    res.status(200).json({ success: true, data: materials });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};