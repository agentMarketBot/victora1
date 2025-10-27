import './style.css'

class CounterApp {
  constructor() {
    this.count = 0;
    this.counterElement = document.getElementById('counter');
    this.incrementBtn = document.getElementById('increment');
    this.decrementBtn = document.getElementById('decrement');
    this.resetBtn = document.getElementById('reset');
    
    this.init();
  }

  init() {
    this.updateDisplay();
    this.addEventListeners();
  }

  addEventListeners() {
    this.incrementBtn.addEventListener('click', () => {
      this.increment();
    });

    this.decrementBtn.addEventListener('click', () => {
      this.decrement();
    });

    this.resetBtn.addEventListener('click', () => {
      this.reset();
    });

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
    this.animateCounter();
  }

  decrement() {
    this.count--;
    this.updateDisplay();
    this.animateCounter();
  }

  reset() {
    this.count = 0;
    this.updateDisplay();
    this.animateCounter();
  }

  updateDisplay() {
    this.counterElement.textContent = this.count;
    
    // Add color coding for different ranges
    if (this.count > 0) {
      this.counterElement.style.color = '#4CAF50';
    } else if (this.count < 0) {
      this.counterElement.style.color = '#f44336';
    } else {
      this.counterElement.style.color = '#667eea';
    }
  }

  animateCounter() {
    this.counterElement.classList.remove('counter-animate');
    // Force reflow to restart animation
    this.counterElement.offsetHeight;
    this.counterElement.classList.add('counter-animate');
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new CounterApp();
});

// Also initialize if DOMContentLoaded already fired
if (document.readyState === 'loading') {
  // Do nothing, event listener above will handle it
} else {
  // DOM is already loaded
  new CounterApp();
}