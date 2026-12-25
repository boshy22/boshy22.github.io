(()=>{
const M=[
['What is the status code that indicates url permanently moved to the new location?','200|500|404|305/301 (not sure)',3,1],
['What is the total width of { width:200px; padding:15px; border:5px; box-sizing: content-box }?','200|240|260|230 (not sure)',1],
['Status code in response message is at:','request line|header line|status line|none of them',2],
["var x = '5'\nvar y = 2\nconsole.log(x+y)\nWhat is the output?",'52|"52"|7|error',1],
["var x = '5'\nvar y = 2\nconsole.log(x-y)\nWhat is the output?",'3|"52"|52|error',0],
['let x = 5;\nif (true) {\n  let x = 2;\n}\nconsole.log(x);','5|2|syntax error|undefined',0],
['var nums = [10,20,30,40,50];\nvar result = nums.find(value > 20).map(myfun);\nfunction myfun { return value*2; }\nconsole.log(result);\n(السؤال منقول ناقص)','[40,60,80,100]|[30,40,50]|[10,20,30,40,50]|[20,40,60,80,100]',null,1],
['var person = { name: "Ali", age: 19 }\nconsole.log(person.name + " is " + person.age);','Ali is 19|Aliis19|error',0,1],
['var name = " Hello World ";\nconsole.log(name.trim);','"HelloWorld"|"Hello World"|"Hello World "|" Hello World"',1,1],
['var num = 5;\nvar result = square(num);\nfunction square(x) { return x * x; }\nHow will the function be after applying ES6?','const square = x => x * x;|const square = (x) => { x * x };|const square = (x) => { return x * x; };|const square = x => return x * x;',0,1],
['What is the function that uses keyword await?','Promise|Async|function|none of them',1],
['let myPromise = new Promise(...); resolve("OK") / reject("Error")\nmyPromise.then(f, f);\nWhen is then called?','after resolving (fulfilling)|after rejecting|both',2,1],
['console.log(null === undefined);','true|false|undefined|error',1],
['What is the difference between .innerHTML and .textContent?','Both print raw text with HTML tags|Both print the text with bold effect|innerHTML prints raw text with tags, textContent with bold effect|textContent prints raw text with tags, innerHTML with bold effect',2,1],
['How to display H₂O in the HTML page?','<p>H<sub>2</sub>O</p>|<p>H<sup>2</sup>O</p>|<p>H<b>2</b>O</p>',0],
['<div id="container"><p>1</p><p>2</p><div><p>3</p></div></div>\nElements affected by #container p { }?','3|2|1|0',0],
['Same HTML: how many elements change with #container > p ?','3|2|1|0',1],
['What is selected by document.querySelector("#main .title")?','all classes named title inside main|the first class named title inside main|all classes named main inside title|the first class named main inside title',1],
['Inheritance question (نص السؤال غير موجود)','',null,1],
['Difference between display:none and visibility:hidden?','display:none removes the element from layout; visibility:hidden hides it but keeps its place|visibility:hidden removes it; display:none keeps its place|Both remove it from layout|Both hide it but keep it in layout',0],
['var nums = [1,2,3,4];\nconsole.log(typeof(nums));','array|object|list|Boolean',1],
['var fruits = ["Apple","Banana","Orange"];\nconsole.log(fruits.include("banana"));','false|true|undefined|error',0,1],
['var nums = [1,2,3,4];\nvar sum = nums.reduce(myFun);\nconsole.log(sum);\nfunction myFun(total,value){ return total + value; }','10|undefined|error|4',0,1],
['p {color:blue} .title {color:green} #main {color:red}\nIf all apply to a p, what is its color?','red|green|blue|depends on where the style sheet exists',0],
['Question about using multiple parameters','(...args)|(args...)|(args)|none of them',0,1]];
M.forEach(([text,o,answer,r],i)=>WEBQ.push({id:'web-m26-'+(i+1),subject:'Web Technology',exam:'Midterm 2026 (من الذاكرة)',source:'Web_Technology_Exams.pdf',number:i+1,type:'MCQ',text,options:o?o.split('|'):[],answer,note:'',status:r?'Needs Review':''}));
})();
