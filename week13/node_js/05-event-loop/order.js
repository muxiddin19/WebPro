console.log('A');
setTimeout(() => console.log('B: setTimeout'), 0);
Promise.resolve().then(() => console.log('C: promise'));
process.nextTick(() => console.log('D: nextTick'));
console.log('E');
// Predict the order, then run it. (A E D C B)
