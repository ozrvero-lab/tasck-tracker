const repository = require("./task.repository");

exports.getAllTasks = async () => {
  return await repository.findAll();
};

exports.createTask = async (text) => {
  if (!text) throw new Error("Text is required");
  return await repository.create(text);
};

exports.deleteTask = async (id) => {
  return await repository.remove(id);
};