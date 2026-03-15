console.log("xin chào");

let todos = [
    {id:0, name:"chơi game", isDone:true},
    {id:1, name:"Ăn", isDone:false},
    {id:2, name:"Ngủ", isDone:true}
];

//C/R/U/D

//Read : Đổ hết dữ liệu tên công việc ra giao diện HTML
const renderData = () => {
    //lấy element thẻ cha chứa dữ liệu
    let listElement = document.getElementsByClassName("list");

    //thuộc tính tạo ra thẻ mới trong HTML
    let itemElement = listElement.createElement("li");


    todos.forEach((todo) => {
        //thuộc tính tạo ra thẻ mới trong HTML
    let itemElement = listElement.createElement("li");

    //thêm nội dung
    itemElement.innerHTML = `<i>${todo.name}</i>`;

    //appendChild : Thêm vào DOM
    listElement.appendChild(itemElement);

    });

};

renderData();

const handleAddTodo = () => {
    let newName = "Bơi";
    let newTodo = {
        id:Date.now(),
        name:newName,
        isDone:false,
    };

    todos.push(newTodo);
    renderDate();
}


let buttonAddElement = document.getElementsByTagName("button")[0];

buttonAddElement.addEventListener("click",handleAddTodo);

let inputElement = document.getElementById("input_todo");

inputElement.addEventListener("keydown",(e) => {
    console.log(e);
    if(e.key == "enter"){
        handleAddTodo();
    }
});


const updateTodo = (inTodo) =>{
    let todo = todos.find((todo) => {
        return todo.id === idTodo;
    });
    inputElement.value = todo.name;

    buttonAddElement.innerText = "Cập nhập công việc";

    inputElement.focus();
};


