function validateEmailPhone() {
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;

    var pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(pattern)) {
        alert("Invalid Email");
        return false;
    }

    if (phone.length != 10 || isNaN(phone)) {
        alert("Phone must be 10 digits");
        return false;
    }
    return true;
}

function validateAll() {
    return validateNamePwd() && validateEmailPhone();
}
