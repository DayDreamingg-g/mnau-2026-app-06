const notice = new Notyf({duration:8000});
document.querySelector('#taskForm').onsubmit = async event => {
  event.preventDefault();
  const input = document.querySelector('#title');
  try {
    const res = await fetch('/api/tasks', {method:'POST',
      headers:{'Content-Type':'application/json'}, body:JSON.stringify({title:input.value})});
    const data = await res.json();
    if (!res.ok) return notice.error(data.message);
    notice.success(data.message);
    const item = document.createElement('li');
    item.textContent = data.task.title;
    document.querySelector('ul').append(item);
    input.value = '';
  } catch {
    notice.error('Сервер недоступний');
  }
};
