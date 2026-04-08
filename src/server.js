import http from "node:http";
import { json } from "./middlewares/json.js";
import { routes } from "./routes.js";

const PORT = 3339;

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  await json(req, res);

  const route = routes.find((route) => {
    return route.method === method && route.path.test(url);
  });

  if (route) {
    const routeParams = url.match(route.path);
    const { query, ...params } = routeParams.groups;

    req.params = params ?? {};

    req.query = query
      ? Object.fromEntries(new URLSearchParams(query.slice(1)))
      : {};

    return route.handler(req, res);
  }

  return res
    .writeHead(404)
    .end(JSON.stringify({ error: "Rota não encontrada." }));
});

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
