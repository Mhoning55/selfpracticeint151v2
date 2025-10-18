// ------------------- 1 --------------------------
const greet = (name, formatter) => formatter(name)
const withEmoji = text => '🌟 ' + text
console.log(greet('Alice', withEmoji))
 
// ------------------- 2 --------------------------
function a() {
  return sum
}
function b() {
  return sum(1, 5)
}
function c(x) {
  return x
}
function sum(n1, n2) {
  return n1 + n2
}

console.log(typeof a())
console.log(typeof b())
console.log(typeof c(sum))

// ------------------- 3 --------------------------

let a = 1 //global scope
function doSomething(x) {
  let a = 10 //local scope
  let greet = "Hello"
  function echo() {
    let a = 555
    let b = "Bob"
    console.log(a, b)
  }
  return `${greet}, ${x}, a=${a}`
}
console.log(doSomething("guest"))
a = 100
console.log(`a= ${a}`)
 
// ------------------- 4 --------------------------

function doSomething(x) {
  function echo() {
    return `hello,${x}`
  }
  return echo
}
doSomething("guest")

function doSomething(x) {
  function echo() {
    return `hello,${x}`
  }
  return echo
}

// ------------------- 5 --------------------------

function counter() {
  let count = 0
  function increment() {
    return ++count
  }
  function decrement() {
    return --count
  }
  function getCount() {
    return count
  }
  return {
    add: increment,
    decrese: decrement,
    getCountValue: getCount,
  }
}
const { add, getCountValue } = counter()
console.log(add())
console.log(getCountValue())
// const c = counter()
// console.log(c.increment()) //1
// console.log(c.increment()) //2
// console.log(c.decrement()) //1
// console.log(c.getCount()) //1
 let id = 0
function idGenerator(){
    let returnid = id
    id++
    return returnid
 
}
const idGen = idGenerator()
console.log(idGen())


// ------------------- practice --------------------------

// Lesson 1: Arrays, Objects, and Functions 
// 1. Create an empty array to hold the quotes
let quotes = []
 
/*
  2. Function: addQuote
  - Accepts a quote object with id, content, and author
  - Adds it to the quotes array
*/
function addQuote(quote) {
  quotes.push(quote)
  // TODO: Add the quote object to the quotes array
}
 
/*
  3. Function: deleteQuote
  - Accepts an id
  - Removes the quote with that id from the array
*/
function deleteQuote(id) {
  quotes = quotes.filter((quote) => quote.id !== id)
  // TODO: Remove the quote object from the array using the given id
}
 
/*
  4. Function: updateQuote
  - Accepts an id and an object with new content and/or author
  - Updates the quote with the given id
*/
function updateQuote(id, updatedQuote) {
  quotes = quotes.map((quote) => (quote.id === id ? updateQuote:quote));
  // TODO: Find the quote by id and update its properties
}

/*
  5. Function: getAllQuotes
  - Returns all quotes in the array
*/
function getAllQuotes() {
  return quotes;
  // TODO: Return the quotes array
} 
// 6. Test your functions below
// TODO: Add 3 quotes using addQuote()
addQuote( { id: 1, content: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { id: 2, content: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { id: 3, content: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" })
 
// TODO: Delete 1 quote using deleteQuote()
deleteQuote(2)
// TODO: Update 1 quote using updateQuote()
updateQuote(3, { content: "Believe you can and you're halfway there."})
 
// TODO: Print all quotes using getAllQuotes()
console.log(getAllQuotes());



