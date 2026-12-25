const Kn=[{level:0,from:0,debrisGap:98,trafficGap:75,speedSpread:.5,changeChance:.14,decisionTime:6.5},{level:1,from:500,debrisGap:77,trafficGap:56,speedSpread:.74,changeChance:.3,decisionTime:5.1},{level:2,from:1500,debrisGap:60,trafficGap:43,speedSpread:.94,changeChance:.46,decisionTime:3.9},{level:3,from:3e3,debrisGap:52,trafficGap:33,speedSpread:1.05,changeChance:.59,decisionTime:3.4},{level:4,from:5e3,debrisGap:46,trafficGap:30,speedSpread:1.1,changeChance:.74,decisionTime:2.8}];function Hs(i){for(let t=Kn.length-1;t>0;--t)if(i>=Kn[t].from)return Kn[t];return Kn[0]}function mn(i){const t=Math.min(1,Math.max(0,(i-26)/104));return t*t*(3-2*t)*(1.02*Math.sin(i/64)+.36*Math.sin(i/31))}function xa(i){const t=Math.min(1,Math.max(0,(i-Kn[2].from)/115));return 3.5-.32*t*t*(3-2*t)*Math.sin(i/112)**4}function ti(i){return 2*xa(i)+.5}const Si=Kn[3].from,qi=246,sc=[1,-1,-1,1,-1,1],Fh=i=>sc[i%sc.length];function Ds(i){if(i<Si)return-1;const t=Math.floor((i-Si)/qi);return i-Si-t*qi>58?-1:Fh(t)===1?3:0}const ue=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Le=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),bi=i=>5-2.55*Math.sin(i/61)+1.25*Math.cos(i/30)-.6*Math.sin(i/24),ln=i=>-2.55/61*Math.cos(i/61)-1.25/30*Math.sin(i/30)-.025*Math.cos(i/24),Hu={id:"bosphorus-01",maxSpeed:25,push:5.1,drag:.0056,grip:1,brake:6.9},La=9.81,rc=.72,ac=.31;class yl{constructor(t=Hu){this.gear=t}gear;speed=0;maxSpeed=0;distance=0;x=1.75;vx=0;steer=0;drive=0;brake=0;phase=0;elapsed=0;combo=0;bestCombo=0;near=0;coins=0;bonus=0;lastPass=-10;height=0;airborne=!1;prepare=0;landing=0;landings=0;tilt=ln(0);tuck=0;sway=0;acceleration=0;edgeHit=!1;edgeVelocity=0;edgeSide=0;rubbing=0;stumble=0;stumbleSide=0;jumps=0;jumpChain=0;jumpPower=0;notice="";detail="";noticeUntil=0;travelPoints=0;activeLine=0;cleanTime=0;recoverTime=0;recoverDuration=0;strength=0;cleared=0;cooldown=0;worldY=bi(0);vertical=0;charge=0;impact=0;jumpHeld=!1;moving=!1;get score(){return Math.floor(this.travelPoints)+this.bonus}get air(){return ue(this.height/.45)}get charging(){return this.charge>0}get power(){return this.charge/rc}get canJump(){return!this.airborne&&!this.charging&&!this.cooldown&&this.stumble<.12}cancelCharge(){this.prepare=this.charge=0,this.jumpHeld=!1}notify(t,e,n=1.45){this.notice=t,this.detail=e,this.noticeUntil=this.elapsed+n}stagger(t,e){this.strength=this.stumble=t,this.stumbleSide=e,this.recoverTime=this.recoverDuration=.27+.7*t,this.speed*=1-.61*t,this.drive*=.15,this.vx=e*(.65+1.3*t),this.cancelCharge(),this.cleared=this.combo=this.jumpChain=this.cleanTime=0,this.notify(t>.54?"DENGE KAYBI":"SIYRILMA","−%"+Math.round(61*t)+" hız",.9)}clearObstacle(t){this.airborne&&!this.cleared&&(this.cleared=t?100:50)}finishJump(){if(!this.cleared){this.jumpChain=0;return}this.jumps++,this.jumpChain++,this.chain(),this.bestCombo=Math.max(this.bestCombo,this.jumpChain);const t=Math.min(5,this.jumpChain-1)*25;this.bonus+=this.cleared+t,this.coins+=this.cleared/25,this.notify((this.cleared===100?"PERFECT JUMP":"JUMP BONUS")+" +"+this.cleared,t?"KOMBO ×"+this.jumpChain+"  +"+t:"+"+this.cleared/25+" altın"),this.cleared=0}jump(t,e,n){this.cooldown=Math.max(0,this.cooldown-t),this.impact=Math.max(0,this.impact-t);const s=1-this.impact/ac;this.landing=this.impact>0?Math.sin(Math.PI*Math.sqrt(s)):0,n&&this.charging&&this.cancelCharge(),e&&!n&&(this.charging||!this.jumpHeld&&this.canJump)?(this.charge=Math.min(rc,this.charge+t),this.prepare=Le(this.prepare,.28+.72*Math.sqrt(this.power),24,t)):!e&&this.charging&&(this.jumpPower=this.power,this.cancelCharge(),this.airborne=!0,this.worldY=bi(this.distance),this.vertical=1.78+1.63*Math.sqrt(this.jumpPower)+this.speed*this.tilt),this.jumpHeld=e}step(t,e){const{gear:n}=this;this.elapsed+=t,this.cleanTime+=t,this.recoverTime=Math.max(0,this.recoverTime-t),this.stumble=this.recoverTime?this.strength*Math.sin(Math.PI*.5*this.recoverTime/this.recoverDuration):0,this.jump(t,!!e.jump,e.brake),this.rubbing*e.turn<.28&&(this.rubbing=0);const s=this.speed/n.maxSpeed,r=!this.airborne&&!this.charge&&!this.rubbing,a=ue(e.turn,-1,1)*ue(this.speed/2)*(1-.81*this.stumble);this.steer=Le(this.steer,a,this.airborne?3:14-5*s,t);const o=+(!this.airborne&&e.brake);this.brake=Le(this.brake,o,o?9:12,t),this.drive=Le(this.drive,+(e.push&&r&&!e.brake)*(1-this.landing*.68)*(1-this.stumble),r?8:17,t),this.tuck=Le(this.tuck,ue(-this.tilt*14)*ue(this.speed/14)*(1-this.brake),4,t);const l=.61+.7*Math.sqrt(s)+.48*Math.max(0,this.tilt);this.phase=(this.phase+Math.PI*2*l*this.drive*t)%(2*Math.PI),(e.push||this.speed>0)&&(this.moving=!0);const c=1/Math.sqrt(1+this.tilt*this.tilt),h=La*c,u=1-.33*Math.cos(2*(this.phase-.24)),f=n.push*this.drive*u*ue(1-.79*s*s)*(1-.15*Math.abs(this.steer)),m=n.drag*this.speed*this.speed*(1-.17*this.tuck),g=.028*h+.39*this.steer*this.steer,x=n.brake*c*this.brake*(.81+.19*ue(this.speed/6)),d=this.airborne?-m:((this.rubbing?-6.4:f*(1-this.brake))-h*this.tilt-x-g)*c-m,p=this.speed;this.speed=this.moving?ue(p+t*d,0,n.maxSpeed):0,this.speed===0&&(e.brake||this.rubbing)&&(this.moving=!1),this.acceleration=Le(this.acceleration,(this.speed-p)/t,8,t);const M=this.steer*n.grip*(3.94+s*1.22)*ue(this.speed/3),b=this.airborne?.45:10.8-4.7*s,S=(this.airborne?1.1:23-9*s)*t;this.vx+=ue((M-this.vx)*b*t,-S,S),this.speed===0&&!this.airborne&&(this.vx=Le(this.vx,0,14,t));const T=(.153-.096*s)*this.drive*(1-.54*Math.abs(this.steer))*Math.cos(this.phase-.09),w=Le(this.sway,this.airborne?this.sway:T,20,t);this.x+=this.vx*t+w-this.sway,this.sway=w;const C=t*(p+this.speed)*.5;this.distance+=C,this.activeLine=Le(this.activeLine,ue(Math.abs(this.vx)/2.2),1.6,t),this.travelPoints+=C*(.24+.42*this.activeLine+.34*ue(this.combo/3))*(1-this.stumble),this.tilt=ln(this.distance),this.airborne&&(this.worldY+=this.vertical*t-.5*La*t*t,this.vertical-=La*t,this.height=this.worldY-bi(this.distance),this.height<=0&&(this.height=0,this.airborne=!1,this.impact=ac,this.cooldown=.43,this.landings++,this.finishJump()));const _=mn(this.distance),E=ti(this.distance)-.32;this.edgeHit=Math.abs(this.x-_)>=E,this.edgeHit&&(this.edgeSide=Math.sign(this.x-_),this.edgeVelocity=this.vx,this.x=_+this.edgeSide*E,this.vx=0),this.maxSpeed=Math.max(this.speed,this.maxSpeed),this.elapsed-this.lastPass>4&&(this.combo=0)}chain(){this.combo++,this.lastPass=this.elapsed,this.bestCombo=Math.max(this.bestCombo,this.combo)}reward(t){let e=0;const n=this.cleanTime>2&&Math.abs(this.vx)>1.25&&this.speed>11;for(let s=0;s<t;++s){this.near++,this.chain();const r=Math.min(10,this.combo)*(this.speed>15?5:3);e+=r,this.bonus+=r*10}return n&&(this.bonus+=35),this.notify(n?"KUSURSUZ MANEVRA +35":"YAKIN GEÇİŞ ×"+this.combo,"+"+e+" altın"),this.coins+=e,e}}const Wu={cone:.056,branch:.045,bottle:.038,can:.03,rock:.043,bark:.048,asphalt:.037};function Ia(i,t,e,n,s=0,r=0){const a=t==="curb"?i.edgeVelocity:i.vx,o=i.speed,l=o-r,c=Math.max(0,n*l-e*(a-s)),h=c/Math.max(.01,Math.hypot(l,a-s));let u;t==="curb"?u=.019*o+(.057+.0042*o)*c:t==="vehicle"||t==="parked"?(u=.019*o+.009*Math.abs(l)+c*(.072+.019*h),n<-.7&&(u*=.73)):u=.04+o*(Wu[t]??.038)+Math.abs(a)*.021;const f=.86-.09*h+.047*Math.cos(i.phase*2)-.11*i.stumble;return{source:t,nx:e,nz:n,strength:ue(u,.19,1),fatal:u>=f,vx:a,speed:o}}class Oh{key="";until=0;curbUntil=0;resolve(t,e,n){let s;if(e||n?.type==="parked"){const a=e??n,o=Math.cos(a.yaw),l=Math.sin(a.yaw),c=t.x-a.x,h=e?-e.z:n.station-t.distance,u=c*o-h*l,f=c*l+h*o,m=a.halfWidth+(e?.33:.24)-Math.abs(u),g=a.halfDepth+(e?.43:.175)-Math.abs(f),x=m<g,d=x?Math.sign(u)*o:Math.sign(f)*l,p=x?-Math.sign(u)*l:Math.sign(f)*o;s=Ia(t,e?"vehicle":"parked",d,p,e?.vx,e?.speed);const M=e?"car"+e.id:"parked"+n.station,b=M!==this.key||t.elapsed>=this.until;if(b&&s.fatal)return s;if(x?(t.x+=d*(Math.max(0,m)+.036),t.vx*d<0&&(t.vx=0)):p>0&&(t.speed=Math.min(t.speed,e?.speed??0)),!b)return;this.key=M,this.until=t.elapsed+.68,x||(t.x+=(c<0?-1:1)*.155)}else if(t.edgeHit){if(t.rubbing||t.elapsed<this.curbUntil){t.speed*=.992;return}if(s=Ia(t,"curb",-t.edgeSide,0),s.fatal)return s;t.x-=t.edgeSide*.135,t.rubbing=t.edgeSide,this.curbUntil=t.elapsed+.53}else if(n){const a=ue((t.x-n.x)*2,-.62,.62);if(s=Ia(t,n.type,a,Math.sqrt(1-a*a)),s.fatal)return s}else return;const r=Math.abs(s.nx)>.3?Math.sign(s.nx):t.x<(e?.x??n?.x??t.x)?-1:1;return t.stagger(s.strength,r),s}}const Bh="traffic-skater.profile.v1";function Xu(){const i={settings:{control:"touch",sensitivity:100,deadZone:3,calibration:0,quality:"medium",fps:60,sound:!0,camera:"tps",dev:!1,shake:!0,dynamicFov:!0},coins:0,record:0,topSpeed:0,bestScore:0,inventory:{equipped:"bosphorus-01",skates:{"bosphorus-01":{}},outfit:"sunset",character:"01"}};try{const t=JSON.parse(localStorage.getItem(Bh)||"{}");return{...i,...t,settings:{...i.settings,...t.settings}}}catch{return i}}function mr(i){try{localStorage.setItem(Bh,JSON.stringify(i))}catch{console.warn("Kayıt için depolama alanı kullanılamıyor.")}}const El="183",qu=0,oc=1,Yu=2,sr=1,ju=2,er=3,Ti=0,en=1,Qe=2,ei=0,As=1,lc=2,cc=3,hc=4,$u=5,zi=100,Zu=101,Ku=102,Ju=103,Qu=104,tf=200,ef=201,nf=202,sf=203,Ro=204,Co=205,rf=206,af=207,of=208,lf=209,cf=210,hf=211,uf=212,ff=213,df=214,Po=0,Lo=1,Io=2,Us=3,Do=4,Uo=5,No=6,Fo=7,va=0,pf=1,mf=2,Bn=0,zh=1,kh=2,Vh=3,Gh=4,Hh=5,Wh=6,Xh=7,uc="attached",gf="detached",qh=300,Yi=301,Ns=302,Da=303,Ua=304,Ma=306,ji=1e3,Jn=1001,ua=1002,De=1003,_f=1004,Sr=1005,Te=1006,Na=1007,Qn=1008,cn=1009,Yh=1010,jh=1011,lr=1012,Tl=1013,kn=1014,gn=1015,ri=1016,wl=1017,Al=1018,cr=1020,$h=35902,Zh=35899,Kh=1021,Jh=1022,_n=1023,ai=1026,Xi=1027,Sa=1028,Rl=1029,Fs=1030,Cl=1031,Pl=1033,ta=33776,ea=33777,na=33778,ia=33779,Oo=35840,Bo=35841,zo=35842,ko=35843,Vo=36196,Go=37492,Ho=37496,Wo=37488,Xo=37489,qo=37490,Yo=37491,jo=37808,$o=37809,Zo=37810,Ko=37811,Jo=37812,Qo=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,al=37820,ol=37821,ll=36492,cl=36494,hl=36495,ul=36283,fl=36284,dl=36285,pl=36286,xf=3200,ba=0,vf=1,vi="",je="srgb",Os="srgb-linear",fa="linear",ie="srgb",ns=7680,fc=519,Mf=512,Sf=513,bf=514,Ll=515,yf=516,Ef=517,Il=518,Tf=519,dc=35044,yi=35048,pc="300 es",Fn=2e3,hr=2001;function wf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Af(){const i=ur("canvas");return i.style.display="block",i}const mc={};function gc(...i){const t="THREE."+i.shift();console.log(t,...i)}function Qh(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pt(...i){i=Qh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Qh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function da(...i){const t=i.join(" ");t in mc||(mc[t]=!0,Pt(...i))}function Rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Cf={[Po]:Lo,[Io]:No,[Do]:Fo,[Us]:Uo,[Lo]:Po,[No]:Io,[Fo]:Do,[Uo]:Us};class ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _c=1234567;const rr=Math.PI/180,fr=180/Math.PI;function Ki(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Dl(i,t){return(i%t+t)%t}function Pf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lf(i,t,e){return i!==t?(e-i)/(t-i):0}function ar(i,t,e){return(1-e)*i+e*t}function If(i,t,e,n){return ar(i,t,1-Math.exp(-e*n))}function Df(i,t=1){return t-Math.abs(Dl(i,t*2)-t)}function Uf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ff(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Of(i,t){return i+Math.random()*(t-i)}function Bf(i){return i*(.5-Math.random())}function zf(i){i!==void 0&&(_c=i);let t=_c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kf(i){return i*rr}function Vf(i){return i*fr}function Gf(i){return(i&i-1)===0&&i!==0}function Hf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),m=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ms(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function We(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const wi={DEG2RAD:rr,RAD2DEG:fr,generateUUID:Ki,clamp:qt,euclideanModulo:Dl,mapLinear:Pf,inverseLerp:Lf,lerp:ar,damp:If,pingpong:Df,smoothstep:Uf,smootherstep:Nf,randInt:Ff,randFloat:Of,randFloatSpread:Bf,seededRandom:zf,degToRad:kf,radToDeg:Vf,isPowerOfTwo:Gf,ceilPowerOfTwo:Hf,floorPowerOfTwo:Wf,setQuaternionFromProperEuler:Xf,normalize:We,denormalize:Ms};class Wt{constructor(t=0,e=0){Wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==m||h!==g){let d=l*f+c*m+h*g+u*x;d<0&&(f=-f,m=-m,g=-g,x=-x,d=-d);let p=1-o;if(d<.9995){const M=Math.acos(d),b=Math.sin(M);p=Math.sin(p*M)/b,o=Math.sin(o*M)/b,l=l*p+f*o,c=c*p+m*o,h=h*p+g*o,u=u*p+x*o}else{l=l*p+f*o,c=c*p+m*o,h=h*p+g*o,u=u*p+x*o;const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*m-c*f,t[e+1]=l*g+h*f+c*u-o*m,t[e+2]=c*g+h*m+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new I,xc=new Vn;class Ft{constructor(t,e,n,s,r,a,o,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],x=s[0],d=s[3],p=s[6],M=s[1],b=s[4],S=s[7],T=s[2],w=s[5],C=s[8];return r[0]=a*x+o*M+l*T,r[3]=a*d+o*b+l*w,r[6]=a*p+o*S+l*C,r[1]=c*x+h*M+u*T,r[4]=c*d+h*b+u*w,r[7]=c*p+h*S+u*C,r[2]=f*x+m*M+g*T,r[5]=f*d+m*b+g*w,r[8]=f*p+m*S+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=e*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Oa.makeScale(t,e)),this}rotate(t){return this.premultiply(Oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Oa=new Ft,vc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){const i={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return da("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return da("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Os]:{primaries:t,whitePoint:n,transfer:fa,toXYZ:vc,fromXYZ:Mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:vc,fromXYZ:Mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}const Kt=qf();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let is;class Yf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{is===void 0&&(is=ur("canvas")),is.width=t.width,is.height=t.height;const s=is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ur("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jf=0;class Ul{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ba(s[a].image)):r.push(Ba(s[a]))}else r=Ba(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}let $f=0;const za=new I;class Ue extends ks{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=Jn,s=Jn,r=Te,a=Qn,o=_n,l=cn,c=Ue.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ki(),this.name="",this.source=new Ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(za).x}get height(){return this.source.getSize(za).y}get depth(){return this.source.getSize(za).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=qh;Ue.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],x=l[2],d=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,S=(m+1)/2,T=(p+1)/2,w=(h+f)/4,C=(u+x)/4,_=(g+d)/4;return b>S&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=C/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=_/r),this.set(n,s,r,e),this}let M=Math.sqrt((d-g)*(d-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(d-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zf extends ks{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},r=new Ue(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ul(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends Zf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class tu extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kf extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yt{constructor(t,e,n,s,r,a,o,l,c,h,u,f,m,g,x,d){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,m,g,x,d)}set(t,e,n,s,r,a,o,l,c,h,u,f,m,g,x,d){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=g,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,m=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,m=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,m=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,m=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,m=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,m=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jf,t,Qf)}lookAt(t,e,n){const s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ui.crossVectors(n,sn),ui.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ui.crossVectors(n,sn)),ui.normalize(),br.crossVectors(sn,ui),s[0]=ui.x,s[4]=br.x,s[8]=sn.x,s[1]=ui.y,s[5]=br.y,s[9]=sn.y,s[2]=ui.z,s[6]=br.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],x=n[6],d=n[10],p=n[14],M=n[3],b=n[7],S=n[11],T=n[15],w=s[0],C=s[4],_=s[8],E=s[12],U=s[1],R=s[5],L=s[9],N=s[13],B=s[2],z=s[6],k=s[10],V=s[14],Z=s[3],$=s[7],at=s[11],Q=s[15];return r[0]=a*w+o*U+l*B+c*Z,r[4]=a*C+o*R+l*z+c*$,r[8]=a*_+o*L+l*k+c*at,r[12]=a*E+o*N+l*V+c*Q,r[1]=h*w+u*U+f*B+m*Z,r[5]=h*C+u*R+f*z+m*$,r[9]=h*_+u*L+f*k+m*at,r[13]=h*E+u*N+f*V+m*Q,r[2]=g*w+x*U+d*B+p*Z,r[6]=g*C+x*R+d*z+p*$,r[10]=g*_+x*L+d*k+p*at,r[14]=g*E+x*N+d*V+p*Q,r[3]=M*w+b*U+S*B+T*Z,r[7]=M*C+b*R+S*z+T*$,r[11]=M*_+b*L+S*k+T*at,r[15]=M*E+b*N+S*V+T*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],x=t[7],d=t[11],p=t[15],M=l*m-c*f,b=o*m-c*u,S=o*f-l*u,T=a*m-c*h,w=a*f-l*h,C=a*u-o*h;return e*(x*M-d*b+p*S)-n*(g*M-d*T+p*w)+s*(g*b-x*T+p*C)-r*(g*S-x*w+d*C)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],x=t[13],d=t[14],p=t[15],M=e*o-n*a,b=e*l-s*a,S=e*c-r*a,T=n*l-s*o,w=n*c-r*o,C=s*c-r*l,_=h*x-u*g,E=h*d-f*g,U=h*p-m*g,R=u*d-f*x,L=u*p-m*x,N=f*p-m*d,B=M*N-b*L+S*R+T*U-w*E+C*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/B;return t[0]=(o*N-l*L+c*R)*z,t[1]=(s*L-n*N-r*R)*z,t[2]=(x*C-d*w+p*T)*z,t[3]=(f*w-u*C-m*T)*z,t[4]=(l*U-a*N-c*E)*z,t[5]=(e*N-s*U+r*E)*z,t[6]=(d*S-g*C-p*b)*z,t[7]=(h*C-f*S+m*b)*z,t[8]=(a*L-o*U+c*_)*z,t[9]=(n*U-e*L-r*_)*z,t[10]=(g*w-x*S+p*M)*z,t[11]=(u*S-h*w-m*M)*z,t[12]=(o*E-a*R-l*_)*z,t[13]=(e*R-n*E+s*_)*z,t[14]=(x*b-g*T-d*M)*z,t[15]=(h*T-u*b+f*M)*z,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,m=r*h,g=r*u,x=a*h,d=a*u,p=o*u,M=l*c,b=l*h,S=l*u,T=n.x,w=n.y,C=n.z;return s[0]=(1-(x+p))*T,s[1]=(m+S)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(m-S)*w,s[5]=(1-(f+p))*w,s[6]=(d+M)*w,s[7]=0,s[8]=(g+b)*C,s[9]=(d-M)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ss.set(s[0],s[1],s[2]).length();const o=ss.set(s[4],s[5],s[6]).length(),l=ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);const c=1/a,h=1/o,u=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Fn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Fn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===hr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Fn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===hr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ss=new I,Sn=new Yt,Jf=new I(0,0,0),Qf=new I(1,1,1),ui=new I,br=new I,sn=new I,Sc=new Yt,bc=new Vn;class vn{constructor(t=0,e=0,n=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bc.setFromEuler(this),this.setFromQuaternion(bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class eu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let td=0;const yc=new I,rs=new Vn,Xn=new Yt,yr=new I,Ws=new I,ed=new I,nd=new Vn,Ec=new I(1,0,0),Tc=new I(0,1,0),wc=new I(0,0,1),Ac={type:"added"},id={type:"removed"},as={type:"childadded",child:null},ka={type:"childremoved",child:null};class _e extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new I,e=new vn,n=new Vn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Ft}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Tc,t)}rotateZ(t){return this.rotateOnAxis(wc,t)}translateOnAxis(t,e){return yc.copy(t).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Tc,t)}translateZ(t){return this.translateOnAxis(wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ws,yr,this.up):Xn.lookAt(yr,Ws,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Xn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ac),as.child=t,this.dispatchEvent(as),as.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(id),ka.child=t,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ac),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new I(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class On extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sd={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const d=e.getJointPose(x,n),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Er={h:0,s:0,l:0};function Ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Dl(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ga(a,r,t+1/3),this.g=Ga(a,r,t),this.b=Ga(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const n=nu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Kt.workingToColorSpace(Be.copy(this),t),Math.round(qt(Be.r*255,0,255))*65536+Math.round(qt(Be.g*255,0,255))*256+Math.round(qt(Be.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,r=Be.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=je){Kt.workingToColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Er);const n=ar(fi.h,Er.h,e),s=ar(fi.s,Er.s,e),r=ar(fi.l,Er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Lt;Lt.NAMES=nu;class Nl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new Nl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class rd extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const bn=new I,qn=new I,Ha=new I,Yn=new I,os=new I,ls=new I,Rc=new I,Wa=new I,Xa=new I,qa=new I,Ya=new de,ja=new de,$a=new de;class En{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),qn.subVectors(n,e),Ha.subVectors(t,e);const a=bn.dot(bn),o=bn.dot(qn),l=bn.dot(Ha),c=qn.dot(qn),h=qn.dot(Ha),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ya.setScalar(0),ja.setScalar(0),$a.setScalar(0),Ya.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),$a.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ya,r.x),a.addScaledVector(ja,r.y),a.addScaledVector($a,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),qn.subVectors(t,e),bn.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),bn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return En.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;os.subVectors(s,n),ls.subVectors(r,n),Wa.subVectors(t,n);const l=os.dot(Wa),c=ls.dot(Wa);if(l<=0&&c<=0)return e.copy(n);Xa.subVectors(t,s);const h=os.dot(Xa),u=ls.dot(Xa);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(os,a);qa.subVectors(t,r);const m=os.dot(qa),g=ls.dot(qa);if(g>=0&&m<=g)return e.copy(r);const x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ls,o);const d=h*g-m*u;if(d<=0&&u-h>=0&&m-g>=0)return Rc.subVectors(r,s),o=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Rc,o);const p=1/(d+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ri{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),wr.subVectors(this.max,Xs),cs.subVectors(t.a,Xs),hs.subVectors(t.b,Xs),us.subVectors(t.c,Xs),di.subVectors(hs,cs),pi.subVectors(us,hs),Li.subVectors(cs,us);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Li.z,Li.y,di.z,0,-di.x,pi.z,0,-pi.x,Li.z,0,-Li.x,-di.y,di.x,0,-pi.y,pi.x,0,-Li.y,Li.x,0];return!Za(e,cs,hs,us,wr)||(e=[1,0,0,0,1,0,0,0,1],!Za(e,cs,hs,us,wr))?!1:(Ar.crossVectors(di,pi),e=[Ar.x,Ar.y,Ar.z],Za(e,cs,hs,us,wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const jn=[new I,new I,new I,new I,new I,new I,new I,new I],yn=new I,Tr=new Ri,cs=new I,hs=new I,us=new I,di=new I,pi=new I,Li=new I,Xs=new I,wr=new I,Ar=new I,Ii=new I;function Za(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);const o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=t.dot(Ii),c=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Se=new I,Rr=new Wt;let ad=0;class Ne{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rr.fromBufferAttribute(this,e),Rr.applyMatrix3(t),this.setXY(e,Rr.x,Rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ms(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dc&&(t.usage=this.usage),t}}class Fl extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class iu extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}const od=new Ri,qs=new I,Ka=new I;class Ji{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);const e=qs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(Ka)),this.expandByPoint(qs.copy(t.center).sub(Ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ld=0;const hn=new Yt,Ja=new _e,fs=new I,rn=new Ri,Ys=new Ri,Ce=new I;class Ze extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wf(t)?iu:Fl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(rn.min,Ys.min),rn.expandByPoint(Ce),Ce.addVectors(rn.max,Ys.max),rn.expandByPoint(Ce)):(rn.expandByPoint(Ys.min),rn.expandByPoint(Ys.max))}rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ce.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(t,c),Ce.add(fs)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new I,l[_]=new I;const c=new I,h=new I,u=new I,f=new Wt,m=new Wt,g=new Wt,x=new I,d=new I;function p(_,E,U){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,E),g.fromBufferAttribute(r,U),h.sub(c),u.sub(c),m.sub(f),g.sub(f);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(R),d.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),o[_].add(x),o[E].add(x),o[U].add(x),l[_].add(d),l[E].add(d),l[U].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,E=M.length;_<E;++_){const U=M[_],R=U.start,L=U.count;for(let N=R,B=R+L;N<B;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const b=new I,S=new I,T=new I,w=new I;function C(_){T.fromBufferAttribute(s,_),w.copy(T);const E=o[_];b.copy(E),b.sub(T.multiplyScalar(T.dot(E))).normalize(),S.crossVectors(w,E);const R=S.dot(l[_])<0?-1:1;a.setXYZW(_,b.x,b.y,b.z,R)}for(let _=0,E=M.length;_<E;++_){const U=M[_],R=U.start,L=U.count;for(let N=R,B=R+L;N<B;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let m=0,g=0;for(let x=0,d=l.length;x<d;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[m++]}return new Ne(f,h,u)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ze,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let cd=0;class Qi extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=As,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Co,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const $n=new I,Qa=new I,Cr=new I,mi=new I,to=new I,Pr=new I,eo=new I;class su{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qa.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Qa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Cr),o=mi.dot(this.direction),l=-mi.dot(Cr),c=mi.lengthSq(),h=Math.abs(1-a*a);let u,f,m,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,m=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qa).addScaledVector(Cr,f),m}intersectSphere(t,e){$n.subVectors(t.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){to.subVectors(e,t),Pr.subVectors(n,t),eo.crossVectors(to,Pr);let a=this.direction.dot(eo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mi.subVectors(this.origin,t);const l=o*this.direction.dot(Pr.crossVectors(mi,Pr));if(l<0)return null;const c=o*this.direction.dot(to.cross(mi));if(c<0||l+c>a)return null;const h=-o*mi.dot(eo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Cc=new Yt,Di=new su,Lr=new Ji,Pc=new I,Ir=new I,Dr=new I,Ur=new I,no=new I,Nr=new I,Lc=new I,Fr=new I;class Ve extends _e{constructor(t=new Ze,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(no.fromBufferAttribute(u,t),a?Nr.addScaledVector(no,h):Nr.addScaledVector(no.sub(e),h))}e.add(Nr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Lr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Lr,Pc)===null||Di.origin.distanceToSquared(Pc)>(t.far-t.near)**2))&&(Cc.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Cc),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const d=f[g],p=a[d.materialIndex],M=Math.max(d.start,m.start),b=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let S=M,T=b;S<T;S+=3){const w=o.getX(S),C=o.getX(S+1),_=o.getX(S+2);s=Or(this,p,t,n,c,h,u,w,C,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){const M=o.getX(d),b=o.getX(d+1),S=o.getX(d+2);s=Or(this,a,t,n,c,h,u,M,b,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const d=f[g],p=a[d.materialIndex],M=Math.max(d.start,m.start),b=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let S=M,T=b;S<T;S+=3){const w=S,C=S+1,_=S+2;s=Or(this,p,t,n,c,h,u,w,C,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){const M=d,b=d+1,S=d+2;s=Or(this,a,t,n,c,h,u,M,b,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function hd(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ti,o),l===null)return null;Fr.copy(o),Fr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Fr);return c<e.near||c>e.far?null:{distance:c,point:Fr.clone(),object:i}}function Or(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ir),i.getVertexPosition(l,Dr),i.getVertexPosition(c,Ur);const h=hd(i,t,e,n,Ir,Dr,Ur,Lc);if(h){const u=new I;En.getBarycoord(Lc,Ir,Dr,Ur,u),s&&(h.uv=En.getInterpolatedAttribute(s,o,l,c,u,new Wt)),r&&(h.uv1=En.getInterpolatedAttribute(r,o,l,c,u,new Wt)),a&&(h.normal=En.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};En.getNormal(Ir,Dr,Ur,f.normal),h.face=f,h.barycoord=u}return h}const Ic=new I,Dc=new de,Uc=new de,ud=new I,Nc=new Yt,Br=new I,io=new Ji,Fc=new Yt,so=new su;class fd extends Ve{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uc,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Br),this.boundingBox.expandByPoint(Br)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Br),this.boundingSphere.expandByPoint(Br)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(s),t.ray.intersectsSphere(io)!==!1&&(Fc.copy(s).invert(),so.copy(t.ray).applyMatrix4(Fc),!(this.boundingBox!==null&&so.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,so)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new de,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===uc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Dc.fromBufferAttribute(s.attributes.skinIndex,t),Uc.fromBufferAttribute(s.attributes.skinWeight,t),Ic.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=Uc.getComponent(r);if(a!==0){const o=Dc.getComponent(r);Nc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(ud.copy(Ic).applyMatrix4(Nc),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class ru extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}}class $i extends Ue{constructor(t=null,e=1,n=1,s,r,a,o,l,c=De,h=De,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Oc=new Yt,dd=new Yt;class Ol{constructor(t=[],e=[]){this.uuid=Ki(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Pt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:dd;Oc.multiplyMatrices(o,e[r]),Oc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ol(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new $i(e,t,t,_n,gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(Pt("Skeleton: No bone found with UUID:",r),a=new ru),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class pa extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ds=new Yt,Bc=new Yt,zr=[],zc=new Ri,pd=new Yt,js=new Ve,$s=new Ji;class Vs extends Ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pa(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),zc.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(zc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),$s.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Bc.multiplyMatrices(n,ds),js.matrixWorld=Bc,js.raycast(t,zr);for(let a=0,o=zr.length;a<o;a++){const l=zr[a];l.instanceId=r,l.object=this,e.push(l)}zr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,Sa,gn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ro=new I,md=new I,gd=new Ft;class Oi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ro.subVectors(n,e).cross(md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gd.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new Ji,_d=new Wt(.5,.5),kr=new I;class Bl{constructor(t=new Oi,e=new Oi,n=new Oi,s=new Oi,r=new Oi,a=new Oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],m=r[7],g=r[8],x=r[9],d=r[10],p=r[11],M=r[12],b=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,m-h,p-g,T-M).normalize(),s[1].setComponents(c+a,m+h,p+g,T+M).normalize(),s[2].setComponents(c+o,m+u,p+x,T+b).normalize(),s[3].setComponents(c-o,m-u,p-x,T-b).normalize(),n)s[4].setComponents(l,f,d,S).normalize(),s[5].setComponents(c-l,m-f,p-d,T-S).normalize();else if(s[4].setComponents(c-l,m-f,p-d,T-S).normalize(),e===Fn)s[5].setComponents(c+l,m+f,p+d,T+S).normalize();else if(e===hr)s[5].setComponents(l,f,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);const e=_d.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(kr.x=s.normal.x>0?t.max.x:t.min.x,kr.y=s.normal.y>0?t.max.y:t.min.y,kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class au extends Ue{constructor(t=[],e=Yi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xd extends Ue{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dr extends Ue{constructor(t,e,n=kn,s,r,a,o=De,l=De,c,h=ai,u=1){if(h!==ai&&h!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ul(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vd extends dr{constructor(t,e=kn,n=Yi,s,r,a=De,o=De,l,c=ai){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ou extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class oi extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function g(x,d,p,M,b,S,T,w,C,_,E){const U=S/C,R=T/_,L=S/2,N=T/2,B=w/2,z=C+1,k=_+1;let V=0,Z=0;const $=new I;for(let at=0;at<k;at++){const Q=at*R-N;for(let it=0;it<z;it++){const ct=it*U-L;$[x]=ct*M,$[d]=Q*b,$[p]=B,c.push($.x,$.y,$.z),$[x]=0,$[d]=0,$[p]=w>0?1:-1,h.push($.x,$.y,$.z),u.push(it/C),u.push(1-at/_),V+=1}}for(let at=0;at<_;at++)for(let Q=0;Q<C;Q++){const it=f+Q+z*at,ct=f+Q+z*(at+1),zt=f+(Q+1)+z*(at+1),It=f+(Q+1)+z*at;l.push(it,ct,It),l.push(ct,zt,It),Z+=6}o.addGroup(m,Z,E),m+=Z,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ii extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],m=[];let g=0;const x=[],d=n/2;let p=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(m,2));function M(){const S=new I,T=new I;let w=0;const C=(e-t)/n;for(let _=0;_<=r;_++){const E=[],U=_/r,R=U*(e-t)+t;for(let L=0;L<=s;L++){const N=L/s,B=N*l+o,z=Math.sin(B),k=Math.cos(B);T.x=R*z,T.y=-U*n+d,T.z=R*k,u.push(T.x,T.y,T.z),S.set(z,C,k).normalize(),f.push(S.x,S.y,S.z),m.push(N,1-U),E.push(g++)}x.push(E)}for(let _=0;_<s;_++)for(let E=0;E<r;E++){const U=x[E][_],R=x[E+1][_],L=x[E+1][_+1],N=x[E][_+1];(t>0||E!==0)&&(h.push(U,R,N),w+=3),(e>0||E!==r-1)&&(h.push(R,L,N),w+=3)}c.addGroup(p,w,0),p+=w}function b(S){const T=g,w=new Wt,C=new I;let _=0;const E=S===!0?t:e,U=S===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,d*U,0),f.push(0,U,0),m.push(.5,.5),g++;const R=g;for(let L=0;L<=s;L++){const B=L/s*l+o,z=Math.cos(B),k=Math.sin(B);C.x=E*k,C.y=d*U,C.z=E*z,u.push(C.x,C.y,C.z),f.push(0,U,0),w.x=z*.5+.5,w.y=k*.5*U+.5,m.push(w.x,w.y),g++}for(let L=0;L<s;L++){const N=T+L,B=R+L;S===!0?h.push(B,B+1,N):h.push(B+1,B,N),_+=3}c.addGroup(p,_,S===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ii(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gr extends Ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const b=new I,S=new I,T=new I;for(let w=0;w<e.length;w+=3)m(e[w+0],b),m(e[w+1],S),m(e[w+2],T),l(b,S,T,M)}function l(M,b,S,T){const w=T+1,C=[];for(let _=0;_<=w;_++){C[_]=[];const E=M.clone().lerp(S,_/w),U=b.clone().lerp(S,_/w),R=w-_;for(let L=0;L<=R;L++)L===0&&_===w?C[_][L]=E:C[_][L]=E.clone().lerp(U,L/R)}for(let _=0;_<w;_++)for(let E=0;E<2*(w-_)-1;E++){const U=Math.floor(E/2);E%2===0?(f(C[_][U+1]),f(C[_+1][U]),f(C[_][U])):(f(C[_][U+1]),f(C[_+1][U+1]),f(C[_+1][U]))}}function c(M){const b=new I;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(M),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function h(){const M=new I;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];const S=d(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(S,1-T)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const b=a[M+0],S=a[M+2],T=a[M+4],w=Math.max(b,S,T),C=Math.min(b,S,T);w>.9&&C<.1&&(b<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function m(M,b){const S=M*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function g(){const M=new I,b=new I,S=new I,T=new I,w=new Wt,C=new Wt,_=new Wt;for(let E=0,U=0;E<r.length;E+=9,U+=6){M.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),w.set(a[U+0],a[U+1]),C.set(a[U+2],a[U+3]),_.set(a[U+4],a[U+5]),T.copy(M).add(b).add(S).divideScalar(3);const R=d(T);x(w,U+0,M,R),x(C,U+2,b,R),x(_,U+4,S,R)}}function x(M,b,S,T){T<0&&M.x===1&&(a[b]=M.x-1),S.x===0&&S.z===0&&(a[b]=T/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gr(t.vertices,t.indices,t.radius,t.detail)}}class or extends gr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new or(t.radius,t.detail)}}class pr extends gr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pr(t.radius,t.detail)}}class zl extends gr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zl(t.radius,t.detail)}}class ke extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,m=[],g=[],x=[],d=[];for(let p=0;p<h;p++){const M=p*f-a;for(let b=0;b<c;b++){const S=b*u-r;g.push(S,-M,0),x.push(0,0,1),d.push(b/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const b=M+c*p,S=M+c*(p+1),T=M+1+c*(p+1),w=M+1+c*p;m.push(b,S,w),m.push(S,T,w)}this.setIndex(m),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.widthSegments,t.heightSegments)}}function Bs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){const t={};for(let e=0;e<i.length;e++){const n=Bs(i[e]);for(const s in n)t[s]=n[s]}return t}function Md(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Sd={clone:Bs,merge:Xe};var bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ed extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Td extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wd extends Qi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Lt(16777215),this.specular=new Lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ei extends Qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ad extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Rd extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ao={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(kc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!kc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kc(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Cd{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Pd=new Cd;class kl{constructor(t){this.manager=t!==void 0?t:Pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}kl.DEFAULT_MATERIAL_NAME="__DEFAULT";const ps=new WeakMap;class Ld extends kl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=ao.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=ps.get(a);u===void 0&&(u=[],ps.set(a,u)),u.push({onLoad:e,onError:s})}return a}const o=ur("img");function l(){h(),e&&e(this);const u=ps.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onLoad&&m.onLoad(this)}ps.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),ao.remove(`image:${t}`);const f=ps.get(this)||[];for(let m=0;m<f.length;m++){const g=f[m];g.onError&&g.onError(u)}ps.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ao.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Id extends kl{constructor(t){super(t)}load(t,e,n,s){const r=new Ue,a=new Ld(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class cu extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Dd extends cu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const oo=new Yt,Vc=new I,Gc=new I;class Ud{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bl,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vc),Gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gc),e.updateMatrixWorld(),oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oo,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===hr||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vr=new I,Gr=new Vn,Cn=new I;class hu extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vr,Gr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Gr,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Vr,Gr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Gr,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gi=new I,Hc=new Wt,Wc=new Wt;class dn extends hu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Hc,Wc),e.subVectors(Wc,Hc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(rr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Vl extends hu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Nd extends Ud{constructor(){super(new Vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xc extends cu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Nd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const ms=-90,gs=1;class Fd extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(ms,gs,t,e);s.layers=this.layers,this.add(s);const r=new dn(ms,gs,t,e);r.layers=this.layers,this.add(r);const a=new dn(ms,gs,t,e);a.layers=this.layers,this.add(a);const o=new dn(ms,gs,t,e);o.layers=this.layers,this.add(o);const l=new dn(ms,gs,t,e);l.layers=this.layers,this.add(l);const c=new dn(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Od extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function qc(i,t,e,n){const s=Bd(n);switch(e){case Kh:return i*t;case Sa:return i*t/s.components*s.byteLength;case Rl:return i*t/s.components*s.byteLength;case Fs:return i*t*2/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case Jh:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case Pl:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Go:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ul:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bd(i){switch(i){case cn:case Yh:return{byteLength:1,components:1};case lr:case jh:case ri:return{byteLength:2,components:1};case wl:case Al:return{byteLength:2,components:4};case kn:case Tl:case gn:return{byteLength:4,components:1};case $h:case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);function uu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zd(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){const g=u[f],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){const x=u[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,t0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,u0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,I0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,B0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,z0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ep=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Up=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,em=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,im=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,am=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,om=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_m=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ot={alphahash_fragment:kd,alphahash_pars_fragment:Vd,alphamap_fragment:Gd,alphamap_pars_fragment:Hd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:jd,batching_vertex:$d,begin_vertex:Zd,beginnormal_vertex:Kd,bsdfs:Jd,iridescence_fragment:Qd,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:a0,color_pars_vertex:o0,color_vertex:l0,common:c0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:f0,displacementmap_vertex:d0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:_0,envmap_fragment:x0,envmap_common_pars_fragment:v0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:I0,envmap_vertex:b0,fog_vertex:y0,fog_pars_vertex:E0,fog_fragment:T0,fog_pars_fragment:w0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:R0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:D0,lights_toon_pars_fragment:U0,lights_phong_fragment:N0,lights_phong_pars_fragment:F0,lights_physical_fragment:O0,lights_physical_pars_fragment:B0,lights_fragment_begin:z0,lights_fragment_maps:k0,lights_fragment_end:V0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:j0,map_particle_pars_fragment:$0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:K0,morphinstance_vertex:J0,morphcolor_vertex:Q0,morphnormal_vertex:tp,morphtarget_pars_vertex:ep,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:ap,normal_vertex:op,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:cp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:up,iridescence_pars_fragment:fp,opaque_fragment:dp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:_p,dithering_pars_fragment:xp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:bp,shadowmap_vertex:yp,shadowmask_pars_fragment:Ep,skinbase_vertex:Tp,skinning_pars_vertex:wp,skinning_vertex:Ap,skinnormal_vertex:Rp,specularmap_fragment:Cp,specularmap_pars_fragment:Pp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Ip,transmission_fragment:Dp,transmission_pars_fragment:Up,uv_pars_fragment:Np,uv_pars_vertex:Fp,uv_vertex:Op,worldpos_vertex:Bp,background_vert:zp,background_frag:kp,backgroundCube_vert:Vp,backgroundCube_frag:Gp,cube_vert:Hp,cube_frag:Wp,depth_vert:Xp,depth_frag:qp,distance_vert:Yp,distance_frag:jp,equirect_vert:$p,equirect_frag:Zp,linedashed_vert:Kp,linedashed_frag:Jp,meshbasic_vert:Qp,meshbasic_frag:tm,meshlambert_vert:em,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:am,meshphong_vert:om,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:hm,meshtoon_vert:um,meshtoon_frag:fm,points_vert:dm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:_m,sprite_frag:xm},ht={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Dn={basic:{uniforms:Xe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Xe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Xe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Xe([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Xe([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Xe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Xe([ht.points,ht.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Xe([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Xe([ht.common,ht.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Xe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Xe([ht.sprite,ht.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:Xe([ht.common,ht.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:Xe([ht.lights,ht.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Dn.physical={uniforms:Xe([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const Hr={r:0,b:0,g:0},Ni=new vn,vm=new Yt;function Mm(i,t,e,n,s,r){const a=new Lt(0);let o=s===!0?0:1,l,c,h=null,u=0,f=null;function m(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){const S=M.backgroundBlurriness>0;b=t.get(b,S)}return b}function g(M){let b=!1;const S=m(M);S===null?d(a,o):S&&S.isColor&&(d(S,1),b=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,b){const S=m(b);S&&(S.isCubeTexture||S.mapping===Ma)?(c===void 0&&(c=new Ve(new oi(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Bs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Ni.copy(b.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(Ni)),c.material.toneMapped=Kt.getTransfer(S.colorSpace)!==ie,(h!==S||u!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ve(new ke(2,2),new Gn({name:"BackgroundMaterial",uniforms:Bs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(S.colorSpace)!==ie,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,b){M.getRGB(Hr,lu(i)),e.buffers.color.setClear(Hr.r,Hr.g,Hr.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,d(a,o)},render:g,addToRenderList:x,dispose:p}}function Sm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(R,L,N,B,z){let k=!1;const V=u(R,B,N,L);r!==V&&(r=V,c(r.object)),k=m(R,B,N,z),k&&g(R,B,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,S(R,L,N,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,L,N,B){const z=B.wireframe===!0;let k=n[L.id];k===void 0&&(k={},n[L.id]=k);const V=R.isInstancedMesh===!0?R.id:0;let Z=k[V];Z===void 0&&(Z={},k[V]=Z);let $=Z[N.id];$===void 0&&($={},Z[N.id]=$);let at=$[z];return at===void 0&&(at=f(l()),$[z]=at),at}function f(R){const L=[],N=[],B=[];for(let z=0;z<e;z++)L[z]=0,N[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:B,object:R,attributes:{},index:null}}function m(R,L,N,B){const z=r.attributes,k=L.attributes;let V=0;const Z=N.getAttributes();for(const $ in Z)if(Z[$].location>=0){const Q=z[$];let it=k[$];if(it===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(it=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(it=R.instanceColor)),Q===void 0||Q.attribute!==it||it&&Q.data!==it.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(R,L,N,B){const z={},k=L.attributes;let V=0;const Z=N.getAttributes();for(const $ in Z)if(Z[$].location>=0){let Q=k[$];Q===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor));const it={};it.attribute=Q,Q&&Q.data&&(it.data=Q.data),z[$]=it,V++}r.attributes=z,r.attributesNum=V,r.index=B}function x(){const R=r.newAttributes;for(let L=0,N=R.length;L<N;L++)R[L]=0}function d(R){p(R,0)}function p(R,L){const N=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;N[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),z[R]!==L&&(i.vertexAttribDivisor(R,L),z[R]=L)}function M(){const R=r.newAttributes,L=r.enabledAttributes;for(let N=0,B=L.length;N<B;N++)L[N]!==R[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function b(R,L,N,B,z,k,V){V===!0?i.vertexAttribIPointer(R,L,N,z,k):i.vertexAttribPointer(R,L,N,B,z,k)}function S(R,L,N,B){x();const z=B.attributes,k=N.getAttributes(),V=L.defaultAttributeValues;for(const Z in k){const $=k[Z];if($.location>=0){let at=z[Z];if(at===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(at=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(at=R.instanceColor)),at!==void 0){const Q=at.normalized,it=at.itemSize,ct=t.get(at);if(ct===void 0)continue;const zt=ct.buffer,It=ct.type,X=ct.bytesPerElement,tt=It===i.INT||It===i.UNSIGNED_INT||at.gpuType===Tl;if(at.isInterleavedBufferAttribute){const J=at.data,pt=J.stride,mt=at.offset;if(J.isInstancedInterleavedBuffer){for(let xt=0;xt<$.locationSize;xt++)p($.location+xt,J.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xt=0;xt<$.locationSize;xt++)d($.location+xt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let xt=0;xt<$.locationSize;xt++)b($.location+xt,it/$.locationSize,It,Q,pt*X,(mt+it/$.locationSize*xt)*X,tt)}else{if(at.isInstancedBufferAttribute){for(let J=0;J<$.locationSize;J++)p($.location+J,at.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let J=0;J<$.locationSize;J++)d($.location+J);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let J=0;J<$.locationSize;J++)b($.location+J,it/$.locationSize,It,Q,it*X,it/$.locationSize*J*X,tt)}}else if(V!==void 0){const Q=V[Z];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv($.location,Q);break;case 3:i.vertexAttrib3fv($.location,Q);break;case 4:i.vertexAttrib4fv($.location,Q);break;default:i.vertexAttrib1fv($.location,Q)}}}}M()}function T(){E();for(const R in n){const L=n[R];for(const N in L){const B=L[N];for(const z in B){const k=B[z];for(const V in k)h(k[V].object),delete k[V];delete B[z]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;const L=n[R.id];for(const N in L){const B=L[N];for(const z in B){const k=B[z];for(const V in k)h(k[V].object),delete k[V];delete B[z]}}delete n[R.id]}function C(R){for(const L in n){const N=n[L];for(const B in N){const z=N[B];if(z[R.id]===void 0)continue;const k=z[R.id];for(const V in k)h(k[V].object),delete k[V];delete z[R.id]}}}function _(R){for(const L in n){const N=n[L],B=R.isInstancedMesh===!0?R.id:0,z=N[B];if(z!==void 0){for(const k in z){const V=z[k];for(const Z in V)h(V[Z].object),delete V[Z];delete z[k]}delete N[B],Object.keys(N).length===0&&delete n[L]}}}function E(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:U,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:d,disableUnusedAttributes:M}}function bm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,n,1)}function l(c,h,u,f){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==_n&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const _=C===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==gn&&!_)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:S,maxSamples:T,samples:w}}function Em(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Oi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){const g=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{const M=r?0:n,b=M*4;let S=p.clippingState||null;l.value=S,S=h(g,f,b,m);for(let T=0;T!==b;++T)S[T]=e[T];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,g){const x=u!==null?u.length:0;let d=null;if(x!==0){if(d=l.value,g!==!0||d===null){const p=m+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(d===null||d.length<p)&&(d=new Float32Array(p));for(let b=0,S=m;b!==x;++b,S+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(d,S),d[S+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}const Mi=4,Yc=[.125,.215,.35,.446,.526,.582],ki=20,Tm=256,Zs=new Vl,jc=new Lt;let lo=null,co=0,ho=0,uo=!1;const wm=new I;class $c{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=wm}=r;lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(lo,co,ho),this._renderer.xr.enabled=uo,t.scissorTest=!1,_s(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yi||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Te,minFilter:Te,generateMipmaps:!1,type:ri,format:_n,colorSpace:Os,depthBuffer:!1},s=Zc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Am(r)),this._blurMaterial=Cm(r,t,e),this._ggxMaterial=Rm(r,t,e)}return s}_compileMaterial(t){const e=new Ve(new Ze,t);this._renderer.compile(e,Zs)}_sceneToCubeUV(t,e,n,s,r){const l=new dn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(jc),u.toneMapping=Bn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ve(new oi,new tn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,d=x.material;let p=!1;const M=t.background;M?M.isColor&&(d.color.copy(M),t.background=null,p=!0):(d.color.copy(jc),p=!0);for(let b=0;b<6;b++){const S=b%3;S===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):S===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const T=this._cubeSize;_s(s,S*T,b>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(x,l),u.render(t,l)}u.toneMapping=m,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Yi||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;_s(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Zs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=0+c*1.25,m=u*f,{_lodMax:g}=this,x=this._sizeLods[n],d=3*x*(n>g-Mi?n-g+Mi:0),p=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=m,l.mipInt.value=g-e,_s(r,d,p,3*x,2*x),s.setRenderTarget(r),s.render(o,Zs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,_s(t,d,p,3*x,2*x),s.setRenderTarget(t),s.render(o,Zs)}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Qt("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[s];u.material=c;const f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ki-1),x=r/g,d=isFinite(r)?1+Math.floor(h*x):ki;d>ki&&Pt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ki}`);const p=[];let M=0;for(let C=0;C<ki;++C){const _=C/x,E=Math.exp(-_*_/2);p.push(E),C===0?M+=E:C<d&&(M+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;f.envMap.value=t.texture,f.samples.value=d,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;const S=this._sizeLods[s],T=3*S*(s>b-Mi?s-b+Mi:0),w=4*(this._cubeSize-S);_s(e,T,w,3*S,2*S),l.setRenderTarget(e),l.render(u,Zs)}}function Am(i){const t=[],e=[],n=[];let s=i;const r=i-Mi+1+Yc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Mi?l=Yc[a-i+Mi-1]:a===0&&(l=0),e.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,d=2,p=1,M=new Float32Array(x*g*m),b=new Float32Array(d*g*m),S=new Float32Array(p*g*m);for(let w=0;w<m;w++){const C=w%3*2/3-1,_=w>2?0:-1,E=[C,_,0,C+2/3,_,0,C+2/3,_+1,0,C,_,0,C+2/3,_+1,0,C,_+1,0];M.set(E,x*g*w),b.set(f,d*g*w);const U=[w,w,w,w,w,w];S.set(U,p*g*w)}const T=new Ze;T.setAttribute("position",new Ne(M,x)),T.setAttribute("uv",new Ne(b,d)),T.setAttribute("faceIndex",new Ne(S,p)),n.push(new Ve(T,null)),s>Mi&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Zc(i,t,e){const n=new zn(i,t,e);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _s(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Rm(i,t,e){return new Gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Tm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ya(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Cm(i,t,e){const n=new Float32Array(ki),s=new I(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Kc(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Jc(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function ya(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class fu extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new au(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new oi(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ei});r.uniforms.tEquirect.value=e;const a=new Ve(s,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=Te),new Fd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}function Pm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){const m=f.mapping;if(m===Da||m===Ua)if(t.has(f)){const g=t.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new fu(g.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){const m=f.mapping,g=m===Da||m===Ua,x=m===Yi||m===Ns;if(g||x){let d=e.get(f);const p=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new $c(i)),d=g?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{const M=f.image;return g&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new $c(i)),d=g?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,m){return m===Da?f.mapping=Yi:m===Ua&&(f.mapping=Ns),f}function l(f){let m=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&m++;return m===g}function c(f){const m=f.target;m.removeEventListener("dispose",c);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(f){const m=f.target;m.removeEventListener("dispose",h);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Lm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&da("WebGLRenderer: "+n+" extension not supported."),s}}}function Im(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function c(u){const f=[],m=u.index,g=u.attributes.position;let x=0;if(g===void 0)return;if(m!==null){const M=m.array;x=m.version;for(let b=0,S=M.length;b<S;b+=3){const T=M[b+0],w=M[b+1],C=M[b+2];f.push(T,w,w,C,C,T)}}else{const M=g.array;x=g.version;for(let b=0,S=M.length/3-1;b<S;b+=3){const T=b+0,w=b+1,C=b+2;f.push(T,w,w,C,C,T)}}const d=new(g.count>=65535?iu:Fl)(f,1);d.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,d)}function h(u){const f=r.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Dm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*a),e.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*a,g),e.update(m,n,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let d=0;for(let p=0;p<g;p++)d+=m[p];e.update(d,n,1)}function u(f,m,g,x){if(g===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f.length;p++)c(f[p]/a,m[p],x[p]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=m[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Um(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Nm(i,t,e){const n=new WeakMap,s=new de;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let E=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let b=0;m===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let S=o.attributes.position.count*b,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const w=new Float32Array(S*T*4*u),C=new tu(w,S,T,u);C.type=gn,C.needsUpdate=!0;const _=b*4;for(let U=0;U<u;U++){const R=d[U],L=p[U],N=M[U],B=S*T*4*U;for(let z=0;z<R.count;z++){const k=z*_;m===!0&&(s.fromBufferAttribute(R,z),w[B+k+0]=s.x,w[B+k+1]=s.y,w[B+k+2]=s.z,w[B+k+3]=0),g===!0&&(s.fromBufferAttribute(L,z),w[B+k+4]=s.x,w[B+k+5]=s.y,w[B+k+6]=s.z,w[B+k+7]=0),x===!0&&(s.fromBufferAttribute(N,z),w[B+k+8]=s.x,w[B+k+9]=s.y,w[B+k+10]=s.z,w[B+k+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Wt(S,T)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];const g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fm(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Om={[zh]:"LINEAR_TONE_MAPPING",[kh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};function Bm(i,t,e,n,s){const r=new zn(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),a=new zn(t,e,{type:ri,depthBuffer:!1,stencilBuffer:!1}),o=new Ze;o.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new pe([0,2,0,0,2,0],2));const l=new Ed({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new Ve(o,l),h=new Vl(-1,1,1,-1,0,1);let u=null,f=null,m=!1,g,x=null,d=[],p=!1;this.setSize=function(M,b){r.setSize(M,b),a.setSize(M,b);for(let S=0;S<d.length;S++){const T=d[S];T.setSize&&T.setSize(M,b)}},this.setEffects=function(M){d=M,p=d.length>0&&d[0].isRenderPass===!0;const b=r.width,S=r.height;for(let T=0;T<d.length;T++){const w=d[T];w.setSize&&w.setSize(b,S)}},this.begin=function(M,b){if(m||M.toneMapping===Bn&&d.length===0)return!1;if(x=b,b!==null){const S=b.width,T=b.height;(r.width!==S||r.height!==T)&&this.setSize(S,T)}return p===!1&&M.setRenderTarget(r),g=M.toneMapping,M.toneMapping=Bn,!0},this.hasRenderPass=function(){return p},this.end=function(M,b){M.toneMapping=g,m=!0;let S=r,T=a;for(let w=0;w<d.length;w++){const C=d[w];if(C.enabled!==!1&&(C.render(M,T,S,b),C.needsSwap!==!1)){const _=S;S=T,T=_}}if(u!==M.outputColorSpace||f!==M.toneMapping){u=M.outputColorSpace,f=M.toneMapping,l.defines={},Kt.getTransfer(u)===ie&&(l.defines.SRGB_TRANSFER="");const w=Om[f];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(x),M.render(c,h),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}const du=new Ue,ml=new dr(1,1),pu=new tu,mu=new Kf,gu=new au,Qc=[],th=[],eh=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function Gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Qc[s];if(r===void 0&&(r=new Float32Array(s),Qc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ea(i,t){let e=th[t];e===void 0&&(e=new Int32Array(t),th[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function Vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function Hm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;ih.set(n),i.uniformMatrix2fv(this.addr,!1,ih),Ae(e,n)}}function Wm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;nh.set(n),i.uniformMatrix3fv(this.addr,!1,nh),Ae(e,n)}}function Xm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),Ae(e,n)}}function qm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function Zm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ml.compareFunction=e.isReversedDepthBuffer()?Il:Ll,r=ml):r=du,e.setTexture2D(t||r,s)}function eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mu,s)}function ng(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gu,s)}function ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pu,s)}function sg(i){switch(i){case 5126:return zm;case 35664:return km;case 35665:return Vm;case 35666:return Gm;case 35674:return Hm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return jm;case 35669:case 35673:return $m;case 5125:return Zm;case 36294:return Km;case 36295:return Jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}function rg(i,t){i.uniform1fv(this.addr,t)}function ag(i,t){const e=Gs(t,this.size,2);i.uniform2fv(this.addr,e)}function og(i,t){const e=Gs(t,this.size,3);i.uniform3fv(this.addr,e)}function lg(i,t){const e=Gs(t,this.size,4);i.uniform4fv(this.addr,e)}function cg(i,t){const e=Gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hg(i,t){const e=Gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ug(i,t){const e=Gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fg(i,t){i.uniform1iv(this.addr,t)}function dg(i,t){i.uniform2iv(this.addr,t)}function pg(i,t){i.uniform3iv(this.addr,t)}function mg(i,t){i.uniform4iv(this.addr,t)}function gg(i,t){i.uniform1uiv(this.addr,t)}function _g(i,t){i.uniform2uiv(this.addr,t)}function xg(i,t){i.uniform3uiv(this.addr,t)}function vg(i,t){i.uniform4uiv(this.addr,t)}function Mg(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ml:a=du;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Sg(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mu,r[a])}function bg(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||gu,r[a])}function yg(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pu,r[a])}function Eg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return dg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return _g;case 36295:return xg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return yg}}class Tg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sg(e.type)}}class wg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}}class Ag{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const fo=/(\w+)(\])?(\[|\.)?/g;function sh(i,t){i.seq.push(t),i.map[t.id]=t}function Rg(i,t,e){const n=i.name,s=n.length;for(fo.lastIndex=0;;){const r=fo.exec(n),a=fo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sh(e,c===void 0?new Tg(o,i,t):new wg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ag(o),sh(e,u)),e=u}}}class sa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Rg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function rh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Cg=37297;let Pg=0;function Lg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ah=new Ft;function Ig(i){Kt._getMatrix(ah,Kt.workingColorSpace,i);const t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function oh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Lg(i.getShaderSource(t),o)}else return r}function Dg(i,t){const e=Ig(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Ug={[zh]:"Linear",[kh]:"Reinhard",[Vh]:"Cineon",[Gh]:"ACESFilmic",[Wh]:"AgX",[Xh]:"Neutral",[Hh]:"Custom"};function Ng(i,t){const e=Ug[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wr=new I;function Fg(){Kt.getLuminanceCoefficients(Wr);const i=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function Bg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function nr(i){return i!==""}function lh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(kg,Gg)}const Vg=new Map;function Gg(i,t){let e=Ot[t];if(e===void 0){const n=Vg.get(t);if(n!==void 0)e=Ot[n],Pt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gl(e)}const Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(i){return i.replace(Hg,Wg)}function Wg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Xg={[sr]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function qg(i){return Xg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Yg={[Yi]:"ENVMAP_TYPE_CUBE",[Ns]:"ENVMAP_TYPE_CUBE",[Ma]:"ENVMAP_TYPE_CUBE_UV"};function jg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Yg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const $g={[Ns]:"ENVMAP_MODE_REFRACTION"};function Zg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Kg={[va]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function Jg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kg[i.combine]||"ENVMAP_BLENDING_NONE"}function Qg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function t_(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=qg(e),c=jg(e),h=Zg(e),u=Jg(e),f=Qg(e),m=Og(e),g=Bg(r),x=s.createProgram();let d,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),p.length>0&&(p+=`
`)):(d=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),p=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Bn?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Dg("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),a=gl(a),a=lh(a,e),a=ch(a,e),o=gl(o),o=lh(o,e),o=ch(o,e),a=hh(a),o=hh(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=M+d+a,S=M+p+o,T=rh(s,s.VERTEX_SHADER,b),w=rh(s,s.FRAGMENT_SHADER,S);s.attachShader(x,T),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(R){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(w)||"",z=L.trim(),k=N.trim(),V=B.trim();let Z=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,w);else{const at=oh(s,T,"vertex"),Q=oh(s,w,"fragment");Qt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+at+`
`+Q)}else z!==""?Pt("WebGLProgram: Program Info Log:",z):(k===""||V==="")&&($=!1);$&&(R.diagnostics={runnable:Z,programLog:z,vertexShader:{log:k,prefix:d},fragmentShader:{log:V,prefix:p}})}s.deleteShader(T),s.deleteShader(w),_=new sa(s,x),E=zg(s,x)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(x,Cg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}let e_=0;class n_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new i_(t),e.set(t,n)),n}}class i_{constructor(t){this.id=e_++,this.code=t,this.usedTimes=0}}function s_(i,t,e,n,s,r){const a=new eu,o=new n_,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer;let f=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,E,U,R,L){const N=R.fog,B=L.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||z,k),Z=V&&V.mapping===Ma?V.image.height:null,$=m[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&Pt("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const at=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Q=at!==void 0?at.length:0;let it=0;B.morphAttributes.position!==void 0&&(it=1),B.morphAttributes.normal!==void 0&&(it=2),B.morphAttributes.color!==void 0&&(it=3);let ct,zt,It,X;if($){const ne=Dn[$];ct=ne.vertexShader,zt=ne.fragmentShader}else ct=_.vertexShader,zt=_.fragmentShader,o.update(_),It=o.getVertexShaderID(_),X=o.getFragmentShaderID(_);const tt=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),pt=L.isInstancedMesh===!0,mt=L.isBatchedMesh===!0,xt=!!_.map,se=!!_.matcap,kt=!!V,Xt=!!_.aoMap,$t=!!_.lightMap,Dt=!!_.bumpMap,oe=!!_.normalMap,P=!!_.displacementMap,le=!!_.emissiveMap,Zt=!!_.metalnessMap,ee=!!_.roughnessMap,Et=_.anisotropy>0,A=_.clearcoat>0,v=_.dispersion>0,F=_.iridescence>0,j=_.sheen>0,K=_.transmission>0,Y=Et&&!!_.anisotropyMap,vt=A&&!!_.clearcoatMap,ot=A&&!!_.clearcoatNormalMap,Rt=A&&!!_.clearcoatRoughnessMap,Ct=F&&!!_.iridescenceMap,et=F&&!!_.iridescenceThicknessMap,st=j&&!!_.sheenColorMap,Mt=j&&!!_.sheenRoughnessMap,bt=!!_.specularMap,dt=!!_.specularColorMap,Vt=!!_.specularIntensityMap,D=K&&!!_.transmissionMap,lt=K&&!!_.thicknessMap,rt=!!_.gradientMap,_t=!!_.alphaMap,nt=_.alphaTest>0,q=!!_.alphaHash,St=!!_.extensions;let Ut=Bn;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ut=i.toneMapping);const he={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:ct,fragmentShader:zt,defines:_.defines,customVertexShaderID:It,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:mt,batchingColor:mt&&L._colorsTexture!==null,instancing:pt,instancingColor:pt&&L.instanceColor!==null,instancingMorph:pt&&L.morphTexture!==null,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Os,alphaToCoverage:!!_.alphaToCoverage,map:xt,matcap:se,envMap:kt,envMapMode:kt&&V.mapping,envMapCubeUVHeight:Z,aoMap:Xt,lightMap:$t,bumpMap:Dt,normalMap:oe,displacementMap:P,emissiveMap:le,normalMapObjectSpace:oe&&_.normalMapType===vf,normalMapTangentSpace:oe&&_.normalMapType===ba,metalnessMap:Zt,roughnessMap:ee,anisotropy:Et,anisotropyMap:Y,clearcoat:A,clearcoatMap:vt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Rt,dispersion:v,iridescence:F,iridescenceMap:Ct,iridescenceThicknessMap:et,sheen:j,sheenColorMap:st,sheenRoughnessMap:Mt,specularMap:bt,specularColorMap:dt,specularIntensityMap:Vt,transmission:K,transmissionMap:D,thicknessMap:lt,gradientMap:rt,opaque:_.transparent===!1&&_.blending===As&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:nt,alphaHash:q,combine:_.combine,mapUv:xt&&g(_.map.channel),aoMapUv:Xt&&g(_.aoMap.channel),lightMapUv:$t&&g(_.lightMap.channel),bumpMapUv:Dt&&g(_.bumpMap.channel),normalMapUv:oe&&g(_.normalMap.channel),displacementMapUv:P&&g(_.displacementMap.channel),emissiveMapUv:le&&g(_.emissiveMap.channel),metalnessMapUv:Zt&&g(_.metalnessMap.channel),roughnessMapUv:ee&&g(_.roughnessMap.channel),anisotropyMapUv:Y&&g(_.anisotropyMap.channel),clearcoatMapUv:vt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ot&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:et&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:st&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(_.sheenRoughnessMap.channel),specularMapUv:bt&&g(_.specularMap.channel),specularColorMapUv:dt&&g(_.specularColorMap.channel),specularIntensityMapUv:Vt&&g(_.specularIntensityMap.channel),transmissionMapUv:D&&g(_.transmissionMap.channel),thicknessMapUv:lt&&g(_.thicknessMap.channel),alphaMapUv:_t&&g(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(oe||Et),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(xt||_t),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&oe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:it,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:xt&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===ie,decodeVideoTextureEmissive:le&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qe,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:St&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&_.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function d(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)E.push(U),E.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(p(E,_),M(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function p(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function M(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),_.push(a.mask)}function b(_){const E=m[_.type];let U;if(E){const R=Dn[E];U=Sd.clone(R.uniforms)}else U=_.uniforms;return U}function S(_,E){let U=h.get(E);return U!==void 0?++U.usedTimes:(U=new t_(i,E,_,s),c.push(U),h.set(E,U)),U}function T(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function C(){o.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:b,acquireProgram:S,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:C}}function r_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,g,x,d,p){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:m,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:p},i[t]=M):(M.id=f.id,M.object=f,M.geometry=m,M.material=g,M.materialVariant=a(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=d,M.group=p),t++,M}function l(f,m,g,x,d,p){const M=o(f,m,g,x,d,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(f,m,g,x,d,p){const M=o(f,m,g,x,d,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,m){e.length>1&&e.sort(f||a_),n.length>1&&n.sort(m||fh),s.length>1&&s.sort(m||fh)}function u(){for(let f=t,m=i.length;f<m;f++){const g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function o_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new dh,i.set(n,[a])):s>=r.length?(a=new dh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function l_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Lt};break;case"SpotLight":e={position:new I,direction:new I,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function c_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let h_=0;function u_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f_(i){const t=new l_,e=c_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new Yt,a=new Yt;function o(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,g=0,x=0,d=0,p=0,M=0,b=0,S=0,T=0,w=0,C=0;c.sort(u_);for(let E=0,U=c.length;E<U;E++){const R=c[E],L=R.color,N=R.intensity,B=R.distance;let z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Fs?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=L.r*N,u+=L.g*N,f+=L.b*N;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],N);C++}else if(R.isDirectionalLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const V=R.shadow,Z=e.get(R);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=R.shadow.matrix,M++}n.directional[m]=k,m++}else if(R.isSpotLight){const k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(L).multiplyScalar(N),k.distance=B,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[x]=k;const V=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,V.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[x]=V.matrix,R.castShadow){const Z=e.get(R);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=z,S++}x++}else if(R.isRectAreaLight){const k=t.get(R);k.color.copy(L).multiplyScalar(N),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[d]=k,d++}else if(R.isPointLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){const V=R.shadow,Z=e.get(R);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=k,g++}else if(R.isHemisphereLight){const k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(N),k.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=k,p++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const _=n.hash;(_.directionalLength!==m||_.pointLength!==g||_.spotLength!==x||_.rectAreaLength!==d||_.hemiLength!==p||_.numDirectionalShadows!==M||_.numPointShadows!==b||_.numSpotShadows!==S||_.numSpotMaps!==T||_.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=d,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,_.directionalLength=m,_.pointLength=g,_.spotLength=x,_.rectAreaLength=d,_.hemiLength=p,_.numDirectionalShadows=M,_.numPointShadows=b,_.numSpotShadows=S,_.numSpotMaps=T,_.numLightProbes=C,n.version=h_++)}function l(c,h){let u=0,f=0,m=0,g=0,x=0;const d=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const b=c[p];if(b.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),u++}else if(b.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),m++}else if(b.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),f++}else if(b.isHemisphereLight){const S=n.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(d),x++}}}return{setup:o,setupView:l,state:n}}function ph(i){const t=new f_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function d_(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new ph(i),t.set(s,[o])):r>=a.length?(o=new ph(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,g_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],__=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],mh=new Yt,Ks=new I,po=new I;function x_(i,t,e){let n=new Bl;const s=new Wt,r=new Wt,a=new de,o=new Ad,l=new Rd,c={},h=e.maxTextureSize,u={[Ti]:en,[en]:Ti,[Qe]:Qe},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Ze;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ve(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let p=this.type;this.render=function(w,C,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===ju&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=sr);const E=i.getRenderTarget(),U=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ei),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=p!==this.type;N&&C.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=w.length;B<z;B++){const k=w[B],V=k.shadow;if(V===void 0){Pt("WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Z=V.getFrameExtents();s.multiply(Z),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,V.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=$,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===er){if(k.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new zn(s.x,s.y,{format:Fs,type:ri,minFilter:Te,magFilter:Te,generateMipmaps:!1}),V.map.texture.name=k.name+".shadowMap",V.map.depthTexture=new dr(s.x,s.y,gn),V.map.depthTexture.name=k.name+".shadowMapDepth",V.map.depthTexture.format=ai,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=De,V.map.depthTexture.magFilter=De}else k.isPointLight?(V.map=new fu(s.x),V.map.depthTexture=new vd(s.x,kn)):(V.map=new zn(s.x,s.y),V.map.depthTexture=new dr(s.x,s.y,kn)),V.map.depthTexture.name=k.name+".shadowMap",V.map.depthTexture.format=ai,this.type===sr?(V.map.depthTexture.compareFunction=$?Il:Ll,V.map.depthTexture.minFilter=Te,V.map.depthTexture.magFilter=Te):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=De,V.map.depthTexture.magFilter=De);V.camera.updateProjectionMatrix()}const at=V.map.isWebGLCubeRenderTarget?6:1;for(let Q=0;Q<at;Q++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(V.map),i.clear());const it=V.getViewport(Q);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),L.viewport(a)}if(k.isPointLight){const it=V.camera,ct=V.matrix,zt=k.distance||it.far;zt!==it.far&&(it.far=zt,it.updateProjectionMatrix()),Ks.setFromMatrixPosition(k.matrixWorld),it.position.copy(Ks),po.copy(it.position),po.add(g_[Q]),it.up.copy(__[Q]),it.lookAt(po),it.updateMatrixWorld(),ct.makeTranslation(-Ks.x,-Ks.y,-Ks.z),mh.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),V._frustum.setFromProjectionMatrix(mh,it.coordinateSystem,it.reversedDepth)}else V.updateMatrices(k);n=V.getFrustum(),S(C,_,V.camera,k,this.type)}V.isPointLightShadow!==!0&&this.type===er&&M(V,_),V.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(E,U,R)};function M(w,C){const _=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new zn(s.x,s.y,{format:Fs,type:ri})),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,_,f,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,_,m,x,null)}function b(w,C,_,E){let U=null;const R=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)U=R;else if(U=_.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const L=U.uuid,N=C.uuid;let B=c[L];B===void 0&&(B={},c[L]=B);let z=B[N];z===void 0&&(z=U.clone(),B[N]=z,C.addEventListener("dispose",T)),U=z}if(U.visible=C.visible,U.wireframe=C.wireframe,E===er?U.side=C.shadowSide!==null?C.shadowSide:C.side:U.side=C.shadowSide!==null?C.shadowSide:u[C.side],U.alphaMap=C.alphaMap,U.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,U.map=C.map,U.clipShadows=C.clipShadows,U.clippingPlanes=C.clippingPlanes,U.clipIntersection=C.clipIntersection,U.displacementMap=C.displacementMap,U.displacementScale=C.displacementScale,U.displacementBias=C.displacementBias,U.wireframeLinewidth=C.wireframeLinewidth,U.linewidth=C.linewidth,_.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const L=i.properties.get(U);L.light=_}return U}function S(w,C,_,E,U){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===er)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);const N=t.update(w),B=w.material;if(Array.isArray(B)){const z=N.groups;for(let k=0,V=z.length;k<V;k++){const Z=z[k],$=B[Z.materialIndex];if($&&$.visible){const at=b(w,$,E,U);w.onBeforeShadow(i,w,C,_,N,at,Z),i.renderBufferDirect(_,null,N,at,w,Z),w.onAfterShadow(i,w,C,_,N,at,Z)}}}else if(B.visible){const z=b(w,B,E,U);w.onBeforeShadow(i,w,C,_,N,z,null),i.renderBufferDirect(_,null,N,z,w,null),w.onAfterShadow(i,w,C,_,N,z,null)}}const L=w.children;for(let N=0,B=L.length;N<B;N++)S(L[N],C,_,E,U)}function T(w){w.target.removeEventListener("dispose",T);for(const _ in c){const E=c[_],U=w.target.uuid;U in E&&(E[U].dispose(),delete E[U])}}}function v_(i,t){function e(){let D=!1;const lt=new de;let rt=null;const _t=new de(0,0,0,0);return{setMask:function(nt){rt!==nt&&!D&&(i.colorMask(nt,nt,nt,nt),rt=nt)},setLocked:function(nt){D=nt},setClear:function(nt,q,St,Ut,he){he===!0&&(nt*=Ut,q*=Ut,St*=Ut),lt.set(nt,q,St,Ut),_t.equals(lt)===!1&&(i.clearColor(nt,q,St,Ut),_t.copy(lt))},reset:function(){D=!1,rt=null,_t.set(-1,0,0,0)}}}function n(){let D=!1,lt=!1,rt=null,_t=null,nt=null;return{setReversed:function(q){if(lt!==q){const St=t.get("EXT_clip_control");q?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),lt=q;const Ut=nt;nt=null,this.setClear(Ut)}},getReversed:function(){return lt},setTest:function(q){q?tt(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(q){rt!==q&&!D&&(i.depthMask(q),rt=q)},setFunc:function(q){if(lt&&(q=Cf[q]),_t!==q){switch(q){case Po:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=q}},setLocked:function(q){D=q},setClear:function(q){nt!==q&&(nt=q,lt&&(q=1-q),i.clearDepth(q))},reset:function(){D=!1,rt=null,_t=null,nt=null,lt=!1}}}function s(){let D=!1,lt=null,rt=null,_t=null,nt=null,q=null,St=null,Ut=null,he=null;return{setTest:function(ne){D||(ne?tt(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(ne){lt!==ne&&!D&&(i.stencilMask(ne),lt=ne)},setFunc:function(ne,Hn,Wn){(rt!==ne||_t!==Hn||nt!==Wn)&&(i.stencilFunc(ne,Hn,Wn),rt=ne,_t=Hn,nt=Wn)},setOp:function(ne,Hn,Wn){(q!==ne||St!==Hn||Ut!==Wn)&&(i.stencilOp(ne,Hn,Wn),q=ne,St=Hn,Ut=Wn)},setLocked:function(ne){D=ne},setClear:function(ne){he!==ne&&(i.clearStencil(ne),he=ne)},reset:function(){D=!1,lt=null,rt=null,_t=null,nt=null,q=null,St=null,Ut=null,he=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,m=[],g=null,x=!1,d=null,p=null,M=null,b=null,S=null,T=null,w=null,C=new Lt(0,0,0),_=0,E=!1,U=null,R=null,L=null,N=null,B=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,V=0;const Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Z)[1]),k=V>=1):Z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),k=V>=2);let $=null,at={};const Q=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),ct=new de().fromArray(Q),zt=new de().fromArray(it);function It(D,lt,rt,_t){const nt=new Uint8Array(4),q=i.createTexture();i.bindTexture(D,q),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<rt;St++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(lt+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return q}const X={};X[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(Us),Dt(!1),oe(oc),tt(i.CULL_FACE),Xt(ei);function tt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function J(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function pt(D,lt){return u[D]!==lt?(i.bindFramebuffer(D,lt),u[D]=lt,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function mt(D,lt){let rt=m,_t=!1;if(D){rt=f.get(lt),rt===void 0&&(rt=[],f.set(lt,rt));const nt=D.textures;if(rt.length!==nt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let q=0,St=nt.length;q<St;q++)rt[q]=i.COLOR_ATTACHMENT0+q;rt.length=nt.length,_t=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,_t=!0);_t&&i.drawBuffers(rt)}function xt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const se={[zi]:i.FUNC_ADD,[Zu]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};se[Ju]=i.MIN,se[Qu]=i.MAX;const kt={[tf]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[Ro]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[of]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function Xt(D,lt,rt,_t,nt,q,St,Ut,he,ne){if(D===ei){x===!0&&(J(i.BLEND),x=!1);return}if(x===!1&&(tt(i.BLEND),x=!0),D!==$u){if(D!==d||ne!==E){if((p!==zi||S!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,S=zi),ne)switch(D){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",D);break}else switch(D){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cc:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",D);break}M=null,b=null,T=null,w=null,C.set(0,0,0),_=0,d=D,E=ne}return}nt=nt||lt,q=q||rt,St=St||_t,(lt!==p||nt!==S)&&(i.blendEquationSeparate(se[lt],se[nt]),p=lt,S=nt),(rt!==M||_t!==b||q!==T||St!==w)&&(i.blendFuncSeparate(kt[rt],kt[_t],kt[q],kt[St]),M=rt,b=_t,T=q,w=St),(Ut.equals(C)===!1||he!==_)&&(i.blendColor(Ut.r,Ut.g,Ut.b,he),C.copy(Ut),_=he),d=D,E=!1}function $t(D,lt){D.side===Qe?J(i.CULL_FACE):tt(i.CULL_FACE);let rt=D.side===en;lt&&(rt=!rt),Dt(rt),D.blending===As&&D.transparent===!1?Xt(ei):Xt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const _t=D.stencilWrite;o.setTest(_t),_t&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(D){U!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),U=D)}function oe(D){D!==qu?(tt(i.CULL_FACE),D!==R&&(D===oc?i.cullFace(i.BACK):D===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),R=D}function P(D){D!==L&&(k&&i.lineWidth(D),L=D)}function le(D,lt,rt){D?(tt(i.POLYGON_OFFSET_FILL),(N!==lt||B!==rt)&&(N=lt,B=rt,a.getReversed()&&(lt=-lt),i.polygonOffset(lt,rt))):J(i.POLYGON_OFFSET_FILL)}function Zt(D){D?tt(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function ee(D){D===void 0&&(D=i.TEXTURE0+z-1),$!==D&&(i.activeTexture(D),$=D)}function Et(D,lt,rt){rt===void 0&&($===null?rt=i.TEXTURE0+z-1:rt=$);let _t=at[rt];_t===void 0&&(_t={type:void 0,texture:void 0},at[rt]=_t),(_t.type!==D||_t.texture!==lt)&&($!==rt&&(i.activeTexture(rt),$=rt),i.bindTexture(D,lt||X[D]),_t.type=D,_t.texture=lt)}function A(){const D=at[$];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function j(){try{i.texSubImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function K(){try{i.texSubImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function vt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function ot(){try{i.texStorage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function Rt(){try{i.texStorage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function Ct(){try{i.texImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function et(){try{i.texImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function st(D){ct.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ct.copy(D))}function Mt(D){zt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),zt.copy(D))}function bt(D,lt){let rt=c.get(lt);rt===void 0&&(rt=new WeakMap,c.set(lt,rt));let _t=rt.get(D);_t===void 0&&(_t=i.getUniformBlockIndex(lt,D.name),rt.set(D,_t))}function dt(D,lt){const _t=c.get(lt).get(D);l.get(lt)!==_t&&(i.uniformBlockBinding(lt,_t,D.__bindingPointIndex),l.set(lt,_t))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,at={},u={},f=new WeakMap,m=[],g=null,x=!1,d=null,p=null,M=null,b=null,S=null,T=null,w=null,C=new Lt(0,0,0),_=0,E=!1,U=null,R=null,L=null,N=null,B=null,ct.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:J,bindFramebuffer:pt,drawBuffers:mt,useProgram:xt,setBlending:Xt,setMaterial:$t,setFlipSided:Dt,setCullFace:oe,setLineWidth:P,setPolygonOffset:le,setScissorTest:Zt,activeTexture:ee,bindTexture:Et,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:F,texImage2D:Ct,texImage3D:et,updateUBOMapping:bt,uniformBlockBinding:dt,texStorage2D:ot,texStorage3D:Rt,texSubImage2D:j,texSubImage3D:K,compressedTexSubImage2D:Y,compressedTexSubImage3D:vt,scissor:st,viewport:Mt,reset:Vt}}function M_(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return m?new OffscreenCanvas(A,v):ur("canvas")}function x(A,v,F){let j=1;const K=Et(A);if((K.width>F||K.height>F)&&(j=F/Math.max(K.width,K.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(j*K.width),vt=Math.floor(j*K.height);u===void 0&&(u=g(Y,vt));const ot=v?g(Y,vt):u;return ot.width=Y,ot.height=vt,ot.getContext("2d").drawImage(A,0,0,Y,vt),Pt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+vt+")."),ot}else return"data"in A&&Pt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function d(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,v,F,j,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=v;if(v===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),v===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){const vt=K?fa:Kt.getTransfer(j);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=vt===ie?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function S(A,v){let F;return A?v===null||v===kn||v===cr?F=i.DEPTH24_STENCIL8:v===gn?F=i.DEPTH32F_STENCIL8:v===lr&&(F=i.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===kn||v===cr?F=i.DEPTH_COMPONENT24:v===gn?F=i.DEPTH_COMPONENT32F:v===lr&&(F=i.DEPTH_COMPONENT16),F}function T(A,v){return d(A)===!0||A.isFramebufferTexture&&A.minFilter!==De&&A.minFilter!==Te?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function w(A){const v=A.target;v.removeEventListener("dispose",w),_(v),v.isVideoTexture&&h.delete(v)}function C(A){const v=A.target;v.removeEventListener("dispose",C),U(v)}function _(A){const v=n.get(A);if(v.__webglInit===void 0)return;const F=A.source,j=f.get(F);if(j){const K=j[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(A),Object.keys(j).length===0&&f.delete(F)}n.remove(A)}function E(A){const v=n.get(A);i.deleteTexture(v.__webglTexture);const F=A.source,j=f.get(F);delete j[v.__cacheKey],a.memory.textures--}function U(A){const v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let K=0;K<v.__webglFramebuffer[j].length;K++)i.deleteFramebuffer(v.__webglFramebuffer[j][K]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=A.textures;for(let j=0,K=F.length;j<K;j++){const Y=n.get(F[j]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[j])}n.remove(A)}let R=0;function L(){R=0}function N(){const A=R;return A>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function B(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function z(A,v){const F=n.get(A);if(A.isVideoTexture&&Zt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){const j=A.image;if(j===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,A,v);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function k(A,v){const F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){X(F,A,v);return}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function V(A,v){const F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){X(F,A,v);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function Z(A,v){const F=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&F.__version!==A.version){tt(F,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}const $={[ji]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},at={[De]:i.NEAREST,[_f]:i.NEAREST_MIPMAP_NEAREST,[Sr]:i.NEAREST_MIPMAP_LINEAR,[Te]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},Q={[Mf]:i.NEVER,[Tf]:i.ALWAYS,[Sf]:i.LESS,[Ll]:i.LEQUAL,[bf]:i.EQUAL,[Il]:i.GEQUAL,[yf]:i.GREATER,[Ef]:i.NOTEQUAL};function it(A,v){if(v.type===gn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Te||v.magFilter===Na||v.magFilter===Sr||v.magFilter===Qn||v.minFilter===Te||v.minFilter===Na||v.minFilter===Sr||v.minFilter===Qn)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,$[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,$[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,$[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,at[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,at[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Q[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===De||v.minFilter!==Sr&&v.minFilter!==Qn||v.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ct(A,v){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",w));const j=v.source;let K=f.get(j);K===void 0&&(K={},f.set(j,K));const Y=B(v);if(Y!==A.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[Y].usedTimes++;const vt=K[A.__cacheKey];vt!==void 0&&(K[A.__cacheKey].usedTimes--,vt.usedTimes===0&&E(v)),A.__cacheKey=Y,A.__webglTexture=K[Y].texture}return F}function zt(A,v,F){return Math.floor(Math.floor(A/F)/v)}function It(A,v,F,j){const Y=A.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,j,v.data);else{Y.sort((et,st)=>et.start-st.start);let vt=0;for(let et=1;et<Y.length;et++){const st=Y[vt],Mt=Y[et],bt=st.start+st.count,dt=zt(Mt.start,v.width,4),Vt=zt(st.start,v.width,4);Mt.start<=bt+1&&dt===Vt&&zt(Mt.start+Mt.count-1,v.width,4)===dt?st.count=Math.max(st.count,Mt.start+Mt.count-st.start):(++vt,Y[vt]=Mt)}Y.length=vt+1;const ot=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let et=0,st=Y.length;et<st;et++){const Mt=Y[et],bt=Math.floor(Mt.start/4),dt=Math.ceil(Mt.count/4),Vt=bt%v.width,D=Math.floor(bt/v.width),lt=dt,rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,Vt,D,lt,rt,F,j,v.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function X(A,v,F){let j=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=i.TEXTURE_3D);const K=ct(A,v),Y=v.source;e.bindTexture(j,A.__webglTexture,i.TEXTURE0+F);const vt=n.get(Y);if(Y.version!==vt.__version||K===!0){e.activeTexture(i.TEXTURE0+F);const ot=Kt.getPrimaries(Kt.workingColorSpace),Rt=v.colorSpace===vi?null:Kt.getPrimaries(v.colorSpace),Ct=v.colorSpace===vi||ot===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let et=x(v.image,!1,s.maxTextureSize);et=ee(v,et);const st=r.convert(v.format,v.colorSpace),Mt=r.convert(v.type);let bt=b(v.internalFormat,st,Mt,v.colorSpace,v.isVideoTexture);it(j,v);let dt;const Vt=v.mipmaps,D=v.isVideoTexture!==!0,lt=vt.__version===void 0||K===!0,rt=Y.dataReady,_t=T(v,et);if(v.isDepthTexture)bt=S(v.format===Xi,v.type),lt&&(D?e.texStorage2D(i.TEXTURE_2D,1,bt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,bt,et.width,et.height,0,st,Mt,null));else if(v.isDataTexture)if(Vt.length>0){D&&lt&&e.texStorage2D(i.TEXTURE_2D,_t,bt,Vt[0].width,Vt[0].height);for(let nt=0,q=Vt.length;nt<q;nt++)dt=Vt[nt],D?rt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,st,Mt,dt.data):e.texImage2D(i.TEXTURE_2D,nt,bt,dt.width,dt.height,0,st,Mt,dt.data);v.generateMipmaps=!1}else D?(lt&&e.texStorage2D(i.TEXTURE_2D,_t,bt,et.width,et.height),rt&&It(v,et,st,Mt)):e.texImage2D(i.TEXTURE_2D,0,bt,et.width,et.height,0,st,Mt,et.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){D&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,bt,Vt[0].width,Vt[0].height,et.depth);for(let nt=0,q=Vt.length;nt<q;nt++)if(dt=Vt[nt],v.format!==_n)if(st!==null)if(D){if(rt)if(v.layerUpdates.size>0){const St=qc(dt.width,dt.height,v.format,v.type);for(const Ut of v.layerUpdates){const he=dt.data.subarray(Ut*St/dt.data.BYTES_PER_ELEMENT,(Ut+1)*St/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Ut,dt.width,dt.height,1,st,he)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,et.depth,st,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,bt,dt.width,dt.height,et.depth,0,dt.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,et.depth,st,Mt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,bt,dt.width,dt.height,et.depth,0,st,Mt,dt.data)}else{D&&lt&&e.texStorage2D(i.TEXTURE_2D,_t,bt,Vt[0].width,Vt[0].height);for(let nt=0,q=Vt.length;nt<q;nt++)dt=Vt[nt],v.format!==_n?st!==null?D?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,st,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,bt,dt.width,dt.height,0,dt.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?rt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,st,Mt,dt.data):e.texImage2D(i.TEXTURE_2D,nt,bt,dt.width,dt.height,0,st,Mt,dt.data)}else if(v.isDataArrayTexture)if(D){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,bt,et.width,et.height,et.depth),rt)if(v.layerUpdates.size>0){const nt=qc(et.width,et.height,v.format,v.type);for(const q of v.layerUpdates){const St=et.data.subarray(q*nt/et.data.BYTES_PER_ELEMENT,(q+1)*nt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,et.width,et.height,1,st,Mt,St)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,st,Mt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,et.width,et.height,et.depth,0,st,Mt,et.data);else if(v.isData3DTexture)D?(lt&&e.texStorage3D(i.TEXTURE_3D,_t,bt,et.width,et.height,et.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,st,Mt,et.data)):e.texImage3D(i.TEXTURE_3D,0,bt,et.width,et.height,et.depth,0,st,Mt,et.data);else if(v.isFramebufferTexture){if(lt)if(D)e.texStorage2D(i.TEXTURE_2D,_t,bt,et.width,et.height);else{let nt=et.width,q=et.height;for(let St=0;St<_t;St++)e.texImage2D(i.TEXTURE_2D,St,bt,nt,q,0,st,Mt,null),nt>>=1,q>>=1}}else if(Vt.length>0){if(D&&lt){const nt=Et(Vt[0]);e.texStorage2D(i.TEXTURE_2D,_t,bt,nt.width,nt.height)}for(let nt=0,q=Vt.length;nt<q;nt++)dt=Vt[nt],D?rt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,st,Mt,dt):e.texImage2D(i.TEXTURE_2D,nt,bt,st,Mt,dt);v.generateMipmaps=!1}else if(D){if(lt){const nt=Et(et);e.texStorage2D(i.TEXTURE_2D,_t,bt,nt.width,nt.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,Mt,et)}else e.texImage2D(i.TEXTURE_2D,0,bt,st,Mt,et);d(v)&&p(j),vt.__version=Y.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function tt(A,v,F){if(v.image.length!==6)return;const j=ct(A,v),K=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+F);const Y=n.get(K);if(K.version!==Y.__version||j===!0){e.activeTexture(i.TEXTURE0+F);const vt=Kt.getPrimaries(Kt.workingColorSpace),ot=v.colorSpace===vi?null:Kt.getPrimaries(v.colorSpace),Rt=v.colorSpace===vi||vt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Ct=v.isCompressedTexture||v.image[0].isCompressedTexture,et=v.image[0]&&v.image[0].isDataTexture,st=[];for(let q=0;q<6;q++)!Ct&&!et?st[q]=x(v.image[q],!0,s.maxCubemapSize):st[q]=et?v.image[q].image:v.image[q],st[q]=ee(v,st[q]);const Mt=st[0],bt=r.convert(v.format,v.colorSpace),dt=r.convert(v.type),Vt=b(v.internalFormat,bt,dt,v.colorSpace),D=v.isVideoTexture!==!0,lt=Y.__version===void 0||j===!0,rt=K.dataReady;let _t=T(v,Mt);it(i.TEXTURE_CUBE_MAP,v);let nt;if(Ct){D&&lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Vt,Mt.width,Mt.height);for(let q=0;q<6;q++){nt=st[q].mipmaps;for(let St=0;St<nt.length;St++){const Ut=nt[St];v.format!==_n?bt!==null?D?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,St,0,0,Ut.width,Ut.height,bt,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,St,Vt,Ut.width,Ut.height,0,Ut.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,St,0,0,Ut.width,Ut.height,bt,dt,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,St,Vt,Ut.width,Ut.height,0,bt,dt,Ut.data)}}}else{if(nt=v.mipmaps,D&&lt){nt.length>0&&_t++;const q=Et(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Vt,q.width,q.height)}for(let q=0;q<6;q++)if(et){D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,st[q].width,st[q].height,bt,dt,st[q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Vt,st[q].width,st[q].height,0,bt,dt,st[q].data);for(let St=0;St<nt.length;St++){const he=nt[St].image[q].image;D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,St+1,0,0,he.width,he.height,bt,dt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,St+1,Vt,he.width,he.height,0,bt,dt,he.data)}}else{D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,bt,dt,st[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Vt,bt,dt,st[q]);for(let St=0;St<nt.length;St++){const Ut=nt[St];D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,St+1,0,0,bt,dt,Ut.image[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,St+1,Vt,bt,dt,Ut.image[q])}}}d(v)&&p(i.TEXTURE_CUBE_MAP),Y.__version=K.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function J(A,v,F,j,K,Y){const vt=r.convert(F.format,F.colorSpace),ot=r.convert(F.type),Rt=b(F.internalFormat,vt,ot,F.colorSpace),Ct=n.get(v),et=n.get(F);if(et.__renderTarget=v,!Ct.__hasExternalTextures){const st=Math.max(1,v.width>>Y),Mt=Math.max(1,v.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Y,Rt,st,Mt,v.depth,0,vt,ot,null):e.texImage2D(K,Y,Rt,st,Mt,0,vt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,K,et.__webglTexture,0,P(v)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,K,et.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(A,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){const j=v.depthTexture,K=j&&j.isDepthTexture?j.type:null,Y=S(v.stencilBuffer,K),vt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(v),Y,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(v),Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,A)}else{const j=v.textures;for(let K=0;K<j.length;K++){const Y=j[K],vt=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),Rt=b(Y.internalFormat,vt,ot,Y.colorSpace);le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(v),Rt,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(v),Rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(A,v,F){const j=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(v.depthTexture);if(K.__renderTarget=v,(!K.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),j){if(K.__webglInit===void 0&&(K.__webglInit=!0,v.depthTexture.addEventListener("dispose",w)),K.__webglTexture===void 0){K.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),it(i.TEXTURE_CUBE_MAP,v.depthTexture);const Ct=r.convert(v.depthTexture.format),et=r.convert(v.depthTexture.type);let st;v.depthTexture.format===ai?st=i.DEPTH_COMPONENT24:v.depthTexture.format===Xi&&(st=i.DEPTH24_STENCIL8);for(let Mt=0;Mt<6;Mt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,st,v.width,v.height,0,Ct,et,null)}}else z(v.depthTexture,0);const Y=K.__webglTexture,vt=P(v),ot=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Rt=v.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ai)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ot,Y,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ot,Y,0);else if(v.depthTexture.format===Xi)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ot,Y,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ot,Y,0);else throw new Error("Unknown depthTexture format")}function xt(A){const v=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){const K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",K)};j.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=j}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let j=0;j<6;j++)mt(v.__webglFramebuffer[j],A,j);else{const j=A.texture.mipmaps;j&&j.length>0?mt(v.__webglFramebuffer[0],A,0):mt(v.__webglFramebuffer,A,0)}else if(F){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=i.createRenderbuffer(),pt(v.__webglDepthbuffer[j],A,!1);else{const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else{const j=A.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),pt(v.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(A,v,F){const j=n.get(A);v!==void 0&&J(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&xt(A)}function kt(A){const v=A.texture,F=n.get(A),j=n.get(v);A.addEventListener("dispose",C);const K=A.textures,Y=A.isWebGLCubeRenderTarget===!0,vt=K.length>1;if(vt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=v.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[ot]=[];for(let Rt=0;Rt<v.mipmaps.length;Rt++)F.__webglFramebuffer[ot][Rt]=i.createFramebuffer()}else F.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let ot=0;ot<v.mipmaps.length;ot++)F.__webglFramebuffer[ot]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(vt)for(let ot=0,Rt=K.length;ot<Rt;ot++){const Ct=n.get(K[ot]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&le(A)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ot=0;ot<K.length;ot++){const Rt=K[ot];F.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ot]);const Ct=r.convert(Rt.format,Rt.colorSpace),et=r.convert(Rt.type),st=b(Rt.internalFormat,Ct,et,Rt.colorSpace,A.isXRRenderTarget===!0),Mt=P(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,st,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,F.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),it(i.TEXTURE_CUBE_MAP,v);for(let ot=0;ot<6;ot++)if(v.mipmaps&&v.mipmaps.length>0)for(let Rt=0;Rt<v.mipmaps.length;Rt++)J(F.__webglFramebuffer[ot][Rt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt);else J(F.__webglFramebuffer[ot],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);d(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ot=0,Rt=K.length;ot<Rt;ot++){const Ct=K[ot],et=n.get(Ct);let st=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(st=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,et.__webglTexture),it(st,Ct),J(F.__webglFramebuffer,A,Ct,i.COLOR_ATTACHMENT0+ot,st,0),d(Ct)&&p(st)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ot=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,j.__webglTexture),it(ot,v),v.mipmaps&&v.mipmaps.length>0)for(let Rt=0;Rt<v.mipmaps.length;Rt++)J(F.__webglFramebuffer[Rt],A,v,i.COLOR_ATTACHMENT0,ot,Rt);else J(F.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,ot,0);d(v)&&p(ot),e.unbindTexture()}A.depthBuffer&&xt(A)}function Xt(A){const v=A.textures;for(let F=0,j=v.length;F<j;F++){const K=v[F];if(d(K)){const Y=M(A),vt=n.get(K).__webglTexture;e.bindTexture(Y,vt),p(Y),e.unbindTexture()}}}const $t=[],Dt=[];function oe(A){if(A.samples>0){if(le(A)===!1){const v=A.textures,F=A.width,j=A.height;let K=i.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(A),ot=v.length>1;if(ot)for(let Ct=0;Ct<v.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);const Rt=A.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ct=0;Ct<v.length;Ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Ct]);const et=n.get(v[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,F,j,0,0,F,j,K,i.NEAREST),l===!0&&($t.length=0,Dt.length=0,$t.push(i.COLOR_ATTACHMENT0+Ct),A.depthBuffer&&A.resolveDepthBuffer===!1&&($t.push(Y),Dt.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Ct=0;Ct<v.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Ct]);const et=n.get(v[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function P(A){return Math.min(s.maxSamples,A.samples)}function le(A){const v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Zt(A){const v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function ee(A,v){const F=A.colorSpace,j=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==Os&&F!==vi&&(Kt.getTransfer(F)===ie?(j!==_n||K!==cn)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",F)),v}function Et(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=Z,this.rebindTextures=se,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=le,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function S_(i,t){function e(n,s=vi){let r;const a=Kt.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yh)return i.BYTE;if(n===jh)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===_n)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Sa)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===Fs)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===qo||n===Yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Go)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qo)return r.COMPRESSED_RG11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jo||n===$o||n===Zo||n===Ko||n===Jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class E_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ou(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Gn({vertexShader:b_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T_ extends ks{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null;const x=typeof XRWebGLBinding<"u",d=new E_,p={},M=e.getContextAttributes();let b=null,S=null;const T=[],w=[],C=new Wt;let _=null;const E=new dn;E.viewport=new de;const U=new dn;U.viewport=new de;const R=[E,U],L=new Od;let N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=T[X];return tt===void 0&&(tt=new Va,T[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=T[X];return tt===void 0&&(tt=new Va,T[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=T[X];return tt===void 0&&(tt=new Va,T[X]=tt),tt.getHandSpace()};function z(X){const tt=w.indexOf(X.inputSource);if(tt===-1)return;const J=T[tt];J!==void 0&&(J.update(X.inputSource,X.frame,c||a),J.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let X=0;X<T.length;X++){const tt=w[X];tt!==null&&(w[X]=null,T[X].disconnect(tt))}N=null,B=null,d.reset();for(const X in p)delete p[X];t.setRenderTarget(b),m=null,f=null,u=null,s=null,S=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,pt=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=M.stencil?Xi:ai,pt=M.stencil?cr:kn);const xt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new zn(f.textureWidth,f.textureHeight,{format:_n,type:cn,depthTexture:new dr(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const J={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new zn(m.framebufferWidth,m.framebufferHeight,{format:_n,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(X){for(let tt=0;tt<X.removed.length;tt++){const J=X.removed[tt],pt=w.indexOf(J);pt>=0&&(w[pt]=null,T[pt].disconnect(J))}for(let tt=0;tt<X.added.length;tt++){const J=X.added[tt];let pt=w.indexOf(J);if(pt===-1){for(let xt=0;xt<T.length;xt++)if(xt>=w.length){w.push(J),pt=xt;break}else if(w[xt]===null){w[xt]=J,pt=xt;break}if(pt===-1)break}const mt=T[pt];mt&&mt.connect(J)}}const Z=new I,$=new I;function at(X,tt,J){Z.setFromMatrixPosition(tt.matrixWorld),$.setFromMatrixPosition(J.matrixWorld);const pt=Z.distanceTo($),mt=tt.projectionMatrix.elements,xt=J.projectionMatrix.elements,se=mt[14]/(mt[10]-1),kt=mt[14]/(mt[10]+1),Xt=(mt[9]+1)/mt[5],$t=(mt[9]-1)/mt[5],Dt=(mt[8]-1)/mt[0],oe=(xt[8]+1)/xt[0],P=se*Dt,le=se*oe,Zt=pt/(-Dt+oe),ee=Zt*-Dt;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ee),X.translateZ(Zt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),mt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Et=se+Zt,A=kt+Zt,v=P-ee,F=le+(pt-ee),j=Xt*kt/A*Et,K=$t*kt/A*Et;X.projectionMatrix.makePerspective(v,F,j,K,Et,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Q(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,J=X.far;d.texture!==null&&(d.depthNear>0&&(tt=d.depthNear),d.depthFar>0&&(J=d.depthFar)),L.near=U.near=E.near=tt,L.far=U.far=E.far=J,(N!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,B=L.far),L.layers.mask=X.layers.mask|6,E.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;const pt=X.parent,mt=L.cameras;Q(L,pt);for(let xt=0;xt<mt.length;xt++)Q(mt[xt],pt);mt.length===2?at(L,E,U):L.projectionMatrix.copy(E.projectionMatrix),it(X,L,pt)};function it(X,tt,J){J===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(J.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=fr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(X){return p[X]};let ct=null;function zt(X,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){const J=h.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let pt=!1;J.length!==L.cameras.length&&(L.cameras.length=0,pt=!0);for(let kt=0;kt<J.length;kt++){const Xt=J[kt];let $t=null;if(m!==null)$t=m.getViewport(Xt);else{const oe=u.getViewSubImage(f,Xt);$t=oe.viewport,kt===0&&(t.setRenderTargetTextures(S,oe.colorTexture,oe.depthStencilTexture),t.setRenderTarget(S))}let Dt=R[kt];Dt===void 0&&(Dt=new dn,Dt.layers.enable(kt),Dt.viewport=new de,R[kt]=Dt),Dt.matrix.fromArray(Xt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Xt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set($t.x,$t.y,$t.width,$t.height),kt===0&&(L.matrix.copy(Dt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),pt===!0&&L.cameras.push(Dt)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const kt=u.getDepthInformation(J[0]);kt&&kt.isValid&&kt.texture&&d.init(kt,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<J.length;kt++){const Xt=J[kt].camera;if(Xt){let $t=p[Xt];$t||($t=new ou,p[Xt]=$t);const Dt=u.getCameraImage(Xt);$t.sourceTexture=Dt}}}}for(let J=0;J<T.length;J++){const pt=w[J],mt=T[J];pt!==null&&mt!==void 0&&mt.update(pt,tt,c||a)}ct&&ct(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const It=new uu;It.setAnimationLoop(zt),this.setAnimationLoop=function(X){ct=X},this.dispose=function(){}}}const Fi=new vn,w_=new Yt;function A_(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,lu(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,M,b,S){p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),u(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&m(d,p,S)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),x(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,M,b):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===en&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===en&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const M=t.get(p),b=M.envMap,S=M.envMapRotation;b&&(d.envMap.value=b,Fi.copy(S),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),d.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(Fi)),d.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,M,b){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*M,d.scale.value=b*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,M){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){const M=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){const S=b.program;n.uniformBlockBinding(M,S)}function c(M,b){let S=s[M.id];S===void 0&&(g(M),S=h(M),s[M.id]=S,M.addEventListener("dispose",d));const T=b.program;n.updateUBOMapping(M,T);const w=t.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function h(M){const b=u();M.__bindingPointIndex=b;const S=i.createBuffer(),T=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const b=s[M.id],S=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,C=S.length;w<C;w++){const _=Array.isArray(S[w])?S[w]:[S[w]];for(let E=0,U=_.length;E<U;E++){const R=_[E];if(m(R,w,E,T)===!0){const L=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let z=0;z<N.length;z++){const k=N[z],V=x(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,L+B,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,B),B+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,b,S,T){const w=M.value,C=b+"_"+S;if(T[C]===void 0)return typeof w=="number"||typeof w=="boolean"?T[C]=w:T[C]=w.clone(),!0;{const _=T[C];if(typeof w=="number"||typeof w=="boolean"){if(_!==w)return T[C]=w,!0}else if(_.equals(w)===!1)return _.copy(w),!0}return!1}function g(M){const b=M.uniforms;let S=0;const T=16;for(let C=0,_=b.length;C<_;C++){const E=Array.isArray(b[C])?b[C]:[b[C]];for(let U=0,R=E.length;U<R;U++){const L=E[U],N=Array.isArray(L.value)?L.value:[L.value];for(let B=0,z=N.length;B<z;B++){const k=N[B],V=x(k),Z=S%T,$=Z%V.boundary,at=Z+$;S+=$,at!==0&&T-at<V.storage&&(S+=T-at),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=V.storage}}}const w=S%T;return w>0&&(S+=T-w),M.__size=S,M.__cache={},this}function x(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Pt("WebGLRenderer: Unsupported uniform value type.",M),b}function d(M){const b=M.target;b.removeEventListener("dispose",d);const S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}const C_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pn=null;function P_(){return Pn===null&&(Pn=new $i(C_,16,16,Fs,ri),Pn.name="DFG_LUT",Pn.minFilter=Te,Pn.magFilter=Te,Pn.wrapS=Jn,Pn.wrapT=Jn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}class L_{constructor(t={}){const{canvas:e=Af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=cn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=m,d=new Set([Pl,Cl,Rl]),p=new Set([cn,kn,lr,cr,wl,Al]),M=new Uint32Array(4),b=new Int32Array(4);let S=null,T=null;const w=[],C=[];let _=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let U=!1;this._outputColorSpace=je;let R=0,L=0,N=null,B=-1,z=null;const k=new de,V=new de;let Z=null;const $=new Lt(0);let at=0,Q=e.width,it=e.height,ct=1,zt=null,It=null;const X=new de(0,0,Q,it),tt=new de(0,0,Q,it);let J=!1;const pt=new Bl;let mt=!1,xt=!1;const se=new Yt,kt=new I,Xt=new de,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function oe(){return N===null?ct:1}let P=n;function le(y,O){return e.getContext(y,O)}try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${El}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",he,!1),P===null){const O="webgl2";if(P=le(O,y),P===null)throw le(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw Qt("WebGLRenderer: "+y.message),y}let Zt,ee,Et,A,v,F,j,K,Y,vt,ot,Rt,Ct,et,st,Mt,bt,dt,Vt,D,lt,rt,_t;function nt(){Zt=new Lm(P),Zt.init(),lt=new S_(P,Zt),ee=new ym(P,Zt,t,lt),Et=new v_(P,Zt),ee.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),A=new Um(P),v=new r_,F=new M_(P,Zt,Et,v,ee,lt,A),j=new Pm(E),K=new zd(P),rt=new Sm(P,K),Y=new Im(P,K,A,rt),vt=new Fm(P,Y,K,rt,A),dt=new Nm(P,ee,F),st=new Em(v),ot=new s_(E,j,Zt,ee,rt,st),Rt=new A_(E,v),Ct=new o_,et=new d_(Zt),bt=new Mm(E,j,Et,vt,g,l),Mt=new x_(E,vt,ee),_t=new R_(P,A,ee,Et),Vt=new bm(P,Zt,A),D=new Dm(P,Zt,A),A.programs=ot.programs,E.capabilities=ee,E.extensions=Zt,E.properties=v,E.renderLists=Ct,E.shadowMap=Mt,E.state=Et,E.info=A}nt(),x!==cn&&(_=new Bm(x,e.width,e.height,s,r));const q=new T_(E,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const y=Zt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Zt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(y){y!==void 0&&(ct=y,this.setSize(Q,it,!1))},this.getSize=function(y){return y.set(Q,it)},this.setSize=function(y,O,W=!0){if(q.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=y,it=O,e.width=Math.floor(y*ct),e.height=Math.floor(O*ct),W===!0&&(e.style.width=y+"px",e.style.height=O+"px"),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,y,O)},this.getDrawingBufferSize=function(y){return y.set(Q*ct,it*ct).floor()},this.setDrawingBufferSize=function(y,O,W){Q=y,it=O,ct=W,e.width=Math.floor(y*W),e.height=Math.floor(O*W),this.setViewport(0,0,y,O)},this.setEffects=function(y){if(x===cn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let O=0;O<y.length;O++)if(y[O].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(k)},this.getViewport=function(y){return y.copy(X)},this.setViewport=function(y,O,W,H){y.isVector4?X.set(y.x,y.y,y.z,y.w):X.set(y,O,W,H),Et.viewport(k.copy(X).multiplyScalar(ct).round())},this.getScissor=function(y){return y.copy(tt)},this.setScissor=function(y,O,W,H){y.isVector4?tt.set(y.x,y.y,y.z,y.w):tt.set(y,O,W,H),Et.scissor(V.copy(tt).multiplyScalar(ct).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(y){Et.setScissorTest(J=y)},this.setOpaqueSort=function(y){zt=y},this.setTransparentSort=function(y){It=y},this.getClearColor=function(y){return y.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(y=!0,O=!0,W=!0){let H=0;if(y){let G=!1;if(N!==null){const ut=N.texture.format;G=d.has(ut)}if(G){const ut=N.texture.type,gt=p.has(ut),ft=bt.getClearColor(),yt=bt.getClearAlpha(),wt=ft.r,Nt=ft.g,Gt=ft.b;gt?(M[0]=wt,M[1]=Nt,M[2]=Gt,M[3]=yt,P.clearBufferuiv(P.COLOR,0,M)):(b[0]=wt,b[1]=Nt,b[2]=Gt,b[3]=yt,P.clearBufferiv(P.COLOR,0,b))}else H|=P.COLOR_BUFFER_BIT}O&&(H|=P.DEPTH_BUFFER_BIT),W&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",he,!1),bt.dispose(),Ct.dispose(),et.dispose(),v.dispose(),j.dispose(),vt.dispose(),rt.dispose(),_t.dispose(),ot.dispose(),q.dispose(),q.removeEventListener("sessionstart",Zl),q.removeEventListener("sessionend",Kl),Ci.stop()};function St(y){y.preventDefault(),gc("WebGLRenderer: Context Lost."),U=!0}function Ut(){gc("WebGLRenderer: Context Restored."),U=!1;const y=A.autoReset,O=Mt.enabled,W=Mt.autoUpdate,H=Mt.needsUpdate,G=Mt.type;nt(),A.autoReset=y,Mt.enabled=O,Mt.autoUpdate=W,Mt.needsUpdate=H,Mt.type=G}function he(y){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ne(y){const O=y.target;O.removeEventListener("dispose",ne),Hn(O)}function Hn(y){Wn(y),v.remove(y)}function Wn(y){const O=v.get(y).programs;O!==void 0&&(O.forEach(function(W){ot.releaseProgram(W)}),y.isShaderMaterial&&ot.releaseShaderCache(y))}this.renderBufferDirect=function(y,O,W,H,G,ut){O===null&&(O=$t);const gt=G.isMesh&&G.matrixWorld.determinant()<0,ft=Ou(y,O,W,H,G);Et.setMaterial(H,gt);let yt=W.index,wt=1;if(H.wireframe===!0){if(yt=Y.getWireframeAttribute(W),yt===void 0)return;wt=2}const Nt=W.drawRange,Gt=W.attributes.position;let At=Nt.start*wt,re=(Nt.start+Nt.count)*wt;ut!==null&&(At=Math.max(At,ut.start*wt),re=Math.min(re,(ut.start+ut.count)*wt)),yt!==null?(At=Math.max(At,0),re=Math.min(re,yt.count)):Gt!=null&&(At=Math.max(At,0),re=Math.min(re,Gt.count));const ve=re-At;if(ve<0||ve===1/0)return;rt.setup(G,H,ft,W,yt);let xe,ae=Vt;if(yt!==null&&(xe=K.get(yt),ae=D,ae.setIndex(xe)),G.isMesh)H.wireframe===!0?(Et.setLineWidth(H.wireframeLinewidth*oe()),ae.setMode(P.LINES)):ae.setMode(P.TRIANGLES);else if(G.isLine){let Fe=H.linewidth;Fe===void 0&&(Fe=1),Et.setLineWidth(Fe*oe()),G.isLineSegments?ae.setMode(P.LINES):G.isLineLoop?ae.setMode(P.LINE_LOOP):ae.setMode(P.LINE_STRIP)}else G.isPoints?ae.setMode(P.POINTS):G.isSprite&&ae.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)da("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Fe=G._multiDrawStarts,Tt=G._multiDrawCounts,nn=G._multiDrawCount,Jt=yt?K.get(yt).bytesPerElement:1,Mn=v.get(H).currentProgram.getUniforms();for(let Rn=0;Rn<nn;Rn++)Mn.setValue(P,"_gl_DrawID",Rn),ae.render(Fe[Rn]/Jt,Tt[Rn])}else if(G.isInstancedMesh)ae.renderInstances(At,ve,G.count);else if(W.isInstancedBufferGeometry){const Fe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Tt=Math.min(W.instanceCount,Fe);ae.renderInstances(At,ve,Tt)}else ae.render(At,ve)};function $l(y,O,W){y.transparent===!0&&y.side===Qe&&y.forceSinglePass===!1?(y.side=en,y.needsUpdate=!0,Mr(y,O,W),y.side=Ti,y.needsUpdate=!0,Mr(y,O,W),y.side=Qe):Mr(y,O,W)}this.compile=function(y,O,W=null){W===null&&(W=y),T=et.get(W),T.init(O),C.push(T),W.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),y!==W&&y.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights();const H=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ut=G.material;if(ut)if(Array.isArray(ut))for(let gt=0;gt<ut.length;gt++){const ft=ut[gt];$l(ft,W,G),H.add(ft)}else $l(ut,W,G),H.add(ut)}),T=C.pop(),H},this.compileAsync=function(y,O,W=null){const H=this.compile(y,O,W);return new Promise(G=>{function ut(){if(H.forEach(function(gt){v.get(gt).currentProgram.isReady()&&H.delete(gt)}),H.size===0){G(y);return}setTimeout(ut,10)}Zt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Ca=null;function Fu(y){Ca&&Ca(y)}function Zl(){Ci.stop()}function Kl(){Ci.start()}const Ci=new uu;Ci.setAnimationLoop(Fu),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(y){Ca=y,q.setAnimationLoop(y),y===null?Ci.stop():Ci.start()},q.addEventListener("sessionstart",Zl),q.addEventListener("sessionend",Kl),this.render=function(y,O){if(O!==void 0&&O.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;const W=q.enabled===!0&&q.isPresenting===!0,H=_!==null&&(N===null||W)&&_.begin(E,N);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),y.isScene===!0&&y.onBeforeRender(E,y,O,N),T=et.get(y,C.length),T.init(O),C.push(T),se.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),pt.setFromProjectionMatrix(se,Fn,O.reversedDepth),xt=this.localClippingEnabled,mt=st.init(this.clippingPlanes,xt),S=Ct.get(y,w.length),S.init(),w.push(S),q.enabled===!0&&q.isPresenting===!0){const gt=E.xr.getDepthSensingMesh();gt!==null&&Pa(gt,O,-1/0,E.sortObjects)}Pa(y,O,0,E.sortObjects),S.finish(),E.sortObjects===!0&&S.sort(zt,It),Dt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Dt&&bt.addToRenderList(S,y),this.info.render.frame++,mt===!0&&st.beginShadows();const G=T.state.shadowsArray;if(Mt.render(G,y,O),mt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&_.hasRenderPass())===!1){const gt=S.opaque,ft=S.transmissive;if(T.setupLights(),O.isArrayCamera){const yt=O.cameras;if(ft.length>0)for(let wt=0,Nt=yt.length;wt<Nt;wt++){const Gt=yt[wt];Ql(gt,ft,y,Gt)}Dt&&bt.render(y);for(let wt=0,Nt=yt.length;wt<Nt;wt++){const Gt=yt[wt];Jl(S,y,Gt,Gt.viewport)}}else ft.length>0&&Ql(gt,ft,y,O),Dt&&bt.render(y),Jl(S,y,O)}N!==null&&L===0&&(F.updateMultisampleRenderTarget(N),F.updateRenderTargetMipmap(N)),H&&_.end(E),y.isScene===!0&&y.onAfterRender(E,y,O),rt.resetDefaultState(),B=-1,z=null,C.pop(),C.length>0?(T=C[C.length-1],mt===!0&&st.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,w.pop(),w.length>0?S=w[w.length-1]:S=null};function Pa(y,O,W,H){if(y.visible===!1)return;if(y.layers.test(O.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(O);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||pt.intersectsSprite(y)){H&&Xt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(se);const gt=vt.update(y),ft=y.material;ft.visible&&S.push(y,gt,ft,W,Xt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||pt.intersectsObject(y))){const gt=vt.update(y),ft=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Xt.copy(y.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Xt.copy(gt.boundingSphere.center)),Xt.applyMatrix4(y.matrixWorld).applyMatrix4(se)),Array.isArray(ft)){const yt=gt.groups;for(let wt=0,Nt=yt.length;wt<Nt;wt++){const Gt=yt[wt],At=ft[Gt.materialIndex];At&&At.visible&&S.push(y,gt,At,W,Xt.z,Gt)}}else ft.visible&&S.push(y,gt,ft,W,Xt.z,null)}}const ut=y.children;for(let gt=0,ft=ut.length;gt<ft;gt++)Pa(ut[gt],O,W,H)}function Jl(y,O,W,H){const{opaque:G,transmissive:ut,transparent:gt}=y;T.setupLightsView(W),mt===!0&&st.setGlobalState(E.clippingPlanes,W),H&&Et.viewport(k.copy(H)),G.length>0&&vr(G,O,W),ut.length>0&&vr(ut,O,W),gt.length>0&&vr(gt,O,W),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Ql(y,O,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){const At=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new zn(1,1,{generateMipmaps:!0,type:At?ri:cn,minFilter:Qn,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}const ut=T.state.transmissionRenderTarget[H.id],gt=H.viewport||k;ut.setSize(gt.z*E.transmissionResolutionScale,gt.w*E.transmissionResolutionScale);const ft=E.getRenderTarget(),yt=E.getActiveCubeFace(),wt=E.getActiveMipmapLevel();E.setRenderTarget(ut),E.getClearColor($),at=E.getClearAlpha(),at<1&&E.setClearColor(16777215,.5),E.clear(),Dt&&bt.render(W);const Nt=E.toneMapping;E.toneMapping=Bn;const Gt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),mt===!0&&st.setGlobalState(E.clippingPlanes,H),vr(y,W,H),F.updateMultisampleRenderTarget(ut),F.updateRenderTargetMipmap(ut),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let re=0,ve=O.length;re<ve;re++){const xe=O[re],{object:ae,geometry:Fe,material:Tt,group:nn}=xe;if(Tt.side===Qe&&ae.layers.test(H.layers)){const Jt=Tt.side;Tt.side=en,Tt.needsUpdate=!0,tc(ae,W,H,Fe,Tt,nn),Tt.side=Jt,Tt.needsUpdate=!0,At=!0}}At===!0&&(F.updateMultisampleRenderTarget(ut),F.updateRenderTargetMipmap(ut))}E.setRenderTarget(ft,yt,wt),E.setClearColor($,at),Gt!==void 0&&(H.viewport=Gt),E.toneMapping=Nt}function vr(y,O,W){const H=O.isScene===!0?O.overrideMaterial:null;for(let G=0,ut=y.length;G<ut;G++){const gt=y[G],{object:ft,geometry:yt,group:wt}=gt;let Nt=gt.material;Nt.allowOverride===!0&&H!==null&&(Nt=H),ft.layers.test(W.layers)&&tc(ft,O,W,yt,Nt,wt)}}function tc(y,O,W,H,G,ut){y.onBeforeRender(E,O,W,H,G,ut),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(E,O,W,H,y,ut),G.transparent===!0&&G.side===Qe&&G.forceSinglePass===!1?(G.side=en,G.needsUpdate=!0,E.renderBufferDirect(W,O,H,G,y,ut),G.side=Ti,G.needsUpdate=!0,E.renderBufferDirect(W,O,H,G,y,ut),G.side=Qe):E.renderBufferDirect(W,O,H,G,y,ut),y.onAfterRender(E,O,W,H,G,ut)}function Mr(y,O,W){O.isScene!==!0&&(O=$t);const H=v.get(y),G=T.state.lights,ut=T.state.shadowsArray,gt=G.state.version,ft=ot.getParameters(y,G.state,ut,O,W),yt=ot.getProgramCacheKey(ft);let wt=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;const Nt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=j.get(y.envMap||H.environment,Nt),H.envMapRotation=H.environment!==null&&y.envMap===null?O.environmentRotation:y.envMapRotation,wt===void 0&&(y.addEventListener("dispose",ne),wt=new Map,H.programs=wt);let Gt=wt.get(yt);if(Gt!==void 0){if(H.currentProgram===Gt&&H.lightsStateVersion===gt)return nc(y,ft),Gt}else ft.uniforms=ot.getUniforms(y),y.onBeforeCompile(ft,E),Gt=ot.acquireProgram(ft,yt),wt.set(yt,Gt),H.uniforms=ft.uniforms;const At=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(At.clippingPlanes=st.uniform),nc(y,ft),H.needsLights=zu(y),H.lightsStateVersion=gt,H.needsLights&&(At.ambientLightColor.value=G.state.ambient,At.lightProbe.value=G.state.probe,At.directionalLights.value=G.state.directional,At.directionalLightShadows.value=G.state.directionalShadow,At.spotLights.value=G.state.spot,At.spotLightShadows.value=G.state.spotShadow,At.rectAreaLights.value=G.state.rectArea,At.ltc_1.value=G.state.rectAreaLTC1,At.ltc_2.value=G.state.rectAreaLTC2,At.pointLights.value=G.state.point,At.pointLightShadows.value=G.state.pointShadow,At.hemisphereLights.value=G.state.hemi,At.directionalShadowMatrix.value=G.state.directionalShadowMatrix,At.spotLightMatrix.value=G.state.spotLightMatrix,At.spotLightMap.value=G.state.spotLightMap,At.pointShadowMatrix.value=G.state.pointShadowMatrix),H.currentProgram=Gt,H.uniformsList=null,Gt}function ec(y){if(y.uniformsList===null){const O=y.currentProgram.getUniforms();y.uniformsList=sa.seqWithValue(O.seq,y.uniforms)}return y.uniformsList}function nc(y,O){const W=v.get(y);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Ou(y,O,W,H,G){O.isScene!==!0&&(O=$t),F.resetTextureUnits();const ut=O.fog,gt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,ft=N===null?E.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Os,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,wt=j.get(H.envMap||gt,yt),Nt=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Gt=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,ve=!!W.morphAttributes.color;let xe=Bn;H.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(xe=E.toneMapping);const ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Fe=ae!==void 0?ae.length:0,Tt=v.get(H),nn=T.state.lights;if(mt===!0&&(xt===!0||y!==z)){const Re=y===z&&H.id===B;st.setState(H,y,Re)}let Jt=!1;H.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==nn.state.version||Tt.outputColorSpace!==ft||G.isBatchedMesh&&Tt.batching===!1||!G.isBatchedMesh&&Tt.batching===!0||G.isBatchedMesh&&Tt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Tt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Tt.instancing===!1||!G.isInstancedMesh&&Tt.instancing===!0||G.isSkinnedMesh&&Tt.skinning===!1||!G.isSkinnedMesh&&Tt.skinning===!0||G.isInstancedMesh&&Tt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Tt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Tt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Tt.instancingMorph===!1&&G.morphTexture!==null||Tt.envMap!==wt||H.fog===!0&&Tt.fog!==ut||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==st.numPlanes||Tt.numIntersection!==st.numIntersection)||Tt.vertexAlphas!==Nt||Tt.vertexTangents!==Gt||Tt.morphTargets!==At||Tt.morphNormals!==re||Tt.morphColors!==ve||Tt.toneMapping!==xe||Tt.morphTargetsCount!==Fe)&&(Jt=!0):(Jt=!0,Tt.__version=H.version);let Mn=Tt.currentProgram;Jt===!0&&(Mn=Mr(H,O,G));let Rn=!1,Pi=!1,ts=!1;const ce=Mn.getUniforms(),Pe=Tt.uniforms;if(Et.useProgram(Mn.program)&&(Rn=!0,Pi=!0,ts=!0),H.id!==B&&(B=H.id,Pi=!0),Rn||z!==y){Et.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ce.setValue(P,"projectionMatrix",y.projectionMatrix),ce.setValue(P,"viewMatrix",y.matrixWorldInverse);const hi=ce.map.cameraPosition;hi!==void 0&&hi.setValue(P,kt.setFromMatrixPosition(y.matrixWorld)),ee.logarithmicDepthBuffer&&ce.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ce.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),z!==y&&(z=y,Pi=!0,ts=!0)}if(Tt.needsLights&&(nn.state.directionalShadowMap.length>0&&ce.setValue(P,"directionalShadowMap",nn.state.directionalShadowMap,F),nn.state.spotShadowMap.length>0&&ce.setValue(P,"spotShadowMap",nn.state.spotShadowMap,F),nn.state.pointShadowMap.length>0&&ce.setValue(P,"pointShadowMap",nn.state.pointShadowMap,F)),G.isSkinnedMesh){ce.setOptional(P,G,"bindMatrix"),ce.setOptional(P,G,"bindMatrixInverse");const Re=G.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ce.setValue(P,"boneTexture",Re.boneTexture,F))}G.isBatchedMesh&&(ce.setOptional(P,G,"batchingTexture"),ce.setValue(P,"batchingTexture",G._matricesTexture,F),ce.setOptional(P,G,"batchingIdTexture"),ce.setValue(P,"batchingIdTexture",G._indirectTexture,F),ce.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&ce.setValue(P,"batchingColorTexture",G._colorsTexture,F));const ci=W.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&dt.update(G,W,Mn),(Pi||Tt.receiveShadow!==G.receiveShadow)&&(Tt.receiveShadow=G.receiveShadow,ce.setValue(P,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Pe.envMapIntensity.value=O.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=P_()),Pi&&(ce.setValue(P,"toneMappingExposure",E.toneMappingExposure),Tt.needsLights&&Bu(Pe,ts),ut&&H.fog===!0&&Rt.refreshFogUniforms(Pe,ut),Rt.refreshMaterialUniforms(Pe,H,ct,it,T.state.transmissionRenderTarget[y.id]),sa.upload(P,ec(Tt),Pe,F)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(sa.upload(P,ec(Tt),Pe,F),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ce.setValue(P,"center",G.center),ce.setValue(P,"modelViewMatrix",G.modelViewMatrix),ce.setValue(P,"normalMatrix",G.normalMatrix),ce.setValue(P,"modelMatrix",G.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Re=H.uniformsGroups;for(let hi=0,es=Re.length;hi<es;hi++){const ic=Re[hi];_t.update(ic,Mn),_t.bind(ic,Mn)}}return Mn}function Bu(y,O){y.ambientLightColor.needsUpdate=O,y.lightProbe.needsUpdate=O,y.directionalLights.needsUpdate=O,y.directionalLightShadows.needsUpdate=O,y.pointLights.needsUpdate=O,y.pointLightShadows.needsUpdate=O,y.spotLights.needsUpdate=O,y.spotLightShadows.needsUpdate=O,y.rectAreaLights.needsUpdate=O,y.hemisphereLights.needsUpdate=O}function zu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(y,O,W){const H=v.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),v.get(y.texture).__webglTexture=O,v.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,O){const W=v.get(y);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const ku=P.createFramebuffer();this.setRenderTarget=function(y,O=0,W=0){N=y,R=O,L=W;let H=null,G=!1,ut=!1;if(y){const ft=v.get(y);if(ft.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(P.FRAMEBUFFER,ft.__webglFramebuffer),k.copy(y.viewport),V.copy(y.scissor),Z=y.scissorTest,Et.viewport(k),Et.scissor(V),Et.setScissorTest(Z),B=-1;return}else if(ft.__webglFramebuffer===void 0)F.setupRenderTarget(y);else if(ft.__hasExternalTextures)F.rebindTextures(y,v.get(y.texture).__webglTexture,v.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Nt=y.depthTexture;if(ft.__boundDepthTexture!==Nt){if(Nt!==null&&v.has(Nt)&&(y.width!==Nt.image.width||y.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(y)}}const yt=y.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ut=!0);const wt=v.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(wt[O])?H=wt[O][W]:H=wt[O],G=!0):y.samples>0&&F.useMultisampledRTT(y)===!1?H=v.get(y).__webglMultisampledFramebuffer:Array.isArray(wt)?H=wt[W]:H=wt,k.copy(y.viewport),V.copy(y.scissor),Z=y.scissorTest}else k.copy(X).multiplyScalar(ct).floor(),V.copy(tt).multiplyScalar(ct).floor(),Z=J;if(W!==0&&(H=ku),Et.bindFramebuffer(P.FRAMEBUFFER,H)&&Et.drawBuffers(y,H),Et.viewport(k),Et.scissor(V),Et.setScissorTest(Z),G){const ft=v.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,ft.__webglTexture,W)}else if(ut){const ft=O;for(let yt=0;yt<y.textures.length;yt++){const wt=v.get(y.textures[yt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+yt,wt.__webglTexture,W,ft)}}else if(y!==null&&W!==0){const ft=v.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ft.__webglTexture,W)}B=-1},this.readRenderTargetPixels=function(y,O,W,H,G,ut,gt,ft=0){if(!(y&&y.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=v.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){Et.bindFramebuffer(P.FRAMEBUFFER,yt);try{const wt=y.textures[ft],Nt=wt.format,Gt=wt.type;if(y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ft),!ee.textureFormatReadable(Nt)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Gt)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=y.width-H&&W>=0&&W<=y.height-G&&P.readPixels(O,W,H,G,lt.convert(Nt),lt.convert(Gt),ut)}finally{const wt=N!==null?v.get(N).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(y,O,W,H,G,ut,gt,ft=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=v.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt)if(O>=0&&O<=y.width-H&&W>=0&&W<=y.height-G){Et.bindFramebuffer(P.FRAMEBUFFER,yt);const wt=y.textures[ft],Nt=wt.format,Gt=wt.type;if(y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ft),!ee.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const At=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,At),P.bufferData(P.PIXEL_PACK_BUFFER,ut.byteLength,P.STREAM_READ),P.readPixels(O,W,H,G,lt.convert(Nt),lt.convert(Gt),0);const re=N!==null?v.get(N).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,re);const ve=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Rf(P,ve,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,At),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ut),P.deleteBuffer(At),P.deleteSync(ve),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,O=null,W=0){const H=Math.pow(2,-W),G=Math.floor(y.image.width*H),ut=Math.floor(y.image.height*H),gt=O!==null?O.x:0,ft=O!==null?O.y:0;F.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,gt,ft,G,ut),Et.unbindTexture()};const Vu=P.createFramebuffer(),Gu=P.createFramebuffer();this.copyTextureToTexture=function(y,O,W=null,H=null,G=0,ut=0){let gt,ft,yt,wt,Nt,Gt,At,re,ve;const xe=y.isCompressedTexture?y.mipmaps[ut]:y.image;if(W!==null)gt=W.max.x-W.min.x,ft=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,wt=W.min.x,Nt=W.min.y,Gt=W.isBox3?W.min.z:0;else{const Pe=Math.pow(2,-G);gt=Math.floor(xe.width*Pe),ft=Math.floor(xe.height*Pe),y.isDataArrayTexture?yt=xe.depth:y.isData3DTexture?yt=Math.floor(xe.depth*Pe):yt=1,wt=0,Nt=0,Gt=0}H!==null?(At=H.x,re=H.y,ve=H.z):(At=0,re=0,ve=0);const ae=lt.convert(O.format),Fe=lt.convert(O.type);let Tt;O.isData3DTexture?(F.setTexture3D(O,0),Tt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(F.setTexture2DArray(O,0),Tt=P.TEXTURE_2D_ARRAY):(F.setTexture2D(O,0),Tt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const nn=P.getParameter(P.UNPACK_ROW_LENGTH),Jt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Mn=P.getParameter(P.UNPACK_SKIP_PIXELS),Rn=P.getParameter(P.UNPACK_SKIP_ROWS),Pi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Nt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Gt);const ts=y.isDataArrayTexture||y.isData3DTexture,ce=O.isDataArrayTexture||O.isData3DTexture;if(y.isDepthTexture){const Pe=v.get(y),ci=v.get(O),Re=v.get(Pe.__renderTarget),hi=v.get(ci.__renderTarget);Et.bindFramebuffer(P.READ_FRAMEBUFFER,Re.__webglFramebuffer),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let es=0;es<yt;es++)ts&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,v.get(y).__webglTexture,G,Gt+es),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,v.get(O).__webglTexture,ut,ve+es)),P.blitFramebuffer(wt,Nt,gt,ft,At,re,gt,ft,P.DEPTH_BUFFER_BIT,P.NEAREST);Et.bindFramebuffer(P.READ_FRAMEBUFFER,null),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||v.has(y)){const Pe=v.get(y),ci=v.get(O);Et.bindFramebuffer(P.READ_FRAMEBUFFER,Vu),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,Gu);for(let Re=0;Re<yt;Re++)ts?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pe.__webglTexture,G,Gt+Re):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pe.__webglTexture,G),ce?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ci.__webglTexture,ut,ve+Re):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ci.__webglTexture,ut),G!==0?P.blitFramebuffer(wt,Nt,gt,ft,At,re,gt,ft,P.COLOR_BUFFER_BIT,P.NEAREST):ce?P.copyTexSubImage3D(Tt,ut,At,re,ve+Re,wt,Nt,gt,ft):P.copyTexSubImage2D(Tt,ut,At,re,wt,Nt,gt,ft);Et.bindFramebuffer(P.READ_FRAMEBUFFER,null),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ce?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(Tt,ut,At,re,ve,gt,ft,yt,ae,Fe,xe.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Tt,ut,At,re,ve,gt,ft,yt,ae,xe.data):P.texSubImage3D(Tt,ut,At,re,ve,gt,ft,yt,ae,Fe,xe):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ut,At,re,gt,ft,ae,Fe,xe.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ut,At,re,xe.width,xe.height,ae,xe.data):P.texSubImage2D(P.TEXTURE_2D,ut,At,re,gt,ft,ae,Fe,xe);P.pixelStorei(P.UNPACK_ROW_LENGTH,nn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Jt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Mn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Rn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Pi),ut===0&&O.generateMipmaps&&P.generateMipmap(Tt),Et.unbindTexture()},this.initRenderTarget=function(y){v.get(y).__webglFramebuffer===void 0&&F.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?F.setTextureCube(y,0):y.isData3DTexture?F.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?F.setTexture2DArray(y,0):F.setTexture2D(y,0),Et.unbindTexture()},this.resetState=function(){R=0,L=0,N=null,Et.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}function Gl(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function _r(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function xr(i,t=!1){const e=new xd(i.canvas);return e.colorSpace=je,t&&(e.wrapS=e.wrapT=ji),e.anisotropy=4,e}function fn(i,t,e,n,s,r,a=1){i.strokeStyle=r,i.lineWidth=a,i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}function _u(i,t){const{width:e,height:n}=i.canvas,s=i.getImageData(0,0,e,n),r=s.data,a=Gl(493);for(let o=0;o<r.length;o+=4){const l=(a()+a()-1)*t;r[o]+=l,r[o+1]+=l,r[o+2]+=l}i.putImageData(s,0,0)}function I_(){const i=_r(384,384),t=Gl(225);i.fillStyle="#808080",i.fillRect(0,0,384,384);for(let n=0;n<18e3;n++){const s=t()*384,r=t()*384,a=.25+t()**3*2.3;i.fillStyle=t()<.7?"#1212124b":"#eeeeee76",i.fillRect(s,r,a,a*.71),i.fillStyle="#f1f1f152",i.fillRect(s-1,r-1,a,.45)}_u(i,61);const e=xr(i,!0);return e.colorSpace="",e}function D_(){const i=_r(512,512),t=Gl(1853);i.fillStyle="#76736a",i.fillRect(0,0,512,512);for(let n=0;n<16;n++)for(let s=-1;s<8;s++){const r=s*64+n%2*32,a=n*32;i.fillStyle="hsl("+(24+t()*25)+",9%,"+(62+t()*10)+"%)",i.fillRect(r+1,a+1,63,31),fn(i,r+1,a+2,r+63,a+2,"#e2ded5",1.3)}for(const n of[8,95])for(let s=0;s<(n===8?8:16);s++){const r=n===8?64:32,a=n===8?24:21;if(i.fillStyle="#6f716a",i.fillRect(n-1,s*r,a+2,r),i.fillStyle=n===8?"#bcb9af":"#b09967",i.fillRect(n,s*r+1,a,r-2),n===95)for(let o=0;o<4;o++)fn(i,n+3+o*5,s*r+3,n+3+o*5,s*r+r-3,"#817452",2)}for(let n=0;n<8;n++)i.fillStyle=n%3?"#b2aea1":"#a19e93",i.fillRect(0,n*64,8,63);const e=i.createLinearGradient(0,0,512,0);return e.addColorStop(0,"#322c2700"),e.addColorStop(.46,"#37302709"),e.addColorStop(.96,"#17203094"),i.fillStyle=e,i.fillRect(0,0,512,512),_u(i,31),xr(i,!0)}function U_(){const i=_r(512,128);for(let t=0;t<16;t++){const e=16+t*32;fn(i,e,3,e,125,"#444b4c",3.5),fn(i,e-1,3,e-1,125,"#858684",1),t%2===0?(fn(i,e,60,e+32,14,"#495250",3),fn(i,e,60,e+32,105,"#404d50",3)):(fn(i,e,14,e+32,60,"#495250",3),fn(i,e,105,e+32,60,"#404d50",3))}return fn(i,0,13,512,13,"#414b4a",4),fn(i,0,106,512,106,"#414b4a",4),xr(i)}function N_(){const i=_r(512,190);return i.fillStyle="#205184",i.fillRect(0,0,512,190),i.strokeStyle="white",i.lineWidth=5,i.strokeRect(7,7,498,176),i.fillStyle="white",i.font="bold 55px Arial",i.fillText("Beşiktaş",35,79),i.fillText("Ortaköy",35,149),i.fillRect(420,54,11,93),fn(i,396,82,425,47,"white",11),fn(i,454,82,425,47,"white",11),i.fillStyle="#23634d",i.fillRect(289,34,87,52),i.font="bold 32px Arial",i.fillStyle="white",i.fillText("E-5",304,71),xr(i)}function Hl(){const i=_r(128,128),t=i.createRadialGradient(64,64,0,64,64,63);return t.addColorStop(0,"#070b19d0"),t.addColorStop(.56,"#070b1963"),t.addColorStop(1,"#10172500"),i.fillStyle=t,i.fillRect(0,0,128,128),xr(i)}const _l=44,Wl=i=>(i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),(i^i>>>16)>>>0),gh=[10048324,4153955,16051420,5793607,12747846,7767445,3424084,10455157,5785666],_h=[3553080,3623006,7038555,3686214,4538430,5728377],xh=[13207136,14261112,10906702,14723453,13012848],vh=[3418145,6571569,2565664,4403239,8880250],F_=new I(0,1,0),mo=new I,_i=new _e,go=[-1,1],Mh=Math.PI*2;class O_{parts=Array.from({length:_l},()=>new Yt);colors=new Uint32Array(_l);shoes=[new I,new I];count=0;id=0;activity="walk";scale=1;width=1;x=0;station=0;yaw=0;lastUpdate=-1/0;visible=!1;detailed=!1;shirt=0;pants=0;skin=0;hair=0;style=0;offset=0;assign(t,e){const n=Wl(t+175);this.id=t,this.activity=e,this.lastUpdate=-1/0,this.style=e==="couple"?t%16===1?5:2:n%8,this.offset=n%251*.114,this.shirt=e==="run"?4216938:gh[(n>>>4)%gh.length],this.pants=_h[(n>>>9)%_h.length],this.skin=xh[(n>>>13)%xh.length],this.hair=vh[(n>>>17)%vh.length],this.scale=.907+.157*((n>>>20)%101)/100,this.width=(e==="run"?.86:.9)+(n>>>14)%9*.032}store(t){_i.updateMatrix(),this.parts[this.count].copy(_i.matrix),this.colors[this.count++]=t}solid(t,e,n,s,r,a,o,l=0,c=0,h=0){_i.position.set(t,e,n),_i.scale.set(s,r,a),_i.rotation.set(l,c,h,"YXZ"),this.store(o)}link(t,e,n,s,r,a,o,l,c=o){mo.set(s-t,r-e,a-n),_i.position.set((t+s)*.5,(e+r)*.5,(n+a)*.5),_i.scale.set(o,mo.length()+o*.23,c),_i.quaternion.setFromUnitVectors(F_,mo.normalize()),this.store(l)}pose(t,e,n,s){this.count=0,this.lastUpdate=t,this.detailed=s;const{activity:r,width:a,style:o,skin:l,shirt:c,pants:h,hair:u,offset:f}=this,m=r==="sit",g=r==="run",x=r==="fish",d=e>0,p=!g&&(o===0||o===4||x),M=!p&&(g||o===1||o===3),b=o===1||o===5||o===6,S=g&&(o&1)===0,T=t*1.92+f,w=Math.sin(T),C=(g?2.04:1.38)*this.scale,_=t*e/C+f,E=_%1*Mh,U=d?Math.cos(2*E)*(g?-.043:-.019):.002*w,R=d?.024*Math.sin(E):.012*Math.sin(t+f),L=m?.555/this.scale:(d?.894:.929)+U,N=(m?.102:g?.133:x?.072:.034)+.006*w,B=L+.493+.005*w,z=(b?.175:.195)*a,k=d?.054*Math.cos(E):.016*Math.sin(T*.65),V=x?.5+.105*Math.sin(.94*t+f)+.16*Math.pow(Math.max(0,Math.sin(.67*t+f)),9):0;for(const ct of go){const zt=(_+(ct===1?.5:0))%1,It=g?.344:.54,X=Math.max(0,(zt-It)/(1-It)),tt=Math.sin(X*Math.PI),J=zt<=It?(.5*It-zt)*C/this.scale:((X*X*(3-2*X)-.5)*It-.035*Math.sin(Mh*X))*C/this.scale,pt=d?J:m?.51+ct*.047:ct*.073,mt=d?tt*(1.46-X)*(g?.294:.112):0,xt=.092+mt-n*Math.cos(this.yaw)*pt,se=L-xt,kt=pt,Xt=Math.hypot(se,kt),$t=Math.sqrt(Math.max(4e-4,.423**2-.25*Xt*Xt))/Xt,Dt=(L+xt)*.5+kt*$t,oe=.5*pt+se*$t,P=ct*(d?.088:.115);this.link(P,Dt,oe,R+ct*.083*a,L,0,.159*a,h,.177*a),this.link(P*1.06,xt,pt,P,Dt,oe,.113*a,S?l:h,.127*a);const le=d?tt*(g?.84:.43)*(1-X):0;this.shoes[ct<0?0:1].set(P*1.06,mt,pt+.047),this.solid(P*1.06,xt-.034,pt+.042,.11,.108,.256,g?12434352:3420979,le,ct*.055),s&&(this.solid(P*1.06,xt-.073,pt+.051,.116,.033,.26,12367272,le),S&&this.solid(P,xt+.056,pt,.109,.091,.109,15197657))}this.solid(R,L-.003,0,.351*a,.198,.238,h),p&&!m&&this.solid(R,L-.032,0,.384*a,.281,.298,c),this.link(R,L-.011,0,R*.6,B+.022,N,(b?.335:.382)*a,c,(p?.289:.247)*a),s&&(this.solid(R*.61,B-.028,N,z*2+.038,.154,.227,c),g&&(this.solid(R,L+.132,.024,.366*a,.044,.256,10900530),this.solid(R*.6,B-.152,N+.115,.157,.084,.019,15000028,.23)),o===5&&!g&&(this.solid(R*.6,B+.043,N,.241,.091,.247,12947022),this.link(R+.034,B-.27,N+.117,R+.025,B+.043,N+.104,.069,12352323,.035)),(p||o===2)&&(this.link(R,L+.013,.133*a,R*.6,B,N+.134*a,.018,3159607),this.solid(R*.61,B+.038,N,.211,.068,.216,p?4604988:12696747)),(o===2||o===5)&&d&&!g&&(this.solid(R,L+.313,N-.198,.286,.367,.161,4341047,.1),this.solid(R,L+.242,N-.273,.227,.151,.07,5852224,.1)),o===3&&!d&&!m&&this.solid(R+.188,L-.065,.05,.117,.205,.242,6768181,-.11));const Z=r==="phone"?.44+.058*w:r==="talk"?.075*w:.055+.026*w,$=.198*Math.sin(t*.77+f)+(r==="couple"?-.34:0),at=R*.5,Q=B+.232,it=N+.03+.115*Z;if(this.link(R*.6,B,N,at,Q-.076,it,.115,l),this.solid(at,Q,it,.179,.223,.197,l,Z,$),this.solid(at,Q+.076,it-.024,.192,.118,.211,u,Z,$),s){this.solid(at,Q+.019,it-.084,.172,.157,.079,u,Z,$),this.solid(at+.096*$,Q-.019,it+.095,.035,.051,.043,l,Z,$);for(const ct of go)this.solid(at+.085*ct,Q-.013,it-.01,.032,.056,.04,l),this.solid(at+.035*ct+$*.088,Q+.012-Z*.083,it+.086-ct*$*.035,.046,.009,.021,5258291,Z,$);b?(this.solid(at,Q+.027,it-.129,.112,.13,.095,u),this.solid(at,Q-.068,it-.156,.078,.18,.086,u,.28+.14*k)):x||o===7?(this.solid(at,Q+.103,it,.215,.104,.23,3424842),this.solid(at,Q+.071,it+.1,.204,.021,.184,2700864,.09)):o===0&&this.solid(at,Q-.078,it+.032,.165,.071,.142,u,Z)}for(const ct of go){const zt=R*.6+ct*z,It=ct*Math.cos(E-.095),X=zt+ct*(.034+.012*w),tt=B-(m?.217:.268)+(d?.039*It*It:0),J=N+k*ct+(d?(g?.188:.133)*It:m?.198:x?.072:.024);let pt=X,mt=tt-.259,xt=J+.061+.012*w;if(d)xt=J+(g?.224:.102)+.105*It,mt=tt+(g?.132*It:-.216+.062*It),pt-=ct*.068;else if(x){const se=.32+.085*ct;pt=.038*ct,mt=1.09+V*.26+.076*ct*Math.sin(V),xt=se+N}else m?(pt=ct*.107,mt=L+.085,xt=.362+.044*ct):r==="talk"&&ct===1?(pt+=.086*Math.sin(T*.9),mt=tt+.025+.124*w,xt=J+.234):r==="phone"?(pt=ct*.045,mt=B-.131+ct*.017*w,xt=N+.246):r==="view"&&(pt=X-.028*ct,mt=1.092/this.scale,xt=.408);this.link(X,tt,J,zt,B,N+k*ct,(p?.132:.116)*a,c),this.link(pt,mt,xt,X,tt,J,.098*a,M?l:c),s&&this.solid(pt,mt-.018,xt,.075,.119,.088,l,d?-.31:-.63)}if(r==="phone"&&s&&this.solid(0,B-.111,N+.243,.089,.148,.024,2369324,-.43),x){const ct=N+.32,zt=1.09+V*.26,It=zt+2.67*Math.sin(V),X=ct+2.67*Math.cos(V);this.link(.012,zt-.16,ct-.29,0,It,X,.032,3420459),s&&(this.solid(.018,zt-.035,ct,.04,.203,.04,9130801,Math.PI/2-V),this.solid(.016,zt-.077,ct,.117,.096,.102,8876616),this.link(0,It,X,.02,-.28,X+.42,.009,10399144),this.solid(.467,.162,.065,.294,.322,.294,12434867),this.solid(.467,.31,.065,.306,.047,.306,4477006))}}}const xu=2.92,vu=i=>36*i+(i===0?5.35:3.2+Wl(i+434)%35*.1),Xr=i=>Wl(i)%100/100,B_={low:{end:53,detail:21,hz:20},medium:{end:82,detail:34,hz:30},high:{end:104,detail:44,hz:50}},xl=48,z_=new Lt,Ge=new _e,qr=new Yt,Yr=new I;function Sh(i){const t=new ii(.49,.4,1,i?8:5,i?3:1);if(i){const n=t.getAttribute("position");for(let s=0;s<n.count;s++){const r=n.getY(s),a=Math.abs(r)>.45,o=a?.75:1.07;n.setXYZ(s,n.getX(s)*o,a?r:r*2.11,n.getZ(s)*o)}t.computeVertexNormals()}const e=new Vs(t,new Ei,xl*_l);return e.frustumCulled=!1,e.instanceMatrix.setUsage(yi),e.count=0,e}function _o(i){i.visible=i.count>0;const t=i.instanceMatrix;t.clearUpdateRanges(),t.addUpdateRange(0,i.count*16),t.needsUpdate=!0;const e=i.instanceColor;e&&(e.clearUpdateRanges(),e.addUpdateRange(0,i.count*3),e.needsUpdate=!0)}class k_{root=new On;actors=new Map;spare=Array.from({length:xl},()=>new O_);near=Sh(!0);far=Sh(!1);contacts;time=0;distance=0;end=0;level=0;detail=0;hz=0;constructor(t){this.contacts=new Vs(new ke().rotateX(-Math.PI/2),new tn({map:t,transparent:!0,depthWrite:!1,opacity:.82}),xl*3),this.contacts.frustumCulled=!1,this.contacts.instanceMatrix.setUsage(yi),this.root.add(this.near,this.far,this.contacts)}animate(t,e,n,s,r){const a=B_[s];this.time+=t,this.distance=e,this.level=bi(e),this.end=Math.min(a.end,n-.5,r?72:1/0),this.detail=a.detail,this.hz=r?Math.min(24,a.hz):a.hz,this.near.count=this.far.count=this.contacts.count=0;for(const[o,l]of this.actors)l.station<e-7||l.station>e+this.end+1?(this.actors.delete(o),this.spare.push(l)):l.visible=!1;this.flow(0,44,1.02,-2.69,21,"run"),this.flow(1,27,1.81,1.25,12,"walk"),this.flow(3,26,-2.63,-1.41,14,"walk"),this.flow(4,31,-3.47,1.28,23,"walk");for(let o=Math.floor((e-7)/36);o<=(e+this.end)/36;o++){const l=o*36;o%5!==3&&this.actor(o*16+5,"sit",vu(o),xu,Math.PI/2);const c=o%3===0||o%3===1;this.actor(o*16+6,c?"fish":"phone",l+9.1+Xr(o+781)*2,3.52,Math.PI/2),this.actor(o*16+7,o%2===0?"view":"phone",l+17+Xr(o+494)*2,3.55,Math.PI/2-.12);const h=l+7+Xr(o+924)*9;o%3!==2?(this.actor(o*16+8,"talk",h,-4.54,Math.PI-.2),this.actor(o*16+9,"talk",h+1.08,-4.39,-.24)):this.actor(o*16+8,"phone",h,-4.42,.86)}for(const[o,l]of this.actors)l.visible||(this.actors.delete(o),this.spare.push(l));_o(this.near),_o(this.far),_o(this.contacts)}flow(t,e,n,s,r,a){const o=r+s*this.time,l=Math.floor((this.distance-12-o)/e),c=(this.distance+this.end-o+4)/e;for(let h=l;h<=c;h++){const u=h*16+t,f=o+e*h+Xr(246+u)*5-2.5,m=t===1&&h%3!==2,g=s>0?Math.PI:0;this.actor(u,m?"couple":a,f,n,g,Math.abs(s)),m&&this.actor(u+1,"couple",f+.127,n+.608,g-.068,Math.abs(s))}}actor(t,e,n,s,r,a=0){const o=n-this.distance;if(o<-5||o>this.end)return;let l=this.actors.get(t);if(!l){if(l=this.spare.pop(),!l)return;l.assign(t,e),this.actors.set(t,l)}const c=Math.sign(s),h=mn(n)+c*ti(n)+s,u=bi(n)-this.level+.18,f=o<this.detail,m=f?1/this.hz:o<55?.113:.214;l.station=n,l.x=h,l.yaw=r,l.visible=!0,(l.detailed!==f||this.time-l.lastUpdate>=m-1e-5)&&l.pose(this.time,a,ln(n),f),Ge.position.set(h,u,-o),Ge.rotation.set(0,r,0),Ge.scale.setScalar(l.scale),Ge.updateMatrix();const g=f?this.near:this.far;for(let x=0;x<l.count;x++)qr.multiplyMatrices(Ge.matrix,l.parts[x]),g.setMatrixAt(g.count,qr),g.setColorAt(g.count++,z_.setHex(l.colors[x]));if(o<57&&(qr.copy(Ge.matrix),Ge.position.set(h+.093,u+.013,-o-.06),Ge.rotation.set(Math.atan(ln(n)),0,0),Ge.scale.set(1.27,1,.99),Ge.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,Ge.matrix),f))for(const x of l.shoes){Yr.copy(x).applyMatrix4(qr);const d=Math.max(.12,1-2.3*x.y);Ge.position.set(Yr.x,bi(this.distance-Yr.z)-this.level+.19,Yr.z),Ge.scale.set(.43*d,1,.55*d),Ge.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,Ge.matrix)}}}const V_=["asphalt","facade","foliage","bosphorus"],Cs={};async function G_(){const i=new Id;await Promise.all(V_.map(async t=>{const e="textures/"+t+".webp",n=await i.loadAsync(window.gameAsset?.(e)??"/"+e);Cs[t]=n,n.colorSpace=je,n.anisotropy=t==="asphalt"?4:2,t==="asphalt"&&(n.wrapT=ji),t==="bosphorus"&&(n.wrapS=ua)}))}const vl=245/350;function H_(i){const t=new ke(1,1,96,3),{position:e,uv:n}=t.attributes,s=Math.PI*.225;for(let l=0;l<e.count;l++){const c=(n.getX(l)-.5)*Math.PI*2,h=Math.floor(l/97),u=Math.abs(c),f=245/Math.cos(Math.min(u,s)),m=u<s?Math.tan(u)*1050:Math.tan(s)*1050+(u-s)*990,g=h===0?580:h===3?-650:h===1?256:-256;e.setXYZ(l,f*Math.sin(c),g*vl,-f*Math.cos(c)),n.setXY(l,.5+Math.sign(c)*m/3072,h<2?1:0)}const r=new Ve(t,new tn({map:Cs.bosphorus,fog:!1,depthWrite:!1})),a=new Uint8Array(4096);for(let l=0;l<a.length;l++)a[l]=on(l,27)*255;const o=new $i(a,64,64,Sa);return o.wrapS=o.wrapT=ji,o.magFilter=Te,o.minFilter=Qn,o.generateMipmaps=o.needsUpdate=!0,r.material.onBeforeCompile=l=>{l.uniforms.wind={value:i},l.uniforms.waves={value:o},l.fragmentShader=`uniform vec2 wind; uniform sampler2D waves;
`+l.fragmentShader.replace("#include <map_fragment>",`
      vec2 waterUV=vMapUv;
      float depth=0.38672-vMapUv.y;
      float light=1.;
      if(depth>.004){
        vec2 uv=vec2(vMapUv.x*7.2,log(1.+depth*36.)*1.12);
        float a=texture2D(waves,uv+wind.x*vec2(.022,.036)).r-.5;
        float b=wind.y>0.?texture2D(waves,uv*1.53+wind.x*vec2(-.034,.024)).r-.5:0.;
        // Keep the hull and superstructure of the painted ferry stable.
        float mask=smoothstep(.005,.015,depth)
          *smoothstep(.0,.006,max(abs(vMapUv.x-.705)-.020,depth-.030));
        waterUV+=vec2(.0019*a,.00105*b+.00072*a)*mask;
        light+=mask*(.26*a+.17*b+.34*smoothstep(.49,.81,a+b));
      }
      diffuseColor *= texture2D(map,waterUV);
      diffuseColor.rgb*=light;
      `)},r.renderOrder=-10,r}class Ss extends Vs{pose=new _e;tint=new Lt;constructor(t,e,n,s){super(e,n,s),this.frustumCulled=!1,this.instanceMatrix.setUsage(yi),this.count=0,t.add(this)}put(t,e,n,s,r,a,o,l=0,c=0,h=0){const u=this.pose;u.position.set(t,e,n),u.scale.set(s,r,a),u.rotation.set(l,c,h),u.updateMatrix(),this.setMatrixAt(this.count,u.matrix),this.setColorAt(this.count++,this.tint.setHex(o))}flush(){this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.needsUpdate=!0)}}class xo extends Ss{tiles;constructor(t,e,n,s){super(t,e,n,s),this.tiles=new pa(new Float32Array(4*s),4),e.setAttribute("tile",this.tiles),n.onBeforeCompile=r=>{r.vertexShader=`attribute vec4 tile;
`+r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * tile.zw + tile.xy;`)}}select(t,e,n,s){this.tiles.setXYZW(this.count,t,e,n,s)}flush(){this.tiles.needsUpdate=!0,super.flush()}}function on(i,t=0){let e=Math.imul(i+19+t*733,73244475);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}const Ml=i=>i<1?4:3+Math.floor(on(i,2)*5),ir=18,bs=120,Ln=(i,t)=>mn(i)+t*ti(i);class W_ extends Ve{constructor(){const t=new ke(15,240,16,bs);t.rotateX(-Math.PI/2).translate(0,0,-110);const e=new Ei({map:Cs.asphalt,vertexColors:!0}),n=I_();e.onBeforeCompile=r=>{r.uniforms.aggregate={value:n},r.fragmentShader=`uniform sampler2D aggregate;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= 0.37 + texture2D(aggregate,vMapUv*vec2(6.,12.)).r*1.26;`)},super(t,e);const{uv:s}=t.attributes;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)*8);t.setAttribute("color",new Ne(new Float32Array(3*s.count),3)),this.frustumCulled=!1}update(t,e){const{position:n,color:s}=this.geometry.attributes;for(let r=0;r<n.count;r+=17){const a=n.getZ(r),o=e(a),l=t-a,c=mn(l),h=ti(l),u=(l-6-8)/ir+.5,f=Math.floor(u),m=Math.min(1,Math.max(0,(u-f-.8)*5)),g=-13.8+(Ml(f)*(1-m)+Ml(f+1)*m+1)*2.47;for(let x=0;x<=16;x++){const d=(x/8-1)*h;n.setXY(r+x,d+c,o);const p=Math.min(1,Math.max(0,.67+(g-d)*.62));s.setXYZ(r+x,1-.49*p,1-.42*p,1-.31*p)}}n.needsUpdate=s.needsUpdate=!0,this.material.map.offset.y=t%30/30}}const vo=[[0,-.5,0],[0,.14,6],[.035,.18,9],[.29,.18,32],[6.72,.18,512]];class X_ extends Ve{constructor(){const t=new Ze,e=(bs+1)*10;t.setAttribute("position",new Ne(new Float32Array(e*3),3));const n=new Ne(new Float32Array(e*2),2),s=new Ne(new Float32Array(e*3),3),r=[];for(let a=0;a<=bs;a++)for(let o=0;o<2;o++)for(let l=0;l<5;l++){const c=a*10+o*5+l,h=vo[l][2];n.setXY(c,(l===4&&o?333:h)/512,(bs-a)*2/6),s.setXYZ(c,l<2?o?-1:1:0,l<2?.08:1,0),a<bs&&l<4&&(o?r.push(c,c+10,c+1,c+10,c+11,c+1):r.push(c,c+1,c+10,c+10,c+1,c+11))}t.setAttribute("normal",s),t.setAttribute("uv",n),t.setIndex(r),super(t,new Ei({map:D_(),side:Qe})),this.frustumCulled=!1}update(t,e){const{position:n}=this.geometry.attributes;for(let s=0;s<=bs;s++){const r=s*2-230,a=e(r),o=t-r,l=mn(o),c=ti(o);for(let h=0;h<2;h++){const u=h?1:-1;for(let f=0;f<5;f++){const m=f===4&&h?4.31:vo[f][0];n.setXYZ(s*10+h*5+f,l+u*(c+m),a+vo[f][1],r)}}}n.needsUpdate=!0,this.material.map.offset.y=t%6/6}}const bh=[15784386,14997187,15122346,16775403,14210252,14729368,15130330],Js=6449514,He=4015688;class q_{root=new On;road=new W_;pavement=new X_;wind=new Wt;skyline=H_(this.wind);shadow=Hl();people=new k_(this.shadow);box=new Ss(this.root,new oi,new Ei,1700);poles=new Ss(this.root,new ii(.73,1,1,8),new Ei,140);trees=new xo(this.root,new ke,new tn({map:Cs.foliage,side:Qe,alphaTest:.38}),90);shade=new xo(this.root,new ke,new tn({map:Cs.foliage,transparent:!0,depthWrite:!1,opacity:.34,side:Qe}),30);contact=new Ss(this.root,new ke().rotateX(-Math.PI/2),new tn({map:this.shadow,transparent:!0,depthWrite:!1,opacity:.72}),110);fronts=new xo(this.root,new oi,new Ei({map:Cs.facade,emissive:1053206}),100);rail=new Ss(this.root,new ke().rotateY(-Math.PI/2),new tn({map:U_(),side:Qe,alphaTest:.44}),64);signs=new Ss(this.root,new ke,new tn({map:N_()}),8);batches=[this.box,this.poles,this.trees,this.shade,this.fronts,this.signs,this.contact,this.rail];distance=0;range=0;level=0;height=t=>bi(this.distance-t)-this.level;constructor(){this.root.add(this.road,this.pavement,this.skyline,this.people.root)}setShadowReceiver(){this.road.receiveShadow=!0}animate(t,e,n){this.wind.x=(this.wind.x+t)%500,this.wind.y=e==="low"?0:1,this.people.animate(t,this.distance,this.range,e,n)}update(t,e){this.distance=t,this.range=e,this.level=bi(t),this.road.update(t,this.height),this.pavement.update(t,this.height),this.skyline.position.x=Math.sin(t/240)*9*vl,this.skyline.position.y=(58-this.level*.75)*vl;for(const n of this.batches)n.count=0;for(let n=Math.floor((t-8)/4);n<=(t+e+4)/4;n++)this.railing(n);for(let n=Math.floor((t-16)/ir);n<(t+e+12)/ir;n++){const s=n*ir+6,r=t-s;if(this.building(n,s,r),n%5!==4&&this.tree(n,-1,s+on(n,9)*7-3),n>=3&&n%2===1&&on(n,5)<.82&&this.tree(n,1,s+on(n,8)*2-1),n%2===0&&this.lamp(-1,s+6),n>1&&n%2!==0&&this.lamp(1,s+6),n%2===0&&r>-100){const a=vu(n/2);this.bench(a),r>-58&&this.bin(a+1.88),this.promenadeLight(s+22)}if(n%9===1){const a=Ln(s,-1)-.65,o=this.height(r);this.poles.put(a,o+3.8,r,.14,7.6,.14,Js),this.box.put(a+1.62,o+6.9,r,3.5,.13,.15,Js),this.box.put(a+2.9,o+6.9,r,4.85,1.86,.13,He),this.signs.put(a+2.9,o+6.9,r+.072,4.8,1.8,1,16777215)}}for(const n of this.batches)n.flush()}railing(t){const e=t*4,n=this.distance-e,s=this.height(n),r=Ln(e,1)+4.04,a=Math.atan(ln(e)),o=Math.atan((Ln(e-2,1)-Ln(e+2,1))*.25),l=this.box;l.put(r,s+.25,n,.36,.21,4.045,11511191,a,o),l.put(r,s+1.24,n,.093,.076,4.044,He,a,o),l.put(r,s+.4,n,.066,.06,4.044,He,a,o),l.put(r,s+.82,n,.108,.99,.115,He),n>-82&&(l.put(r,s+1.31,n,.142,.041,.148,11178866),this.rail.put(r,s+.825,n,1,.85,4.02,15790320,a,o))}bench(t){const e=this.distance-t,n=Ln(t,1)+xu,s=this.height(e),r=Math.atan(ln(t));this.contact.put(n,s+.193,e,1.8,1,3.3,3487277,r);for(const a of[-.77,.77])this.box.put(n,s+.39,e+a,.5,.46,.085,He,r),this.box.put(n-.2,s+.78,e+a,.06,.68,.07,He,r),this.box.put(n,s+.88,e+a,.45,.047,.065,He,r),this.box.put(n+.18,s+.74,e+a,.055,.24,.06,He,r);for(let a=0;a<3;a++)this.box.put(n-.18+a*.17,s+.635,e,.149,.061,2.13,9855039,r),this.box.put(n-.16,s+.78+a*.115,e,.07,.094,2.13,9657404,r)}bin(t){const e=this.distance-t,n=Ln(t,1)+3.02,s=this.height(e);this.contact.put(n,s+.196,e,1.22,1,1.22,3487277,Math.atan(ln(t))),this.poles.put(n,s+.593,e,.248,.807,.248,He,Math.PI),this.poles.put(n,s+1.006,e,.239,.114,.239,2435367),this.poles.put(n,s+1.084,e,.268,.091,.268,5661028);for(let r=0;r<8;r++){const a=r*Math.PI*.25;this.box.put(n+.218*Math.sin(a),s+.586,e+.218*Math.cos(a),.121,.584,.026,8541244,0,a)}}promenadeLight(t){const e=this.distance-t,n=Ln(t,1)+3.47,s=this.height(e);this.poles.put(n,s+2.04,e,.079,3.72,.079,He),this.poles.put(n,s+.58,e,.14,.8,.14,He),this.poles.put(n,s+3.91,e,.22,.11,.22,He,Math.PI),this.poles.put(n,s+4.11,e,.205,.34,.205,16116950,Math.PI),this.poles.put(n,s+4.36,e,.286,.173,.286,He);for(const r of[-1,1])this.box.put(n+.166*r,s+4.12,e,.023,.39,.025,He)}building(t,e,n){const s=this.box,r=this.height(n),a=Ml(t),o=Math.floor(on(t,3)*3),l=Math.floor(on(t,10)*4),c=bh[Math.floor(on(t)*bh.length)],h=Ln(e,-1)-5.4-on(t,1)*1.31,u=ir-.25-(t%6===3?2.65:0),f=3.02,m=r+3.68,g=m+f*a;this.fronts.select(.5,(3-l)*.125,.5,.125),this.fronts.put(h-6.4,r+1.38,n,12.8,4.6,u,15064791);for(let d=0;d<a;d+=4){const p=Math.min(a-d,4);this.fronts.select(o%2*.5,o<2?.5:0,.5,.125*p),this.fronts.put(h-6.5,m+f*(d+.5*p),n,13,f*p,u,c)}if(s.put(h-6.45,g,n,13.53,.3,u+.19,11642007),s.put(h-6.54,g+.38,n,12.97,.63,u-.3,o===2?9473154:9984318),s.put(h-6.8,g+1.08,n+1,5.9,1.32,5.2,10852484),s.put(h-6.4,r-1,n,12.8,1.1,u,9405556),n<-92)return;const x=[8469805,4739146,8468022,5785396][l];s.put(h+.37,m-.12,n,1.36,.19,u+.11,12694949);for(const d of[-1,1]){const p=n+d*u*.242;s.put(h+.62,r+2.55,p,1.37,.112,u*.45,x,0,0,-.19),s.put(h+1.27,r+2.36,p,.09,.17,u*.45,x),s.put(h+.115,r+1.65,n+d*u*.477,.31,3.67,.49,13813949)}if(!(n<-59))for(let d=0;d<a;d++){const p=m+f*d;if(o===1&&d%2===0)continue;const M=n+(t%2?-1:1)*(o===2?3.9:5.2),b=o===2?6.9:4.55;s.put(h+.5,p,M,1.19,.18,b,14341321),s.put(h+1.06,p+.61,M,.056,.9,b-.08,o===2?6780792:5595238),s.put(h+1.06,p+1.1,M,.08,.07,b,He);for(const S of[-1,1])s.put(h+.51,p+.58,M+S*(b/2-.05),1.08,.98,.08,10853778);d%3===1&&(s.put(h+.2,p+2,n+.13,.39,.65,.93,13420219),s.put(h+.42,p+2,n+.09,.04,.49,.59,7368038)),o===0&&d===2&&(s.put(h+.94,p+1.23,M+1,.28,.21,1.32,9520434),s.put(h+.95,p+1.45,M+1,.33,.24,1.23,5595460))}}tree(t,e,n){const s=Ln(n,e)+e*(e>0?3.23:1.21+on(t,4)*.63),r=this.distance-n,a=this.height(r)+.18,o=Math.atan(ln(n)),l=(e<0?6.1:5.3)+on(t,6)*3.25,c=l*(.71+on(t,7)*.42),h=on(t,12)>.52?.5:0;if(this.contact.put(s,a+.013,r,2.74,1,3,4539960,o),this.box.put(s,a+.011,r,1.08,.018,1.33,6051400,o),this.trees.select(h,0,.5,1),this.trees.put(s,a+l*.5,r,c,l,1,e<0?14539988:16775397,0,-e*.33),r>-78&&(this.trees.select(h,0,.5,1),this.trees.put(s,a+l*.5,r,c*.89,l,1,13421252,0,e*1.17)),e<0&&r>-56){this.shade.select(h,0,.5,1);const u=r-l*.25;this.shade.put(s+l*.41,this.height(u)+.028,u,c*.88,l*.96,1,2698552,-Math.PI/2+Math.atan(ln(this.distance-u)),0,-1.023)}}lamp(t,e){const n=this.distance-e,s=Ln(e,t)+.58*t,r=this.height(n);this.contact.put(s,r+.193,n,1.28,1,1.24,4409685,Math.atan(ln(e))),this.poles.put(s,r+4.03,n,.102,7.88,.102,Js),this.poles.put(s,r+.68,n,.171,1.03,.171,4606027),this.box.put(s,r+.29,n,.38,.22,.38,7499881),this.poles.put(s-t*.3,r+8.32,n,.064,1.06,.064,Js,0,0,t*.74),this.poles.put(s-t*1.04,r+8.77,n,.055,.99,.055,Js,0,0,t*1.32),this.box.put(s-t*1.91,r+8.89,n,1.04,.146,.46,5396832),this.box.put(s-t*1.92,r+8.79,n,.83,.071,.35,14473161),t<0&&n>-58&&this.box.put(s+3.4,this.height(n-2.05)+.016,n-2.05,7.92,.008,.078,4277834,Math.atan(ln(e+2)),.543)}}const yh=(i,t)=>mn(i)+(t-1.5)*xa(i);function Mo(i,t){if(t!==0&&t!==3)return 1/0;if(Ds(i)===t)return 0;const e=Si+Math.max(0,Math.ceil((i-Si)/qi))*qi;return Ds(e)===t?e-i:1/0}const si=[{type:"sedan",width:1.84,length:4.58,height:1.46,wheel:.32,pace:1},{type:"suv",width:1.96,length:4.78,height:1.76,wheel:.37,pace:.96},{type:"van",width:2.08,length:5.72,height:2.45,wheel:.38,pace:.87},{type:"truck",width:2.42,length:8.38,height:3.58,wheel:.47,pace:.77}],Qs={calm:{pace:.94,headway:1.2,decision:1.35,changes:.52,signal:1.52,turn:3.7},normal:{pace:1,headway:1,decision:1,changes:1,signal:1.26,turn:3.2},fast:{pace:1.21,headway:.92,decision:.86,changes:1.12,signal:1.08,turn:2.8},weaver:{pace:1.09,headway:.96,decision:.67,changes:1.65,signal:1.05,turn:2.9},slow:{pace:.79,headway:1.14,decision:1.53,changes:.38,signal:1.61,turn:3.9}},So=[15001059,3293784,11120818,4348780,14606300,8134693,4211783,14209477,8421239,1975598,4280652,12482612],bo=[13.4,11.7,10.6,9.5],xs=252,yo=-45,Mu=44;function Eh(i){const t=Ds(i);return t<0?0:1<<t}function jr(i){return Eh(i-6)|Eh(i+34)}class Y_{id=0;driver="normal";active=!1;kind=0;color=0;lane=0;target=0;turn=0;turnLength=0;indicator=0;signalTime=0;advance=0;decision=0;impeded=!1;phase=0;widthScale=1;bias=0;wander=0;frequency=0;headway=1;x=0;vx=0;ahead=0;yaw=0;speed=0;cruise=0;nextSpeed=0;braking=!1;clearance=1/0;passState="behind";soundDelay=0;box={id:0,x:0,z:0,halfWidth:0,halfDepth:0,height:0,yaw:0,speed:0,vx:0,vz:0};writeBox(){const t=this.box;return t.id=this.id,t.x=this.x,t.z=-this.ahead,t.halfWidth=this.width/2,t.halfDepth=this.halfLength,t.height=si[this.kind].height,t.yaw=this.yaw,t.speed=this.speed,t.vx=this.vx,t.vz=-this.speed,t}get halfLength(){return si[this.kind].length*.5}get width(){return si[this.kind].width*this.widthScale}get mask(){return 1<<this.lane|1<<this.target}get flashing(){return this.indicator&&this.signalTime%.7<.39?this.indicator:0}occupies(t){return this.lane===t||this.target===t}position(t){const e=this.turn*this.turn*(3-2*this.turn),n=xa(t),s=this.bias+this.wander*(.76*Math.sin(this.phase)+.24*Math.sin(this.phase*1.91)),r=s+.43*ys((t-110)/210,0,1)*s*(1-s*s),a=(n-this.width)*.5-.2;return mn(t)+n*(this.lane-1.5+e*(this.target-this.lane))+a*r}}const ys=(i,t,e)=>Math.min(e,Math.max(t,i)),Th=i=>3.2+1.12*i;class j_{cars=Array.from({length:Mu},()=>new Y_);distance=0;playerX=1.75;seed=1;lastId=0;refill=0;gaps=[0,0,0,0];writeBoxes(t){let e=0;for(const n of this.cars)n.active&&(t[e++]=n.writeBox());return t.length=e,t}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}spacing(t){const e=Hs(t),n=e.level===4?1+.16*Math.sin(t/109):1;return Math.max(25,e.trafficGap*n*(.79+.42*this.random()))}spawn(t,e,n,s){const r=this.distance+e;if(Mo(r,t)<58||Ds(r-6)===t)return;let a=jr(r)|1<<t;for(const g of this.cars)if(!(!g.active||Math.abs(g.ahead-e)>16)&&(a|=g.mask,a===15||Math.abs(g.ahead-e)<3))return;const o=this.cars.find(g=>!g.active);if(!o)return;const l=this.random();o.kind=n??(l<.48?0:l<.78||t===0?1:l<.94||t===1?2:3),o.color=s??(o.kind===2&&this.random()<.7?So[0]:So[Math.floor(this.random()*So.length)]),o.active=!0,o.id=++this.lastId,o.lane=o.target=t,o.ahead=e;const c=Hs(r),h=this.random();o.driver=h<.21?"calm":h<.6?"normal":h<.78&&o.kind<2?"fast":h<.91&&o.kind<2?"weaver":"slow";const u=Qs[o.driver],f=(bo[t]+this.random()*2.7-1.35)*si[o.kind].pace*u.pace;o.cruise=ys(11.5+(f-11.5)*c.speedSpread,6.2,18),o.speed=o.nextSpeed=o.cruise,o.decision=(.6+this.random())*u.decision*c.decisionTime,o.phase=this.random()*Math.PI*2,o.widthScale=.95+this.random()*.1;const m=this.random()*2-1;o.bias=Math.sign(m)*(.12+Math.abs(m)*.44),o.wander=.31+this.random()*.13,o.frequency=.038+this.random()*.046,o.headway=u.headway*(.96+this.random()*.08),o.turn=o.indicator=o.signalTime=o.advance=o.soundDelay=0,o.x=o.position(r),o.yaw=-Math.atan(o.position(r+1)-o.x),o.vx=-Math.tan(o.yaw)*o.speed,o.passState=e>o.halfLength+.5?"ahead":"behind",o.braking=o.impeded=!1,o.clearance=1/0}reset(){for(const t of this.cars)t.active=!1;this.seed=1794,this.distance=this.refill=0,this.playerX=1.75,this.spawn(1,12,0,14934749),this.spawn(3,18,1,3953516),this.spawn(0,27,0,14128678),this.spawn(3,68,2,15133419),this.spawn(1,95,1,4475216),this.spawn(2,81,0,11611445),this.spawn(0,118,0,2507860),this.spawn(3,144,3,14343385);for(let t=0;t<4;t++){let e=[118,95,81,144][t];for(;(e+=this.spacing(e))<xs;)this.spawn(t,e);this.gaps[t]=this.spacing(xs),this.spawn(t,[-40,-33,-26,-45][t])}}canMerge(t,e,n,s,r){if(e<0||e>3||Mo(n,e)<112||Ds(n-6)===e)return!1;const o=t.lane!==t.target?0:Qs[t.driver].signal+.25,l=t.ahead>0?s-t.speed:t.speed-s,c=Math.abs(t.ahead)-t.halfLength;if(c<10||Math.abs(this.playerX-yh(this.distance,e))<2.33&&c<9+(o+1.35)*Math.max(0,l))return!1;const h=o+Qs[t.driver].turn*.5;let u=t.mask|1<<e|jr(n),f=t.mask|1<<e|jr(n+t.speed*h);const m=r?.64:.87-Hs(this.distance).level*.055;for(const g of this.cars){if(!g.active||g===t)continue;const x=g.ahead-t.ahead;if(Math.abs(x)<11&&(u|=g.mask),Math.abs(x+(g.speed-t.speed)*h)<11&&(f|=g.mask),u===15||f===15)return!1;if(!g.occupies(e))continue;const d=Math.abs(g.ahead-t.ahead)-g.halfLength-t.halfLength,p=g.ahead>t.ahead?t.speed-g.speed:g.speed-t.speed;if(d<Math.max(6.5,m*Th(Math.max(t.speed,g.speed)))+Math.max(0,p)*(o+1.65))return!1}return!0}chooseLane(t,e,n,s,r,a){const o=s<95;if(t.target!==t.lane||Math.abs(t.ahead)<16||t.decision>0)return;const l=Qs[t.driver];if(t.decision=o?.35:(.68+this.random()*.64)*a.decisionTime*l.decision,!o&&(t.speed<3||!r&&this.random()>a.changeChance*l.changes))return;let c=o?t.lane===0?1:-1:r||this.random()<.36?-1:1;if(!this.canMerge(t,t.lane+c,e,n,o)){if(o||!this.canMerge(t,t.lane-c,e,n,!1))return;c=-c}t.target+=c,t.advance=l.signal+this.random()*.25,t.signalTime=0,t.indicator=c;const h=l.turn+(t.kind>=2?.57:0)+this.random()*.35,u=s-t.halfLength-4-t.advance*(t.speed+1.5);t.turnLength=ys(t.speed*h,20,Math.max(20,u))}plan(t,e,n,s){const r=this.distance+t.ahead,a=Mo(r,t.lane);t.advance>0&&t.advance<=e&&!this.canMerge(t,t.target,r,n,a<95)&&(t.target=t.lane,t.advance=t.indicator=t.signalTime=0,t.decision=1);let o=1/0,l=t.cruise,c=t.mask|jr(r),h=1/0;for(const b of this.cars){if(!b.active||b.ahead<=t.ahead)continue;const S=b.ahead-t.ahead-t.halfLength-b.halfLength;S<10+Math.max(0,t.speed-b.speed)*2&&(c|=b.mask,h=Math.min(h,b.speed+(S-5.5)*.64)),b.mask&t.mask&&S<o&&(o=S,l=b.speed)}const u=-t.ahead-t.halfLength-.43;u>=0&&u<o&&(Math.abs(this.playerX-t.x)<1.84||Math.abs(this.playerX-yh(this.distance,t.target))<t.width*.5+.86)&&(o=u,l=n),t.decision-=e,a<95&&t.lane===t.target&&(t.indicator===0&&(t.decision=0),t.indicator=t.lane===0?1:-1);const f=Th(t.speed)*t.headway,m=t.cruise*(1+.036*Math.sin(t.phase*.61)),g=o<f+9&&l<m-.7;g&&!t.impeded&&s.level>=1&&(t.decision=0),t.impeded=g,this.chooseLane(t,r,n,a,g,s);const x=a-24-t.halfLength;t.lane===t.target&&x<o&&(o=x,l=0);const d=c===15?Math.max(0,h):1/0,p=Math.min(m,d,Math.max(0,l+(o-f)*.64)),M=ys((p-t.speed)*1.6,-5.4,si[t.kind].pace*2.1);t.nextSpeed=Math.min(t.speed+e*M,l+Math.max(0,o-1.1)/e),t.braking=M<-.9||t.nextSpeed<.4}replenish(t){const e=Math.min(36,Hs(this.distance).trafficGap*.83);for(let n=0;n<4;n++){let s=0,r=0;for(const a of this.cars)!a.active||!a.occupies(n)||(s=Math.max(a.ahead,s),r=Math.min(a.ahead,r));t>bo[n]*.68&&xs-s>this.gaps[n]&&(this.spawn(n,xs),this.gaps[n]=this.spacing(this.distance+xs)),t<bo[n]+1&&r-yo>e&&this.spawn(n,yo)}}update(t,e,n,s,r){let a,o=0,l=0;if(t<=0)return{crash:!1,near:o,pass:l};const c=e-this.distance,h=Hs(e);this.playerX=n;for(const u of this.cars)u.active&&this.plan(u,t,s,h);this.distance=e;for(const u of this.cars){if(!u.active)continue;const f=u.ahead;if(u.speed=u.nextSpeed,u.ahead+=u.speed*t-c,u.ahead>xs+6||u.ahead<yo-1){u.active=!1;continue}u.advance>0?u.advance-=t:u.target!==u.lane&&(u.turn=Math.min(1,u.turn+u.speed*t/u.turnLength),u.turn>=1&&(u.lane=u.target,u.turn=u.indicator=u.signalTime=0,u.decision=Math.max(u.decision,1.6*Qs[u.driver].decision)));const m=u.x;if(u.phase+=u.speed*t*u.frequency,u.x=u.position(e+u.ahead),u.vx=(u.x-m)/t,u.speed>.03&&(u.yaw=-Math.atan2(u.x-m,u.speed*t)),u.indicator!==0&&(u.signalTime+=t),u.soundDelay-=t,Math.abs(u.ahead)>u.halfLength+2)continue;const g=n-u.x,x=Math.cos(u.yaw),d=Math.sin(u.yaw),p=Math.abs(g*x-u.ahead*d)-u.width/2-.33;if(Math.abs(g*d+u.ahead*x)<u.halfLength+.43&&(p<0&&!a&&(a={...u.writeBox()}),u.clearance=Math.min(u.clearance,p)),f>0!=u.ahead>0&&u.soundDelay<=0){const b=ys(1-p/4.2,0,1)*ys(Math.abs(u.speed-s)/10,0,1);b>Math.abs(l)&&(l=g>0?-b:b),u.soundDelay=3}const M=u.halfLength+.5;u.ahead>M?(u.passState==="behind"&&(u.passState="ahead"),u.clearance=1/0):u.passState==="ahead"&&f>=-M&&u.ahead<-M&&(s>7&&s>u.speed+1.2&&u.clearance>0&&u.clearance<.52&&o++,u.passState="completed")}return this.refill-=t,this.refill<=0&&(this.refill=.32,this.replenish(s)),{crash:!!a,contact:a,near:o,pass:l}}}const zs=[-1,1],te=2106151,Ps=1382169,Ke=10331562,Ie=-1,ma=-2,Vi=-3,ra=-4,aa=-5,Su=-6,$_=[0,16777215,1055524,10818077,5382179,5382179,15066590],qe=(i,t,e)=>i+(t-i)*e;let Z_=class{constructor(t){this.vehicle=t}vehicle;pos=[];rgb=[];indices=[];surfaces=[];panes=[];hubs=[];smooth=new Map;axle=0;radius=0;color=new Lt;face(t,...e){const n=this.pos.length/3,s=this.color.setHex(t<0?$_[-t]:t);for(let r=0;r<e.length;++r){const a=e[r];this.pos.push(...a),this.rgb.push(s.r,s.g,s.b),this.surfaces.push(t<0?-t:0),this.panes.push(r===1||r===2?1:0,r>=2?1:0),this.hubs.push(this.radius,this.axle)}for(let r=2;r<e.length;r++)this.indices.push(n,n+r-1,n+r)}curve(t,...e){const n=this.pos.length/3;this.face(t,...e),e.forEach((s,r)=>{let a=this.smooth.get(s);a||this.smooth.set(s,a=[]),a.push(n+r)})}window(t,e,n){const s=e===2?6:3;let r=[];for(let a=0;a<=2;a++){const o=a/2,l=[];for(let c=0;c<=s;c++){const h=c/s,u=t(h,o);u[e]+=(e===2?.036:.017)*n*16*h*(1-h)*o*(1-o),l.push(u),!(!a||!c)&&(this.curve(ma,r[c-1],r[c],l[c],l[c-1]),this.panes.length-=8,this.panes.push((c-1)/s,o-.5,h,o-.5,h,o,(c-1)/s,o))}r=l}}box(t,e,n,s,r,a,o){const l=t-s/2,c=t+s/2,h=e-r/2,u=e+r/2,f=n-a/2,m=n+a/2;for(const g of[l,c])this.face(o,[g,h,f],[g,u,f],[g,u,m],[g,h,m]);for(const g of[h,u])this.face(o,[l,g,f],[l,g,m],[c,g,m],[c,g,f]);for(const g of[f,m])this.rect(o,l,h,c,u,g)}rect(t,e,n,s,r,a){this.face(t,[e,n,a],[s,n,a],[s,r,a],[e,r,a])}plate(t,e,n){if(this.rect(16119534,-.26,t-.056,.26,t+.056,e),!n)return;this.rect(1919930,-.26,t-.056,-.218,t+.056,e+.003);const s={sedan:"TSK012",suv:"STK210",van:"KTS120",truck:"TKS201"}[this.vehicle.type],r={3:[21,21,31],4:[28,4,31],T:[16,31,16],S:[29,21,23],K:[31,4,27],0:[31,17,31],1:[9,31,1],2:[23,21,29]},a=Array.from("34"+s,o=>r[o]);for(const[o,l]of a.entries()){const c=-.197+o*.051+(o>=2?.023:0)+(o>=5?.02:0);for(const[h,u]of l.entries())for(let f=0;f<5;f++){if(!(u&1<<f))continue;const m=f;for(;u&1<<f+1;)f++;this.rect(1712678,c+h*.012,t-.035+m*.014,c+(h+1)*.012,t-.035+(f+1)*.014,e+.004)}}}geometry(){const t=new Ze;t.setAttribute("position",new pe(this.pos,3)),t.setAttribute("color",new pe(this.rgb,3)),t.setAttribute("surface",new pe(this.surfaces,1)),t.setAttribute("pane",new pe(this.panes,2)),t.setAttribute("hub",new pe(this.hubs,2)),t.setIndex(this.indices),t.computeVertexNormals();const e=t.getAttribute("normal"),n=new I,s=new I;for(const r of this.smooth.values())if(!(r.length<2)){n.set(0,0,0);for(const a of r)n.add(s.fromBufferAttribute(e,a));n.normalize();for(const a of r)e.setXYZ(a,n.x,n.y,n.z)}return t}};function K_(i,t,e,n,s){const r=(e.width/2+(s?-.012:.012))*t,a=s?e.type==="suv"?24:20:8,o=e.wheel,c=e.type==="truck"||e.type==="van",h=(u,f,m=0)=>[r+m*t,o+Math.cos(u)*o*f,n+Math.sin(u)*o*f];for(let u=0;u<a;u++){const f=u*2*Math.PI/a,m=(u+1)*2*Math.PI/a,g=h(f,1),x=h(m,1);if(i.face(Ps,g,x,h(m,1,-.235),h(f,1,-.235)),!s){i.face(Ps,g,x,[r,o,n]);continue}const d=h(f,.69,.006),p=h(m,.69,.006);i.face(2105896,g,x,p,d),i.radius=o,i.axle=n;const M=h(f,.612,.012),b=h(m,.612,.012);i.face(Ke,d,p,b,M),i.face(c?5461594:3159354,M,b,[r,o,n]);const S=c?.41:.168;if(i.face(c?8225927:4409675,h(f,S,.02),h(m,S,.02),[r+.026*t,o,n]),u%2===0){const T=c?2303014:u%4?8291462:13159630;i.face(T,h(f,S,.02),h(m,S,.02),h(m+.09,c?.553:.625,.016),h(f+.16,c?.553:.625,.016))}i.radius=i.axle=0}}function J_(i,t,e,n,s){const r=t.width/2,a=t.length/2,o=t.type==="sedan"?.155:.215,l=t.type==="van",c=t.type==="suv",h=t.wheel+.037,u=x=>r*(1-.139*Math.max(0,1-(a-Math.abs(x))/.39)**2),f=[-a,-a+.39,a-.39,a];if(e){f.push(-a+.13,a-.13,-a+.04,a-.04,0);for(const x of s){f.push(x-h-.02,x+h+.02);for(let d=0;d<=8;d++)f.push(x+Math.cos(d*Math.PI/8)*h)}f.sort((x,d)=>x-d)}for(const x of zs){let d=[];for(const p of f){const M=x*u(p);let b=o;if(e)for(const C of s){const _=h**2-(C-p)**2;_>-1e-6&&(b=t.wheel+Math.sqrt(Math.max(0,_)))}const S=n-.22*Math.max(0,-p/a-.58)-(l?.16:0)*Math.max(0,-p/a-.82),T=[[M*.923,b,p],[M*.979,b+.05,p],[M*.999,S-.11,p],[M*.991,S-.066,p],[M*.97,S-.028,p],[M*.926,S,p],[M*.66,S+.023,p],[0,S+.034,p]];if(e){const C=Math.max(0,1-Math.abs(Math.abs(p)-a*.61)/.68);T.splice(2,0,[M*(.992+.012*C),qe(b+.05,S-.11,.28),p],[M*(.994+.016*C),qe(b+.05,S-.11,.72),p])}else T.splice(6,1),T.splice(3,2),T.splice(1,1);const w=Math.abs(p)===a;for(let C=1;C<T.length;C++)d.length&&(e&&C>1?i.curve(Ie,d[C-1],d[C],T[C],T[C-1]):i.face(C===1&&e?te:Ie,d[C-1],d[C],T[C],T[C-1])),w&&C<T.length-1&&i.face(Ie,[0,T[C-1][1],p],T[C-1],T[C],[0,T[C][1],p]);w&&i.face(Ie,[0,T[T.length-2][1],p],T[T.length-2],T[T.length-1]),e&&d.length&&(b>o||d[0][1]>o)&&i.face(Ps,d[0],T[0],[M*.68,b,p],[d[0][0]*.68,d[0][1],d[0][2]]),d=T}}if(i.box(0,o+.14,0,1.39*r,.256,t.length-.23,Ps),e)for(const x of s){const d=2*t.wheel+.05-o;i.box(0,o+.01+d/2,x,1.55*r,d,2*h+.08,Ps)}i.face(te,[-.702*r,o+.061,-a-.005],[-.602*r,o+.24,-a-.005],[.602*r,o+.24,-a-.005],[.702*r,o+.061,-a-.005]);const m=o+(l?.186:c?.143:.113);i.rect(te,-.832*r,o+.012,.832*r,m,a+.005),i.face(te,[-.43*r,n-.103,-a-.012],[.43*r,n-.103,-a-.012],[.36*r,n-.335,-a-.012],[-.36*r,n-.335,-a-.012]);const g=n-(l?.436:.307);if(e){i.rect(3686471,-.274,g-.07,.274,g+.072,a+.005),i.rect(6448234,-.64*r,m+.115,.64*r,m+.126,a+.005),i.box(0,m+.046,a+.015,1.67*r,.115,.054,l?te:Ie),i.face(l?te:Ie,[-.835*r,m+.1,a+.042],[.835*r,m+.1,a+.042],[.745*r,m+.172,a+.001],[-.745*r,m+.172,a+.001]),l&&i.rect(te,-.007,m+.112,.007,g-.061,a+.006),c&&i.rect(Ke,-.481,o+.028,.481,o+.074,a+.009);for(let x=0;x<4;x++){const d=n-.294+x*.052,p=(.352+.016*x)*r;i.rect(8095629,-p,d,p,d+.009,-a-.02)}i.rect(12435900,-.256,n-.302,.256,n-.194,-a-.026),i.rect(1647145,-.064,n-.195,.064,n-.114,-a-.03),i.face(Ke,[-.053,n-.124,-a-.032],[0,n-.184,-a-.032],[.053,n-.124,-a-.032])}i.plate(g,a+.012,e);for(const x of zs){const d=x*r,p=a+.012;if(i.face(5397089,[d*.427,n-.145,-a-.008],[d*.82,n-.117,-a-.008],[d*.815,n-.25,-a-.008],[d*.489,n-.239,-a-.008]),i.face(Su,[d*.442,n-.148,-a-.012],[d*.815,n-.127,-a-.012],[d*.815,n-.169,-a-.012],[d*.458,n-.175,-a-.012]),l?(i.rect(Vi,d*.704,n-.531,d*.83,n-.056,p),i.rect(15131097,d*.712,n-.357,d*.819,n-.277,p+.004)):c?(i.rect(Vi,d*.345,n-.17,d*.827,n-.057,p),i.rect(Vi,d*.681,n-.248,d*.827,n-.164,p)):i.face(Vi,[d*.347,n-.055,p],[d*.83,n-.074,p],[d*.814,n-.216,p],[d*.405,n-.167,p]),e?i.rect(x<0?ra:aa,d*(l?.708:.63),n-.18,d*.818,n-.11,p+.009):i.rect(x<0?ra:aa,d*(l?.679:.57),n-.205,d*.828,n-.073,p+.032),!e)continue;i.rect(Ke,d*.513,n-.222,d*.585,n-.182,-a-.014),i.rect(Ke,d*.614,n-.222,d*.699,n-.182,-a-.014),i.rect(te,d*.67,o+.197,d*.827,o+.321,-a-.012),i.rect(12499893,d*.7,o+.218,d*.794,o+.235,-a-.015);for(const[b,S]of[[a,a-.13],[a-.13,a-.39]]){const T=x*(u(b)+.009),w=x*(u(S)+.009);i.face(Vi,[T,n-.069,b],[w,n-.069,S],[w,n-.181,S],[T,n-.212,b]),i.face(6910070,[T,n-.144,-b],[w,n-.116,-S],[w,n-.18,-S],[T,n-.224,-b])}l||(i.face(14889766,[d*.369,n-.077,p+.008],[d*.812,n-.085,p+.008],[d*.812,n-.111,p+.008],[d*.389,n-.101,p+.008]),i.rect(15195340,d*.436,n-.156,d*.617,n-.125,p+.007),i.rect(6317674,d*.53,o+.028,d*.705,o+.089,p+.002),i.rect(te,d*.56,o+.037,d*.674,o+.08,p+.006),i.face(6448234,[d*.51,m+.157,p-.006],[d*.521,m+.157,p-.006],[d*.576,n-.163,p-.006],[d*.565,n-.163,p-.006])),i.rect(11868441,d*.574,m+.029,d*.787,m+.065,a+.049),i.box(d,o+.057,0,.031,.066,s[1]-s[0]-2*h-.12,te);const M=(l?-.327:c?-.037:.086)*a;for(const b of[(l?-.46:-.388)*a,M,.401*a])i.box(d,(n+o)/2,b,.008,n-o-.11,.009,te);i.box(d,n-.136,M-.16,.033,.039,.189,Ke),i.box(d,n-.136,l?M+.16:.401*a-.16,.033,.039,.189,Ke),i.box(d,n-.156,-a*.478,.018,.027,.088,x<0?ra:aa),i.box(d,o+.14,0,.019,.018,a*.775,c?Ke:Ie)}e&&(i.rect(Ke,-.344*r,n-.163,.344*r,n-.14,a+.009),i.rect(3752783,-.067,n-.199,.067,n-.106,a+.016),i.face(Ke,[-.058,n-.13,a+.02],[0,n-.182,a+.02],[.058,n-.13,a+.02]))}function Q_(i,t,e,n){const s=t.width/2,r=t.length/2,a=t.type==="van",o=t.type==="suv",l=(a?-.848:-.593)*r,c=(a?.958:o?.925:.765)*r,h=(a?-.589:-.175)*r,u=(a?.918:o?.782:.354)*r,f=t.height-.065,m=n-.012,g=a?.845:o?.793:.75;function x(S,T,w,C){function _(L,N,B,z,k){i.face(k,S(L,B),S(N,B),S(N,z),S(L,z))}const E=w?.044:a?.093:.05,U=.083;_(0,1,0,U,Ie),_(0,1,.922,1,Ie),_(0,E,U,.922,Ie),_(1-E,1,U,.922,Ie);const R=(1-2*E)/T;for(let L=0;L<T;L++){const N=E+L*R,B=N+R,z=e?.012:.008;if(_(N,N+z,U,.922,te),e){const k=N+z,V=B-z;_(k,V,U,.108,w?Ke:te),_(k,V,.89,.922,te),i.window((Z,$)=>S(qe(k,V,Z),qe(.108,.89,$)),w?0:2,C)}else _(N+z,B-z,U,.922,ma);_(B-z,B,U,.922,te)}}const d=S=>s*qe(.93,g,S);for(const S of zs){x((U,R)=>[S*d(R),qe(m,f,R),qe(qe(l,h,R),qe(c,u,R),U)],a?4:o?3:2,!0,S);const w=(U,R)=>[(2*U-1)*d(R),qe(m,f,R),S===1?qe(c,u,R):qe(l,h,R)];if(x(w,S===1&&a?2:1,!1,S),S===1&&e&&(o||a)){const U=(R,L)=>{const N=w(R,L);return N[2]+=.021,N};i.face(te,U(.46,.108),U(.464,.15),U(.85,.128),U(.85,.096))}const C=S*s*g,_=t.height;if(!e)continue;const E=qe(l,c,.133);if(i.box(S*s,n+.085,E,.217,.055,.096,te),i.box(S*(s+.098),n+.154,E,.208,a?.268:.109,.138,te),i.box(S*(s+.099),n+(a?.271:.196),E-.012,.193,.057,.126,Ie),i.rect(7572897,S*(s+.012),n+(a?.043:.114),S*(s+.182),n+(a?.26:.19),E+.074),o){i.box(C*.88,_+.016,(h+u)/2,.044,.037,u-h-.15,te);for(const U of[h+.14,u-.14])i.box(C*.88,_-.025,U,.044,.067,.106,te)}a&&(i.box(S*s*.954,n-.035,c-.159,.049,.075,.29,12856875),i.box(S*s,n-.227,r*.37,.022,.042,r*.8,te))}let p=[];const M=e?[-1,-.925,-.79,-.49,0,.49,.79,.925,1]:[-1,-.79,0,.79,1],b=e?[0,.048,.14,.5,.86,.952,1]:[0,.14,.86,1];for(const S of b){const T=qe(h,u,S),w=Math.min(1,Math.min(S,1-S)*8)**.56,C=M.map(_=>[_*s*g,f+.065*w*(1-_*_)**.37,T]);if(p.length)for(let _=1;_<C.length;_++)i.curve(Ie,p[_-1],C[_-1],C[_],p[_]);p=C}if(e&&!a){const S=qe(h,u,.76);for(const T of zs)i.face(te,[0,t.height+.084,S+.067],[T*.041,t.height-.005,S-.093],[T*.042,t.height-.004,S+.095])}(o||a)&&i.box(0,f,u+.039,s*1.53,.052,.105,Ie),e&&i.box(0,f-.016,u+.039,.36,.031,.12,Vi)}function t1(i,t,e){const n=t.length/2,s=t.width/2,r=t.height,a=-n+2.21;i.box(0,.668,0,1.6,.39,t.length-.18,te),i.box(0,.964,0,2*s-.142,.181,t.length-.124,te),i.box(0,1.912,-n+1,2*s-.18,1.839,2,Ie),i.face(Ie,[-s+.12,2.83,-n+.28],[s-.12,2.83,-n+.28],[s-.12,r-.04,a],[-s+.12,r-.04,a]),i.box(0,(r+1.066)/2,(n+a)/2,2*s,r-1.066,n-a,13290179),i.rect(ma,-s+.18,1.824,s-.18,2.574,-n-.015),i.rect(te,-.651,1.08,.651,1.588,-n-.015),i.box(0,.544,n-.104,s*1.87,.168,.182,Ke),i.plate(.804,n-.031,e),i.rect(7107450,-.027,1.078,.027,r,n+.005);for(const o of zs){const l=o*s;if(i.box(l*.88,.815,n-.074,.265,.162,.165,Vi),i.box(l*.91,1.21,-n-.009,.184,.159,.043,Su),i.box(l*.95,2.173,-n+.817,.035,.728,1.248,ma),i.face(Ie,[l*.901,2.83,-n+.28],[l*.901,r-.04,a],[l*.901,2.83,a]),i.rect(7634562,.969*l,1.079,l,r,n+.009),i.rect(13907495,.406*l,1.165,.889*l,1.304,n+.012),i.rect(15975224,.43*l,1.202,.858*l,1.272,n+.016),i.rect(o<0?ra:aa,l*(e?.89:.815),.749,l*.978,.879,n+(e?.018:.043)),!!e){i.rect(13185319,l*.79,r-.093,l*.964,r-.024,n+.008),i.box(l,3.499,(a+n)/2,.036,.063,n-a,10397092),i.box(l,1.271,(a+n)/2,.036,.038,n-a,12944177),i.box(l*.89,.712,-n+1.982,.226,.639,.135,te),i.box(l*.89,.538,n-.75,.238,.735,.073,Ps);for(const c of[a+.24,a+2,a+3.8,n-.24])i.box(l,1.12,c,.06,.065,.169,13074474);i.box(l,1.843,-n+.227,.342,.045,.064,te),i.box(l*1.09,2.052,-n+.227,.182,.448,.141,te),i.rect(7176590,l*1.042,1.907,l*1.143,2.243,-n+.305),i.box(l*.909,1.658,-n+1.39,.074,.057,.183,te),i.box(l*.922,1.552,-n+1.598,.043,1.127,.011,te),i.box(l*.67,2.313,n+.024,.053,r-1.17,.062,9542300),i.box(l*.695,1.674,n+.062,.305,.053,.062,te),i.box(l,1.138,(n+a)/2,.022,.095,n-a,Ke),i.box(l*.884,.658,.047,.085,.225,2.14,Ke);for(let c=0;c<7;c++)i.box(l*.97,1.273+c*.335,n+.02,.119,.054,.052,9673372),i.box(l,2.326,a+c*.882,.017,2.287,.025,13619924)}}}function e1(i,t){const e=new Z_(i),n=i.type==="truck"?[-2.855,1.695,2.829]:[-i.length*.315,i.length*.304];if(i.type==="truck")t1(e,i,t);else{const s=i.type==="van"?1.23:i.type==="suv"?1.087:.951;J_(e,i,t,s,n),Q_(e,i,t,s)}for(const s of n)for(const r of zs)K_(e,r,i,s,t);return e.geometry()}const oa=Mu+32;function n1(){const i=new wd({vertexColors:!0,side:Qe,specular:7830399,shininess:72});return i.onBeforeCompile=t=>{t.vertexShader=`
      attribute float surface;
      attribute vec2 hub;
      attribute vec4 signals;
      attribute vec2 pane;
      varying vec4 finish;
      varying vec3 lampLight;
    `+t.vertexShader.replace("#include <color_vertex>",`
      vColor = vec4(surface == 1.0 ? instanceColor : color, 1.0);
      finish = vec4(pane,position.y,surface);
      lampLight = vec3(0.0);
      if (surface == 3.0 && signals.x >= 0.0)
        lampLight = vec3(1.0,0.024,0.012) * (0.065 + signals.x);
      if ((surface == 4.0 && signals.y < 0.0) || (surface == 5.0 && signals.y > 0.0))
        lampLight = vec3(1.0,0.48,0.012);
      if (surface == 6.0 && signals.x >= 0.0) lampLight = vec3(0.46,0.45,0.39);
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      if (hub.x > 0.0) {
        mat2 rotation = mat2(signals.w, -signals.z, signals.z, signals.w);
        transformed.yz = hub + rotation * (position.yz - hub);
      }
    `),t.fragmentShader=`
      varying vec4 finish;
      varying vec3 lampLight;
      vec3 cityReflection(vec3 ray) {
        float az = 8.0*ray.x + 12.0*ray.z;
        float block = floor(az);
        float tier = fract(abs(block*(0.38+0.065*block)));
        float roof = 0.085 + 0.31*tier;
        float vertical = smoothstep(0.25,0.41,abs(fract(az)-0.5));
        vec3 walls = mix(vec3(0.068,0.084,0.093),vec3(0.31,0.29,0.26),tier*0.78+vertical*0.17);
        vec3 street = mix(vec3(0.035,0.039,0.046),walls,smoothstep(-0.11,0.02,ray.y));
        vec3 skyColor = mix(vec3(0.81,0.82,0.80),vec3(0.32,0.48,0.66),smoothstep(0.05,0.86,ray.y));
        return mix(street,skyColor,smoothstep(roof-0.06,roof+0.055,ray.y));
      }
    `+t.fragmentShader.replace("#include <specularmap_fragment>",`
        float specularStrength = finish.w < 0.5 ? 0.035 : finish.w < 1.5 ? 0.31 : 0.46;
      `).replace("#include <opaque_fragment>",`
        outgoingLight *= 0.56 + 0.44*smoothstep(0.12,0.84,finish.z);
        if (finish.w > 0.5 && finish.w < 2.5) {
          vec3 eye = normalize(vViewPosition);
          vec3 ray = inverseTransformDirection(reflect(-eye,normal),viewMatrix);
          vec3 environment = cityReflection(ray);
          float edge = 1.0-clamp(dot(normal,eye),0.0,1.0);
          float fresnel = edge*edge*edge;
          if (finish.w < 1.5) {
            outgoingLight = mix(outgoingLight,environment,0.047+0.42*fresnel);
          } else {
            vec2 uv = finish.xy;
            vec2 head = (vec2(abs(uv.x-0.5),uv.y)-vec2(0.256,0.31))*vec2(7.2,4.1);
            float seats = 1.0-smoothstep(0.73,1.0,dot(head,head));
            float gasket = smoothstep(0.0,0.045,min(min(uv.x,uv.y),min(1.0-uv.x,1.0-uv.y)));
            float tint = (0.095 + 0.13*uv.y)*(1.0-0.29*seats);
            outgoingLight = (outgoingLight*0.48 + environment*(tint+0.49*fresnel)) * (0.49+0.51*gasket);
          }
        }
        outgoingLight += lampLight;
        #include <opaque_fragment>
      `)},i}function i1(){const t=new Uint8Array(16384);for(let r=0;r<64;r++)for(let a=0;a<64;a++){const o=(a+.5)/64*2-1,l=(r+.5)/64*2-1,c=Math.hypot(Math.max(0,Math.abs(o)-.48),Math.max(0,Math.abs(l)-.68)*1.6),h=Math.hypot(Math.max(0,Math.abs(o-.13)-.49),Math.max(0,Math.abs(l-.05)-.7)*1.6),u=Math.max(0,Math.min(1,(.47-c)*3.9))*.48+Math.max(0,Math.min(1,(.36-h)*10))*.34;t.set([8,14,23,Math.round(u*255)],(r*64+a)*4)}const e=new $i(t,64,64);e.colorSpace=je,e.magFilter=e.minFilter=Te,e.needsUpdate=!0;const n=new tn({map:e,transparent:!0,depthWrite:!1}),s=new Vs(new ke(1,1).rotateX(-Math.PI/2),n,oa);return s.instanceMatrix.setUsage(yi),s.frustumCulled=!1,s}class s1 extends j_{root=new On;pose=new _e;color=new Lt;cinematic=!1;shadows=i1();batches=[];constructor(){super();const t=n1();this.root.add(this.shadows);for(const e of si)for(const n of[!0,!1]){const s=e1(e,n),r=new pa(new Float32Array(oa*4),4).setUsage(yi);s.setAttribute("signals",r);const a=new Vs(s,t,oa);a.setColorAt(0,this.color),a.instanceColor.setUsage(yi),a.instanceMatrix.setUsage(yi),a.frustumCulled=!1,a.count=0,this.root.add(a),this.batches.push({mesh:a,signals:r})}this.reset()}place(t,e,n,s,r,a,o,l,c,h,u){const f=si[n],m=f.length/2;if(a<-e-m||a>(this.cinematic?20:6)+m||this.shadows.count>=oa||!this.cinematic&&f.height>2&&a>m+.43&&Math.abs(r-this.playerX)<f.width*.5+.38)return;const{mesh:g,signals:x}=this.batches[n*2+(a<-39?1:0)],d=this.pose,p=-Math.atan((t(a+1)-t(a-1))*.5);d.position.set(r,t(a),a),d.rotation.set(p,o,0),d.scale.set(l,1,1),d.updateMatrix();const M=g.count++;g.setMatrixAt(M,d.matrix),g.setColorAt(M,this.color.setHex(s)),x.setXYZW(M,c,h,Math.sin(u),Math.cos(u)),d.position.y+=.039,d.scale.set(f.width*l*1.48,1,f.length*1.17),d.updateMatrix(),this.shadows.setMatrixAt(this.shadows.count++,d.matrix)}render(t,e,n,s=!1){this.cinematic=s;for(const{mesh:r}of this.batches)r.count=0;this.shadows.count=0;for(const r of this.cars)r.active&&this.place(t,e,r.kind,r.color,r.x,-r.ahead,r.yaw,r.widthScale,+r.braking,r.flashing,(this.distance+r.ahead)/si[r.kind].wheel);if(n)for(const r of n)this.place(t,e,r.kind,r.color,r.x,r.z,r.yaw,1,-1,0,0);this.shadows.instanceMatrix.needsUpdate=!0;for(const{mesh:r,signals:a}of this.batches)r.visible=r.count>0,r.visible&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0,a.needsUpdate=!0)}}const me={cloth:0,rubber:1,shell:2,lens:3,metal:4,skin:5},bu=[[231,0],[184,0],[101,12],[47,48],[90,143],[178,0]],yu=bu.length;function r1(){const i=new $i(new Uint8Array(bu.flatMap(([n,s])=>[255,n,s,255])),yu,1);i.channel=1,i.needsUpdate=!0;const t=new Uint8Array(4096*4);for(let n=0;n<64;++n)for(let s=0;s<64;++s){const r=(s+2*n&7)>4,o=(s+(n&8)&15)<3&&(n&7)<3?108:r?214:251;t.set([o,o,o,255],4*(s+64*n))}const e=new $i(t,64,64);return e.wrapS=e.wrapT=ji,e.generateMipmaps=!0,e.magFilter=Te,e.minFilter=Qn,e.needsUpdate=!0,new Td({vertexColors:!0,map:e,roughnessMap:i,metalnessMap:i,roughness:1,metalness:1})}const jt=1185049,Ai=2632752,wn=4475213,Eu=11350293,$e=16079645,a1=16744744,Ye=15855076,la=12154962,Sl=1316377,Zi=9803413,Eo=Math.PI*2;class o1{positions=[];colors=[];clothUV=[];finishUV=[];coating=me.cloth;joints=[];indices=[];color=new Lt;bones=[];joint(t){const e=new ru;return e.name=t,this.bones.push(e),e}vertex(t,e,n,s=1){const r=this.positions.length/3;return this.positions.push(t,e,n),this.colors.push(this.color.r*s,this.color.g*s,this.color.b*s),this.coating===me.cloth?this.clothUV.push(7*t+4*n,7*e):this.clothUV.push(.08,.105),this.finishUV.push((this.coating+.5)/yu,.5),this.joints.push(this.bones.length-1,0,0,0),r}quad(t,e,n,s){this.indices.push(t,e,s,e,n,s)}loft(t,e,n=12,s=0,r=n,a=0){this.color.setHex(t);const o=r===n,l=o?n:r+1;let c=this.positions.length/3;for(let h=0;h<e.length;h++,c+=l){const[u,f,m,g=0,x=0]=e[h];for(let d=0;d<l;d++){const p=Eo*(s+d)/n,M=this.coating===me.cloth&&f>.055?Math.sin(6*p+u*21)*Math.cos(4*p-u*37):0;this.vertex(x+Math.sin(p)*(f+a+.0021*M),u+.003*M,g+Math.cos(p)*(m+a+.0021*M),(h===0?.8:1)*(1+.1*M))}if(h)for(let d=0;d<r;d++){const p=c+d,M=c+(d+1)%l;this.quad(p-l,M-l,M,p)}}if(o&&a===0)for(const h of[0,e.length-1]){const[u,f,m,g=0,x=0]=e[h],d=this.vertex(x,u,g,h===0?.7:1);for(let p=0;p<n;p++){const M=Eo*p/n,b=this.vertex(x+Math.sin(M)*f,u,g+Math.cos(M)*m),S=d+1+(p+1)%n;h?this.indices.push(d,b,S):this.indices.push(d,S,b)}}}oval(t,[e,n,s],[r,a,o],l=8){this.loft(t,[-1,-.74,0,.74,1].map(c=>{const h=Math.sqrt(1-c*c)||.12;return[n+a*c,r*h,o*h,s,e]}),l)}print(t,e,n,s,r){this.color.setHex(t);const a=(o,l)=>(o+=(l-.386)*.2,this.vertex(o,l,.011+.127*Math.sqrt(1-(o/.201)**2)));for(let o=0;o<=4;o++){const l=s+(r-s)*o/4,c=a(l,e);a(l,n),o&&this.quad(c-2,c,c+1,c-1)}}wheel(){const e=[[-.016,.001,Sl],[-.016,.009,Zi],[-.012,.015,wn],[-.012,.026,wn],[-.012,.03,$e],[-.012,.035,Sl],[-.011,.043,Ye],[-.007,.049,11840411],[0,.051,8683380]];let n=this.positions.length/3;const s=e.concat(e.slice(0,-1).reverse().map(([r,a,o])=>[-r,a,o]));for(let r=0;r<s.length;r++,n+=24){const[a,o,l]=s[r];this.coating=o<.031?me.metal:me.rubber;for(let c=0;c<24;c++){const h=c*Eo/24;if(this.color.setHex(o>=.015&&o<.03?c%3?jt:Zi:l),this.vertex(a,o*Math.sin(h),o*Math.cos(h)),r){const u=n+c,f=n+(c+1)%24;this.quad(u-24,u,f,f-24)}}}}finish(){const t=new Ze,e=new Float32Array(this.joints.length);for(let s=0;s<e.length;s+=4)e[s]=1;t.setAttribute("position",new pe(this.positions,3)),t.setAttribute("color",new pe(this.colors,3)),t.setAttribute("uv",new pe(this.clothUV,2)),t.setAttribute("uv1",new pe(this.finishUV,2)),t.setAttribute("skinIndex",new Fl(this.joints,4)),t.setAttribute("skinWeight",new pe(e,4)),t.setIndex(this.indices),t.computeVertexNormals();const n=new fd(t,r1());return n.name="Traffic Skater",n.add(...this.bones.filter(s=>!s.parent)),n.bind(new Ol(this.bones)),n.frustumCulled=!1,n.castShadow=!0,n}}function l1(i){const t=i.joint("jacket"),e=[[.004,.155,.117],[.043,.169,.129],[.062,.165,.123],[.081,.172,.131],[.156,.16,.121],[.21,.153,.111],[.262,.169,.118],[.311,.187,.124],[.338,.201,.125,.006],[.451,.201,.125,.006],[.49,.225,.115],[.522,.206,.1],[.552,.136,.085],[.568,.07,.068]];i.loft(Ai,e,20),i.loft(jt,e.slice(0,3),20,0,20,.002),i.loft(wn,e.slice(2,4),20,0,20,.003);for(const n of[-1,1])i.loft(jt,e.slice(2,9),20,5*n-2,4,.004),i.loft(wn,e.slice(5,9),20,5*n-1,2,.006),i.loft($e,e.slice(7,9),20,5*n-2,4,.007),i.loft($e,e.slice(8,11),20,5*n-2,4,.004),i.loft(jt,e.slice(3,5),20,n===1?0:-3,3,.006);i.loft($e,e.slice(10),20,0,20,.005),i.loft(jt,[[.526,.109,.106],[.552,.105,.097],[.598,.085,.081]]),i.loft(wn,[[.581,.095,.089],[.589,.093,.087]]),i.coating=me.skin,i.loft(la,[[.554,.067,.067],[.666,.063,.067,-.005]]),i.coating=me.cloth,i.loft($e,e.slice(9,11),20,-3,6,.003),i.loft(jt,[[.447,.202,.127,.006],[.457,.21,.131,.004]],20,-3,6),i.loft(Ye,[[.461,.212,.131],[.47,.218,.128]],20,-3,6),i.loft(jt,[[.153,.164,.128],[.169,.162,.127]],20,-3,6),i.loft(Zi,[[.157,.169,.132],[.162,.169,.132]],20,-2,4),i.loft($e,[[.124,.009,.007,.125,-.046],[.164,.006,.005,.127,-.043]],6);for(let n=-2;n<=2;n++)i.loft(n?Zi:$e,[[.023,.173,.133],[.033,.175,.134]],40,2*n,1);return i.coating=me.rubber,i.print(Ye,.424,.447,-.11,-.007),i.print(Ye,.346,.426,-.073,-.044),i.print(Ye,.424,.447,.008,.102),i.print(Ye,.385,.426,.008,.034),i.print(Ye,.385,.407,.032,.102),i.print(Ye,.365,.386,.076,.102),i.print(Ye,.346,.367,.008,.102),t}function c1(i){const t=i.joint("helmet");i.coating=me.skin,i.loft(la,[[-.114,.036,.038,-.056],[-.099,.056,.062,-.036],[-.078,.071,.077,-.015],[-.021,.082,.096],[.054,.081,.102],[.089,.051,.06]]),i.oval(la,[0,-.045,-.096],[.015,.023,.015]),i.coating=me.rubber,i.loft(jt,[[-.073,.066,.089],[-.043,.087,.104],[.025,.096,.113]],16,-5,10),i.coating=me.lens,i.loft(3815735,[[-.042,.088,.112],[-.021,.095,.12],[.006,.097,.122]],16,4,8),i.coating=me.rubber;for(const n of[-1,1])i.oval(la,[n*.08,-.042,.004],[.014,.024,.017]),i.oval(jt,[n*.078,-.052,-.03],[.01,.062,.012]);const e=[[-.014,.094,.12,.012],[.005,.105,.136,.017],[.032,.113,.144,.019],[.054,.114,.149,.016],[.095,.096,.128,.014],[.124,.068,.089,.009],[.137,.024,.047]];i.coating=me.shell,i.loft(Ye,e,24),i.loft(jt,e.slice(0,3),24,0,24,.002),i.loft(jt,e.slice(2,5),24,-1,2,.002),i.loft($e,e.slice(2),24,-1,2,.004),i.loft(Eu,e.slice(1,3),24,-1,2,.004),i.loft(Ye,[[.011,.111,.146,.015],[.017,.113,.148,.015]],24,-1,2,.005);for(const n of[-1,1])i.loft(jt,e.slice(3,6),24,n===1?1:-2,1,.003),i.loft(jt,e.slice(3,5),24,n===1?3:-4,1,.003),i.loft(jt,e.slice(3,5),24,n===1?5:-6,1,.003),i.loft(Ai,e.slice(4,6),24,n===1?8:-9,1,.002),i.loft(jt,e.slice(2,4),24,n===1?4:-10,6,.003),i.loft($e,e.slice(2,4),24,n===1?7:-8,1,.004);return i.coating=me.cloth,t}function h1(i,t){i.coating=me.cloth;const e=i.joint("sleeve"),n=[[-.324,.046,.047],[-.282,.058,.055],[-.248,.06,.063],[-.204,.061,.071,.004],[-.173,.064,.073,.004],[-.152,.065,.076],[-.092,.071,.077],[-.053,.076,.082],[-.011,.074,.084],[.025,.066,.073],[.053,.048,.053],[.066,.022,.027]];i.loft(Ai,n),i.loft(jt,n.slice(0,3),12,0,12,.002),i.loft(Ye,n.slice(4,6),12,0,12,.002),i.loft($e,n.slice(5),12,0,12,.002),i.loft(Eu,n.slice(5,9),12,t*3-1,2,.004),i.loft(jt,n.slice(6,8),12,t*3-1,2,.006);const s=i.joint("elbow"),r=[[-.268,.039,.037],[-.223,.042,.044],[-.173,.045,.047],[-.161,.047,.048],[-.11,.055,.056],[-.053,.057,.058],[.012,.052,.05],[.042,.036,.035]];i.loft(wn,r),i.coating=me.rubber,i.loft($e,r.slice(2,4),12,0,12,.001),i.loft(jt,r.slice(4,7),12,-3,6,.007),i.loft(jt,[[-.284,.042,.044],[-.227,.045,.046]]),i.oval(Ai,[0,-.305,-.009],[.033,.053,.047]),i.oval(jt,[t*.025,-.304,-.007],[.014,.033,.04]),i.oval(jt,[-t*.023,-.301,-.05],[.017,.038,.017]);for(let a=0;a<4;a++){const o=[.035,.042,.039,.03][a];i.oval(jt,[-t*.008,-.335-o*.36,-.04+a*.021],[.022,o,.0115],6)}return{upper:e,lower:s}}function u1(i,t){i.coating=me.cloth;const e=i.joint("thigh"),n=[[-.507,.045,.046],[-.474,.06,.064],[-.434,.065,.074],[-.388,.064,.076],[-.301,.074,.089,-.008],[-.219,.083,.098,-.009],[-.134,.09,.104,-.005],[-.086,.092,.11],[-.031,.092,.117,.012],[.012,.083,.113,.018],[.046,.065,.077,.016]];i.loft(Ai,n),i.loft(jt,n.slice(0,4),12,0,12,.002),i.loft(jt,n.slice(3,9),12,t*3-1,2,.002),i.loft(wn,n.slice(4,8),12,t===1?2:-3,1,.004),i.loft($e,[[-.348,.072,.085],[-.337,.075,.088]],12,t*3-1,2,.004),i.loft(Zi,[[-.373,.07,.081],[-.361,.073,.084]],12,t*3-1,2,.004);const s=i.joint("shin"),r=[[-.434,.039,.043],[-.329,.04,.045],[-.268,.046,.056,.009],[-.207,.054,.064,.012],[-.153,.059,.069,.013],[-.113,.06,.067,.008],[-.075,.057,.06],[-.005,.06,.059],[.042,.042,.044]];return i.loft(Ai,r),i.loft(jt,r.slice(5),12,0,12,.003),i.loft(wn,r.slice(3,6),12,t*3-2,3,.002),i.loft(jt,r.slice(1,3),12,0,12,.002),i.loft(Ye,[[-.277,.047,.056,.009],[-.266,.049,.059,.009]],12),i.coating=me.shell,i.oval(jt,[0,-.018,-.045],[.067,.091,.042]),i.oval(wn,[0,-.008,-.077],[.05,.05,.014]),{thigh:e,shin:s}}function f1(i,t){const e=i.joint("inline skate"),n=[-.114,-.006,.102];i.coating=me.metal;for(const a of[-1,1]){const o=a*.02;for(const l of n)i.loft($e,[[.04,.003,.009,l,o],[.052,.006,.017,l,o],[.103,.006,.048,l*.88,o]],8),i.oval(Zi,[o*1.25,.051,l],[.004,.008,.008],6),i.oval(jt,[o*1.39,.051,l],[.003,.004,.004],6);i.loft(a1,[[.089,.005,.147,-.006,o],[.105,.008,.142,-.006,o]],10)}const s=[[.103,.048,.139,-.019],[.113,.059,.152,-.02],[.128,.062,.157,-.02],[.145,.063,.151,-.017],[.16,.062,.123,.008],[.178,.061,.104,.025],[.194,.057,.096,.034],[.223,.055,.08,.046],[.252,.052,.064,.047]];i.coating=me.rubber,i.loft(Sl,s,16),i.loft(wn,s.slice(1,3),16,0,16,.002),i.coating=me.shell,i.loft(Ye,s.slice(2,6),16,0,16,.003),i.loft(Ye,s.slice(5),16,-5,10,.003),i.loft(jt,s.slice(2,8),16,-1,2,.005),i.loft($e,s.slice(3,6),16,t===1?2:-4,2,.005),i.loft(jt,s.slice(4,7),16,t===1?4:-6,2,.006),i.loft(jt,s.slice(3,6),16,7,2,.005),i.coating=me.rubber,i.loft(jt,[[.196,.061,.093,.037],[.214,.061,.086,.043]],16),i.loft(jt,[[.235,.057,.078,.045],[.266,.056,.064,.046],[.289,.048,.055,.042]]),i.loft($e,[[.239,.061,.079,.045],[.257,.061,.073,.045]],16),i.loft(Ai,[[.174,.006,.008,.13],[.248,.01,.011,.117],[.278,.009,.007,.122],[.289,.008,.006,.106]],6),i.coating=me.metal,i.oval(wn,[t*.057,.248,.025],[.012,.014,.027],6),i.oval(Zi,[t*.063,.194,.05],[.007,.014,.014],8),i.oval(jt,[t*.068,.194,.05],[.007,.009,.009],6);const r=n.map(a=>{const o=i.joint("wheel");return e.add(o),i.wheel(),{wheel:o,z:a}});return{foot:e,wheels:r}}function d1(){const i=new o1,t=i.joint("hips");i.loft(Ai,[[-.092,.129,.078,.024],[-.05,.166,.12,.022],[.012,.178,.131,.013],[.064,.154,.112]],16);const e=l1(i),n=c1(i),s=[-1,1].map(a=>({side:a,...h1(i,a),...u1(i,a),...f1(i,a)})),r=i.finish();for(const{wheels:a}of s)for(const{wheel:o,z:l}of a)o.position.set(0,.051,l);return{pelvis:t,torso:e,head:n,limbs:s,mesh:r}}const p1={grade:0,tuck:0,prepare:0,air:0,landing:0,crash:0,menu:!1},{damp:an,smoothstep:$r}=wi;class wh{state="Idle";time=0;drive=0;turn=0;stop=0;tuck=0;uphill=0;sprint=0;menu=0;air=0;compress=0;prepare=0;stumble=0;recoil=0;staggerTime=0;crash=0;gather=0;advance(t,e,n,s,r,a,o){this.time+=t;const l=Math.min(1,e/23),c=$r(o.grade,.012,.09),h=Math.max(o.tuck,$r(-o.grade,.025,.11)*l),u=this.select(e,n,s,r,a,o,c,h);this.state=u,this.menu=o.menu?1:an(this.menu,0,8,t),this.crash=o.menu?0:an(this.crash,o.crash,17,t);const f=o.menu?0:wi.clamp(o.stumble??0,0,1);this.staggerTime=f>.01&&this.stumble<.01?0:this.staggerTime+t,this.stumble=an(this.stumble,f,19,t),this.recoil=an(this.recoil,f*(o.stumbleSide||1),13,t);const m=u==="Jump"||u==="Landing"||u==="Jump Preparation";this.gather=an(this.gather,m?1:0,m?16:8,t),this.air=m?o.air:0,this.prepare=an(this.prepare,u==="Jump Preparation"?o.prepare:0,22,t),this.compress=an(this.compress,m?Math.max(o.prepare,o.landing):0,27,t);const x=(1-this.menu)*(1-this.crash)*(1-Math.max($r(this.gather,0,.88),this.air,this.compress)),d=u==="Braking";return this.stop=an(this.stop,d?r*$r(e,0,2.4):0,15,t),this.turn=an(this.turn,o.menu?0:n*(.36+.64*Math.sqrt(l)),12,t),this.drive=an(this.drive,d||o.menu?0:s,10,t),this.sprint=an(this.sprint,u==="Sprint"?1:0,7,t),this.uphill=an(this.uphill,u==="Uphill Skating"?c:0,7,t),this.tuck=an(this.tuck,(u==="Downhill Tuck"?h:l*.72)*(1-this.drive)*(1-this.stop)*x,8,t),x}select(t,e,n,s,r,a,o,l){return a.menu?"Idle":a.crash>0?"Crash":a.air>0?"Jump":a.landing>0?"Landing":a.prepare>0?"Jump Preparation":(a.stumble??0)>.025?"Stumble":s>.025&&t>.02?"Braking":t<.05&&n<.025?"Idle":Math.abs(e)>.24?e>0?"Lean Right":"Lean Left":n>.06?o>.12?"Uphill Skating":t>15&&n>.72?"Sprint":Math.sin(r)>0?"Push Right":"Push Left":l>.28?"Downhill Tuck":"Coasting"}}const Zn=1/120,{clamp:Ls}=wi,Un=new I,Gi=new I,Tn=new I,Hi=new I,ze=new Vn,Es=new Vn,un=new I,be=new I,vs=new I;function ga(i,t,e){const n=t.x*e*.5,s=t.y*e*.5,r=t.z*e*.5;i.set(i.x+n*i.w+s*i.z-r*i.y,i.y+s*i.w+r*i.x-n*i.z,i.z+r*i.w+n*i.y-s*i.x,i.w-n*i.x-s*i.y-r*i.z).normalize()}class m1{constructor(t,e,n,s,r){this.bone=t,this.center=new I(...e),this.invMass=1/n,this.invI=this.invMass/(s*s),t.getWorldQuaternion(this.q),t.getWorldPosition(this.p).add(Tn.copy(this.center).applyQuaternion(this.q)),this.probes=r.map(([a,o,l,c])=>({local:new I(a,o,l).sub(this.center),radius:c}))}bone;p=new I;q=new Vn;before=new I;previous=new Vn;v=new I;omega=new I;center;probes;invMass;invI;contact=!1;predict(){this.before.copy(this.p),this.previous.copy(this.q),this.v.y-=9.81*Zn,this.p.addScaledVector(this.v,Zn),ga(this.q,this.omega,Zn),this.contact=!1}weight(t,e){return this.invMass+this.invI*Hi.crossVectors(t,e).lengthSq()}project(t,e,n){this.p.addScaledVector(e,this.invMass*n),ga(this.q,Hi.crossVectors(t,e),this.invI*n)}finish(){this.v.subVectors(this.p,this.before).multiplyScalar(1/Zn),Es.copy(this.previous).invert().premultiply(this.q),this.omega.set(Es.x,Es.y,Es.z).multiplyScalar(Math.sign(Es.w)*2/Zn),this.omega.clampLength(0,15).multiplyScalar(this.contact?.79:.98)}energy(){return this.v.lengthSq()/this.invMass+this.omega.lengthSq()/this.invI}}class g1{constructor(t,e,n,s,r){this.a=t,this.b=e,this.limits=r,this.localA=new I(...n).sub(t.center),this.localB=new I(...s).sub(e.center)}a;b;limits;localA;localB;limit(t,e){ze.copy(t).invert().multiply(e);const n=Math.sqrt(ze.x**2+ze.y**2+ze.z**2);if(n<1e-8)return!1;const s=(ze.w<0?-2:2)*Math.atan2(n,Math.abs(ze.w))/n,r=ze.x*s,a=ze.y*s,o=ze.z*s,l=this.limits,c=Ls(r,l[0],l[1]),h=Ls(a,l[2],l[3]),u=Ls(o,l[4],l[5]),f=Math.sqrt(c*c+h*h+u*u);return c===r&&h===a&&u===o&&f<=2.68?!1:(ze.setFromAxisAngle(Hi.set(c,h,u).normalize(),Math.min(2.68,f)).premultiply(t),!0)}solve(){const{a:t,b:e}=this;if(this.limit(t.q,e.q)){ze.multiply(Es.copy(e.q).invert()),Hi.set(ze.x,ze.y,ze.z),Hi.clampLength(0,.055);const s=Math.sign(ze.w)*1.73/(t.invI+e.invI);ga(t.q,Hi,-s*t.invI),ga(e.q,Hi,s*e.invI)}if(Un.copy(this.localA).applyQuaternion(t.q),Gi.copy(this.localB).applyQuaternion(e.q),Tn.subVectors(e.p,t.p).add(Gi).sub(Un),Tn.lengthSq()<1e-10)return;be.copy(Tn).normalize();const n=1/(t.weight(Un,be)+e.weight(Gi,be));t.project(Un,Tn,n),e.project(Gi,Tn,-n)}pose(){const{a:t,b:e}=this,n=t.bone,s=e.bone;s.quaternion.copy(this.limit(n.quaternion,e.q)?ze:e.q),s.position.copy(n.position).add(Un.addVectors(this.localA,t.center).applyQuaternion(n.quaternion)).sub(Gi.addVectors(this.localB,e.center).applyQuaternion(s.quaternion))}}class _1{c=1;s=0;top=0;box;set(t,e){this.box=t,this.c=Math.cos(t.yaw),this.s=Math.sin(t.yaw),this.top=e(t.z)+t.height}penetration(t,e){const n=this.box,s=this.top+e-t.y;if(s<=0)return 0;const r=t.x-n.x,a=t.z-n.z,o=this.c*r-this.s*a,l=n.halfWidth+e-Math.abs(o);if(l<=0)return 0;const c=this.s*r+this.c*a,h=n.halfDepth+e-Math.abs(c);return h<=0?0:(s<l&&s<h?be.set(0,1,0):l<h?be.set(this.c,0,-this.s).multiplyScalar(o<0?-1:1):be.set(this.s,0,this.c).multiplyScalar(c<0?-1:1),Math.min(l,h,s))}}function Ah(i,t,e,n,s){i.contact=!0,Un.copy(e).applyQuaternion(i.q).addScaledVector(be,-n),Gi.copy(e).applyQuaternion(i.previous).addScaledVector(be,-n),vs.subVectors(i.before,i.p).add(Gi).sub(Un),vs.x+=(s?.vx??0)*Zn,vs.z+=(s?.vz??0)*Zn,vs.addScaledVector(be,-be.dot(vs)).clampLength(0,t*(s?.34:.72)),Tn.copy(vs).addScaledVector(be,t),i.project(Un,Tn,1/i.weight(Un,be))}class x1{bodies=[];joints=[];nearby=[];count=0;remaining=0;slope=0;firstStep=!0;hips;torso;surface;constructor(t,e,n,s,r,a){this.surface=t.mesh;const o=(m,g,x,d,p)=>{const M=new m1(m,g,x,d,p);return this.bodies.push(M),M},l=(m,g,x,d,p=[0,0,0])=>this.joints.push(new g1(m,g,x,p,d));this.hips=o(t.pelvis,[0,0,.01],11,.137,[[-.066,0,.012,.132],[.066,0,.012,.132]]),this.torso=o(t.torso,[0,.287,0],26,.198,[[0,.095,0,.171],[-.075,.26,0,.131],[.075,.26,0,.131],[-.093,.437,0,.144],[.093,.437,0,.144],[0,.545,0,.102]]);const c=o(t.head,[0,.017,.01],5,.121,[[0,.025,.01,.162]]);l(this.hips,this.torso,[0,0,0],[-1,.43,-.71,.71,-.57,.57]),l(this.torso,c,[0,.682,-.035],[-.67,.85,-1.08,1.08,-.58,.58]);for(const m of t.limbs){const g=m.side,x=o(m.upper,[0,-.147,0],2.3,.111,[[0,-.022,0,.093],[0,-.147,0,.089],[0,-.257,0,.075]]),d=o(m.lower,[0,-.169,0],1.8,.124,[[0,-.03,0,.073],[0,-.13,0,.076],[0,-.232,0,.063],[0,-.322,-.008,.071]]),p=o(m.thigh,[0,-.201,0],7.9,.154,[[0,-.023,.01,.127],[0,-.167,0,.123],[0,-.304,-.01,.101],[0,-.419,0,.091]]),M=o(m.shin,[0,-.212,0],3.9,.143,[[0,-.026,-.012,.091],[0,-.142,.012,.084],[0,-.25,.01,.077],[0,-.359,0,.065]]),b=o(m.foot,[0,.133,0],1.9,.111,[[0,.06,-.113,.067],[0,.06,0,.064],[0,.06,.102,.067],[0,.133,-.106,.087],[0,.164,.032,.105],[0,.237,.051,.085]]);l(this.torso,x,[g*.207,.475,0],[-1.27,2.58,-1.24,1.24,g>0?-.31:-2.66,g>0?2.66:.31]),l(x,d,[0,-.295,0],[.015,2.46,-.67,.67,-.22,.22]),l(this.hips,p,[g*.09,0,0],[-.51,2.42,-.8,.8,g>0?-.19:-1.12,g>0?1.12:.19]),l(p,M,[0,-.465,0],[-2.55,.025,-.24,.24,-.13,.13]),l(M,b,[0,-.44,0],[-.76,1.06,-1.01,1.01,-.45,.45],[0,.184,.044])}const h=Ls(a,0,1);be.set(s,0,r).normalize();const f=Math.max(0,n*be.z-e*be.x)*(.32+.17*h)+.92*h;for(const m of this.bodies){const g=Ls(m.p.y-this.hips.p.y,-.9,.76);m.v.set(e,.39+.58*h,-n),m.v.addScaledVector(be,f*(1-.41*g)),m.v.z-=g*(1.15+h),m.omega.set(-2.6-h,be.x*2.2+.45,be.x*2.87+.57)}}collide(t,e){for(const{local:n,radius:s}of t.probes){un.copy(n).applyQuaternion(t.q).add(t.p);const r=e(un.z,un.x)+s-un.y;r>0&&(be.set(0,1,-this.slope).normalize(),Ah(t,r,n,s));for(let a=0;a<this.count;++a){const o=this.nearby[a],l=o.penetration(un,s);l>0&&Ah(t,l,n,s,o.box)}}}integrate(t){const e=this.hips.p.z;this.slope=(t(e+.15)-t(e-.15))/.3;let n=0;for(const r of this.bodies)r.predict(),n+=r.energy();for(let r=0;r<7;++r){for(const a of this.joints)a.solve();for(const a of this.bodies)this.collide(a,t)}let s=0;for(const r of this.bodies){const a=Math.max(5,r.v.length()+.8);r.finish(),r.v.clampLength(0,Math.min(32,a)).multiplyScalar(.9987),s+=r.energy()}if(s>n){const r=Math.sqrt(n/s);for(const a of this.bodies)a.v.multiplyScalar(r),a.omega.multiplyScalar(r)}}advance(t,e,n,s,r){this.remaining+=Ls(t,0,.125),this.count=0;for(const a of n){const o=1.55+32*this.remaining,l=Math.cos(a.yaw),c=Math.sin(a.yaw),h=this.hips.p.x-a.x,u=this.hips.p.z-a.z;if(Math.abs(l*h-c*u)>a.halfWidth+o||Math.abs(c*h+l*u)>a.halfDepth+o)continue;(this.nearby[this.count]??=new _1).set(a,e),this.count++}for(this.firstStep&&(this.clearance(e,s,!0),this.firstStep=!1);this.remaining+1e-10>=Zn;)this.integrate(e),this.remaining-=Zn;r?(this.pose(s),this.clearance(e,s,!1)):s.copy(this.torso.p)}clearance(t,e,n){const s=this.surface;s.updateWorldMatrix(!0,!0);const{position:r,skinIndex:a}=s.geometry.attributes,o=s.skeleton.bones,l=Un.set(0,0,0),c=t(e.z),h=(t(e.z+.3)-t(e.z-.3))/.6;for(let u=0;u<4;++u){let f=0,m=0;for(let g=0;g<r.count;g++){un.fromBufferAttribute(r,g).applyMatrix4(o[a.getX(g)].matrixWorld).add(l),un.y<c+h*(un.z-e.z)+.25&&(f=Math.max(f,t(un.z,un.x)-un.y));for(let x=0;x<this.count;x++){const d=this.nearby[x].penetration(un,0);d>m&&(m=d,Tn.copy(be))}}if(m>0&&l.addScaledVector(Tn,m+.001),f>0&&(l.y+=f+.001),!m)break}for(const u of this.bodies)u.bone.position.add(l),n&&u.p.add(l);e.add(l)}pose(t){const{hips:e,torso:n}=this;e.bone.quaternion.copy(e.q),e.bone.position.copy(e.p).sub(Tn.copy(e.center).applyQuaternion(e.q));for(const s of this.joints)s.pose();t.copy(n.center).applyQuaternion(n.bone.quaternion).add(n.bone.position)}}const{clamp:Zr,smoothstep:Kr,damp:v1}=wi,M1=Math.PI*2;class Rh{extension=0;reach=0;lift=0;yaw=0;spin=0;x=0;z=0;rolling=0;tracked=!1;sample(t,e){const n=t/M1+(e<0?.5:0),s=n-Math.floor(n);this.extension=Kr(s,.065,.505)*(1-Kr(s,.535,.964)),this.reach=Kr(s,.115,.548)*(1-Kr(s,.62,.995)),this.lift=Math.sin(Math.PI*Zr((s-.535)/.43,0,1))**2}track(t,e,n,s,r,a,o,l,c){const h=s+n.x*r+n.z*a,u=n.z*r-n.x*a,f=this.tracked&&t>0&&t<=.09&&Math.abs(h-this.x)<.7,m=f?Zr((h-this.x)/t,-8,8):0,g=e-(f?Zr((u-this.z)/t,-3,3):0);this.x=h,this.z=u,this.tracked=!0;const x=m*r+g*a,d=g*r-m*a,p=Zr(-Math.atan2(x,Math.max(1.6,d)),-.53,.53),M=wi.lerp(o,p,f?l:0);this.yaw=f?v1(this.yaw,M,28,t):M;const b=Math.max(0,d*Math.cos(this.yaw)-x*Math.sin(this.yaw));this.rolling=wi.lerp(b,this.rolling*Math.exp(-.13*t),c),this.spin=this.rolling*t/.051}}const S1=new I(0,-1,0),To=.465,Ch=.44;function Jr(i,t,e){i.quaternion.setFromUnitVectors(S1,t.normalize()),i.rotateY(e)}class b1{root=new On;rig=d1();delta=new I;bend=new I;ankle=new I;brakeFoot=new I;motion=new wh;left=new Rh;right=new Rh;ragdoll;focus=new I;get falling(){return this.ragdoll!==void 0}get state(){return this.falling?"Crash":this.motion.state}constructor(){this.root.add(this.rig.mesh),this.update(0,0,0,0,0,0)}fall(t,e,n,s,r){this.ragdoll||(this.root.updateMatrixWorld(!0),this.ragdoll=new x1(this.rig,t,e,n,s,r),this.root.position.set(0,0,0),this.root.quaternion.identity(),this.ragdoll.pose(this.focus))}simulateFall(t,e,n,s=!0){this.ragdoll?.advance(t,e,n,this.focus,s)}recover(){this.ragdoll=void 0,this.motion=new wh,this.focus.set(0,0,0);for(const{wheels:t}of this.rig.limbs)for(const{wheel:e}of t)e.rotation.x=0;this.update(0,0,0,0,0,0)}solveLeg(t,e,n,s,r){const{ankle:a,delta:o,bend:l}=this;a.set(0,.184,.044).applyQuaternion(n.quaternion).add(n.position),o.subVectors(a,t.position);const c=To+Ch-.006;if(o.lengthSq()>c*c){const m=Math.sqrt(Math.max(0,c*c-o.y*o.y)/(o.x*o.x+o.z*o.z||1));n.position.x+=o.x*(m-1),n.position.z+=o.z*(m-1),o.x*=m,o.z*=m,a.copy(t.position).add(o)}const h=o.length(),u=(h*h+To**2-Ch**2)/(2*h),f=Math.sqrt(Math.max(0,To**2-u**2));o.divideScalar(h),l.set(s*.09-Math.sin(r),0,-Math.cos(r)),l.addScaledVector(o,-l.dot(o)).normalize(),e.position.copy(t.position).addScaledVector(o,u).addScaledVector(l,f),Jr(t,o.subVectors(e.position,t.position),r*.65),Jr(e,o.subVectors(a,e.position),r)}update(t,e,n,s,r,a,o=p1){if(this.ragdoll)return;const{pelvis:l,torso:c,head:h,limbs:u}=this.rig,f=this.motion,m=f.advance(t,e,n,s,r,a,o),{menu:g,crash:x,compress:d,air:p,time:M,prepare:b,stumble:S}=f,T=f.recoil*Math.cos(f.staggerTime*13.5),w=Math.cos(this.root.rotation.y),C=Math.sin(this.root.rotation.y),_=wi.clamp(e/23,0,1)*(1-g),E=f.turn*(1-g)*(1-x)*(1-.65*p),U=f.stop*m,R=f.drive*(1-U)*(1-Math.abs(E)*.26)*(1-.76*S)*m,L=R*(1-.29*_+.09*f.uphill),N=f.tuck*m,B=Math.cos(a-.17)*L,z=Math.sin(a+.18)*L,k=Math.cos(a*2-.32)*L,V=1-Math.max(R,wi.smoothstep(_,0,.16),x),Z=Math.sin(M*1.86)*V,$=Math.sin(M*.82)*g,at=.193+.326*_+.172*R+.077*f.sprint*R+.109*f.uphill*R+.286*N-.255*U+.26*d+.11*p+.51*x-.081*g+.012*Z+.103*S+.092*b;l.position.set(.068*B+.179*E-.074*U+.055*g+.014*$-.116*x+.096*T,.998-.073*_-.088*R-.085*N-.123*U-.021*k-.035*Math.abs(E)-.166*d-.118*p-.301*x+.006*Z-.083*S-.044*b,.035+.078*_+.034*U+.074*d+.07*x),l.rotation.set(-.09,.155*B-.088*E-.235*U+.094*g,-.143*E-.079*z+.055*g-.136*T,"ZXY"),c.position.copy(l.position),c.rotation.set(-at,-.248*B-.098*z-.114*E+.171*U-.161*g+.032*$+.27*x,-.348*E-.154*B-.051*z+.063*U-.048*g+.36*x-.348*T,"ZYX"),h.position.set(0,.682+.003*Z,-.035).applyQuaternion(c.quaternion).add(c.position),h.rotation.set(-at*.31+o.grade*.5+.016*Z-.47*x,-.225*E-.058*B+.265*g+.102*$,-.159*E-.043*z+.21*x-.184*T,"ZXY");for(const{side:Q,foot:it,shin:ct,thigh:zt,upper:It,lower:X,wheels:tt}of u){const J=Q===1,pt=J?this.right:this.left;pt.sample(a,Q);const{extension:mt,reach:xt}=pt,se=pt.lift*R,kt=-.078*E-Q*(.035+.345*mt*L+.192*S)+(J?-1.326:-.051)*U+(J?-.12:.65)*g-Q*(.218*p+.423*x),Xt=-.251*E+Q*(.294*mt*L-.061*R*(1-mt))+(J?.241:.033)*U-.113*T,$t=Math.max(0,.007*Math.abs(Math.sin(Xt))-.002*Math.cos(Xt));it.position.set(Q*(.117-.051*R+.454*mt*L-.039*U+.088*x+.096*S)+(J?.024:-.112)*g+.024*Q*p,(.143-.043*_)*se+$t+(J?.168:.101)*p,Q*(-.056*(1-R)+.058*E*(1-U)+.268*U-.093*p)+.067*U+R*(-.135+(.438-.118*_)*xt)+(J?-.02:.055)*g+.154*Q*T+(J?.31:-.185)*x),pt.track(t,e,it.position,this.root.position.x,w,C,kt,.91*R*(1-se),Math.max(se,p)),it.rotation.set(-.372*se+(J?.215:-.216)*p,pt.yaw,Xt,"YXZ"),zt.position.set(Q*.09,0,0).applyQuaternion(l.quaternion).add(l.position),this.solveLeg(zt,ct,it,Q,kt+(J?.897:0)*U-.067*E);for(const{wheel:ee}of tt)ee.rotation.x=o.menu?0:(ee.rotation.x-pt.spin)%(Math.PI*2);J&&(this.brakeFoot.set($t>0?-.007:0,0,-.006).applyQuaternion(it.quaternion).add(it.position),this.brakeFoot.y=0);const Dt=Q*Math.cos(a-.37)*L,oe=Q*Math.cos(a-.63)*L,P=Math.max(0,oe)+N+1.17*b,le=Math.max(0,-oe),Zt=.28*Math.abs(E)+.64*U+1.12*p+.36*(d-b)+1.2*S;It.position.set(Q*.207,.475+.006*Z,0).applyQuaternion(c.quaternion).add(c.position),this.delta.set(Q*(.245+.18*P+Zt+.26*x)+.12*E,-.879+.45*P+.556*p+.25*x+.55*S+.29*Q*T+.14*b,.237+1.25*Dt+.804*N+.26*d+.64*b-.34*p-.79*x+Q*(.16*g-.24*U)+.048*Z),Jr(It,this.delta,-.18*Q),X.position.copy(It.position).addScaledVector(this.delta,.295),this.delta.set(Q*(-.026-.78*le-.366*P+.55*Zt+.23*b)+.21*E,-.865+1.22*le+.345*P+.87*p+.46*x+.84*S+.24*b,-.574-.47*le+1.29*P-.61*x+.159*g+.076*$),Jr(X,this.delta,-.31*Q)}}}class y1 extends dn{mode="";horizontal=0;lift=0;incline=0;side=0;response=0;turn=0;subject=new I;cameraLift=0;crash(t,e,n,s,r,a){const o=this.mode!=="crash";this.mode="crash";const l=e.strength,c=(.26+.81*(n*n*(3-2*n)))*l,h=Math.abs(e.nx)>.45?Math.sign(e.nx):t.x>0?-1:1,u=(this.aspect<1?5.7:4.25)-.8*n;o&&this.subject.copy(t),this.subject.lerp(t,1-Math.exp(-s*19));const f=this.subject,m=r.shake?l*Math.exp(-14*n):0,g=h*u*Math.sin(c),x=u*Math.cos(c);let d=1.38+.66*n;for(const p of a){if(p.height<.5||Math.abs(p.z-f.z)>10||Math.abs(p.x-f.x)>7)continue;const M=Math.cos(p.yaw),b=Math.sin(p.yaw);for(let S=1;S<=8;S++){const T=S/8,w=f.x+g*T-p.x,C=f.z+x*T-p.z;if(Math.abs(w*M-C*b)<p.halfWidth+.1&&Math.abs(C*M+w*b)<p.halfDepth+.1){d=Math.max(d,Math.min(5.2,(p.height+.36)/T));break}}}this.cameraLift=o?d:Le(this.cameraLift,d,d>this.cameraLift?18:4,s),this.position.set(f.x+g+.08*m*Math.sin(142*n),f.y+this.cameraLift+.095*m*Math.sin(112*n),f.z+x),this.lookAt(f.x,f.y+.08,f.z),this.rotateZ(m*.022*Math.sin(84*n)),this.fov=52+(r.dynamicFov?6*(1-n):0),this.updateProjectionMatrix()}constructor(){super(56,1,.07,520)}follow(t,e,n,s,r,a){const o=n?"menu":s.camera,l=this.mode!==o;this.mode=o;const c=this.aspect<1.05,h=o==="fps",u=t.speed/25,f=Math.atan(t.tilt),m=s.shake?1:0,g=s.dynamicFov?u:0;this.side=Le(this.side,ue(a,-1,1),4.5,e);let x;if(n){x=c?54:45;const d=c?4.5:3.38,p=(c?.3:.54)+this.side*.105,M=Math.cos(p)*d,S=Math.atan(2*(c?.085:.167)*this.aspect*Math.tan(x*Math.PI/360))-p;this.position.set(t.x-Math.sin(p)*d,r(M)+(c?1.33:1.04),M),this.rotation.set(f-(c?.051:.02),S,0,"YXZ")}else{const d=t.x-t.sway*.87;this.horizontal=l?d:Le(this.horizontal,d,h?23:9.8,e),this.incline=l?f:Le(this.incline,f,5,e),this.turn=l?t.steer:Le(this.turn,t.steer,7,e),this.response=Le(this.response,ue(t.acceleration/8,-1,1),5.5,e);const p=t.height*(h?.78:.55)-(t.prepare*.045+t.landing*.078)*m;this.lift=l?p:Le(this.lift,p,14,e);const M=Math.cos(2*t.phase)*t.drive*(1-t.air)*m,b=(this.turn*(h?.021:.017)+t.stumble*t.stumbleSide*.027*Math.sin(t.elapsed*19))*m;if(h){const S=1.63-.206*u-.064*t.drive-.082*t.brake;this.position.set(this.horizontal+.105*this.turn,S+this.lift-.009*M,-.24),this.rotation.set(this.incline*.88-.076+m*.012*this.response+.0018*M,-.044*this.turn,b,"YXZ"),x=68+11*g}else{const S=4.04+.63*u+.104*this.response*m;this.position.set(this.horizontal,r(S)+2.04+.18*u+this.lift+.008*M,S),this.rotation.set(this.incline-.163-.009*u+m*.009*this.response,-.047*this.turn,b,"YXZ"),x=54+8*g}c&&(x+=12)}this.fov=l||n?x:Le(this.fov,x,4.6,e),this.updateProjectionMatrix()}}const Ta={branch:[.47,.11,.056],bottle:[.242,.072,.074],can:[.122,.068,.048],rock:[.108,.083,.058],bark:[.32,.111,.067],asphalt:[.46,.29,.049]},Ph=[8726559,12370621,13155488,5266789,3558243,15592678],Lh=Object.keys(Ta),Ih=[0,1.5,-1,.5,1,-1.5,0,-.5,1,-1],wo=i=>(Math.imul(i^i>>>15,2246822519)>>>0)%10003/10003;class E1{items=[];parked=[];pool=Array.from({length:80},()=>({type:"cone",x:0,station:0,halfDepth:0,halfWidth:0,height:0,kind:0,color:0,yaw:0,z:0,span:0,depth:0}));section=-1;lastContact=-1;lastCrossing=-1;exit=0;perfect=!1;constructor(){this.sync(0)}reset(){this.lastContact=this.lastCrossing=-1,this.exit=0,this.sync(0)}add(t,e,n,s,r,a,o,l=0,c=0){const h=this.pool[this.items.length];h.station=e,h.type=t,h.x=n+mn(e),h.halfWidth=s*.5,h.halfDepth=r*.5,h.height=a,h.kind=l,h.color=c,h.yaw=o;const u=Math.abs(Math.cos(o)),f=Math.abs(Math.sin(o));h.span=(s*u+r*f)/2,h.depth=(s*f+r*u)/2,this.items.push(h)}closure(t){const e=Si+qi*t,n=Fh(t),s=t%3!==1;for(let r=0;r<5;r++){const a=e+7+3*r;this.add("cone",a,n*(ti(a)-.46-r*.61),.32,.32,.32,0)}if(s)for(const r of[24,28,32,36,40,44,48]){const a=e+r;this.add("cone",a,n*(ti(a)-2.99),.32,.32,.32,0)}for(const r of s?[33,43]:[22,29,36,43]){const a=e+r,o=(t+r)%3,l=si[o],c=-Math.atan((mn(a+1)-mn(a-1))*.5);this.add("parked",a,n*(ti(a)-1.54),l.width,l.length,l.height,c,o,Ph[(t+r)%Ph.length])}}sync(t){const e=Math.floor(t/24);if(e===this.section)return;this.section=e,this.items.length=0;const n=e*24-24,s=e*24+252;for(let r=0;r<Kn.length;r++){const{from:a,debrisGap:o}=Kn[r],l=Kn[r+1]?.from??1/0;if(!(l<n||a>s))for(let c=Math.max(0,Math.floor((n-a)/o)-1);a+o*c<=s;c++){const h=c+r*307,u=h===0?62:a+o*(c+.53+.23*(wo(h*83)-.5));if(u<n||u>s||u>l-.28*o)continue;const f=Lh[h%Lh.length];let m=Ih[h%Ih.length];Ds(u)>=0&&Math.abs(m)>=1&&(m=0);const g=h===0?-mn(u):m*xa(u)+(wo(h*291)-.5)*.64,[x,d,p]=Ta[f];this.add(f,u,g,x,d,p,h===0?.29:(wo(h*31)-.5)*2.55)}}for(let r=Math.max(0,Math.floor((n-Si)/qi));Si+r*qi<s;r++)this.closure(r)}encounter(t,e){this.sync(t.distance),this.exit&&(!t.airborne||t.stumble>0?this.exit=0:t.distance>=this.exit&&(t.clearObstacle(this.perfect),this.exit=0));for(const n of this.items){const s=t.distance-n.station;if(Math.abs(s)>n.depth+.24||this.lastContact===n.station)continue;const r=t.x-n.x;if(Math.abs(r)>n.span+.24)continue;const a=Math.cos(n.yaw),o=Math.sin(n.yaw),l=r*a+s*o,c=r*o-s*a,h=n.type==="parked";if(!(Math.abs(l)>n.halfWidth+(h?.24:.133)||Math.abs(c)>n.halfDepth+.175)){if(t.height<=n.height+.012||h)return this.exit=0,h||(this.lastContact=n.station),n;e<n.station&&s>=0&&this.lastCrossing!==n.station&&t.airborne&&Math.abs(r)<=n.span+.07&&(this.lastCrossing=n.station,this.perfect=Math.abs(r)<=Math.max(.085,n.span*.6)&&t.height>.34&&t.height>n.height+.1,this.exit=n.station+n.depth+.24)}}}position(t,e){this.sync(t),this.parked.length=0;for(const n of this.items)n.z=t-n.station,n.type==="parked"&&n.z<=6+n.halfDepth&&n.z>=-e-n.halfDepth&&this.parked.push(n);return this.parked}}function T1(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ze;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const m=i[f].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Dh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const m=[];for(let x=0;x<a[h].length;++x)m.push(a[h][x][f]);const g=Dh(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Dh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ne(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,m=h.count;f<m;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);o.setComponent(f+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function w1(i){const t=[];function e(h,u,f,m,g,x,d,p,M=0,b=0){const S=h.index?h.toNonIndexed():h,T=new Lt(u),w=S.getAttribute("position").count,C=new Float32Array(w*3);for(let _=0;_<w;_++)T.toArray(C,_*3);S.deleteAttribute("uv"),S.setAttribute("color",new Ne(C,3)),S.scale(x,d,p).rotateZ(b).rotateY(M).translate(f,m,g),t.push(S)}function n(h,u,f,m,g,x,d,p=0){e(new ii(x,g,m,10).rotateZ(-Math.PI/2),d,h,u,f,1,1,1,p)}if(i==="branch")n(-.09,.023,0,.28,.023,.018,8606516,.092),n(.136,.021,0,.19,.018,.011,11368520,-.158),n(.108,.026,-.042,.14,.011,.004,7951159,.42),n(-.229,.023,.012,.009,.023,.023,14068341,.092),e(new zl,12028987,.154,.02,-.075,.058,.012,.02,.22);else if(i==="bottle"){n(-.024,.036,0,.183,.035,.035,11454159),n(.078,.036,0,.04,.035,.014,14016221),n(.11,.036,0,.024,.014,.014,2906773),n(-.025,.036,0,.065,.036,.036,3301779),n(-.005,.036,0,.017,.037,.037,15921119);for(const h of[-.103,-.088,.021,.044])n(h,.036,0,.006,.036,.036,16186363)}else if(i==="can"){const h=new ii(1,1,1,10,4).rotateZ(-Math.PI/2),u=h.getAttribute("position");for(let f=0;f<u.count;f++){const m=u.getX(f);u.setY(f,u.getY(f)*(.44+Math.abs(m))+.18*Math.sin(m*9))}h.computeVertexNormals(),e(h,11610129,0,.024,0,.11,.022,.034);for(const f of[-.056,.056])e(new ii(1,1,1,12).rotateZ(-Math.PI/2),14605525,f,.024,0,.007,.022,.034,0,.11);e(new oi,15320994,-.009,.024,.029,.018,.022,.003,0,.4)}else if(i==="bark")for(let h=0;h<6;h++)e(new or(1),h%2?9458487:11962199,Math.sin(h)*.019,.024,(h-2.5)*.015,.13+.009*Math.cos(h),.027,.014,.035*h-.08);else if(i==="rock")e(new or(.6),11510933,0,.026,0,.1,.056,.08,.23,.15),e(new pr(.52),8747885,-.056,.011,.031,.046,.024,.035);else{e(new or,2565926,0,.003,0,.24,.009,.15);for(let h=0;h<15;h++){const u=h*2*Math.PI/15;e(new pr,h%2?6905685:9208441,Math.cos(u)*.19,.01,Math.sin(u)*.116,.038,.018+.019*Math.sin(h*2)**2,.047,-u)}}const s=T1(t);s.computeBoundingBox();const r=s.boundingBox,a=r.getSize(new I),[o,l,c]=Ta[i];s.translate(-(r.min.x+r.max.x)*.5,-r.min.y,-(r.min.z+r.max.z)*.5),s.scale(o/a.x,l/a.y,c/a.z);for(const h of t)h.dispose();return s}class Wi extends Vs{tint=new Lt;pose=new _e;constructor(t,e,n,s=new Ei){super(e,s,n),this.instanceMatrix.setUsage(yi),this.frustumCulled=!1,this.count=0,t.add(this)}addPiece(t,e,n,s,r,a,o,l=0,c=0,h=0){this.pose.position.set(t,e,n),this.pose.rotation.set(l,h,c),this.pose.scale.set(s,r,a),this.pose.updateMatrix(),this.setMatrixAt(this.count,this.pose.matrix),this.setColorAt(this.count++,this.tint.setHex(o))}finish(){this.visible=this.count>0,this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.needsUpdate=!0)}}const A1=14371092,R1=16774104,C1=2302755;class P1{root=new On;objects=new E1;solids=new Wi(this.root,new oi,200);cones=new Wi(this.root,new ii(.036,.15,.3,10),40);band=new Wi(this.root,new ii(.066,.094,.075,10),40);ambient=new Wi(this.root,new ke().rotateX(-Math.PI/2),50,new tn({map:Hl(),transparent:!0,opacity:.78,depthWrite:!1}));debris=new Map;constructor(){const t=new Ei({vertexColors:!0});for(const e of Object.keys(Ta))this.debris.set(e,new Wi(this.root,w1(e),12,t))}render(t,e,n){const s=this.objects.position(t,e),{solids:r,cones:a,band:o,ambient:l}=this;r.count=a.count=o.count=l.count=0;for(const c of this.debris.values())c.count=0;for(const c of this.objects.items){const{x:h,z:u,type:f}=c;if(f==="parked"||u>6||u<-e)continue;const m=n(u),g=Math.atan(ln(c.station));l.addPiece(h,m+.009,u,c.halfWidth*3.1,1,c.halfDepth*4.2,16777215,g,0,c.yaw),f==="cone"?(r.addPiece(h,m+.024,u,.32,.046,.32,C1,g),a.addPiece(h,m+.19,u,.95,1,.95,A1,g),o.addPiece(h,m+.223,u,1,1,1,R1,g)):this.debris.get(f).addPiece(h,m+.003,u,1,1,1,16777215,g,0,c.yaw)}r.finish(),a.finish(),o.finish(),l.finish();for(const c of this.debris.values())c.finish();return s}}class L1{root=new On;grit=new Wi(this.root,new pr(1,0),64,new tn({transparent:!0,opacity:.54,depthWrite:!1}));trails=new Wi(this.root,new ke().rotateX(-Math.PI/2),54,new tn({transparent:!0,opacity:.27,depthWrite:!1}));dust=Array.from({length:64},()=>({x:0,s:0,vx:0,vy:0,age:1,life:.3,size:0}));marks=Array.from({length:54},()=>({x:0,s:0,age:2,size:0}));m=0;p=0;emit=0;last=-1;landing=0;clear(){for(const t of this.dust)t.age=2;for(const t of this.marks)t.age=2;this.last=-1,this.landing=this.emit=0,this.grit.visible=this.trails.visible=!1}update(t,e,n,s,r,a){const o=a??ue((t.brake-.16)*1.2)*ue(t.speed/9)*+!t.airborne,l=s==="high"?1:s==="medium"?.68:.32,c=t.landings>this.landing;for(this.landing=t.landings,this.emit+=o*e*62*l+(c?15*l:0);this.emit>=1;){const h=this.dust[this.p++%this.dust.length];h.age=0,h.life=.12+Math.random()*.24,h.x=(c?t.x+(Math.random()-.5)*.46:n.x)+(Math.random()-.5)*(a?.56:.115),h.s=t.distance-(c?.02:n.z),h.vx=(Math.random()-.5)*1.25,h.vy=.35+Math.random()*.78,h.size=.006+Math.random()*(a?.026:.015),this.emit--}if(a===void 0&&o>.04&&t.distance-this.last>.17){const h=this.marks[this.m++%this.marks.length];h.s=t.distance-n.z,h.x=n.x,h.age=0,h.size=o,this.last=t.distance}this.trails.count=this.grit.count=0;for(const h of this.dust){if(h.age>=h.life)continue;h.age+=e;const u=h.age,f=t.distance-h.s;if(f>5)continue;const m=h.size*ue(1-u/h.life),g=r(f)+.028+Math.max(0,h.vy*u-3.6*u*u);this.grit.addPiece(h.x+h.vx*u,g,f,m,m*.6,m,11709860)}for(const h of this.marks){if(h.age>=1.3)continue;h.age+=e;const u=t.distance-h.s;u>6||this.trails.addPiece(h.x,r(u)+.011,u,.135*h.size*(1-h.age/1.4),1,.34,2301466,Math.atan(ln(h.s)))}this.trails.finish(),this.grit.finish()}}const I1={low:{ratio:1,range:102,pixels:9e5},medium:{ratio:1.5,range:145,pixels:197e4},high:{ratio:2,range:194,pixels:35e5}};class D1{constructor(t){this.settings=t;const e=new Xc(16769210,2.65);e.position.set(-36,44,22);const n=new Xc(15722713,.64);n.position.set(14,9,-24),this.scene.background=new Lt(13948625),this.scene.fog=new Nl(13948625,25,160),this.scene.add(e,n,new Dd(14938623,9799549,1.45),this.city.root,this.traffic.root,this.rider.root,this.shadow,this.fx.root,this.roadside.root),e.castShadow=!0,Object.assign(e.shadow.camera,{left:-3,right:3,bottom:-3,top:3,near:55,far:78}),e.shadow.camera.updateProjectionMatrix(),e.shadow.mapSize.set(512,512),e.shadow.bias=-35e-5,this.scene.add(e.target),this.sun=e,this.rider.root.traverse(s=>{s.castShadow=!0}),this.city.setShadowReceiver(),this.renderer.shadowMap.type=sr,this.renderer.domElement.id="view",document.getElementById("app").prepend(this.renderer.domElement),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.domElement.addEventListener("webglcontextrestored",()=>location.reload())}settings;renderer=new L_({antialias:!0,alpha:!1,powerPreference:"high-performance"});scene=new rd;camera=new y1;roadside=new P1;fx=new L1;brakeFoot=new I;city=new q_;rider=new b1;traffic=new s1;shadow=new Ve(new ke(1.28,1).rotateX(-Math.PI/2),new tn({map:Hl(),transparent:!0,depthWrite:!1}));scale=1;ratio=1;range=140;fallbackCount=0;menu;sun;menuTime=0;fall;boxes=[];fixed=[];moving=[];remainder=0;crashSeconds=0;station=0;ground=(t,e)=>{const n=this.city.height(t);if(e===void 0||Math.abs(e)<5.35)return n;const s=this.station-t;return n+.183*ue((Math.abs(e-mn(s))-ti(s)+.105)/.105)};marker=new I;resize(){const{innerWidth:t,innerHeight:e}=window,n=I1[this.settings.quality];this.range=this.menu?Math.min(n.range,124):n.range,this.scene.fog.far=n.range,this.camera.aspect=t/e;const s=this.menu?Math.min(n.pixels,155e4):n.pixels;this.ratio=Math.min(devicePixelRatio,n.ratio,Math.sqrt(s/(t*e)))*(this.menu?1:this.scale),this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1)}configure(){this.scale=1,this.fallbackCount=0,this.menu=void 0,this.resize()}adapt(t){if(t<this.settings.fps*.82?this.fallbackCount=Math.min(this.fallbackCount-1,-1):t>this.settings.fps*.946?this.fallbackCount=Math.max(this.fallbackCount+1,1):this.fallbackCount=0,this.fallbackCount<=-2||this.fallbackCount>=6){const e=this.scale;this.scale=ue(this.scale+(this.fallbackCount<0?-.12:.06),.62,1),this.fallbackCount=0,e!==this.scale&&this.resize()}}stats(){const{render:t,memory:e}=this.renderer.info,n=performance.memory;return t.calls+" çizim · "+Math.round(t.triangles/1e3)+"k üçgen · "+e.textures+" doku · "+(n?Math.round(n.usedJSHeapSize/1048576)+" MB · ":"")+this.ratio.toFixed(2)+"×"}reset(){this.fx.clear(),this.fall=void 0,this.rider.recover(),this.roadside.objects.reset(),this.remainder=this.crashSeconds=this.menuTime=0,this.traffic.reset()}place(t,e,n){const s=Math.atan(t.tilt);this.rider.root.position.set(t.x,t.height,0),this.rider.root.rotation.set(s*(1-t.air*.66),e?.055:-.72*Math.atan2(t.vx,Math.max(6,t.speed)),0,"XYZ"),this.rider.update(n,t.speed,t.steer,t.drive,t.brake,t.phase,{grade:t.tilt,tuck:t.tuck,prepare:t.prepare,air:t.air,landing:t.landing,crash:0,menu:e,stumble:t.stumble,stumbleSide:t.stumbleSide})}beginCrash(t,e){this.fall=e,this.station=t.distance,this.remainder=this.crashSeconds=0,this.fixed.length=0,this.place(t,!1,0);for(const n of this.roadside.objects.items){const s=t.distance-n.station;n.type==="parked"&&Math.abs(s)<48&&this.fixed.push({...n,z:s})}this.rider.fall(e.vx,e.speed,e.nx,e.nz,e.strength)}simulate(t,e,n){const s=.008333333333333333;for(this.remainder+=e*(1-.48*this.fall.strength*Math.sin(n*Math.PI)**2);this.remainder>=s;){this.remainder-=s,this.crashSeconds+=s,this.traffic.update(s,t.distance,t.x,0,t.elapsed+this.crashSeconds),this.boxes.length=0;for(const r of this.traffic.writeBoxes(this.moving))Math.abs(r.z-this.rider.focus.z)<15&&this.boxes.push(r);for(const r of this.fixed)Math.abs(r.z-this.rider.focus.z)<10&&this.boxes.push(r);this.rider.simulateFall(s,this.ground,this.boxes,this.remainder<s)}}warning(t){const e=document.getElementById("hazard");let n=46,s;for(const o of this.roadside.objects.items){const l=o.station-t.distance;o.type==="parked"||o.type==="cone"||l<2||l>=n||Math.abs(o.x-t.x)>1.45||(n=l,s=o)}if(!s){e.hidden=!0;return}const r=this.marker.set(s.x,this.city.height(-n)+s.height+.17,-n).project(this.camera);e.hidden=r.z>1||Math.abs(r.x)>1||Math.abs(r.y)>1,e.style.left=50+50*r.x+"%",e.style.top=50-50*r.y+"%";const a=Math.ceil(n)+" m";e.textContent!==a&&(e.textContent=a)}draw(t,e,n,s=0,r=0){const{distance:a,x:o,steer:l,brake:c}=t,h=this.fall,u=!n&&!h&&this.settings.camera==="fps",{camera:f,city:m,rider:g,shadow:x,sun:d}=this,p=this.menu!==n;p&&(this.menu=n,this.resize()),(!n||p)&&m.update(a,this.range),n&&(this.menuTime+=e,this.traffic.update(Math.min(e,.05),0,o,0,this.menuTime)),h?this.simulate(t,e,r):this.place(t,n,e),m.animate(e,this.settings.quality,n);const M=n&&!p?this.roadside.objects.parked:this.roadside.render(a,this.range,m.height);this.traffic.render(m.height,this.range,M,!!h),g.root.visible=!u,x.visible=!u,this.renderer.shadowMap.enabled=!u&&this.settings.quality!=="low";const b=h?g.focus.x:o,S=h?g.focus.z:0,T=h?this.ground(S,b):m.height(S);if(d.target.position.set(b,T,S),d.position.set(b-36,T+44,S+22),x.position.set(b,T+.015,S),x.material.opacity=h?.78:1-.65*t.air,x.rotation.x=Math.atan(t.tilt),h){const C=g.focus.y<T+.63?ue((1-r)*1.45)*h.strength:0;this.fx.update(t,e,g.focus,this.settings.quality,m.height,C),f.crash(g.focus,h,r,e,this.settings,this.boxes)}else n||(this.brakeFoot.copy(g.brakeFoot).applyQuaternion(g.root.quaternion).add(g.root.position),this.fx.update(t,e,this.brakeFoot,this.settings.quality,m.height)),f.follow(t,e,n,this.settings,m.height,s);this.renderer.render(this.scene,f),!n&&!h&&this.warning(t);const w=this.renderer.domElement.dataset;this.settings.dev?w.motion=JSON.stringify({x:o,steer:l,brake:c,altitude:t.height,landings:t.landings,stumble:t.stumble,charge:t.power,jumps:t.jumps,score:t.score,pose:h?"Crash":g.state,eye:f.position.x,fov:f.fov,mode:h?"crash":n?"menu":this.settings.camera,progress:r,body:h?g.focus:void 0}):w.motion&&delete w.motion}}const U1={settings:'<circle cx="12" cy="12" r="3.2"/><path d="M9.4 4.1 10.1 2h3.8l.7 2.1 2.05 1.16 2.15-.42 1.95 3.3-1.52 1.7v2.5l1.52 1.9-1.95 3.35-2.3-.45-1.9 1.14L13.9 21h-3.8l-.7-2.7-2.06-1.15L5 17.6l-1.88-3.3 1.52-1.91V9.83L3.1 8.14l1.92-3.3 2.28.42Z"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',silent:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',shrink:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',arrow:'<path d="m5 4 7 8-7 8m9-16 7 8-7 8" stroke-width="3.6" stroke-linecap="square" stroke-linejoin="miter"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',trophy:'<path d="M6 3h12v5c0 4-2 7-6 7s-6-3-6-7ZM6 5H2c0 5 2 7 5 7m11-7h4c0 5-2 7-5 7m-5 3v5m-4 1h8"/>',coin:'<path d="M3 7c0-5 18-5 18 0v10c0 5-18 5-18 0ZM3 7c0 5 18 5 18 0M3 12c0 5 18 5 18 0"/>',flag:'<path d="M3 22V3h6c5 0 5 3 12 1v11c-7 2-7-1-12-1H3"/><path d="M6 4h4v4H6zm4 4h4v5h-4zm4-3h4v4h-4z" stroke="none" fill="currentColor"/>',jump:'<path stroke-width="2.6" d="M4 20h16M12 15V3m-6 6 6-6 6 6"/>',road:'<path d="M3 21 8 3m13 18L16 3m-4 0v3m0 4v3m0 4v4"/>',controls:'<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pause:'<path stroke-width="4" stroke-linecap="square" d="M8 5v14m8-14v14"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',left:'<path d="m15 5-7 7 7 7" stroke-width="3.5"/>',right:'<path d="m9 5 7 7-7 7" stroke-width="3.5"/>',throttle:'<path d="m5 12 7-7 7 7M5 20l7-7 7 7" stroke-width="2.7"/>',brake:'<path d="M5 6h14v3H5zM5 14h14v3H5z"/>',home:'<path d="M3 10 12 3l9 7v11h-6v-7H9v7H3z"/>',retry:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',tilt:'<rect x="4" y="7" width="16" height="10" rx="2" transform="rotate(-15 12 12)"/><path d="m3 6 3-3m12 18 3-3"/>'},pn=i=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${U1[i]}</svg>`,In=(i,t,e)=>`<button class="tool" id="${i}" aria-label="${e}" title="${e}">${pn(t)}</button>`,Ht=i=>document.getElementById(i),ye=(i,t)=>{const e=Ht(i);e.textContent!==String(t)&&(e.textContent=String(t))},Me=(i,t)=>Ht(i).hidden=!t,Xl=i=>i<1e3?Math.floor(i)+" m":(i/1e3).toFixed(2).replace(".",",")+" km",ws=new Intl.NumberFormat("tr-TR"),Uh=i=>`<span class="money">${pn("coin")}<b id="${i}">0</b></span>`,Nh=(i,t)=>`<button class="cta" id="${i}"><span>${t}</span>${pn("arrow")}</button>`,tr=(i,t)=>`<button id="${i}" data-action="${i}" aria-label="${t}">${pn(i)}</button>`;function N1(){Ht("app").innerHTML=`
  <div id="home">
    <div class="top">
      <div class="place">${pn("pin")} <b>İSTANBUL</b><i></i>SAHİL YOLU</div>
      <div class="actions">${Uh("wallet")}${In("sound","sound","Ses")}${In("full","expand","Tam ekran")}${In("settings","settings","Ayarlar")}</div>
    </div>
    <div class="intro">
      <h1 aria-label="Traffic Skater"><span>TRAFFIC</span><span>SKATER</span></h1>
      <div class="route">${pn("road")}<b>SONSUZ SÜRÜŞ</b><i></i>TEK YÖN</div>
      ${Nh("start","SÜRÜŞE BAŞLA")}
    </div>
    <div class="bottom">
      <div class="record">${pn("trophy")} <span>REKOR</span><b id="record">0 m</b></div>
      <div class="about"><span id="release"></span><button class="help" id="hint">${pn("controls")}Kontroller</button></div>
    </div>
  </div>
  <div id="hud" hidden>
    <div id="wind"></div>
    <div class="top">
      <div class="run">
        <div class="speed"><b id="speed">0</b><span>km/h</span><div><i id="meter"></i></div></div>
        <div class="distance"><b id="distance">0 m</b><span id="score">0 puan</span></div>
      </div>
      <div class="actions">${Uh("earned")}${In("camera","camera","Kamera değiştir (C)")}${In("pause","pause","Duraklat (Esc)")}</div>
    </div>
    <div class="near" id="near" hidden><strong id="combo"></strong><span id="reward"></span></div>
    <div id="hazard" hidden></div>
    <div id="charge" hidden><span>ZIPLAMA</span><b id="power"></b><i><em id="tension"></em></i></div>
    <div id="pads"><div id="arrows">${tr("left","Sol")}${tr("right","Sağ")}</div><div id="pedals">${tr("jump","Zıpla")}${tr("brake","Fren")}${tr("throttle","Hızlan")}</div></div>
    <div id="startTip">Hızlanmak için W veya ↑ tuşuna basılı tut</div>
  </div>
  <div id="cinema" hidden></div>
  <div id="overlay" hidden>
    <section id="menu" class="panel" hidden>
      <header><h2>AYARLAR</h2>${In("close","close","Kapat")}</header>
      <label>Kontrol<select id="control"><option value="touch">Butonlar</option><option value="tilt">Telefonu eğ</option></select></label>
      <div id="tiltConfig">
        <label>Hassasiyet <output id="sensValue"></output><input type="range" id="sensitivity" min="30" max="200" step="5"></label>
        <label>Ölü bölge <output id="deadValue"></output><input type="range" id="deadZone" min="0" max="12"></label>
        <label><span id="sensor">Telefonu düz tutun.</span><button id="calibrate">Kalibre et</button></label>
      </div>
      <label>Grafik kalitesi<select id="quality"><option value="low">Düşük</option><option value="medium">Orta</option><option value="high">Yüksek</option></select></label>
      <label>Kare hızı<select id="fps"><option value="60">60 FPS</option><option value="30">30 FPS</option></select></label>
      <label>Kamera sallantısı<input type="checkbox" id="shake"></label>
      <label>Dinamik görüş açısı<input type="checkbox" id="dynamicFov"></label>
      <label>Ses efektleri<input type="checkbox" id="audio"></label>
      <label>Geliştirici bilgileri<input type="checkbox" id="dev"></label>
      <label id="serverRow" hidden>Güncelleme sunucusu<button id="source">HTTPS adresi</button></label>
      <label id="refreshRow" hidden><span id="appVersion"></span><button id="refresh">Güncellemeleri denetle</button></label>
    </section>
    <section id="instructions" class="panel" hidden>
      <header><h2>KONTROLLER</h2>${In("closeHelp","close","Kapat")}</header>
      <label>İtiş · Hızlanma<b>W &nbsp; / &nbsp; ↑</b></label>
      <label>Fren<b>S &nbsp; / &nbsp; ↓</b></label>
      <label>Sola ve sağa yönelme<b>A D &nbsp; / &nbsp; ← →</b></label>
      <label>Zıplama<b>Boşluk · Basılı tut ve bırak</b></label>
      <label>Kamera değiştir<b>C</b></label>
      <label>Duraklat · Devam et<b>Esc / P</b></label>
      <p>Boşluk tuşunu veya tek oklu düğmeyi basılı tut. Bırakınca zıplarsın. Tam güce 0,72 saniyede ulaşırsın.</p>
      <p>İşaretli nesnelerin üstünden geçip dengeli inersen 50 puan, tam ortasından yüksek bir atlayışla geçersen 100 puan kazanırsın. Peş peşe başarılı atlayışlar ek puan verir.</p>
      <p>Telefonda aynı anda yön verip hızlanabilirsin. Eğimle yön vermek için ayarlardan sensörü aç ve kalibre et.</p>
      <p>Araçları yakından geçerek para kazan. Dört saniye içinde bir geçiş daha yaparsan kombon büyür.</p>
    </section>
    <section id="summary" class="panel" hidden>
      <div class="finishTitle">
        <header><h2 id="result"></h2>${In("options","settings","Ayarlar")}</header>
        <div id="total"><small>TOPLAM SKOR</small><strong id="totalScore"></strong><b id="newRecord" hidden>${pn("trophy")} NEW RECORD</b></div>
      </div>
      <div class="metrics">
        <div id="figures"></div>
        <div class="row">${In("back","home","Ana menü")}${In("retry","retry","Yeniden başla")}${Nh("resume","DEVAM ET")}</div>
      </div>
    </section>
  </div>
  <div id="stats" hidden></div>`,ye("release",Ht("version").textContent??"v0.03"),document.fullscreenEnabled||Me("full",!1)}function ql(i){ye("record",Xl(i.record)),ye("wallet",ws.format(i.coins)),Ht("sound").innerHTML=pn(i.settings.sound?"sound":"silent"),Ht("sound").setAttribute("aria-pressed",String(i.settings.sound));const t=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;Ht("hud").classList.toggle("touch",t),ye("startTip",t?"Hızlanmak için çift oka basılı tut":"Hızlanmak için W veya ↑ tuşuna basılı tut"),Me("stats",i.settings.dev)}function Tu(i){Ht("jump").classList.toggle("locked",!i.canJump&&!i.charging),Me("charge",i.charging),i.charging&&(Ht("tension").style.transform="scaleX("+i.power+")",ye("power",Math.round(100*i.power)+"%")),ye("speed",Math.round(i.speed*3.6)),Ht("meter").style.transform="scaleX("+i.speed/25+")",ye("distance",Xl(i.distance)),ye("score",ws.format(i.score)+" puan"),ye("earned",i.coins),Me("near",i.noticeUntil>i.elapsed),i.noticeUntil>i.elapsed&&(ye("combo",i.notice),ye("reward",i.detail)),Me("startTip",i.distance<1&&i.speed<1&&!i.charging&&!i.airborne),Ht("wind").style.opacity=String(Math.max(0,(i.speed-15)*.015))}let wu=0;function Yl(){cancelAnimationFrame(wu),Ht("overlay").classList.remove("finished"),Me("hazard",!1)}function Au(i,t,e=0,n=!1){Yl(),Ht("overlay").classList.toggle("finished",t),ye("result",t?"SÜRÜŞ SONU":"DURAKLATILDI"),Ht("resume").querySelector("span").textContent=t?"TEKRAR OYNA":"DEVAM ET",Me("retry",!t),Me("options",!t),Me("newRecord",t&&n);const s=[["Mesafe",Xl(i.distance)],["En yüksek hız",Math.round(i.maxSpeed*3.6)+" km/sa"],["Yakın geçiş",i.near],["Başarılı zıplama",i.jumps],["En iyi kombo","×"+i.bestCombo],[t?"Kişisel rekor":"Skor",t?ws.format(e):ws.format(i.score)],["Kazanç",pn("coin")+'<span id="prize">0</span>']];Ht("figures").innerHTML=s.map(([o,l])=>"<div><small>"+o+"</small><b>"+l+"</b></div>").join("");const r=performance.now();function a(o){const l=t?Math.max(0,Math.min(1,(o-r-140)/950)):1,c=1-(1-l)**3;ye("totalScore",ws.format(Math.round(i.score*c))),ye("prize",ws.format(Math.round(i.coins*c))),l<1&&(wu=requestAnimationFrame(a))}a(r)}const F1=new Map([["ArrowUp","throttle"],["KeyW","throttle"],["ArrowDown","brake"],["KeyS","brake"],["ArrowLeft","left"],["KeyA","left"],["ArrowRight","right"],["KeyD","right"],["Space","jump"]]);function O1(i,t,e){const n=e*Math.PI/180,s=i*Math.PI/180,r=t*Math.PI/180,a=Math.cos(n)*Math.sin(r)*Math.cos(s)+Math.sin(n)*Math.sin(s);return Math.asin(ue(a,-1,1))*180/Math.PI}class B1{constructor(t){this.prefs=t,window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(this.cursor=e.clientX/innerWidth*2-1)}),window.addEventListener("keydown",e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement)return;const n=F1.get(e.code);n&&(e.code==="Space"&&!document.getElementById("home").hidden||(e.preventDefault(),!e.repeat&&(n==="jump"&&(this.jump=!0),this.active.set(e.code,n))))}),window.addEventListener("keyup",e=>this.active.delete(e.code)),document.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("pointerdown",s=>{s.preventDefault(),e.setPointerCapture(s.pointerId),e.dataset.action==="jump"&&(this.jump=!0),e.classList.add("pressed"),this.active.set(String(s.pointerId),e.dataset.action)});const n=s=>{this.active.delete(String(s.pointerId)),this.held(e.dataset.action)||e.classList.remove("pressed")};e.addEventListener("lostpointercapture",n),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)}),window.addEventListener("orientationchange",()=>{this.neutral=void 0,this.angle=void 0,this.arrows()})}prefs;active=new Map;angle;jump=!1;listening=!1;menu=!1;cursor=0;neutral;get parallax(){return this.angle===void 0?this.cursor:ue((this.angle-(this.neutral??0))/20,-1,1)}sample=t=>{if(t.beta==null||t.gamma==null||!Number.isFinite(t.beta+t.gamma))return;const e=screen.orientation?.angle??window.orientation??0,n=this.angle;this.angle=O1(t.beta,t.gamma,e),this.neutral??=this.angle,n===void 0&&this.arrows()};listen(t){t!==this.listening&&(this.listening=t,t?window.addEventListener("deviceorientation",this.sample):(window.removeEventListener("deviceorientation",this.sample),this.angle=this.neutral=void 0))}setMenu(t){this.menu=t;const e=window.DeviceOrientationEvent;t&&e&&window.isSecureContext&&this.listen(!0),!t&&this.prefs.control!=="tilt"&&this.listen(!1),this.arrows()}arrows(){Me("arrows",this.prefs.control==="touch"||this.angle===void 0)}async sensor(t=!1){if(this.arrows(),this.prefs.control==="touch")return this.menu||this.listen(!1),!1;try{const e=window.DeviceOrientationEvent;if(!e||!window.isSecureContext||this.angle===void 0&&e.requestPermission&&await e.requestPermission()!=="granted"||(this.listen(!0),this.angle===void 0&&await new Promise(n=>setTimeout(n,550)),this.angle===void 0))throw Error();return t&&(this.prefs.calibration=this.angle),ye("sensor",t?"Kalibrasyon tamamlandı.":"Telefonu dengede tutun."),!0}catch{return ye("sensor","Sensör yok veya izin kapalı. Yön tuşları etkin."),this.arrows(),!1}}clear(){this.active.clear(),this.jump=!1;for(const t of document.querySelectorAll("#pads button"))t.classList.remove("pressed")}held(t){for(const e of this.active.values())if(e===t)return!0;return!1}read(){const{control:t,calibration:e,sensitivity:n,deadZone:s}=this.prefs;let r=+this.held("right")-+this.held("left");if(!r&&t==="tilt"&&this.angle!==void 0){const o=this.angle-e;r=Math.sign(o)*ue((Math.abs(o)-s)*n/2200)}const a=this.jump||this.held("jump");return this.jump=!1,{turn:r,push:this.held("throttle"),brake:this.held("brake"),jump:a}}}const Ao=()=>.91+Math.random()*.18;class z1{ctx;bus;buffer;air;wheel;scrape;enabled=!1;previous=-1;previousPass=-1;source(t,e,n=!1,s=0){const r=this.ctx,a=r.createBufferSource();a.buffer=this.buffer,a.loop=n;const o=r.createBiquadFilter();o.type="bandpass",o.Q.value=e,o.frequency.value=t;const l=r.createGain(),c=r.createStereoPanner();return c.pan.value=s,l.gain.value=0,a.connect(o).connect(l).connect(c).connect(this.bus),a.onended=()=>{a.disconnect(),o.disconnect(),l.disconnect(),c.disconnect()},a.start(0,Math.random()*1.6),{tone:o,gain:l,noise:a,pan:c}}ambient(t,e,n,s,r){const a=this.ctx,o=this.source(t,e,!0,s);o.gain.gain.value=n;const l=a.createOscillator(),c=a.createGain();l.frequency.value=r,c.gain.value=n*.65,l.connect(c).connect(o.gain.gain),l.start()}start(t){if(this.enabled=t,!t){this.suspend();return}if(window.AudioContext){if(!this.ctx){const e=this.ctx=new AudioContext;this.buffer=e.createBuffer(1,e.sampleRate*4,e.sampleRate);const n=this.buffer.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;this.bus=e.createGain();const s=e.createDynamicsCompressor();s.threshold.value=-15,s.ratio.value=4,this.bus.connect(s).connect(e.destination),this.air=this.source(430,.56,!0),this.wheel=this.source(1350,1.25,!0),this.scrape=this.source(2250,1.6,!0),this.ambient(655,.68,.062,.76,.16),this.ambient(137,1.25,.083,-.42,.083),this.ambient(425,5,.043,-.63,.44),this.ambient(865,6,.023,.39,.71),this.ambient(237,8,.039,-.31,.29)}this.previous=-1,this.bus.gain.setTargetAtTime(.85,this.ctx.currentTime,.045),this.ctx.resume()}}accent(t,e,n,s,r,a=0,o=1.2){if(!this.ctx||!this.enabled)return;const l=this.ctx.currentTime,c=this.source(t*Ao(),o,!1,a);return c.tone.frequency.exponentialRampToValueAtTime(e*Ao(),l+r*.84),c.gain.gain.linearRampToValueAtTime(n*Ao(),l+s),c.gain.gain.exponentialRampToValueAtTime(1e-4,l+r),c.noise.stop(l+r+.04),c}ride(t,e,n,s,r){if(!this.enabled||!this.ctx)return;const a=this.ctx.currentTime,o=t/25;this.air.gain.gain.setTargetAtTime(.44*o*o,a,.13),this.wheel.gain.gain.setTargetAtTime(r?0:(.15+.045*Math.cos(2*e)*n)*o,a,.042),this.wheel.tone.frequency.setTargetAtTime(760+o*900,a,.09),this.scrape.tone.frequency.setTargetAtTime(930+1600*o,a,.062),this.scrape.gain.gain.setTargetAtTime(r?0:.33*Math.sqrt(o)*s,a,.043);const l=Math.floor((e+Math.PI-1.35)/Math.PI)%2;this.previous>=0&&l!==this.previous&&!r&&n>.3&&s<.1&&this.accent(1100+o*520,590,.1*n,.023,.21,l?.58:-.58),this.previous=l}lift(){this.accent(1240,235,.215,.018,.19)}land(){this.accent(610,93,.48,.006,.2),this.accent(1890,691,.085,.014,.11)}pass(t){if(!this.ctx||!this.enabled||Math.abs(t)<.01||this.ctx.currentTime-this.previousPass<.14)return;const e=Math.abs(t),n=this.ctx.currentTime,s=Math.sign(t);this.previousPass=n;const r=this.accent(495+520*e,367,.31*e,.17,.78,s*.53,.72);r?.pan.pan.linearRampToValueAtTime(s*.95,n+.32),r?.tone.frequency.setTargetAtTime(245,n+.68,.09),this.accent(218+59*e,107,.47*e,.16,.76,s*.67,2.7)}hit(t,e,n){this.accent(742,110,.28+.65*t,.007,.23+t*.15,n*.38,.74),this.accent(2820,613,.17*t,.011,.29,n*.25),e&&(this.accent(241,57,.79,.026,.65,0,.58),this.accent(2010,320,.36,.36,2.1,n*.29,.87))}rest(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const e of[this.air,this.wheel,this.scrape])e.gain.gain.setTargetAtTime(0,t,.025)}suspend(){this.rest(),this.ctx?.suspend()}}const Ee=Xu(),fe=Ee.settings;N1();await G_();const xn=new D1(fe),An=new B1(fe),Nn=new z1;let Bt=new yl,Ru=new Oh,Cu=Ee.bestScore,ge="home",Is=!1,_a=0,Je=0,Pu=0,wa=0,ca=0,Bi=0,xi=0,Ts=0,ha=0;const Qr=1/120;function bl(){Ee.record=Math.max(Ee.record,Bt.distance),Ee.bestScore=Math.max(Ee.bestScore,Bt.score),Ee.topSpeed=Math.max(Ee.topSpeed,Bt.maxSpeed),Ee.coins+=Bt.coins-_a,_a=Bt.coins,mr(Ee),wa=Bt.elapsed}function li(i){Is=!!i;const t=ge==="crash"||ge==="paused";Me("overlay",t&&!Je||Is),Me("menu",i==="menu"),Me("instructions",i==="instructions"),Me("summary",t&&!Is&&!Je),Me("cinema",Je>0),Me("home",ge==="home"),Me("hud",ge==="play"),ql(Ee),An.setMenu(ge==="home"),An.arrows(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function Aa(i=!0){Je>0||(An.clear(),Yl(),Je=0,i&&(Bt=new yl,Ru=new Oh,Cu=Ee.bestScore,_a=wa=0,xn.reset()),ge="play",Nn.start(fe.sound),An.sensor(),ca=Bi=xi=Ts=ha=0,Tu(Bt),li(),matchMedia("(pointer: coarse)").matches&&document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().then(()=>Lu()).catch(()=>{}))}async function Lu(){const i=screen.orientation;try{await i?.lock?.("landscape")}catch{}}function Ra(i){ge==="play"&&(ge=i?"crash":"paused",Nn.rest(),i?(Pu=Je=2.05+.55*i.strength,xn.beginCrash(Bt,i),Nn.hit(i.strength,!0,i.nx)):Bt.cancelCharge(),An.clear(),bl(),i||Au(Bt,!1),li())}function Iu(){Yl(),ge="home",Je=0,Bt=new yl,_a=wa=0,Nn.suspend(),xn.reset(),li(),xn.draw(Bt,1/30,!0)}function k1(){Je||(Is?li():ge==="play"?Ra():ge==="paused"?Aa(!1):ge==="crash"&&Iu())}function Du(){fe.camera=fe.camera==="fps"?"tps":"fps",mr(Ee)}function Uu(){for(const i of["control","quality","fps","sensitivity","deadZone"])Ht(i).value=String(fe[i]);Ht("audio").checked=fe.sound,Ht("dev").checked=fe.dev,Ht("shake").checked=fe.shake,Ht("dynamicFov").checked=fe.dynamicFov,ye("sensValue","%"+fe.sensitivity),ye("deadValue",fe.deadZone+"°"),Me("tiltConfig",fe.control==="tilt")}function V1(){Uu(),Me("refreshRow",ge==="home"&&!0),ye("appVersion","Sürüm "+Ht("version").textContent),li("menu"),fe.control==="tilt"&&An.sensor()}Ht("menu").addEventListener("input",i=>{const t=i.target;switch(t.id){case"control":fe.control=t.value,An.sensor();break;case"quality":fe.quality=t.value,xn.configure();break;case"fps":fe.fps=Number(t.value);break;case"audio":fe.sound=t.checked;break;case"dev":fe.dev=t.checked;break;case"shake":case"dynamicFov":fe[t.id]=t.checked;break;case"sensitivity":case"deadZone":fe[t.id]=Number(t.value);break}mr(Ee),Uu(),ql(Ee)});Ht("calibrate").onclick=async()=>{await An.sensor(!0)&&mr(Ee)};Me("serverRow",!!window.configureUpdateSource);Ht("source").onclick=()=>{window.configureUpdateSource?.()};Ht("refresh").onclick=()=>{ge==="home"&&location.reload()};Ht("settings").onclick=Ht("options").onclick=V1;Ht("close").onclick=Ht("closeHelp").onclick=()=>li();Ht("hint").onclick=()=>li("instructions");Ht("sound").onclick=()=>{fe.sound=!fe.sound,mr(Ee),ql(Ee)};Ht("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen().then(Lu).catch(()=>{})};document.addEventListener("fullscreenchange",()=>{Ht("full").innerHTML=pn(document.fullscreenElement?"shrink":"expand")});Ht("start").onclick=Ht("retry").onclick=()=>Aa();Ht("resume").onclick=()=>Aa(ge==="crash");Ht("pause").onclick=()=>Ra();Ht("back").onclick=Iu;Ht("camera").onclick=Du;window.addEventListener("keydown",i=>{i.repeat||(i.code==="Escape"||i.code==="KeyP"?k1():i.code==="KeyC"&&ge==="play"?Du():i.code==="Enter"&&!Is&&document.activeElement===document.body&&ge!=="play"&&Aa(ge!=="paused"))});function jl(){An.clear(),ge==="play"&&Ra(),Nn.suspend()}window.addEventListener("blur",jl);window.addEventListener("pagehide",jl);document.addEventListener("visibilitychange",()=>{document.hidden&&jl()});function G1(i){ha+=i;const t=An.read();for(;ha>=Qr;){const e=Bt.distance,n=Bt.airborne,s=Bt.coins;Bt.step(Qr,t),n!==Bt.airborne&&(Bt.airborne?Nn.lift():Nn.land());const r=xn.traffic.update(Qr,Bt.distance,Bt.x,Bt.speed,Bt.elapsed),a=xn.roadside.objects.encounter(Bt,e),o=Ru.resolve(Bt,r.contact,a);if(o?.fatal){Ra(o);break}o?Nn.hit(o.strength,!1,o.nx):r.pass&&Nn.pass(r.pass),r.near&&!o&&!Bt.stumble&&Bt.reward(r.near),Bt.coins!==s&&bl(),ha-=Qr}ge==="play"&&Nn.ride(Bt.speed,Bt.phase,Bt.drive,Bt.brake,Bt.airborne),Bt.elapsed-wa>5&&bl(),Tu(Bt)}function Nu(i){requestAnimationFrame(Nu);const t=ge==="home";if(document.hidden||!t&&ge!=="play"&&Je===0){Ts=xi=0;return}const e=t?Is?12:24:fe.fps,n=1e3/e;if(Bi&&i-Bi<n-.8)return;const s=ca?Math.min(.1,(i-ca)/1e3):1/e;if(ca=i,Bi=Bi&&i-Bi<n*2?Bi+n:i,ge==="play"&&G1(s),Je>0){Je=Math.max(0,Je-s),xn.draw(Bt,s,!1,0,1-Je/Pu),Je||(Au(Bt,!0,Ee.bestScore,Bt.score>Cu),li());return}if(xn.draw(Bt,s,t,An.parallax),!xi||i-xi>3e3){xi=i,Ts=0;return}if(Ts++,i-xi>=1e3){const r=Ts*1e3/(i-xi);t||xn.adapt(r),fe.dev&&ye("stats",Math.round(r)+" FPS · "+xn.stats()),xi=i,Ts=0}}li();xn.draw(Bt,.3,!0);window.gameReady?.();Me("loading",!1);requestAnimationFrame(Nu);
