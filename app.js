const todos = [];

function addTask(task) {
  console.log(`Adding task: ${task}`);
  todos.push({ id: todos.length + 1, task, done: false });
  return `Task added: ${task}`;
}
