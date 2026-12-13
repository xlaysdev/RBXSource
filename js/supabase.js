(function(){
 const cfg=window.RBXSourceConfig,base=cfg.supabaseUrl.replace(/\/$/, "");
 const endpoint=base+"/rest/v1/scripts",authEndpoint=base+"/auth/v1";
 const SESSION_KEY="rbxsource-auth-session";
 let session=JSON.parse(localStorage.getItem(SESSION_KEY)||"null");
 async function authRequest(path,body){
  const r=await fetch(authEndpoint+path,{method:"POST",headers:{apikey:cfg.publishableKey,"Content-Type":"application/json"},body:JSON.stringify(body)});
  const t=await r.text();if(!r.ok)throw new Error(t);return t?JSON.parse(t):null;
 }
 async function request(path="",options={}){
  const r=await fetch(endpoint+path,{...options,headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+(session?.access_token||cfg.publishableKey),"Content-Type":"application/json",Prefer:options.prefer||"return=representation",...(options.headers||{})}});
  const t=await r.text();if(!r.ok)throw new Error("Supabase "+r.status+": "+t);return t?JSON.parse(t):null;
 }
 function saveSession(s){if(s?.expires_in&&!s.expires_at)s.expires_at=Math.floor(Date.now()/1000)+Number(s.expires_in);session=s;localStorage.setItem(SESSION_KEY,JSON.stringify(s));}async function ensureSession(){if(session?.refresh_token&&session.expires_at&&session.expires_at*1000<Date.now()+60000){saveSession(await authRequest("/token?grant_type=refresh_token",{refresh_token:session.refresh_token}));}return session;}
 function mapScript(row){return {id:row.id,title:row.title,creator:row.author||"Anonymous",description:row.description||"",full_description:row.full_description||row.description||"",category:"Scripts",tags:row.tags||[],version:row.version||"1.0.0",date:(row.created_at||"").slice(0,10),views:Number(row.views||0),trending_score:Number(row.views||0),code:row.code||"",requirements:[],usage:"Review the code and adapt it for your own Roblox Studio project.",changelog:[]};}
 async function signInWithDiscord(){const redirect="https://xlaysdev.github.io/RBXSource/submit.html";location.href=authEndpoint+"/authorize?provider=discord&redirect_to="+encodeURIComponent(redirect)+"&scopes="+encodeURIComponent("identify email");}
 async function handleOAuthCallback(){const hash=new URLSearchParams(location.hash.slice(1));const access=hash.get("access_token"),refresh=hash.get("refresh_token");if(!access)return false;const r=await fetch(authEndpoint+"/user",{headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+access}});const t=await r.text();if(!r.ok)throw new Error(t);saveSession({access_token:access,refresh_token:refresh,expires_in:Number(hash.get("expires_in")||3600),expires_at:Math.floor(Date.now()/1000)+Number(hash.get("expires_in")||3600),token_type:hash.get("token_type")||"bearer",user:JSON.parse(t)});history.replaceState(null,"",location.pathname+location.search);return true;}
 window.RBXSourceDB={
  get user(){return session?.user||null;},
  signInWithDiscord,
  async handleOAuthCallback(){return handleOAuthCallback()},
  async signUp(email,password,username){const s=await authRequest("/signup",{email,password,data:{username}});if(s.access_token)saveSession(s);return s;},
  async signIn(email,password){saveSession(await authRequest("/token?grant_type=password",{email,password}));return session;},
  signOut(){session=null;localStorage.removeItem(SESSION_KEY);},
  async checkDiscordRoles(){await ensureSession();if(!session?.access_token)throw new Error("Please log in with Discord first.");const r=await fetch(base+"/functions/v1/discord-role-check",{method:"POST",headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+session.access_token,"Content-Type":"application/json"},body:"{}"});const t=await r.text();let data;try{data=JSON.parse(t)}catch{data={error:t}}if(!r.ok)throw new Error(data.error||"Discord role check failed.");return data;},
  async listApproved(){return (await request("?select=*&status=eq.approved&order=created_at.desc")||[]).map(mapScript);},
  async getApproved(id){const rows=await request("?select=*&id=eq."+encodeURIComponent(id)+"&status=eq.approved&limit=1");return rows?.[0]?mapScript(rows[0]):null;},
  async uploadBackground(file,path){await ensureSession();if(!session?.access_token)throw new Error("Please log in first.");const url=base+"/storage/v1/object/script-backgrounds/"+path;const r=await fetch(url,{method:"POST",headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+session.access_token,"Content-Type":file.type,"x-upsert":"false"},body:file});const t=await r.text();if(!r.ok)throw new Error("Image upload failed: "+t);return {publicUrl:base+"/storage/v1/object/public/script-backgrounds/"+path};},
  async submit(entry){await ensureSession();if(!session?.access_token||!session?.user?.id)throw new Error("Please log in first.");return request("",{method:"POST",body:JSON.stringify({...entry,user_id:session.user.id,status:"pending"}),prefer:"return=minimal"});}
 };
})();