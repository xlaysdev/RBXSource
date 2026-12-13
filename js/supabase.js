(function(){
  const cfg=window.RBXSourceConfig;
  if(!cfg?.supabaseUrl||!cfg?.publishableKey)throw new Error("Supabase config missing");
  const endpoint=cfg.supabaseUrl.replace(/\/$/,"")+"/rest/v1/scripts";
  async function request(path="",options={}){
    const response=await fetch(endpoint+path,{...options,headers:{
      apikey:cfg.publishableKey,
      Authorization:"Bearer "+cfg.publishableKey,
      "Content-Type":"application/json",
      Prefer:options.prefer||"return=representation",
      ...(options.headers||{})
    }});
    const body=await response.text();
    if(!response.ok)throw new Error("Supabase "+response.status+": "+body);
    return body?JSON.parse(body):null;
  }
  function mapScript(row){
    return {id:row.id,title:row.title,creator:row.author||"Anonymous",description:row.description||"",full_description:row.full_description||row.description||"",category:row.category||"Other",tags:row.tags||[],version:row.version||"1.0.0",date:(row.created_at||"").slice(0,10),views:Number(row.views||0),trending_score:Number(row.views||0),code:row.code||"",requirements:[],usage:"Review the code and adapt it for your own Roblox Studio project.",changelog:[]};
  }
  window.RBXSourceDB={
    async listApproved(){const rows=await request("?select=*&status=eq.approved&order=created_at.desc");return (rows||[]).map(mapScript)},
    async getApproved(id){const rows=await request("?select=*&id=eq."+encodeURIComponent(id)+"&status=eq.approved&limit=1");return rows?.[0]?mapScript(rows[0]):null},
    async submit(entry){return request("",{method:"POST",body:JSON.stringify({...entry,status:"pending"}),prefer:"return=minimal"})}
  };
})();