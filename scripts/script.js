function getDataFromDB() {
    var prodcuts = {
        "products": [
          {
            "id": 1,
            "name": "Baklava",
            "description": "A rich, sweet dessert made of layers of filo pastry filled with chopped nuts and sweetened with syrup.",
            "price": 8.99,
            "image": "../assets/images/photos/1.jpg"
          },
          {
            "id": 2,
            "name": "Tiramisu",
            "description": "An Italian dessert made of coffee-soaked ladyfingers layered with mascarpone cheese and dusted with cocoa.",
            "price": 7.50,
            "image": "../assets/images/photos/2.jpg"
          },
          {
            "id": 3,
            "name": "Cheesecake",
            "description": "A creamy dessert made with a crust of crushed biscuits and a filling of cream cheese, sugar, and eggs.",
            "price": 9.25,
            "image": "../assets/images/photos/3.jpg"
          },
          {
            "id": 4,
            "name": "Macaron",
            "description": "A delicate French cookie made with almond flour, egg whites, and sugar, filled with ganache or buttercream.",
            "price": 2.50,
            "image": "../assets/images/photos/4.jpg"
          },
          {
            "id": 5,
            "name": "Chocolate Mousse",
            "description": "A light and airy dessert made with whipped cream, chocolate, and eggs.",
            "price": 6.75,
            "image": "../assets/images/photos/5.jpg"
          },
          {
            "id": 6,
            "name": "Panna Cotta",
            "description": "An Italian dessert made with sweetened cream thickened with gelatin and flavored with vanilla.",
            "price": 5.99,
            "image": "../assets/images/photos/6.jpg"
          },
          {
            "id": 7,
            "name": "Red Velvet Cake",
            "description": "A moist, velvety cake with a distinctive red color, topped with cream cheese frosting.",
            "price": 12.00,
            "image": "../assets/images/photos/7.jpg"
          },
          {
            "id": 8,
            "name": "Creme Brulee",
            "description": "A classic French dessert consisting of rich custard topped with a layer of hard caramelized sugar.",
            "price": 6.50,
            "image": "../assets/images/photos/8.jpg"
          },
          {
            "id": 9,
            "name": "Eclair",
            "description": "A long, thin pastry filled with cream and topped with chocolate icing.",
            "price": 3.75,
            "image": "../assets/images/photos/9.jpg"
          },
          {
            "id": 10,
            "name": "Cannoli",
            "description": "An Italian pastry consisting of a tube-shaped shell filled with sweet ricotta cheese.",
            "price": 4.25,
            "image": "../assets/images/photos/10.jpg"
          },
          {
            "id": 11,
            "name": "Donut",
            "description": "A fried dough pastry, often ring-shaped, topped with glaze, sugar, or sprinkles.",
            "price": 1.99,
            "image": "../assets/images/photos/11.jpg"
          },
          {
            "id": 12,
            "name": "Brownie",
            "description": "A dense, chocolatey baked dessert, often containing nuts or chocolate chips.",
            "price": 3.50,
            "image": "../assets/images/photos/12.jpg"
          },
          {
            "id": 13,
            "name": "Cupcake",
            "description": "A small cake baked in a cup-shaped foil or paper container, often topped with frosting.",
            "price": 2.99,
            "image": "../assets/images/photos/13.jpg"
          },
          {
            "id": 14,
            "name": "Pumpkin Pie",
            "description": "A spiced pumpkin-based custard baked in a pie crust, often served during Thanksgiving.",
            "price": 10.50,
            "image": "../assets/images/photos/14.jpg"
          },
          {
            "id": 15,
            "name": "Apple Pie",
            "description": "A classic American dessert made with a flaky crust and a filling of sliced apples and cinnamon.",
            "price": 9.75,
            "image": "../assets/images/photos/15.jpg"
          },
          {
            "id": 16,
            "name": "Pecan Pie",
            "description": "A sweet pie made with a filling of pecans, corn syrup, and eggs, baked in a flaky crust.",
            "price": 11.00,
            "image": "../assets/images/photos/16.jpg"
          },
          {
            "id": 17,
            "name": "Lemon Tart",
            "description": "A dessert consisting of a pastry crust filled with tangy lemon custard.",
            "price": 5.25,
            "image": "../assets/images/photos/17.jpg"
          },
          {
            "id": 18,
            "name": "Churros",
            "description": "A Spanish dessert made of fried dough, dusted with sugar, and often served with chocolate sauce.",
            "price": 4.50,
            "image": "../assets/images/photos/18.jpg"
          },
          {
            "id": 19,
            "name": "Gelato",
            "description": "An Italian-style ice cream that is denser and richer than regular ice cream.",
            "price": 3.99,
            "image": "../assets/images/photos/19.jpg"
          },
          {
            "id": 20,
            "name": "Pavlova",
            "description": "A meringue-based dessert with a crisp crust and soft, light inside, topped with fruit and whipped cream.",
            "price": 7.00,
            "image": "../assets/images/photos/20.jpg"
          },
          {
            "id": 21,
            "name": "Mochi",
            "description": "A Japanese dessert made of glutinous rice pounded into a sticky paste and filled with sweet fillings.",
            "price": 2.75,
            "image": "../assets/images/photos/21.jpg"
          },
          {
            "id": 22,
            "name": "Tres Leches Cake",
            "description": "A sponge cake soaked in three kinds of milk: evaporated milk, condensed milk, and heavy cream.",
            "price": 8.25,
            "image": "../assets/images/photos/22.jpg"
          },
          {
            "id": 23,
            "name": "Flan",
            "description": "A creamy caramel custard dessert popular in Spanish-speaking countries.",
            "price": 4.99,
            "image": "../assets/images/photos/23.jpg"
          },
          {
            "id": 24,
            "name": "Souffle",
            "description": "A light, fluffy baked dish made with egg yolks and beaten egg whites, often served as a dessert.",
            "price": 6.00,
            "image": "../assets/images/photos/24.jpg"
          },
          {
            "id": 25,
            "name": "Fruit Tart",
            "description": "A pastry crust filled with custard or cream and topped with fresh fruits.",
            "price": 5.50,
            "image": "../assets/images/photos/25.jpg"
          },
          {
            "id": 26,
            "name": "Carrot Cake",
            "description": "A moist cake made with grated carrots, spices, and nuts, topped with cream cheese frosting.",
            "price": 7.75,
            "image": "../assets/images/photos/26.jpg"
          },
          {
            "id": 27,
            "name": "Banana Bread",
            "description": "A sweet, moist bread made with mashed bananas, often containing nuts or chocolate chips.",
            "price": 4.00,
            "image": "../assets/images/photos/27.jpg"
          },
          {
            "id": 28,
            "name": "Peach Cobbler",
            "description": "A baked dessert made with peaches and a thick biscuit or cake-like topping.",
            "price": 6.25,
            "image": "../assets/images/photos/28.webp"
          },
          {
            "id": 29,
            "name": "Key Lime Pie",
            "description": "A tart pie made with key lime juice, egg yolks, and sweetened condensed milk in a graham cracker crust.",
            "price": 8.50,
            "image": "../assets/images/photos/25.jpg"
          },
          {
            "id": 30,
            "name": "Molten Lava Cake",
            "description": "A small chocolate cake with a gooey, liquid chocolate center, often served with ice cream.",
            "price": 6.99,
            "image": "../assets/images/photos/15.jpg"
          }
        ]
      }
      return prodcuts.products;
    }
    
var prodcuts = getDataFromDB(); 

    
function draw(products) {
    // إنشاء العناصر
    var div = document.createElement("div");
    var link = document.createElement("a"); // إنشاء رابط
    var img = document.createElement("img");
    var h1 = document.createElement("h1");
    var p1 = document.createElement("p");
    var p2 = document.createElement("h3");
    var btn = document.createElement("button");
  
    // تعيين خصائص الصورة
    img.src = products.image;
    img.style.width = "100%";
    img.style.height = "200px";
    img.style.objectFit = "cover";
  
    // تعيين خصائص الرابط
    link.href = "../pages/product-details.html"; // رابط صفحة التفاصيل
    link.addEventListener("click", function () {
      // حفظ بيانات المنتج في localStorage
      localStorage.setItem("selectedProduct", JSON.stringify(products));
    });
  
    link.appendChild(img); // إضافة الصورة داخل الرابط
  
    // تعيين خصائص النصوص
    h1.innerText = products.name;
    p1.innerText = products.description;
    p2.innerText = products.price + "$";
  
    // تعيين خصائص الزر
    btn.innerText = "Add To Cart";
    btn.style.backgroundColor = "#754E1A";
    btn.style.color = "white";
    btn.style.border = "none";
    btn.style.borderRadius = "5px";
    btn.style.padding = "10px";
    btn.style.cursor = "pointer";
    btn.style.width = "100%";
  
    // إضافة وظيفة للزر (اختياري)
    // btn.addEventListener("click", function () {
    //   alert("تمت إضافة " + products.name + " إلى السلة!");
    // });
    btn.addEventListener("click", function () {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      
      let existingProduct = cart.find(item => item.id === products.id);    // Check if the product is already in the cart
      
      if (existingProduct) {
          existingProduct.quantity += 1; // Increase quantity if already in cart
      } else {
          products.quantity = 1;        // Set quantity to 1 if adding for the first time
          cart.push(products);
      }
  
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(products.name + " added to cart!");
  });

  
    // تعيين خصائص الكارد
    div.style.border = "1px solid #f1e5d1";
    div.style.borderRadius = "8px";
    div.style.padding = "16px";
    div.style.display = "flex";
    div.style.flexDirection = "column";
    div.style.justifyContent = "space-between";
    div.style.height = "400px";
  
    // إضافة العناصر إلى الكارد
    div.append(link, h1, p1, p2, btn);
  
    // إضافة الكارد إلى الـ container
    var con = document.getElementById("container");
    con.appendChild(div);
  }

for(var i=0;i<prodcuts.length;i++)
{
    draw(prodcuts[i])
}

function search() {
    const container = document.getElementById('container');
    container.innerText = "";
    const input = document.getElementById('search').value;
    for (let i = 0; i < prodcuts.length; i++) {
        if (prodcuts[i].name.toLowerCase().includes(input.toLowerCase())) {
            draw(prodcuts[i]);
        }
    }
    MyStyle();
}



function MyStyle() {
    const contain = document.getElementById("container");
  
    contain.style.display = "grid";
    contain.style.gap = "10px"; 
    contain.style.padding = "20px"; 
  
    if (window.innerWidth < 600) { 
      contain.style.gridTemplateColumns = "repeat(1, 1fr)";
    } else if (window.innerWidth < 900) {   
      contain.style.gridTemplateColumns = "repeat(2, 1fr)"; 
    } else { 
      contain.style.gridTemplateColumns = "repeat(5, 1fr)"; 
    }
  
    const mycard = document.getElementById("container").children;
    for (let i = 0; i < mycard.length; i++) {
      mycard[i].style.border = "1px solid #987070";
      mycard[i].style.padding = "10px";
      mycard[i].style.margin = "5px";
      mycard[i].style.borderRadius = "10px";
      mycard[i].style.boxShadow = "5px 5px 5px grey";
    }
  }
  
  window.addEventListener("resize", MyStyle);
  
  window.addEventListener("load", MyStyle);


function toggleDropdown() {
    const dropdownMenu = document.getElementById("dropdownMenu");
    if (dropdownMenu.style.display === "flex") {
      dropdownMenu.style.display = "none";
    } else {
      dropdownMenu.style.display = "flex";
    }
  }
    