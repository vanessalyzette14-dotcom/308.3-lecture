
console.log('🏁Program Starts🏁')

// try {

// // Basic For Loop
// for(let i = 0; i <= 10; i++){
//     console.log(i)
// }

// } catch (err) {
//     console.error(err);
// }

// // Parenthesis on loops indicate how the loop is to be executed


// #1
// for (let i = 10; i >=1; i--){
//     console.log(i)
// }


//   // Basic For Loops
//   for (let i = 0; i <= 10; i++) {
//     console.log(i);
//   }

//   // Count down from 10
//   for (let i = 10; i > 0; i--) {
//     console.log(i);
//   }

//   // Count all odds 1- 10
//   for (let i = 1; i < 10; i += 2) {
//     console.log(i);
//   }

//   // Count all evens 1- 10
//   for (let i = 0; i <= 10; i += 2) {
//     console.log(i);
//   }

//   // 6 - 60 multiples of 3
//   for (let i = 6; i <= 60; i = i + 3) {
//     console.log(i);
//   }

//  Print “prime” for all prime numbers. num % 2 != 0 && num % 3 != 0
// Print “even” for all even numbers.
// Print “odd” for all odd numbers.
// Treat 2 as an even number and 1 & 3 as odd, rather than prime.

//  for (let i = 1; i < 20; i++) {
//     if (i % 2 != 0 && i % 3 != 0 && i > 3) {
//       console.log(`${i} is Prime`);
//     } else if (i % 2 == 1) {
//       console.log(`${i} is Odd`);
//     } else {
//       console.log(`${i} is even`);
//     }
//   }

//  //   Looping over strings
//   let str = "Hello, World!!! and I like to eat lunch";
//   //    all strings have access to the .length property
//   console.log(str.length);
//   for (let i = 0; i < str.length; i++) {
//     // using square bracket notaion to extract values from string
//     console.log(str[i]);
//   }

//   // For in Loop - the declared variable represents the index of object
//     for (let i in str) {
//       console.log(str[i]);
//     }

//   // For of loop - the declared variable represent the value at that index
//   // DO NOT USE IF YOU NEED TO ACCESS THE INDEX
//   for (let char of str) {
//     console.log(char);
//   }





  // Count down to 0 from a given number.
  let anyNum = 27;

  // Log integers in multiples of 3 as long as they are less than 35.
  let start = 3;
  // while(start < 35){
  //     console.log(start);

  //     start += 3;
  // }

  // Print integers in multiples of 5 as long as they are less than 100.
  let newStart = 0;
  // while (newStart < 100){
  //     console.log(newStart);

  //     newStart += 5;
  // }

  // Print integers between 0 and 20 with the following conditions:
  // All numbers divisible by 2 should be multiplied by 3 before they are output.
  // All other integers should not be output.

  // while(newStart <= 20){
  //     if(newStart % 2 == 0){
  //         console.log(newStart * 3)
  //     }

  //     newStart++
  // }

  // Print all prime numbers between 0 and 20.
  while (newStart <= 20) {
    if (newStart % 2 !== 0 && newStart % 3 !== 0) {
      console.log(`${newStart} is a Prime Number`);
    }

    newStart++;
  }


console.log('🏁Program Ends🏁')