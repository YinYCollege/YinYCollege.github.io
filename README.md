Just a Github repository using pages to develop my foundations of HTML, CSS, JavaScript, and
just some back-end server details.

1. What are imports/exports and how do they work, tldr stuff otherwise known as notes
{
    First problem, it just didn't work before adding type="module" in the <script> tag

    When you import code from another file, it runs everything. It acts like an extension and will run the code from the imported file.

    The imports from one file must be exported from the other file or error will be thrown

    export default functions must not be imported inside {} (curly braces)
    example: 
    import func1 from "./script.js" 
    or
    import func1, {func2, func3 as e3} from "./script.js"

    You can't have duplicate exports
    export function blahblah() {}
    and
    export {blahblah}, will return an error

    One file can only have one default export

    import * as name from "./script.js" will import everything being exported, this includes export const let y = 0;, export default..;, and export {};

    script.js is connected to index.html, but it can access scripts from script2.js from imports and exports
}

