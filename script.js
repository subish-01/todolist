var ul = document.getElementById("list-container")
var input = document.getElementById("inputtag")
function add() {
    var listitem = document.createElement("li")
    listitem.innerHTML = input.value + "<button onclick='deleteitem(event)'>delete</button>"
    ul.append(listitem)
}
function deleteitem(event) {
    event.target.parentElement.remove()
} 