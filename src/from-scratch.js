const measureRain = (inches) => {
  let msg; //define msg first

  if (inches === 0) {
    msg = 'drought'
  } else if (inches < 2) {
    msg = 'dry'
  } else if (inches < 4) {
    msg = 'average'
  } else if (inches < 6) {
    msg = 'rainy'
  } else if (inches >= 6) {
    msg = 'flood'
  }
  return msg; //return once at the end 
};
console.log(measureRain(0));

const happyBirthdayPet = (breed, age) => {
  let msg;
  if (breed === 'snake') {
    msg = 'Hiss hiss!'
  } else if (breed === 'cat' && age < 5) {
    msg = 'Mew mew!'
  } else if (breed === 'cat' && age >= 5) {
    msg = 'Meow meow!'
  } else if (breed === 'dog' && age < 5) {
    msg = 'Arf arf!'
  } else if (breed === 'dog' && age >= 10) {
    msg = 'Boof!'
  } else if (breed === 'dog' && age >= 5) {
    msg = 'Woof woof!'
  } else {
    return 'Happy birthday!'
  }
  return msg;
};

const funTypes = (jsType) => {
  if (typeof jsType === "string") { // if the input is a string, it runs and returns a message.
    return "That's just some text.";
  } else if (typeof jsType === "number" && !Number.isNaN(jsType)) {
    return "That's a good number.";
  } else if (typeof jsType === "boolean") {
    return "To bool, or not to bool?";
  } else if (typeof jsType === "undefined") {
    return "Nothing, but I didn't set that.";
  } else if (jsType === null) {
    return "Nothing, and I did set that.";
  } else if (Array.isArray(jsType)) { //this line checks if it's an array. 
    return "I order you to be indexed.";
  } else if (typeof jsType === "object") {
    return "Anybody got the key?";
  } else if (Number.isNaN(jsType)) { // to make sure it's a real number.
    return "Well, now you're just showing off.";
  }
};


const rounder = (float, roundingSetting) => {
  if (roundingSetting === "up") {
    return Math.ceil(float); //rounded up
  } if (roundingSetting === "down") {
    return Math.floor(float); //rounded down
  } if (roundingSetting === "honest") {
    return Math.round(float); //rounded to the nearest integer
  }
};

const formatName = (first, last) => {
  const firstName = first[0].toUpperCase() + first.slice(1).toLowerCase(); // grabs the 1st letter and makes sure it's uppercase. Also makes the rest lowercase.
  const lastName = last[0].toUpperCase() + last.slice(1).toLowerCase(); // same idea with last
  return `${firstName} ${lastName}`; //returns the new updated string
};


const extractDomain = (email) => {
  return email.split('@')[1]; //.split splits the email into 2 parts.The @ sperates it. 
};                            // the [1] is important as it grabs the 2nd part tht we split


const startsWithVowel = (str) => {
  // Get the first letter and make it lowercase
  const firstLetter = str[0].toLowerCase();
  // Check if it's one of the vowels
  return ['a', 'e', 'i', 'o', 'u'].includes(firstLetter);
};

const rotate = (str, num) => {
  for (let i = 0; i < num; i++) {
    // take the last character
    const lastChar = str[str.length - 1];
    // remove it from the end and add it to the front
    str = lastChar + str.slice(0, str.length - 1); //grabs the last character, cuts it off from end, adds it to the front
  }
  return str;
};


module.exports = {
  measureRain,
  happyBirthdayPet,
  funTypes,
  rounder,
  formatName,
  extractDomain,
  startsWithVowel,
  rotate,
};
