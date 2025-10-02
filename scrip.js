/**
 * ===========================================
 * Part 1: Variable Declarations and Conditionals
 * ===========================================
 */

// 1. Variable Declarations
const MAX_SCORE = 100; // Constant declaration
let userScore = 75;    // Block-scoped variable, its value can change
var userName = "Alice"; // Function-scoped variable (avoid var in modern JS)
let isStudent = true;   // Boolean variable

// Output initial values to the console
console.log("--- Part 1: Variables and Conditionals ---");
console.log(`Max Score: ${MAX_SCORE}`);
console.log(`User Score: ${userScore}`);
console.log(`User Name: ${userName}`);
console.log(`Is Student: ${isStudent}`);

// 2. Conditional (if/else if/else)
let grade;
if (userScore >= 90) {
    grade = "A";
} else if (userScore >= 80) {
    grade = "B";
} else if (userScore >= 70) {
    grade = "C"; // This path is taken: 75 >= 70
} else {
    grade = "D";
}

console.log(`${userName}'s score is ${userScore}, which is a grade of: ${grade}`);


// 3. Conditional (Ternary Operator)
let message = (userScore > 50) ? "Passed the threshold." : "Needs more practice.";
console.log(`Result message: ${message}`);

// 4. Conditional (Switch statement)
let dayOfWeek = 3;
let dayName;

switch (dayOfWeek) {
    case 1:
        dayName = "Monday";
        break;
    case 5:
        dayName = "Friday";
        break;
    default:
        dayName = "Another day (not Monday or Friday)"; // This path is taken
        break;
}
console.log(`Day ${dayOfWeek} is: ${dayName}`);


/**
 * ===========================================
 * Part 2: Custom Functions
 * ===========================================
 */

// Custom function 1: Calculates the percentage and returns a string
function calculatePercentage(current, max) {
    const percent = (current / max) * 100;
    return `${current} out of ${max} is ${percent.toFixed(2)}%.`;
}

// Custom function 2: Accepts two numbers, sums them, and performs a DOM update
function sumAndDisplay(num1, num2) {
    const sum = num1 + num2;
    console.log(`Function 2 executed. Sum: ${sum}`);
    
    // DOM Interaction for Part 2 output
    const outputElement = document.getElementById('function-output-2');
    outputElement.textContent = `Function 2 Output: The sum of ${num1} and ${num2} is ${sum}.`;
    
    return sum;
}

// Event listener to run the functions (DOM Interaction for Part 2)
document.getElementById('function-button').addEventListener('click', () => {
    // 1. Call Function 1 and update DOM
    const result1 = calculatePercentage(userScore, MAX_SCORE);
    document.getElementById('function-output-1').textContent = `Function 1 Output: ${result1}`;
    console.log(`Function 1 result: ${result1}`);

    // 2. Call Function 2
    sumAndDisplay(120, 45);
});


/**
 * ===========================================
 * Part 3: Loop Examples
 * ===========================================
 */

// 1. For Loop: Iterates a specific number of times (e.g., counting)
function runForLoop() {
    const container = document.getElementById('loop-output-for');
    container.innerHTML = "<h3>For Loop (Counting)</h3>"; // Clear previous content

    for (let i = 1; i <= 5; i++) {
        // DOM Interaction: Creating and appending elements in a loop
        const paragraph = document.createElement('p');
        paragraph.textContent = `For Loop Iteration: ${i}`;
        container.appendChild(paragraph);
        console.log(`For Loop count: ${i}`);
    }
}

// 2. While Loop: Continues as long as a specified condition is true
function runWhileLoop() {
    const list = document.getElementById('while-list');
    list.innerHTML = ""; // Clear previous content
    let counter = 0;
    const limit = 3;

    while (counter < limit) {
        // DOM Interaction: Creating list items in a loop
        const listItem = document.createElement('li');
        listItem.textContent = `While Loop item ${counter + 1} of ${limit}`;
        list.appendChild(listItem);
        console.log(`While Loop counter: ${counter}`);
        counter++; // Important: increment to avoid infinite loop
    }
}

// Run loops on script load
runForLoop();
runWhileLoop();


/**
 * ===========================================
 * Part 4: DOM Interactions
 * (Three required interactions are spread across the file)
 * ===========================================
 */

// DOM Interaction 1: Event Listener to change element style
const colorChangeElement = document.getElementById('dom-interaction-1');
colorChangeElement.addEventListener('click', function() {
    // Generate a random color for demonstration
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    this.style.backgroundColor = randomColor;
    console.log(`DOM Interaction 1: Background color changed to ${randomColor}`);
});


// DOM Interaction 2: Toggling element visibility (Hide/Show)
const toggleButton = document.getElementById('dom-interaction-2');
const textToToggle = document.getElementById('dom-interaction-3'); // Re-using this element for demonstration

toggleButton.addEventListener('click', function() {
    if (textToToggle.style.display === 'none') {
        textToToggle.style.display = 'block'; // Show it
        this.textContent = "2. Click to Hide This Text";
        console.log("DOM Interaction 2: Text shown.");
    } else {
        textToToggle.style.display = 'none'; // Hide it
        this.textContent = "2. Click to Show This Text";
        console.log("DOM Interaction 2: Text hidden.");
    }
});


// DOM Interaction 3: Modifying element content (on page load)
// This happens immediately when the script runs
const updateTextElement = document.getElementById('dom-interaction-3');
updateTextElement.textContent = "3. DOM Interaction 3: This text has been completely replaced by JavaScript on page load!";
console.log("DOM Interaction 3: Element content updated.");

/* * Other DOM Interactions included for completeness:
 * - Updating 'function-output-1' and 'function-output-2' in Part 2.
 * - Dynamically creating and appending elements in the loops of Part 3.
 */