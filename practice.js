/*The function should:
○ Return the string itself if it contains only one character (base case).
○ Use recursion to reverse the string by concatenating the last character
of the string with the result of the recursive call on the remaining part
of the string (recursive case). */

function reverseString(str) {
    if (str.length === 1) {
        return str;
    }
    return str[str.length - 1] + reverseString(str.substring(0, str.length - 1));
};
console.log(reverseString("reverse"));
console.log(reverseString("reverse a string"));

function reverseString2(str) {
    return str.split("").reverse().join("");
}
console.log(reverseString2("reverse"));
function reverse3(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str.charAt(i);
    }
    return reversed;
};
console.log(reverse3("reverse"));