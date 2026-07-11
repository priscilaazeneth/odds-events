// === State ===
let numberBank = [];
let oddNumbers = [];
let evenNumbers = [];

// === State-changing functions ===

/** Adds a number to the number bank */
function addNumber(num) {
  numberBank.push(num);
  render();
}

/** Removes the first number from the bank and sorts it into odd/even */
function sortOne() {
  if (numberBank.length === 0) return;
  const [first, ...rest] = numberBank;
  numberBank = rest;
  sortIntoCategory(first);
  render();
}

/** Removes all numbers from the bank and sorts each into odd/even */
function sortAll() {
  const toSort = [...numberBank];
  numberBank = [];
  toSort.forEach(sortIntoCategory);
  render();
}

/** Places a single number into the odd or even array based on its value */
function sortIntoCategory(num) {
  if (num % 2 === 0) {
    evenNumbers.push(num);
  } else {
    oddNumbers.push(num);
  }
}

// === Components ===

/** Form for entering a new number and adding it to the bank */
function NumberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Enter a number
      <input type="number" name="number" required />
    </label>
    <button type="submit">Add number</button>
  `;

  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData($form);
    const value = Number(formData.get("number"));
    addNumber(value);
    $form.reset();
  });

  return $form;
}

/** Buttons for sorting numbers out of the bank */
function SortControls() {
  const $div = document.createElement("div");
  $div.classList.add("sort-controls");

  const $sortOne = document.createElement("button");
  $sortOne.textContent = "Sort 1";
  $sortOne.addEventListener("click", sortOne);

  const $sortAll = document.createElement("button");
  $sortAll.textContent = "Sort All";
  $sortAll.addEventListener("click", sortAll);

  $div.append($sortOne, $sortAll);
  return $div;
}

/** Displays all numbers currently in the number bank */
function NumberBank() {
  const $section = document.createElement("section");
  $section.innerHTML = `<h2>Number Bank</h2>`;

  const $ul = document.createElement("ul");
  const $items = numberBank.map((num) => {
    const $li = document.createElement("li");
    $li.textContent = num;
    return $li;
  });
  $ul.replaceChildren(...$items);

  $section.append($ul);
  return $section;
}

/** Displays all numbers sorted into the odd category */
function OddList() {
  const $section = document.createElement("section");
  $section.innerHTML = `<h2>Odd</h2>`;

  const $ul = document.createElement("ul");
  const $items = oddNumbers.map((num) => {
    const $li = document.createElement("li");
    $li.textContent = num;
    return $li;
  });
  $ul.replaceChildren(...$items);

  $section.append($ul);
  return $section;
}

/** Displays all numbers sorted into the even category */
function EvenList() {
  const $section = document.createElement("section");
  $section.innerHTML = `<h2>Even</h2>`;

  const $ul = document.createElement("ul");
  const $items = evenNumbers.map((num) => {
    const $li = document.createElement("li");
    $li.textContent = num;
    return $li;
  });
  $ul.replaceChildren(...$items);

  $section.append($ul);
  return $section;
}

// === Render ===
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Odds and Evens</h1>
    <main>
      <section id="form-section"></section>
      <section id="sort-controls"></section>
      <section id="number-bank"></section>
      <section id="odd-list"></section>
      <section id="even-list"></section>
    </main>
  `;

  $app.querySelector("#form-section").replaceWith(NumberForm());
  $app.querySelector("#sort-controls").replaceWith(SortControls());
  $app.querySelector("#number-bank").replaceWith(NumberBank());
  $app.querySelector("#odd-list").replaceWith(OddList());
  $app.querySelector("#even-list").replaceWith(EvenList());
}

function init() {
  render();
}
init();