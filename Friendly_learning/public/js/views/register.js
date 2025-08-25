const form = document.getElementById("registerform")

form.addEventListener("submit", function (event) {
    event.preventDefault()

    const username = document.getElementById("username").value.trim()
    const password = document.getElementById("password").value.trim()
    const role = document.getElementById("role").value

    if (!username || !password || !role) {
        alert("Por favor, completa todos los campos.")
        return
    }

    let users = JSON.parse(localStorage.getItem("users")) || []

    const userExists = users.some(user => user.username === username)
    if (userExists) {
        alert("Este nombre de usuario ya está registrado.")
        return
    }

    users.push({ username, password, role })
    localStorage.setItem("users", JSON.stringify(users))
    alert("¡Registro exitoso!")

    // Guardamos al usuario activo y redirigimos
    localStorage.setItem("currentUser", JSON.stringify({ username, role }))
    window.location.href = "dashboard.html"
})

