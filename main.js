const todayPlan = document.getElementById("today_plan");
const addButton = document.getElementById("add_btn");
const myListForToday = document.getElementById("my_list");
const errormessage = document.getElementById("errormessage");
console.log(addButton)

addButton.addEventListener("click", () => {
  let myPlan = todayPlan.value;

  if (myPlan.trim() === "") {
    errormessage.textContent = "Please input your plan";
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
  <span id= "togglebtn" >${myPlan}</span>
  <button id="editbtn" style="width: 50px; background-color:rgba(165, 42, 42, 0.508); padding: 5px 5px; border-radius: 5px; border: 1px solid black">Edit</button>
  <button id="deletebtn" style="width: 50px; background-color:rgba(165, 42, 42, 0.508); padding: 5px 5px; border-radius: 5px; border: 1px solid black">Delete</button>
  `
  li.classList.add("my_list")
  const togglebtn = li.querySelector("#togglebtn")
  const editbtn = li.querySelector("#editbtn")
  const deletebtn = li.querySelector("#deletebtn")

  togglebtn.addEventListener("click", () => {
    li.classList.toggle("done")
  })
  
  deletebtn.addEventListener("click", () =>{
    li.remove()
  })
  alert(togglebtn.textContent)
  editbtn.addEventListener("click", () => {
  const edittask = prompt("Edit your todo:", togglebtn.textContent)
  if(edittask.trim()  !== "") {
  togglebtn.textContent = edittask
  }
  })


   myListForToday.appendChild(li);
  errormessage.textContent = "";
});