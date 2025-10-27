import './style.css'

class Counter {
  constructor() {
    this.count = 0;
    this.countElement = document.getElementById('count');
    this.incrementButton = document.getElementById('increment');
    this.decrementButton = document.getElementById('decrement');
    this.resetButton = document.getElementById('reset');
    
    this.init();
  }

  init() {
    this.updateDisplay();
    this.attachEventListeners();
  }

  attachEventListeners() {
    this.incrementButton.addEventListener('click', () => this.increment());
    this.decrementButton.addEventListener('click', () => this.decrement());
    this.resetButton.addEventListener('click', () => this.reset());
    
    // Add keyboard support
    document.addEventListener('keydown', (e) => {
      switch(e.key) {
        case 'ArrowUp':
        case '+':
          e.preventDefault();
          this.increment();
          break;
        case 'ArrowDown':
        case '-':
          e.preventDefault();
          this.decrement();
          break;
        case 'r':
        case 'R':
          if (e.ctrlKey || e.metaKey) return; // Don't interfere with browser refresh
          this.reset();
          break;
      }
    });
  }

  increment() {
    this.count++;
    this.updateDisplay();
    this.animateButton(this.incrementButton);
  }

  decrement() {
    this.count--;
    this.updateDisplay();
    this.animateButton(this.decrementButton);
  }

  reset() {
    this.count = 0;
    this.updateDisplay();
    this.animateButton(this.resetButton);
  }

  updateDisplay() {
    this.countElement.textContent = this.count;
    
    // Add visual feedback for different count ranges
    this.countElement.style.color = this.getCountColor();
  }

  getCountColor() {
    if (this.count > 0) return '#4caf50'; // Green for positive
    if (this.count < 0) return '#f44336'; // Red for negative
    return '#646cff'; // Default blue for zero
  }

  animateButton(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 100);
  }
}

// Initialize the counter when the page loads
document.addEventListener('DOMContentLoaded', () => {
  new Counter();
});