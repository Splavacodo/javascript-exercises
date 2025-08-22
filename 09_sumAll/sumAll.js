const sumAll = function(firstNum, secondNum) {
    if (firstNum < 0 || secondNum < 0 || !Number.isInteger(firstNum) || !Number.isInteger(secondNum))
        return "ERROR"; 

    if (firstNum > secondNum) {
        [firstNum, secondNum] = [secondNum, firstNum]; 
    }

    let range = [];

    for(let i = firstNum; i <= secondNum; i++)
        range.push(i); 

    return range.reduce((sum, num) => sum + num); 
};

// Do not edit below this line
module.exports = sumAll;
