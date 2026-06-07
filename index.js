// === State ===

const bank = [];
const odds = [];
const evens = [];

//push number onto bank
function addToBank(number) {
  bank.push(number);
  render();
}

//number = remove and return first
//element of bank
//if the number is even push number onto even
//else push number to odds
function sort() {
  const number = bank.shift();
  if (number % 2 === 0) {
    evens.push(number);
  } else {
    odds.push(number);
  }
}

//sorts 1 and renders
function sortOne() {
  sort();
  render();
}

//sorts all in bank while its not empty
function sortAll() {
  while (bank.length) {
    sort();
  }
  render();
}

// === Components ===

//create a form element with:
//-a number input labeled "Add a number to the bank"
//-an "Add number" submit button (action= "add")
//-a "Sort 1" submit button (action = "sortOne")
//-a "Sort All" submit button (action = "sortAll")
function NumberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
        Add a number to the bank
        <input name="number" type="number" />
    </label>
    <button type="submit" data-action="add"> Add number</button>
    <button type="submit" data-action="sortOne"> Sort 1</button>
    <button type="submit" data-action="sortAll"> Sort All</button>
    `;

  //On form submit prevent default behavior read which
  //action button was clicked
  //If action is "add": get number value from form input
  //If number is empty do nothing and return addToBank(number)
  //Else If action is "sortOne"
  //Else If action is "sortAll"
  //return element
  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const action = event.submitter.dataset.action;
    if (action === "add") {
      const data = new FormData($form);
      const number = data.get("number");
      if (number === null || number === "") return;
      addToBank(+number);
    } else if (action === "sortOne") {
      sortOne();
    } else if (action === "sortAll") {
      sortAll();
    }
  });
  return $form;
}

//create a span element with text content = n
//return span
function NumberInBank(n) {
  const $span = document.createElement("span");
  $span.textContent = n;
  return $span;
}

//create a section element with
//-a heading showing label
//-an output area
//For each number in numbers:
//create a NumberInBank span
//place all spans into the output area
//return section
function NumberBank(label, numbers) {
  const $bank = document.createElement("section");
  $bank.classList.add("bank");
  $bank.innerHTML = `
        <h2>${label}</h2>
        <output></output>
        `;

  const $numbers = numbers.map(NumberInBank);
  $bank.querySelector("output").replaceChildren(...$numbers);
  return $bank;
}

// === Render ===

//ge#=t the #app element
//set its content to:
// an <h1> heading
//placeholder for NumberForm
//placeholder for bank
//Number bank -placeholder for odds
//-placeholder for evens
//repllace each placeholder with its component:
//NumberForm() , NumberBank("Bank", bank)
//NumberBank("Odds", odds), NumberBank("Evens", evens)
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
        <h1>Odds and Events</h1>
        <NumberForm></NumberForm>
        <NumberBank id="bank"></NumberBank>
        <NumberBank id="odds"></NumberBank>
        <NumberBank id="evens"></NumberBank>
    `;
  $app.querySelector("NumberForm").replaceWith(NumberForm());
  $app.querySelector("NumberBank#bank").replaceWith(NumberBank("Bank", bank));
  $app.querySelector("NumberBank#odds").replaceWith(NumberBank("Odds", odds));
  $app
    .querySelector("NumberBank#evens")
    .replaceWith(NumberBank("Evens", evens));
}
render();
