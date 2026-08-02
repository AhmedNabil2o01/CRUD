var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategInput = document.getElementById("productCateg");
var productDescInput = document.getElementById("productDesc");
var productList = [];

var addbtn = document.getElementById("addbtn")
var updatbtn = document.getElementById("updatbtn")

if (localStorage.getItem("list") != null) {
    productList = JSON.parse(localStorage.getItem("list"));
    disdisplayProduct(productList);
}


function AddProduct() {
    product = {
        name: productNameInput.value,
        price: productPriceInput.value,
        categ: productCategInput.value,
        desc: productDescInput.value
    }
    productList.push(product);
    localStorage.setItem("list", JSON.stringify(productList));
    disdisplayProduct(productList);
    clearForm()
}


function clearForm() {
    productNameInput.value = ``;
    productPriceInput.value = ``;
    productCategInput.value = ``;
    productDescInput.value = ``;
}


function disdisplayProduct() {
    var cartona = ``;
    for (var i = 0; i < productList.length; i++) {
        cartona += `
        <tr>
        <td data-label="Product Name">`+ productList[i].name + `</td>
        <td data-label="Product Price">`+ productList[i].price + `</td>
        <td data-label="Product Categ">`+ productList[i].categ + `</td>
        <td data-label="Product Desc">`+ productList[i].desc + `</td>
        <td data-label="Update"><button onclick="setFormForUpdate(${i})" type="button" class="btn btn-outline-info btn-sm"><i class="fa-solid fa-pen"></i> Update</button></td>
        <td data-label="Delete"><button onclick="DeletProduct(${i})" type="button" class="btn btn-outline-danger btn-sm"><i class="fa-solid fa-trash"></i> Delete</button></td>
     </tr> 
        
        `
    }

    document.getElementById("myData").innerHTML = cartona
}

function DeletProduct(x) {
    productList.splice(x, 1);
    localStorage.setItem("list", JSON.stringify(productList));
    disdisplayProduct(productList)

}

function searchProduct(term) {
    var searchval = (term || document.getElementById('searchInput').value).toLowerCase();

    if (searchval === '') {
        disdisplayProduct(productList);
        return;
    }

    var temp = '';
    for (var i = 0; i < productList.length; i++) {
        if (productList[i].name.toLowerCase().includes(searchval) == true) {
            temp += `<tr>
            <td data-label="Product Name">`+ productList[i].name.toLowerCase().replace(searchval, "<span class='bg-info'>" + searchval + "</span>") + `</td>
            <td data-label="Product Price">`+ productList[i].price + `</td>
            <td data-label="Product Categ">`+ productList[i].categ + `</td>
            <td data-label="Product Desc">`+ productList[i].desc + `</td>
            <td data-label="Update"><button onclick="setFormForUpdate(${i})" type="button" class="btn btn-outline-info btn-sm"><i class="fa-solid fa-pen"></i> Update</button></td>
            <td data-label="Delete"><button onclick="DeletProduct(${i})" type="button" class="btn btn-outline-danger btn-sm"><i class="fa-solid fa-trash"></i> Delete</button></td>
    </tr> `
        }
    }
    document.getElementById('myData').innerHTML = temp || `<tr><td colspan="6" class="text-center text-muted py-4">No matching products found.</td></tr>`
}

var productIndex = 0;


function setFormForUpdate(i) {

    productIndex = i
    addbtn.classList.replace('d-block', 'd-none')
    updatbtn.classList.replace('d-none', 'd-block')
 
    productNameInput.value = productList[i].name;
    productPriceInput.value = productList[i].price;
    productCategInput.value = productList[i].categ;
    productDescInput.value = productList[i].desc;
}
function setFormForAddProduct() {

    updatbtn.classList.replace('d-block', 'd-none')
    addbtn.classList.replace('d-none', 'd-block')

    productList[productIndex].name=productNameInput.value;
    productList[productIndex].price=productPriceInput.value;
    productList[productIndex].categ=productCategInput.value;
    productList[productIndex].desc=productDescInput.value;
    localStorage.setItem("list", JSON.stringify(productList));
    disdisplayProduct()

}