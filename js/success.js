let param = new URLSearchParams(window.location.search);
let contactId=Number(param.get('id'));

let contactsDetail = JSON.parse(localStorage.getItem('Contacts'))||[];

contactsDetail=contactsDetail.filter((ele)=>{
    
    return ele.id!=contactId
})

localStorage.setItem('Contacts',JSON.stringify(contactsDetail));

document.querySelector('#back-to-contact').addEventListener('click',()=>{
    window.location.href='../index.html'
})

