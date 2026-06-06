/*program to find the sum of digits in employee code*/

employeeCode = prompt("Enter employee code in number : ");
let sum = 0;
for (let i = 0; i < employeeCode.length; i++) {
    sum += parseInt(employeeCode[i]);
}
console.log("The sum of digits in employee code is : " + sum);


