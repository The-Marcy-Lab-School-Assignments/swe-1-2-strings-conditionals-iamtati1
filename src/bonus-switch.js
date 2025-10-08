const measureRainSwitch = (inches) => {
  let msg; //define msg first

  switch (true) {
    case inches === 0:
      msg = 'drought'
      break;
    case inches < 2:
      msg = 'dry'
      break;
    case inches < 4:
      msg = 'average'
      break;
    case inches < 6:
      msg = 'rainy'
      break;
    case inches >= 6:
      msg = 'flood'
      break;
    default:
      msg = 'unknown';
  }
  return msg; //return once at the end 
};

console.log(measureRainSwitch(0));  // drought
console.log(measureRainSwitch(1));  // dry
console.log(measureRainSwitch(3));  // average
console.log(measureRainSwitch(5));  // rainy
console.log(measureRainSwitch(8));  // flood

const rounderSwitch = () => {
};

module.exports = {
  measureRainSwitch,
  rounderSwitch,
};
