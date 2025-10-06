const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleBtn');
const menuItems = document.querySelectorAll('.menu span');

let isOpen = false;

toggleBtn.addEventListener('click', () => {
  if (!isOpen) {
    // Open sidebar
    sidebar.style.width = '200px';
    menuItems.forEach(span => (span.style.display = 'inline'));
    toggleBtn.textContent = '❌';
    isOpen = true;
  } else {
    // Close sidebar
    sidebar.style.width = '0';
    menuItems.forEach(span => (span.style.display = 'none'));
    toggleBtn.textContent = '☰';
    isOpen = false;
  }
});
 