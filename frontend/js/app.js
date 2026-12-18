const API_URL = 'http://127.0.0.1:8000/api/livres';

const tableBody = document.getElementById('booksTable');
const form = document.getElementById('bookForm');
const alertBox = document.getElementById('alertBox');
const searchInput = document.getElementById('searchInput');
let books = [];

function showMessage(message, type = 'success') {
  alertBox.textContent = message;
  alertBox.className = `alert alert-${type}`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function hideMessage() {
  alertBox.textContent = '';
  alertBox.className = 'alert d-none';
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[char]);
}
function extractBooks(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.data)) return payload.data;
  return [];
}
async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  let data = {};
  try { data = await response.json(); } catch (_) {}
  if (!response.ok) {
    const validation = data.errors ? Object.values(data.errors).flat().join(' ') : '';
    throw new Error(validation || data.message || `Erreur HTTP ${response.status}`);
  }
  return data;
}
async function loadBooks() {
  tableBody.innerHTML = '<tr><td colspan="6" class="text-center py-4">Chargement…</td></tr>';
  try {
    const payload = await apiRequest(API_URL);
    books = extractBooks(payload);
    renderBooks();
  } catch (error) {
    tableBody.innerHTML = '<tr><td colspan="6" class="text-center text-danger py-4">Impossible de charger le catalogue.</td></tr>';
    showMessage(error.message, 'danger');
  }
}
function renderBooks() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = books.filter(book =>
    String(book.titre).toLowerCase().includes(term) ||
    String(book.auteur).toLowerCase().includes(term)
  );
  document.getElementById('totalBooks').textContent = books.length;
  if (!filtered.length) {
    tableBody.innerHTML = '<tr><td colspan="6" class="text-center text-secondary py-4">Aucun livre trouvé.</td></tr>';
    return;
  }
  tableBody.innerHTML = filtered.map(book => `
    <tr>
      <td class="text-secondary">#${book.id}</td>
      <td class="fw-semibold">${escapeHtml(book.titre)}</td>
      <td>${escapeHtml(book.auteur)}</td>
      <td>${Number(book.prix).toFixed(2)} DH</td>
      <td><span class="badge text-bg-light">${book.quantite}</span></td>
      <td class="text-end text-nowrap">
        <button class="btn btn-sm btn-outline-primary action-btn" data-action="edit" data-id="${book.id}">Modifier</button>
        <button class="btn btn-sm btn-outline-danger action-btn" data-action="delete" data-id="${book.id}">Supprimer</button>
      </td>
    </tr>`).join('');
}
function resetForm() {
  form.reset();
  document.getElementById('bookId').value = '';
  document.getElementById('formMode').textContent = 'AJOUT';
  document.getElementById('formTitle').textContent = 'Ajouter un livre';
  document.getElementById('submitBtn').textContent = 'Enregistrer';
}
function fillForm(book) {
  document.getElementById('bookId').value = book.id;
  document.getElementById('titre').value = book.titre;
  document.getElementById('auteur').value = book.auteur;
  document.getElementById('prix').value = book.prix;
  document.getElementById('quantite').value = book.quantite;
  document.getElementById('formMode').textContent = 'MODIFICATION';
  document.getElementById('formTitle').textContent = `Modifier le livre #${book.id}`;
  document.getElementById('submitBtn').textContent = 'Enregistrer les modifications';
  document.getElementById('formPanel').scrollIntoView({ behavior: 'smooth' });
}
tableBody.addEventListener('click', async event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const id = button.dataset.id;
  const book = books.find(item => String(item.id) === String(id));
  if (button.dataset.action === 'edit' && book) {
    fillForm(book);
  } else if (button.dataset.action === 'delete') {
    if (!window.confirm(`Confirmer la suppression du livre #${id} ?`)) return;
    try {
      await apiRequest(`${API_URL}/${id}`, { method: 'DELETE' });
      showMessage('Livre supprimé avec succès.');
      resetForm();
      await loadBooks();
    } catch (error) { showMessage(error.message, 'danger'); }
  }
});
form.addEventListener('submit', async event => {
  event.preventDefault();
  hideMessage();
  const id = document.getElementById('bookId').value;
  const payload = {
    titre: document.getElementById('titre').value.trim(),
    auteur: document.getElementById('auteur').value.trim(),
    prix: document.getElementById('prix').value,
    quantite: document.getElementById('quantite').value
  };
  try {
    if (id) {
      await apiRequest(`${API_URL}/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
      showMessage('Livre modifié avec succès.');
    } else {
      await apiRequest(API_URL, { method: 'POST', body: JSON.stringify(payload) });
      showMessage('Livre ajouté avec succès.');
    }
    resetForm();
    await loadBooks();
  } catch (error) { showMessage(error.message, 'danger'); }
});
document.getElementById('newBookBtn').addEventListener('click', () => {
  resetForm();
  document.getElementById('formPanel').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('resetBtn').addEventListener('click', resetForm);
document.getElementById('cancelBtn').addEventListener('click', resetForm);
document.getElementById('refreshBtn').addEventListener('click', loadBooks);
searchInput.addEventListener('input', renderBooks);
loadBooks();
