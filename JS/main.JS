var inputName = document.querySelector("input#name")
var inputNumber = document.querySelector("input#number")
var inputEmail = document.querySelector("input#email")
var inputAddress = document.querySelector("input#address")
var inputGroup = document.querySelector("#Group")
var inputNotes = document.querySelector("input#Notes")
var inputFavorite = document.querySelector("input#defaultCheck1")
var inputEmergency = document.querySelector("input#defaultCheck2")
var saveContent   = document.querySelector(".save-content")
var cardsContainer = document.querySelector("#cardsContainer")
var toggleFavorite = document.querySelector("toggleFavorite")
var inputSearch = document.querySelector("input.search")
var currentEditIndex;
var modalElement = document.querySelector("#exampleModal");
var modal = new bootstrap.Modal(modalElement);
var counterElement = document.querySelector(".counter");
var FavoritesElement = document.querySelector("p.Favorites")
var EmergencyElement = document.querySelector("p.Emergency")
var favoritesContainer   = document.querySelector("#favoritesContainer")
var emergencyContainer   = document.querySelector("#emergencyContainer")


// in the start  the Empty contactArr 
var contactArr = [];

// if products exist in localStorage, load them into the array 
if (localStorage.getItem("contactArr") != null)   {
    contactArr = JSON.parse(localStorage.getItem("contactArr"))
    displayContent();
    displayFavorites();
    displayEmergency();
}
    

// Start check all  validate

// create the rgex and the function test
function validateName() {
    var nameRegex = /^[a-zA-Z ]{3,20}$/ 
    return nameRegex.test(inputName.value)

}
// use the function test whit addEventListener (input)
inputName.addEventListener("input", function() {
    if (!validateName()) {
        inputName.classList.add("is-invalid");
        inputName.classList.remove("is-valid");

    }
    else {
        inputName.classList.add("is-valid");
        inputName.classList.remove("is-invalid");
    }

})
function validatePhone() {
    var phoneRegex = /^(002){0,1}01{1,}[0125][0-9]{8}$/ 
return phoneRegex.test(inputNumber.value)
}
inputNumber.addEventListener("input", function() {
    if (!validatePhone()) {
        inputNumber.classList.add("is-invalid");
        inputNumber.classList.remove("is-valid");

    }
    else {
        inputNumber.classList.add("is-valid");
        inputNumber.classList.remove("is-invalid");
    }

})
function validateEmail() {
    var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return emailRegex.test(inputEmail.value)
}
inputEmail.addEventListener("input", function() {
    if (!validateEmail()) {
        inputEmail.classList.add("is-invalid");
        inputEmail.classList.remove("is-valid");

    }
    else {
        inputEmail.classList.add("is-valid");
        inputEmail.classList.remove("is-invalid");
    }

})

// End check all  validate

saveContent.addEventListener("click", function() {

  
  // Start check all  validate
    if(!validateName() )  {
        inputName.classList.add("is-invalid");
        inputName.classList.remove("is-valid")
        
    }
    else {
        inputName.classList.add("is-valid")
        inputName.classList.remove("is-invalid");
    }
    
    if(!validatePhone())  {
        inputNumber.classList.add("is-invalid");
        inputNumber.classList.remove("is-valid")
    }
    
    else  {
        inputNumber.classList.add("is-valid")
        inputNumber.classList.remove("is-invalid");
    }
    
    if(!validateEmail() )  {

        inputEmail.classList.add("is-invalid");
        inputEmail.classList.remove("is-valid");
    }
    
    else  {
        inputEmail.classList.add("is-valid")
        inputEmail.classList.remove("is-invalid");

    }
// End check all  validate

    if(validateName() && validatePhone() ) {
    // Create object contact
    var contact = {
        name: inputName.value,
        number: inputNumber.value,
        email: inputEmail.value,
        address: inputAddress.value,
        group: inputGroup.value,
        notes: inputNotes.value,
        favorite: inputFavorite.checked,
        emergency: inputEmergency.checked,
    }
    // add object inside to the contactArr
      if (currentEditIndex == null) {
          contactArr.push(contact);
        Swal.fire({
        title: "Accept!",
        text: "Contact saved successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
})
      }

    else {
        contactArr[currentEditIndex] = contact;
        Swal.fire({
        title: "Contact Updated!",
        text: "The contact has been updated successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
    });
          currentEditIndex = null;
    }

      // add object inside to the  localStorage
      localStorage.setItem("contactArr", JSON.stringify(contactArr) )
     // display function 
      displayContent()
      // close model
      modal.hide()
      // show Alert  is say acc

  }



    else {
        if(!validateName()) {
            Swal.fire({
            icon: "error",
            title: "Missing Name",
            text: "Please enter a name for the contact!"
          });
        }
        else if (!validatePhone()) {
            Swal.fire({
            icon: "error",
            title: "Missing Phone",
            text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)"

          });
        }

    
    }
})
  
function displayContent() {
    var cards = "";
    var favorite = 0;
    var emergency = 0;

    for(var i = 0; i < contactArr.length ; i++) {
    // Generate dynamic content for the current contact
          var initials = createInitials(contactArr[i].name) 
          var emailSection = createEmailSection(contactArr[i].email)
          var mailbutton = createEmailButton(contactArr[i].email)
          var addressSection = createAddressSection(contactArr[i].address)
          var groupSection = createGroupSection(contactArr[i].group)
          var EmergencySection = createEmergencySection(contactArr[i].emergency)
          var favoriteSection  = createFavoriteSection(contactArr[i].favorite)
          
      //=====================================================================
          if(contactArr[i].name.toLowerCase().includes(inputSearch.value.toLowerCase()) || contactArr[i].number.toLowerCase().includes(inputSearch.value.toLowerCase()) ||  contactArr[i].email.toLowerCase().includes(inputSearch.value.toLowerCase()) ) {
          cards+=  `
              
            <div class="col-md-6">
                      <div class="card p-3 rounded-4">
                        <div class="d-flex gap-2">
                          <div
                            class="w-40px h-40px bg-main-blue text-white d-flex justify-content-center align-items-center rounded flex-shrink-0 position-relative"
                          >
                            ${initials}
                            ${favoriteSection}
                          </div>
                          <div class="d-flex flex-column justify-content-center  gap-1">
                            <h3 class="text-black fs-5 m-0">${contactArr[i].name}</h3>
                            <div class="d-flex align-items-start gap-1 justify-content-start">
                              <div
                                class="holder-phone w-15px h-15px d-flex align-items-center justify-content-center rounded-2"
                              >
                                <i class="fa-solid fa-phone fs-5px"></i>
                              </div>
                              <p class="m-0">${contactArr[i].number}</p>
                            </div>
                          </div>
                        </div>
                        ${emailSection}
                        ${addressSection}

                        <div class="d-flex gap-3 mt-2">
                          ${groupSection}
                          ${EmergencySection}
                          </div>

                        <div class="d-flex justify-content-between">
                          <div class="d-flex gap-3">
                            <div
                              class="holder-phone w-30px h-30px d-flex align-items-center justify-content-center rounded-2 cursor-pointer"
                            >
                              <i class="fa-solid fa-phone"></i>
                            </div>
                            ${mailbutton}
                            
                          </div>
                          <div class="d-flex gap-3">
                            <div
                              class="holder-star w-30px h-30px d-flex align-items-center justify-content-center rounded-2 cursor-pointer  " 
                              data-index = "${i}"
                            >
                                
                              <i
                                class="toggleFavorite fa-solid fa-star ${contactArr[i].favorite ? 'text-warning' : 'text-secondary'}"
                              ></i>
                            </div>
                            <div
                              class="holder-heart w-30px h-30px d-flex align-items-center justify-content-center rounded-2 cursor-pointer"
                              data-index = "${i}"
                            >
                              <i
                                class="fa-solid fa-heart-crack fa-rotate-by ${contactArr[i].emergency ? 'text-danger' : 'text-secondary'} "
                              ></i>
                            </div>
                            <div
                              class="holder-pen w-30px h-30px d-flex align-items-center justify-content-center rounded-2 cursor-pointer"
                              data-index = "${i}"
                            >
                              <i class="fa-solid fa-pen text-secondary"></i>
                            </div>
                            <div
                              class="holder-trash w-30px h-30px d-flex align-items-center justify-content-center rounded-2 cursor-pointer"
                              data-index = "${i}"
                            >
                              <i class="fa-solid fa-trash text-secondary"></i>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    `
                    if(contactArr[i].favorite) {
                      favorite += 1 ;
                    }
                    if(contactArr[i].emergency) {
                      emergency += 1 ;
                    }
    }

  }
  
          
                    
      cardsContainer.innerHTML = cards ;

      counterElement.innerHTML = contactArr.length;

      FavoritesElement.innerHTML = favorite;

      EmergencyElement.innerHTML = emergency;

        var stars = document.querySelectorAll(".holder-star");

        var hearts = document.querySelectorAll(".holder-heart");

        var holderTrash = document.querySelectorAll(".holder-trash");

        for (var i = 0; i < stars.length; i++) {
        
          stars[i].addEventListener("click", function(){

            var index =   this.dataset.index;

          contactArr[index].favorite = !contactArr[index].favorite;

          localStorage.setItem("contactArr", JSON.stringify(contactArr));

            displayContent();
            displayFavorites();
            displayEmergency();

            
          }) 
      

        }
  
        for (var j = 0; j < hearts.length; j++) {
        
          hearts[j].addEventListener("click", function(){

            var index =   this.dataset.index;

            contactArr[index].emergency = !contactArr[index].emergency;

          localStorage.setItem("contactArr", JSON.stringify(contactArr));

            displayContent();
            displayFavorites();
            displayEmergency();

          }) 
    

        }
      
        for (var i = 0; i < holderTrash.length; i++) {
          holderTrash[i].addEventListener("click", function(){
          var currentIndex = this.dataset.index;
          deletContact(currentIndex)
          displayFavorites() ;
          displayEmergency();

        })


      }

  
  }
function displayFavorites() {

    var favoriteCards = "";

    for (var i = 0; i < contactArr.length; i++) {

        if (contactArr[i].favorite) {

            var initials = createInitials(contactArr[i].name);

            favoriteCards += `
                <div class="content d-flex p-3 justify-content-between">
                    <div class="d-flex align-items-center gap-2">

                        <div
                            class="First-char w-30px h-30px d-flex justify-content-center align-items-center rounded-2 text-white fw-bold">
                            ${initials}
                        </div>

                        <div class="d-flex flex-column">
                            <p class="m-0 text-black">${contactArr[i].name}</p>
                            <p class="m-0 text-secondary">${contactArr[i].number}</p>
                        </div>

                    </div>

                    <div
                        class="holder-phone w-30px h-30px d-flex justify-content-center align-items-center rounded-2">
                        <i class="fa-solid fa-phone"></i>
                    </div>
                </div>
            `;
        }
    }


    if (favoriteCards === "") {

        favoritesContainer.innerHTML = `
            <div class="d-flex align-items-center justify-content-center text-secondary p-4">
                No favorites yet
            </div>
        `;

    } else {

        favoritesContainer.innerHTML = favoriteCards;

    }
}
function displayEmergency() { 

    var EmergencyCards = "";

    for (var i = 0; i < contactArr.length; i++) {
      
        if (contactArr[i].emergency) {

            var initials = createInitials(contactArr[i].name);

            EmergencyCards += `
                <div class="content d-flex p-3 justify-content-between">
                <div class="d-flex align-items-center gap-2">
                  <div
                    class="First-char w-30px h-30px d-flex align-items-center justify-content-center rounded-2 text-white fw-bold"
                  >
                    ${initials}
                  </div>
                  <div class="d-flex flex-column">
                    <p class="m-0 text-black">${contactArr[i].name}</p>
                    <p class="m-0 text-secondary">${contactArr[i].number}</p>
                  </div>
                </div>
                <div
                  class="holder-phone w-30px h-30px d-flex align-items-center justify-content-center rounded-2"
                >
                  <i class="fa-solid fa-phone"></i>
                </div>
              </div>
            `;
        }
    }


    if (EmergencyCards === "") {

        emergencyContainer.innerHTML = `
            <div class="d-flex align-items-center justify-content-center text-secondary p-4">
            No emergency contacts  
            </div>          
            `;

    } else {

        emergencyContainer.innerHTML = EmergencyCards;

    }
}
            
function createEmailSection(email) {
    if(email){
      return `
      
      <div class="d-flex align-items-center gap-3 mt-2">
                    <div
                      class="gmail holder-phone w-15px h-15px d-flex align-items-center justify-content-center rounded-2"
                    >
                      <i class="fa-solid fa-envelope fs-5px"></i>
                    </div>
                    <p class="m-0 text-secondary">${email}</p>
                  </div>
      
      
      
      `
    }
    return "";
} 
function createEmailButton(email) {
    if(email){
      return `
      <div
          class="holder-envelope w-30px h-30px d-flex align-items-center justify-content-center rounded-2 cursor-pointer"
          >
          <i class="fa-solid fa-envelope"></i>
      </div>
      `
      
      
      
    }
        return "";

} 
function createAddressSection (address) {

  if(address){

    return `
     <div class="d-flex align-items-center gap-3 mt-2">
                    <div
                      class="location holder-phone w-15px h-15px d-flex align-items-center justify-content-center rounded-2"
                    >
                      <i class="fa-solid fa-location-dot fs-5px"></i>
                    </div>
                    <p class="m-0 text-secondary">${address}</p>
                  </div>
    
                  `
    }
    
     return "";
    
}

function createInitials(name) {

  
        // craete the  words variable than after transform to array Ahmed Sayed 
        var words = name.split("") 
        //  I create the  initials variable for  char save it 
        var initials = ""; 
        // check how many words in the words
        if (words.length == 1) 
          initials = words[0].charAt(0) 
        else 
          initials = (words[0].charAt(0) + words[1].charAt(0))

    return initials;
}

function createGroupSection(group) {

if(group && group !== "Select a Group"){
return `

<p class="group p-1 rounded-2">${group}</p>
    
    `

  }
  return "";
}

function createEmergencySection(emergency) {

if(emergency){
return `

      <p
      class="contact-list d-flex justify-content-center align-items-center p-2 rounded-2"
    >
      <i class="fa-solid fa-heart-crack heart"></i>Emergency
    </p>    
    `

  }
  return "";
}
  
function createFavoriteSection(favorite) {

  if(favorite){
    return `
    <span
      class="holder-start w-15px h-15px  fs-10px d-flex justify-content-center align-items-center  orange-icon p-1 rounded-5 position-absolute "
        ><i class="fa-regular fa-star"></i
        ></span>
    
    
    `
  }
  return "";
}

function deletContact(index) {

    Swal.fire({
        title: "Delete Contact?",

        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {

            contactArr.splice(index, 1);

            localStorage.setItem("contactArr", JSON.stringify(contactArr));

            displayContent();

            Swal.fire({
                title: "Deleted!",
                text: "Contact deleted successfully.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            });

        }

    });

}

function editContact(index) {
  // Saves the index
  currentEditIndex = index ;

  // Fills the inputs. 
  inputName.value   =  contactArr[index].name; 
  inputNumber.value =  contactArr[index].number;
  inputEmail.value  =   contactArr[index].email;
  inputAddress.value =   contactArr[index].address;
  inputGroup.value =  contactArr[index].group;
  inputNotes.value =  contactArr[index].notes;
  inputFavorite.checked =  contactArr[index].favorite;
  inputEmergency.checked  = contactArr[index].emergency;

  // Opens the modal.
      modal.show()

}

cardsContainer.addEventListener("click" , function(e){
          var pen = e.target.closest(".holder-pen");

          if (pen) {
              var index = pen.dataset.index;
              editContact(index);
              }
          
      }

    )

inputSearch.addEventListener("input", function() {
  displayContent();
})
    

















    






  
      

          

            
    
    



    





