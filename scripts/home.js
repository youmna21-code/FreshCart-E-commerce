document.addEventListener("DOMContentLoaded", function () {
    let sliderImages = document.querySelectorAll(".slider-image");

    sliderImages.forEach((image) => {
        image.addEventListener("click", function () {
           
            if (this.classList.contains("active")) {
                this.classList.remove("active");
            } else {
                
                sliderImages.forEach((img) => img.classList.remove("active"));

                this.classList.add("active");
            }
        });
    });
});

// ================================================================================another section===
function getDataFromDB() {
    var prodcuts = {
        "products": [
          {
            "id": 1,
            "name": "Baklava",
            "description": "A rich, sweet dessert made of layers of filo pastry filled with chopped nuts and sweetened with syrup.",
            "price": 8.99,
            "image": "./photos/1.jpg"
          },
          {
            "id": 2,
            "name": "Tiramisu",
            "description": "An Italian dessert made of coffee-soaked ladyfingers layered with mascarpone cheese and dusted with cocoa.",
            "price": 7.50,
            "image": "./photos/2.jpg"
          },
          {
            "id": 3,
            "name": "Cheesecake",
            "description": "A creamy dessert made with a crust of crushed biscuits and a filling of cream cheese, sugar, and eggs.",
            "price": 9.25,
            "image": "./photos/3.jpg"
          },
          {
            "id": 4,
            "name": "Macaron",
            "description": "A delicate French cookie made with almond flour, egg whites, and sugar, filled with ganache or buttercream.",
            "price": 2.50,
            "image": "./photos/4.jpg"
          },
          {
            "id": 5,
            "name": "Chocolate Mousse",
            "description": "A light and airy dessert made with whipped cream, chocolate, and eggs.",
            "price": 6.75,
            "image": "./photos/5.jpg"
          },
          {
            "id": 6,
            "name": "Panna Cotta",
            "description": "An Italian dessert made with sweetened cream thickened with gelatin and flavored with vanilla.",
            "price": 5.99,
            "image": "./photos/6.jpg"
          },
          {
            "id": 7,
            "name": "Red Velvet Cake",
            "description": "A moist, velvety cake with a distinctive red color, topped with cream cheese frosting.",
            "price": 12.00,
            "image": "./photos/7.jpg"
          },
          {
            "id": 8,
            "name": "Creme Brulee",
            "description": "A classic French dessert consisting of rich custard topped with a layer of hard caramelized sugar.",
            "price": 6.50,
            "image": "./photos/8.jpg"
          },
          {
            "id": 9,
            "name": "Eclair",
            "description": "A long, thin pastry filled with cream and topped with chocolate icing.",
            "price": 3.75,
            "image": "./photos/9.jpg"
          },
          {
            "id": 10,
            "name": "Cannoli",
            "description": "An Italian pastry consisting of a tube-shaped shell filled with sweet ricotta cheese.",
            "price": 4.25,
            "image": "./photos/10.jpg"
          },
          {
            "id": 11,
            "name": "Donut",
            "description": "A fried dough pastry, often ring-shaped, topped with glaze, sugar, or sprinkles.",
            "price": 1.99,
            "image": "./photos/11.jpg"
          },
          {
            "id": 12,
            "name": "Brownie",
            "description": "A dense, chocolatey baked dessert, often containing nuts or chocolate chips.",
            "price": 3.50,
            "image": "./photos/12.jpg"
          },
          {
            "id": 13,
            "name": "Cupcake",
            "description": "A small cake baked in a cup-shaped foil or paper container, often topped with frosting.",
            "price": 2.99,
            "image": "./photos/13.jpg"
          },
          {
            "id": 14,
            "name": "Pumpkin Pie",
            "description": "A spiced pumpkin-based custard baked in a pie crust, often served during Thanksgiving.",
            "price": 10.50,
            "image": "./photos/14.jpg"
          },
          {
            "id": 15,
            "name": "Apple Pie",
            "description": "A classic American dessert made with a flaky crust and a filling of sliced apples and cinnamon.",
            "price": 9.75,
            "image": "./photos/15.jpg"
          },
          
         
        ]
      }
      return prodcuts.products;
    }
    
    var prodcuts = getDataFromDB();
  
    function draw(product) {
        var div = document.createElement("div");
        var link = document.createElement("a");
        var img = document.createElement("img");
        var h1 = document.createElement("h1");
        var p1 = document.createElement("p");
        var p2 = document.createElement("h3");
        var btn = document.createElement("button");
    
        img.src = product.image;
        img.style.width = "100%";
        img.style.height = "200px";
        img.style.objectFit = "cover";
    
        link.href = "pages/product-details.html";
        link.addEventListener("click", function () {
            localStorage.setItem("selectedProduct", JSON.stringify(product));
        });
    
        link.appendChild(img);
    
        h1.innerText = product.name;
        p1.innerText = product.description;
        p2.innerText = product.price + "$";
    
        div.style.border = "1px solid #ccc";
        div.style.borderRadius = "8px";
        div.style.padding = "16px";
        div.style.display = "flex";
        div.style.flexDirection = "column";
        div.style.justifyContent = "space-between";
        div.style.height = "400px";
    
        
        div.append(link, h1, p1, p2, btn);
    
       
        var con = document.getElementsByClassName('sweet-card')[0];
        con.appendChild(div);
    }
    
    for (var i = 0; i < prodcuts.length; i++) {
        draw(prodcuts[i]);
    }
    
    function searcht() {
        const container = document.getElementsByClassName('sweet-card')[0]; 
        container.innerHTML = ""; 
    
        const input = document.getElementById('searcht').value;
        for (let i = 0; i < prodcuts.length; i++) {
            if (prodcuts[i].name.toLowerCase().includes(input.toLowerCase())) {
                draw(prodcuts[i]);
            }
        }
        MyStyle();
    }
    
    function MyStyle() {
        const contain = document.getElementsByClassName("sweet-card")[0]; 
    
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
    
        let mycard = contain.children; 
        for (let i = 0; i < mycard.length; i++) {
            mycard[i].style.border = "1px solid burlywood";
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
