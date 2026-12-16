
class Perfumes{
    constructor(brand, name, price, amount, image,inCart){
        this.brand = brand;
        this.name = name;
        this.price = price;
        this.amount = amount;
        this.image = image;
        this.inCart = 0;
    }
}


const lostCherry = new Perfumes('Tom Ford','Lost Cherry', 500 , 200, 'img/tom_ford-LostCherry.jpg');
const tobaccoVanille = new Perfumes('Tom Ford','Tabaco Vanile', 250 , 370 ,'img/Tom_Ford_tabacco-Vanilla.jpg');
const baccaratRouge = new Perfumes('Maison Francis Kurkdjian', 'Baccarat Rouge 540', 350, 15, 'img/Baccarat_Rouge-540.jpg');

const cataloge = [lostCherry , tobaccoVanille , baccaratRouge];

let sumOfProducts = 0;



console.log(cataloge)



const productList = document.getElementById('product-list');




cataloge.forEach(perfume =>{
    const card=`
    <div class="perfume-card">
            <img src=${perfume.image} alt="...">
            <h3>${perfume.name}</h3>
            <p><strong>Бренд:</strong> ${perfume.brand}</p>
            <p><strong>Ціна:</strong> ${perfume.price} $</p>
            <p><strong>Залишок:</strong> <span id="amount-${perfume.name}">${perfume.amount}</span> шт.</p>
            <button class="buy-btn" data-brand="${perfume.brand}" data-name="${perfume.name}">Додати в кошик</button>
    </div>
    `;
    productList.innerHTML += card;
});

// const buttons = document.querySelectorAll('.buy-btn');


// buttons.forEach(button =>{
//     button.addEventListener('click',(event)=>{
        
//         const productBrand = event.target.dataset.brand;
//         const productName = event.target.dataset.name;
        
//         const selectedParume = cataloge.find(item => item.name === productName);
        
//         if (selectedParume.amount > 0 ){

//             alert("Товар додано до корзини "+ productBrand +" " + productName);
//             selectedParume.amount--;
//             selectedParume.inCart++;
//             const amountSpan = document.getElementById("amount-" + productName);
//             amountSpan.innerText = selectedParume.amount;

//             if (selectedParume.amount === 0){
//                 event.target.disabled = true;
//                 event.target.innerText = 'Немая в наявності';
//             }else{
                
//             }
//             const sumProducts = document.getElementById(`total-price`)
//             sumOfProducts += selectedParume.price;
//             sumProducts.innerText = sumOfProducts;
            
//         }
//         else{
            
//             alert("Це був останій товар з данн      ої категорі , спробуйте інші!")
//             event.preventDefault();
            
//         }
//     });
// });

// const butDel = document.getElementById(`buttonDelet`)

// butDel.addEventListener('click',(event)=>{
//     const deletedvalue = document.getElementById(`total-price`)
//     let result = confirm("вивпевнені що хочете очистити корзину? ");
//     if (result == true){
//         alert('Корзина очищена');
//         sumOfProducts=0;
//         deletedvalue.innerText = sumOfProducts;
//         cataloge.forEach(item =>{
//             item.amount = item.amount+item.inCart;
//             item.inCart = 0;
//             document.getElementById("amount-" + item.name).innerText =item.amount ;

           

//         }); 
//         buttons.forEach(buttonn=>{

//             buttonn.disabled = false;
//             buttonn.innerText = 'Додати в кошик';
//         });
//     }else{
//         alert('Дію скасовано')
        
//     }
    
    
// });





