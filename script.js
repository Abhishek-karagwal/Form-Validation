function validateForm(){

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let nameError = document.getElementById("nameError");
    let phoneError = document.getElementById("phoneError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");

    let isValid = true;

    // Name validation
    if(name.length < 3){
        nameError.innerText = "Write full name";
        isValid = false;
    } else {
        nameError.innerText = "";
    }

    // Phone validation
    if(!/^[0-9]{10}$/.test(phone)){
        phoneError.innerText = "Enter valid phone (10 digits)";
        isValid = false;
    } else {
        phoneError.innerText = "";
    }

    // Email validation
    if(!/^\S+@\S+\.\S+$/.test(email)){
        emailError.innerText = "Enter valid email";
        isValid = false;
    } else {
        emailError.innerText = "";
    }

    // Message validation
    if(message.length < 10){
        messageError.innerText = "Minimum 10 characters";
        isValid = false;
    } else {
        messageError.innerText = "";
    }

    return isValid;
}