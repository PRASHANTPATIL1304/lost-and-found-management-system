

const updateBtn = document.getElementById("updateBtn");
const addTaskTitle = document.getElementById("addTaskTitle");
const cancelEdit = document.getElementById("cancelEdit")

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

    localStorage.setItem("EDIT_ID", edit_id);

    submitBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");

    addTaskTitle.innerText = "Update Lost & Found Item";
}



function onItemUpdate() {



    let UPDATE_ID = localStorage.getItem("EDIT_ID");




    let UPDATED_OBJ = {

        itemId: UPDATE_ID,
        itemName: itemNameControl.value,
        description: descriptionControl.value,
        location: locationControl.value,
        date: dateControl.value,
        contact: contactControl.value,
        itemStatus: itemStatusControl.value

    };




    let getIndex = itemArr.findIndex(item => {

        return item.itemId == UPDATE_ID;

    });




    itemArr[getIndex] = UPDATED_OBJ;



    saveToLocalStorage();




    templating(itemArr);

    itemForm.reset();




    updateBtn.classList.add("d-none");
    submitBtn.classList.remove("d-none");

    addTaskTitle.innerText = "Add Lost & Found Item";

    localStorage.removeItem("EDIT_ID");




    Swal.fire({
        title: "Item Updated Successfully!",
        icon: "success",
        timer: 3000
    });

}



function onCancelEdit() {

    itemForm.reset();

    localStorage.removeItem("EDIT_ID");

    updateBtn.classList.add("d-none");
    submitBtn.classList.remove("d-none");

    addTaskTitle.innerText = "Add Lost & Found Item";

}




cancelEdit.addEventListener("click", onCancelEdit);


updateBtn.addEventListener("click", onItemUpdate);
