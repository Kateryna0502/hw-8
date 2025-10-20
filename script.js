const [div, ta] = document.body.children;

addEventListener('keydown', (e) => {
  if (e.code == 'KeyE' && e.ctrlKey) {
    div.hidden = true;
    ta.hidden = false;
    e.preventDefault();
  }
  if (e.code == 'KeyS' && e.ctrlKey) {
    div.hidden = false;
    ta.hidden  = true;
    div.innerText = ta.value;
    e.preventDefault();
  }
});