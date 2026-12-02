const board = document.querySelector('#lists');
const listForm = document.querySelector('#list-form');
const listName = document.querySelector('#list-name');
const createList = document.querySelector('#create-list');
const listTemplate = document.querySelector('#list-template');
const taskTemplate = document.querySelector('#task-template');
const deleteDialog = document.querySelector('#delete-dialog');
const deleteDescription = document.querySelector('#delete-description');
const noLists = document.querySelector('#no-lists');
const error = document.querySelector('#error');
const success = document.querySelector('#success');

let busy = true;
let draggedTask;
let listToDelete;

function show(element, message) {
  element.textContent = message;
  element.hidden = !message;
}

async function request(url, method = 'GET', body) {
  const options = { method };
  if (body !== undefined) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.erro);
  return data;
}

async function updateBoard(operation, message) {
  if (busy) return;
  busy = true;
  board.setAttribute('aria-busy', 'true');
  show(error, '');
  show(success, '');
  try {
    await operation();
    await loadLists();
    show(success, message);
  } catch (failure) {
    show(error, failure.message || 'Não foi possível concluir a operação.');
  } finally {
    board.removeAttribute('aria-busy');
    busy = false;
  }
}

function taskCount(count) {
  return count + (count === 1 ? ' tarefa' : ' tarefas');
}

function reorder(list, taskId, targetId) {
  const order = list.tarefas.map(task => task.id);
  const from = order.indexOf(taskId);
  const to = order.indexOf(targetId);
  if (from < 0 || to < 0 || from === to) return;
  order.splice(from, 1);
  order.splice(to, 0, taskId);
  return updateBoard(
    () => request('/api/listas/' + list.id + '/tarefas/ordem', 'PUT', { ordem: order }),
    'Ordem das tarefas atualizada.'
  );
}

function makeTask(list, task, index) {
  const row = taskTemplate.content.firstElementChild.cloneNode(true);
  const grip = row.querySelector('.drag-handle');
  const up = row.querySelector('.move-up');
  const down = row.querySelector('.move-down');
  const remove = row.querySelector('.delete-task');
  row.querySelector('.task-title').textContent = task.titulo;
  grip.draggable = list.tarefas.length > 1;

  up.disabled = index === 0;
  down.disabled = index === list.tarefas.length - 1;
  up.setAttribute('aria-label', 'Mover ' + task.titulo + ' para cima');
  down.setAttribute('aria-label', 'Mover ' + task.titulo + ' para baixo');
  remove.setAttribute('aria-label', 'Excluir tarefa ' + task.titulo);
  up.dataset.focusKey = 'up-' + task.id;
  down.dataset.focusKey = 'down-' + task.id;
  remove.dataset.focusKey = 'remove-task-' + task.id;
  up.addEventListener('click', () => reorder(list, task.id, list.tarefas[index - 1]?.id));
  down.addEventListener('click', () => reorder(list, task.id, list.tarefas[index + 1]?.id));
  remove.addEventListener('click', () => updateBoard(async () => {
    await request('/api/listas/' + list.id + '/tarefas/' + task.id, 'DELETE');
    document.getElementById('title-' + list.id).focus();
  }, 'Tarefa excluída.'));

  grip.addEventListener('dragstart', event => {
    if (busy || list.tarefas.length < 2) {
      event.preventDefault();
      return;
    }
    draggedTask = { listId: list.id, taskId: task.id, index };
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', String(task.id));
    row.classList.add('dragging');
  });
  grip.addEventListener('dragend', () => {
    draggedTask = undefined;
    row.classList.remove('dragging');
    board.querySelectorAll('.drop-before, .drop-after').forEach(target => {
      target.classList.remove('drop-before', 'drop-after');
    });
  });
  row.addEventListener('dragover', event => {
    if (busy || draggedTask?.listId !== list.id || draggedTask.taskId === task.id) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    row.classList.toggle('drop-before', draggedTask.index > index);
    row.classList.toggle('drop-after', draggedTask.index < index);
  });
  row.addEventListener('dragleave', event => {
    if (!row.contains(event.relatedTarget)) row.classList.remove('drop-before', 'drop-after');
  });
  row.addEventListener('drop', event => {
    if (draggedTask?.listId !== list.id) return;
    event.preventDefault();
    row.classList.remove('drop-before', 'drop-after');
    reorder(list, draggedTask.taskId, task.id);
  });
  return row;
}

function makeList(list, draft) {
  const card = listTemplate.content.firstElementChild.cloneNode(true);
  const heading = card.querySelector('h2');
  const form = card.querySelector('.task-form');
  const input = form.elements.titulo;
  const tasks = card.querySelector('.tasks');
  const remove = card.querySelector('.delete-list');
  heading.id = 'list-' + list.id;
  heading.textContent = list.nome;
  card.setAttribute('aria-labelledby', heading.id);
  card.querySelector('.task-count').textContent = taskCount(list.tarefas.length);
  card.querySelector('.empty-list').hidden = list.tarefas.length > 0;
  tasks.setAttribute('aria-label', 'Tarefas de ' + list.nome);
  tasks.append(...list.tarefas.map((task, index) => makeTask(list, task, index)));
  input.id = 'title-' + list.id;
  input.dataset.focusKey = input.id;
  input.value = draft ?? '';
  form.querySelector('label').htmlFor = input.id;
  form.querySelector('button').dataset.focusKey = 'add-' + list.id;
  form.addEventListener('submit', event => {
    event.preventDefault();
    updateBoard(async () => {
      const titulo = input.value;
      await request('/api/listas/' + list.id + '/tarefas', 'POST', { titulo });
      if (input.value === titulo) input.value = '';
      input.focus();
    }, 'Tarefa cadastrada com sucesso.');
  });

  remove.setAttribute('aria-label', 'Excluir lista ' + list.nome);
  remove.dataset.focusKey = 'remove-list-' + list.id;
  remove.addEventListener('click', () => {
    if (busy) return;
    listToDelete = list.id;
    deleteDialog.returnValue = '';
    const affected = list.tarefas.length ? ' (' + taskCount(list.tarefas.length) + ')' : '';
    deleteDescription.textContent = 'A lista “' + list.nome + '”' + affected + ' será excluída com todas as suas tarefas.';
    deleteDialog.showModal();
  });
  return card;
}

async function loadLists() {
  const lists = await request('/api/listas');
  const drafts = new Map([...board.querySelectorAll('.task-form input')].map(input => [input.id, input.value]));
  const focusKey = document.activeElement?.dataset.focusKey;
  board.replaceChildren(...lists.map(list => makeList(list, drafts.get('title-' + list.id))));
  noLists.hidden = lists.length > 0;
  if (focusKey) {
    const control = board.querySelector('[data-focus-key="' + focusKey + '"]');
    const fallback = control?.closest('.task-row')?.querySelector('.move-button:not(:disabled)');
    (control?.disabled ? fallback : control)?.focus();
  }
}

listForm.addEventListener('submit', event => {
  event.preventDefault();
  updateBoard(async () => {
    const nome = listName.value;
    await request('/api/listas', 'POST', { nome });
    if (listName.value === nome) listName.value = '';
    listName.focus();
  }, 'Lista criada com sucesso.');
});

deleteDialog.addEventListener('close', () => {
  const id = listToDelete;
  listToDelete = undefined;
  if (deleteDialog.returnValue === 'delete') {
    updateBoard(async () => {
      await request('/api/listas/' + id, 'DELETE');
      listName.focus();
    }, 'Lista excluída.');
  }
});

loadLists().catch(failure => show(error, failure.message)).finally(() => {
  busy = false;
  createList.disabled = false;
});
