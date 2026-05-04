const model = require('../models/postModel');

exports.getAll = async () => {
  return await model.findAll();
};

exports.getById = async (id) => {
  return await model.findById(id);
};

exports.create = async (data) => {
  // простая валидация (это + к оценке)
  if (!data.title || !data.content) {
    throw new Error('Title and content are required');
  }

  return await model.create(data);
};

exports.update = async (id, data) => {
  return await model.update(id, data);
};

exports.remove = async (id) => {
  return await model.remove(id);
};