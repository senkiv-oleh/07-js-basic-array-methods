function customPush(arr, item) {
  arr[arr.length] = item;
  return arr;
}

function customPop(arr) {
  if (arr.length > 0) {
    arr.length--;
  }
  return arr;
}

function customShift(arr) {
  if (arr.length > 0) {
    for (let i = 0; i < arr.length - 1; i++) {
      arr[i] = arr[i + 1];
    }
    arr.length--;
  }
  return arr;
}

function customUnshift(arr, item) {
  for (let i = arr.length; i > 0; i--) {
    arr[i] = arr[i - 1];
  }
  arr[0] = item;
  return arr;
}

function collectPositiveNumbers(numbers) {
  const result = [];

  for (const number of numbers) {
    if (number > 0) {
      result.push(number);
    }
  }

  return result;
}

function undoLastActions(history, steps) {
  for (let i = 0; i < steps && history.length > 0; i++) {
    history.pop();
  }

  return history;
}

function processQueue(queue, count) {
  const processed = [];

  for (let i = 0; i < count && queue.length > 0; i++) {
    processed.push(queue.shift());
  }

  return processed;
}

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