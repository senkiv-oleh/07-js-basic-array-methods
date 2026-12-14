
/**
 * Task 7.1: Зімітувати роботу методу `push`.
 * Додати елемент `item` у кінець масиву `arr`
 * та повернути модифікований масив `arr`.
 * @param {Array} arr
 * @param {*} item
 * @returns {Array} Example: const a = ["x", "y"]; customPush(a, "z") -> ["x", "y", "z"]
 */
function customPush(arr, item) {
  // TODO: Implement function without using .push()
  arr[arr.length] = item;
  return arr;
}

/**
 * Task 7.2: Зімітувати роботу методу `pop`.
 * Якщо масив `arr` не порожній, видалити його останній елемент
 * та повернути модифікований масив `arr`.
 * Якщо масив порожній — повернути його без змін (`[]`).
 * @param {Array} arr
 * @returns {Array} Example: const a = [10, 20, 30]; customPop(a) -> [10, 20]
 */
function customPop(arr) {
  // TODO: Implement function without using .pop()
  if (arr.length > 0) {
    arr.length--;
  }
  return arr;
}

/**
 * Task 7.3: Зімітувати роботу методу `shift`.
 * Якщо масив `arr` не порожній зменшити довжину масиву на 1 та повернути модифікований масив `arr`.
 * Якщо масив порожній — повернути його без змін (`[]`).
 * @param {Array} arr
 * @returns {Array} Example: const a = ["A", "B", "C"]; customShift(a) -> ["B", "C"]
 */
function customShift(arr) {
  // TODO: Implement function without using .shift()
  if (arr.length > 0) {
    for (let i = 0; i < arr.length - 1; i++) {
      arr[i] = arr[i + 1];
    }
    arr.length--;
  }
  return arr;
}

/**
 * Task 7.4: Зімітувати роботу методу `unshift`.
 * Повернути модифікований масив `arr`.
 * @param {Array} arr
 * @param {*} item
 * @returns {Array} Example: const a = ["B", "C"]; customUnshift(a, "A") -> ["A", "B", "C"]
 */
function customUnshift(arr, item) {
  // TODO: Implement function without using .unshift()
  for (let i = arr.length; i > 0; i--) {
    arr[i] = arr[i - 1];
  }
  arr[0] = item;
  return arr;
}

/**
 * Task 7.5: Застосування методу `push()`.
 * Створити новий порожній масив, перебрати масив чисел `numbers` і за допомогою `.push()`
 * додати до нового масиву лише строго додатні числа. Повернути новий масив.
 * @param {number[]} numbers
 * @returns {number[]} Example: ([-3, 0, 5, -1, 12, 8]) -> [5, 12, 8]
 */
function collectPositiveNumbers(numbers) {
  // TODO: Implement function using .push()
  const result = [];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 0) {
      result.push(numbers[i]);
    }
  }

  return result;
}

/**
 * Task 7.6: Застосування методу `pop()`.
 * Видалити з кінця масиву історії дій `history`
 * останні `steps` елементів і повернути оновлений масив `history`.
 * Якщо `steps` більший за кількість елементів у `history`, масив має просто стати порожнім `[]`.
 * @param {Array} history
 * @param {number} steps
 * @returns {Array} Example: (["open", "edit", "save", "close"], 2) -> ["open", "edit"]
 */
function undoLastActions(history, steps) {
  // TODO: Implement function using .pop()
  for (let i = 0; i < steps && history.length > 0; i++) {
    history.pop();
  }

  return history;
}

/**
 * Task 7.7: Застосування методу `shift()`.
 * Забрати з початку масиву `queue` перші `count` елементів
 * і повернути масив вилучених (оброблених) елементів у тому порядку, в якому вони виходили.
 * Якщо `count` більший за довжину `queue`, обробити всі наявні елементи (не додаючи `undefined`).
 * @param {Array} queue
 * @param {number} count
 * @returns {Array} Example: const q = ["Task1", "Task2", "Task3"]; processQueue(q, 2) -> ["Task1", "Task2"] (q стає ["Task3"])
 */
function processQueue(queue, count) {
  // TODO: Implement function using .shift()
  const processed = [];

  for (let i = 0; i < count && queue.length > 0; i++) {
    processed.push(queue.shift());
  }

  return processed;
}

/**
 * Task 7.8: Застосування методу `unshift()`.
 * Додати всі елементи з масиву `priorityItems` на початок масиву `items` і повернути оновлений масив `items`.
 * @param {Array} items
 * @param {Array} priorityItems
 * @returns {Array} Example: (["C", "D"], ["A", "B"]) -> ["A", "B", "C", "D"]
 */
function prependPriorityItems(items, priorityItems) {
  // TODO: Implement function here
  for (let i = priorityItems.length - 1; i >= 0; i--) {
    items.unshift(priorityItems[i]);
  }

  return items;
}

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
