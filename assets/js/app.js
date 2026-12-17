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
        <tr>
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
            /td>
        </tr>`;

    });

    itemTableBody.innerHTML = result;
}

templating(itemArr);



itemForm.addEventListener("submit", onItemAdd);
