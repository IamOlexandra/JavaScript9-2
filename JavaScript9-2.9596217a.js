let t=document.getElementById("firstName"),e=document.getElementById("secondName"),n=document.getElementById("email"),a=document.getElementById("phone"),c=document.querySelectorAll(".input"),l=document.querySelector(".contact-list"),o=document.querySelector(".add-button"),s,i=!1;function r(){localStorage.contacts=JSON.stringify(s),l.innerHTML=s.map((t,e)=>`<li class="contact-item">
            <div class="contact-wrap">
                <p class="contact-number">${e+1}</p>
                <h2 class="contact-title">${t.firstName} ${t.secondName}</h2>
            </div>
            <p class="contact-info">E-mail: <a class="contact-link" href="malito:${t.email}">${t.email}</a></p>
            <p class="contact-info">Phone: <a class="contact-link" href="tel:${t.phone}">${t.phone}</a></p>
            <div class="contact-wrap">
                <button type="button" class="delete-contact">Delete</button>
                <button type="button" class="edit-contact">Edit</button>
            </div>
        </li>`).join("")}s=localStorage.contacts?JSON.parse(localStorage.contacts):[],r(),o.addEventListener("click",()=>{!1===i?s.push({firstName:t.value,secondName:e.value,email:n.value,phone:a.value}):(s.splice(i,1,{firstName:t.value,secondName:e.value,email:n.value,phone:a.value}),i=!1,o.textContent="Add"),r(),c.forEach(t=>{t.value=""})}),l.addEventListener("click",t=>{let e=t.target;if(e.classList.contains("delete-contact")){!1!==i&&(i=!1,c.forEach(t=>{t.value=""}),o.textContent="Add");let t=Number(e.parentElement.parentElement.querySelector(".contact-number").textContent)-1;s.splice(t,1),r()}else if(e.classList.contains("edit-contact")){let t=Number(e.parentElement.parentElement.querySelector("p.contact-number").textContent)-1,n=s.find((e,n)=>n===t);c.forEach(t=>{t.value=n[t.id]}),i=t,o.textContent="Save"}});
//# sourceMappingURL=JavaScript9-2.9596217a.js.map
