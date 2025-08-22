const repeatString = function(word, timesToRepeat) {
    if (timesToRepeat < 0)
        return "ERROR"; 
    
    let repeatedStr = "";

    for(let i = 0; i < timesToRepeat; i++)
        repeatedStr += word; 

    return repeatedStr; 
};

// Do not edit below this line
module.exports = repeatString;
