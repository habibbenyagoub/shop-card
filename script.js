const likes = document.querySelectorAll(".like");
const minus = document.querySelectorAll(".minus-btn");
const plus = document.querySelectorAll(".plus-btn");
const quantity = document.getElementsByClassName("Quant");
//important note; we can note apply an foreach for an html collection 
//forbut we can apply it to a nodelist 
//maily for rach is used for arrays and nodelist 
//so the trick is to convert the html collection into an array
likes.forEach(i =>{
    i.addEventListener("click",() =>{
        i.classList.toggle("active");

        

    })
})

//closest("expect css selector")
plus.forEach(q => {
    q.addEventListener("click",() =>{
        const u = q.closest(".Quant");
        const p = Number(u);
        p++;
        const o = String(p);
        q.closest("Quant") = o

    })


})
plus.forEach(q => {
    q.addEventListener("click", () => {
      const u = q.closest(".Quant");       // select parent element with class "Quant"
      let p = Number(u.textContent);       // get the number inside
      p++;                                 // increment
      u.textContent = String(p);           // update element text
    });
  });


