function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

document.querySelector('.box').style.backgroundColor = getRandomColor();

document.querySelector('.color-code').textContent = getRandomColor();

document.getElementById('btn-1').addEventListener('click', function () {
  const newColor = getRandomColor();
  document.querySelector('.box').style.backgroundColor = newColor;
  document.querySelector('.color-code').textContent = newColor;
});

document.getElementById('btn-2').addEventListener('click', function () {
  const colorCode = document.querySelector('.color-code').textContent;
  navigator.clipboard.writeText(colorCode);
}); 

