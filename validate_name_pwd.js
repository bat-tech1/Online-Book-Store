function validateNamePwd() {
    var name = document.getElementById("name").value;
    var pwd = document.getElementById("pwd").value;

    if (name.length < 6) {
        alert("Name must be at least 6 characters");
        return false;
    }

    if (pwd.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }
    return true;
}
