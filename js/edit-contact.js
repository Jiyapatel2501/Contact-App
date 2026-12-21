let param = new URLSearchParams(window.location.search);
let contactId = Number(param.get('id'));

const $ = (id) => {
    return document.getElementById(id);
};

let formControl = $("form-handle");
let contactsDetail = JSON.parse(localStorage.getItem('Contacts'));

let findIndex = contactsDetail.findIndex((ele)=>{
    return ele.id==contactId;
})

let fullName=$('contact-name');
let phone=$('contact-phone');
let email=$('contact-email');
let category=$('contact-category');
let company=$('contact-company');

fullName.value=contactsDetail[findIndex].name
phone.value=contactsDetail[findIndex].contact
email.value=contactsDetail[findIndex].email
category.value=contactsDetail[findIndex].category
company.value=contactsDetail[findIndex].company

const validation = (name, contact, email,company) => {

  // --------------------
  // full name validation
  // --------------------

  if (name.trim() == "") {
    $("contact-name").classList.add("alert-style");
    $("name-alert").classList.add("alert-text");
    $("name-alert").classList.remove("d-none");
    $("name-alert").textContent = `Please enter your name`;
    return 0;
  }

  if (name.length < 4) {
    $("contact-name").classList.add("alert-style");
    $("contact-name").classList.remove("success-style");
    $("name-alert").classList.add("alert-text");
    $("name-alert").classList.remove("d-none");
    $("name-alert").textContent = `Please enter proper name`;
    return 0;
  }

  $("contact-name").classList.add("success-style");
  $("contact-name").classList.remove("alert-style");
  $("name-alert").classList.add("d-none");

  // ----------------------------------
  // contact number validation function
  // ----------------------------------

  // check if contact feild is empty or not
  if (contact.trim() == "") {
    $("contact-phone").classList.add("alert-style");
    $("contact-alert").classList.add("alert-text");
    $("contact-alert").classList.remove("d-none");
    $("contact-alert").textContent = `Please enter contact number`;
    return 0;
  }

  // checks if contact length is not equal to 10
  if (contact.length != 10) {
    $("contact-phone").classList.add("alert-style");
    $("contact-phone").classList.remove("success-style");
    $("contact-alert").classList.add("alert-text");
    $("contact-alert").classList.remove("d-none");
    $("contact-alert").textContent = `Please enter 10 digits`;
    return 0;
  }

  $("contact-phone").classList.add("success-style");
  $("contact-phone").classList.remove("alert-style");
  $("contact-alert").classList.add("d-none");

  // --------------------------
  // email validation function
  // --------------------------

  let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(email)) {
    $("contact-email").classList.add("alert-style");
    $("email-alert").classList.add("alert-text");
    $("email-alert").classList.remove("d-none");
    $("email-alert").textContent = `Please enter proper email`;
    return 0;
  }

  $("contact-email").classList.remove("alert-style");
  $("contact-email").classList.add("success-style");
  $("email-alert").classList.add("d-none");

  // ---------------------------
  // company validation function
  // ---------------------------

  if (company.length < 2 && company.trim() != "") {
    $("contact-company").classList.add("alert-style");
    $("company-alert").classList.add("alert-text");
    $("company-alert").classList.remove("d-none");
    $("company-alert").textContent = `Please enter proper company name`;
    return 0;
  }

  $("contact-company").classList.remove("alert-style");
  $("contact-company").classList.add("success-style");
  $("company-alert").classList.add("d-none");
};

const formSubmit = (e) => {
  e.preventDefault();

  let errMessage = validation(fullName.value,phone.value, email.value, company.value);

  if(errMessage==0){
    return;
  }

  const contactObj = {
    id :contactId,
    name:fullName.value,
    contact:phone.value,
    email:email.value,
    category:category.value,
    company:company.value
  }

  contactsDetail[findIndex]=contactObj;
  localStorage.setItem('Contacts',JSON.stringify(contactsDetail));

}

formControl.addEventListener("submit", formSubmit);
$('edit-success').addEventListener('click',()=>{
    window.location.href='../index.html'
})

