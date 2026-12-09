// Small placeholder links are easy to replace in index.html.
document.querySelectorAll('a[href^="YOUR_"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    alert('Replace this placeholder link in index.html first.');
  });
});
