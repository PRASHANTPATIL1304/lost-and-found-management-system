
const itemTableBody = document.getElementById("itemTableBody");
const itemForm = document.getElementById("itemForm");

const itemNameControl = document.getElementById("itemName");
const descriptionControl = document.getElementById("description");
const locationControl = document.getElementById("location");
const dateControl = document.getElementById("date");
const contactControl = document.getElementById("contact");
const itemStatusControl = document.getElementById("itemStatus");

const submitBtn = document.getElementById("submitBtn");

const updateBtn = document.getElementById("updateBtn");
const addTaskTitle = document.getElementById("addTaskTitle");
const cancelEdit = document.getElementById("cancelEdit");



//Create functionality

const onItemAdd = (eve) => {
    eve.preventDefault();

    let edit_id = localStorage.getItem("edit_id");

    if (edit_id) {
        let getIndex = itemArr.findIndex(item => item.itemId == edit_id);

        itemArr[getIndex].itemName = itemNameControl.value.trim();
        itemArr[getIndex].description = descriptionControl.value.trim();
        itemArr[getIndex].location = locationControl.value.trim();
        itemArr[getIndex].date = dateControl.value;
        itemArr[getIndex].contact = contactControl.value.trim();
        itemArr[getIndex].itemStatus = itemStatusControl.value;

        saveToLocalStorage();
        templating(itemArr);
        resetForm();

        Swal.fire("Updated!", "Item Updated Successfully!", "success");
        return;
    }

    let itemObj = {
        itemId: "I" + Date.now(),
        itemName: itemNameControl.value.trim(),
        description: descriptionControl.value.trim(),
        location: locationControl.value.trim(),
        date: dateControl.value,
        contact: contactControl.value.trim(),
        itemStatus: itemStatusControl.value
    };

    itemArr.push(itemObj);
    saveToLocalStorage();
    templating(itemArr);
    itemForm.reset();

    Swal.fire(
        "Success!",
        "Item Added Successfully!",
        "success"
    );

};






itemForm.addEventListener("submit", onItemAdd);




const cl = console.log;

const itemTableBody = document.getElementById("itemTableBody");
const itemForm = document.getElementById("itemForm");

const itemNameControl = document.getElementById("itemName");
const descriptionControl = document.getElementById("description");
const locationControl = document.getElementById("location");
const dateControl = document.getElementById("date");
const contactControl = document.getElementById("contact");
const itemStatusControl = document.getElementById("itemStatus");

const submitBtn = document.getElementById("submitBtn");



//Create functionality

const onItemAdd = (eve) => {
    eve.preventDefault();

    let itemObj = {
        itemId: "I" + Date.now(),
        itemName: itemNameControl.value.trim(),
        description: descriptionControl.value.trim(),
        location: locationControl.value.trim(),
        date: dateControl.value,
        contact: contactControl.value.trim(),
        itemStatus: itemStatusControl.value
    };

    itemArr.push(itemObj);
    saveToLocalStorage();
    templating(itemArr);
    itemForm.reset(); 

    Swal.fire(
        "Success!",
        "Item Added Successfully!",
        "success"
    );

};







// READ FUNCTIONALITY

let itemArr = [
    {
        itemId: "I101",
        itemName: "Mobile",
        description: "Samsung Smartphone",
        location: "Parking Area",
        date: "2026-12-13",
        contact: "9876543212",
        itemStatus: "Claimed"
    },

    {
        itemId: "I102",
        itemName: "Laptop",
        description: "Dell Laptop",
        location: "Library",
        date: "2026-12-14",
        contact: "9876543213",
        itemStatus: "Lost"
    }

];


if (localStorage.getItem("itemArr")) {
    itemArr = JSON.parse(localStorage.getItem("itemArr"));
}

function saveToLocalStorage() {
    localStorage.setItem("itemArr", JSON.stringify(itemArr));
}


function templating(arr) {
    let result = "";

    arr.forEach((item, index) => {
        result += ` 
        <tr data-id="${item.itemId}">
            <td>${index + 1}</td>
            <td>${item.itemName}</td>
            <td>${item.description}</td>
            <td>${item.location}</td>
            <td>${item.date}</td>
            <td>${item.contact}</td>
            <td>
                <span class="status ${item.itemStatus}">${item.itemStatus}</span>
            </td>
            <td>
               <button class="btn btn-sm btn-primary" onclick="onEdit(this)"> Edit</button>

                <button class="btn btn-sm btn-danger" onclick="onDelete(this)">Delete</button>
            </td>
        </tr>`;

    });

    itemTableBody.innerHTML = result;
}

// EDIT FUNCTIONALITY

function onEdit(ele) {

    let getTr = ele.closest("tr");

    let edit_id = getTr.getAttribute("data-id");

    let getObj = itemArr.find(item => item.itemId == edit_id);

    itemNameControl.value = getObj.itemName;
    descriptionControl.value = getObj.description;
    locationControl.value = getObj.location;
    dateControl.value = getObj.date;
    contactControl.value = getObj.contact;
    itemStatusControl.value = getObj.itemStatus;

    submitBtn.style.display = "none";
    updateBtn.style.display = "block";
    cancelEdit.style.display = "block";

    addTaskTitle.innerText = "Update a task";

    localStorage.setItem("edit_id", edit_id);
}

// RESET FORM
function resetForm() {
    itemForm.reset();
    localStorage.removeItem("edit_id");

    submitBtn.style.display = "block";
    updateBtn.style.display = "none";
    cancelEdit.style.display = "none";

    addTaskTitle.innerText = "Add Lost & Found Item";
}

// CANCEL EDIT
cancelEdit.addEventListener("click", function () {
    resetForm();
});

templating(itemArr);



itemForm.addEventListener("submit", onItemAdd);
