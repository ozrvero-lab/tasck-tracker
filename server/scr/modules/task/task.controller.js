const service = require("./task.service");

exports.getTasks = async (req, res) => {
  const tasks = await service.getAllTasks();
  res.json(tasks);
};

exports.createTask = async (req, res) => {
  const task = await service.createTask(req.body.text);
  res.json(task);
};

exports.deleteTask = async (req, res) => {
  await service.deleteTask(req.params.id);
  res.json({ success: true });
};