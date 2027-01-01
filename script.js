function selectflavour(flavour) 
{
  let panel = document.getElementById("product-panel");
  panel.hidden = false;
  panel.innerHTML = "<h2>" + flavour + "</h2>" +
                  "<p>Choose your favourite scoop size!</p>"+
                 "<button>Small - ₹35</button>"+
                 "<button>Medium - ₹60</button>"+
                 "<button>Large - ₹90</button>";

}
function selectSize(size, price)
{
    
}