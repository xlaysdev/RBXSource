document.getElementById("submit-form").addEventListener("submit",e=>{
 e.preventDefault();const v=id=>document.getElementById(id).value.trim();const title=v("title"),creator=v("creator");
 const slug=title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");const error=document.getElementById("form-error");
 if(!slug){error.textContent="Please enter a valid title.";return}
 const entry={id:slug,title,creator,description:v("description"),full_description:v("full-description"),category:v("category"),tags:v("tags").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean),version:v("version")||"1.0.0",date:new Date().toISOString().slice(0,10),views:0,trending_score:0,code:v("code"),requirements:[],usage:"Review the code and adapt it for your own Roblox Studio project.",changelog:[]};
 const blob=new Blob([JSON.stringify(entry,null,2)+"\n"],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=slug+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 error.textContent="";document.getElementById("submission-result").classList.remove("hidden");document.getElementById("submission-result").scrollIntoView({behavior:"smooth",block:"nearest"});window.RBXSource.toast("Submission JSON downloaded. Open the GitHub issue link to send it for review.");
});