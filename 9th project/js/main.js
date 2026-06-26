
var addContact=document.getElementById("addContactBtn");
var addNewContact=document.querySelector(".add-new-contact");
var cancelBtn=document.getElementById("cancelBtn");
var saveContactBtn=document.getElementById("saveContactBtn");
var inputName=document.getElementById("inputName");
var inputPhoneNumber=document.getElementById("inputPhoneNumber");
var inputEmail=document.getElementById("inputEmail");
var inputAddress=document.getElementById("inputAddress");
var inputGroup=document.getElementById("inputGroup");
var outputTotal=document.getElementById("outputTotal");
var outputFavorite=document.getElementById("outputFavorite");
var outputEmergency=document.getElementById("outputEmergency");
var emergencyContacts=document.getElementById("emergencyContacts");
var favoriteContacts=document.getElementById("favoriteContacts");
var allContacts=[];
if(localStorage.getItem("contacts")!=null){
    allContacts=JSON.parse(localStorage.getItem("contacts"));
    displayAllContacts();
    counters();
}
var changePhotoBtn=document.getElementById("changePhotoBtn");
var inputImg=document.getElementById("inputImg");
var contactImg=document.getElementById("contactImg");
var iconBg=document.querySelector(".icon-bg");
var faXmark=document.querySelector(".fa-xmark");
var phoneError=document.getElementById("phoneError");
var addedContact=document.getElementById("addedContact");
var updateBtn=false;
let currentIndex;
var inputSearch=document.getElementById("inputSearch");
var favoriteCheck=document.getElementById("favoriteCheck");
var emergencyCheck=document.getElementById("emergencyCheck");



addContact.addEventListener("click",function(){
      addNewContact.style.display="flex";
})
cancelBtn.addEventListener("click",function(){
     addNewContact.style.display="none";
     clearForm();
     updateBtn=false;
saveContactBtn.innerHTML="save contact";
})
faXmark.addEventListener("click",function(){
    addNewContact.style.display="none";
    clearForm();
    updateBtn=false;
saveContactBtn.innerHTML="save contact";
})
inputPhoneNumber.addEventListener("input",function(){
    var egyptianRgex=/^01[0125][0-9]{8}$/;
    if(egyptianRgex.test(inputPhoneNumber.value))
    {
       phoneError.classList.add("d-none");
    }
   
    else {
        phoneError.classList.remove("d-none");
    }
});
saveContactBtn.addEventListener("click",function(){
    if(inputName.value==""){Swal.fire({
        icon:"error",
        title:"missing",
        text:"please enter aname of the contact"
    });
return;}
else if(inputPhoneNumber.value==""){Swal.fire({
        icon:"error",
        title:"missing phone",
        text:"Please enter a phone number!"
    });
}
else{
    Swal.fire({
        icon:"success",
        title:"contact saved",
        text:"done"
    });
   var contact={
        name:inputName.value,
        PhoneNumber:inputPhoneNumber.value,
        email:inputEmail.value,
        address:inputAddress.value,
        group:inputGroup.value,
        img:contactImg.src,
        favorite:favoriteCheck.checked,
        emergency:emergencyCheck.checked,

    }
if(updateBtn){
allContacts[currentIndex]=contact;
 Swal.fire({
        icon:"success",
        title:"contact UPDATED",
        text:"done"
    })
saveContactBtn.innerHTML="save contact";

updateBtn=false;
}else{
    allContacts.push(contact);
      Swal.fire({
        icon:"success",
        title:"contact saved",
        text:"done"
    })
}}

    
   
    localStorage.setItem("contacts",JSON.stringify(allContacts));
    console.log(allContacts);
    displayAllContacts();
    counters();
    clearForm();
})
changePhotoBtn.addEventListener("click",function(){
    inputImg.click();
   
})
inputImg.addEventListener("change",function(){
contactImg.src=URL.createObjectURL(inputImg.files[0]);
contactImg.hidden=false;
iconBg.style.display="none";
})
function displayAllContacts(){
   
    var cartona='';
    for(var i=0;i<allContacts.length;i++){
        cartona+=`
          <div class="col-md-6 mb-3 mt-3">
    <div class="contact-card p-3">
   <div class="d-flex align-items-center"><div class="bg-primary img-container"><img src="${allContacts[i].img}" class=" w-100"></div>
  <div class="ms-3"><h5>${allContacts[i].name}</h5><p><i class="fa-solid fa-phone"></i>${allContacts[i].PhoneNumber}</p></div></div>
  <div class="ms-3"><p><i class="fa-solid fa-envelope"></i>${allContacts[i].email}</p></div>
  <div class="line mb-2 mt-2"></div>

  <div class="d-flex icons bg-black-50">
    <div class="text-success bg-success-subtle p-2 rounded-2"><i class="fa-solid fa-phone"></i></div>
    <div class="text-secondary">
      <i class="fa-solid fa-star me-2 ${allContacts[i].favorite?"text-warning bg-warning-subtle":""}" onclick="changeFavorite(${i})"></i>
      <i class="fa-solid fa-heart-pulse me-2 ${allContacts[i].emergency?"text-danger bg-danger-subtle ":""}" onclick="changeEmergency(${i})"></i>
      <i class="fa-solid fa-pen me-2" onclick="updateContact(${i})"></i>
      <i class="fa-solid fa-trash me-2" onclick="deleteContact(${i})"></i>
    </div>
 
  </div> 
</div>
</div>

        `
    }
    document.getElementById("addedContact").innerHTML=cartona;
}
displayAllContacts();
counters();
function clearForm(){
    inputAddress.value="";
    inputEmail.value="";
    inputGroup.value="";
    contactImg.src="";
    inputName.value="";
    inputPhoneNumber.value="";
    addNewContact.style.display="none";
    favoriteCheck.checked=false;
    emergencyCheck.checked=false;

}
function deleteContact(index){
    console.log(index)
    allContacts.splice(index,1);
    localStorage.setItem("contacts",JSON.stringify(allContacts));
    displayAllContacts();
    counters();
    swal.fire({
        icon:"success",
        title:"deleted",
        text:"contact deleted successfully"
    });
}
function updateContact(index){
     currentIndex=index;
     updateBtn=true;
    addNewContact.style.display="flex";
inputName.value=allContacts[currentIndex].name;
inputPhoneNumber.value=allContacts[currentIndex].PhoneNumber;
contactImg.src=allContacts[currentIndex].img;
inputGroup.value=allContacts[currentIndex].group;
inputEmail.value=allContacts[currentIndex].email;
inputAddress.value=allContacts[currentIndex].address;
favoriteCheck.checked=allContacts[index].favorite;
emergencyCheck.checked=allContacts[index].emergency;
saveContactBtn.innerHTML="Update"



 
}
inputSearch.addEventListener("input",function(){
 search(inputSearch.value);
})
function search(term){
    var cartona="";
    for(var i=0;i<allContacts.length;i++){
        if(allContacts[i].name.toLowerCase().includes(term.toLowerCase())||allContacts[i].PhoneNumber.includes(term)||allContacts[i].email.toLowerCase().includes(term.toLowerCase())){
              cartona+=`
               <div class="col-md-6 mb-3 mt-3">
    <div class="contact-card p-3">
   <div class="d-flex align-items-center"><img src="${allContacts[i].img}" class="img-container">
  <div class="ms-3"><h5>${allContacts[i].name}</h5><p><i class="fa-solid fa-phone"></i>${allContacts[i].PhoneNumber}</p></div></div>
  <div class="ms-3"><p><i class="fa-solid fa-envelope"></i>${allContacts[i].email}</p></div>
  <div class="line mb-2 mt-2"></div>

  <div class="d-flex icons bg-black-50">
    <div class="text-success bg-success-subtle p-2 rounded-2"><i class="fa-solid fa-phone"></i></div>
    <div class="text-secondary">
      <i class="fa-solid fa-star me-2 ${allContacts[i].favorite?"text-warning bg-warning-subtle ":""}" onclick="changeFavorite(${i})"></i>
      <i class="fa-solid fa-heart-pulse me-2 ${allContacts[i].emergency?"text-danger bg-danger-subtle":""}" onclick="changeEmergency(${i})"></i>
      <i class="fa-solid fa-pen me-2" onclick="updateContact(${i})"></i>
      <i class="fa-solid fa-trash me-2" onclick="deleteContact(${i})"></i>
    </div>
 
  </div> 
</div>
</div>
              `
        }
    }
    addedContact.innerHTML=cartona;
}
function changeFavorite(index){
allContacts[index].favorite=!allContacts[index].favorite;
localStorage.setItem("contacts",JSON.stringify(allContacts));
displayAllContacts();
counters();
}
function changeEmergency(index){
allContacts[index].emergency=!allContacts[index].emergency;
localStorage.setItem("contacts",JSON.stringify(allContacts));
displayAllContacts();
counters();
}
function counters(){

   
    var favoriteCounter=0;
    var emergencyCounter=0;
    for(var i=0;i<allContacts.length;i++){
        if(allContacts[i].favorite){
            favoriteCounter++;
            
        }
       
    }
    for(var i=0;i<allContacts.length;i++){
        if(allContacts[i].emergency){
            emergencyCounter++;
            
        }
       
    }
    console.log(favoriteCounter);
    console.log(emergencyCounter);
    console.log(outputTotal)
    outputTotal.innerHTML=allContacts.length;
    outputFavorite.innerHTML=favoriteCounter;
    outputEmergency.innerHTML=emergencyCounter;
      
    }
    counters();

    function favoriteList(){
        var cartona="";
        for(var i=0;i<allContacts.length;i++){
            if(allContacts[i].favorite){
                cartona+=`
                 <div class="d-flex align-items-center mb-3 mt-3 justify-content-center ">
    
<img src="${allContacts[i].img}" class="img-list">
  <div class="ms-3 "><h5>${allContacts[i].name}</h5><p>${allContacts[i].PhoneNumber}</p></div>
 
  

 
    <div class="text-success bg-success-subtle p-2 rounded-2"><i class="fa-solid fa-phone"></i></div>
   
   
 
  </div> 
</div>
</div>
                `
            }
        }
    favoriteContacts.innerHTML=cartona;
    }
    favoriteList();

     function emergencyList(){
        var cartona="";
        for(var i=0;i<allContacts.length;i++){
            if(allContacts[i].emergency){
                cartona+=`
                 <div class="d-flex align-items-center mb-3 mt-3 justify-content-around ">
    
<img src="${allContacts[i].img}" class="img-list">
  <div class="ms-3 "><h5>${allContacts[i].name}</h5><p>${allContacts[i].PhoneNumber}</p></div>
 
  

 
    <div class="text-success bg-success-subtle p-2 rounded-2"><i class="fa-solid fa-phone "></i></div>
   
   
 
  </div> 
</div>
</div>
                `
            }
        }
    emergencyContacts.innerHTML=cartona;
    }
    emergencyList();
  

