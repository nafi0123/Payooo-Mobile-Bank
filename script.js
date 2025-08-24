document.getElementById("btn-login").addEventListener("click", function (e) {
  e.preventDefault();

  const mob = "01644862431";
  const pin = "1234";


  const mobNum=document.getElementById("mob-num").value;

  const pinNum=document.getElementById("pin-num").value;

  if (mob===mobNum && pin===pinNum){
    window.location.href="./home.html"
    
  }else{
   alert("Does Not Matched ")
  }
});
