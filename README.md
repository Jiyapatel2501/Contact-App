# 📒 My Contact Book: Digital Contact Management System

A clean, responsive, multi-page web application that replaces a physical contact diary with a simple digital contact book. Built using **HTML, CSS, Bootstrap and JavaScript**, with no other technology.


## 🔍 Overview

The client currently maintains contact information by hand in a physical diary. Every new person or new contact must be written down manually, which makes contact management slow and finding a specific contact difficult.

**My Contact Book** is the solution: a centralized digital platform where users can store, organize, search, view, update and manage all their contacts in one place.

## ❗ Problem Statement

The manual diary process creates several challenges:

- Adding new contacts takes time.
- Finding a contact means searching through multiple pages.
- Updating existing details is difficult.
- Important details can be misplaced or lost.
- Managing a large number of contacts is inconvenient.
- There is no quick way to identify frequently used contacts.

## 🎯 Product Goals

1. Eliminate the need for a physical contact diary.
2. Make adding new contacts quick and easy.
3. Store all contact information in one centralized location.
4. Let users search and find contacts instantly.
5. Provide an easy way to update and delete contacts.
6. Let users mark important contacts as favorites.
7. Provide quick access to recently added contacts.

## ✨ Features

- ➕ **Add contacts** quickly with a validated form
- 📋 **View all contacts** in a responsive card layout
- 🔎 **Search** to find contacts instantly
- 👤 **Contact details** page showing everything about a contact
- ✏️ **Edit** existing contact details
- 🗑️ **Delete** contacts with a confirmation step
- ⭐ **Favorites** to mark and quickly access important contacts
- 🆕 **Recently added** contacts for quick access
- ✅ **Success page** after add, edit or delete actions
- 📱 Fully **responsive** design powered by Bootstrap

## 📄 Pages

| Page | File | Script | Description |
|------|------|--------|-------------|
| All Contacts | `index.html` | `js/index.js` | Home page with the full contact list |
| Favorites | `pages/favorites.html` | `js/favorite.js` | Starred contacts only |
| Recently Added | `pages/recent.html` | `js/recent.js` | Newest contacts |
| Search | `pages/search.html` | `js/search.js` | Find contacts by searching |
| Contact Details | `pages/contact-details.html` | `js/contact-detail.js` | Full details of a single contact |
| Add Contact | `pages/add-contact.html` | `js/add-contact.js` | Form to add a new contact |
| Edit Contact | `pages/edit-contact.html` | `js/edit-contact.js` | Form to update a contact |
| Delete Contact | `pages/delete-contact.html` | `js/delete-contact.js` | Confirmation before deleting |
| Success | `pages/success.html` | `js/success.js` | Confirmation message after an action |

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Page structure and form validation |
| **CSS3** | Custom styling and theme |
| **Bootstrap** | Responsive grid, navbar, cards, forms and buttons |
| **JavaScript** | Contact management logic, search, favorites and form handling |

No other frameworks, libraries or technologies are used.

## 📁 Project Structure

```
digital-contact-book/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── add-contact.js
│   ├── contact-detail.js
│   ├── delete-contact.js
│   ├── edit-contact.js
│   ├── favorite.js
│   ├── index.js
│   ├── recent.js
│   ├── search.js
│   └── success.js
├── pages/
│   ├── add-contact.html
│   ├── contact-details.html
│   ├── delete-contact.html
│   ├── edit-contact.html
│   ├── favorites.html
│   ├── recent.html
│   ├── search.html
│   └── success.html
└── README.md
```

All pages share a single stylesheet (`css/style.css`), and each page has its own JavaScript file in the `js/` folder.


## 🖼 Screenshots

<img width="1920" height="1080" alt="contact-page" src="https://github.com/user-attachments/assets/0974b825-e756-49b0-8328-4ac67615f608" />
<img width="1920" height="1080" alt="search-page" src="https://github.com/user-attachments/assets/e273dc8e-3e45-4e81-96e5-92c4fc2073a9" />
<img width="1920" height="1080" alt="view-page" src="https://github.com/user-attachments/assets/83f55502-874c-4dbf-9844-536041ae4fb6" />
<img width="1920" height="1080" alt="delete" src="https://github.com/user-attachments/assets/6c5f910a-8edc-4c9a-98fd-5734fa6df0d6" />
<img width="1920" height="1080" alt="edit-page" src="https://github.com/user-attachments/assets/6eb083f0-a619-441b-bedf-ae2262bf822a" />


## 🔮 Future Enhancements

- Backend and database for permanent cloud storage
- Contact photos
- Import and export contacts (CSV / vCard)
- Contact groups and labels
- User login and multi-device sync
- Dark mode


URL :- https://drive.google.com/file/d/1T54FQfO0LBHBdhGP4zuOEpKMOAaI_jNq/view?usp=sharing
