const form = document.getElementById('emailForm')
const message = document.getElementById('message')


form.addEventListener("submit", (e) => {
  e.preventDefault()
  const email = document.getElementById('email').value;
  if (email.includes('@')){
    message.textContent = "Eamil accepted";
    message.style.color = 'green'
  }
  else{
    message.textContent = "Please, enter valid email"
    message.style.color = 'red'
  }
  
})