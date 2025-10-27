class Counter {
  constructor() {
    this.count = 0;
    this.init();
  }

  init() {
    this.counterDisplay = document.getElementById('counter');
    this.increaseBtn = document.getElementById('increase');
    this.decreaseBtn = document.getElementById('decrease');
    this.resetBtn = document.getElementById('reset');

    this.bindEvents();
    this.updateDisplay();
  }

  bindEvents() {
    this.increaseBtn.addEventListener('click', () => this.increase());
    this.decreaseBtn.addEventListener('click', () => this.decrease());
    this.resetBtn.addEventListener('click', () => this.reset());

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      switch(e.key) {
        case '+':
        case '=':
          e.preventDefault();
          this.increase();
          break;
        case '-':
          e.preventDefault();
          this.decrease();
          break;
        case '0':
        case 'r':
        case 'R':
          e.preventDefault();
          this.reset();
          break;
      }
    });
  }

  increase() {
    this.count++;
    this.updateDisplay();
    this.animateButton(this.increaseBtn);
  }

  decrease() {
    this.count--;
    this.updateDisplay();
    this.animateButton(this.decreaseBtn);
  }

  reset() {
    this.count = 0;
    this.updateDisplay();
    this.animateButton(this.resetBtn);
  }

  updateDisplay() {
    this.counterDisplay.textContent = this.count;
    
    // Add color based on value
    this.counterDisplay.style.color = this.count > 0 ? '#28a745' : 
                                     this.count < 0 ? '#dc3545' : '#333';
  }

  animateButton(button) {
    button.style.transform = 'scale(0.9)';
    setTimeout(() => {
      button.style.transform = '';
    }, 100);
  }
}

// Initialize the counter when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new Counter();
});

// Show keyboard shortcuts hint
console.log('Keyboard shortcuts:');
console.log('+ or = : Increase counter');
console.log('- : Decrease counter');
console.log('0 or R : Reset counter');