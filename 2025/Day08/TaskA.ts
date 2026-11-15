export {}
import { readInput } from '../lib/aoclib'
let input = readInput('input.txt')
// let input = readInput('exampleInput.txt')
let circuits: any[] = [];

const dist = (x1: number, y1: number, z1: number, x2: number, y2: number, z2: number) => {
    return Math.sqrt( (Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2) + Math.pow(z2 - z1, 2)) );
}

for (let row of input.split("\n")) {
    if (row.trim() === '') {
        continue;
    }
    const sp = row.split(',');
    circuits.push([[parseInt(sp[0]), parseInt(sp[1]), parseInt(sp[2])] ]);
}

const findBinding = () => {
    let bind1 = -1;
    let bind2 = -1;
    let bindEnd = -1;
    let min = 999999999999;
    for (let a = 0; a < circuits.length; ++a) {
        for (let b = 0; b < circuits.length; ++b) {
            if (a === b) {
                continue;
            }
            if (circuits[a].length > 1 && circuits[b].length > 1) {
                continue;
            }

            if (circuits[a].length > 1) {
                let x1 = circuits[a][0][0];
                let y1 = circuits[a][0][1];
                let z1 = circuits[a][0][2];
                let x2 = circuits[a][circuits[a].length - 1][0];
                let y2 = circuits[a][circuits[a].length - 1][1];
                let z2 = circuits[a][circuits[a].length - 1][2];
                let x3 = circuits[b][0][0];
                let y3 = circuits[b][0][1];
                let z3 = circuits[b][0][2];
                let d1 = dist(x1,y1,z1, x3,y3,z3);
                let d2 = dist(x2,y2,z2, x3,y3,z3);

                if (d1 < min) {
                    bind1 = a;
                    bind2 = b;
                    bindEnd = 0;
                    min = d1;
                }
                if (d2 < min) {
                    bind1 = a;
                    bind2 = b;
                    bindEnd = circuits[a].length - 1;
                    min = d2;
                }
            } else if (circuits[b].length > 1) {
                let x1 = circuits[b][0][0];
                let y1 = circuits[b][0][1];
                let z1 = circuits[b][0][2];
                let x2 = circuits[b][circuits[b].length - 1][0];
                let y2 = circuits[b][circuits[b].length - 1][1];
                let z2 = circuits[b][circuits[b].length - 1][2];
                let x3 = circuits[a][0][0];
                let y3 = circuits[a][0][1];
                let z3 = circuits[a][0][2];
                let d1 = dist(x1,y1,z1, x3,y3,z3);
                let d2 = dist(x2,y2,z2, x3,y3,z3);

                if (d1 < min) {
                    bind1 = b
                    bind2 = a
                    bindEnd = 0;
                    min = d1;
                }
                if (d2 < min) {
                    bind1 = b
                    bind2 = a
                    bindEnd = circuits[b].length - 1;
                    min = d2;
                }
            } else {
                let x1 = circuits[a][0][0];
                let y1 = circuits[a][0][1];
                let z1 = circuits[a][0][2];
                let x3 = circuits[b][0][0];
                let y3 = circuits[b][0][1];
                let z3 = circuits[b][0][2];
                let d1 = dist(x1,y1,z1, x3,y3,z3);
                if (d1 < min) {
                    bind1 = a;
                    bind2 = b;
                    bindEnd = 0;
                    min = d1;
                }
            }
        }
    }
    return [bind1, bind2, bindEnd];
}

const bindOperation = (binding: number[]) => {
    let a = binding[0];
    let b = binding[1];
    let end = binding[2];
    if (end == 0) {
        circuits[a].unshift(circuits[b][0]);
    } else {
        circuits[a].push(circuits[b][0]);
    }
    // & remove the 2nd
    circuits.splice(b, 1);
}


// bindOperation(binding);
// binding = findBinding();
// console.log(binding);

let process = 0;
while (true) {
    let binding = findBinding();
    if (binding[0] === -1) {
        break;
    }
    bindOperation(binding);
    ++ process;
    // if (process === 3) {
    //     break;
    // }
}

let stats: any[] = [];
for (let x of circuits) {
    if (stats.filter((q) => q === x.length).length == 0) {
        stats.push(x.length);
    }
}
console.log(stats);
// console.log(JSON.stringify(circuits, null, 2));
