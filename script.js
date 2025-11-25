// script.js — handles adding, editing, completing, and deleting tasks

const taskForm = document.getElementById('taskForm');
const titleInput = document.getElementById('titleInput');
const descInput = document.getElementById('descInput');
const taskList = document.getElementById('taskList');

taskForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const title = titleInput.value.trim();
  const desc = descInput.value.trim();

  if (!title) {
    // simple validation
    titleInput.focus();
    return;
  }

  addTask(title, desc);
  taskForm.reset();
  titleInput.focus();
});

function addTask(title, desc) {
  const taskDiv = document.createElement('div');
  taskDiv.className = 'task';

  const row = document.createElement('div');
  row.className = 'task-row';

  const textWrapper = document.createElement('div');
  textWrapper.className = 'text';

  const titleEl = document.createElement('h3');
  titleEl.className = 'task-title';
  titleEl.textContent = title;

  const descEl = document.createElement('p');
  descEl.className = 'task-desc';
  descEl.textContent = desc;

  textWrapper.appendChild(titleEl);
  textWrapper.appendChild(descEl);

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  // Complete button
  const completeBtn = document.createElement('button');
  completeBtn.type = 'button';
  completeBtn.textContent = 'Mark as Completed';
  completeBtn.addEventListener('click', function () {
    const isCompleted = titleEl.classList.toggle('completed');
    descEl.classList.toggle('completed', isCompleted);
    completeBtn.textContent = isCompleted ? 'Mark as Incomplete' : 'Mark as Completed';
  });

  // Edit/Save button
  const editBtn = document.createElement('button');
  editBtn.type = 'button';
  editBtn.textContent = 'Edit';
  editBtn.addEventListener('click', function () {
    if (editBtn.textContent === 'Edit') {
      // switch to edit mode
      const titleInputEdit = document.createElement('input');
      titleInputEdit.type = 'text';
      titleInputEdit.value = titleEl.textContent;
      titleInputEdit.className = 'edit-title';

      const descInputEdit = document.createElement('textarea');
      descInputEdit.className = 'edit-desc';
      descInputEdit.value = descEl.textContent;

      // replace elements
      textWrapper.replaceChild(titleInputEdit, titleEl);
      textWrapper.replaceChild(descInputEdit, descEl);

      editBtn.textContent = 'Save';
      titleInputEdit.focus();
    } else {
      // save mode
      const titleInputEdit = textWrapper.querySelector('.edit-title');
      const descInputEdit = textWrapper.querySelector('.edit-desc');
      const newTitle = (titleInputEdit.value || '').trim();
      const newDesc = (descInputEdit.value || '').trim();

      if (!newTitle) {
        titleInputEdit.focus();
        return;
      }

      // restore display elements
      titleEl.textContent = newTitle;
      descEl.textContent = newDesc;
      textWrapper.replaceChild(titleEl, titleInputEdit);
      textWrapper.replaceChild(descEl, descInputEdit);

      editBtn.textContent = 'Edit';
    }
  });

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'danger';
  deleteBtn.addEventListener('click', function () {
    taskDiv.remove();
  });

  actions.appendChild(completeBtn);
  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  row.appendChild(textWrapper);
  row.appendChild(actions);

  taskDiv.appendChild(row);

  // optionally show when created
  const meta = document.createElement('div');
  meta.className = 'meta small';
  meta.textContent = `Created: ${new Date().toLocaleString()}`;
  taskDiv.appendChild(meta);

  taskList.prepend(taskDiv);
}
