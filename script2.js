
const x = 1;
export const y = 0;

for (let i = 0; i < 10; i++) {
    console.log(i);
}

export default function defaultFunc() {
    console.log("This is a default function being exported")
}

function efunc1() {
    console.log("Hello world from efunc1");
}

function efunc2() {
    console.log(`2 from efunc2, in script2.js, and here is x: ${x}`);
}

efunc2();

function efunc3() {
    console.log(`test`);
}

export {efunc1, efunc2};
