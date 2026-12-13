document.getElementById("submit-form").addEventListener("submit",async e=>{
 e.preventDefault();const v=id=>document.getElementById(id).value.trim();const error=document.getElementById("form-error"),button=e.currentTarget.querySelector('[type="submit"]');
 const title=v("title"),creator=v("creator");
 if(!title||!creator||!v("code")){error.textContent="Please complete the required fields.";return}
 error.textContent="Submitting to RBXSource…";button.disabled=true;
 try{
  await window.RBXSourceDB.submit({title,author:creator,description:v("description"),full_description:v("full-description"),category:v("category"),tags:v("tags").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean),version:v("version")||"1.0.0",code:v("code"),game:"Universal"});
  error.textContent="";
  document.getElementById("submission-result").classList.remove("hidden");
  document.getElementById("submission-result").scrollIntoView({behavior:"smooth",block:"nearest"});
  document.getElementById("submit-form").reset();
  document.getElementById("version").value="1.0.0";
  window.RBXSource.toast("Submitted! Your script is pending review.");
 }catch(err){console.error(err);error.textContent="Submission failed: "+(err.message||"Please try again.");}
 finally{button.disabled=false}
});