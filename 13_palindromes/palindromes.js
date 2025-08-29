const palindromes = function (someStr) {
    let alphaNumericChars = Array.from(someStr).filter((char) => /^[a-zA-Z0-9]$/.test(char));
    alphaNumericChars = alphaNumericChars.map((char) => char.toLowerCase()); 

    let left = 0;
    let right = alphaNumericChars.length - 1;

    while (left < right) {
        if (alphaNumericChars[left] !== alphaNumericChars[right])
            return false;

        left++;
        right--;
    }

    return true; 
};

// Do not edit below this line
module.exports = palindromes;
