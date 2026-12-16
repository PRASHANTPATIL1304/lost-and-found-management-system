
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






itemForm.addEventListener("submit", onItemAdd);
