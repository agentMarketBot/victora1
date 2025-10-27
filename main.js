import './style.css'

// Counter state
let count = 0;

// Get DOM elements
const counterElement = document.querySelector('#counter');
const incrementBtn = document.querySelector('#increment');
const decrementBtn = document.querySelector('#decrement');
const resetBtn = document.querySelector('#reset');

// Update counter display
function updateCounter() {
  counterElement.textContent = count;
  
  // Add visual feedback for the counter
  counterElement.style.transform = 'scale(1.1)';
  setTimeout(() => {
    counterElement.style.transform = 'scale(1)';
  }, 150);
}

// Increment counter
function increment() {
  count++;
  updateCounter();
}

// Decrement counter
function decrement() {
  count--;
  updateCounter();
}

// Reset counter
function reset() {
  count = 0;
  updateCounter();
  
  // Add special animation for reset
  counterElement.style.color = '#ef4444';
  setTimeout(() => {
    counterElement.style.color = '#646cff';
  }, 300);
}

// Event listeners
incrementBtn.addEventListener('click', increment);
decrementBtn.addEventListener('click', decrement);
resetBtn.addEventListener('click', reset);

// Keyboard shortcuts
document.addEventListener('keydown', (event) => {
  switch(event.key) {
    case 'ArrowUp':
    case '+':
      event.preventDefault();
      increment();
      break;
    case 'ArrowDown':
    case '-':
      event.preventDefault();
      decrement();
      break;
    case 'r':
    case 'R':
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
        reset();
      }
      break;
  }
});

// Initialize counter display
updateCounter();

console.log('Counter app initialized!');