const add = function(num, otherNum) {
  return num + otherNum;
};

const subtract = function(num, otherNum) {
	return num - otherNum; 
};

const sum = function(nums) {
	return nums.reduce((num, total) => total += num, 0); 
};

const multiply = function(nums) {
  return nums.reduce((num, product) => product *= num, 1); 
};

const power = function(base, exponent) {
  return base ** exponent; 
};

const factorial = function(startNum) {
	let total = 1; 

  while (startNum) {
    total *= startNum; 
    startNum -= 1; 
  }

  return total; 
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
