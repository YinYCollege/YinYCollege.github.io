Just a Github repository using pages to develop my foundations of HTML, CSS, JavaScript, and just some back-end server details.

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

2. Node and npm what are they?
{
    First node, I guess it's just something you can do in the CML and run javascript files without using a browser

    npm (node package manager) is a tool that is used to install and manage libraries for js

    Starting with npm init, this sets up a package.json file
    or alternatively, you can use npm init -y, which will create a package.json with default values
    Realistically, you only need your name and the version; however, I think that everything else is good practice (?)

    If a project, like this one, has a package.json file, when runnig npm install for the first time, it will download all the dependencies or the libraries used in the project onto the local machine and will check what was downloaded with package-lock.json to see if the same versions of each were downloaded, and to make sure it is the same version

    It can be updated with npm update and installs

    package.json just ensures that everyone who works on a project will have all the dependencies required to work on the project, and the right versions at that

    when importing libraries, dotenv in my case, you can only import it in a file not being used on the front end (html), and the server is run with node

    So, with node I can run a .js file, but what can I do with it?
}

3. Other libraries
{
    express {
        First, the documentation: https://expressjs.com/en/5x/starter/installing/

        What is express? => I guess like a back end library that helps with http requests and responses

        I can use it to make different "routes" which are just the path the url takes like xyz.com/a or xyz.com/b
    }
}