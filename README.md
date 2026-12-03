
## Reflection Questions – Dynamic Shopping Cart

### 1. How did you dynamically create and append new elements to the DOM?
I used JavaScript's document.createElement() method to dynamically create new HTML elements when a user adds a product to the shopping cart. 
I created a new <li> element for each product, a <span> to display the product name and price, and a button to remove the product. 
I also created a quantity input and a subtotal display. I used appendChild() to add these elements to the product list and display them on the webpage without refreshing the page.

### 2. What steps did you take to ensure accurate updates to the total price?
I created a variable called totalPrice to keep track of the shopping cart's total. I used an updateTotalPrice() function to increase or decrease the total whenever a product was added, removed, or its quantity changed.


### 3. How did you handle invalid input for product name or price?
I used JavaScript conditional statements to validate the product name and price before adding a product to the cart. I used .trim() to prevent users from entering a product name containing only spaces. I also checked that the price was a valid number greater than zero using Number.isFinite() and a conditional statement.

### 4. What challenges did you face when implementing the remove functionality?
One challenge was ensuring that removing a product also updated the total price correctly. I used event.target.closest('li') to identify the specific product associated with the Remove button.

