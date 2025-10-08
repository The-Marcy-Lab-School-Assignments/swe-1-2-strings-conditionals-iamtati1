const {
  measureRain,
  happyBirthdayPet,
  funTypes,
  rounder,
  formatName,
  extractDomain,
  startsWithVowel,
  rotate,
} = require('./from-scratch');

// Test your functions here!
console.log(measureRain(0));
console.log(measureRain(3));
console.log(measureRain(7));
//
console.log(happyBirthdayPet());
//
console.log(funTypes(true));
//
console.log(rounder(8.2, "up"));
console.log(rounder(9.9, "down"));
console.log(rounder(3.5, "honest"));
//
console.log(formatName("tati", "barmer"));
console.log(formatName("TATI", "barmer"));
console.log(formatName("TatI", "BArmer"));
//
console.log(extractDomain("user@example.com"));
console.log(extractDomain("test@google.com"));
console.log(extractDomain("student@marcylab.org"));
//
startsWithVowel("apple");
startsWithVowel("banana");
startsWithVowel("Elephant");
startsWithVowel("zebra");
//
console.log(rotate("hello", 1)); // "ohell"
console.log(rotate("hello", 3)); // "llohe"
console.log(rotate("world", 2)); // "ldwor"
console.log(rotate("abc", 1));   // "cab"