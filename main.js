import './style.css'

class CounterApp {
  constructor() {
    this.counter = 0;
    this.counterDisplay = document.getElementById('counter-value');
    this.incrementBtn = document.getElementById('increment-btn');
    this.decrementBtn = document.getElementById('decrement-btn');
    this.resetBtn = document.getElementById('reset-btn');
    
    this.init();
  }
  
  init() {
    this.updateDisplay();
    this.bindEvents();
  }
  
  bindEvents() {
    this.incrementBtn.addEventListener('click', () => this.increment());
    this.decrementBtn.addEventListener('click', () => this.decrement());
    this.resetBtn.addEventListener('click', () => this.reset());
    
    // Add keyboard support
    document.addEventListener('keydown', (e) => {
      switch(e.key) {
        case 'ArrowUp':
        case '+':
          this.increment();
          break;
        case 'ArrowDown':
        case '-':
          this.decrement();
          break;
        case 'r':
        case 'R':
          this.reset();
          break;
      }
    });
  }
  
  increment() {
    this.counter++;
    this.updateDisplay();
    this.animateButton(this.incrementBtn);
  }
  
  decrement() {
    this.counter--;
    this.updateDisplay();
    this.animateButton(this.decrementBtn);
  }
  
  reset() {
    this.counter = 0;
    this.updateDisplay();
    this.animateButton(this.resetBtn);
  }
  
  updateDisplay() {
    this.counterDisplay.textContent = this.counter;
    
    // Add visual feedback for positive/negative numbers
    this.counterDisplay.style.color = this.counter > 0 ? '#4ade80' : 
                                     this.counter < 0 ? '#f87171' : '#fff';
  }
  
  animateButton(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
      button.style.transform = '';
    }, 100);
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new CounterApp();
});

// Add some fun features
console.log('🎉 Counter App loaded! Use arrow keys or +/- to control, "r" to reset');