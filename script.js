const gem = document.getElementById("gem");
const liste = document.getElementById("liste");

let sum = JSON.parse(localStorage.getItem("sum")) || [];
let posteringer = JSON.parse(localStorage.getItem("posteringer")) || [];

const ialt = sum.reduce((total, beløb) => total + beløb, 0);
document.querySelector(".total").textContent = ialt + " kr";

gem.addEventListener("click", function() {
    
  
    const hvad = document.getElementById("hvad").value;
    const beløb = document.getElementById("beløb").value;
    const date = document.getElementById("date").value;
    posteringer.push({
      hvad: hvad,
      beløb: Number(beløb),
      date: date
    });

  const gemPostering = posteringer[posteringer.length - 1];

    localStorage.setItem("posteringer", JSON.stringify(posteringer));
  
    const postering = document.createElement("li");
    const slet = document.createElement("button");
    slet.textContent = "Slet";

    const index = posteringer.indexOf(gemPostering);
    slet.addEventListener("click", function(){
      postering.remove();

      posteringer.splice(index, 1);
      sum.splice(index, 1);

      localStorage.setItem("posteringer", JSON.stringify(posteringer));

      localStorage.setItem("posteringer", JSON.stringify(posteringer));
      localStorage.setItem("sum", JSON.stringify(sum));

      const ialt = sum.reduce((total, beløb) => total + beløb, 0);
      document.querySelector(".total").textContent = ialt + " kr.";
    });

    postering.textContent = date + " " + hvad + " " + beløb +"kr."
    postering.appendChild(slet);
    
    liste.appendChild(postering);

    sum.push(Number(beløb));

    const ialt = sum.reduce((total, beløb) => total + beløb, 0);
    document.querySelector(".total").textContent = ialt + " kr.";


});

    posteringer.forEach(function(postering, index){
       const li = document.createElement("li"); 
      li.textContent = postering.date + " " + postering.hvad + " " + postering.beløb + " kr.";
      
      const slet = document.createElement("button");
      slet.textContent = "Slet";

slet.addEventListener("click", function(){
        li.remove();
  
        posteringer.splice(index, 1);
  
        sum.splice(index, 1);

        localStorage.setItem("posteringer", JSON.stringify(posteringer));
        localStorage.setItem("sum", JSON.stringify(sum));

        const ialt = sum.reduce((total, beløb) => total + beløb, 0);
        document.querySelector(".total").textContent = ialt + " kr.";
      });
      
      li.appendChild(slet);
      liste.appendChild(li);
    });