let task = document.querySelector("input");
let add = document.querySelector("button");
let ul = document.querySelector("ul");

add.addEventListener("click" , function(){
    let item = document.createElement("li");
    item.innerText = task.value;

    let dlt = document.createElement("button");
    dlt.innerText = "X";
    dlt.classList.add("delete");

    item.appendChild(dlt);
    ul.appendChild(item);
    task.value="";
})
ul.addEventListener("click" , function(e){
    if(e.target.nodeName =="BUTTON"){
        let listItem = e.target.parentElement;
        listItem.remove();
        
    }
})