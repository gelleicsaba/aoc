
// this is the row, we process
let row = "(3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}";
let params = row.replaceAll('(','').replaceAll(')','').split('{');

// this is buttons array
const btns = [];
for (let x of params[0].trim().split(' ')) {
    let btn = x.split(',').map(q => parseInt(q));
    btns.push(btn);
}
console.log('Buttons array: ', btns);

// this is nums array
const nums = params[1].replaceAll('}','').trim().split(',').map(q => parseInt(q));
console.log('Numbers array: ', nums);
