let items = JSON.parse(localStorage.getItem("invoiceItems")) || []
let addBtn = document.getElementById("addItem")
let itemList = document.getElementById("itemList")
let subtotalDisplay = document.getElementById("subtotal")
let discountDisplay = document.getElementById("totalDiscount")
let taxDisplay = document.getElementById("tax")
let grandDisplay = document.getElementById("grandTotal")
let resetBtn = document.getElementById("reset")


addBtn.addEventListener("click",function(){

let name = document.getElementById("name").value
let qty = Number(document.getElementById("qty").value)
let price = Number(document.getElementById("price").value)
let discount = Number(document.getElementById("discount").value) || 0

if(name=="" || qty<=0 || price<=0){
alert("Enter valid values")
return
}

let total = qty * price

let discountAmount = total * (discount/100)

let finalTotal = total - discountAmount

items.push({
name:name,
qty:qty,
price:price,
discount:discount,
total:finalTotal,
discountAmount:discountAmount
})

saveData()

displayItems()

clearInputs()

})


function saveData(){

localStorage.setItem("invoiceItems",JSON.stringify(items))

}


function displayItems(){

itemList.innerHTML=""

let subtotal = 0
let totalDiscount = 0

items.forEach((item,index)=>{

subtotal += item.total
totalDiscount += item.discountAmount

let row = `
<tr>

<td>${item.name}</td>
<td>${item.qty}</td>
<td>${item.price}</td>
<td>${item.discount}%</td>
<td>${item.total}</td>

<td>

<button onclick="deleteItem(${index})" style="background-color:red">Delete</button>

</td>

</tr>
`

itemList.innerHTML += row

})

let tax = subtotal * 0.18
let grandTotal = subtotal + tax

subtotalDisplay.innerText = subtotal.toFixed(2)
discountDisplay.innerText = totalDiscount.toFixed(2)

taxDisplay.innerText = tax.toFixed(2)

grandDisplay.innerText = grandTotal.toFixed(2)

}


function deleteItem(index){
items.splice(index,1)

saveData()

displayItems()

}


function clearInputs(){
document.getElementById("name").value=""
document.getElementById("qty").value=""
document.getElementById("price").value=""
document.getElementById("discount").value=""

}

resetBtn.addEventListener("click",function(){
items=[]

localStorage.removeItem("invoiceItems")

displayItems()

})


displayItems()