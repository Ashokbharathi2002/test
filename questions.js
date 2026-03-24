const questions = [
    {
        question: "Which HTML5 element is used to specify a footer for a document or section?",
        options: ["<bottom>", "<footer>", "<section>", "<aside>"],
        answer: 1
    },
    {
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
        answer: 2
    },
    {
        question: "Which of the following represents the correct syntax to link an external JavaScript file?",
        options: ["<script href='app.js'>", "<script name='app.js'>", "<script src='app.js'>", "<link rel='script' href='app.js'>"],
        answer: 2
    },
    {
        question: "What is the purpose of the 'alt' attribute in an <img> tag?",
        options: ["Provides an alternate link if the image fails to load", "Specifies an alternate image", "Provides alternative text for screen readers and when the image cannot be displayed", "Plays an alert sound when clicked"],
        answer: 2
    },
    {
        question: "Which CSS property is used to change the background color of an element?",
        options: ["color", "bgcolor", "background-color", "bg-color"],
        answer: 2
    },
    {
        question: "In JavaScript, which keyword is used to declare a variable that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        answer: 2
    },
    {
        question: "What is the default display property of a <div> element?",
        options: ["inline", "block", "inline-block", "flex"],
        answer: 1
    },
    {
        question: "Which method is used to serialize a JavaScript object into a JSON string?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.serialize()", "Object.toJSON()"],
        answer: 1
    },
    {
        question: "Which HTML attribute specifies that an input field must be filled out before submitting the form?",
        options: ["validate", "required", "placeholder", "mandatory"],
        answer: 1
    },
    {
        question: "Which of the following is NOT a true CSS pseudo-class?",
        options: [":hover", ":focus", ":visited", ":clicked"],
        answer: 3
    },
    {
        question: "How do you select an element with the id 'container' in CSS?",
        options: [".container", "container", "#container", "*container"],
        answer: 2
    },
    {
        question: "What does the 'typeof' operator in JavaScript return for an array?",
        options: ["array", "list", "object", "undefined"],
        answer: 2
    },
    {
        question: "Which tag is used to create a drop-down list in HTML?",
        options: ["<list>", "<dropdown>", "<select>", "<input type='dropdown'>"],
        answer: 2
    },
    {
        question: "What does a CSS z-index property control?",
        options: ["The horizontal alignment", "The vertical stack order of overlapping elements", "The transparency of an element", "The magnification level"],
        answer: 1
    },
    {
        question: "Which array method adds one or more elements to the end of an array and returns the new length?",
        options: ["pop()", "push()", "shift()", "unshift()"],
        answer: 1
    },
    {
        question: "What does the 'em' unit in CSS refer to?",
        options: ["The font size of the root element", "The viewport width", "The font size of the parent element", "A physical inch"],
        answer: 2
    },
    {
        question: "Which HTML5 feature enables saving data locally within the user's browser persistently?",
        options: ["Cookies", "SessionStorage", "LocalStorage", "Web SQL"],
        answer: 2
    },
    {
        question: "In JavaScript, '===' differs from '==' because:",
        options: ["It checks both value and type", "It only checks value", "It assigns a value", "It checks for memory address equality"],
        answer: 0
    },
    {
        question: "Which CSS property is used to create space around the content, inside of an element's borders?",
        options: ["margin", "spacing", "padding", "border-spacing"],
        answer: 2
    },
    {
        question: "How can you prevent a form from submitting when a button is clicked using JavaScript?",
        options: ["event.preventDefault()", "event.stopPropagation()", "event.halt()", "return false; solely on the button"],
        answer: 0
    },
    {
        question: "What is the correct HTTP status code for 'Not Found'?",
        options: ["200", "403", "404", "500"],
        answer: 2
    },
    {
        question: "Which HTML tag is used for the largest heading?",
        options: ["<heading>", "<h6>", "<h1>", "<head>"],
        answer: 2
    },
    {
        question: "Which JavaScript paradigm involves functions being passed as arguments to other functions?",
        options: ["Object-Oriented Programming", "Functional Programming (Higher-Order Functions)", "Procedural Programming", "Event-Driven Programming"],
        answer: 1
    },
    {
        question: "In CSS Flexbox, what is the default value of flex-direction?",
        options: ["row", "column", "row-reverse", "column-reverse"],
        answer: 0
    },
    {
        question: "Which statement is used to handle exceptions in JavaScript?",
        options: ["try...catch", "catch...error", "throw...exception", "error...handle"],
        answer: 0
    },
    {
        question: "What does the 'async' attribute do when added to a <script> tag?",
        options: ["Loads the script synchronously", "Defers the execution until the HTML parser is done", "Downloads the script asynchronously while the HTML parses, then executes it immediately", "Executes the script in a web worker"],
        answer: 2
    },
    {
        question: "Which property is used in CSS to change the text color of an element?",
        options: ["font-color", "text-color", "color", "fgcolor"],
        answer: 2
    },
    {
        question: "What is a JavaScript Promise?",
        options: ["A synchronous operation", "A guarantee that an API will not fail", "An object representing the eventual completion or failure of an asynchronous operation", "A variable type"],
        answer: 2
    },
    {
        question: "Which tag is used to define an interactive field to enter data in HTML?",
        options: ["<enter>", "<input>", "<form>", "<data>"],
        answer: 1
    },
    {
        question: "What is the purpose of media queries in CSS?",
        options: ["To play media files", "To apply styles based on device characteristics like screen width", "To query an external database for styles", "To animate media elements"],
        answer: 1
    },
    {
        question: "Which JavaScript function is used to execute a function repeatedly at a specified interval?",
        options: ["setTimeout()", "setDelay()", "setInterval()", "requestAnimationFrame()"],
        answer: 2
    },
    {
        question: "In HTML, what does the <canvas> element primarily do?",
        options: ["Displays static images natively", "Embeds a video player", "Provides a container to draw graphics via scripting (usually JavaScript)", "Creates a 3D environment out of the box"],
        answer: 2
    },
    {
        question: "What does CORS stand for?",
        options: ["Cross-Origin Resource Sharing", "Cross-Origin Restricted Source", "Content-Origin Resource Sharing", "Central-Origin Routing System"],
        answer: 0
    },
    {
        question: "Which CSS property controls how text is aligned horizontally within a block-level element?",
        options: ["text-align", "vertical-align", "align-items", "justify-content"],
        answer: 0
    },
    {
        question: "How do you create an arrow function in JavaScript?",
        options: ["function => () {}", "() => {}", "=> function() {}", "arrow function() {}"],
        answer: 1
    },
    {
        question: "What is the CSS Grid Layout?",
        options: ["A 1D layout system", "A 2D layout system for rows and columns", "A styling format for tabular data", "A framework like Bootstrap"],
        answer: 1
    },
    {
        question: "Which DOM method returns the first element that matches a specified CSS selector?",
        options: ["getElementById()", "getElementsByClassName()", "querySelector()", "querySelectorAll()"],
        answer: 2
    },
    {
        question: "Which of the following is an example of a self-closing HTML tag?",
        options: ["<p>", "<div>", "<img>", "<span>"],
        answer: 2
    },
    {
        question: "What is the purpose of 'use strict' in JavaScript?",
        options: ["Enforces stricter parsing and error handling in your code", "Makes JavaScript run faster", "Allows the use of deprecated features", "Prevents the use of asynchronous code"],
        answer: 0
    },
    {
        question: "In CSS, what does the specificity '0,1,0,0' refer to?",
        options: ["An inline style", "An ID selector", "A class selector", "An element selector"],
        answer: 1
    },
    {
        question: "Which attribute is used to uniquely identify an element in an HTML document?",
        options: ["class", "name", "id", "tag"],
        answer: 2
    },
    {
        question: "What is Webpack primarily used for?",
        options: ["Writing CSS", "Bundling JavaScript files and other assets for the browser", "Hosting web applications", "Managing databases"],
        answer: 1
    },
    {
        question: "Which HTML attribute makes a link open in a new tab?",
        options: ["target='_new'", "rel='new-tab'", "target='_blank'", "open='new'"],
        answer: 2
    },
    {
        question: "What is the Document Object Model (DOM)?",
        options: ["A styling language", "A programming interface for HTML and XML documents", "A database system in the browser", "A framework for server-side rendering"],
        answer: 1
    },
    {
        question: "Which CSS property allows an element to be sticky to a specific position while scrolling?",
        options: ["position: absolute;", "position: fixed;", "position: sticky;", "position: relative;"],
        answer: 2
    },
    {
        question: "In modern JavaScript, what is module system commonly based on?",
        options: ["CommonJS (require/module.exports)", "ES Modules (import/export)", "AMD", "UMD"],
        answer: 1
    },
    {
        question: "What does the CSS 'box-sizing: border-box' do?",
        options: ["Includes padding and border in the element's total width and height", "Adds a border around the box", "Forces the box to be square", "Excludes padding from the element's width"],
        answer: 0
    },
    {
        question: "Which accessibility attribute is used to define a string that labels an interactive element?",
        options: ["aria-label", "alt", "title", "role-label"],
        answer: 0
    },
    {
        question: "How do you check if a variable 'x' is Not-a-Number in JavaScript?",
        options: ["x == NaN", "isNaN(x)", "x.isNaN()", "typeof x === 'NaN'"],
        answer: 1
    },
    {
        question: "Which of these is a valid way to structure an HTML document?",
        options: ["<header></header> <body></body>", "<head></head> <body></body>", "<html><head></head><body></body></html>", "All of the above"],
        answer: 2
    }
];
