const likes = document.querySelectorAll(".like");
const minus = document.querySelectorAll(".minus-btn");
const plus = document.querySelectorAll(".plus-btn");
const mminus = document.getElementsByClassName("minus-btn")
const pplus = document.getElementsByClassName("plus-btn")
const quantity = document.getElementsByClassName("Quant");
const price = document.getElementsByClassName("price");
const delet = document.querySelectorAll(".delete");
const totlprice = document.getElementById("finalPrice");

//important note; we can note apply an foreach for an html collection 
//forbut we can apply it to a nodelist 
//maily for rach is used for arrays and nodelist 
//so the trick is to convert the html collection into an array


//first gaol :
likes.forEach(i =>{
    i.addEventListener("click",() =>{
        i.classList.toggle("active");

        

    })
})

//second goal:
//what i learn :
//how to manipulate attributes
//how to tranverse a dom tree



//closest()wrok from to the top self => parent => grandparent . so if you ant the sibling with the specific class you can not


//third goal :
//key mistake :  = is an assignment not a comparaison
for (let i=0 ; i<pplus.length ; i++){
    if (i==0){
        pplus[0].addEventListener("click",() =>{
            const h = pplus[0].previousElementSibling ;
            let o = Number(h.value);
            o++;
            h.value = o;
            const y = price[0];
            let c = Number(y.value);
            if (c=>0){
                c+=1379.00
                price[0].value=c;
                totlprice.value=Number(totlprice.value)+Number(1379.00);
            }



        })

    }
    if (i==1){
        pplus[1].addEventListener("click",() =>{
            let h = pplus[1].previousElementSibling ;
            let o = Number(h.value);
            o++;
            h.value = o;
            
            let y = price[1];
            let c = Number(y.value);
            if (c=>0){
                c+=176.00
                price[1].value=c;
                totlprice.value=Number(totlprice.value)+Number(176.00);
            }



        })

    }
    if (i==2){
        pplus[2].addEventListener("click",() =>{
            let h = pplus[2].previousElementSibling ;
            let o = Number(h.value);
            o++;
            h.value = o;
            let y = price[2];
            let c = Number(y.value);
            if (c=>0){
                c+=249.00
                price[2].value=c;
                totlprice.value=Number(totlprice.value) +Number(249.00);
            }



        })

    }
}
for (let i=0 ; i<mminus.length ; i++){
    if (i==0){
        mminus[0].addEventListener("click",() =>{
            const h = mminus[0].nextElementSibling ;
        
            let o = Number(h.value);
            if (o>0){
                o--;
                h.value = o;
            }
            const y = price[0];
            let c = Number(y.value);
            if (c>0){
                c-=1379.00
                price[0].value=c;
                totlprice.value-=Number(1379.00);
            }



        })

    }
    if (i==1){
        mminus[1].addEventListener("click",() =>{
            let h = mminus[1].nextElementSibling ;
        
            let o = Number(h.value);
            if (o>0){
                o--;
                h.value = o;
            }
            let y = price[1];
            let c = Number(y.value);
            if (c>0){
                c-=176.00
                price[1].value=c;
                totlprice.value-=Number(176.00);
            }



        })

    }
    if (i==2){
        mminus[2].addEventListener("click",() =>{
            let h = mminus[2].nextElementSibling ;
        
            let o = Number(h.value);
            if (o>0){
                o--;
                h.value = o;
            }
            let y = price[2];
            let c = Number(y.value);
            if (c>0){
                c-=249.00
                price[2].value=c;
                totlprice.value-=Number(249.00);
            }



        })

    }
}

delet.forEach(q =>{
    q.addEventListener("click",() =>{
        let x = q.parentElement.querySelector(".price");
        let y = q.parentElement.querySelector(".Quant");
        console.log(x);
        console.log(y);
        totlprice.value-=Number(x.value);
        x.value = 0 ;
        y.value = 0 ;

    })
})



  

//closest("expect css selector")
//

//feedback : start   Use modular thinking : one function actually can do everything
//feedback : Use console.log() strategically : console.log("quantity:", qty, "price input:", priceInput.value);
//This often saves hours of blind troubleshooting

function handlePlusButton(button, unitPrice) {
    const qtyInput = button.previousElementSibling;
    let qty = Number(qtyInput.value) + 1;
    qtyInput.value = qty;

    const priceInput = button.parentElement.querySelector(".price");
    priceInput.value = (qty * unitPrice).toFixed(2);
}

