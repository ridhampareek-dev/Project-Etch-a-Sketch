const container = document.getElementById('container');
const SizeButton = document.getElementById('SizeButton');

function createGrid(size) {
    container.innerHTML = '';
    const squareSize = container.clientWidth / size;
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.classList.add('square');

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.dataset.darkness = 0;

        square.addEventListener('mouseover', () => {
            let darkness = Number(square.dataset.darkness);
            if (darkness === 0) {
                const red = Math.floor(Math.random() * 256);
                const green = Math.floor(Math.random() * 256);
                const blue = Math.floor(Math.random() * 256);

                square.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
            }

            if (darkness < 10) {
                darkness++;
                square.dataset.darkness = darkness;
                square.style.filter = `brightness(${100 - darkness * 10}%)`;
            }
        });

        container.appendChild(square);
    }
}

SizeButton.addEventListener('click', () => {
    const newSize = Number(prompt('Enter grid size (1-100):'));

    if (newSize >= 1 && newSize <= 100) {
        createGrid(newSize);
    } else {
        alert('Please enter a number between 1 and 100.');
    }
});

createGrid(16);