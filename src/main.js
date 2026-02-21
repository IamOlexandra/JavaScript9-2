const firstNameInput = document.getElementById("firstName"),
    secondNameInput = document.getElementById("secondName"),
    emailInput = document.getElementById("email"),
    phoneInput = document.getElementById("phone"),
    allInputs = document.querySelectorAll(".input"),
    contactList = document.querySelector(".contact-list"),
    addButton = document.querySelector(".add-button")
let contacts,
    editing = false;
if(localStorage.contacts) {
    contacts = JSON.parse(localStorage.contacts);
} else {
    contacts = [];
}
refreshContacts()
function refreshContacts() {
    localStorage.contacts = JSON.stringify(contacts);
    contactList.innerHTML = contacts.map((personInfo, index) => {
        return `<li class="contact-item">
            <div class="contact-wrap">
                <p class="contact-number">${index + 1}</p>
                <h2 class="contact-title">${personInfo.firstName} ${personInfo.secondName}</h2>
            </div>
            <p class="contact-info">E-mail: <a class="contact-link" href="malito:${personInfo.email}">${personInfo.email}</a></p>
            <p class="contact-info">Phone: <a class="contact-link" href="tel:${personInfo.phone}">${personInfo.phone}</a></p>
            <div class="contact-wrap">
                <button type="button" class="delete-contact">Delete</button>
                <button type="button" class="edit-contact">Edit</button>
            </div>
        </li>`;
    }).join("");
}
addButton.addEventListener("click", () => {
    if(editing === false) {
        contacts.push({firstName: firstNameInput.value, secondName: secondNameInput.value, email: emailInput.value, phone: phoneInput.value});
    } else {
        contacts.splice(editing, 1, {firstName: firstNameInput.value, secondName: secondNameInput.value, email: emailInput.value, phone: phoneInput.value});
        editing = false;        
        addButton.textContent = "Add";
    }
    refreshContacts();
    allInputs.forEach(input => {
        input.value = "";
    });
})
contactList.addEventListener("click", event => {
    const button = event.target;
    if(button.classList.contains("delete-contact")) {
        if(editing !== false) {
            editing = false;
            allInputs.forEach(input => {
                input.value = "";
            });
            addButton.textContent = "Add";
        }
        const index = Number(button.parentElement.parentElement.querySelector(".contact-number").textContent) - 1;
        contacts.splice(index, 1);
        refreshContacts();
    } else if(button.classList.contains("edit-contact")) {
        const index = Number(button.parentElement.parentElement.querySelector("p.contact-number").textContent) - 1,
        personObj = contacts.find((personInfo, pesonIndex) => pesonIndex === index);
        allInputs.forEach(input => {
            input.value = personObj[input.id];
        });
        editing = index;
        addButton.textContent = "Save";
    }
});