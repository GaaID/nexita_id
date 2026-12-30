/* Supabase JS 2.121.0. Only authenticated accounts persist progress. */
window.NexitaAccount = function (ui, returnView) {
  let client, current, generation = 0, pendingId;
  const table = "nexita_progress";
  const callback = new URL(location.href);

  const returning = callback.searchParams.has("code") || callback.searchParams.has("error");
  // Restore the original route before the first render, including the home page.
  if (returning) {
    const hash = returnView?.hash || "#beranda";
    history.replaceState(history.state, "", location.pathname + hash);
  }

  async function start() {
    if (!/^https?:$/.test(location.protocol)) return;
    try {
      const config = await fetch("/api/account-config", {signal: AbortSignal.timeout(8000)}).then(r => r.json());
      if (!config.key || !config.url) return;
      client = supabase.createClient(config.url, config.key, {
        auth: { flowType: "pkce", detectSessionInUrl: false }
      });
      if (returning) {
        const code = callback.searchParams.get("code");
        if (!code || (await client.auth.exchangeCodeForSession(code)).error) {
          ui.notice("Login Google belum selesai. Coba lagi dari browser yang sama.");
        }
      }
      client.auth.onAuthStateChange((event, session) => {
        if (event === "SIGNED_OUT" || session) {
          // Avoid using the SDK from inside its own auth lock.
          setTimeout(() => activate(session?.user), 0);
        }
      });
    } catch {
      client = null;
      if (returning) ui.notice("Koneksi akun gagal. Coba masuk kembali.");
    }
  }

  async function activate(user) {
    if (user && (current?.id === user.id || pendingId === user.id)) return;
    const ticket = ++generation;
    pendingId = user?.id;
    if (current) {
      clearTimeout(current.timer);
      current = null;
      ui.leave();
    }
    if (!user) return;
    try {
      const {data, error} = await client.from(table).select("progress,revision").eq("user_id",user.id).maybeSingle();
      if (ticket !== generation) return;
      if (error) throw error;
      const name = String(user.user_metadata?.display_name || user.user_metadata?.full_name || user.email.split("@")[0]).trim().slice(0,20) || "Penjelajah";
      current = {id:user.id, name, email:user.email, created:user.created_at, revision:data?.revision || 0};
      const photo=user.user_metadata?.avatar_url || user.user_metadata?.picture;
      if (typeof photo==="string" && /^https:\/\/lh\d+\.googleusercontent\.com\//i.test(photo)) current.photo=photo;
      const active=current;
      ui.enter(active, data?.progress);
      try {
        const profile=await NexitaProfile.load(client,active);
        if(current===active) ui.profile(profile);
        else NexitaProfile.release(profile?.photo);
      } catch {
        if(current===active) ui.profileError();
      }
    } catch {
      if (ticket === generation) {
        ui.notice("Progres online belum dimuat. Periksa koneksi dan muat ulang halaman.");
      }
    } finally {
      if (ticket === generation) pendingId = null;
    }
  }

  // Serialize writes and reject stale snapshots from a second device.
  async function flush(account) {
    if (!account || account !== current || account.busy || !account.next || account.conflict) return;
    account.busy = true;
    const progress = account.next;
    account.next = null;
    const revision = account.revision;
    try {
      const query = client.from(table);
      const request = revision
        ? query.update({progress,revision:revision+1}).eq("user_id",account.id).eq("revision",revision)
        : query.insert({user_id:account.id,progress});
      const {data,error} = await request.select("revision").maybeSingle();
      if (account !== current) return;
      if (error && error.code !== "23505") throw error;
      if (!data) {
        account.conflict = true;
        ui.status("Sinkronisasi tertunda.");
        ui.notice("Buka Profil untuk menggabungkan perubahan dari perangkat lain.");
        return;
      }
      account.revision = data.revision;
      if (!account.next) ui.status("Progres tersimpan di akunmu.");
    } catch {
      if (account !== current) return;
      account.next ||= progress;
      ui.status("Belum tersimpan. Koneksi akan dicoba lagi.");
      account.timer = setTimeout(() => {
        account.timer = null;
        flush(account);
      }, 10000);
    } finally {
      account.busy = false;
      if (!account.timer && account.next) flush(account);
    }
  }

  function save(progress) {
    if (!current || current.conflict) return;
    current.next = structuredClone(progress);
    ui.status("Menyimpan progres…");
    clearTimeout(current.timer);
    current.timer = null;
    flush(current);
  }
  addEventListener("online", () => flush(current));
  addEventListener("beforeunload", e => {
    if (current && (current.busy || current.next || current.conflict)) {
      e.preventDefault();
      e.returnValue = true;
    }
  });
  let guestId;
  function guestSender(){
    const key="nx-feedback-guest";
    try{guestId ||= localStorage.getItem(key)}catch{}
    if(!guestId){
      guestId=crypto.randomUUID();
      try{localStorage.setItem(key,guestId)}catch{}
    }
    return guestId;
  }
  const ready = start();
  return {
    save,
    async feedback(category,message,userId){
      await ready;
      if(!client)throw Error("Offline");
      const {data:auth,error:sessionError}=await client.auth.getSession();
      if(sessionError||auth.session?.user.id!==userId)return "session_changed";
      const {data,error}=await client.rpc("submit_nexita_feedback",{
        p_category:category,p_message:message,p_guest:userId?null:guestSender()
      }).abortSignal(AbortSignal.timeout(15000));
      if(error)throw error;
      return data;
    },
    async rankings(){
      await ready;
      if(!client)throw Error("Offline");
      const {data,error}=await client.rpc("nexita_rankings");
      if(error)throw error;
      return data;
    },
    async rankingPhoto(path){
      const {data,error}=await client.storage.from("nexita-avatars").download(path);
      if(error)throw error;
      return data;
    },
    async setRanked(id,ranked){
      if(current?.id!==id)throw Error("Sign in required");
      const {data,error}=await client.from("nexita_profiles").update({ranked})
        .eq("user_id",id).select("ranked").single();
      if(error)throw error;
      return data.ranked;
    },
    get conflict(){ return !!current?.conflict; },
    async reconcile() {
      const account=current;
      if (!account?.conflict || account.busy) return;
      account.busy=true;
      try {
        const {data,error}=await client.from(table).select("progress,revision").eq("user_id",account.id).single();
        if (current!==account) return;
        if (error || !data) throw error;
        account.revision=data.revision;
        account.conflict=false;
        ui.merge(data.progress);
      } catch {
        if (current===account) ui.status("Gagal memuat progres. Coba gabungkan lagi.");
      } finally {
        account.busy=false;
        flush(account);
      }
    },
    editProfile(user,onSave){
      if(current?.id===user.id) NexitaProfile.edit(client,user,onSave);
    },
    async login(method,email,token) {
      await ready;
      if (!client) throw Error("Layanan akun online belum tersedia. Kamu tetap bisa menjelajah sebagai tamu.");
      let result;
      if (method === "google") {
        sessionStorage.setItem("nx-return-page", JSON.stringify({
          hash: location.hash || "#beranda",
          welcomeOpen: history.state?.welcomeOpen === true,
          returningVisitor: history.state?.returningVisitor === true
        }));
        result = await client.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname}});
      } else if (method === "send") {
        result = await client.auth.signInWithOtp({email,options:{shouldCreateUser:true}});
      } else {
        result = await client.auth.verifyOtp({email,token,type:"email"});
      }
      if (result.error) {
        if (result.error.status === 429) throw Error("Terlalu banyak permintaan. Tunggu sebentar sebelum mencoba lagi.");
        throw Error(method === "verify" ? "Kode salah atau kedaluwarsa. Periksa kode terbaru." : "Permintaan gagal. Periksa koneksi lalu coba lagi.");
      }
    },
    async logout() {
      if (current && (current.next || current.busy || current.conflict) &&
          !confirm(NexitaLanguage.text("Progres terakhir belum tersimpan. Tetap keluar dan abaikan perubahan?"))) return;
      const {error} = await client.auth.signOut({scope:"local"});
      if (error) ui.notice("Gagal keluar. Periksa koneksi dan coba lagi.");
    }
  };
};

// Read once before the welcome screen is mounted or removed.
window.NexitaAccount.consumeReturnView = function () {
  try {
    const saved = sessionStorage.getItem("nx-return-page");
    sessionStorage.removeItem("nx-return-page");
    if (saved?.startsWith("#")) return {hash:saved};
    const view = JSON.parse(saved);
    if (typeof view?.hash === "string" && view.hash.startsWith("#")) return view;
  } catch {}
  return null;
};
