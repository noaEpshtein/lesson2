// חלק ב

// ב1
const book = { title: "מבוך הבדולח", author: "מיה קינן", pages: 320, price: 50 };
console.log(`${book.title} - ${book.pages} עמודים`);
book.inStock = true;
book.price = 55;

// ב2
function bookCard(b) {
  return `<div style="border: 2px solid #2a5d9f; border-radius: 8px; padding: 10px 16px; margin: 10px; width: 200px;">
    <h3>📘 ${b.title}</h3>
    <p>${b.author}</p>
    <p>${b.pages} עמודים</p>
    <p>💰 ${b.price} ש"ח</p>
  </div>`;
}

// ב3
function createBook(title, author, pages, price = 50) {
  return { title: title, author: author, pages: pages, price: price };
}
const book2 = createBook("הגן הסודי", "פרנסס הודג'סון ברנט", 280);

function showBooks() {
  document.body.innerHTML = `
    <div style="display: flex;">
      ${bookCard(book)}
      ${bookCard(book2)}
    </div>
    <button onclick="giveDiscount()">הנחה של 10% על הספר הראשון</button>`;
}
showBooks();

// ב4
function discount(b, percent) {
  b.price = b.price - b.price * percent / 100;
}

function giveDiscount() {
  discount(book, 10);
  showBooks();
}

function addOne(n) {
  n = n + 1;
  return n;
}
let x = 5;
addOne(x);
console.log(x); // 5

// x נשאר 5, כי מספר עובר לפונקציה כהעתק: הפונקציה משנה את ההעתק שלה, והמשתנה x המקורי לא משתנה.
// המחיר של הספר כן יורד, כי אובייקט עובר להפניה: הפונקציה מקבלת את אותו אובייקט עצמו, ולא העתק שלו,
// ולכן שינוי של b.price בתוך הפונקציה משנה את book.
