
function customPush(arr, item) {
  arr[arr.length] = item;
  return arr;
}

function customPop(arr) {
  if (arr.length > 0) {
    arr.length = arr.length - 1;
  }
  return arr;
}

function customShift(arr) {
  if (arr.length > 0) {
    for (let i = 0; i < arr.length - 1; i++) {
      arr[i] = arr[i + 1];
    }
    arr.length = arr.length - 1;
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

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 0) {
      result.push(numbers[i]);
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
  const result = [];

  for (let i = 0; i < count && queue.length > 0; i++) {
    result.push(queue.shift());
  }

  return result;
}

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
