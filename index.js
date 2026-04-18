// String Manipulation Functions:

// Reverse a String: Write a function that reverses a given string.
/* PSEUDOCODE
1.write and empty string
2.through the array
3.push From the last element into the empty string
4. return string*/
// function reverseString(str) {
//     let result = "";
//     for (let i = str.length - 1 ; i >= 0; i--) {
//         result += str[i];
//     }
//     return result;
// } 
// console.log(reverseString('javascript'));

// Count Characters: Create a function that counts the number of characters in a string.
/* PSEUDOCODE 
1. let count = 0;
2. loop through the string
3. increase count after each loop
4. return count*/
// function countChar(str) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         count++
//     }
//     return count;
// }
// console.log(countChar('Banana is healthy'));

// Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.
// let str = "i love javascript"
// let result = str.split(" ").map(w => w[0].toUpperCase ()+w.slice(1)).join(" ");
// console.log(result);


// Array Functions:
// Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.
/* PSEUDOCODE 
1. CREATE AN EMPTY VALUE FOR MIN and max;
2. loop through the array
3. compare values with each other to find min and max
4. store them
4. return min and max*/

// function findMinMax(arr) {
//     let max = 0;
//     let min = arr[0];
//     for (let i = 0; i < arr.length; i++) {
//         if(arr[i] > max ){
//             max = arr[i];}
//         // }console.log(`Maximum is ${max}!`);
//         if (arr[i] < min) {
//             min = arr[i]}
//         // } console.log(`Minimum is ${min}!`);
//     }   return [min, max]
// }
// console.log(findMinMax([1,2,3,4,5]));

// Sum of Array: Create a function that calculates the sum of all elements in an array.
// Filter Array: Implement a function that filters out elements from an array based on a given condition.
// Mathematical Functions:
/*PSEUDOCODE
1. DECLARE EMPTY SUM
2. LOOP THROUGH ARRAY
3. ADD EACH ELEMENT TO SUM.
4. RETURN SUM.*/

// function sumArray(arr) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++){
//         sum += arr[i];
//     }
//     return sum;
// }
// console.log(sumArray([1,2,3,4,5]));

// Factorial: Write a function to calculate the factorial of a given number.
/*PSEUDOCODE
1. DECLARE VAR AS 1;
2. LOOP THROUGH THE DESCENDANTS OF THE NUM
3. MULTIPLY VAR WITH THE NUM.
4. REPEAT UNTIL DONE.
5. RETURN VAR*/

// function findFactorial(num) {
//     let fact = 1;
//     for (let i = 1; i <= num; i++) {
//         fact *= i;
//     }
//     return fact
// }
// console.log(findFactorial(6));
// Prime Number Check: Create a function to check if a number is prime or not.
/* PSEUDOCODE
1. WRITE IF LOOP TO RETURN FALSE IF NUMBER IS LESSER THAN 1.
2. FOR LOOP WITH CONDITION IF NUMBER IS DIVISIBLE BY ANY NUMBER BUT 1.
3. RETURN TRUE IF NOT. */

// function findPrime(num) {
//     if (num <= 1){
//         return false;
//     }
//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             return false;
//         }
//     }
//     return true;
// }
// console.log(findPrime(61));
// console.log(findPrime(60));

// Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms. (search on the net )

function fibonacci(n) {
    let sequence = [0, 1];

    for (let i = 2; i < n; i++) {
        sequence[i] = sequence[i - 1] + sequence[i - 2];
    }

    return sequence;
}

console.log(fibonacci(10));