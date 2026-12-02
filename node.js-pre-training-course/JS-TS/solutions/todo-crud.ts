import { Todo } from './types';

export function addTodo(state: Todo[], todo: Todo): Todo[] {
  let result: Todo[] = [];
  result = state.slice();
  const i = result.findIndex(x => x.id === todo.id);
  if (i !== -1) {
    throw new Error('task with this id already exists')
  }
  result.push(todo);

  return result;
}

export function updateTodo(state: Todo[], id: number, update: Partial<Omit<Todo, 'id' | 'createdAt'>>): Todo[] {
  let result: Todo[] = [];
  result = state.slice();

  const i = result.findIndex(x => x.id === id);
  if (i !== -1) {
    const obj = {...result[i] };
    if (update.description !== undefined) {obj.description = update.description;}
    if (update.title !== undefined) {obj.title = update.title;}
    if (update.status !== undefined) {obj.status = update.status;}
    result[i] = obj;
  } else {
    throw new Error('non-existing id');
  }

  return result;
}

export function removeTodo(state: Todo[], id: number): Todo[] {
  let result: Todo[] = [];
  result = state.slice();

  const i = result.findIndex(x => x.id === id);
  if (i !== -1) {
    result.splice(i, 1);
  } else {
    throw new Error('non-existing id');
  }

  return result;
}

export function getTodo(state: Todo[], id: number): Todo | undefined {
  let result: Todo[] = [];
  result = state.slice();

  const i = result.findIndex(x => x.id === id);
  if (i !== -1) {
    return state[i];
  } else {
    throw new Error('non-existing id');
  }
}
