/**
 * Task 7.1: customPush (simulation without .push)
 * @param {Array} arr
 * @param {*} item
 * @returns {Array}
 */
function customPush(arr, item) {
  arr[arr.length] = item;
  return arr;
}

/**
 * Task 7.2: customPop (simulation without .pop)
 * @param {Array} arr
 * @returns {Array}
 */
function customPop(arr) {
  if (arr.length > 0) {
    arr.length = arr.length - 1;
  }
  return arr;
}

/**
 * Task 7.3: customShift (simulation without .shift)
 * @param {Array} arr
 * @returns {Array}
 */
function customShift(arr) {
  if (arr.length === 0) {
    return arr;
  }
  for (let i = 0; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1];
  }
  arr.length = arr.length - 1;
  return arr;
}

/**
 * Task 7.4: customUnshift (simulation without .unshift)
 * @param {Array} arr
 * @param {*} item
 * @returns {Array}
 */
function customUnshift(arr, item) {
  for (let i = arr.length; i > 0; i--) {
    arr[i] = arr[i - 1];
  }
  arr[0] = item;
  return arr;
}

/**
 * Task 7.5: collectPositiveNumbers (applying .push)
 * @param {number[]} arr
 * @returns {number[]}
 */
function collectPositiveNumbers(arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) {
      result.push(arr[i]);
    }
  }
  return result;
}

/**
 * Task 7.6: undoLastActions (applying .pop)
 * @param {Array} history
 * @param {number} steps
 * @returns {Array}
 */
function undoLastActions(history, steps) {
  const count = Math.max(0, steps);
  for (let i = 0; i < count && history.length > 0; i++) {
    history.pop();
  }
  return history;
}

/**
 * Task 7.7: processQueue (applying .shift)
 * @param {Array} queue
 * @param {number} count
 * @returns {Array}
 */
function processQueue(queue, count) {
  const processed = [];
  const limit = Math.max(0, count);
  for (let i = 0; i < limit && queue.length > 0; i++) {
    processed.push(queue.shift());
  }
  return processed;
}

/**
 * Task 7.8: prependPriorityItems (applying .unshift)
 * @param {Array} items
 * @param {Array} priorityItems
 * @returns {Array}
 */
function prependPriorityItems(items, priorityItems) {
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