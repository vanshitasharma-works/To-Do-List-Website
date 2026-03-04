const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){
    if(inputBox.value ===''){
        alert("You must write something!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML =inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML ="\u00d7";
        li.appendChild(span);
    }
    inputBox.value="";
    saveData();
    // means after adding task -> input becomes empty 
}

listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName=== "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
}, false);
// here parent element is li ,so it will we remove
// here \u00d7 -> is a unique code for  cross symbo 
// here li.appendChild(span); means add cross symbol inside list item and now every task has a delete (cross) button
// Why does js do this ...js returns tagname and nodename in uppercase,,,in html DOM: 
{/* <li> -> tagName returns "LI"  */}
{/* <span> -> tagName returns "SPAN"  */}
// also e.target tells us which element actually triggered the click 

function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);
}
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();
// above function jo hmne banaya hain saveData() and showTask() wo dono ke through data jo hm use krhe hain wo refresh krne ke baad bhi nhi hatega or browser ke andr save rahega or show krega data naam se 