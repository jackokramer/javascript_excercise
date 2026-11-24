let num1 = 8
let num2 = 2
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2
let sumEl = document.getElementById('sum-el')

let plusBtn = document.getElementById('plus')
let subtractBtn = document.getElementById('subtract')
let divideBtn = document.getElementById('divide')
let multBtn = document.getElementById('multiply')

// Create four functions: add(), subtract(), divide(), multiply()
// Call the correct function when the user clicks on one of the buttons
// Perform the given calculation using num1 and num2
// Render the result of the calculation in the paragraph with id="sum-el"

// E.g. if the user clicks on the "Plus" button, you should render
// "Sum: 10" (since 8 + 2 = 10) inside the paragraph with id="sum-el"

plusBtn.addEventListener('click', ()=>{
     let result = num1 + num2
     sumEl.textContent = `Sum: ${result}`
})

subtractBtn.addEventListener('click', ()=>{
    let result = num1 - num2
    sumEl.textContent = `Sum: ${result}`
})

divideBtn.addEventListener('click', ()=>{
    let result = num1 / num2
    sumEl.textContent = `Sum: ${result}`
})

multBtn.addEventListener('click', ()=>{
    let result = num1 * num2
    sumEl.textContent = `Sum: ${result}`
})