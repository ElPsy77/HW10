// 1. Напишите функцию **`calculateAveragePages`**,
// которая принимает массив `books` из прошлой задачи и возвращает среднее количество страниц.
//                                                   **[20 баллов]**

const books = [
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    numberOfPages: 281,
    genre: "Fiction",
    awards: ["Pulitzer Prize", "Brotherhood Award", "Paperback of the Year"],
  },
  {
    title: "1984",
    author: "George Orwell",
    numberOfPages: 328,
    genre: "Dystopian",
    awards: ["Prometheus Hall of Fame Award", "Time's Top 100 Novels"],
  },
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    numberOfPages: 180,
    genre: "Classic",
    awards: ["Modern Library's Top 100", "National Book Award Nominee"],
  },
  {
    title: "Moby Dick",
    author: "Herman Melville",
    numberOfPages: 635,
    genre: "Adventure",
    awards: ["Regarded as a Great American Novel", "Part of the Western Canon"],
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    numberOfPages: 432,
    genre: "Romance",
    awards: ["BBC's Big Read", "Guardian's 100 Best Novels"],
  },
];

function calculateAveragePages(books) {
  let totalPages = 0;
  for (let book of books) {
    totalPages += book.numberOfPages;
  }
  return (totalPages / books.length).toFixed(1);
}

console.log("Среднее количество страниц: ", calculateAveragePages(books));
// 2. Напишите функцию **`repeatString`**,
// которая принимает строку `str` и число **`n`** и возвращает строку `str`,
// повторённую **`n`** раз
//     - Input: “hello”, 3
//     - Output: *"hellohellohello"*
//                                                                                                  **[25 баллов]**

const str = prompt("Введите строку");
const n = +prompt("Введите число раз");

function repeatString(str, n) {
  let result = "";
  for (let i = 0; i < n; i++) {
    result += str;
  }
  return result;
}

console.log(repeatString(str, n));

// 3. Напишите функцию **`calculateAverage`**,
// которая принимает массив чисел и возвращает их среднее значение.
//     - Input: [10, 20, 30, 40, 50, 60]
//     - Output: 35                                                                                                                                  **[25 баллов]**
const arr3 = function inpurArray() {
  let array = [];
  let length = +prompt("Введите длину массива");
  for (let i = 0; i < length; i++) {
    array.push(+prompt("Введите элемент массива"));
  }
  return array;
};

function calculateAverage(array) {
  let sum = 0;
  for (elem of array) {
    sum += elem;
  }
  return (sum / array.length).toFixed(1);
}

console.log(calculateAverage(arr3()));
// 4. Напишите функцию **`countEvenNumbers`**,
// которая принимает массив чисел и возвращает массив чётных чисел.
//     - Input: [1, 2, 3, 4, 5, 6]
//     - Output: [2, 4, 6]
//                                                                                                                  **[30 баллов]**
const arr4 = function inpurArray() {
  let array = [];
  let length = +prompt("Введите длину массива");
  for (let i = 0; i < length; i++) {
    array.push(+prompt("Введите элемент массива"));
  }
  return array;
};

function countEvenNumbers(array) {
  let evenNumbers = [];
  for (elem of array) {
    if (elem % 2 === 0) {
      evenNumbers.push(elem);
    }
  }
  return evenNumbers;
}
console.log(countEvenNumbers(arr4()));
