const removeFromArray = function(someArr, ...elementsToRemove) {
    return someArr.filter(element => !elementsToRemove.includes(element)); 
};

// Do not edit below this line
module.exports = removeFromArray;
