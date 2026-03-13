let text_field = document.getElementById('item')
let button = document.querySelector('button')
let list = document.querySelector('ul')
let feedback = document.querySelector('.error')

function addItem() {
   let list_item = document.createElement('li')

   if (text_field.value) {
      list_item.textContent = text_field.value
      list.appendChild(list_item)
      feedback.innerHTML = ''
      text_field.innerHTML = '' 
      text_field.focus()
   } else {
      feedback.textContent = 'Nothing entered!'
   }
}
button.addEventListener('click', addItem)