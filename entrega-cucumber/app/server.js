const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

async function readJson(req) {
  let body = '';
  for await (const chunk of req) body += chunk;
  return JSON.parse(body);
}

function trimmedText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

// Cada instância mantém as próprias listas em memória.
function createServer() {
  const lists = [{ id: 1, nome: 'Minhas tarefas', tarefas: [] }];
  let nextListId = 2;
  let nextTaskId = 1;
  const assets = {
    '/': ['index.html', 'text/html; charset=utf-8'],
    '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
    '/style.css': ['style.css', 'text/css; charset=utf-8']
  };
  const json = (res, status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(body));
  };
  const missingList = res => json(res, 404, { erro: 'Lista não encontrada.' });

  async function handleRequest(req, res) {
    const { method, url } = req;
    if (method === 'GET' && Object.hasOwn(assets, url)) {
      const [file, mime] = assets[url];
      const content = fs.readFileSync(path.join(__dirname, 'public', file));
      res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'no-cache' });
      return res.end(content);
    }

    if (url === '/api/listas') {
      if (method === 'GET') return json(res, 200, lists);
      if (method === 'POST') {
        const data = await readJson(req);
        const nome = trimmedText(data?.nome);
        if (!nome) return json(res, 400, { erro: 'Informe o nome da lista.' });
        const list = { id: nextListId++, nome, tarefas: [] };
        lists.push(list);
        return json(res, 201, list);
      }
    }

    const listRoute = /^\/api\/listas\/(\d+)$/.exec(url);
    if (method === 'DELETE' && listRoute) {
      const index = lists.findIndex(list => list.id === Number(listRoute[1]));
      if (index === -1) return missingList(res);
      lists.splice(index, 1);
      return json(res, 200, { ok: true });
    }

    const tasksRoute = /^\/api\/listas\/(\d+)\/tarefas(?:\/(ordem|\d+))?$/.exec(url);
    const legacyRoute = url === '/api/tarefas';
    if (tasksRoute || legacyRoute) {
      const listId = legacyRoute ? lists[0]?.id : Number(tasksRoute[1]);
      const resource = tasksRoute?.[2];
      const findList = () => lists.find(list => list.id === listId);

      if (!resource && method === 'GET') {
        const list = findList();
        return list ? json(res, 200, list.tarefas) : missingList(res);
      }

      if (!resource && method === 'POST') {
        const data = await readJson(req);
        const list = findList();
        if (!list) return missingList(res);
        const titulo = trimmedText(data?.titulo);
        if (!titulo) return json(res, 400, { erro: 'Informe o título da tarefa.' });
        const task = { id: nextTaskId++, titulo };
        list.tarefas.push(task);
        return json(res, 201, task);
      }

      if (resource === 'ordem' && method === 'PUT') {
        const data = await readJson(req);
        const list = findList();
        if (!list) return missingList(res);
        const byId = new Map(list.tarefas.map(task => [task.id, task]));
        const order = data?.ordem;
        if (!Array.isArray(order) || order.length !== byId.size ||
            new Set(order).size !== byId.size || !order.every(id => byId.has(id))) {
          return json(res, 400, { erro: 'A ordem deve incluir todas as tarefas da lista uma única vez.' });
        }
        list.tarefas = order.map(id => byId.get(id));
        return json(res, 200, list.tarefas);
      }

      if (resource && resource !== 'ordem' && method === 'DELETE') {
        const list = findList();
        if (!list) return missingList(res);
        const index = list.tarefas.findIndex(task => task.id === Number(resource));
        if (index === -1) return json(res, 404, { erro: 'Tarefa não encontrada.' });
        list.tarefas.splice(index, 1);
        return json(res, 200, { ok: true });
      }
    }

    return json(res, 404, { erro: 'Página não encontrada.' });
  }

  return http.createServer((req, res) => {
    handleRequest(req, res).catch(error => {
      if (error instanceof SyntaxError) {
        return json(res, 400, { erro: 'Dados inválidos.' });
      }
      console.error(error);
      return json(res, 500, { erro: 'Não foi possível concluir a operação.' });
    });
  });
}

function startServer(port = 0) {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => {
      server.removeListener('error', reject);
      resolve({ server, url: `http://127.0.0.1:${server.address().port}` });
    });
  });
}

if (require.main === module) {
  startServer(3000).then(({ url }) => console.log(`TaskLab: ${url}`)).catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
module.exports = { startServer };
