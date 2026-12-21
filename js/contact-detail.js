let url = new URLSearchParams(window.location.search)
let contactId = url.get('id');
let contactDetails = JSON.parse(localStorage.getItem("Contacts"))||[];

let contactObj = contactDetails.find(contact => {
    return contact.id == contactId;
})


const $ = (id)=>{
    return document.getElementById(id);
}

$('name-avatar').textContent=`${contactObj.name.split(" ")[0][0]}${contactObj.name.split(" ")[1][0]}`
$('full-name').textContent=contactObj.name;
$('category').textContent = contactObj.category;
$('contact').textContent = contactObj.contact;
$('email').textContent = contactObj.email;
$('category-group').textContent = contactObj.category;
$('company').textContent = contactObj.company;

$('view-edit').href = `edit-contact.html?id=${contactId}`
$('view-delete').href = `delete-contact.html?id=${contactId}`