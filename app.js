// Part 1: DOM Selection & Traversing 
// Easy Level 




// Task 1: DOM Selection



 //Questions:

 // 1

//  var h1Element = document.getElementById("heading")

//  // 2

//  console.log(h1Element)

//  // 4

//  h1Element.style.color = "red"

//  // 3 

//  var para = document.getElementById("para");

//  para.innerHTML = "Welcome to Dom";


//  // 5

//  var btn = document.getElementById("btn")
//  btn.style.backgroundColor= "blue"




// Task 2: DOM Traversing

 //Questions:

// // 1

// var parent = document.getElementById("parent");

// //2
// console.log(parent.firstElementChild)
// // 3
// console.log(parent.lastElementChild)
// //4 
// console.log(parent.children.length)
// //5
// console.log(parent.firstElementChild.nextElementSibling)
// //6
// console.log(parent.lastElementChild.previousElementSibling)
// // 7
// console.log(child2.parentNode)
// // 8
// console.log(parent.lastElementChild.nextElementSibling)



// Part 2: Node Properties 
// Practice Level

//  Task 3: Node Properties


//Questions:

// // 1
//  var box = document.getElementById("box")
// // console.log(box.nodeType)

// // // 2

// // console.log(box.nodeName)

// // // 3
// // console.log(box.childNodes);
// // console.log(box.children);

// // // 4

// // console.log(box.firstElementChild.nodeType)

// // 5
// console.log(box.firstChild);
// console.log(box.firstElementChild);



 // Task 4: Attribute Manipulation


 // Questions:
  
 // 1 

//  var input = document.getElementById("username")

// //  // 2
// //  console.log(input.hasAttribute("placeholder"));

// //  // 3
// //  console.log(input.getAttribute("type"))

// //  // 4
// //  console.log(input.placeholder = "ENTER YOUR FULL NAME")
// //  // 5
// //  console.log(input.type = "password")
//  // 6

// input.setAttribute("class", "myInput");




//  Part 3: Create Elements & appendChild() 
// Important Practice

//  Task 5: Create a Heading

//  var parent = document.getElementById("parent")
// var heading = document.createElement("h1");
// heading.innerHTML = "Welcome to my website"
// heading.style.color = "green"

// parent.appendChild(heading)



// var parent = document.getElementById("parent")
// parent.innerHTML = `<h1>Welcome to my website</h1>`



 // Task 6: Create Multiple Elements

//  var parent = document.getElementById("parent")
//  parent.innerHTML = `
//           <h1>contact</h1>
//           <p>let talk</p>
//           <input type="text">
//           <button>submit</button>`



// var parent = document.getElementById("parent")

// // h1
// var h1 = document.createElement("h1")
// h1.innerHTML = "Contact Me"
// parent.appendChild(h1)

// // p
// var p = document.createElement("p")
// p.innerHTML = "let talk start"
// parent.appendChild(p)
// // input
// var input = document.createElement("input")
// input.type = "text"
// parent.appendChild(input)

// // button

// var btn = document.createElement("button")
// btn.innerHTML = "Submit"
// parent.appendChild(btn)





//Part 4: Mini Projects

//  Challenge Level


// Project 1: Dynamic Profile Card

// // parent select
// var parent = document.getElementById("parent")

// // card create

// var card = document.createElement("div");

// // heading
// var h1 = document.createElement("h1");
// h1.innerHTML= "Jawed Khan"
// card.appendChild(h1);

// // paragraph

// var p = document.createElement("p")
// p.innerHTML = "I am a student learning Web  Development ."
// card.appendChild(p);

// // input

// var input = document.createElement("input");
// input.type = "text";
// card.appendChild(input);

// // button

// var button  = document.createElement("button");
// button.innerHTML ="Submit";
// card.appendChild(button);


// // card styling

// card.style.backgroundColor = "black";
// card.style.color = "white"
// card.style.padding = "20px";
// card.style.width = " 250px";
// card.style.borderRadius = "12px";
// card.style.textAlign = "center";
// card.style.margin = "20px";

// // para styling 

// p.style.fontFamily = "arial"
// // h1 style

// h1.style.fontFamily= "arial"



// // input.styling

// input.style.padding = "10px";
// input.style.margin = "10px";

// // button styling

// button.style.padding ="10px 20px";
// button.style.backgroundColor = "lightgrey";
// button.style.color = "black";
// button.style.border = "none";
// button.style.borderRadius = "5px";

// button.onclick = function() {
//     h1.innerHTML = input.value;
//     p.innerHTML = "Hello, my name is " + input.value ;
    
// }

// // card ko parent  mein add

// parent.appendChild(card)




 //Project 2: Dynamic Shopping List



//  var parent  = document.getElementById("parent");
 
//  // input create

//  var input = document.createElement("input");
//  input.placeholder = "Enter item name";
//  input.type = "text";
//  parent.appendChild(input);


//  // button create

//  var button = document.createElement("button");
// button.innerHTML = "Add Item";
// parent.appendChild(button);

// // ul create

// var ul = document.createElement("ul");
// parent.appendChild(ul);


// // button click

// button.onclick = function(){
//     // li create
//   var li = document.createElement("li");

//   // input ki value  li m add
//   li.innerHTML = input.value;

//   // li ko  ul mein add

//   ul.appendChild(li);


//   // input clear 

//   input.value = "";
// }




 //Project 3: Dynamic HTML Generator

 // PARENT SELECT

 var parent = document.getElementById("parent");

 // button select

 var button = document.getElementById("generate");

 // button click

//  button.onclick =function(){
//     // heading

//  var h1 = document.createElement("h1");
// h1.innerHTML = prompt("Enter Heading");
// h1.style.color = "blue";
// parent.appendChild(h1);


//     // para create

//     var p = document.createElement("p");
// p.innerHTML = prompt("Enter Paragraph");
// p.style.fontSize = "20px";
// parent.appendChild(p);

    

//     //image create

//     var image = document.createElement("img");
//     image.src = "https://images.openai.com/static-rsc-4/Td6C7Lo74S-zkuqhIIOmRGnQSmlyWyqkzmITBf41TnNPx-Tx2gHE0ufSd-nMpBaBeGPi72GMwhV9_6GHxnRTkJxUSAelcbCWOCzxu2e0L1CupHKlRu3Y5UvLMd0SxaYs4W5jmgdXrGZTXnIelgUdcMq6a9beK8yBXswjbpKDkpc?purpose=inline";
//     image.width = 300;
//     parent.appendChild(image);




// //Input create

//     var input = document.createElement("input");
//     input.type = "text";
//     input.placeholder = "Enter your name";
//     parent.appendChild(input);
//  }




 // art 5: Conceptual Questions Neeche diye gaye questions ke jawab likhein:


//  Q1.  DOM kya hai?

// ANS)  DOM (Document Object Model) HTML document ka programming interface hai. JavaScript ki help se hum HTML elements ko access, change, add aur delete kar sakte hain.



//  Q2.  children aur childNodes mein kya difference hai? 
//Ans
// children sirf HTML elements return karta hai.
//childNodes tamam nodes return karta hai, jaise elements, text aur comments.

//  Q3.  parentNode aur parentElement kya hain?

// Ans - parentNode kisi element ka parent node return karta hai.
 // parentElement kisi element ka parent HTML element return karta hai.


//  Q4.  firstChild aur firstElementChild mein kya difference hai? 


// ANS   - firstChild parent ka pehla node return karta hai, jo text, comment ya element ho sakta hai. firstElementChild parent ka pehla HTML element return karta hai.



//  //Q5. nextElementSibling aur previousElementSibling kya karte hain?

// Ye dono kisi HTML element ke aas-paas wale sibling elements ko select karte hain.
// - nextElementSibling = Agla HTML element select karta hai.
// - previousElementSibling = Pichla HTML element select karta hai.



// // Q6. nodeType = 1 aur nodeType = 3 ka kya matlab hai?

// DOM mein har node ki ek type hoti hai.
// - nodeType = 1  Element node (HTML tag).
// - nodeType = 3 Text node (text).



// Q7. getAttribute() aur setAttribute() mein kya difference hai?
// - getAttribute() kisi attribute ki value hasil karta hai.
// - setAttribute() kisi attribute ki value set ya change karta hai.



// Q8. hasAttribute() kya return karta hai?

// Ye sirf do values return karta hai:
// - true = Attribute mojood hai.
// - false = Attribute mojood nahi hai.



// Q9. createElement() ka kya purpose hai?

// createElement() JavaScript mein naya HTML element create karne ke liye use hota hai.



// Q10. appendChild() kya karta hai?

// appendChild() kisi parent element ke andar child element ko add karta hai.