const $ = (id) => {
  return document.getElementById(id);
};
let contactsDetail=JSON.parse(localStorage.getItem('Contacts'))||[]
let contactSection = document.querySelector('.contacts-grid');
$('search-length').textContent=`${contactsDetail.length} Indexed`
let renderContact = (contactObj)=> {

  let str = '';
  
  contactObj.forEach(contact => {
      str += `<article class="contact-card" data-id="${contact.id}">
          <div class="card-top">
            <div class="avatar-wrapper">
              <div class="avatar-circle avatar-blue">${contact.name.split(" ")[0][0]}${contact.name.split(" ")[1][0]}</div>
              <div class="card-title-group">
                <h2 class="contact-name">${contact.name}</h2>
                <div class="card-badges">
                  <span class="badge badge-work">${contact.category}</span>
                </div>
              </div>
            </div>
            <div class="favorite-star" title="Starred Favorite">
              <svg class="star-icon ${(contact.favorite) ? 'star-active' : 'star-inactive'}" viewBox="0 0 24 24">
                <polygon
                  points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
                </polygon>
              </svg>
            </div>
          </div>
  
          <div class="card-details">
            <div class="detail-item">
              <svg viewBox="0 0 24 24">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
                </path>
              </svg>
              <span class="detail-text">${contact.contact}</span>
            </div>
            <div class="detail-item">
              <svg viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <span class="detail-text">${contact.email}</span>
            </div>
          </div>
  
          <div class="card-actions">
            <a href="contact-details.html" class="btn btn-action-view" title="View details for Alexander Wright">
              <svg viewBox="0 0 24 24">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              <span>View</span>
            </a>
            <a href="edit-contact.html?id=${contact.id}" class="btn btn-action-edit" title="Edit Alexander Wright">
              <svg viewBox="0 0 24 24">
                <path d="M12 20h9"></path>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
              </svg>
              <span>Edit</span>
            </a>
            <a href="delete-contact.html?id=${contact.id}" class="btn btn-action-delete" title="Delete" id="card-delete">
              <svg viewBox="0 0 24 24">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
              <span>Delete</span>
            </a>
          </div>
        </article>`

        contactSection.innerHTML=str
  });
}

 renderContact(contactsDetail);


let searchInput = $('search-query');

searchInput.addEventListener('input',(e)=>{
    let keyword = e.target.value;
    
    searchContact=contactsDetail.filter(contact => {
      return contact.name.toLowerCase().includes(keyword.trim().toLowerCase());
    })
     
    $('search-length').textContent=`${searchContact.length} Indexed`
  renderContact(searchContact);
    
})

let favoriteContact = JSON.parse(localStorage.getItem('FavoriteContacts')) || [];


contactSection.addEventListener('click', (e) => {

  let favoriteIcon = e.target.closest('.star-icon');

  if (!favoriteIcon) {
    return;
  }

  let favoriteId = favoriteIcon.closest('.contact-card').dataset.id;

  let favoriteCard = contactsDetail.find(contact => {
    return favoriteId == contact.id;
  })

  let favoriteIndex = favoriteContact.findIndex(favorite => {
    return favorite.id == favoriteId
  })
  
  let contactIndex = contactsDetail.findIndex((contact) => {
    return favoriteId == contact.id
  })

  if (favoriteIndex != -1) {
    contactsDetail[contactIndex].favorite = false;
    favoriteContact=favoriteContact.filter(favorite => {
      return favorite.id != favoriteId;
    })
  }else {
    contactsDetail[contactIndex].favorite = true;
    favoriteContact.push(favoriteCard);
  }
   
  localStorage.setItem('Contacts', JSON.stringify(contactsDetail))
  localStorage.setItem('FavoriteContacts', JSON.stringify(favoriteContact));
  renderContact(contactsDetail)

})

