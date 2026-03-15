

function login(){

    let user = document.getElementById("username").value
    let pass = document.getElementById("password").value
    let error = document.getElementById("error")

    if(user === "" || pass === ""){
        error.innerText = "Account dan Password harus diisi"
        return
    }

    // contoh login sederhana
    if(user === "admin" && pass === "1234"){
        alert("Login berhasil")
        window.location.href = "dashboard.html"
    }else{
        error.innerText = "Account atau Password salah"
    }

}

