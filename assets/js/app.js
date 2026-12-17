
const cl = console.log;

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
            </td>
        </tr>`;

    });

    itemTableBody.innerHTML = result;
}

templating(itemArr);




function onDelete(ele) {

    let getTr = ele.closest("tr");

    let findIndex=itemArr.findIndex(it=>it.itemId==getTr)

    Swal.fire({
        title: "Are you sure?",
        text: "You want to delete this item?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, Delete!"
    }).then((result) => {

        if (result.isConfirmed) {

            itemArr.splice(findIndex, 1);

            saveToLocalStorage();

            templating(itemArr);

            Swal.fire("Deleted!", "Item deleted successfully.", "success");
        }

    });

}

