/**
 * Task 7.1: Simulate the `push` method.
 * Appends `item` to the end of `arr` and returns the modified `arr`.
 * @param {Array} arr
 * @param {*} item
 * @returns {Array}
 */
function customPush(arr, item) {
  if (!Array.isArray(arr)) {
    return arr;
  }

  arr[arr.length] = item;
  return arr;
}

/**
 * Task 7.2: Simulate the `pop` method.
 * Removes the last element from `arr` if non-empty and returns the modified `arr`.
 * @param {Array} arr
 * @returns {Array}
 */
function customPop(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return arr;
  }

  arr.length -= 1;
  return arr;
}

/**
 * Task 7.3: Simulate the `shift` method.
 * Removes the first element from `arr` if non-empty, shifts remaining elements left,
 * and returns the modified `arr`.
 * @param {Array} arr
 * @returns {Array}
 */
function customShift(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return arr;
  }

  for (let i = 0; i < arr.length - 1; i += 1) {
    arr[i] = arr[i + 1];
  }

  arr.length -= 1;
  return arr;
}

/**
 * Task 7.4: Simulate the `unshift` method.
 * Inserts `item` at the beginning of `arr`, shifts existing elements right,
 * and returns the modified `arr`.
 * @param {Array} arr
 * @param {*} item
 * @returns {Array}
 */
function customUnshift(arr, item) {
  if (!Array.isArray(arr)) {
    return arr;
  }

  for (let i = arr.length; i > 0; i -= 1) {
    arr[i] = arr[i - 1];
  }

  arr[0] = item;
  return arr;
}

/**
 * Task 7.5: Apply the `push()` method.
 * Collects strictly positive numbers from `numbers` into a new array.
 * @param {number[]} numbers
 * @returns {number[]}
 */
function collectPositiveNumbers(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    return [];
  }

  const positiveNumbers = [];
  for (const number of numbers) {
    if (number > 0) {
      positiveNumbers.push(number);
    }
  }

  return positiveNumbers;
}

/**
 * Task 7.6: Apply the `pop()` method.
 * Removes the last `steps` elements from `history` and returns the updated `history`.
 * @param {Array} history
 * @param {number} steps
 * @returns {Array}
 */
function undoLastActions(history, steps) {
  if (!Array.isArray(history) || history.length === 0 || steps <= 0) {
    return history;
  }

  const removalCount = Math.min(steps, history.length);
  for (let i = 0; i < removalCount; i += 1) {
    history.pop();
  }

  return history;
}

/**
 * Task 7.7: Apply the `shift()` method.
 * Removes up to `count` elements from the front of `queue` and returns them in order.
 * @param {Array} queue
 * @param {number} count
 * @returns {Array}
 */
function processQueue(queue, count) {
  if (!Array.isArray(queue) || queue.length === 0 || count <= 0) {
    return [];
  }

  const processedItems = [];
  const itemsToProcess = Math.min(count, queue.length);
  for (let i = 0; i < itemsToProcess; i += 1) {
    processedItems.push(queue.shift());
  }

  return processedItems;
}

/**
 * Task 7.8: Apply the `unshift()` method.
 * Prepends all elements from `priorityItems` to the start of `items` and returns `items`.
 * @param {Array} items
 * @param {Array} priorityItems
 * @returns {Array}
 */
function prependPriorityItems(items, priorityItems) {
  if (!Array.isArray(items) || !Array.isArray(priorityItems) || priorityItems.length === 0) {
    return items;
  }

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


