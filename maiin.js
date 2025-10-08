function getProduct() {
  axios
    .get("https://q8gx6t-8088.csb.app/posts")
    .then((response) => {
      console.log("Dữ liệu người dùng:", response.data);
      let content = "";
      for (let i = 0; i < response.data.length; i++) {
        content += `
      <div class="item">  
      <img src="${response.data[i].img}" alt="">
        <h3>${response.data[i].name}</h3>
        <p>${response.data[i].price}</p>
        <p>${response.data[i].discount}</p>
        <p>${response.data[i].chip}</p>
        <p>${response.data[i].ram}</p>
        <button onclick ="deleteitem(${response.data[i].id})">Xóa sản phẩm</button>
        </div>`;
      }
      document.querySelector(".content").innerHTML = content;
    })
    .catch((error) => {
      console.error("Lỗi:", error);
    });
}
function deleteitem(id) {
  axios
    .delete(`https://q8gx6t-8088.csb.app/posts/${id}`)
    .then((response) => {
      getProduct();
    })
    .catch((error) => {
      console.error("Lỗi khi xóa:", error);
    });
}
getProduct();
function addProduct() {
  console.log(1);
  let id = document.querySelector("#id").value;
  let img = document.querySelector("#img").value;
  let name = document.querySelector("#name").value;
  let price = document.querySelector("#price").value;
  let discount = document.querySelector("#discount").value;
  let chip = document.querySelector("#chip").value;
  let sizeScreen = document.querySelector("#sizeScreen").value;
  let ram = document.querySelector("#ram").value;
  let rom = document.querySelector("#rom").value;
  let newProduct = {
    id,
    img,
    name,
    price,
    discount,
    chip,
    sizeScreen,
    ram,
    rom,
  };
  console.log(newProduct);

  axios
    .post("https://q8gx6t-8088.csb.app/posts", newProduct)
    .then((response) => {
      getProduct();
      document.querySelector("#id").value = "";
      document.querySelector("#img").value = "";
      document.querySelector("#name").value = "";
      document.querySelector("#price").value = "";
      document.querySelector("#discount").value = "";
      document.querySelector("#chip").value = "";
      document.querySelector("#sizeScreen").value = "";
      document.querySelector("#ram").value = "";
      document.querySelector("#rom").value = "";
      console.log("Kết quả tạo bài viết:", response.data);
    })
    .catch((error) => {
      console.error("Lỗi:", error);
    });
}
