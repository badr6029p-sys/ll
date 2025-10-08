// q1
/*var number=prompt('enter number');
console.log(number)
document.getElementById('vip').innerHTML=+number*/
//q2
/*var number=prompt('enter number');
if(number%4==0 && number%3==0){
    console.log('yes')
    document.getElementById('vip').innerHTML='yes';

}
else{
    console.log('no')
    document.getElementById('vip').innerHTML='no';

}*/
// q3
/*var number1=prompt('enter number 1');
var number2=prompt('enter number2');
if(number1>number2){
    console.log(number1)
    document.getElementById('vip').innerHTML=+number1;
}
else if(number1=number2){
    console.log('equil')
    document.getElementById('vip').innerHTML='equil';
}
else{
     console.log(number2)
    document.getElementById('vip').innerHTML=+number2;
}*/
//q4
/*var number1=prompt('enter number 1');
if( number1>0){
    console.log('postive')
    document.getElementById('vip').innerHTML='postive';

}
else{
    console.log('negtive')
    document.getElementById('vip').innerHTML='negtive';

}*/
// q5
/*let n1 = parseInt(prompt("Enter first number:"));
let n2 = parseInt(prompt("Enter second number:"));
let n3 = parseInt(prompt("Enter third number:"));
let max = n1;
let min = n1;
if (n2 > max){
    max = n2;
}
    
if (n3 > max){
    max = n3;
}
if (n2 < min){
     min = n2;
}
if (n3 < min){
     min = n3;
}
console.log("Max element =", max);
document.getElementById('vip').innerHTML="Max element ="+max;
console.log("Min element =", min);
document.getElementById('vip').innerHTML="Min element ="+min;*/
//q6
/*var number=prompt('enter number');
if(number%2==0){
    console.log('even');
    document.getElementById('vip').innerHTML='even';

}
else{
     console.log('odd');
    document.getElementById('vip').innerHTML='odd';

}*/
//q7
/*var char = prompt("Enter a character lower case:");
if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
console.log("Vowel");
document.getElementById('vip').innerHTML='vowel';
} else {
console.log("Consonant");
document.getElementById('vip').innerHTML='Consonant';
}*/
//q8
/*var num8 = prompt("Enter a number:");
for (var i = 1; i <= num8; i++) {
console.log(i);
document.getElementById('vip').innerHTML+=+i;
}*/
//q9
/*var num = prompt("Enter a number:");
for (var i = 1; i <= 12; i++) {
console.log(num * i);
document.getElementById('vip').innerHTML+=+(num * i)    ;
}*/
//q10
/*var num = prompt("Enter a number:");
for (var i = 1; i <= num; i++) {
if(i%2==0){
    console.log(i);
    document.getElementById('vip').innerHTML+=+i;

}
}*/
//q11
/*var base = prompt("Enter a number base:" );
var exp = prompt("Enter a number exp:");
var result =1 ;
for(var i=1 ; i <=exp ; i++){
    result*=base ;
    console.log(result);
    document.getElementById('vip').innerHTML=result;


}*/
//q12
/*var n1 = Number(prompt("Enter first Number:"));
var n2 = Number(prompt("Enter second Number:"));
var n3 = Number(prompt("Enter third Number:"));
var n4 = Number(prompt("Enter four Number:"));
var n5 = Number(prompt("Enter five number:"));
var totel=0;
var average=0;
var prec=0;
totel=n1+n2+n3+n4+n5;
console.log(totel);
document.getElementById('vip').innerHTML=+totel;
average=totel/5;
console.log(average);
document.getElementById('vip').innerHTML=+average;
prec=(totel/500)*100;
console.log(prec);
document.getElementById('vip').innerHTML=+prec;*/
//q13
/*var month = Number(prompt("Enter month number (1-12):"));
if (month === 1 || month === 3 || month === 5 || month === 7 || month === 8 || month === 10 || month === 12) {
console.log("31 days");
} else if (month === 4 || month === 6 || month === 9 || month === 11) {
console.log("30 days");
} else if (month === 2) {
console.log("28 or 29 days");
} else {
console.log("Invalid month");
}*/
//q14
/*var phy = Number(prompt("Physics:"));
var chem = Number(prompt("Chemistry:"));
var bio = Number(prompt("Biology:"));
var math = Number(prompt("Math:"));
var comp = Number(prompt("Computer:"));
var totalMarks = phy + chem + bio + math + comp;
var percentage = (totalMarks / 500) * 100;
console.log("Percentage =", percentage);
if (percentage >= 90) console.log("Grade A");
else if (percentage >= 80) console.log("Grade B");
else if (percentage >= 70) console.log("Grade C");
else if (percentage >= 60) console.log("Grade D");
else if (percentage >= 40) console.log("Grade E");
else console.log("Grade F");*/
//q15
/*var m = Number(prompt("Enter month number:"));
switch (m) {
case 1: case 3: case 5: case 7: case 8: case 10: case 12:
console.log("31 days");
break;
case 4: case 6: case 9: case 11:
console.log("30 days");
break;
case 2:
console.log("28 or 29 days");
break;
default:
console.log("Invalid month");
}*/
//q16
/*var ch = prompt("Enter a character lower cse:").toLowerCase() /*ده علشان يكون كل الي داخل حروف سمول ماشي معلومه جديده*//*;
switch (ch) {
case "a":
case "e":
case "i":
case "o":
case "u":
console.log("Vowel");
break;
default:
console.log("Consonant");
}*/
//q17
/*var x = Number(prompt("Enter first number:"));
var y = Number(prompt("Enter second number:"));
switch (true) {
case x > y:
console.log("Max =", x);
break;
default:
console.log("Max =", y);
}*/
//q18
/*var num = Number(prompt("Enter a number:"));
switch (num % 2) {
case 0:
console.log("Even");
break;
default:
console.log("Odd");
}*/
//q19
/*let num =Number(prompt("Enter a number:"));
switch (true) {
case num > 0:
console.log("Positive");
break;
case num < 0:
console.log("Negative");
break;
default:
console.log("Zero");
}*/
//q20
/*var n1= Number(prompt("Enter first number:"));
var op = prompt("Enter operator (+, -, *, /):");
var n2 =Number(prompt("Enter second number:"));
switch (op) {
case "+":
console.log(n1 + n2);
break;
case "-":
console.log(n1 - n2);
break;
case "*":
console.log(n1 * n2);
break;
case "/":
console.log(n1 / n2);
break;
default:
console.log("Invalid operator");
}*/






// function mysum(x,g){
//     var sum =x+g
//     console.log(sum)
// }
// mysum(1,2)

// var x =function(name){
//     console.log('hello',name)
// }
// x('badr')


// (function( ){
   
//     console.log('wellcome');
// })( )













var username=document.getElementById('userName')
var userage=document.getElementById('userAge')
function getUserData(){
    console.log(userage.value)
    console.log(username.value)
    document.getElementById('demo').innerHTML='wellcome  '+ username.value + "age"+ userage.value

}
function clearData(){
    userage.value=null
    username.value=null
}