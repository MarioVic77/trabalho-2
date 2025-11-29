import Task from "../models/Task.js";

export const getTasks = async (req, res) => {
  const tasks = await Task.find();
  res.status(200).json(tasks);
};

export const getTaskById = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: "Tarefa não encontrada" });
  res.status(200).json(task);
};

export const createTask = async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Título é obrigatório" });

  const newTask = await Task.create({ title });
  res.status(201).json(newTask);
};

export const updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  if (!task) return res.status(404).json({ error: "Tarefa não encontrada" });

  res.status(200).json(task);
};

export const deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ error: "Tarefa não encontrada" });

  res.status(200).json({ message: "Removido com sucesso" });
};
