const chessboard = document.getElementById('chessboard');

for (let row = 0; row < 10; row++) {
  for (let col = 0; col < 10; col++) {
    const square = document.createElement('div');
    square.classList.add('square');

    if ((row + col) % 2 === 0) {
      square.classList.add('light');
    } else {
      square.classList.add('dark');
    }

    square.addEventListener('click', () => {
      square.classList.toggle('clicked');
    });

    chessboard.appendChild(square);
  }
}

const resetBtn = document.getElementById('resetBtn');
resetBtn.addEventListener('click', () => {
  const squares = document.querySelectorAll('.square');
  squares.forEach(square => {
    square.classList.remove('clicked');
  });
});
