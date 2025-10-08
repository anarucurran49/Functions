function shouldBringSnacks(isLongTrip, childIsHungry, justAteLunch) { //This is my specific 3 boolean parameters
  if ((isLongTrip || childIsHungry) && !justAteLunch) { //this is my conditional that checks if its a long trip or the child is hungry and that the child did not just eat lunch and should return true if so
    return true; // return true if the condition is met
  } else { //else statement for any other condition
    return false; //otherwise any other condition should return false
  } //end of else statement
} //end of function



console.log(shouldBringSnacks(true, false, false)); // this should give true  as its a long trip and child didnt just eat lunch
console.log(shouldBringSnacks(false, true, false)); //this should give true as the child is hungry and did not just eat
console.log(shouldBringSnacks(true, true, true)); // this should give false as the child just ate lunch
console.log(shouldBringSnacks(false, false, false)); // this should give false as its not a long trip and the child is not hungry

// in this function i tried my best to make a simple, short function that checks all the conditions in one if statement.
// i did this with the use of  OR  and AND operators, mixed with a NOT operator to check if the child just ate lunch.
// i believe this is a good solution as it checks all the conditions in one if statement and returns true or false based on the conditions given.



function needsExtraBlanket(childFeelsCold, busHasAC) { //This is my specific 2 boolean parameters
    if ((childFeelsCold || busHasAC) || (childFeelsCold && busHasAC) ) { //this is my conditional that checks if the child feels cold or the bus has AC or both and should return true if so.
        return true; // return true if the condition is met
    } else { //else statement for any other condition
        return false; //otherwise any other condition should return false
    } //end of else statement
}
console.log(needsExtraBlanket(true, true)); // this should give true as the child feels cold
console.log(needsExtraBlanket(true, false)); // this should give true as the bus has AC
console.log(needsExtraBlanket(false, true)); // this should give true as the child feels cold and the bus has AC
console.log(needsExtraBlanket(false, false)); // this should give false as the child does not feel cold and the bus does not have AC

// again this was a simple function that checks all the conditions in one if statement.
// i used OR and AND operators to check if the child feels cold or the bus has AC or both and returns true if any of those conditions are met.
//this includes if the child feels cold, if the bus has AC, or if both are true
// otherwise it returns false.



function canBringToy(toyType, busRoute) { //This is my specific 2 string parameters
    const bannedToyTypes = ['noisey', 'messy', 'sharp']; //array of banned toy types
    const bannedBusRoutes = ['express', 'shuttle']; //array of banned bus routes
    const allowedToyTypes = ['teddy', 'book', 'doll', 'pokemon', 'car']; //array of allowed toy types
    const allowedBusRoutes = ['Auckland Transport', 'scenic', 'tour']; //array of allowed bus routes

    if (bannedToyTypes.includes(toyType) || bannedBusRoutes.includes(busRoute)) { //this is my conditional that checks if the toy type is in the banned toy types array or if the bus route is in the banned bus routes array and should return false if so.
        return false; // return false if the condition is met
    } else if (allowedToyTypes.includes(toyType) && allowedBusRoutes.includes(busRoute)) { //this is my conditional that checks if the toy type is in the allowed toy types array and if the bus route is in the allowed bus routes array and should return true if so.
        return true; // return true if the condition is met
    } else { //else statement for any other condition
        return false; //otherwise any other condition should return false
    } //end of else statement
} //end of function

console.log(canBringToy('sharp', 'Auckland Transport')); // this should give true as the toy type is allowed and the bus route allows toys
console.log(canBringToy('car', 'Auckland Transport')); // this should give false as the toy type is banned
console.log(canBringToy('teddy', 'express')); // this should give false as the bus route does not allow toys
console.log(canBringToy('noisey', 'express')); // this should give false as the toy type is banned and the bus route does not allow toys

// this function is a bit more harder and longer as it checks for specific string values in arrays.
// i created 2 arrays for banned toy types and bus routes, and 2 arrays for allowed toy types and bus routes.
// i then used the includes() method to check if the toy type or bus route is in the banned arrays and returns false if so.
// i then used another if statement to check if the toy type and bus route are in the allowed arrays and returns true if so.
// otherwise it returns false.
// i believe this is a good solution as it checks all the conditions in one if statement and returns true or false based on the conditions given.

