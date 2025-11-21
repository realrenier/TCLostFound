const form = document.getElementById('itemForm');
const lostDiv = document.getElementById('lostItems');
const foundDiv = document.getElementById('foundItems');
const navButtons = document.querySelectorAll('.menu button');

let items = JSON.parse(localStorage.getItem("items")) || [];

function toggleFounderName() {
  const type = document.getElementById('type').value;
  document.getElementById('founderNameField').style.display = (type === 'found') ? 'block' : 'none';
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const type = document.getElementById('type').value;
  const name = document.getElementById('name').value;
  const description = document.getElementById('description').value;
  const date = document.getElementById('date').value;
  const place = document.getElementById('place').value;
  const contact = document.getElementById('contact').value;
  const founderName = document.getElementById('founderName').value || null;
  const imageFile = document.getElementById('image').files[0];
  const timestamp = new Date().toLocaleString();

  if (imageFile) {
    const reader = new FileReader();
    reader.onload = function() {
      const item = { type, name, description, date, place, contact, founderName, image: reader.result, timestamp };
      items.push(item);
      localStorage.setItem("items", JSON.stringify(items));
      form.reset();
      toggleFounderName();
      showTab(type);
    };
    reader.readAsDataURL(imageFile);
  } else {
    const item = { type, name, description, date, place, contact, founderName, image: null, timestamp };
    items.push(item);
    localStorage.setItem("items", JSON.stringify(items));
    form.reset();
    toggleFounderName();
    showTab(type);
  }
});

function showTab(tabId) {
  document.querySelectorAll('.tab').forEach(tab => tab.style.display = 'none');
  document.getElementById(tabId).style.display = 'block';

  navButtons.forEach(btn => btn.classList.remove('active'));
  document.getElementById(`btn-${tabId}`).classList.add('active');

  if (tabId !== 'report') displayItems();
}

function displayItems() {
  lostDiv.innerHTML = '';
  foundDiv.innerHTML = '';

  items.forEach(i => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      ${i.image ? `<img src="${i.image}">` : `<div style="height:160px;background:#eee;display:flex;align-items:center;justify-content:center;">No Image</div>`}
      <h3>${i.name}</h3>
      <p><strong>Description:</strong> ${i.description}</p>
      <p><strong>Date:</strong> ${i.date}</p>
      <p><strong>Place:</strong> ${i.place}</p>
      <p><strong>Contact:</strong> ${i.contact}</p>
      ${i.founderName ? `<p><strong>Founder:</strong> ${i.founderName}</p>` : ""}
      <em>Reported on: ${i.timestamp}</em>
    `;
    if (i.type === 'lost') lostDiv.appendChild(card);
    else foundDiv.appendChild(card);
  });
}

showTab('report');