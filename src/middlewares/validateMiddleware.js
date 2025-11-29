export function validateTask(req, res, next) {
  if (!req.body.title)
    return res.status(400).json({ error: "Título é obrigatório" });

  next();
}
