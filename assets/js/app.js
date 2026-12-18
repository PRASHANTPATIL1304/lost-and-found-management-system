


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

