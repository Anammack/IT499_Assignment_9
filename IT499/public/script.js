// Dropdown menu for mobile accessibility
const dropdown = document.querySelector('.dropdown');
dropdown.addEventListener('click', function(e) {
  if(window.innerWidth <= 900) {
    const content = this.querySelector('.dropdown-content');
    content.style.display = content.style.display === 'block' ? 'none' : 'block';
    e.stopPropagation();
  }
});
document.body.addEventListener('click', function() {
  if(window.innerWidth <= 900) {
    const content = dropdown.querySelector('.dropdown-content');
    content.style.display = 'none';
  }
});
