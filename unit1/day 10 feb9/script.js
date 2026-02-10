// function handleClick(){
//     document.getElementById("btn").
//     textContent="Clicked"

// }

// function handleClick(){
// const heading=document.querySelector("h1");

// head.textContent="New heading"
// }

// function handleClick(){
//     console.log("kjhgfds")
//     const image= document.createElement("img");

//     image.setAttribute("src", "https://i.pinimg.com/1200x/be/1f/01/be1f013e00bf15854a6c0642d395e861.jpg")

//     image.setAttribute("alt", "quote");

//     // document.getElementById("content").append(spanEle);
//     document.getElementById("content").append(image);

// // }

// function handleClick(){

// }

document.getElementById("btn").addEventListener("click",()=>{
    const spanEle=document.createElement("span");
    spanEle.textContent = "This is span element";

    const image = document.createElement("img");
   image.setAttribute("src", "https://i.pinimg.com/1200x/be/1f/01/be1f013e00bf15854a6c0642d395e861.jpg");


    image.setAttribute("alt", "lights");

    document.getElementById("content").append(spanEle);
    document.getElementById("content").append(image);

})
