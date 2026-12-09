// 7.1 - Додавання елемента в кінець без push()
function customPush(arr, item) {
  arr[arr.length] = item;
  return arr;
}

// 7.2 - Видалення останнього елемента без pop()
function customPop(arr) {
  if (arr.length > 0) {
    arr.length--;
  }
  return arr;
}

// 7.3 - Видалення першого елемента без shift()
function customShift(arr) {
  if (arr.length > 0) {
    // Зсуваємо всі елементи вліво
    for (let i = 0; i < arr.length - 1; i++) {
      arr[i] = arr[i + 1];
    }
    arr.length--;
  }
  return arr;
}

// 7.4 - Додавання елемента на початок без unshift()
function customUnshift(arr, item) {
  // Зсуваємо всі елементи вправо
  for (let i = arr.length; i > 0; i--) {
    arr[i] = arr[i - 1];
  }
  arr[0] = item;
  return arr;
}

// 7.5 - Збирання додатних чисел
function collectPositiveNumbers(numbers) {
  const result = [];

  for (const num of numbers) {
    if (num > 0) {
      result.push(num);
    }
  }

  return result;
}

// 7.6 - Видалення останніх дій
function undoLastActions(history, steps) {
  for (let i = 0; i < steps && history.length > 0; i++) {
    history.pop();
  }

  return history;
}

// 7.7 - Обробка черги
function processQueue(queue, count) {
  const result = [];

  for (let i = 0; i < count && queue.length > 0; i++) {
    result.push(queue.shift());
  }

  return result;
}

// 7.8 - Додавання пріоритетних елементів
function prependPriorityItems(items, priorityItems) {
  // Spread передає всі елементи масиву окремо
  items.unshift(...priorityItems);
  return items;
}

// Експорт функцій для автоматичних тестів
module.exports = {
  customPush,
  customPop,
  customShift,
  customUnshift,
  collectPositiveNumbers,
  undoLastActions,
  processQueue,
  prependPriorityItems
};
