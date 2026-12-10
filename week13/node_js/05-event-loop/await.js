console.log('1');
async function f() { console.log('2'); await null; console.log('3'); }
f();
console.log('4');
// 1 2 4 3
