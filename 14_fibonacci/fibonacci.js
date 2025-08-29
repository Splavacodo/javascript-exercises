const fibonacci = function(memberNum) {
    memberNum = Number(memberNum); 

    if (memberNum < 0)
        return "OOPS";
    else if (memberNum === 0)
        return 0; 
    else if (memberNum === 1 || memberNum === 2)
        return 1;

    let first = 1; 
    let second = 1;
    let curr = 0; 

    for(let i = 3; i <= memberNum; i++) {
        curr = first + second;
        first = second; 
        second = curr;
    }

    return curr; 
};

// Do not edit below this line
module.exports = fibonacci;
