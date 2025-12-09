const icons = document.querySelectorAll('.icon');
const windows = document.querySelectorAll('.window');

const windowPositions = {
  trappedWindow: {top: '100px', left: '200px'},
  jokeWindow: {top: '120px', left: '450px'},
  confessWindow: {top: '200px', left: '300px'},
  huntWindow: {top: '220px', left: '500px'}
};

const iconPositions = [
  {left: '20%', top: '25%'},
  {left: '40%', top: '50%'},
  {left: '55%', top: '30%'},
  {left: '70%', top: '65%'}
];

icons.forEach((icon, index) => {
  icon.style.position = 'absolute';
  icon.style.left = iconPositions[index].left;
  icon.style.top = iconPositions[index].top;

  icon.addEventListener('click', () => {
    const target = document.getElementById(icon.dataset.window);
    const pos = windowPositions[icon.dataset.window];
    target.style.top = pos.top;
    target.style.left = pos.left;
    target.style.display = 'block';
  });
});

const closeButtons = document.querySelectorAll('.close');
closeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.parentElement.parentElement.style.display = 'none';
  });
});

windows.forEach(win => {
  const titleBar = win.querySelector('.title-bar');

  let offsetX = 0,
      offsetY = 0,
      isDown = false;

  titleBar.addEventListener('mousedown', (e) => {
    isDown = true;
    offsetX = e.clientX - win.offsetLeft;
    offsetY = e.clientY - win.offsetTop;
  });

  document.addEventListener('mouseup', () => {
    isDown = false;
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    win.style.left = e.clientX - offsetX + 'px';
    win.style.top = e.clientY - offsetY + 'px';
  });
});
