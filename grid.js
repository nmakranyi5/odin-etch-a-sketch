let userInput = 16;

function startDefault() {
    drawSketchpad(16);
}

function drawSketchpad(size) {
    const sketchpad = document.getElementById('sketchpad');
    for (let i = 0; i < size; i++) {
        const row = document.createElement('div');
        row.classList.add('row');
        sketchpad.appendChild(row);
        for (let j = 0; j < size; j++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.style.opacity = 0;
            cell.addEventListener('mouseenter', () => {
                const r = Math.floor(Math.random() * 256);
                const g = Math.floor(Math.random() * 256);
                const b = Math.floor(Math.random() * 256);
                const color = `rgba(${r}, ${g}, ${b}, ${cell.style.opacity})`;
                cell.style.backgroundColor = color;
                let opacity = parseFloat(cell.style.opacity);
                if(opacity < 1) {
                    cell.style.opacity = opacity + 0.1;
                }
            });
            row.appendChild(cell);
        }
    }
}

const resetButton = document.getElementById('clear');
resetButton.addEventListener('click', () => {
    const sketchpad = document.getElementById('sketchpad');
    sketchpad.innerHTML = '';
    drawSketchpad(userInput);
});

const sizeButton = document.getElementById('size');
sizeButton.addEventListener('click', () => {
    const newSize = prompt('Enter the new grid size:');
    if (newSize && !isNaN(newSize) && newSize > 0 && newSize <= 100) {
        userInput = parseInt(newSize);
        const sketchpad = document.getElementById('sketchpad');
        sketchpad.innerHTML = '';
        drawSketchpad(userInput);
    }
});

startDefault();