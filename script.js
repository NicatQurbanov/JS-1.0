const name = document.getElementById('name')
const surname = document.getElementById('surname')
const dateOfBirth = document.getElementById('date-of-birth')
const output = document.getElementById('output')
const btn = document.getElementById('btn')
const date = new Date()
const data = [name, surname, dateOfBirth];

btn.addEventListener('click', () => {
  if (name.value && surname.value && dateOfBirth.value) {
    let age = date.getFullYear() - dateOfBirth.value;
    output.innerText = `${name.value} ${surname.value}'s current age is: ${age}`;
    data.forEach(input => input.value = null)
  }})