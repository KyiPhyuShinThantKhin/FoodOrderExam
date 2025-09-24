//alert("LOAF!")
//function calculateOrder() {
   //const qty = parseInt(document.getElementById("burgerQty").value);
   //const qtyFries = parInt(document.getElementById("friesQty").value);
   //if(isNaN(qty) || qty<0 ||isNaN(qtyFries) || qtyFries<0 ) { 
   // alert("Please enter a valid positive interger quantity");return;
   //}

   function  calculateOrder() {
   const burgerQty = parseInt(document.getElementById("burgerQty").value);
   const friesQty = parseInt(document.getElementById("friesQty").value);
   if (isNaN(burgerQty) || burgerQty<0 || isNaN(friesQty) || friesQty>0) {
    alert("Please enter a valid positive interger quantity");
    return;
   }

    const burgerQty = 4.00;
    const friesQty = 2.50;
    const subtotal = (qty * burgerQty) + (qty * friesQty)
    const vat = subtotal * 0.05;
    const total = subtotal * vat;
    document.getElementById('subtotalText').innerText = 'subtotal:$' + subtotal.toFixed(2);
    document.getElementById('vatText').innerText = 'VAT:$' + vat.toFixed(2)
    document.getElementById("totalText").innerText = 'Total:$' + total.toFixed(2);
    document.getElementById("resultCard").style.display = 'block';
}
//}