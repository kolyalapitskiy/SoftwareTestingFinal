const API = '/posts';

document.getElementById('create').onclick = async () => {
  const title = document.getElementById('title').value;
  const content = document.getElementById('content').value;

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content, author: 'Dmitry' })
  });

  loadPosts();
};

async function loadPosts() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById('posts');
  list.innerHTML = '';

  data.forEach(p => {
    const li = document.createElement('li');
    li.innerHTML = `
        ${p.title}
        <button class="delete" onclick="deletePost('${p.id}')">X</button>
        <button onclick="editPost('${p.id}', '${p.title}', '${p.content}')">Edit</button>
    `;  
    list.appendChild(li);
  });
}

async function editPost(id, oldTitle, oldContent) {
  const title = prompt('New title', oldTitle);
  const content = prompt('New content', oldContent);

  await fetch(API + '/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  });

  loadPosts();
}

async function deletePost(id) {
  await fetch(API + '/' + id, { method: 'DELETE' });
  loadPosts();
}

loadPosts();