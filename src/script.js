/**
 * Task 7.1: Зімітувати роботу методу `push`.
 */
function customPush(arr, item) {
  arr[arr.length] = item;
  return arr;
}

/**
 * Task 7.2: Зімітувати роботу методу `pop`.
 */
function customPop(arr) {
  if (arr.length > 0) {
    arr.length -= 1;
  }
  return arr;
}

/**
 * Task 7.3: Зімітувати роботу методу `shift`.
 */
function customShift(arr) {
  if (arr.length > 0) {
    for (let i = 0; i < arr.length - 1; i++) {
      arr[i] = arr[i + 1];
    }
    arr.length -= 1;
  }
  return arr;
}

/**
 * Task 7.4: Зімітувати роботу методу `unshift`.
 */
function customUnshift(arr, item) {
  for (let i = arr.length; i > 0; i--) {
    arr[i] = arr[i - 1];
  }
  arr[0] = item;
  return arr;
}

/**
 * Task 7.5: Застосування методу `push()`.
 */
function collectPositiveNumbers(numbers) {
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
 */
function undoLastActions(history, steps) {
  for (let i = 0; i < steps && history.length > 0; i++) {
    history.pop();
  }
  return history;
}

/**
 * Task 7.7: Застосування методу `shift()`.
 */
function processQueue(queue, count) {
  const processed = [];
  for (let i = 0; i < count && queue.length > 0; i++) {
    processed.push(queue.shift());
  }
  return processed;
}

/**
 * Task 7.8: Застосування методу `unshift()`.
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