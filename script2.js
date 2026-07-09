import dotenv from "dotenv";
dotenv.config();
console.log(process.env.tapi);
const x = 1;
export const y = 0;

export default function defaultFunc() {
    console.log("This is a default function being exported")
}

function efunc1() {
    console.log("Hello world from efunc1");
}

function efunc2() {
    console.log(`2 from efunc2, in script2.js, and here is x: ${x}`);
}

function efunc3() {
    console.log(`test`);
}

export {efunc1, efunc2};
