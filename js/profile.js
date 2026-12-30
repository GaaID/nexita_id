/* Private profile details are independent of learning progress. */
window.NexitaProfile = (() => {
  const table = "nexita_profiles";
  const bucket = "nexita-avatars";
  const planets = ["Merkurius","Venus","Bumi","Mars","Jupiter","Saturnus","Uranus","Neptunus"];
  const topics = ["Planet","Bintang","Galaksi","Misi antariksa","Bulan","Lubang hitam"];
  const presets = ["bumi","mars","saturnus","neptunus"];
  const uploaded = key => key?.endsWith(".jpg");
  const image = (user,key) => key==="google" ? user.googlePhoto :
    presets.includes(key) ? "assets/flat/"+key+".webp" : user.photo;
  const release = url => { if(url?.startsWith("blob:")) URL.revokeObjectURL(url); };

  async function load(client,user) {
    const {data,error} = await client.from(table).select("*").eq("user_id",user.id).maybeSingle();
    if(error) throw error;
    if(!data) return null;
    if(uploaded(data.avatar)){
      const result = await client.storage.from(bucket).download(user.id+"/"+data.avatar);
      if(result.data) data.photo = URL.createObjectURL(result.data);
    } else data.photo = image({googlePhoto:user.photo},data.avatar);
    return data;
  }

  async function crop(file) {
    if(!["image/jpeg","image/png","image/webp"].includes(file.type) || file.size>5*1024*1024)
      throw Error("Pilih JPG, PNG, atau WebP hingga 5 MB.");
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    canvas.width=canvas.height=512;
    const ctx=canvas.getContext("2d"), side=Math.min(bitmap.width,bitmap.height);
    ctx.fillStyle="#171820";
    ctx.fillRect(0,0,512,512);
    ctx.drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,512,512);
    bitmap.close();
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.9));
    if(!blob) throw Error("Foto gagal diproses.");
    return blob;
  }

  async function save(client,user,row,file){
    const storage=client.storage.from(bucket), path=key=>user.id+"/"+key;
    const old=user.profile?.avatar;
    if(file){
      row.avatar=crypto.randomUUID()+".jpg";
      const {error}=await storage.upload(path(row.avatar),file);
      if(error) throw Error("Foto gagal diunggah. Coba lagi.");
    }
    const query=client.from(table);
    const {error,data}=await (user.profile ? query.update(row).eq("user_id",user.id) :
      query.insert({...row,user_id:user.id})).select("*").single();
    if(error){
      // A lost response may still represent a committed write.
      if(file && error.code) await storage.remove([path(row.avatar)]);
      if(error.code==="23505") throw Error("Username sudah dipakai. Pilih yang lain atau muat ulang jika profil sudah dibuat.");
      throw Error("Profil belum tersimpan. Periksa koneksi dan coba lagi.");
    }
    if(uploaded(old) && old!==data.avatar) storage.remove([path(old)]).catch(()=>{});
    return data;
  }

  function edit(client,user,onSave){
    if(document.getElementById("nx-editor")) return;
    const existing=user.profile;
    const dialog=document.createElement("dialog");
    dialog.id="nx-editor";
    dialog.setAttribute("aria-labelledby","nx-title");
    dialog.innerHTML=`
      <form novalidate>
        <header class="nx-top"><span></span><button type="button" aria-label="Tutup" data-close>×</button></header>
        <h2 id="nx-title" tabindex="-1"></h2>
        <section>
          <div class="nx-picture"><img referrerpolicy="no-referrer" alt="Avatar pilihan">
            <div><button type="button" class="ghost" data-upload>Unggah foto</button>
            <small>JPG, PNG, WebP · maks. 5 MB</small></div></div>
          <input type="file" hidden accept="image/jpeg,image/png,image/webp">
          <div class="nx-options" data-avatars></div>
          <label>Nama tampilan<input name="display_name" maxlength="20" autocomplete="nickname"></label>
          <label>Username<input name="username" maxlength="20" autocapitalize="none" spellcheck="false" placeholder="Masukkan username"></label>
          <small>3–20 karakter. Gunakan huruf, angka, atau garis bawah.</small>
        </section>
        <section hidden>
          <label>Bio singkat<textarea name="bio" maxlength="160" rows="3" placeholder="Ceritakan sedikit tentang dirimu"></textarea></label>
          <span>Minat astronomi</span><div class="nx-options" data-topics></div>
          <span>Planet favorit</span><div class="nx-options" data-planets></div>
          <small>Semua pilihan di langkah ini opsional.</small>
        </section>
        <section hidden class="nx-review">
          <img referrerpolicy="no-referrer" alt="Avatar"><h3 translate="no"></h3><strong translate="no"></strong><p translate="no"></p><div></div>
          <small>Jika ikut peringkat, nama, avatar, level dan XP kamu tampil untuk umum.</small>
        </section>
        <div role="alert"></div>
        <footer><button type="button" class="ghost" data-prev>Kembali</button><button class="btn" type="submit"></button></footer>
      </form>`;
    document.body.append(dialog);
    const find=s=>dialog.querySelector(s), form=find("form"), fields=form.elements;
    const error=find('[role="alert"]'), next=find('[type="submit"]'), prev=find("[data-prev]");
    const fileInput=find('[type="file"]');
    let step=0, busy=false, file, preview;
    let avatar=existing?.avatar || (user.googlePhoto?"google":"bumi");
    let favorite=existing?.favorite || null;
    const interests=new Set(existing?.interests);
    fields.display_name.value=existing?.display_name || user.name;
    fields.username.value=existing?.username || "";
    fields.bio.value=existing?.bio || "";
    const source=()=>avatar==="new"?preview:image(user,avatar);
    function choices(selector,values,active,choose,pictures=false){
      const parent=find(selector);
      for(const value of values){
        const button=document.createElement("button");
        button.type="button";
        button.dataset.value=value;
        if(pictures){
          const img=new Image();
          img.referrerPolicy="no-referrer";
          img.src=image(user,value);
          img.alt=value==="google"?"Foto Google":uploaded(value)?"Foto saat ini":value;
          button.append(img);
        }else button.textContent=value;
        button.setAttribute("aria-pressed",active(value));
        button.onclick=()=>{
          choose(value);
          for(const item of parent.children) item.setAttribute("aria-pressed",active(item.dataset.value));
        };
        parent.append(button);
      }
    }
    const keys=[...presets];
    if(user.googlePhoto) keys.unshift("google");
    if(uploaded(avatar) && user.photo) keys.unshift(avatar);
    function updatePhoto(){
      for(const img of dialog.querySelectorAll("section > img,.nx-picture img")) img.src=source()||"assets/flat/bumi.webp";
    }
    choices("[data-avatars]",keys,k=>avatar===k,k=>{avatar=k;updatePhoto()},true);
    choices("[data-topics]",topics,k=>interests.has(k),k=>interests.has(k)?interests.delete(k):interests.add(k));
    choices("[data-planets]",planets,k=>favorite===k,k=>favorite=favorite===k?null:k);
    updatePhoto();
    function lock(value){
      busy=value;
      for(const el of form.querySelectorAll("button")) el.disabled=value;
    }
    find("[data-upload]").onclick=()=>fileInput.click();
    fileInput.onchange=async()=>{
      if(!fileInput.files.length)return;
      lock(true);error.textContent="";
      try{
        file=await crop(fileInput.files[0]);
        if(!dialog.open)return;
        release(preview);
        preview=URL.createObjectURL(file);
        avatar="new";updatePhoto();
        for(const btn of find("[data-avatars]").children) btn.setAttribute("aria-pressed","false");
      }catch(e){error.textContent=e.name==="Error"?e.message:"Foto tidak bisa dibaca."}
      finally{lock(false);fileInput.value=""}
    };
    function values(){
      return {display_name:fields.display_name.value.trim(),username:fields.username.value.trim(),
        bio:fields.bio.value.trim(),favorite,interests:[...interests],avatar};
    }
    function render(){
      find(".nx-top span").textContent="NEXITA   /   0"+(step+1)+" — 03";
      find("h2").textContent=[existing?"Edit profil":"Kenalan dulu, yuk!","Apa yang kamu suka?","Pratinjau profil"][step];
      dialog.querySelectorAll("section").forEach((el,i)=>el.hidden=i!==step);
      prev.hidden=!step;
      next.textContent=step<2?"Lanjut →":existing?"Simpan profil":"Mulai menjelajah →";
      error.textContent="";
      if(step===2){
        const v=values();
        find("h3").textContent=v.display_name;
        find("strong").textContent=v.username;
        find("p").textContent=v.bio;
        find(".nx-review div").textContent=[favorite && "Favorit • "+favorite,...interests].filter(Boolean).join("   ·   ");
      }
      dialog.scrollTop=0;
      find("h2").focus({preventScroll:true});
    }
    prev.onclick=()=>{step--;render()};
    find("[data-close]").onclick=()=>dialog.close();
    dialog.oncancel=e=>{if(busy)e.preventDefault()};
    dialog.onclose=()=>{release(preview);dialog.remove()};
    dialog.onkeydown=e=>e.stopPropagation();
    form.onsubmit=async e=>{
      e.preventDefault();
      if(busy)return;
      const row=values();
      if(!row.display_name){error.textContent="Isi nama tampilan.";fields.display_name.focus();return}
      if(!/^[a-zA-Z0-9_]{3,20}$/.test(row.username)){error.textContent="Periksa format username.";fields.username.focus();return}
      if(step<2){step++;render();return}
      lock(true);next.textContent="Menyimpan…";
      try{
        const data=await save(client,user,row,avatar==="new"?file:null);
        if(!dialog.open)return;
        data.photo=source();
        if(avatar==="new") preview=null;
        if(data.photo!==user.photo)release(user.photo);
        dialog.close();
        onSave(data);
      }catch(err){
        if(!dialog.open)return;
        lock(false);step=0;render();error.textContent=err.message;
        fields.username.focus();error.scrollIntoView({block:"nearest"});
      }
    };
    dialog.showModal();render();
  }
  return {load,edit,release};
})();
