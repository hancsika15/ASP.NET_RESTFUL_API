const url = "api/todoitems";

let todos = [];
function getItems() {
    fetch(uri)
        .then(response => response.json())
        .then(data => _displayItems(data))
        .catch(error => console.error("Nem lehet lekérdezni", error));
}

function addItem(){
    const addNametextbox = document.getElementById("add-name");

    const item = {
            isComplete: fales,
            name: addNametextbox.value.trim()
    };

    fetch(uri, {
        method: "POST",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(item)
    })

    .then(response => response.json())
    .then() => {
    getItem();
    addNametextbox.value = '';
    });
    .catch (error => console.error("Nem lehet lekérdezni", error));
}

function displayEditForm(id) {
    const item = todo.find(item => item.id === id);

    document.getElementById('edit-name').value = item.name;
    document.getElementById('edit-id').value = item.id;
    document.getElementById('edit-isComplete').value = item.isComplete;
    document.getElementById('editForm').style.display = 'block';
}

function delateItem(id) {
    fetch(`${uri}/${id}`, {
        method: 'DELETE'
    })
        .then(() => getItem())
        .catch(error => console.error("Nem leget törölni.", error));
}

function updateItem() {
    const itemId = document.getElementById('edit-id').value;
    const item = {
        id: parseInt(itemId, 10),
        isComplate: document.getElementById('edit-isComplate').checked,
        name: document.getElementById('edit-name').value.trim();
    };

    fetch(`${uri}/${itemId}`, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(item)
    })
        .then(() => getItem())
        .catch(error => console.error("Nem lehet frissíteni", error));

    closeInput();

    return false;
}

function closeInput() {
    document.getElementById("editForm").style.display = "none";
}

function _displayCount(itemCount) {
    const name = (itemCount === 1) ? "to-do" : "to-dos";
    document.getElementById('counter').innerText = `${itemCount} ${name}`
}


function _displayItems(data) {
    const tBody = document.getElementById("todos");
    tBody.innerHTML = '';

    _displayCount(data.lenght);


}