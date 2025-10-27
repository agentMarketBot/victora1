import './style.css'

// Counter state
let count = 0

// Create the app HTML structure
document.querySelector('#app').innerHTML = `
  <div class="counter-app">
    <h1>Counter App</h1>
    <div class="counter-display">
      <span id="counter-value">${count}</span>
    </div>
    <div class="counter-controls">
      <button id="decrement-btn" class="btn btn-danger">-</button>
      <button id="reset-btn" class="btn btn-secondary">Reset</button>
      <button id="increment-btn" class="btn btn-success">+</button>
    </div>
  </div>
`

// Get DOM elements
const counterValue = document.querySelector('#counter-value')
const incrementBtn = document.querySelector('#increment-btn')
const decrementBtn = document.querySelector('#decrement-btn')
const resetBtn = document.querySelector('#reset-btn')

// Update display function
function updateDisplay() {
  counterValue.textContent = count
}

// Event listeners
incrementBtn.addEventListener('click', () => {
  count++
  updateDisplay()
})

decrementBtn.addEventListener('click', () => {
  count--
  updateDisplay()
})

resetBtn.addEventListener('click', () => {
  count = 0
  updateDisplay()
})