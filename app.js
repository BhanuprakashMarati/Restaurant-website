function runLogic() {
 // TODO 1: Read inputs
 const Name = document.getElementById("name").value;
 const Email = document.getElementById("email").value;
 const Amount = document.getElementById("amount").value;
 const Output = document.getElementById("output");

 Output.innerHTML="";
 const ta = Number(Amount);

  // TODO 2: Validate fields (input fields)
  if(!Name || !Email || !Amount){
    Output.innerHTML=`<div class="notice">Please enter valid details.</div>`;
    return;
  }
  let a="";
  if(ta>=1 && ta<=300){
    a="Light Meal";
  }
  else if(ta>300 && ta<=800){
    a="Regular Meal";
  }else if(ta>800){
    a="Premium Meal"
  }else{
    a="Invalid Entry";
  }


  // TODO 3: Determine result
  // Mapping:


  // TODO 4: Handle invalid inputs

  // TODO 5: Show output as table
  const out = `
    <table>
      <!-- TODO: Fill dynamically -->
      <tr><td><strong>Name</strong><td>${Name}</td></td></tr>
      <tr><td><strong>Email</strong><td>${Email}</td></td></tr>
      <tr><td><strong>Total Amount</strong><td>${ta}</td></td></tr>
      <tr><td><strong>Category</strong><td>${a}</td></td></tr>
    </table>
  `;
  //document.getElementById('output').innerHTML = out;
  Output.innerHTML=out;
  return;

}
