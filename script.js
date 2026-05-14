const priceInput = document.getElementById("price");
const productInput = document.getElementById("product");
const storeInput = document.getElementById("store");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");
const storeBtn = document.getElementById("storeBtn");
const products = [];

storeBtn.addEventListener("click", function () {
  const productValue = productInput.value;
  const priceValue = priceInput.value;
  const storeValue = storeInput.value;
  products.push({
    product: productValue,
    price: priceValue,
    store: storeValue,
  });

  priceInput.value = "";
  productInput.value = " ";
  storeInput.value = " ";
  result.textContent = "Product stored successfully!";

  console.log(products);
});

searchBtn.addEventListener("click", function () {
  const productValue = productInput.value.trim();
  let filteredProducts;

  if (productValue === "") {
    filteredProducts = products;
  } else {
    filteredProducts = products.filter(
      (product) =>
        product.product.trim().toLowerCase() === productValue.toLowerCase(),
    );
  }

  let cheapest = filteredProducts[0];
  filteredProducts.forEach((product) => {
    if (Number(product.price) < Number(cheapest.price)) {
      cheapest = product;
    }
  });

  result.textContent =
    "Best price for " +
    cheapest.product +
    " " +
    "is" +
    " " +
    "$" +
    cheapest.price +
    " " +
    "at" +
    " " +
    cheapest.store;
});
