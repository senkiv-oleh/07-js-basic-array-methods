/**
 * Task 7.1: Імітація push — додати item у кінець масиву
 */
function customPush(arr, item) {
  arr[arr.length] = item;
  return arr;
}

/**
 * Task 7.2: Імітація pop — видалити останній елемент
 */
function customPop(arr) {
  if (arr.length > 0) {
    arr.length = arr.length - 1;
  }
  return arr;
}

/**
 * Task 7.3: Імітація shift — видалити перший елемент
 */
function customShift(arr) {
  if (arr.length > 0) {
    for (let i = 0; i < arr.length - 1; i++) {
      arr[i] = arr[i + 1];
    }
    arr.length = arr.length - 1;
  }
  return arr;
}

/**
 * Task 7.4: Імітація unshift — додати item на початок масиву
 */
function customUnshift(arr, item) {
  for (let i = arr.length; i > 0; i--) {
    arr[i] = arr[i - 1];
  }
  arr[0] = item;
  return arr;
}

/**
 * Task 7.5: Зібрати лише строго додатні числа через push()
 */
function collectPositiveNumbers(numbers) {
  const result = [];
  for (const num of numbers) {
    if (num > 0) {
      result.push(num);
    }
  }
  return result;
}

/**
 * Task 7.6: Видалити останні steps елементів через pop()
 */
function undoLastActions(history, steps) {
  for (let i = 0; i < steps && history.length > 0; i++) {
    history.pop();
  }
  return history;
}

/**
 * Task 7.7: Забрати перші count елементів через shift()
 */
function processQueue(queue, count) {
  const processed = [];
  for (let i = 0; i < count && queue.length > 0; i++) {
    processed.push(queue.shift());
  }
  return processed;
}

/**
 * Task 7.8: Додати всі priorityItems на початок items через unshift()
 */
function prependPriorityItems(items, priorityItems) {
  items.unshift(...priorityItems);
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
