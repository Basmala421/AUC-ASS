// let num = parseInt(prompt("Enter a number:"));

//   if (num % 3 === 0 && num % 5 === 0) {
//     document.write("Yes");
//   } else {
//     document.write("No");
//   }


// let num1 = parseInt(prompt("Enter first number:"));
//   let num2 = parseInt(prompt("Enter second number:"));

//   if (num1 > num2) {
//     document.write("Max = " + num1);
//   } else {
//     document.write("Max = " + num2);
//   }

// let n1 = parseInt(prompt("Enter first number:"));
//   let n2 = parseInt(prompt("Enter second number:"));
//   let n3 = parseInt(prompt("Enter third number:"));

//   let max = Math.max(n1, n2, n3);
//   let min = Math.min(n1, n2, n3);

//   document.write("Max element = " + max + "<br>");
//   document.write("Min element = " + min);


// let num = parseInt(prompt("Enter a number:"));

//   if (num % 2 === 0) {
//     document.write("Even");
//   } else {
//     document.write("Odd");
//   }


// let ch = prompt("Enter a character:");

//   ch = ch.toLowerCase(); // to handle capital letters

//   if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
//     document.write("Vowel");
//   } else {
//     document.write("Consonant");
//   }


// let n = parseInt(prompt("Enter a number:"));

//   for (let i = 1; i <= n; i++) {
//     document.write(i);

//     if (i < n) {
//       document.write(", ");
//     }
//   }


//  let m1 = parseInt(prompt("Enter mark of subject 1:"));
//   let m2 = parseInt(prompt("Enter mark of subject 2:"));
//   let m3 = parseInt(prompt("Enter mark of subject 3:"));
//   let m4 = parseInt(prompt("Enter mark of subject 4:"));
//   let m5 = parseInt(prompt("Enter mark of subject 5:"));

//   let total = m1 + m2 + m3 + m4 + m5;
//   let average = total / 5;
//   let percentage = (total / 500) * 100;

//   document.write("Total marks = " + total + "<br>");
//   document.write("Average Marks = " + Math.round(average) + "<br>");
//   document.write("Percentage = " + Math.round(percentage));


// let month = parseInt(prompt("Enter Month Number (1-12):"));
//   let days;

//   switch (month) {
//     case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//       days = 31;
//       break;

//     case 4: case 6: case 9: case 11:
//       days = 30;
//       break;

//     case 2:
//       days = 28; 
//       break;

//     default:
//       days = "Invalid month number";
//   }

//   document.write("Days in Month: " + days);


let num = parseInt(prompt("Enter a number:"));

  for (let i = 1; i <= 12; i++) {
    document.write((num * i));

    if (i < 12) {
      document.write(" ");
    }
  }