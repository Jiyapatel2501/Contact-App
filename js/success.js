let param = new URLSearchParams(window.location.search);
let contactId=Number(param.get('id'));

let contactsDetail = JSON.parse(localStorage.getItem('Contacts'))||[];

// let findIndex = contactsDetail.findIndex((ele)=>{
//     return ele.id==contactId
// })

contactsDetail=contactsDetail.filter((ele)=>{
    // console.log(ele);
    
    return ele.id!=contactId
})

localStorage.setItem('Contacts',JSON.stringify(contactsDetail));

document.querySelector('#back-to-contact').addEventListener('click',()=>{
    window.location.href='../index.html'
})

