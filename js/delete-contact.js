let param = new URLSearchParams(window.location.search);
let contactId = Number(param.get('id'));

let contactsDetail = JSON.parse(localStorage.getItem('Contacts'))||[];

let findIndex=contactsDetail.findIndex((ele)=>{
    return ele.id==contactId;
})

document.querySelector('.status-message strong').textContent=contactsDetail[findIndex].name;
document.querySelector('.contact-preview-box .contact-preview-avatar').textContent=contactsDetail[findIndex].name.split(" ")[0][0]+contactsDetail[findIndex].name.split(" ")[1][0];
document.querySelector('.contact-preview-box .contact-preview-name').textContent=contactsDetail[findIndex].name
document.querySelector('.contact-preview-box .contact-preview-number').textContent=contactsDetail[findIndex].contact
document.querySelector('.contact-preview-box .contact-preview-email').textContent=contactsDetail[findIndex].email


document.getElementById('confirm-delete').addEventListener('click',()=>{
    window.location.href=`success.html?id=${contactsDetail[findIndex].id}`
})