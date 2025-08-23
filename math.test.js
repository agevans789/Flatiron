const addNumbers = require("./flatiron")

test ('adds 3 + 2 to equal 5', () => {
  expect(addNumbers(3, 2)).toBe(5);
});

const subtractNumbers = require("./flatiron")

test ('subtracts 6 - 4 to equal 2', () => {
  expect(subtractNumbers(6, 4)).toBe(2);
});

const multiplyNumbers = require("./flatiron")

test ('multiplies 4 * 5 to equal 20', () => {
  expect(multiplyNumbers(4, 5)).toBe(20);
});

const divideNumbers = require("./flatiron")

test ('divides 9 / 3 to equal 3', () => {
  expect(divideNumbers(9, 3)).toBe(3);
});
