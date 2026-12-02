const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert/strict');

const defaultList = 'Minhas tarefas';

function listCard(page, name) {
  return page.getByRole('region', { name, exact: true });
}

// Espera um estado visível, em vez de depender de pausas fixas.
async function verifyEmpty(card) {
  await card.getByText('Nenhuma tarefa cadastrada.', { exact: true }).waitFor({ state: 'visible' });
  assert.equal(await card.getByTestId('task-count').innerText(), '0 tarefas');
  assert.equal(await card.getByTestId('task-row').count(), 0);
}

async function verifyOrder(card, titles) {
  const tasks = card.getByTestId('task-title');
  await tasks.first().waitFor({ state: 'visible' });
  assert.deepEqual(await tasks.allTextContents(), titles);
  const suffix = titles.length === 1 ? ' tarefa' : ' tarefas';
  assert.equal(await card.getByTestId('task-count').innerText(), titles.length + suffix);
}

async function waitForSuccess(page, message) {
  const status = page.getByRole('status').filter({ hasText: message });
  await status.waitFor({ state: 'visible' });
  assert.equal(await status.innerText(), message);
}

Given('que acesso a lista de tarefas vazia', async function () {
  await this.page.goto(this.url);
  await verifyEmpty(listCard(this.page, defaultList));
});

When('informo o título {string}', async function (title) {
  await listCard(this.page, defaultList).getByLabel('Título da tarefa').fill(title);
});

When('deixo o título em branco', async function () {
  await listCard(this.page, defaultList).getByLabel('Título da tarefa').fill('');
});

When('clico em adicionar tarefa', async function () {
  await listCard(this.page, defaultList).getByRole('button', { name: 'Adicionar tarefa' }).click();
});

Then('vejo a mensagem de sucesso {string}', async function (message) {
  await waitForSuccess(this.page, message);
  await this.attach(await this.page.screenshot({ fullPage: true }), 'image/png');
});

Then('vejo a mensagem de erro {string}', async function (message) {
  const alert = this.page.getByRole('alert');
  await alert.waitFor({ state: 'visible' });
  assert.equal(await alert.innerText(), message);
  await this.attach(await this.page.screenshot({ fullPage: true }), 'image/png');
});

Then('a lista contém apenas a tarefa {string}', async function (title) {
  await verifyOrder(listCard(this.page, defaultList), [title]);
});

When('recarrego a página', async function () {
  await this.page.reload();
});

Then('a lista permanece vazia', async function () {
  await verifyEmpty(listCard(this.page, defaultList));
});

When('crio a lista {string}', async function (name) {
  await this.page.getByLabel('Nome da lista').fill(name);
  await this.page.getByRole('button', { name: 'Criar lista', exact: true }).click();
  await waitForSuccess(this.page, 'Lista criada com sucesso.');
  await verifyEmpty(listCard(this.page, name));
});

When('adiciono a tarefa {string} à lista {string}', async function (title, name) {
  const card = listCard(this.page, name);
  await card.getByLabel('Título da tarefa').fill(title);
  await card.getByRole('button', { name: 'Adicionar tarefa' }).click();
  await waitForSuccess(this.page, 'Tarefa cadastrada com sucesso.');
});

When('arrasto a tarefa {string} até {string} na lista {string}', async function (sourceTitle, targetTitle, name) {
  const card = listCard(this.page, name);
  const rows = card.getByTestId('task-row');
  const source = rows.filter({ has: this.page.getByText(sourceTitle, { exact: true }) });
  const target = rows.filter({ has: this.page.getByText(targetTitle, { exact: true }) });
  await source.getByTestId('drag-handle').dragTo(target);
  await waitForSuccess(this.page, 'Ordem das tarefas atualizada.');
});

Then('a lista {string} contém as tarefas nesta ordem:', async function (name, table) {
  await verifyOrder(listCard(this.page, name), table.raw().flat());
});

When('excluo a tarefa {string} da lista {string}', async function (title, name) {
  const card = listCard(this.page, name);
  await card.getByRole('button', { name: 'Excluir tarefa ' + title, exact: true }).click();
  await waitForSuccess(this.page, 'Tarefa excluída.');
});

When('solicito a exclusão da lista {string}', async function (name) {
  await listCard(this.page, name).getByRole('button', { name: 'Excluir lista ' + name, exact: true }).click();
  const dialog = this.page.getByRole('dialog');
  await dialog.waitFor({ state: 'visible' });
  assert.ok((await dialog.innerText()).includes(name));
});

When('cancelo a exclusão da lista', async function () {
  const dialog = this.page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Cancelar', exact: true }).click();
  await dialog.waitFor({ state: 'hidden' });
});

When('confirmo a exclusão da lista', async function () {
  const dialog = this.page.getByRole('dialog');
  await this.attach(await this.page.screenshot({ fullPage: true }), 'image/png');
  await dialog.getByRole('button', { name: 'Excluir lista', exact: true }).click();
  await waitForSuccess(this.page, 'Lista excluída.');
});

Then('restam somente as listas:', async function (table) {
  const headings = this.page.locator('#lists').getByRole('heading', { level: 2 });
  await headings.first().waitFor({ state: 'visible' });
  assert.deepEqual(await headings.allTextContents(), table.raw().flat());
});
