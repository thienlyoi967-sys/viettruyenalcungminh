
const SC=[['login','Đăng nhập'],['dash','Tổng quan'],['studio','AI Story Studio'],['edit','Trình soạn thảo'],['char','Character Studio'],['world','World Builder'],['lib','Thư viện'],['set','Cài đặt'],['notif','Thông báo'],['admD','Admin: Tổng quan'],['admS','Admin: Truyện'],['admU','Admin: Người dùng'],['admAI','Admin: AI'],['admC','Admin: Nội dung'],['admCh','Admin: Nhân vật']];
const ID=SC.map(s=>s[0]);
const IMG=SC.map((s,i)=>'images/s'+String(i+1).padStart(2,'0')+'.jpg');
// nav người dùng: [tổng quan, studio, soạn thảo, nhân vật, thế giới, thư viện, cài đặt, thông báo, đăng xuất]
const UN=ys=>[['dash','Tổng quan'],['studio','AI Story Studio'],['edit','Trình soạn thảo'],['char','Character Studio'],['world','World Builder'],['lib','Thư viện truyện'],['set','Cài đặt'],['notif','Thông báo'],['login','Đăng xuất']].map((n,i)=>[12,ys[i]-22,208,44,n[0],n[1]]);
const TOPBAR=[[1520,22,42,44,'notif','Chuông thông báo'],[1572,12,64,60,'set','Ảnh đại diện / Cài đặt']];
const AN=l=>l.map(([y,t,n])=>[14,y-22,208,44,t,n]);
const U1=[197,253,304,355,404,453,619,657,733];
const HS={
 login:[[1095,575,510,56,'dash','Đăng nhập'],[1090,150,260,62,null,'Tab Đăng nhập'],[1360,150,245,62,null,'Tab Đăng ký'],[1482,528,125,24,null,'Quên mật khẩu'],[1552,462,36,34,null,'Hiện/ẩn mật khẩu'],[1096,364,508,66,null,'Ô Email'],[1096,440,508,66,null,'Ô Mật khẩu'],[1096,525,190,28,null,'Ghi nhớ đăng nhập'],[1360,780,135,28,null,'Đăng ký ngay'],[1505,30,120,45,null,'Chuyển sáng/tối']],
 dash:[...UN(U1),...TOPBAR,[275,258,255,48,'studio','Bắt đầu sáng tác ngay'],[722,675,215,40,'edit','Tiếp tục viết'],[938,470,100,24,'lib','Xem tất cả truyện'],[262,15,445,50,'lib','Tìm kiếm'],[1338,26,44,36,null,'Chuyển sáng/tối'],[1140,800,0,0,null,'']],
 studio:[...UN(U1),...TOPBAR,[283,713,683,54,'edit','Bắt đầu sáng tác ngay'],[262,15,455,50,'lib','Tìm kiếm'],[1538,322,115,24,'lib','Xem tất cả mẫu truyện'],[283,395,683,46,null,'Ô Ý tưởng'],[306,484,100,26,null,'Chọn thể loại'],[1600,830,60,60,null,'Gợi ý tiếp theo']],
 edit:[...UN([199,254,306,355,404,453,619,657,733]),...TOPBAR,[1428,238,215,50,null,'Quản lý chương'],[1212,238,198,50,null,'Cài đặt truyện'],[1014,238,180,50,null,'Xuất truyện'],[844,238,150,50,null,'Xem trước'],[610,333,165,44,null,'Thêm chương'],[940,395,115,40,null,'AI hỗ trợ'],[1478,613,150,30,null,'Áp dụng gợi ý'],[860,871,122,42,null,'Lưu nháp'],[994,871,192,42,null,'Tiếp tục viết'],[1216,708,206,44,null,'Viết tiếp đoạn này'],[1436,708,206,44,null,'Tạo đoạn hội thoại'],[1216,750,206,44,null,'Mô tả cảnh vật'],[1436,750,206,44,null,'Tạo chương mới'],[1210,443,70,34,null,'Gợi ý nội dung'],[1342,443,94,34,null,'Mở rộng'],[1440,443,94,34,null,'Sửa câu']],
 char:[...UN([197,252,302,353,403,452,614,652,728]),...TOPBAR,[265,760,282,52,null,'Tạo nhân vật'],[1262,303,114,32,null,'Chỉnh sửa hồ sơ'],[258,222,187,46,null,'Tab Tạo nhân vật'],[452,222,195,46,null,'Tab Quản lý nhân vật'],[655,222,180,46,null,'Tab Thư viện mẫu'],[840,222,195,46,null,'Tab Quan hệ nhân vật'],[1478,720,170,26,null,'Xem tất cả nhân vật'],[1280,722,100,26,null,'Xem chi tiết quan hệ'],[265,338,282,320,null,'Ảnh nhân vật / Thay ảnh']],
 world:[...UN(U1),...TOPBAR,[1488,260,168,44,null,'Tạo thế giới mới'],[248,260,175,44,null,'Tab Bản đồ thế giới'],[430,260,235,44,null,'Tab Vương quốc & Thành phố'],[678,260,130,44,null,'Tab Địa danh'],[820,260,190,44,null,'Tab Lịch sử & Sự kiện'],[1018,260,215,44,null,'Tab Hệ thống phép thuật'],[1560,740,70,36,null,'Chỉnh sửa khu vực'],[490,600,100,26,null,'Xem tất cả vùng đất']],
 lib:[...UN(U1),...TOPBAR,[275,230,210,44,null,'Khám phá ngay'],[257,403,233,320,null,'Mở truyện hot #1'],[507,403,233,320,null,'Mở truyện hot #2'],[754,403,233,320,null,'Mở truyện hot #3'],[999,403,233,320,null,'Mở truyện hot #4'],[1140,365,100,24,null,'Xem tất cả truyện hot'],[258,300,106,40,null,'Lọc: Tất cả'],[1550,305,100,32,null,'Xem thêm thể loại']],
 set:[...UN([200,255,305,355,405,455,519,571,659]),...TOPBAR,[785,337,195,44,null,'Chỉnh sửa hồ sơ'],[1394,870,264,54,null,'Lưu thay đổi'],[268,871,192,52,null,'Xóa tài khoản'],[1493,790,148,40,null,'Đổi mật khẩu'],[265,255,190,50,null,'Tab Hồ sơ'],[460,255,200,50,null,'Tab Giao diện'],[668,255,200,50,null,'Tab Ngôn ngữ'],[876,255,200,50,null,'Tab Bảo mật'],[1084,255,200,50,null,'Tab Thông báo'],[1020,385,170,142,null,'Giao diện Sáng'],[1208,385,170,142,null,'Giao diện Tối'],[1582,700,60,36,null,'Bật/tắt thông báo']],
 notif:[...UN([201,255,305,356,406,455,511,563,660]),...TOPBAR,[1436,260,220,42,null,'Đánh dấu đã đọc tất cả'],[254,255,165,46,null,'Tab Tất cả'],[432,255,200,46,null,'Tab Hoạt động tài khoản'],[655,255,200,46,null,'Tab Truyện & Sáng tác'],[868,255,130,46,null,'Tab Hệ thống'],[1316,584,150,40,null,'Lọc: Tất cả'],[1480,584,160,40,null,'Lọc: Chưa đọc'],[1316,636,150,40,null,'Lọc: Đã đọc'],[1480,636,160,40,null,'Lọc: Quan trọng'],[254,322,1034,84,null,'Mở thông báo 1'],[254,508,1034,84,null,'Mở thông báo 3']],
 admD:[...AN([[201,'admD','Tổng quan'],[254,'admS','Quản lý truyện'],[304,'admU','Quản lý người dùng'],[354,'admCh','Quản lý nhân vật']]),[270,745,105,78,'admS','Duyệt truyện mới'],[393,745,105,78,'admU','Quản lý người dùng'],[516,745,105,78,'admC','Kiểm duyệt nội dung'],[638,745,105,78,null,'Xem thống kê'],[270,835,105,72,null,'Cài đặt hệ thống'],[393,835,105,72,null,'Gửi thông báo'],[1482,25,40,40,null,'Chuông'],[1525,15,125,56,null,'Menu Admin']],
 admS:[...AN([[200,'admD','Tổng quan'],[253,'admS','Quản lý truyện'],[304,'admU','Quản lý người dùng'],[355,'admCh','Quản lý nhân vật']]),[1432,103,222,52,null,'Đăng truyện mới'],[1108,418,102,40,null,'Xem truyện'],[1325,748,300,40,null,'Xem chi tiết'],[1320,826,70,72,null,'Duyệt nhanh'],[1403,826,70,72,null,'Từ chối'],[1490,826,70,72,null,'Chỉnh sửa'],[1572,826,70,72,null,'Báo cáo'],[262,322,160,50,null,'Lọc: Tất cả'],[437,322,182,50,null,'Lọc: Đang đăng'],[634,322,170,50,null,'Lọc: Đã duyệt'],[820,322,160,50,null,'Lọc: Bị từ chối'],[998,322,150,50,null,'Lọc: Báo cáo']],
 admU:[...AN([[201,'admD','Tổng quan'],[254,'admS','Quản lý truyện'],[305,'admU','Quản lý người dùng'],[356,'admCh','Quản lý nhân vật']]),[1473,343,180,44,null,'Thêm người dùng'],[1595,682,45,30,null,'Khóa tài khoản'],[262,342,170,46,null,'Lọc: Tất cả'],[456,342,200,46,null,'Lọc: Độc giả'],[655,342,170,46,null,'Lọc: Tác giả'],[1030,342,120,46,null,'Lọc: Đã khóa']],
 admAI:[...AN([[200,'admD','Tổng quan'],[253,'admS','Quản lý truyện'],[303,'admU','Quản lý người dùng'],[354,'admCh','Quản lý nhân vật'],[652,'admAI','Quản lý AI'],[698,'admC','Quản lý nội dung']]),[1410,617,222,46,null,'Cập nhật mô hình'],[1315,878,322,46,null,'Lưu cài đặt'],[1595,846,24,28,null,'Giới hạn mỗi ngày'],[1170,718,95,22,null,'Xem tất cả nhật ký'],[1594,745,40,28,null,'Bật AI Chat']],
 admC:[...AN([[201,'admD','Tổng quan'],[248,'admS','Quản lý truyện'],[295,'admU','Quản lý người dùng'],[342,'admAI','Quản lý AI'],[393,'admC','Quản lý nội dung']]),[260,320,120,44,null,'Lọc: Tất cả'],[392,320,115,44,null,'Lọc: Truyện'],[1233,835,100,70,null,'Duyệt hàng loạt'],[1318,835,100,70,null,'Xóa hàng loạt'],[1456,835,100,70,null,'Ẩn nội dung'],[1546,835,100,70,null,'Thêm thể loại'],[620,862,38,38,null,'Thêm tag']],
 admCh:[...AN([[201,'admD','Tổng quan'],[249,'admS','Quản lý truyện'],[297,'admU','Quản lý người dùng'],[345,'admAI','Quản lý AI'],[397,'admC','Quản lý nội dung'],[447,'admCh','Quản lý nhân vật']]),[1476,320,178,46,null,'Thêm nhân vật'],[1290,872,350,40,null,'Xem chi tiết'],[1538,390,100,28,null,'Chỉnh sửa nhân vật']]
};
/* ================= Chức năng thật: Supabase + AI ================= */
const LS=localStorage,SS=sessionStorage,REM='vt_remember',$=id=>document.getElementById(id);
let CFG=(window.VT_CONFIG&&VT_CONFIG.url&&VT_CONFIG.anon?VT_CONFIG:JSON.parse(LS.getItem('vt_cfg')||'null'))||{url:'',anon:''},sb=null,ME=null,CATS=[];
const store={getItem:k=>LS.getItem(k)??SS.getItem(k),setItem:(k,v)=>(LS.getItem(REM)==='0'?SS:LS).setItem(k,v),removeItem:k=>{LS.removeItem(k);SS.removeItem(k)}};
const im=$('im'),hs=$('hs'),ov=$('ov'),tt=$('t'),wrap=$('wrap');
const f=n=>(n*100/1672).toFixed(3)+'cqw',esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function el(tag,x,y,w,h,css='',html='',p=ov){const e=document.createElement(tag);e.style.cssText=`position:absolute;left:${x/16.72}%;top:${y/9.41}%;width:${w/16.72}%;height:${h/9.41}%;box-sizing:border-box;${css}`;if(html)e.innerHTML=html;p.appendChild(e);return e}
let tm;const toast=m=>{tt.textContent=m;tt.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>tt.classList.remove('on'),3200)};
function modal(title,html){const m=document.createElement('div');m.className='md';m.innerHTML=`<div class="mb"><h3>${title}</h3><div class="mc">${html}</div><button class="mx">Đóng</button></div>`;m.onclick=e=>{if(e.target===m||e.target.classList.contains('mx'))m.remove()};document.body.appendChild(m);return m}
const viErr=m=>{m=(m||'').toLowerCase();return !navigator.onLine||m.includes('failed to fetch')||m.includes('network')?'Không thể kết nối. Hãy kiểm tra mạng rồi thử lại.':m.includes('invalid login')?'Email hoặc mật khẩu không đúng.':m.includes('email not confirmed')?'Tài khoản chưa được xác thực. Hãy kiểm tra email của bạn.':m.includes('already')?'Email này đã được đăng ký.':m.includes('rate limit')||m.includes('too many')?'Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút.':m.includes('password')?'Mật khẩu chưa hợp lệ (tối thiểu 8 ký tự).':'Đã có lỗi xảy ra. Vui lòng thử lại.'};
const ALLOW=new Set('B STRONG I EM U P BR DIV UL OL LI H2 H3 BLOCKQUOTE SPAN'.split(' ')),DROP=new Set('SCRIPT STYLE IFRAME OBJECT EMBED LINK META SVG MATH'.split(' '));
function clean(p){[...p.childNodes].forEach(n=>{if(n.nodeType===3)return;if(n.nodeType!==1){p.removeChild(n);return}if(DROP.has(n.tagName)){p.removeChild(n);return}clean(n);if(!ALLOW.has(n.tagName)){while(n.firstChild)p.insertBefore(n.firstChild,n);p.removeChild(n);return}const ta=n.style.textAlign;[...n.attributes].forEach(a=>n.removeAttribute(a.name));if(['left','center','right','justify'].includes(ta))n.style.textAlign=ta})}
const sanitize=h=>{const d=new DOMParser().parseFromString(h||'','text/html');clean(d.body);return d.body.innerHTML};
const toText=h=>(new DOMParser().parseFromString((h||'').replace(/<\/(p|div|li|h2|h3|blockquote)>|<br\s*\/?>/gi,'\n'),'text/html').body.textContent||'').trim();
const words=t=>t.trim().split(/\s+/).filter(Boolean).length;
async function callAI(feature,body={}){if(!navigator.onLine)throw new Error('Không có kết nối mạng.');const{data,error}=await sb.functions.invoke('ai',{body:{feature,...body}});if(error){let m='Không gọi được AI. Vui lòng thử lại.';try{const j=await error.context.json();if(j?.message)m=j.message}catch{}throw new Error(m)}if(data?.error)throw new Error(data.message);return data}

/* ---------- khởi động ---------- */
function connect(){sb=supabase.createClient(CFG.url,CFG.anon,{auth:{storage:store,persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});sb.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY'){AM='reset';show('login')}})}
function setup(){const m=modal('Kết nối Supabase',`<p>Dán thông tin trong Supabase › Project Settings › API (khóa <b>anon</b>, không dùng service_role).</p><input id="cu" class="in2" placeholder="https://xxxx.supabase.co" value="${esc(CFG.url)}"><input id="ck" class="in2" placeholder="anon public key" value="${esc(CFG.anon)}"><button class="b2" id="cs">Lưu &amp; kết nối</button>`);
 m.querySelector('#cs').onclick=()=>{const u=$('cu').value.trim(),k=$('ck').value.trim();if(!/^https:\/\/.+/.test(u)||k.length<20)return toast('Hãy nhập URL (https://…) và anon key hợp lệ.');LS.setItem('vt_cfg',JSON.stringify({url:u,anon:k}));location.reload()}}
async function loadProfile(uid){const r=await sb.from('profiles').select('id,display_name,status').eq('id',uid).single();if(r.error||!r.data){toast('Không tải được hồ sơ. Hãy kiểm tra đã chạy đủ file SQL.');return false}if(r.data.status==='locked'){await sb.auth.signOut();toast('Tài khoản của bạn đã bị khóa.');return false}const ro=await sb.from('user_roles').select('role').eq('user_id',uid);ME={id:uid,email:(await sb.auth.getUser()).data?.user?.email,name:r.data.display_name,admin:!!ro.data?.some(x=>x.role==='admin')};return true}
async function boot(){if(!CFG.url||!CFG.anon){show('login');return setup()}connect();const{data}=await sb.auth.getSession();if(data.session&&await loadProfile(data.session.user.id))return show('dash');show('login')}
const needLogin=()=>{if(ME)return false;toast('Hãy đăng nhập để tiếp tục.');return true};

/* ---------- Đăng nhập / đăng ký / quên mật khẩu ---------- */
let AM='login',REMEMBER=false,BUSY=false;
const FONT=`font-family:'Be Vietnam Pro',sans-serif;`;
function loginLayer(){
 if(AM!=='login')return authCard();
 const C='#f6f3f8',st=`background:${C};border:0;outline:0;${FONT}font-size:${f(16)};color:#1e1b4b;`;
 const em=el('input',1160,368,385,58,st);em.id='lem';em.type='email';em.placeholder='Email';em.autocomplete='email';
 const pw=el('input',1160,444,395,58,st);pw.id='lpw';pw.type='password';pw.placeholder='Mật khẩu';pw.autocomplete='current-password';
 [em,pw].forEach(i=>i.onkeydown=e=>e.key==='Enter'&&doLogin());
 const cb=el('div',1096,527,24,24,`background:#fff;border:2px solid #7c4dff;border-radius:${f(5)};color:#7c4dff;text-align:center;line-height:${f(20)};font-size:${f(16)};font-weight:700`,REMEMBER?'✓':'');cb.id='lcb';
 el('div',1096,553,510,20,`color:#e11d48;${FONT}font-size:${f(13)};`).id='lerr';
}
const setErr=m=>{const e=$('lerr')||$('aerr');if(e)e.textContent=m||''};
async function doLogin(){if(BUSY)return;const e=$('lem').value.trim(),p=$('lpw').value;if(!e||!p)return setErr('Hãy nhập email và mật khẩu.');if(!e.includes('@'))return setErr('Hiện chỉ đăng nhập bằng email.');
 if(!CFG.url)return setup();BUSY=true;setErr('Đang đăng nhập…');LS.setItem(REM,REMEMBER?'1':'0');
 const r=await sb.auth.signInWithPassword({email:e,password:p});BUSY=false;if(r.error)return setErr(viErr(r.error.message));
 if(!await loadProfile(r.data.user.id))return setErr('Không thể đăng nhập.');show('dash')}
function authCard(){
 const c=el('div',1053,122,589,713,`background:#fff;border-radius:${f(30)};box-shadow:0 20px 50px rgba(60,60,160,.25);padding:${f(34)};overflow:auto;${FONT}`);
 const tabs=`<div class="tb"><b data-a="tlogin">Đăng nhập</b><b data-a="tregister" class="${AM==='register'?'on':''}">Đăng ký</b></div>`;
 const H=(t,s)=>`<h2 class="h2">${t}</h2><p class="sb">${s}</p>`,err='<div id="aerr" class="er"></div>';
 c.innerHTML={register:tabs+H('Tạo tài khoản','Bắt đầu hành trình sáng tác của bạn')+`<input id="rn" class="in2" maxlength="60" placeholder="Tên hiển thị"><input id="re" class="in2" type="email" placeholder="Email"><input id="rp" class="in2" type="password" placeholder="Mật khẩu (tối thiểu 8 ký tự)"><input id="rc" class="in2" type="password" placeholder="Nhập lại mật khẩu">${err}<button class="b2" data-a="register">🚀 Đăng ký →</button><p class="sb">Đã có tài khoản? <b data-a="tlogin" class="lk">Đăng nhập</b></p>`,
  forgot:H('Quên mật khẩu','Nhập email để nhận liên kết đặt lại mật khẩu')+`<input id="fe" class="in2" type="email" placeholder="Email">${err}<button class="b2" data-a="forgot">Gửi liên kết →</button><p class="sb"><b data-a="tlogin" class="lk">← Quay lại đăng nhập</b></p>`,
  reset:H('Đặt lại mật khẩu','Nhập mật khẩu mới cho tài khoản của bạn')+`<input id="np" class="in2" type="password" placeholder="Mật khẩu mới (tối thiểu 8 ký tự)"><input id="nc" class="in2" type="password" placeholder="Nhập lại mật khẩu mới">${err}<button class="b2" data-a="reset">Cập nhật mật khẩu →</button>`,
  sent:H('Kiểm tra email của bạn',c.dataset.msg||'Chúng tôi đã gửi liên kết cho bạn. Hãy mở email để tiếp tục.')+`<button class="b2" data-a="tlogin">Về trang đăng nhập</button>`}[AM];
 c.querySelectorAll('input').forEach(i=>i.onkeydown=e=>e.key==='Enter'&&c.querySelector('.b2')?.click());
 c.onclick=async e=>{const a=e.target.dataset.a;if(!a)return;
  if(a==='tlogin'){AM='login';return show('login')}if(a==='tregister'){AM='register';return show('login')}
  if(BUSY||!sb)return;const v=id=>$(id)?.value.trim(),mail=location.href.split('#')[0].split('?')[0];
  if(a==='register'){const n=v('rn'),m=v('re'),p=$('rp').value;if(!n||!m)return setErr('Hãy nhập tên hiển thị và email.');if(p.length<8)return setErr('Mật khẩu tối thiểu 8 ký tự.');if(p!==$('rc').value)return setErr('Mật khẩu nhập lại không khớp.');
   BUSY=true;setErr('Đang tạo tài khoản…');LS.setItem(REM,'1');const r=await sb.auth.signUp({email:m,password:p,options:{data:{display_name:n},emailRedirectTo:mail}});BUSY=false;
   if(r.error)return setErr(viErr(r.error.message));if(r.data.user&&r.data.user.identities?.length===0)return setErr('Email này đã được đăng ký.');
   if(r.data.session){await loadProfile(r.data.user.id);return show('dash')}AM='sent';show('login');$('ov').firstChild.dataset.msg=`Liên kết xác thực đã gửi tới ${m}. Hãy mở liên kết để kích hoạt tài khoản rồi đăng nhập.`;authCard.msg=1}
  if(a==='forgot'){const m=v('fe');if(!m)return setErr('Hãy nhập email.');BUSY=true;const r=await sb.auth.resetPasswordForEmail(m,{redirectTo:mail});BUSY=false;if(r.error)return setErr(viErr(r.error.message));AM='sent';show('login')}
  if(a==='reset'){const p=$('np').value;if(p.length<8)return setErr('Mật khẩu tối thiểu 8 ký tự.');if(p!==$('nc').value)return setErr('Mật khẩu nhập lại không khớp.');BUSY=true;const r=await sb.auth.updateUser({password:p});BUSY=false;if(r.error)return setErr(viErr(r.error.message));toast('Đã đặt lại mật khẩu.');const s=(await sb.auth.getSession()).data.session;AM='login';if(s&&await loadProfile(s.user.id))show('dash');else show('login')}}}

/* ---------- AI Story Studio ---------- */
const GENRES=[['★ Fantasy','Fantasy',305,483,105],['⚔ Hành động','Hành động',425,483,126],['♥ Tình cảm','Tình cảm',567,483,119],['☄ Khoa học viễn tưởng','Khoa học viễn tưởng',700,483,190],['🔍 Trinh thám','Trinh thám',305,523,121],['⛰ Phiêu lưu','Phiêu lưu',442,523,111],['☺ Hài hước','Hài hước',567,523,117],['👻 Kinh dị','Kinh dị',697,523,99],['Khác ▾','*',811,523,79]];
const STYLES=['Văn phong nhẹ nhàng, cuốn hút','Hào hùng, kịch tính','Lãng mạn, trữ tình','Hài hước, dí dỏm','U tối, bí ẩn','Giản dị, đời thường'];
const SF={genre:'Fantasy',idea:'',title:'',main:'',n:10,style:STYLES[0]};
function studioLayer(){
 const inp=(x,y,w,h,k,ph)=>{const i=el('input',x,y,w,h,`background:#f7f7fc;border:1px solid #dcd9f3;border-radius:${f(10)};padding:0 ${f(14)};${FONT}font-size:${f(15)};color:#1e1b4b;outline:0`);i.placeholder=ph;i.value=SF[k];i.oninput=()=>SF[k]=i.value;i.id='sf_'+k;return i};
 inp(284,394,682,46,'idea','Ví dụ: Một cậu bé phát hiện ra thế giới phép thuật...');inp(284,596,246,40,'title','Nhập tên truyện…');inp(549,596,223,40,'main','Nhập tên nhân vật…');
 const sel=(x,y,w,h,k,opts,fmt)=>{const s=el('select',x,y,w,h,`background:#f7f7fc;border:1px solid #dcd9f3;border-radius:${f(10)};padding:0 ${f(10)};${FONT}font-size:${f(15)};color:#1e1b4b;outline:0;appearance:none;-webkit-appearance:none`,opts.map(o=>`<option value="${o}" ${o==SF[k]?'selected':''}>${fmt(o)}</option>`).join(''));s.onchange=()=>SF[k]=k==='n'?+s.value:s.value};
 sel(790,596,138,40,'n',[5,10,15,20,30,50],o=>o+' chương');sel(340,675,590,30,'style',STYLES,o=>o);
 el('div',283,478,684,80,'background:#f7f6fc');
 GENRES.forEach(([lab,val,x,y,w])=>{const on=SF.genre===val||(val==='*'&&!GENRES.some(g=>g[1]===SF.genre)&&SF.genre);const c=el('div',x,y,w,28,`border-radius:99px;display:flex;align-items:center;justify-content:center;cursor:pointer;white-space:nowrap;${FONT}font-size:${f(13.5)};${on?'background:linear-gradient(90deg,#3b6cf6,#7c4dff);color:#fff;border:1px solid transparent':'background:#fff;color:#334155;border:1px solid #dcd9f3'}`,on&&val==='*'?SF.genre:lab);
  c.onclick=()=>{if(val==='*'){const m=modal('Chọn thể loại khác',CATS.map(c=>`<button class="b2 sm" data-g="${esc(c.name)}">${esc(c.name)}</button>`).join('')+'<button class="b2 sm" data-g="">Không chọn thể loại</button>');m.onclick=e=>{if(e.target.dataset.g!==undefined){SF.genre=e.target.dataset.g;m.remove();show('studio')}else if(e.target===m)m.remove()}}else{SF.genre=val;show('studio')}}});
}
async function createStory(){
 if(needLogin())return;const idea=SF.idea.trim();let title=SF.title.trim();
 if(!title&&!idea)return toast('Hãy nhập ý tưởng hoặc tên truyện.');
 toast('Đang tạo truyện…');
 if(!title){try{const r=await callAI('idea',{genre:SF.genre,hint:idea});title=(r.data?.ideas?.[0]?.title||'').slice(0,200)}catch(e){return toast('Chưa tạo được tên truyện bằng AI ('+e.message+'). Hãy tự đặt tên truyện.')}}
 const cat=CATS.find(c=>c.name===SF.genre);
 const s=await sb.from('stories').insert({author_id:ME.id,title,summary:idea||null,category_id:cat?.id||null,writing_style:SF.style,planned_chapters:SF.n}).select('id').single();
 if(s.error||!s.data)return toast('Không tạo được truyện. Vui lòng thử lại.');
 const id=s.data.id,c=await sb.from('story_chapters').insert({story_id:id,chapter_no:1,title:'Chương 1'});
 let ce=false;if(SF.main.trim())ce=!!(await sb.from('characters').insert({owner_id:ME.id,story_id:id,name:SF.main.trim(),role:'main'})).error;
 Object.assign(SF,{idea:'',title:'',main:''});toast(c.error||ce?'Truyện đã tạo nhưng một số mục chưa lưu được.':'Đã tạo truyện mới!');await openStory(id);show('edit')}
const SAMPLES=[['Fantasy','Thế Giới Song Song','Bước vào thế giới song song kỳ ảo, nơi ước mơ trở thành sự thật.'],['Hành động','Thanh Xuân Vĩnh Cửu','Tuổi trẻ, ước mơ và tình yêu trên hành trình trưởng thành.'],['Tình cảm','Ký Ức Mùa Hoa Anh Đào','Một chuyện tình đẹp dưới hoa anh đào.'],['Khoa học viễn tưởng','Hành Tinh Tương Lai','Khám phá vũ trụ và những bí ẩn chưa lời giải.']];
const PILLS=['Một cuộc phiêu lưu kỳ thú trong thế giới phép thuật','Câu chuyện tình yêu xuyên thời gian','Cuộc chiến giữa ánh sáng và bóng tối','Hành trình khám phá vũ trụ bao la'];

/* ---------- Trình soạn thảo ---------- */
const E={story:null,chs:[],cur:null,latest:null,dirty:false,snap:0,timer:0,pend:null,sel:null};let ED=null;
const MODS={pending:'Chờ duyệt',approved:'Đã duyệt',rejected:'Bị từ chối',hidden:'Đã ẩn'};
async function openStory(id){const s=await sb.from('stories').select('id,title,summary,category_id,progress_status,is_public,moderation_status,story_categories(name)').eq('id',id).maybeSingle();if(s.error||!s.data)return toast('Không mở được truyện.');
 const c=await sb.from('story_chapters').select('id,chapter_no,title,word_count,is_draft').eq('story_id',id).order('chapter_no');if(c.error)return toast('Không tải được danh sách chương.');
 Object.assign(E,{story:s.data,chs:c.data,cur:c.data[0]?.id||null,latest:null,dirty:false,pend:null})}
async function editLayer(){
 if(!E.story){const r=await sb.from('stories').select('id').eq('author_id',ME.id).order('updated_at',{ascending:false}).limit(1);if(r.error)return toast('Không tải được danh sách truyện.');if(!r.data[0]){toast('Bạn chưa có truyện nào. Hãy tạo truyện ở AI Story Studio.');return show('studio')}await openStory(r.data[0].id)}
 const HB='background:#eae9fd',cov=(x,y,w,h,bg)=>el('div',x,y,w,h,'background:'+bg);
 cov(437,234,300,32,'#eae9fd').id='e_title';cov(436,268,330,30,'#eae9fd').id='e_meta';cov(262,330,680,52,'#eceafe').id='e_tabs';cov(940,345,240,28,'#eceafe').id='e_save';
 cov(262,447,925,315,'#fcfbfe').id='e_page';cov(270,872,560,40,'#f8f5fe').id='e_stat';cov(1222,540,400,66,'#eae9fe').id='e_sug';
 const pg=$('e_page');pg.style.cssText+='overflow:hidden';
 pg.innerHTML=`<input id="ct" maxlength="200" class="ct" placeholder="Tên chương"><div class="dv">━━ ✦ ━━</div><div id="ed" class="edx" contenteditable="true" data-ph="Bắt đầu viết câu chuyện của bạn…"></div>`;
 ED=$('ed');ED.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))};ED.oninput=()=>touch();$('ct').oninput=e=>touch(e.target.value);
 renderHead();renderTabs();setSug('Chọn một thao tác AI bên dưới. Kết quả sẽ hiện ở đây.');
 if(E.cur)await loadChapter(E.cur);else{ED.contentEditable='false';$('ct').disabled=true;ED.dataset.ph='Truyện chưa có chương. Bấm “Thêm chương”.'}
}
function renderHead(){const s=E.story,cat=Array.isArray(s.story_categories)?s.story_categories[0]?.name:s.story_categories?.name;
 $('e_title').innerHTML=`<div class="et">${esc(s.title)} <span style="color:#7c4dff">✎</span></div>`;
 $('e_meta').innerHTML=`<div class="em"><span class="chp">★ ${esc(cat||'Chưa chọn thể loại')}</span> <span class="ok">✓ ${E.chs.length} chương</span> · <span class="ok" style="color:${s.progress_status==='completed'?'#2563eb':'#059669'}">● ${s.progress_status==='completed'?'Hoàn thành':'Đang viết'}</span></div>`}
function renderTabs(){$('e_tabs').innerHTML=`<div class="tabs2">${E.chs.map(c=>`<button class="tab2 ${c.id===E.cur?'on':''}" data-id="${c.id}">▣ ${esc(c.title)}</button>`).join('')}<button class="tab2 add" data-add="1">＋ Thêm chương</button></div>`;
 $('e_tabs').onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.add)return addChapter();if(b.dataset.id&&b.dataset.id!==E.cur){if(!await flush())return toast('Chưa lưu được chương hiện tại. Hãy kiểm tra kết nối.');E.cur=b.dataset.id;renderTabs();await loadChapter(E.cur)}}}
async function loadChapter(id){const r=await sb.from('story_chapters').select('title,content').eq('id',id).single();if(r.error||!r.data)return toast('Không tải được nội dung chương.');
 ED.contentEditable='true';$('ct').disabled=false;ED.innerHTML=sanitize(r.data.content||'');$('ct').value=r.data.title;
 E.latest={id,title:r.data.title,html:ED.innerHTML,words:words(ED.innerText)};E.dirty=false;E.snap=0;setState('saved');stats()}
function stats(){const w=E.latest?.words||0;$('e_stat').innerHTML=`<div class="es">▤ ${w>=1000?(w/1000).toFixed(1)+'k':w} từ &nbsp; 🕒 ${Math.max(1,Math.ceil(w/200))} phút đọc &nbsp; <span id="e_st"></span></div>`;setState(E.state||'saved')}
function setState(s){E.state=s;const m={saved:['✔ Đã lưu','#059669'],saving:['Đang lưu…','#64748b'],dirty:['● Chưa lưu','#d97706'],error:['⚠ Lỗi lưu – sẽ thử lại','#e11d48']}[s];const a=$('e_st');if(a){a.textContent=m[0];a.style.color=m[1]}const b=$('e_save');if(b)b.innerHTML=`<div class="es" style="text-align:right;color:${m[1]}">${s==='saved'?'✔ Lưu tự động: '+new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})+', '+new Date().toLocaleDateString('vi-VN'):m[0]}</div>`}
function touch(t){if(!ED||!E.cur)return;E.latest={id:E.cur,title:t??E.latest?.title??$('ct').value,html:ED.innerHTML,words:words(ED.innerText)};E.dirty=true;stats();setState('dirty');clearTimeout(E.timer);E.timer=setTimeout(()=>flush(),1500)}
async function flush(snap=false){const l=E.latest;if(!l||(!E.dirty&&!snap))return true;clearTimeout(E.timer);setState('saving');const html=sanitize(l.html),name=l.title.trim()||'Chưa đặt tên';
 const r=await sb.from('story_chapters').update({title:name,content:html,word_count:l.words}).eq('id',l.id);if(r.error){setState('error');return false}
 if(E.latest===l)E.dirty=false;setState(E.dirty?'dirty':'saved');const c=E.chs.find(x=>x.id===l.id);if(c){c.title=name;c.word_count=l.words;renderTabs()}
 if(snap||Date.now()-E.snap>300000){E.snap=Date.now();await sb.from('chapter_versions').insert({chapter_id:l.id,title:name,content:html,word_count:l.words,created_by:ME.id})}return true}
window.addEventListener('beforeunload',e=>{if(E.dirty){e.preventDefault();e.returnValue=''}});window.addEventListener('online',()=>{if(E.dirty)flush()});
async function addChapter(){if(!E.story)return;if(!await flush())return toast('Chưa lưu được chương hiện tại.');const no=(E.chs[E.chs.length-1]?.chapter_no||0)+1;
 const r=await sb.from('story_chapters').insert({story_id:E.story.id,chapter_no:no,title:`Chương ${no}`}).select('id,chapter_no,title,word_count,is_draft').single();if(r.error||!r.data)return toast('Không tạo được chương mới.');
 E.chs.push(r.data);E.cur=r.data.id;renderHead();renderTabs();await loadChapter(r.data.id);toast('Đã thêm chương mới.')}
const cmd=c=>{if(!ED||!E.cur)return;ED.focus();document.execCommand(c);touch()};
function setSug(t){const e=$('e_sug');if(e)e.innerHTML=`<div class="sg">${esc(t)}</div>`}
/* AI */
const AIACT={cont:['continue',{mode:'continue'},'append','Viết tiếp'],scene:['continue',{mode:'scene'},'append','Mô tả cảnh vật'],dlg:['dialogue',{},'append','Tạo đoạn hội thoại'],next:['plot',{mode:'next_events'},'copy','Gợi ý nội dung'],
 expand:['edit',{mode:'expand'},'replace','Mở rộng',1],fix:['edit',{mode:'grammar'},'replace','Sửa câu',1],rewrite:['edit',{mode:'rewrite'},'replace','Viết lại',1],short:['edit',{mode:'shorten'},'replace','Rút gọn',1],polish:['edit',{mode:'dialogue_polish'},'replace','Cải thiện lời thoại',1],
 dev:['character',{mode:'develop'},'copy','Phát triển nhân vật'],sum:['summary',{},'copy','Tóm tắt chương',0,1],cons:['consistency',{},'copy','Kiểm tra nhất quán',0,1]};
async function runAI(k){if(needLogin())return;if(!E.story||!E.cur)return toast('Hãy mở một chương để dùng AI.');const[feat,extra,apply,label,needSel,full]=AIACT[k];
 const sel=getSelection();let txt='',range=null;if(sel&&sel.rangeCount&&!sel.isCollapsed&&ED.contains(sel.anchorNode)&&ED.contains(sel.focusNode)){txt=sel.toString().trim();range=sel.getRangeAt(0).cloneRange()}
 if(needSel&&!txt)return setSug('Hãy bôi đen đoạn văn cần xử lý trong trình soạn thảo trước.');const all=ED.innerText.trim();if(full&&!all)return setSug('Chương chưa có nội dung.');
 setSug('Đang suy nghĩ…');try{const r=await callAI(feat,{storyId:E.story.id,chapterId:E.cur,chapterTitle:$('ct').value,chapterText:all.slice(-6000),text:needSel?txt:full?all.slice(0,20000):undefined,...extra});
  E.pend={apply,text:r.text,range};setSug(r.text);if(k==='sum')toast('Đã lưu tóm tắt chương (dùng làm ngữ cảnh cho AI).')}catch(e){E.pend=null;setSug('⚠ '+e.message)}}
async function applySug(){const p=E.pend;if(!p)return toast('Chưa có gợi ý nào để áp dụng.');
 if(p.apply==='copy'){try{await navigator.clipboard.writeText(p.text);toast('Kết quả này để tham khảo – đã sao chép vào bộ nhớ tạm.')}catch{toast('Kết quả này chỉ để tham khảo.')}return}
 if(!await flush(true))return toast('Chưa lưu được bản hiện tại nên chưa áp dụng.');
 if(p.apply==='replace'){const r=p.range;if(!r||!r.commonAncestorContainer.isConnected||!ED.contains(r.commonAncestorContainer))return toast('Vị trí đoạn đã chọn không còn hợp lệ. Hãy bôi đen lại.');r.deleteContents();const fr=document.createDocumentFragment();p.text.split('\n').forEach((l,i)=>{if(i)fr.appendChild(document.createElement('br'));fr.appendChild(document.createTextNode(l))});r.insertNode(fr)}
 else p.text.split(/\n+/).map(s=>s.trim()).filter(Boolean).forEach(s=>{const d=document.createElement('p');d.textContent=s;ED.appendChild(d)});
 E.pend=null;touch();setSug('✔ Đã áp dụng. Bản trước đó được lưu trong lịch sử chỉnh sửa.')}
function aiMenu(){const m=modal('Thao tác AI',Object.entries(AIACT).map(([k,v])=>`<button class="b2 sm" data-k="${k}">${v[3]}${v[4]?' (bôi đen đoạn văn)':''}</button>`).join(''));m.onclick=e=>{if(e.target.dataset.k){m.remove();runAI(e.target.dataset.k)}else if(e.target===m)m.remove()}}
async function exportTxt(){if(!E.story)return;if(E.dirty)await flush();const r=await sb.from('story_chapters').select('title,content').eq('story_id',E.story.id).order('chapter_no');if(r.error)return toast('Không xuất được truyện.');
 const t=`${E.story.title}\n${E.story.summary?'\n'+E.story.summary+'\n':''}\n`+r.data.map(c=>`\n=== ${c.title} ===\n\n${toText(c.content)}\n`).join('');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));a.download=E.story.title.replace(/[\\/:*?"<>|]/g,'_')+'.txt';a.click();URL.revokeObjectURL(a.href);toast('Đã xuất truyện.')}
function preview(){if(!ED)return;modal(esc($('ct').value||'Xem trước'),`<div class="pv">${sanitize(ED.innerHTML)||'<i>Chương chưa có nội dung.</i>'}</div>`)}
async function settings(){if(!E.story)return;const s=E.story,m=modal('Cài đặt truyện',`<input id="s_t" class="in2" maxlength="200" value="${esc(s.title)}"><textarea id="s_s" class="in2" rows="3" placeholder="Mô tả">${esc(s.summary||'')}</textarea><select id="s_g" class="in2"><option value="">Chưa chọn thể loại</option>${CATS.map(c=>`<option value="${c.id}" ${c.id===s.category_id?'selected':''}>${esc(c.name)}</option>`).join('')}</select><select id="s_p" class="in2"><option value="writing" ${s.progress_status==='writing'?'selected':''}>Đang sáng tác</option><option value="completed" ${s.progress_status==='completed'?'selected':''}>Đã hoàn thành</option></select><label style="display:block;margin:8px 0;font-size:14px"><input type="checkbox" id="s_u" ${s.is_public?'checked':''}> Gửi xuất bản công khai (chỉ hiển thị sau khi quản trị viên duyệt – hiện tại: ${s.is_public?MODS[s.moderation_status]:'Riêng tư'})</label><button class="b2" id="s_ok">Lưu cài đặt</button>`);
 m.querySelector('#s_ok').onclick=async()=>{const t=$('s_t').value.trim();if(!t)return toast('Tên truyện không được để trống.');const r=await sb.from('stories').update({title:t,summary:$('s_s').value,category_id:+$('s_g').value||null,progress_status:$('s_p').value,is_public:$('s_u').checked}).eq('id',s.id);if(r.error)return toast('Không lưu được cài đặt.');m.remove();await openStory(s.id);E.cur=E.chs.find(c=>c.id===E.cur)?E.cur:E.chs[0]?.id;renderHead();toast('Đã cập nhật cài đặt truyện.')}}
async function manage(){if(!E.story)return;const st=await sb.from('stories').select('id,title').eq('author_id',ME.id).order('updated_at',{ascending:false}).limit(30);
 const m=modal('Quản lý chương',`<h4>Chương của “${esc(E.story.title)}”</h4>${E.chs.map(c=>`<div class="rw"><span>${esc(c.title)}${c.is_draft?'':' ✓'}</span><span><button data-r="${c.id}">Đổi tên</button><button data-h="${c.id}">Lịch sử</button><button data-d="${c.id}">Xóa</button></span></div>`).join('')||'<p>Chưa có chương.</p>'}<h4>Chọn truyện khác</h4>${(st.data||[]).map(s=>`<div class="rw"><span>${esc(s.title)}</span><button data-o="${s.id}">Mở</button></div>`).join('')}`);
 m.onclick=async e=>{const d=e.target.dataset;if(e.target===m)return m.remove();
  if(d.o){m.remove();if(!await flush())return toast('Chưa lưu được chương hiện tại.');await openStory(d.o);return show('edit')}
  if(d.r){const c=E.chs.find(x=>x.id===d.r),n=prompt('Tên chương mới:',c.title);if(!n||!n.trim())return;const r=await sb.from('story_chapters').update({title:n.trim().slice(0,200)}).eq('id',c.id);if(r.error)return toast('Không đổi được tên.');c.title=n.trim();if(c.id===E.cur){$('ct').value=c.title;E.latest.title=c.title}renderTabs();m.remove();toast('Đã đổi tên chương.')}
  if(d.d){const c=E.chs.find(x=>x.id===d.d);if(!confirm(`Xóa “${c.title}” và toàn bộ lịch sử chỉnh sửa? Không thể khôi phục.`))return;const r=await sb.from('story_chapters').delete().eq('id',c.id);if(r.error)return toast('Không xóa được chương.');E.chs=E.chs.filter(x=>x.id!==c.id);m.remove();if(E.cur===c.id){E.dirty=false;E.cur=E.chs[0]?.id||null;E.latest=null}renderHead();renderTabs();if(E.cur)await loadChapter(E.cur);else show('edit');toast('Đã xóa chương.')}
  if(d.h){const v=await sb.from('chapter_versions').select('id,title,content,word_count,created_at').eq('chapter_id',d.h).order('created_at',{ascending:false}).limit(20);m.remove();const h=modal('Lịch sử chỉnh sửa',v.error?'Không tải được lịch sử.':!v.data.length?'Chưa có phiên bản nào. Phiên bản được lưu khi bấm “Nháp” và định kỳ khi tự động lưu.':v.data.map(x=>`<div class="rw"><span>${new Date(x.created_at).toLocaleString('vi-VN')} · ${x.word_count} từ</span><button data-v="${x.id}">Khôi phục</button></div>`).join(''));
   h.onclick=async ev=>{if(ev.target===h)return h.remove();const id=ev.target.dataset.v;if(!id)return;const x=v.data.find(z=>z.id===id);if(d.h!==E.cur){E.cur=d.h;renderTabs();await loadChapter(d.h)}await flush(true);ED.innerHTML=sanitize(x.content);$('ct').value=x.title;touch(x.title);await flush();h.remove();toast('Đã khôi phục phiên bản.')}}}}
async function saveDraft(){const ok=await flush(true);toast(ok?'Đã lưu bản nháp.':'Không lưu được. Hãy kiểm tra kết nối.')}

/* ---------- Bảng hành động của các nút (khóa = màn hình:nhãn) ---------- */
const ACT={
 'login:Đăng nhập':doLogin,'login:Tab Đăng nhập':()=>{AM='login';show('login')},'login:Tab Đăng ký':()=>{AM='register';show('login')},'login:Đăng ký ngay':()=>{AM='register';show('login')},'login:Quên mật khẩu':()=>{AM='forgot';show('login')},
 'login:Hiện/ẩn mật khẩu':()=>{const p=$('lpw');if(p)p.type=p.type==='password'?'text':'password'},'login:Ghi nhớ đăng nhập':()=>{REMEMBER=!REMEMBER;$('lcb').textContent=REMEMBER?'✓':''},
 'Đăng xuất':async()=>{await flush?.();await sb?.auth.signOut();ME=null;Object.assign(E,{story:null,chs:[],cur:null,latest:null});AM='login';show('login');toast('Đã đăng xuất.')},
 'studio:Bắt đầu sáng tác ngay':createStory,'studio:Hướng dẫn sử dụng':()=>modal('Hướng dẫn sử dụng',`<p>1. Nhập ý tưởng (tùy chọn), chọn thể loại, số chương và phong cách.<br>2. Để trống tên truyện nếu muốn AI gợi ý tên.<br>3. Bấm “Bắt đầu sáng tác ngay” để mở trình soạn thảo.<br>4. Bấm một mẫu truyện hoặc một gợi ý từ AI để điền nhanh ý tưởng.</p>`),
 'edit:Cài đặt truyện':settings,'edit:Xuất truyện':exportTxt,'edit:Xem trước':preview,'edit:Quản lý chương':manage,'edit:Lưu nháp':saveDraft,
 'edit:Gợi ý nội dung':()=>runAI('next'),'edit:Mở rộng':()=>runAI('expand'),'edit:Sửa câu':()=>runAI('fix'),'edit:Khác':aiMenu,'edit:AI hỗ trợ':aiMenu,
 'edit:Viết tiếp đoạn này':()=>runAI('cont'),'edit:Tiếp tục viết':()=>runAI('cont'),'edit:Tạo đoạn hội thoại':()=>runAI('dlg'),'edit:Mô tả cảnh vật':()=>runAI('scene'),'edit:Tạo chương mới':addChapter,'edit:Áp dụng gợi ý':applySug,
 'edit:Hoàn tác':()=>cmd('undo'),'edit:Làm lại':()=>cmd('redo'),'edit:In đậm':()=>cmd('bold'),'edit:In nghiêng':()=>cmd('italic'),'edit:Gạch chân':()=>cmd('underline'),'edit:Căn trái':()=>cmd('justifyLeft'),'edit:Căn giữa':()=>cmd('justifyCenter'),'edit:Căn phải':()=>cmd('justifyRight'),'edit:Danh sách':()=>cmd('insertUnorderedList'),'edit:Danh sách số':()=>cmd('insertOrderedList'),
 'edit:Toàn màn hình':()=>wrap.requestFullscreen?.(),'edit:Chèn liên kết/ảnh/video':()=>toast('Phiên bản này chưa hỗ trợ chèn liên kết, ảnh, video.')
};
SAMPLES.forEach((s,i)=>ACT['studio:Mẫu '+(i+1)]=()=>{SF.genre=s[0];SF.title=s[1];SF.idea=s[2];show('studio');toast('Đã điền mẫu truyện. Bạn có thể chỉnh sửa trước khi tạo.')});
PILLS.forEach((p,i)=>ACT['studio:Gợi ý '+(i+1)]=()=>{SF.idea=p;show('studio')});
/* ---------- Hotspot bổ sung & bỏ hotspot bị lớp nhập liệu thay thế ---------- */
HS.edit=HS.edit.filter(h=>!['Gợi ý nội dung','Mở rộng','Sửa câu','Nháp'.slice(0,0)].includes(h[5])&&h[5]!=='Lưu nháp'&&h[5]!=='Thêm chương');
HS.edit.push([1212,443,125,34,null,'Gợi ý nội dung'],[1342,443,94,34,null,'Mở rộng'],[1440,443,95,34,null,'Sửa câu'],[1540,443,100,34,null,'Khác'],[860,871,122,42,null,'Lưu nháp'],
 [278,396,34,38,null,'Hoàn tác'],[322,396,34,38,null,'Làm lại'],[384,396,34,38,null,'In đậm'],[424,396,34,38,null,'In nghiêng'],[468,396,34,38,null,'Gạch chân'],[527,396,38,38,null,'Căn trái'],[570,396,38,38,null,'Căn giữa'],[612,396,38,38,null,'Căn phải'],[654,396,38,38,null,'Danh sách'],[700,396,60,38,null,'Danh sách số'],[792,396,128,38,null,'Chèn liên kết/ảnh/video'],[1114,396,50,38,null,'Toàn màn hình']);
SAMPLES.forEach((s,i)=>HS.studio.push([[1012,361,308,198],[1336,361,305,198],[1012,575,308,198],[1336,575,305,198]][i].concat([null,'Mẫu '+(i+1)])));
[[705,840,224],[942,840,208],[1162,840,208],[1383,840,208]].forEach((b,i)=>HS.studio.push([b[0],b[1],b[2],62,null,'Gợi ý '+(i+1)]));
HS.studio.push([788,315,180,36,null,'Hướng dẫn sử dụng']);
HS.studio=HS.studio.filter(h=>!['Ô Ý tưởng','Chọn thể loại','Gợi ý tiếp theo'].includes(h[5]));
const SKIP={login:['Ô Email','Ô Mật khẩu'],edit:[]};
const LAYER={login:loginLayer,studio:studioLayer,edit:editLayer};
/* ---------- Hiển thị màn hình ---------- */
async function show(k){if(k.startsWith('adm')&&!ME?.admin&&sb){toast('Khu vực này chỉ dành cho quản trị viên.');k='dash'}
 if(k!=='login'&&!ME&&sb){toast('Hãy đăng nhập để tiếp tục.');k='login'}
 if(E.dirty&&k!=='edit')await flush();
 const i=({detail:6,reader:6})[k]??ID.indexOf(k);im.src=IMG[i];hs.innerHTML='';ov.innerHTML='';
 (HS[k]||[]).filter(h=>h[2]>0&&!(SKIP[k]||[]).includes(h[5])).forEach(([x,y,w,h,to,label])=>{const d=document.createElement('div');d.className='h';d.title=label;d.style.cssText=`left:${x/16.72}%;top:${y/9.41}%;width:${w/16.72}%;height:${h/9.41}%`;
  d.onmousedown=e=>e.preventDefault();
  d.onclick=()=>{const a=ACT[k+':'+label]||ACT[label];if(a)return a();if(to)return show(to);toast(`Nút “${label}” đã có sẵn vị trí – chức năng sẽ được cài ở bước tiếp theo.`)};hs.appendChild(d)});
 if(ME?.admin){const USR=['dash','studio','edit','char','world','lib','detail','reader'];if(USR.includes(k)){const a=el('div',14,482,208,44,`display:flex;align-items:center;gap:${f(12)};padding:0 ${f(14)};color:#fcd34d;cursor:pointer;${FONT}font-size:${f(15)};font-weight:500;border-radius:${f(14)}`,'🛡 Quản trị');a.onclick=()=>show('admD')}}
 await LAYER[k]?.();if(typeof userSearch==='function')userSearch(k);if(typeof badges==='function'&&ME&&k!=='login'&&!k.startsWith('adm'))badges(k)}
window.addEventListener('hashchange',()=>{if(location.hash==='#ket-noi')setup()});
boot().then(()=>{if(location.hash==='#ket-noi')setup()});
