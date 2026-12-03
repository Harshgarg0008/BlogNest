function showForm() {
  document.getElementById("formSection").style.display = "block"
}

function hideForm() {
  document.getElementById("formSection").style.display = "none"
}

function updateProfile() {
  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const bio = document.getElementById("bio").value
  const photo = document.getElementById("photo").files[0]

  document.getElementById("displayName").textContent = name || "Not set"
  document.getElementById("displayEmail").textContent = email || "Not set"
  document.getElementById("displayBio").textContent = bio || "Not set"

  if (photo) {
    const reader = new FileReader()
    reader.onload = function(e) {
      document.getElementById("displayPic").src = e.target.result
      localStorage.setItem("profilePic", e.target.result)
    }
    reader.readAsDataURL(photo)
  }
  localStorage.setItem("profileName", name)
  localStorage.setItem("profileEmail", email)
  localStorage.setItem("profileBio", bio)

  hideForm()
}

function deleteProfile() {
  document.getElementById("displayName").textContent = "Not set"
  document.getElementById("displayEmail").textContent = "Not set"
  document.getElementById("displayBio").textContent = "Not set"
  document.getElementById("displayPic").src = "https://cdn-icons-png.flaticon.com/512/847/847969.png"

  document.getElementById("name").value = ""
  document.getElementById("email").value = ""
  document.getElementById("bio").value = ""
  document.getElementById("photo").value = ""

  localStorage.clear()
}

window.onload = function() {
  const savedName = localStorage.getItem("profileName")
  const savedEmail = localStorage.getItem("profileEmail")
  const savedBio = localStorage.getItem("profileBio")
  const savedPic = localStorage.getItem("profilePic")

  if (savedName) document.getElementById("displayName").textContent = savedName
  if (savedEmail) document.getElementById("displayEmail").textContent = savedEmail
  if (savedBio) document.getElementById("displayBio").textContent = savedBio
  if (savedPic) document.getElementById("displayPic").src = savedPic
}


  
  

