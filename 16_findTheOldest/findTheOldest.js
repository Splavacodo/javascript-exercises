const findTheOldest = function(peopleInfo) {
    return peopleInfo.toSorted((firstPerson, secondPerson) => getAge(secondPerson) - getAge(firstPerson))[0]; 
};

function getAge(person) {
    if (person.yearOfDeath)
        return person.yearOfDeath - person.yearOfBirth;
    else
        return new Date().getFullYear() - person.yearOfBirth;
}

// Do not edit below this line
module.exports = findTheOldest;
