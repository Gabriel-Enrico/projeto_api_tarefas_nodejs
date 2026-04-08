import { database } from "./database.js";
import { buildRoutePath } from "./utils/build-route-path.js";

export const routes = [
  {
    method: "POST",
    path: buildRoutePath("/tasks"),
    handler: (req, res) => {
      const { title, description } = req.body ?? {};

      if (!title || !description) {
        return res
          .writeHead(400)
          .end(
            JSON.stringify({
              error: 'Os campos "title" e "description" são obrigatórios.',
            }),
          );
      }

      const task = database.create({ title, description });

      return res.writeHead(201).end(JSON.stringify(task));
    },
  },

  {
    method: "GET",
    path: buildRoutePath("/tasks"),
    handler: (req, res) => {
      const { search } = req.query ?? {};
      const tasks = database.getAll(search);

      return res.writeHead(200).end(JSON.stringify(tasks));
    },
  },

  {
    method: "PUT",
    path: buildRoutePath("/tasks/:id"),
    handler: (req, res) => {
      const { id } = req.params;
      const { title, description } = req.body ?? {};

      if (!title && !description) {
        return res
          .writeHead(400)
          .end(
            JSON.stringify({
              error:
                'Informe ao menos "title" ou "description" para atualizar.',
            }),
          );
      }

      const exists = database.findById(id);
      if (!exists) {
        return res
          .writeHead(404)
          .end(
            JSON.stringify({ error: `Tarefa com id "${id}" não encontrada.` }),
          );
      }

      const updated = database.update(id, { title, description });

      return res.writeHead(200).end(JSON.stringify(updated));
    },
  },

  {
    method: "DELETE",
    path: buildRoutePath("/tasks/:id"),
    handler: (req, res) => {
      const { id } = req.params;

      const exists = database.findById(id);
      if (!exists) {
        return res
          .writeHead(404)
          .end(
            JSON.stringify({ error: `Tarefa com id "${id}" não encontrada.` }),
          );
      }

      database.delete(id);

      return res.writeHead(204).end();
    },
  },

  {
    method: "PATCH",
    path: buildRoutePath("/tasks/:id/complete"),
    handler: (req, res) => {
      const { id } = req.params;

      const exists = database.findById(id);
      if (!exists) {
        return res
          .writeHead(404)
          .end(
            JSON.stringify({ error: `Tarefa com id "${id}" não encontrada.` }),
          );
      }

      const updated = database.toggleComplete(id);

      return res.writeHead(200).end(JSON.stringify(updated));
    },
  },
];
