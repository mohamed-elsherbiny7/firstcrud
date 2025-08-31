var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCatInput = document.getElementById("productCat");
var productDescInput = document.getElementById("productDesc");
var productImageInput = document.getElementById("productImage");
var searchInput = document.getElementById("Search");
var btnAdd = document.getElementById("btnAdd");
var btnUpdate = document.getElementById("btnUpdate");

var productContainer;

if (localStorage.getItem("products") == null) {
  productContainer = [];
} else {
  productContainer = JSON.parse(localStorage.getItem("products"));
  display();
}

function addProduct() {
  if (
    validateInput(productNameInput) &&
    validateInput(productPriceInput) &&
    validateInput(productCatInput) &&
    validateInput(productDescInput) &&
    validateInput(productImageInput)
  ) {
    var product = {
      code: productNameInput.value,
      price: Number(productPriceInput.value),
      cat: productCatInput.value,
      desc: productDescInput.value,
      image: productImageInput.files[0]?.name
        ? `image/${productImageInput.files[0]?.name}`
        : "image/placeholder.webp",
    };
    productContainer.push(product);
    console.log(productContainer);
    localStorage.setItem("products", JSON.stringify(productContainer));
    display();
    clearForm();
  } else {
    console.log("no");
  }
}

function clearForm() {
  productNameInput.value = null;
  productPriceInput.value = null;
  productCatInput.value = null;
  productDescInput.value = null;
  productImageInput.value = null;

  productNameInput.classList.remove("is-valid");
  productPriceInput.classList.remove("is-valid");
  productCatInput.classList.remove("is-valid");
  productDescInput.classList.remove("is-valid");
  productImageInput.classList.remove("is-valid");
}

function display() {
  var cartona = ``;
  for (var i = 0; i < productContainer.length; i++) {
    cartona += ` <div class="col-sm-6 col-md-3">
          <div class="inner text-center">
            <img src="${productContainer[i].image} " class="w-100" alt="phone" />
            <h3 class="h4">${productContainer[i].code}</h3>
            <p class="text-white fw-bold">
            ${productContainer[i].desc}
            </p>
            <h4 class="h5"><span class="fw-bold">product Price:</span> ${productContainer[i].price}</h4>
            <h4 class="h5"><span class="fw-bold">product Cat:</span>${productContainer[i].cat}</h4>
    <button onclick="deleteProduct(${i})"  class="btn btn-outline-danger w-100">Delet product <i class="fa-solid fa-trash-can"></i></button>
    <button onclick="setUpdate(${i})" class="btn btn-outline-warning w-100 mt-2">Update product<i class="fa-solid fa-pen"></i></button>


          </div>
        </div>`;
  }
  document.getElementById("rowData").innerHTML = cartona;
}

function deleteProduct(index) {
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success mx-3",
      cancelButton: "btn btn-danger",
    },
    buttonsStyling: false,
  });
  swalWithBootstrapButtons
    .fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true,
    })
    .then((result) => {
      if (result.isConfirmed) {
        productContainer.splice(index, 1);
        display();
        localStorage.setItem("products", JSON.stringify(productContainer));
        console.log(productContainer);
        swalWithBootstrapButtons.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      } else if (
        /* Read more about handling dismissals below */
        result.dismiss === Swal.DismissReason.cancel
      ) {
        swalWithBootstrapButtons.fire({
          title: "Cancelled",
          text: "Your imaginary file is safe :)",
          icon: "error",
        });
      }
    });
}

function searchproduct() {
  var cartona = ``;
  var term = searchInput.value;
  for (var i = 0; i < productContainer.length; i++) {
    if (productContainer[i].code.toLowerCase().includes(term.toLowerCase())) {
      cartona += ` <div class="col-sm-6 col-md-3">
          <div class="inner text-center">
            <img src="${productContainer[i].image} " class="w-100" alt="phone" />
            <h3 class="h4">${productContainer[i].code}</h3>
            <p class="text-white fw-bold">
            ${productContainer[i].desc}
            </p>
            <h4 class="h5"><span class="fw-bold">product Price:</span> ${productContainer[i].price}</h4>
            <h4 class="h5"><span class="fw-bold">product Cat:</span>${productContainer[i].cat}</h4>
    <button onclick="deleteProduct(${i})"  class="btn btn-outline-danger w-100">Delet product <i class="fa-solid fa-trash-can"></i></button>
        <button onclick="setUpdate(${i})" class="btn btn-outline-warning w-100 mt-2">Update product<i class="fa-solid fa-pen"></i></button>
    
          </div>
        </div>`;
    }
  }
  document.getElementById("rowData").innerHTML = cartona;
}
var updatedIndex;

function setUpdate(i) {
  updatedIndex = i;

  productNameInput.value = productContainer[i].code;
  productPriceInput.value = productContainer[i].price;
  productCatInput.value = productContainer[i].cat;
  productDescInput.value = productContainer[i].desc;
  productImageInput.value = null;
  btnAdd.classList.add("d-none");
  btnUpdate.classList.remove("d-none");
}

function updateProduct() {
  if (
    validateInput(productNameInput) &&
    validateInput(productPriceInput) &&
    validateInput(productCatInput) &&
    validateInput(productDescInput) &&
    validateInput(productImageInput)
  ) {
    productContainer[updatedIndex].code = productNameInput.value;
    productContainer[updatedIndex].price = productPriceInput.value;
    productContainer[updatedIndex].cat = productCatInput.value;
    productContainer[updatedIndex].desc = productDescInput.value;
    productContainer[updatedIndex].image = productImageInput.files[0]?.name
      ? `image/${productImageInput.files[0]?.name}`
      : productContainer[updatedIndex].image;
    localStorage.setItem("products", JSON.stringify(productContainer));
    btnAdd.classList.remove("d-none");
    btnUpdate.classList.add("d-none");
    display();
    clearForm();
  } else {
    console.log("no");
  }
}

function validateInput(element) {
  var regex = {
    productName: /^[A-Z][a-z]{3,8}$/,
    productPrice: /^[1-9][0-9][0-9]$/,
    productCat: /^(Tv|Screen|Laptop|Mobile)$/,
    productDesc: /^.{3,20}$/,
    productImage: /^.{1,}\.(jpg)$/,
  };

  if (regex[element.id].test(element.value)) {
    console.log("match");
    element.classList.remove("is-invalid");
    element.classList.add("is-valid");
    return true;
  } else {
    console.log("no match");
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
    return false;
  }
}
