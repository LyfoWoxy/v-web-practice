let nums = [1, 2, 3];


function sumArray(nums) {
    let result = 0;
    for(let i = 0; i <= nums.length; i++){
        const num = Number(nums[i]);
        if (!isNaN(num)) {
            result += num;
        }
    }
    return result;
}



function findMax(nums) {
    let result = nums[0];
    for(let i = 1; i < nums.length; i++){
        const num = Number(nums[i]);
        if(!isNaN(num) && (num >= result)){
            result = num;
        }
    }
    return result
 }
 



console.log(findMax(nums));
console.log(sumArray(nums));


result = {
    "products": [
      { "id": 1, "name": "Laptop", "category": "Electronics", "price": 1000 },
      { "id": 2, "name": "Book", "category": "Education", "price": 20 },
      { "id": 3, "name": "Phone", "category": "Electronics", "price": 500 },
      { "id": 4, "name": "Pen", "category": "Office", "price": 2 }
    ]
  };
  
  // Нужно преобразовать в:
  /**
  * {
  * "Electronics": [
  *   { "productName": "Laptop", "price": 1000 },
  *    { "productName": "Phone", "price": 500 }
  *  ],
  *  "Education": [
  *    { "productName": "Book", "price": 20 }
  *  ],
  *  "Office": [
  *    { "productName": "Pen", "price": 2 }
  *  ]
  * }
  **/
  
  
  function groupedByCategory(data){
    let result = data.products.reduce((acc, product) => {
        if(!acc[product.category]){
            acc[product.category] = [];
        }

        acc[product.category].push({
            productName: product.name,
            price: product.price
        });

        return acc;

    }, {})

    return result;
  }

  console.log(groupedByCategory(result));