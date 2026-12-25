const Ul={body:["anatolia","coastal"],hair:["crop","short"],shirt:["cotton","sunset"],bottom:["casual","speed"],helmet:["street","aero"],gloves:["wrist","racer"],knees:["cap","guard"],elbows:["basic","padded"],socks:["crew","technical"],boot:["street","bosphorus"],frame:["composite","alloy"],wheels:["76mm","102mm"]},cp={body:["skin.warm","skin.tan"],hair:["hair.chestnut","hair.dark"],shirt:["knit.ash","technical.sunset"],bottom:["twill.charcoal","lycra.ink"],helmet:["shell.slate","shell.ivory"],gloves:["webbing.black","grip.rubber"],knees:["shell.black","kevlar.carbon"],elbows:["foam.grey","shell.black"],socks:["knit.cream","knit.charcoal"],boot:["pe.graphite","shell.ivory"],frame:["pa.graphite","alloy.flame"],wheels:["pu.smoke","pu.ivory"]},fc=Object.keys(Ul),lp=fc.flatMap(i=>["starter","pro"].map((t,e)=>{const n=Ul[i][e];return Object.freeze({category:i,series:t,id:i+"."+n,model:i+"/"+n,material:cp[i][e]})}));function Ru(i){return Object.freeze(Object.fromEntries(fc.map(t=>[t,i])))}const Iu=Ru("starter");Ru("pro");const Za=Object.freeze({...Iu,helmet:"none",elbows:"none",knees:"none"}),Ec=i=>Object.fromEntries(fc.map(t=>{const e=i[t];return[t,t+"."+(e==="none"?"none":Ul[t][e==="starter"?0:1])]}));function Lu(i){const t={...Za};for(const e of lp)i?.[e.category]===e.id&&(t[e.category]=e.series);return t}const hp={lift:[12],land:[33],brake:[9,41,7],metal:[16],hole:[23,31,25],tap:[20],fall:[53,43,75],ramp:[15,25,8],bump:[14,39,9]},fp=i=>i==="fall"?4:i==="land"||i==="hole"||i==="tap"?3:i==="brake"?1:2;class up{constructor(t){this.settings=t}settings;until=0;rank=0;brakeAt=0;pulse(t,e=1,n=performance.now()){const s=fp(t);if(!this.settings.haptics||!navigator.vibrate||n<this.until&&s<=this.rank)return;if(t==="brake"){if(n<this.brakeAt)return;this.brakeAt=n+1220}this.rank=s,this.until=n+(s===4?500:130);const r=Math.min(1.3,Math.max(.18,e*this.settings.intensity/70));try{return navigator.vibrate(hp[t].map((o,a)=>a%2?o:Math.max(5,Math.round(o*r))))}catch{return!1}}}const ds=[{level:0,from:0,debrisGap:98,trafficGap:75,speedSpread:.5,changeChance:.14,decisionTime:6.5},{level:1,from:250,debrisGap:78,trafficGap:43,speedSpread:.78,changeChance:.36,decisionTime:4.6},{level:2,from:500,debrisGap:60,trafficGap:31,speedSpread:1.02,changeChance:.58,decisionTime:3.4},{level:3,from:1e3,debrisGap:52,trafficGap:27,speedSpread:1.16,changeChance:.76,decisionTime:2.7},{level:4,from:2e3,debrisGap:46,trafficGap:19,speedSpread:1.27,changeChance:.86,decisionTime:2.2}],pe={airPerSecond:100,perfectLanding:150,rampClear:200,minEventGap:[64,54,41,35,30],workStart:198,workStep:252,workLength:76,workChance:[1,.65,.73,.86,.94],rampChance:[1,.36,.43,.49,.54],maxShift:24,doorChance:[0,.42,.54,.64,.68],doorWarning:50,doorDuration:1.34,rampLengths:[4.8,4.5,5.1],rampHeights:[.72,.81,.68],maxLaunch:6.15,minRampSpeed:5.2,waterHold:1.22,wetGrip:.51,wetBrakes:.58,potholeDepth:[.032,.068,.128],curveSlip:[.48,.66,.81,.94,1],bumpSpeed:11};function Oi(i){for(let t=ds.length-1;t>0;--t)if(i>=ds[t].from)return ds[t];return ds[0]}function he(i){if(i<=88)return 0;const t=Math.min(1,(i-88)/142);return t*t*t*(10-15*t+6*t*t)*(6.65*Math.sin((i-120)/57)+1.48*Math.sin((i-92)/27.5))}const $a=i=>(he(i+1)-he(i-1))*.5,dp=i=>(he(i+2)-2*he(i)+he(i-2))*.25,qs=i=>-Math.atan($a(i));function Wo(i){const t=Math.min(1,Math.max(0,(i-ds[2].from)/115));return 3.5-.32*t*t*(3-2*t)*Math.sin(i/112)**4}function Hi(i){return 2*Wo(i)+.5}const Xo=pe.workStart,Yo=pe.workStep;let Nl=0;function tc(){return Nl}function pp(i){Nl=i>>>0}function rn(i,t=0){let e=Math.imul(i+169^Nl,73244475)^Math.imul(t+415,668265261);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}const uc=i=>rn(i,1)<.5?-1:1,Rr=i=>Xo+Yo*i+Math.floor(rn(i,2)*pe.maxShift),Gr=i=>Math.floor((i-Xo)/Yo);function Po(i){return i<0?!1:i<=1||rn(i,3)<pe.workChance[Oi(Xo+i*Yo).level]}function Uu(i){return i===0||i>1&&rn(i,4)<pe.rampChance[Oi(Xo+i*Yo).level]}function P0(i){const t=Gr(i);if(!Po(t))return-1;const e=i-Rr(t);return e>=0&&e<=pe.workLength?uc(t)===1?3:0:-1}function Bc(i,t){if(t!==0&&t!==3)return 1/0;const e=Math.max(0,Gr(i));for(let n=e;n<=e+1;n++){if(!Po(n)||(uc(n)===1?3:0)!==t)continue;const s=Rr(n)-i;if(s>=-76)return Math.max(0,s)}return 1/0}const Cc=["debris","hole","debris","cover","puddle","bump","debris","puddle","hole","cover","debris","bump","cover","hole","debris"],Eh=[0,.5,-1,-.5,1,1.5,-1.5],ec=[],Ap=[];let Ls=1/0,Sr=-1/0,Nu=-1;function nr(i,t,e,n,s,r,o,a){const c=ec.length,l=Ap[c]??={};l.id=t,l.station=e,l.lane=n,l.type=i,l.x=he(e)+n*Wo(e),l.halfWidth=s*.5,l.halfDepth=r*.5,l.height=o,l.variant=a,l.yaw=qs(e),l.z=0,ec.push(l)}function mp(i){Ls=Math.floor(i/128)*128-384,Sr=Ls+1216,Nu=tc(),ec.length=0;for(let t=0;t<ds.length;t++){const{from:e,debrisGap:n}=ds[t],s=ds[t+1]?.from??1/0;if(s<Ls||e>Sr)continue;const r=Math.max(0,Math.min(.28,1-pe.minEventGap[t]/n));for(let o=Math.max(0,Math.floor((Ls-e)/n)-1);e+n*o<Sr;o++){const a=o+t*33011,c=a===0?62:e+n*(o+.52+(rn(a,8)-.5)*r);if(c<Ls||c>Sr||s-c<n*.36)continue;const l=Gr(c+24);if(Po(l)&&c>=Rr(l)-24&&c<Rr(l)+pe.workLength+22)continue;const h=Cc[(a+(t?Math.floor(rn(t,42)*Cc.length):0))%Cc.length],u=a===0?0:Eh[Math.floor(rn(a,6)*Eh.length)]+(rn(a,18)-.5)*.105,f=Math.floor(rn(a,7)*3);switch(h){case"debris":nr(h,a,c,u,.1,.1,.05,a?Math.floor(rn(a,9)*6):0);break;case"ramp":break;case"hole":nr(h,a,c,u,.45+f*.185,.42+f*.17,pe.potholeDepth[f],f);break;case"puddle":nr(h,a,c,u,1.5+f*.42,3.45+f*.85,.006,0);break;case"cover":nr(h,a,c,u,.68,.64,[.005,-.038,.062][f],f);break;case"bump":{const d=rn(a,10)<.5?-1:1,p=f===1;nr(h,a,c,d*1.5,2.98,p?.65:2.05+f*.32,p?.067:.089+f*.012,+p);break}}}}for(let t=Math.max(0,Gr(Ls)-1);Xo+t*Yo<Sr;t++){if(!Po(t)||!Uu(t))continue;const e=Rr(t)+30+rn(t,11)*6,n=Math.floor(rn(t,12)*3);nr("ramp",-1-t,e,uc(t)*(1.46+rn(t,13)*.09),2.36,pe.rampLengths[n],pe.rampHeights[n],n)}}function vs(i){return(i<Ls+96||i>Sr-288||Nu!==tc())&&mp(i),ec}function dc(i,t,e,n=0){const s=e-i.x,r=i.station-t;if(Math.abs(r)>i.halfDepth+1+n)return!1;const o=Math.cos(i.yaw),a=Math.sin(i.yaw),c=(s*o-r*a)/(i.halfWidth+n),l=(s*a+r*o)/(i.halfDepth+n);return i.type==="puddle"||i.type==="hole"||i.type==="cover"&&i.variant!==1?c*c+l*l<1:Math.abs(c)<=1&&Math.abs(l)<=1}function Dr(i,t,e){return .5+((t-i.station)*Math.cos(i.yaw)-(e-i.x)*Math.sin(i.yaw))/(2*i.halfDepth)}function kl(i,t){return t<0||t>1?0:i.type==="ramp"?t*i.height:i.type==="bump"?i.height*Math.sin(t*Math.PI)**2:i.type==="cover"?i.height*Math.min(1,10*t,10*(1-t)):0}function Bh(i,t){if(t===1||t===2)return 1/0;for(const e of vs(i))if(!(e.type!=="bump"||e.station<i||e.station>i+72)&&(t===0&&e.lane<0||t===3&&e.lane>0))return e.station-i;return 1/0}function Tc(i,t){for(const e of vs(i))if(!(Math.abs(i-e.station)>4||e.type!=="bump"||!dc(e,i,t)))return kl(e,Dr(e,i,t));return 0}const Jt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),xe=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),qn=i=>5-2.55*Math.sin(i/61)+1.25*Math.cos(i/30)-.6*Math.sin(i/24),qe=i=>-2.55/61*Math.cos(i/61)-1.25/30*Math.sin(i/30)-.025*Math.cos(i/24),mo={id:"street-76",maxSpeed:24.5,push:5.04,drag:.00565,grip:1,brake:6.9};function gp(i){const t=i.frame==="pro",e=i.wheels==="pro",n=i.boot==="pro";return{...mo,id:e?"bosphorus-01":"street-76",maxSpeed:e?25.5:mo.maxSpeed,push:mo.push+(t?.19:0)+(n?.07:0),drag:e?.0053:mo.drag,grip:n?1.035:1,brake:n?7.1:6.9}}const Dc=9.81,Ch=.72,Th=.31;class ku{constructor(t=mo){this.gear=t}gear;speed=0;maxSpeed=0;distance=0;x=1.75;vx=0;steer=0;drive=0;brake=0;phase=0;elapsed=0;combo=0;bestCombo=0;near=0;coins=0;bonus=0;lastPass=-10;height=0;airborne=!1;prepare=0;landing=0;landForce=0;landings=0;tilt=qe(0);tuck=0;sway=0;acceleration=0;edgeHit=!1;edgeVelocity=0;edgeSide=0;rubbing=0;stumble=0;stumbleSide=0;jumps=0;jumpChain=0;jumpPower=0;brace;approach=0;takeoff=0;descending=0;departure=0;flightSlope=0;deckSpeed(t){const e=this.vx+$a(this.distance)*this.speed;return Math.max(0,this.speed*Math.cos(t.yaw)-e*Math.sin(t.yaw))*t.height/(2*t.halfDepth)}fallSource;rainGrip=0;aero=0;wet=0;inWater=!1;bump=0;kick=0;bend=0;lean=0;lift=0;rampAir=!1;flightTime=0;rampCount=0;rampPoints=0;cue;get deckUnderfoot(){return this.current}current;deck={};contactId=NaN;rampId=NaN;slipTime=0;exit=0;precise=!1;takeoffX=0;airTurn=0;notice="";detail="";noticeUntil=0;travelPoints=0;activeLine=0;cleanTime=0;recoverTime=0;recoverDuration=0;strength=0;cleared=0;cooldown=0;worldY=qn(0);vertical=0;charge=0;impact=0;jumpHeld=!1;moving=!1;get score(){return Math.floor(this.travelPoints)+this.bonus}get air(){return this.airborne?Jt(this.height/.45):0}get charging(){return this.charge>0}get power(){return this.charge/Ch}get canJump(){return!this.airborne&&!this.charging&&!this.cooldown&&this.stumble<.12}cancelCharge(){this.prepare=this.charge=0,this.jumpHeld=!1}notify(t,e,n=1.45){this.notice=t,this.detail=e,this.noticeUntil=this.elapsed+n}stagger(t,e){this.strength=this.stumble=t,this.stumbleSide=e,this.recoverTime=this.recoverDuration=.27+.7*t,this.speed*=1-.61*t,this.drive*=.15,this.vx=e*(.65+1.3*t),this.cancelCharge(),this.cleared=this.combo=this.jumpChain=this.cleanTime=0}clearObstacle(t){this.airborne&&!this.cleared&&(this.cleared=t?100:50)}finishJump(){if(this.rampAir){this.rampAir=!1;const e=this.speed*qe(this.distance)-this.vertical,n=Math.abs(this.x-he(this.distance)-this.takeoffX-this.departure*this.flightTime);if(this.stumble>0||e>7.7||n>1.65||this.airTurn>.72&&Math.abs(this.departure)<.8){e>7.8&&this.airTurn>.42||n>3.6?this.fallSource="landing":this.stagger(.65,this.vx>0?-1:1);return}const r=n<.55&&this.airTurn<.22&&e<7.5,o=Math.round(this.flightTime*pe.airPerSecond),a=pe.rampClear+o+(r?pe.perfectLanding:0);this.rampCount++,this.rampPoints+=a,this.jumps++,this.chain(),this.coins+=r?8:5,this.bonus+=a,this.notify((r?"KUSURSUZ İNİŞ":"RAMPA")+" +"+a,"HAVADA "+this.flightTime.toFixed(2).replace(".",",")+" sn  ·  +"+o,1.9),this.cleared=0;return}if(!this.cleared){this.jumpChain=0;return}this.jumps++,this.jumpChain++,this.chain(),this.bestCombo=Math.max(this.bestCombo,this.jumpChain);const t=Math.min(5,this.jumpChain-1)*25;this.bonus+=this.cleared+t,this.coins+=this.cleared/25,this.notify((this.cleared===100?"KUSURSUZ ZIPLAMA":"ZIPLAMA")+" +"+this.cleared,t?"KOMBO ×"+this.jumpChain+"  +"+t:"+"+this.cleared/25+" altın"),this.cleared=0}launch(t,e){this.airborne=!0,this.flightTime=this.airTurn=0,this.takeoffX=this.x-he(this.distance),this.worldY=qn(this.distance)+this.height,this.departure=this.vx,this.flightSlope=$a(this.distance),e&&(t=Math.min(pe.maxLaunch,t),this.takeoff=Jt(t/pe.maxLaunch)),this.vertical=t+this.speed*qe(this.distance),this.rampAir=!!e&&this.rampId!==e.id&&this.speed>=pe.minRampSpeed,this.rampAir&&(this.rampId=e.id),this.current=void 0}jump(t,e,n){this.cooldown=Math.max(0,this.cooldown-t),this.impact=Math.max(0,this.impact-t);const s=1-this.impact/Th;if(this.landing=this.impact>0?Math.sin(Math.PI*Math.sqrt(s)):0,n&&this.charging&&this.cancelCharge(),e&&!n&&(this.charging||!this.jumpHeld&&this.canJump))this.charge=Math.min(Ch,this.charge+t),this.prepare=xe(this.prepare,.28+.72*Math.sqrt(this.power),24,t);else if(!e&&this.charging){this.jumpPower=this.power,this.cancelCharge();const r=this.current?.type==="ramp"?this.current:void 0,o=1.78+1.63*Math.sqrt(this.jumpPower);if(r&&Dr(r,this.distance,this.x)>.76){const a=Jt((Dr(r,this.distance,this.x)-.76)/.18);this.launch(this.deckSpeed(r)+o*(.48+.29*a),r)}else this.launch(o)}this.jumpHeld=e}step(t,e){const{gear:n}=this;this.cue=void 0,this.bump=xe(this.bump,0,6,t),this.kick=xe(this.kick,0,12,t),this.wet=Math.max(.78*this.rainGrip,this.wet-t/pe.waterHold),this.brace&&(this.brace.hold?this.brace.hold=Math.max(0,this.brace.hold-t):this.brace.amount=Math.max(0,this.brace.amount-t*1.7),this.brace.amount||(this.brace=void 0)),this.elapsed+=t,this.cleanTime+=t,this.recoverTime=Math.max(0,this.recoverTime-t),this.stumble=this.recoverTime?this.strength*Math.sin(Math.PI*.5*this.recoverTime/this.recoverDuration):0,this.jump(t,!!e.jump,e.brake),this.rubbing*e.turn<.28&&(this.rubbing=0);const s=this.speed/n.maxSpeed,r=!this.airborne&&!this.charge&&!this.rubbing,o=Jt(e.turn,-1,1)*Jt(this.speed/2)*(1-.81*this.stumble);this.steer=xe(this.steer,o,this.airborne?3:14-5*s,t);const a=+(!this.airborne&&e.brake);this.brake=xe(this.brake,a,a?9:12,t),this.drive=xe(this.drive,+(e.push&&r&&!e.brake)*(1-this.landing*.68)*(1-this.stumble),r?8:17,t),this.tuck=xe(this.tuck,Jt(-this.tilt*14)*Jt(this.speed/14)*(1-this.brake),4,t);const c=Jt((this.speed-12)/8)*Jt(1-1.55*Math.abs(this.steer))*(1-this.brake)*(1-this.stumble)*(1-this.air)*(1-this.prepare)*(1-this.landing);this.aero=xe(this.aero,Jt(c),c>this.aero?3.4:8,t);const l=.61+.095*this.aero+.7*Math.sqrt(s)+.48*Math.max(0,this.tilt);this.phase=(this.phase+Math.PI*2*l*this.drive*t)%(2*Math.PI),(e.push||this.speed>0)&&(this.moving=!0);const h=1/Math.sqrt(1+this.tilt*this.tilt),u=Dc*h,f=1-.33*Math.cos(2*(this.phase-.24)),d=n.push*this.drive*f*Jt(1-.79*s*s)*(1-.15*Math.abs(this.steer)),p=n.drag*this.speed*this.speed*(1-.17*this.tuck-.071*this.aero*(1-this.tuck)),g=.028*u+.39*this.steer*this.steer,A=n.brake*h*this.brake*(.81+.19*Jt(this.speed/6))*(1-this.wet*(1-pe.wetBrakes)),m=this.airborne?-p:((this.rubbing?-6.4:d*(1-this.brake))-u*this.tilt-A-g)*h-p,v=this.speed;this.speed=this.moving?Jt(v+t*m,0,n.maxSpeed):0,this.speed===0&&(e.brake||this.rubbing)&&(this.moving=!1),this.acceleration=xe(this.acceleration,(this.speed-v)/t,8,t);const M=this.airborne&&this.rampAir,x=1-this.wet*(1-pe.wetGrip),S=dp(this.distance)*this.speed*this.speed;this.bend=xe(this.bend,S,6,t),this.lean=Jt(this.steer+this.bend*.24,-1,1);const _=-Math.sign(this.bend)*Math.max(0,Math.abs(this.bend)-.63*x)*pe.curveSlip[Oi(this.distance).level],E=this.steer*n.grip*(3.94+s*1.22)*Jt(this.speed/3)+_,w=this.airborne?.45:(10.8-4.7*s)*x*x,y=(this.airborne?1.1:(23-9*s)*x)*t;this.vx+=M?Jt(e.turn,-1,1)*y:Jt((E-this.vx)*w*t,-y,y),this.speed===0&&!this.airborne&&(this.vx=xe(this.vx,0,14,t));const L=(.153-.096*s)*this.drive*(1-.54*Math.abs(this.steer))*Math.cos(this.phase-.09),C=xe(this.sway,this.airborne?this.sway:L,20,t);this.x+=this.vx*t+C-this.sway,this.sway=C;const R=t*(v+this.speed)*.5,F=this.distance;this.distance+=R,this.x+=M?R*this.flightSlope:he(this.distance)-he(F),this.brace&&(this.brace.box.z+=R+(this.brace.box.vz??0)*t,this.brace.box.x+=(this.brace.box.vx??0)*t),this.activeLine=xe(this.activeLine,Jt(Math.abs(this.vx)/2.2),1.6,t),this.travelPoints+=R*(.24+.42*this.activeLine+.34*Jt(this.combo/3))*(1-this.stumble),this.tilt=qe(this.distance),this.terrain(F,t),this.airborne?(this.flightTime+=t,this.airTurn+=Math.abs(e.turn)*t,this.worldY+=this.vertical*t-.5*Dc*t*t,this.vertical-=Dc*t,this.height=this.worldY-qn(this.distance),this.descending=this.vertical<qe(this.distance)*this.speed?Jt(1-this.height/.85):0,this.height<=this.lift&&(this.height=this.lift,this.airborne=!1,this.takeoff=this.descending=0,this.landForce=Jt((this.speed*this.tilt-this.vertical)/6,.24,1),this.impact=Th,this.cooldown=.43,this.landings++,this.finishJump())):this.height=this.lift;const I=he(this.distance),O=Hi(this.distance)-.32;this.edgeHit=Math.abs(this.x-I)>=O,this.edgeHit&&(this.edgeSide=Math.sign(this.x-I),this.edgeVelocity=this.vx,this.x=I+this.edgeSide*O,this.vx=0),this.maxSpeed=Math.max(this.speed,this.maxSpeed),this.elapsed-this.lastPass>4&&(this.combo=0)}terrain(t,e){this.lift=0,this.approach=0,this.inWater=!1,this.exit&&(this.airborne?this.distance>=this.exit&&(this.clearObstacle(this.precise),this.exit=0):this.exit=0);const n=this.current;this.current=void 0;for(const s of vs(this.distance)){if(s.type==="ramp"&&!this.airborne&&this.speed>1){const c=s.station-this.distance-s.halfDepth;c>0&&c<10&&Math.abs(this.x-he(this.distance)-s.x+he(s.station))<s.halfWidth+.24&&(this.approach=.72*Jt(1-c/Math.max(3,this.speed*.51)))}if(s.type==="debris"||Math.abs(this.distance-s.station)>5||!dc(s,this.distance,this.x))continue;const r=Dr(s,this.distance,this.x),o=kl(s,r);if(this.airborne){this.lift=o,(s.type==="hole"||s.type==="bump"||s.type==="cover"&&s.variant!==0)&&t<s.station&&this.distance>=s.station&&this.height>Math.max(o,0)+.04&&(this.precise=this.height>.34&&Math.abs(this.x-s.x)<s.halfWidth*.62,this.exit=s.station+s.halfDepth+.08);break}this.lift=o;const a=this.contactId!==s.id;this.contactId=s.id,s.type==="ramp"?(this.current=n?.id===s.id?n:Object.assign(this.deck,s),this.approach=.74+.26*Math.sin(r*Math.PI),this.tilt+=this.deckSpeed(s)/Math.max(.1,this.speed)):s.type==="puddle"?(this.wet=1,this.inWater=!0,a&&(this.cue="splash"),this.slipTime+=Math.abs(this.steer)*e,this.speed>16&&this.slipTime>.11&&!this.stumble&&(this.stagger(.43,Math.sign(this.vx)||1),this.slipTime=0)):s.type==="bump"?(a&&(this.cue="bump",this.kick=Jt(this.speed/24)),this.bump=Jt(o/s.height)*.77,this.speed>pe.bumpSpeed&&r>.32&&r<.75&&(this.height=o,this.cancelCharge(),this.launch(.55+.085*(this.speed-pe.bumpSpeed)),Math.abs(this.steer)>.65&&this.speed>16&&this.stagger(.47,Math.sign(this.steer)))):s.type==="cover"&&a?(this.cue="metal",this.kick=s.variant?.62:.22,this.bump=s.variant?.46:.18,s.variant&&this.speed>9&&this.stagger(.22+.12*s.variant,Math.sign(this.steer)||1)):s.type==="hole"&&(this.lift=-s.height*.68*Math.sin(Math.PI*r),a&&(this.cue="hole",this.kick=.33+.33*s.variant,this.bump=this.kick,s.variant===2&&this.speed>=15.5?this.fallSource="hole":s.variant>0?this.stagger(.26+.17*s.variant,this.x>s.x?1:-1):this.speed*=.94));break}if(this.inWater||(this.slipTime=0),!this.airborne&&n?.type==="ramp"&&this.current!==n){const s=Dr(n,this.distance,this.x)>.97,r=s?this.deckSpeed(n):0;this.height>.025&&(this.cancelCharge(),this.launch(r,s?n:void 0))}}chain(){this.combo++,this.lastPass=this.elapsed,this.bestCombo=Math.max(this.bestCombo,this.combo)}reward(t){let e=0;const n=this.cleanTime>2&&Math.abs(this.vx)>1.25&&this.speed>11;for(let s=0;s<t;++s){this.near++,this.chain();const r=Math.min(10,this.combo)*(this.speed>15?5:3);e+=r,this.bonus+=r*10}return n&&(this.bonus+=35),this.notify("YAKIN GEÇİŞ ×"+this.combo+(n?" +35":""),"+"+e+" altın"),this.coins+=e,e}}const Dh=(i,t)=>he(i)+(t-1.5)*Wo(i);function Pn(i,t,e,n,s,r,o,a,c,l,h,u){return{type:i,width:t,length:e,height:n,wheel:s,pace:r,acceleration:o,braking:a,changes:c,turn:l,headway:h,idle:u}}const Cn=[Pn("sedan",1.84,4.58,1.46,.32,1,2.1,5.4,1,1,1,38),Pn("suv",1.96,4.78,1.76,.37,.96,2.02,5.2,.91,1.06,1.02,34),Pn("van",2.08,5.72,2.45,.38,.87,1.81,4.95,.78,1.15,1.08,31),Pn("truck",2.42,8.38,3.58,.47,.77,1.29,4.2,.54,1.25,1.17,24),Pn("taxi",1.78,4.49,1.57,.31,1.05,2.45,5.6,1.24,.93,.96,42),Pn("bus",2.46,10.68,3.26,.48,.73,1.17,4.05,.42,1.38,1.22,22),Pn("dolmus",1.99,5.26,2.18,.35,.94,1.95,5.1,1.09,1.03,1.03,36),Pn("minibus",2.17,6.72,2.8,.41,.85,1.68,4.6,.72,1.19,1.12,29),Pn("motorcycle",.79,2.12,1.66,.3,1.18,3.36,6.15,1.52,.79,.86,58),Pn("cargo",1.88,4.55,1.96,.33,.93,1.98,5.05,.95,1.05,1.04,33),Pn("fastback",1.89,4.86,1.39,.34,1.09,2.63,5.94,1.12,.91,.95,45),Pn("crossover",1.83,4.31,1.62,.345,1.01,2.19,5.35,1.04,.98,.99,40),Pn("delivery",2.12,6.04,2.67,.39,.89,1.75,4.75,.81,1.13,1.1,30)],vp=[[0,0,0,0,1,1,4,4,8,8,10,10,10,11,11,9],[0,0,0,1,1,2,4,4,6,8,9,10,10,11,11,12],[0,0,1,2,3,4,4,5,6,7,8,9,10,11,12,0],[0,1,2,3,4,5,5,6,6,7,7,8,9,11,12,12]],xp={4:16760329,5:15576087,6:16763192,7:3045535,12:15263967},Mp={side:.42,end:.6},wp={side:.33,end:.43},F0=i=>Math.abs(i)<5?Mp:wp,Es={calm:{pace:.94,headway:1.2,decision:1.35,changes:.52,signal:1.52,turn:3.7,horn:.23,flash:.26,patience:4.2},normal:{pace:1,headway:1,decision:1,changes:1,signal:1.26,turn:3.2,horn:.5,flash:.57,patience:3.1},fast:{pace:1.21,headway:.92,decision:.86,changes:1.12,signal:1.08,turn:2.8,horn:.87,flash:.89,patience:1.9},weaver:{pace:1.09,headway:.96,decision:.67,changes:1.65,signal:1.05,turn:2.9,horn:.73,flash:.74,patience:2.3},slow:{pace:.79,headway:1.14,decision:1.53,changes:.38,signal:1.61,turn:3.9,horn:.18,flash:.12,patience:5.6}},Pc=[15001059,3293784,11120818,4348780,14606300,8134693,4211783,14209477,8421239,1975598,4280652,12482612],Fc=[13.4,11.7,10.6,9.5],ir=252,Rc=-45,Ol=52;function Ph(i){const t=P0(i);return t<0?0:1<<t}function Zo(i){return Ph(i-6)|Ph(i+34)}class bp{id=0;driver="normal";active=!1;kind=0;color=0;lane=0;target=0;turn=0;turnLength=0;indicator=0;signalTime=0;advance=0;decision=0;impeded=!1;phase=0;widthScale=1;bias=0;wander=0;frequency=0;headway=1;x=0;vx=0;ahead=0;yaw=0;speed=0;cruise=0;nextSpeed=0;brakeLight=0;bumpUntil=-1/0;inPath=!1;wait=0;cooldown=0;highBeam=0;clearance=1/0;passState="behind";soundDelay=0;box={id:0,x:0,z:0,halfWidth:0,halfDepth:0,height:0,yaw:0,speed:0,vx:0,vz:0};writeBox(){const t=this.box;return t.id=this.id,t.x=this.x,t.z=-this.ahead,t.halfWidth=this.width/2,t.halfDepth=this.halfLength,t.height=Cn[this.kind].height,t.yaw=this.yaw,t.speed=this.speed,t.vx=this.vx,t.vz=-this.speed,t}get halfLength(){return Cn[this.kind].length*.5}get width(){return Cn[this.kind].width*this.widthScale}get mask(){return 1<<this.lane|1<<this.target}get braking(){return this.brakeLight>0}get headlights(){return this.highBeam>.34||this.highBeam>0&&this.highBeam<.18}get flashing(){return this.indicator&&this.signalTime%.7<.39?this.indicator:0}occupies(t){return this.lane===t||this.target===t}position(t){const e=this.turn*this.turn*(3-2*this.turn),n=Wo(t),s=this.bias+this.wander*(.76*Math.sin(this.phase)+.24*Math.sin(this.phase*1.91)),r=s+.43*oi((t-110)/210,0,1)*s*(1-s*s),o=(n-this.width)*.5-.2;return he(t)+n*(this.lane-1.5+e*(this.target-this.lane))+o*r}}const oi=(i,t,e)=>Math.min(e,Math.max(t,i)),Fh=i=>3.2+1.12*i;class _p{wet=0;cars=Array.from({length:Ol},()=>new bp);distance=0;playerX=1.75;seed=1;lastId=0;refill=0;hornLock=0;flashLock=0;escapeLock=0;gaps=[0,0,0,0];writeBoxes(t){let e=0;for(const n of this.cars)n.active&&(t[e++]=n.writeBox());return t.length=e,t}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}spacing(t,e=14){const n=Oi(t),s=n.level>=3?1+.24*Math.sin(t/109):1,r=n.level?oi(1.1-.009*e,.87,1.12):1;return Math.max(16,n.trafficGap*r*s*(.79+.42*this.random()))}spawn(t,e,n,s){const r=this.distance+e;if(Bc(r,t)<58||P0(r-6)===t)return;let o=Zo(r)|1<<t;for(const m of this.cars)if(!(!m.active||Math.abs(m.ahead-e)>16)&&(o|=m.mask,o===15||Math.abs(m.ahead-e)<(r<250?3:1.4)))return;const a=this.cars.find(m=>!m.active);if(!a)return;const c=this.random(),l=vp[t];a.kind=n??(r<252?c<.48?0:c<.78||t===0?1:c<.94||t===1?2:3:l[Math.floor(c*l.length)]);const h=Cn[a.kind];a.color=s??xp[a.kind]??(a.kind===2&&this.random()<.7?Pc[0]:Pc[Math.floor(this.random()*Pc.length)]),a.active=!0,a.id=++this.lastId,a.lane=a.target=t,a.ahead=e;const u=Oi(r),f=this.random(),d=h.changes>.9;a.driver=f<.21?"calm":f<.6?"normal":f<.78&&d?"fast":f<.91&&d?"weaver":"slow";const p=Es[a.driver],g=(Fc[t]+this.random()*2.7-1.35)*Cn[a.kind].pace*p.pace;a.cruise=oi(11.5+(g-11.5)*u.speedSpread,6.2,18),a.speed=a.nextSpeed=a.cruise,a.decision=(.6+this.random())*p.decision*u.decisionTime,a.phase=this.random()*Math.PI*2,a.widthScale=1+(this.random()-.5)*(h.width>2.3?.05:.1);const A=this.random()*2-1;a.bias=Math.sign(A)*(.12+Math.abs(A)*.44),a.wander=.31+this.random()*.13,a.frequency=.038+this.random()*.046,a.headway=h.headway*p.headway*(.96+this.random()*.08),a.turn=a.indicator=a.signalTime=a.advance=a.soundDelay=0,a.x=a.position(r),a.yaw=-Math.atan(a.position(r+1)-a.x),a.vx=-Math.tan(a.yaw)*a.speed,a.passState=e>a.halfLength+.5?"ahead":"behind",a.impeded=a.inPath=!1,a.brakeLight=a.wait=a.cooldown=a.highBeam=0,a.bumpUntil=-1/0,a.clearance=1/0}reset(){for(const t of this.cars)t.active=!1;this.seed=1794,this.distance=this.refill=this.hornLock=this.flashLock=this.escapeLock=0,this.playerX=1.75,this.spawn(1,12,0,14934749),this.spawn(3,18,1,3953516),this.spawn(0,27,4),this.spawn(3,68,5),this.spawn(1,95,1,4475216),this.spawn(2,81,0,11611445),this.spawn(0,118,8,2507860),this.spawn(3,144,3,14343385);for(let t=0;t<4;t++){let e=[118,95,81,144][t];for(;(e+=this.spacing(e))<ir;)this.spawn(t,e);this.gaps[t]=this.spacing(ir),this.spawn(t,[-40,-33,-26,-45][t])}}canMerge(t,e,n,s,r){if(e<0||e>3||Bc(n,e)<112||P0(n-6)===e)return!1;const a=t.lane!==t.target?0:Es[t.driver].signal+.25,c=t.ahead>0?s-t.speed:t.speed-s,l=Math.abs(t.ahead)-t.halfLength;if(l<10||Math.abs(this.playerX-Dh(this.distance,e))<2.33&&l<9+(a+1.35)*Math.max(0,c))return!1;const h=a+Es[t.driver].turn*Cn[t.kind].turn*.5;let u=t.mask|1<<e|Zo(n),f=t.mask|1<<e|Zo(n+t.speed*h);const d=r?.64:.87-Oi(this.distance).level*.055;for(const p of this.cars){if(!p.active||p===t)continue;const g=p.ahead-t.ahead;if(Math.abs(g)<11&&(u|=p.mask),Math.abs(g+(p.speed-t.speed)*h)<11&&(f|=p.mask),u===15||f===15)return!1;if(!p.occupies(e))continue;const A=Math.abs(p.ahead-t.ahead)-p.halfLength-t.halfLength,m=p.ahead>t.ahead?t.speed-p.speed:p.speed-t.speed;if(A<Math.max(6.5,d*Fh(Math.max(t.speed,p.speed)))+Math.max(0,m)*(a+1.65))return!1}return!0}chooseLane(t,e,n,s,r,o){const a=s<95;if(t.target!==t.lane||Math.abs(t.ahead)<16||t.decision>0)return;const c=Es[t.driver];t.decision=a?.35:(.68+this.random()*.64)*o.decisionTime*c.decision;const l=Cn[t.kind];if(!a&&(t.speed<3||!r&&this.random()>o.changeChance*c.changes*l.changes))return;let h=a?t.lane===0?1:-1:r||this.random()<.36?-1:1;if(!this.canMerge(t,t.lane+h,e,n,a)){if(a||!this.canMerge(t,t.lane-h,e,n,!1))return;h=-h}t.target+=h,t.advance=c.signal+this.random()*.25,t.signalTime=0,t.indicator=h;const u=c.turn*l.turn+this.random()*.35,f=s-t.halfLength-4-t.advance*(t.speed+1.5);t.turnLength=oi(t.speed*u,20,Math.max(20,f))}respond(t,e,n,s,r,o){const a=Es[t.driver],c=Math.abs(r)<t.width*.5+.31;if(c&&!t.inPath&&s<5.5&&n>2&&t.cooldown<=0&&this.hornLock<=0&&rn(t.id,31)<a.horn&&(o.horn={kind:t.kind,pan:oi(-r/(1.2+s*.3),-1,1),gain:oi(1-s/10,.4,1),relative:t.speed-n},this.hornLock=3,t.cooldown=10),t.inPath=c,!c||n>t.cruise-2.2||this.distance<3){t.wait=0;return}const l=t.wait;t.wait+=e,l<a.patience&&t.wait>=a.patience&&t.cooldown<=0&&this.flashLock<=0&&rn(t.id,32)<a.flash&&(t.highBeam=.52,t.cooldown=13,this.flashLock=5,o.flash=!0)}plan(t,e,n,s,r){const o=this.distance+t.ahead,a=Bc(o,t.lane);t.highBeam=Math.max(0,t.highBeam-e),t.cooldown=Math.max(0,t.cooldown-e),t.advance>0&&t.advance<=e&&!this.canMerge(t,t.target,o,n,a<95)&&(t.target=t.lane,t.advance=t.indicator=t.signalTime=0,t.decision=1);let c=1/0,l=t.cruise,h=t.mask|Zo(o),u=1/0;for(const L of this.cars){if(!L.active||L.ahead<=t.ahead)continue;const C=L.ahead-t.ahead-t.halfLength-L.halfLength;C<10+Math.max(0,t.speed-L.speed)*2&&(h|=L.mask,u=Math.min(u,L.speed+(C-5.5)*.64)),L.mask&t.mask&&C<c&&(c=C,l=L.speed)}const f=F0(t.speed-n),d=-t.ahead-t.halfLength-f.end;if(d>=0&&d<Math.min(c,36)){const L=this.playerX-t.position(this.distance);(Math.abs(L)<t.width*.5+.84||Math.abs(this.playerX-Dh(this.distance,t.target))<t.width*.5+.86)&&(c=d,l=n),d<19?this.respond(t,e,n,d,L,r):(t.inPath=!1,t.wait=0)}else t.inPath=!1,t.wait=0;t.decision-=e,a<95&&t.lane===t.target&&(t.indicator===0&&(t.decision=0),t.indicator=t.lane===0?1:-1);const p=Math.max(5.5,Fh(t.speed)*t.headway*(1-s.level*.086))*(1+.15*this.wet),g=t.cruise*(1+.036*Math.sin(t.phase*.61))*(1-.08*this.wet),A=c<p+9&&l<g-.7;A&&!t.impeded&&s.level>=1&&(t.decision=0),t.impeded=A,this.chooseLane(t,o,n,a,A,s);const m=a-24-t.halfLength;t.lane===t.target&&m<c&&(c=m,l=0);const v=h===15?Math.max(0,u):1/0;let M=Bh(o,t.lane);t.target!==t.lane&&(M=Math.min(M,Bh(o,t.target))),M<5&&(t.bumpUntil=o+M+t.halfLength+1.5);const x=5.8+3*(Es[t.driver].pace-1),S=o<=t.bumpUntil?x:Math.sqrt(x*x+5.5*Math.max(0,M-t.halfLength-4)),_=Math.min(g,v,S,Math.max(0,l+(c-p)*.64)),E=Cn[t.kind],w=oi((_-t.speed)*1.6,-E.braking*(1-.12*this.wet),E.acceleration);t.nextSpeed=Math.min(t.speed+e*w,l+Math.max(0,c-.35)/e);const y=(t.speed-t.nextSpeed)/e;t.brakeLight=t.nextSpeed<.2&&c<7?.73:oi((y-.28)/2.4,0,1)}replenish(t){const e=Math.min(36,Oi(this.distance).trafficGap*.83);for(let n=0;n<4;n++){let s=0,r=0;for(const o of this.cars)!o.active||!o.occupies(n)||(s=Math.max(o.ahead,s),r=Math.min(o.ahead,r));t>Fc[n]*.68&&ir-s>this.gaps[n]*(1-.008*Math.max(0,t-16))&&(this.spawn(n,ir),this.gaps[n]=this.spacing(this.distance+ir,t)),t<Fc[n]+1&&r-Rc>e&&this.spawn(n,Rc)}}update(t,e,n,s,r){const o={crash:!1,near:0,pass:0};if(t<=0)return o;this.hornLock=Math.max(0,this.hornLock-t),this.flashLock=Math.max(0,this.flashLock-t),this.escapeLock=Math.max(0,this.escapeLock-t);const a=e-this.distance,c=Oi(e);this.playerX=n;for(const l of this.cars)l.active&&this.plan(l,t,s,c,o);this.distance=e;for(const l of this.cars){if(!l.active)continue;const h=l.ahead;if(l.speed=l.nextSpeed,l.ahead+=l.speed*t-a,l.ahead>ir+6||l.ahead<Rc-1){l.active=!1;continue}l.advance>0?l.advance-=t:l.target!==l.lane&&(l.turn=Math.min(1,l.turn+l.speed*t/l.turnLength),l.turn>=1&&(l.lane=l.target,l.turn=l.indicator=l.signalTime=0,l.decision=Math.max(l.decision,1.6*Es[l.driver].decision)));const u=l.x;if(l.phase+=l.speed*t*l.frequency,l.x=l.position(e+l.ahead),l.vx=(l.x-u)/t,l.speed>.03&&(l.yaw=-Math.atan2(l.x-u,l.speed*t)),l.indicator!==0&&(l.signalTime+=t),l.soundDelay-=t,Math.abs(l.ahead)>l.halfLength+2)continue;const f=n-l.x,d=Math.cos(l.yaw),p=Math.sin(l.yaw),g=F0(s-l.speed),A=Math.abs(f*d-l.ahead*p)-l.width/2-g.side;if(Math.abs(f*p+l.ahead*d)<l.halfLength+g.end&&(A<0&&!o.contact&&(o.crash=!0,o.contact={...l.writeBox()}),l.clearance=Math.min(l.clearance,A)),h>0!=l.ahead>0&&l.soundDelay<=0){const v=oi(1-A/4.2,0,1)*oi(Math.abs(l.speed-s)/10,0,1);v>Math.abs(o.pass)&&(o.pass=f>0?-v:v),l.soundDelay=3}const m=l.halfLength+.67;if(l.ahead>m)l.passState==="behind"&&(l.passState="ahead"),l.clearance=1/0;else if(l.passState==="ahead"&&h>=-m&&l.ahead<-m){if(s>7&&s>l.speed+1.2&&l.clearance>0&&l.clearance<.52&&(o.near++,!this.escapeLock&&s>13&&s-l.speed>5&&l.clearance<.21)){const v=f*d-l.ahead*p>0?-1:1;o.escape=v*(1-2*l.clearance)*oi((s-l.speed)/11,.65,1),this.escapeLock=1.15}l.passState="completed"}}return o.crash&&(o.escape=void 0),this.refill-=t,this.refill<=0&&(this.refill=Math.max(.125,.32-c.level*.034-s*.002),this.replenish(s)),o}}const yp={cone:.056,branch:.045,bottle:.038,can:.03,rock:.043,bark:.048,asphalt:.037};function Ic(i,t,e,n,s=0,r=0){const o=(t==="curb"?i.edgeVelocity:i.vx)+R0(i),a=i.speed,c=a-r,l=Math.max(0,n*c-e*(o-s)),h=l/Math.max(.01,Math.hypot(c,o-s));let u;if(t==="curb")u=.019*a+(.057+.0042*a)*Math.abs(i.edgeVelocity);else if(t==="vehicle"||t==="parked"||t==="door"){if(u=.016*a+.008*Math.abs(c)+l*(.067+.018*h),Math.abs(n)<.48){const d=Math.max(0,l-1.25);u+=d*(.026+.0032*a)+Math.max(0,Math.abs(c)-6)*.022}(a<7.8||Math.abs(c)<3.2&&l<3.2)&&(u=Math.min(.49,u)),i.distance<120&&a<13&&(u*=.81),n<-.7&&(u*=.73)}else if(t==="cone"){const d=Math.abs(n);u=.02+a*(.013+.042*d**3)+.022*Math.abs(o)}else u=.04+a*(yp[t]??.038)+Math.abs(o)*.021;const f=.86-.09*h+.047*Math.cos(i.phase*2)-.11*i.stumble;return{source:t,nx:e,nz:n,strength:Jt(u,.19,1),fatal:u>=f,vx:o,speed:a}}const R0=i=>$a(i.distance)*i.speed;class Ou{key="";until=0;curbUntil=0;guidedUntil=0;resolve(t,e,n){let s;if(t.fallSource)return{source:t.fallSource,nx:-Math.sign(t.vx)*.24,nz:.97,strength:.9,fatal:!0,vx:t.vx+R0(t),speed:t.speed};if(e||n?.type==="parked"||n?.type==="door"){const o=e??n,a=n?.type==="door"&&!e,c=Math.cos(o.yaw),l=Math.sin(o.yaw),h=t.x-o.x,u=e?-e.z:n.station-t.distance,f=h*c-u*l,d=h*l+u*c,p=F0(t.speed-(e?.speed??0)),g=o.halfWidth+(e?p.side:a?.25:.42)-Math.abs(f),A=o.halfDepth+(e?p.end:a?.21:.6)-Math.abs(d),m=g<A,v=m?Math.sign(f)*c:Math.sign(d)*l,M=m?-Math.sign(f)*l:Math.sign(d)*c;s=Ic(t,e?"vehicle":a?"door":"parked",v,M,e?.vx,e?.speed);const x=e?"car"+e.id:a?"door":"parked"+n.station,S=!!e&&m&&Math.abs(t.speed-e.speed)<2.2&&Math.abs(t.vx+R0(t)-e.vx)<1.85&&!t.airborne&&!t.stumble,_=x!==this.key||t.elapsed>=this.until;if(S&&(!_&&t.elapsed<this.guidedUntil||_&&(!this.guidedUntil||t.elapsed>this.guidedUntil+1)&&t.speed>7)){_&&(this.key=x,this.guidedUntil=t.elapsed+.66,this.until=t.elapsed+.69,t.brace={box:{...e},amount:1,hold:.36},t.speed*=.983),t.brace&&Object.assign(t.brace.box,e),t.x+=v*(Math.max(0,g)+.003),t.vx*v<0&&(t.vx=0);return}if(s.fatal&&(_||s.strength>.94))return s;if(m&&Math.abs(v)>.58?(t.x+=v*(Math.max(0,g)+.042),t.vx*v<0&&(t.vx=0)):M>0&&(t.speed=Math.min(t.speed,Math.max(0,(e?.speed??0)-.35)),t.distance=Math.max(0,t.distance-Math.min(.15,Math.max(0,m?g:A)))),!_)return;this.key=x,this.until=t.elapsed+.68,m||(t.x+=(h<0?-1:1)*.052),!a&&M>-.52&&!t.airborne&&Math.abs(t.speed-(e?.speed??0))<8&&Math.abs(s.speed-(e?.speed??0))<8&&(t.brace={amount:1,box:{x:o.x,z:e?e.z:t.distance-n.station,yaw:o.yaw,halfDepth:o.halfDepth,halfWidth:o.halfWidth,height:o.height,vx:e?.vx??0,vz:-(e?.speed??0)}})}else if(t.edgeHit){if(t.rubbing||t.elapsed<this.curbUntil){t.speed*=.992;return}if(s=Ic(t,"curb",-t.edgeSide,0),s.fatal)return s;t.x-=t.edgeSide*.135,t.rubbing=t.edgeSide,this.curbUntil=t.elapsed+.53}else if(n){const o=n.type==="cone",a=o?Jt((t.x-n.x)/.28,-.98,.98):Jt((t.x-n.x)*2,-.62,.62);if(s=Ic(t,n.type,a,Math.sqrt(1-a*a)),s.fatal)return s;if(o&&s.strength<.37)return t.speed*=.956,t.bump=.24,s}else return;const r=Math.abs(s.nx)>.3?Math.sign(s.nx):t.x<(e?.x??n?.x??t.x)?-1:1;return t.stagger(s.strength,r),s}}const Gu="traffic-skater.profile.v1";function Sp(){const i={settings:{control:"touch",sensitivity:100,deadZone:3,calibration:0,quality:"medium",fps:60,sound:!0,blood:!0,camera:"tps",dev:!1,shake:!0,dynamicFov:!0,sky:"auto",time:"auto",haptics:!0,intensity:65,motionBlur:!0,replay:!0},coins:0,record:0,topSpeed:0,bestScore:0,inventory:{kitVersion:2,kit:Ec(Za),equipped:"street-76",skates:{"street-76":{}},outfit:"cotton",character:"anatolia"}};try{const t=JSON.parse(localStorage.getItem(Gu)||"{}"),e=t.inventory,n=Ec(Iu),s=e?.kitVersion===void 0&&fc.every(a=>e?.kit?.[a]===n[a]),r=Ec(s?Za:Lu(e?.kit)),o={...i.inventory,...e,kit:r,kitVersion:2,skates:{...i.inventory.skates,...e?.skates},equipped:r.wheels==="wheels.76mm"?"street-76":"bosphorus-01",outfit:r.shirt.slice(6),character:r.body.slice(5)};return{...i,...t,inventory:o,settings:{...i.settings,...t.settings}}}catch{return i}}function qo(i){try{localStorage.setItem(Gu,JSON.stringify(i))}catch{console.warn("Kayıt için depolama alanı kullanılamıyor.")}}const Rh={sun:{clouds:.04,rain:0,wind:1.3},cloud:{clouds:.91,rain:0,wind:3.8},rain:{clouds:1,rain:1,wind:5.1}},Ih=["sun","cloud","rain","cloud","sun","rain","cloud","sun"];class Ep{clouds=0;wet=0;rain=0;night=0;wind=0;elapsed=0;first=!0;step(t,e,n=!1){this.elapsed+=t*(n?.22:1);const s=Math.floor(this.elapsed/49)%Ih.length,r=Rh[e.sky==="auto"?Ih[s]:e.sky]??Rh.sun,o=e.time==="auto"?+(s>=4&&s<=6):+(e.time==="night"),a=this.first?1e3:t;this.first=!1,this.clouds=xe(this.clouds,r.clouds,e.sky==="auto"?.19:1.36,a),this.rain=xe(this.rain,r.rain,e.sky==="auto"?.26:1.6,a),this.wet=xe(this.wet,r.rain,e.sky==="auto"?r.rain?.15:.06:.83,a),this.wind=xe(this.wind,r.wind*(.8+.2*Math.sin(this.elapsed*.75)),.7,a),this.night=xe(this.night,o,e.time==="auto"?.14:1.26,a)}}const Gl="183",Bp=0,Lh=1,Cp=2,yo=1,Tp=2,go=3,xs=0,Tn=1,Je=2,Wi=0,Ir=1,Fo=2,Uh=3,Nh=4,Dp=5,ks=100,Pp=101,Fp=102,Rp=103,Ip=104,Lp=200,Up=201,Np=202,kp=203,I0=204,L0=205,Op=206,Gp=207,zp=208,Qp=209,Vp=210,Hp=211,Wp=212,Xp=213,Yp=214,U0=0,N0=1,k0=2,zr=3,O0=4,G0=5,z0=6,Q0=7,pc=0,qp=1,Jp=2,Mi=0,zu=1,Qu=2,Vu=3,Hu=4,Wu=5,Xu=6,Yu=7,kh="attached",jp="detached",qu=300,Js=301,Qr=302,Lc=303,Uc=304,Ac=306,js=1e3,zi=1001,nc=1002,hn=1003,Kp=1004,$o=1005,Ke=1006,Nc=1007,Qi=1008,Un=1009,Ju=1010,ju=1011,Ro=1012,zl=1013,_i=1014,On=1015,Yi=1016,Ql=1017,Vl=1018,Io=1020,Ku=35902,Zu=35899,$u=1021,td=1022,Gn=1023,qi=1026,Vs=1027,Hl=1028,Wl=1029,Vr=1030,Xl=1031,Yl=1033,Ha=33776,Wa=33777,Xa=33778,Ya=33779,V0=35840,H0=35841,W0=35842,X0=35843,Y0=36196,q0=37492,J0=37496,j0=37488,K0=37489,Z0=37490,$0=37491,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,cl=37816,ll=37817,hl=37818,fl=37819,ul=37820,dl=37821,pl=36492,Al=36494,ml=36495,gl=36283,vl=36284,xl=36285,Ml=36286,Zp=3200,mc=0,$p=1,us="",_n="srgb",Hr="srgb-linear",ic="linear",de="srgb",sr=7680,Oh=519,tA=512,eA=513,nA=514,ql=515,iA=516,sA=517,Jl=518,rA=519,Gh=35044,We=35048,zh="300 es",xi=2e3,Lo=2001;function oA(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function aA(){const i=Uo("canvas");return i.style.display="block",i}const Qh={};function Vh(...i){const t="THREE."+i.shift();console.log(t,...i)}function ed(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=ed(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=ed(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function sc(...i){const t=i.join(" ");t in Qh||(Qh[t]=!0,Xt(...i))}function cA(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const lA={[U0]:N0,[k0]:z0,[O0]:Q0,[zr]:G0,[N0]:U0,[z0]:k0,[Q0]:O0,[G0]:zr};class qr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hh=1234567;const So=Math.PI/180,No=180/Math.PI;function bs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function jl(i,t){return(i%t+t)%t}function hA(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fA(i,t,e){return i!==t?(e-i)/(t-i):0}function Eo(i,t,e){return(1-e)*i+e*t}function uA(i,t,e,n){return Eo(i,t,1-Math.exp(-e*n))}function dA(i,t=1){return t-Math.abs(jl(i,t*2)-t)}function pA(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function AA(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function mA(i,t){return i+Math.floor(Math.random()*(t-i+1))}function gA(i,t){return i+Math.random()*(t-i)}function vA(i){return i*(.5-Math.random())}function xA(i){i!==void 0&&(Hh=i);let t=Hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function MA(i){return i*So}function wA(i){return i*No}function bA(i){return(i&i-1)===0&&i!==0}function _A(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yA(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function SA(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Er(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Me={DEG2RAD:So,RAD2DEG:No,generateUUID:bs,clamp:se,euclideanModulo:jl,mapLinear:hA,inverseLerp:fA,lerp:Eo,damp:uA,pingpong:dA,smoothstep:pA,smootherstep:AA,randInt:mA,randFloat:gA,randFloatSpread:vA,seededRandom:xA,degToRad:MA,radToDeg:wA,isPowerOfTwo:bA,ceilPowerOfTwo:_A,floorPowerOfTwo:yA,setQuaternionFromProperEuler:SA,normalize:xn,denormalize:Er};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(u!==g||c!==f||l!==d||h!==p){let A=c*f+l*d+h*p+u*g;A<0&&(f=-f,d=-d,p=-p,g=-g,A=-A);let m=1-a;if(A<.9995){const v=Math.acos(A),M=Math.sin(v);m=Math.sin(m*v)/M,a=Math.sin(a*v)/M,c=c*m+f*a,l=l*m+d*a,h=h*m+p*a,u=u*m+g*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+p*a,u=u*m+g*a;const v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kc=new T,Wh=new Xe;class $t{constructor(t,e,n,s,r,o,a,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],g=s[0],A=s[3],m=s[6],v=s[1],M=s[4],x=s[7],S=s[2],_=s[5],E=s[8];return r[0]=o*g+a*v+c*S,r[3]=o*A+a*M+c*_,r[6]=o*m+a*x+c*E,r[1]=l*g+h*v+u*S,r[4]=l*A+h*M+u*_,r[7]=l*m+h*x+u*E,r[2]=f*g+d*v+p*S,r[5]=f*A+d*M+p*_,r[8]=f*m+d*x+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oc.makeScale(t,e)),this}rotate(t){return this.premultiply(Oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Oc=new $t,Xh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function EA(){const i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?ic:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return sc("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return sc("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:t,whitePoint:n,transfer:ic,toXYZ:Xh,fromXYZ:Yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Xh,fromXYZ:Yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}const ce=EA();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let rr;class BA{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rr===void 0&&(rr=Uo("canvas")),rr.width=t.width,rr.height=t.height;const s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Uo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let CA=0;class Kl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:CA++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gc(s[o].image)):r.push(Gc(s[o]))}else r=Gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?BA.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}let TA=0;const zc=new T;class fn extends qr{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,n=zi,s=zi,r=Ke,o=Qi,a=Gn,c=Un,l=fn.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:TA++}),this.uuid=bs(),this.name="",this.source=new Kl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=qu;fn.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],g=c[2],A=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-A)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+A)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(d+1)/2,S=(m+1)/2,_=(h+f)/4,E=(u+g)/4,w=(p+A)/4;return M>x&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=_/n,r=E/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=_/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=E/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((A-p)*(A-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(A-p)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class DA extends qr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},r=new fn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Kl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends DA{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nd extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class PA extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kt{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,p,g,A){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,g,A)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,g,A){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=g,m[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,g=l*u;e[0]=f+g*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,g=l*u;e[0]=f-g*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,g=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+g,e[1]=c*u,e[5]=g*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,p=a*c,g=a*l;e[0]=c*h,e[4]=g-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-g*u}else if(t.order==="XZY"){const f=o*c,d=o*l,p=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(FA,t,RA)}lookAt(t,e,n){const s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),es.crossVectors(n,Fn),es.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),es.crossVectors(n,Fn)),es.normalize(),ta.crossVectors(Fn,es),s[0]=es.x,s[4]=ta.x,s[8]=Fn.x,s[1]=es.y,s[5]=ta.y,s[9]=Fn.y,s[2]=es.z,s[6]=ta.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],g=n[6],A=n[10],m=n[14],v=n[3],M=n[7],x=n[11],S=n[15],_=s[0],E=s[4],w=s[8],y=s[12],L=s[1],C=s[5],R=s[9],F=s[13],I=s[2],O=s[6],N=s[10],z=s[14],tt=s[3],K=s[7],at=s[11],lt=s[15];return r[0]=o*_+a*L+c*I+l*tt,r[4]=o*E+a*C+c*O+l*K,r[8]=o*w+a*R+c*N+l*at,r[12]=o*y+a*F+c*z+l*lt,r[1]=h*_+u*L+f*I+d*tt,r[5]=h*E+u*C+f*O+d*K,r[9]=h*w+u*R+f*N+d*at,r[13]=h*y+u*F+f*z+d*lt,r[2]=p*_+g*L+A*I+m*tt,r[6]=p*E+g*C+A*O+m*K,r[10]=p*w+g*R+A*N+m*at,r[14]=p*y+g*F+A*z+m*lt,r[3]=v*_+M*L+x*I+S*tt,r[7]=v*E+M*C+x*O+S*K,r[11]=v*w+M*R+x*N+S*at,r[15]=v*y+M*F+x*z+S*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],g=t[7],A=t[11],m=t[15],v=c*d-l*f,M=a*d-l*u,x=a*f-c*u,S=o*d-l*h,_=o*f-c*h,E=o*u-a*h;return e*(g*v-A*M+m*x)-n*(p*v-A*S+m*_)+s*(p*M-g*S+m*E)-r*(p*x-g*_+A*E)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],g=t[13],A=t[14],m=t[15],v=e*a-n*o,M=e*c-s*o,x=e*l-r*o,S=n*c-s*a,_=n*l-r*a,E=s*l-r*c,w=h*g-u*p,y=h*A-f*p,L=h*m-d*p,C=u*A-f*g,R=u*m-d*g,F=f*m-d*A,I=v*F-M*R+x*C+S*L-_*y+E*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return t[0]=(a*F-c*R+l*C)*O,t[1]=(s*R-n*F-r*C)*O,t[2]=(g*E-A*_+m*S)*O,t[3]=(f*_-u*E-d*S)*O,t[4]=(c*L-o*F-l*y)*O,t[5]=(e*F-s*L+r*y)*O,t[6]=(A*x-p*E-m*M)*O,t[7]=(h*E-f*x+d*M)*O,t[8]=(o*R-a*L+l*w)*O,t[9]=(n*L-e*R-r*w)*O,t[10]=(p*_-g*x+m*v)*O,t[11]=(u*x-h*_-d*v)*O,t[12]=(a*y-o*C-c*w)*O,t[13]=(e*C-n*y+s*w)*O,t[14]=(g*M-p*S-A*v)*O,t[15]=(h*S-u*M+f*v)*O,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,g=o*h,A=o*u,m=a*u,v=c*l,M=c*h,x=c*u,S=n.x,_=n.y,E=n.z;return s[0]=(1-(g+m))*S,s[1]=(d+x)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(d-x)*_,s[5]=(1-(f+m))*_,s[6]=(A+v)*_,s[7]=0,s[8]=(p+M)*E,s[9]=(A-v)*E,s[10]=(1-(f+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let o=or.set(s[0],s[1],s[2]).length();const a=or.set(s[4],s[5],s[6]).length(),c=or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ni.copy(this);const l=1/o,h=1/a,u=1/c;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=xi,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(c)p=r/(o-r),g=o*r/(o-r);else if(a===xi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Lo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xi,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,g;if(c)p=1/(o-r),g=o/(o-r);else if(a===xi)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===Lo)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const or=new T,ni=new Kt,FA=new T(0,0,0),RA=new T(1,1,1),es=new T,ta=new T,Fn=new T,qh=new Kt,Jh=new Xe;class $n{constructor(t=0,e=0,n=0,s=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class id{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let IA=0;const jh=new T,ar=new Xe,Fi=new Kt,ea=new T,Kr=new T,LA=new T,UA=new Xe,Kh=new T(1,0,0),Zh=new T(0,1,0),$h=new T(0,0,1),tf={type:"added"},NA={type:"removed"},cr={type:"childadded",child:null},Qc={type:"childremoved",child:null};class be extends qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:IA++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new T,e=new $n,n=new Xe,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new $t}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new id,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(Kh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return jh.copy(t).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Kr,ea,this.up):Fi.lookAt(ea,Kr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Fi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tf),cr.child=t,this.dispatchEvent(cr),cr.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(NA),Qc.child=t,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tf),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,LA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,UA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}be.DEFAULT_UP=new T(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jn extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kA={type:"move"};class Vc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const A=e.getJointPose(g,n),m=this._getHandJoint(l,g);A!==null&&(m.matrix.fromArray(A.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=A.radius),m.visible=A!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kA)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},na={h:0,s:0,l:0};function Hc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=jl(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Hc(o,r,t+1/3),this.g=Hc(o,r,t),this.b=Hc(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){const n=sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ce.workingToColorSpace(pn.copy(this),t),Math.round(se(pn.r*255,0,255))*65536+Math.round(se(pn.g*255,0,255))*256+Math.round(se(pn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=_n){ce.workingToColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,s=pn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(na);const n=Eo(ns.h,na.h,e),s=Eo(ns.s,na.s,e),r=Eo(ns.l,na.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Wt;Wt.NAMES=sd;class Zl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new Zl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class OA extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ii=new T,Ri=new T,Wc=new T,Ii=new T,lr=new T,hr=new T,ef=new T,Xc=new T,Yc=new T,qc=new T,Jc=new ye,jc=new ye,Kc=new ye;class ai{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Ri.subVectors(n,e),Wc.subVectors(t,e);const o=ii.dot(ii),a=ii.dot(Ri),c=ii.dot(Wc),l=Ri.dot(Ri),h=Ri.dot(Wc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Jc.setScalar(0),jc.setScalar(0),Kc.setScalar(0),Jc.fromBufferAttribute(t,e),jc.fromBufferAttribute(t,n),Kc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jc,r.x),o.addScaledVector(jc,r.y),o.addScaledVector(Kc,r.z),o}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Ri.subVectors(t,e),ii.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ii.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ai.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;lr.subVectors(s,n),hr.subVectors(r,n),Xc.subVectors(t,n);const c=lr.dot(Xc),l=hr.dot(Xc);if(c<=0&&l<=0)return e.copy(n);Yc.subVectors(t,s);const h=lr.dot(Yc),u=hr.dot(Yc);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(lr,o);qc.subVectors(t,r);const d=lr.dot(qc),p=hr.dot(qc);if(p>=0&&d<=p)return e.copy(r);const g=d*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(hr,a);const A=h*p-d*u;if(A<=0&&u-h>=0&&d-p>=0)return ef.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(ef,a);const m=1/(A+g+f);return o=g*m,a=f*m,e.copy(n).addScaledVector(lr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ci{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),sa.subVectors(this.max,Zr),fr.subVectors(t.a,Zr),ur.subVectors(t.b,Zr),dr.subVectors(t.c,Zr),is.subVectors(ur,fr),ss.subVectors(dr,ur),Bs.subVectors(fr,dr);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Bs.z,Bs.y,is.z,0,-is.x,ss.z,0,-ss.x,Bs.z,0,-Bs.x,-is.y,is.x,0,-ss.y,ss.x,0,-Bs.y,Bs.x,0];return!Zc(e,fr,ur,dr,sa)||(e=[1,0,0,0,1,0,0,0,1],!Zc(e,fr,ur,dr,sa))?!1:(ra.crossVectors(is,ss),e=[ra.x,ra.y,ra.z],Zc(e,fr,ur,dr,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Li=[new T,new T,new T,new T,new T,new T,new T,new T],si=new T,ia=new Ci,fr=new T,ur=new T,dr=new T,is=new T,ss=new T,Bs=new T,Zr=new T,sa=new T,ra=new T,Cs=new T;function Zc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);const a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=t.dot(Cs),l=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const ze=new T,oa=new mt;let GA=0;class Ee{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:GA++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Er(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Er(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Er(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Er(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Er(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gh&&(t.usage=this.usage),t}}class $l extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class rd extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}}const zA=new Ci,$r=new T,$c=new T;class Ji{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zA.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);const e=$r.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add($c)),this.expandByPoint($r.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let QA=0;const zn=new Kt,t0=new be,pr=new T,Rn=new Ci,to=new Ci,en=new T;class Be extends qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QA++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oA(t)?rd:$l)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return t0.lookAt(t),t0.updateMatrix(),this.applyMatrix4(t0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Rn.min,to.min),Rn.expandByPoint(en),en.addVectors(Rn.max,to.max),Rn.expandByPoint(en)):(Rn.expandByPoint(to.min),Rn.expandByPoint(to.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(t,l),en.add(pr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new T,c[w]=new T;const l=new T,h=new T,u=new T,f=new mt,d=new mt,p=new mt,g=new T,A=new T;function m(w,y,L){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,L),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(C),A.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),a[w].add(g),a[y].add(g),a[L].add(g),c[w].add(A),c[y].add(A),c[L].add(A))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,y=v.length;w<y;++w){const L=v[w],C=L.start,R=L.count;for(let F=C,I=C+R;F<I;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new T,x=new T,S=new T,_=new T;function E(w){S.fromBufferAttribute(s,w),_.copy(S);const y=a[w];M.copy(y),M.sub(S.multiplyScalar(S.dot(y))).normalize(),x.crossVectors(_,y);const C=x.dot(c[w])<0?-1:1;o.setXYZW(w,M.x,M.y,M.z,C)}for(let w=0,y=v.length;w<y;++w){const L=v[w],C=L.start,R=L.count;for(let F=C,I=C+R;F<I;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new T,r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,u=new T;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),g=t.getX(f+1),A=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,A),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,A),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(A,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let g=0,A=c.length;g<A;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Ee(f,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let VA=0;class ji extends qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:VA++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Ir,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=I0,this.blendDst=L0,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(n.blending=this.blending),this.side!==xs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==I0&&(n.blendSrc=this.blendSrc),this.blendDst!==L0&&(n.blendDst=this.blendDst),this.blendEquation!==ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ui=new T,e0=new T,aa=new T,rs=new T,n0=new T,ca=new T,i0=new T;class gc{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){e0.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(e0);const r=t.distanceTo(e)*.5,o=-this.direction.dot(aa),a=rs.dot(this.direction),c=-rs.dot(aa),l=rs.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(e0).addScaledVector(aa,f),d}intersectSphere(t,e){Ui.subVectors(t.center,this.origin);const n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){n0.subVectors(e,t),ca.subVectors(n,t),i0.crossVectors(n0,ca);let o=this.direction.dot(i0),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,t);const c=a*this.direction.dot(ca.crossVectors(rs,ca));if(c<0)return null;const l=a*this.direction.dot(n0.cross(rs));if(l<0||c+l>o)return null;const h=-a*rs.dot(i0);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class an extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nf=new Kt,Ts=new gc,la=new Ji,sf=new T,ha=new T,fa=new T,ua=new T,s0=new T,da=new T,rf=new T,pa=new T;class Ye extends be{constructor(t=new Be,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(s0.fromBufferAttribute(u,t),o?da.addScaledVector(s0,h):da.addScaledVector(s0.sub(e),h))}e.add(da)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(la.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(la,sf)===null||Ts.origin.distanceToSquared(sf)>(t.far-t.near)**2))&&(nf.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(nf),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){const A=f[p],m=o[A.materialIndex],v=Math.max(A.start,d.start),M=Math.min(a.count,Math.min(A.start+A.count,d.start+d.count));for(let x=v,S=M;x<S;x+=3){const _=a.getX(x),E=a.getX(x+1),w=a.getX(x+2);s=Aa(this,m,t,n,l,h,u,_,E,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=A.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let A=p,m=g;A<m;A+=3){const v=a.getX(A),M=a.getX(A+1),x=a.getX(A+2);s=Aa(this,o,t,n,l,h,u,v,M,x),s&&(s.faceIndex=Math.floor(A/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){const A=f[p],m=o[A.materialIndex],v=Math.max(A.start,d.start),M=Math.min(c.count,Math.min(A.start+A.count,d.start+d.count));for(let x=v,S=M;x<S;x+=3){const _=x,E=x+1,w=x+2;s=Aa(this,m,t,n,l,h,u,_,E,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=A.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let A=p,m=g;A<m;A+=3){const v=A,M=A+1,x=A+2;s=Aa(this,o,t,n,l,h,u,v,M,x),s&&(s.faceIndex=Math.floor(A/3),e.push(s))}}}}function HA(i,t,e,n,s,r,o,a){let c;if(t.side===Tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===xs,a),c===null)return null;pa.copy(a),pa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(pa);return l<e.near||l>e.far?null:{distance:l,point:pa.clone(),object:i}}function Aa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ha),i.getVertexPosition(c,fa),i.getVertexPosition(l,ua);const h=HA(i,t,e,n,ha,fa,ua,rf);if(h){const u=new T;ai.getBarycoord(rf,ha,fa,ua,u),s&&(h.uv=ai.getInterpolatedAttribute(s,a,c,l,u,new mt)),r&&(h.uv1=ai.getInterpolatedAttribute(r,a,c,l,u,new mt)),o&&(h.normal=ai.getInterpolatedAttribute(o,a,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new T,materialIndex:0};ai.getNormal(ha,fa,ua,f.normal),h.face=f,h.barycoord=u}return h}const of=new T,af=new ye,cf=new ye,WA=new T,lf=new Kt,ma=new T,r0=new Ji,hf=new Kt,o0=new gc;class XA extends Ye{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kh,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ma),this.boundingBox.expandByPoint(ma)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ma),this.boundingSphere.expandByPoint(ma)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),r0.copy(this.boundingSphere),r0.applyMatrix4(s),t.ray.intersectsSphere(r0)!==!1&&(hf.copy(s).invert(),o0.copy(t.ray).applyMatrix4(hf),!(this.boundingBox!==null&&o0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,o0)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ye,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;af.fromBufferAttribute(s.attributes.skinIndex,t),cf.fromBufferAttribute(s.attributes.skinWeight,t),of.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=cf.getComponent(r);if(o!==0){const a=af.getComponent(r);lf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(WA.copy(of).applyMatrix4(lf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class od extends be{constructor(){super(),this.isBone=!0,this.type="Bone"}}class $s extends fn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=hn,h=hn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ff=new Kt,YA=new Kt;class th{constructor(t=[],e=[]){this.uuid=bs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Xt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:YA;ff.multiplyMatrices(a,e[r]),ff.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new th(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new $s(e,t,t,Gn,On);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(Xt("Skeleton: No bone found with UUID:",r),o=new od),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class Wr extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ar=new Kt,uf=new Kt,ga=[],df=new Ci,qA=new Kt,eo=new Ye,no=new Ji;class ti extends Ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qA)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),df.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(df)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),no.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(no)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),t.ray.intersectsSphere(no)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),uf.multiplyMatrices(n,Ar),eo.matrixWorld=uf,eo.raycast(t,ga);for(let o=0,a=ga.length;o<a;o++){const c=ga[o];c.instanceId=r,c.object=this,e.push(c)}ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(s*this.count),s,this.count,Hl,On));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const a0=new T,JA=new T,jA=new $t;class Us{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=a0.subVectors(n,e).cross(JA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(a0),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||jA.getNormalMatrix(t),s=this.coplanarPoint(a0).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ds=new Ji,KA=new mt(.5,.5),va=new T;class eh{constructor(t=new Us,e=new Us,n=new Us,s=new Us,r=new Us,o=new Us){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],g=r[9],A=r[10],m=r[11],v=r[12],M=r[13],x=r[14],S=r[15];if(s[0].setComponents(l-o,d-h,m-p,S-v).normalize(),s[1].setComponents(l+o,d+h,m+p,S+v).normalize(),s[2].setComponents(l+a,d+u,m+g,S+M).normalize(),s[3].setComponents(l-a,d-u,m-g,S-M).normalize(),n)s[4].setComponents(c,f,A,x).normalize(),s[5].setComponents(l-c,d-f,m-A,S-x).normalize();else if(s[4].setComponents(l-c,d-f,m-A,S-x).normalize(),e===xi)s[5].setComponents(l+c,d+f,m+A,S+x).normalize();else if(e===Lo)s[5].setComponents(c,f,A,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);const e=KA.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ZA extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const rc=new T,oc=new T,pf=new Kt,io=new gc,xa=new Ji,c0=new T,Af=new T;class $A extends be{constructor(t=new Be,e=new ZA){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)rc.fromBufferAttribute(e,s-1),oc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=rc.distanceTo(oc);t.setAttribute("lineDistance",new re(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;pf.copy(s).invert(),io.copy(t.ray).applyMatrix4(pf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,A=p-1;g<A;g+=l){const m=h.getX(g),v=h.getX(g+1),M=Ma(this,t,io,c,m,v,g);M&&e.push(M)}if(this.isLineLoop){const g=h.getX(p-1),A=h.getX(d),m=Ma(this,t,io,c,g,A,p-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,A=p-1;g<A;g+=l){const m=Ma(this,t,io,c,g,g+1,g);m&&e.push(m)}if(this.isLineLoop){const g=Ma(this,t,io,c,p-1,d,p-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ma(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(rc.fromBufferAttribute(a,s),oc.fromBufferAttribute(a,r),e.distanceSqToSegment(rc,oc,c0,Af)>n)return;c0.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(c0);if(!(l<t.near||l>t.far))return{distance:l,point:Af.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const mf=new T,gf=new T;class tm extends $A{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)mf.fromBufferAttribute(e,s),gf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mf.distanceTo(gf);t.setAttribute("lineDistance",new re(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class em extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vf=new Kt,wl=new gc,wa=new Ji,ba=new T;class ad extends be{constructor(t=new Be,e=new em){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;vf.copy(s).invert(),wl.copy(t.ray).applyMatrix4(vf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,g=d;p<g;p++){const A=l.getX(p);ba.fromBufferAttribute(u,A),xf(ba,A,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,g=d;p<g;p++)ba.fromBufferAttribute(u,p),xf(ba,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xf(i,t,e,n,s,r,o){const a=wl.distanceSqToPoint(i);if(a<e){const c=new T;wl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class cd extends fn{constructor(t=[],e=Js,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nm extends fn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ko extends fn{constructor(t,e,n=_i,s,r,o,a=hn,c=hn,l,h=qi,u=1){if(h!==qi&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class im extends ko{constructor(t,e=_i,n=Js,s,r,o=hn,a=hn,c,l=qi){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ld extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class yi extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function p(g,A,m,v,M,x,S,_,E,w,y){const L=x/E,C=S/w,R=x/2,F=S/2,I=_/2,O=E+1,N=w+1;let z=0,tt=0;const K=new T;for(let at=0;at<N;at++){const lt=at*C-F;for(let ut=0;ut<O;ut++){const Nt=ut*L-R;K[g]=Nt*v,K[A]=lt*M,K[m]=I,l.push(K.x,K.y,K.z),K[g]=0,K[A]=0,K[m]=_>0?1:-1,h.push(K.x,K.y,K.z),u.push(ut/E),u.push(1-at/w),z+=1}}for(let at=0;at<w;at++)for(let lt=0;lt<E;lt++){const ut=f+lt+O*at,Nt=f+lt+O*(at+1),qt=f+(lt+1)+O*(at+1),ft=f+(lt+1)+O*at;c.push(ut,Nt,ft),c.push(Nt,qt,ft),tt+=6}a.addGroup(d,tt,y),d+=tt,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class nh extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new T,h=new mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nh(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class hi extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const g=[],A=n/2;let m=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function v(){const x=new T,S=new T;let _=0;const E=(e-t)/n;for(let w=0;w<=r;w++){const y=[],L=w/r,C=L*(e-t)+t;for(let R=0;R<=s;R++){const F=R/s,I=F*c+a,O=Math.sin(I),N=Math.cos(I);S.x=C*O,S.y=-L*n+A,S.z=C*N,u.push(S.x,S.y,S.z),x.set(O,E,N).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-L),y.push(p++)}g.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){const L=g[y][w],C=g[y+1][w],R=g[y+1][w+1],F=g[y][w+1];(t>0||y!==0)&&(h.push(L,C,F),_+=3),(e>0||y!==r-1)&&(h.push(C,R,F),_+=3)}l.addGroup(m,_,0),m+=_}function M(x){const S=p,_=new mt,E=new T;let w=0;const y=x===!0?t:e,L=x===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,A*L,0),f.push(0,L,0),d.push(.5,.5),p++;const C=p;for(let R=0;R<=s;R++){const I=R/s*c+a,O=Math.cos(I),N=Math.sin(I);E.x=y*N,E.y=A*L,E.z=y*O,u.push(E.x,E.y,E.z),f.push(0,L,0),_.x=O*.5+.5,_.y=N*.5*L+.5,d.push(_.x,_.y),p++}for(let R=0;R<s;R++){const F=S+R,I=C+R;x===!0?h.push(I,I+1,F):h.push(I+1,I,F),w+=3}l.addGroup(m,w,x===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jo extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new T,x=new T,S=new T;for(let _=0;_<e.length;_+=3)d(e[_+0],M),d(e[_+1],x),d(e[_+2],S),c(M,x,S,v)}function c(v,M,x,S){const _=S+1,E=[];for(let w=0;w<=_;w++){E[w]=[];const y=v.clone().lerp(x,w/_),L=M.clone().lerp(x,w/_),C=_-w;for(let R=0;R<=C;R++)R===0&&w===_?E[w][R]=y:E[w][R]=y.clone().lerp(L,R/C)}for(let w=0;w<_;w++)for(let y=0;y<2*(_-w)-1;y++){const L=Math.floor(y/2);y%2===0?(f(E[w][L+1]),f(E[w+1][L]),f(E[w][L])):(f(E[w][L+1]),f(E[w+1][L+1]),f(E[w+1][L]))}}function l(v){const M=new T;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(v),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){const v=new T;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const x=A(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;o.push(x,1-S)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const M=o[v+0],x=o[v+2],S=o[v+4],_=Math.max(M,x,S),E=Math.min(M,x,S);_>.9&&E<.1&&(M<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){const x=v*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function p(){const v=new T,M=new T,x=new T,S=new T,_=new mt,E=new mt,w=new mt;for(let y=0,L=0;y<r.length;y+=9,L+=6){v.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),_.set(o[L+0],o[L+1]),E.set(o[L+2],o[L+3]),w.set(o[L+4],o[L+5]),S.copy(v).add(M).add(x).divideScalar(3);const C=A(S);g(_,L+0,v,C),g(E,L+2,M,C),g(w,L+4,x,C)}}function g(v,M,x,S){S<0&&v.x===1&&(o[M]=v.x-1),x.x===0&&x.z===0&&(o[M]=S/2/Math.PI+.5)}function A(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jo(t.vertices,t.indices,t.radius,t.detail)}}class Bo extends Jo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bo(t.radius,t.detail)}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new mt:new T);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new T,s=[],r=[],o=[],a=new T,c=new Kt;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new T)}r[0]=new T,o[0]=new T;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ih extends Ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new mt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class sm extends ih{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const _a=new T,l0=new sh,h0=new sh,f0=new sh;class rm extends Ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(_a.subVectors(s[0],s[1]).add(s[0]),l=_a);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_a.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_a),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),A=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),A<1e-4&&(A=g),l0.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,g,A),h0.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,g,A),f0.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,g,A)}else this.curveType==="catmullrom"&&(l0.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),h0.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),f0.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(l0.calc(c),h0.calc(c),f0.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Mf(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function om(i,t){const e=1-i;return e*e*t}function am(i,t){return 2*(1-i)*i*t}function cm(i,t){return i*i*t}function Co(i,t,e,n){return om(i,t)+am(i,e)+cm(i,n)}function lm(i,t){const e=1-i;return e*e*e*t}function hm(i,t){const e=1-i;return 3*e*e*i*t}function fm(i,t){return 3*(1-i)*i*i*t}function um(i,t){return i*i*i*t}function To(i,t,e,n,s){return lm(i,t)+hm(i,e)+fm(i,n)+um(i,s)}class hd extends Ti{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dm extends Ti{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y),To(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fd extends Ti{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pm extends Ti{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ud extends Ti{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Co(t,s.x,r.x,o.x),Co(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Am extends Ti{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Co(t,s.x,r.x,o.x),Co(t,s.y,r.y,o.y),Co(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dd extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Mf(a,c.x,l.x,h.x,u.x),Mf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var bl=Object.freeze({__proto__:null,ArcCurve:sm,CatmullRomCurve3:rm,CubicBezierCurve:hd,CubicBezierCurve3:dm,EllipseCurve:ih,LineCurve:fd,LineCurve3:pm,QuadraticBezierCurve:ud,QuadraticBezierCurve3:Am,SplineCurve:dd});class mm extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new bl[s.type]().fromJSON(s))}return this}}class wf extends mm{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fd(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ud(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new hd(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new dd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new ih(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class pd extends wf{constructor(t){super(t),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new wf().fromJSON(s))}return this}}function gm(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ad(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=bm(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){const d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Oo(r,o,e,a,c,l,0),o}function Ad(i,t,e,n,s){let r;if(s===Rm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=bf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=bf(o/n|0,i[o],i[o+1],r);return r&&Xr(r,r.next)&&(zo(r),r=r.next),r}function Ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||De(e.prev,e,e.next)===0)){if(zo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Bm(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?xm(i,n,s,r):vm(i)){t.push(c.i,i.i,l.i),zo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Mm(Ks(i),t),Oo(i,t,e,n,s,r,2)):o===2&&wm(i,t,e,n,s,r):Oo(Ks(i),t,e,n,s,r,1);break}}}function vm(i){const t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&vo(s,a,r,c,o,l,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xm(i,t,e,n){const s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),g=Math.max(a,c,l),A=Math.max(h,u,f),m=_l(d,p,t,e,n),v=_l(g,A,t,e,n);let M=i.prevZ,x=i.nextZ;for(;M&&M.z>=m&&x&&x.z<=v;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=A&&M!==s&&M!==o&&vo(a,h,c,u,l,f,M.x,M.y)&&De(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=g&&x.y>=p&&x.y<=A&&x!==s&&x!==o&&vo(a,h,c,u,l,f,x.x,x.y)&&De(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=A&&M!==s&&M!==o&&vo(a,h,c,u,l,f,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=A&&x!==s&&x!==o&&vo(a,h,c,u,l,f,x.x,x.y)&&De(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Mm(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Xr(n,s)&&gd(n,e,e.next,s)&&Go(n,s)&&Go(s,n)&&(t.push(n.i,e.i,s.i),zo(e),zo(e.next),e=i=s),e=e.next}while(e!==i);return Ks(e)}function wm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dm(o,a)){let c=vd(o,a);o=Ks(o,o.next),c=Ks(c,c.next),Oo(o,t,e,n,s,r,0),Oo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function bm(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Ad(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Tm(l))}s.sort(_m);for(let r=0;r<s.length;r++)e=ym(s[r],e);return e}function _m(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ym(i,t){const e=Sm(i,t);if(!e)return t;const n=vd(e,i);return Ks(n,n.next),Ks(e,e.next)}function Sm(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Xr(i,e))return e;do{if(Xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&md(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Go(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Em(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Em(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function Bm(i,t,e,n){let s=i;do s.z===0&&(s.z=_l(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cm(s)}function Cm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _l(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Tm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function md(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function vo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&md(i,t,e,n,s,r,o,a)}function Dm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pm(i,t)&&(Go(i,t)&&Go(t,i)&&Fm(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Xr(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xr(i,t){return i.x===t.x&&i.y===t.y}function gd(i,t,e,n){const s=Sa(De(i,t,e)),r=Sa(De(i,t,n)),o=Sa(De(e,n,i)),a=Sa(De(e,n,t));return!!(s!==r&&o!==a||s===0&&ya(i,e,t)||r===0&&ya(i,n,t)||o===0&&ya(e,i,n)||a===0&&ya(e,t,n))}function ya(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sa(i){return i>0?1:i<0?-1:0}function Pm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Go(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function Fm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vd(i,t){const e=yl(i.i,i.x,i.y),n=yl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bf(i,t,e,n){const s=yl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Im{static triangulate(t,e,n=2){return gm(t,e,n)}}class Pr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Pr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];_f(t),yf(n,t);let o=t.length;e.forEach(_f);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,yf(n,e[c]);const a=Im.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function _f(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class rh extends Be{constructor(t=new pd([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,A=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Lm;let M,x=!1,S,_,E,w;if(m){M=m.getSpacedPoints(h),x=!0,f=!1;const j=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,j),_=new T,E=new T,w=new T}f||(A=0,d=0,p=0,g=0);const y=a.extractPoints(l);let L=y.shape;const C=y.holes;if(!Pr.isClockWise(L)){L=L.reverse();for(let j=0,nt=C.length;j<nt;j++){const $=C[j];Pr.isClockWise($)&&(C[j]=$.reverse())}}function F(j){const $=10000000000000001e-36;let pt=j[0];for(let P=1;P<=j.length;P++){const Et=P%j.length,ct=j[Et],Rt=ct.x-pt.x,st=ct.y-pt.y,D=Rt*Rt+st*st,b=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(pt.x),Math.abs(pt.y)),U=$*b*b;if(D<=U){j.splice(Et,1),P--;continue}pt=ct}}F(L),C.forEach(F);const I=C.length,O=L;for(let j=0;j<I;j++){const nt=C[j];L=L.concat(nt)}function N(j,nt,$){return nt||ae("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(nt,$)}const z=L.length;function tt(j,nt,$){let pt,P,Et;const ct=j.x-nt.x,Rt=j.y-nt.y,st=$.x-j.x,D=$.y-j.y,b=ct*ct+Rt*Rt,U=ct*D-Rt*st;if(Math.abs(U)>Number.EPSILON){const X=Math.sqrt(b),Z=Math.sqrt(st*st+D*D),q=nt.x-Rt/X,yt=nt.y+ct/X,rt=$.x-D/Z,Dt=$.y+st/Z,zt=((rt-q)*D-(Dt-yt)*st)/(ct*D-Rt*st);pt=q+ct*zt-j.x,P=yt+Rt*zt-j.y;const it=pt*pt+P*P;if(it<=2)return new mt(pt,P);Et=Math.sqrt(it/2)}else{let X=!1;ct>Number.EPSILON?st>Number.EPSILON&&(X=!0):ct<-Number.EPSILON?st<-Number.EPSILON&&(X=!0):Math.sign(Rt)===Math.sign(D)&&(X=!0),X?(pt=-Rt,P=ct,Et=Math.sqrt(b)):(pt=ct,P=Rt,Et=Math.sqrt(b/2))}return new mt(pt/Et,P/Et)}const K=[];for(let j=0,nt=O.length,$=nt-1,pt=j+1;j<nt;j++,$++,pt++)$===nt&&($=0),pt===nt&&(pt=0),K[j]=tt(O[j],O[$],O[pt]);const at=[];let lt,ut=K.concat();for(let j=0,nt=I;j<nt;j++){const $=C[j];lt=[];for(let pt=0,P=$.length,Et=P-1,ct=pt+1;pt<P;pt++,Et++,ct++)Et===P&&(Et=0),ct===P&&(ct=0),lt[pt]=tt($[pt],$[Et],$[ct]);at.push(lt),ut=ut.concat(lt)}let Nt;if(A===0)Nt=Pr.triangulateShape(O,C);else{const j=[],nt=[];for(let $=0;$<A;$++){const pt=$/A,P=d*Math.cos(pt*Math.PI/2),Et=p*Math.sin(pt*Math.PI/2)+g;for(let ct=0,Rt=O.length;ct<Rt;ct++){const st=N(O[ct],K[ct],Et);xt(st.x,st.y,-P),pt===0&&j.push(st)}for(let ct=0,Rt=I;ct<Rt;ct++){const st=C[ct];lt=at[ct];const D=[];for(let b=0,U=st.length;b<U;b++){const X=N(st[b],lt[b],Et);xt(X.x,X.y,-P),pt===0&&D.push(X)}pt===0&&nt.push(D)}}Nt=Pr.triangulateShape(j,nt)}const qt=Nt.length,ft=p+g;for(let j=0;j<z;j++){const nt=f?N(L[j],ut[j],ft):L[j];x?(E.copy(S.normals[0]).multiplyScalar(nt.x),_.copy(S.binormals[0]).multiplyScalar(nt.y),w.copy(M[0]).add(E).add(_),xt(w.x,w.y,w.z)):xt(nt.x,nt.y,0)}for(let j=1;j<=h;j++)for(let nt=0;nt<z;nt++){const $=f?N(L[nt],ut[nt],ft):L[nt];x?(E.copy(S.normals[j]).multiplyScalar($.x),_.copy(S.binormals[j]).multiplyScalar($.y),w.copy(M[j]).add(E).add(_),xt(w.x,w.y,w.z)):xt($.x,$.y,u/h*j)}for(let j=A-1;j>=0;j--){const nt=j/A,$=d*Math.cos(nt*Math.PI/2),pt=p*Math.sin(nt*Math.PI/2)+g;for(let P=0,Et=O.length;P<Et;P++){const ct=N(O[P],K[P],pt);xt(ct.x,ct.y,u+$)}for(let P=0,Et=C.length;P<Et;P++){const ct=C[P];lt=at[P];for(let Rt=0,st=ct.length;Rt<st;Rt++){const D=N(ct[Rt],lt[Rt],pt);x?xt(D.x,D.y+M[h-1].y,M[h-1].x+$):xt(D.x,D.y,u+$)}}}H(),et();function H(){const j=s.length/3;if(f){let nt=0,$=z*nt;for(let pt=0;pt<qt;pt++){const P=Nt[pt];St(P[2]+$,P[1]+$,P[0]+$)}nt=h+A*2,$=z*nt;for(let pt=0;pt<qt;pt++){const P=Nt[pt];St(P[0]+$,P[1]+$,P[2]+$)}}else{for(let nt=0;nt<qt;nt++){const $=Nt[nt];St($[2],$[1],$[0])}for(let nt=0;nt<qt;nt++){const $=Nt[nt];St($[0]+z*h,$[1]+z*h,$[2]+z*h)}}n.addGroup(j,s.length/3-j,0)}function et(){const j=s.length/3;let nt=0;Y(O,nt),nt+=O.length;for(let $=0,pt=C.length;$<pt;$++){const P=C[$];Y(P,nt),nt+=P.length}n.addGroup(j,s.length/3-j,1)}function Y(j,nt){let $=j.length;for(;--$>=0;){const pt=$;let P=$-1;P<0&&(P=j.length-1);for(let Et=0,ct=h+A*2;Et<ct;Et++){const Rt=z*Et,st=z*(Et+1),D=nt+pt+Rt,b=nt+P+Rt,U=nt+P+st,X=nt+pt+st;gt(D,b,U,X)}}}function xt(j,nt,$){c.push(j),c.push(nt),c.push($)}function St(j,nt,$){Vt(j),Vt(nt),Vt($);const pt=s.length/3,P=v.generateTopUV(n,s,pt-3,pt-2,pt-1);Mt(P[0]),Mt(P[1]),Mt(P[2])}function gt(j,nt,$,pt){Vt(j),Vt(nt),Vt(pt),Vt(nt),Vt($),Vt(pt);const P=s.length/3,Et=v.generateSideWallUV(n,s,P-6,P-3,P-2,P-1);Mt(Et[0]),Mt(Et[1]),Mt(Et[3]),Mt(Et[1]),Mt(Et[2]),Mt(Et[3])}function Vt(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function Mt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Um(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bl[s.type]().fromJSON(s)),new rh(n,t.options)}}const Lm={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(a,c),new mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],g=t[r*3],A=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new mt(o,1-c),new mt(l,1-u),new mt(f,1-p),new mt(g,1-m)]:[new mt(a,1-c),new mt(h,1-u),new mt(d,1-p),new mt(A,1-m)]}};function Um(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Zs extends Jo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zs(t.radius,t.detail)}}class oh extends Jo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oh(t.radius,t.detail)}}class je extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],g=[],A=[];for(let m=0;m<h;m++){const v=m*f-o;for(let M=0;M<l;M++){const x=M*u-r;p.push(x,-v,0),g.push(0,0,1),A.push(M/a),A.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const M=v+l*m,x=v+l*(m+1),S=v+1+l*(m+1),_=v+1+l*m;d.push(M,x,_),d.push(x,S,_)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.widthSegments,t.heightSegments)}}function Yr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mn(i){const t={};for(let e=0;e<i.length;e++){const n=Yr(i[e]);for(const s in n)t[s]=n[s]}return t}function Nm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const km={clone:Yr,merge:Mn};var Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sn extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zm extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Md extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qm extends ji{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Wt(16777215),this.specular=new Wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bi extends ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vm extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hm extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const u0={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Sf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Sf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sf(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Wm{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Xm=new Wm;class ah{constructor(t){this.manager=t!==void 0?t:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}ah.DEFAULT_MATERIAL_NAME="__DEFAULT";const mr=new WeakMap;class Ym extends ah{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=u0.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=mr.get(o);u===void 0&&(u=[],mr.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Uo("img");function c(){h(),e&&e(this);const u=mr.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}mr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),u0.remove(`image:${t}`);const f=mr.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}mr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),u0.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class qm extends ah{constructor(t){super(t)}load(t,e,n,s){const r=new fn,o=new Ym(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class wd extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Jm extends wd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const d0=new Kt,Ef=new T,Bf=new T;class jm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eh,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ef),Bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bf),e.updateMatrixWorld(),d0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(d0,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Lo||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(d0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ea=new T,Ba=new Xe,ui=new T;class bd extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,Ba,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ba,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Ea,Ba,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ba,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const os=new T,Cf=new mt,Tf=new mt;class Hn extends bd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,Tf),e.subVectors(Tf,Cf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(So*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ch extends bd{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Km extends jm{constructor(){super(new ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Df extends wd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new Km}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const gr=-90,vr=1;class Zm extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Hn(gr,vr,t,e);s.layers=this.layers,this.add(s);const r=new Hn(gr,vr,t,e);r.layers=this.layers,this.add(r);const o=new Hn(gr,vr,t,e);o.layers=this.layers,this.add(o);const a=new Hn(gr,vr,t,e);a.layers=this.layers,this.add(a);const c=new Hn(gr,vr,t,e);c.layers=this.layers,this.add(c);const l=new Hn(gr,vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let A=!1;t.isWebGLRenderer===!0?A=t.state.buffers.depth.getReversed():A=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class $m extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Pf(i,t,e,n){const s=t1(n);switch(e){case $u:return i*t;case Hl:return i*t/s.components*s.byteLength;case Wl:return i*t/s.components*s.byteLength;case Vr:return i*t*2/s.components*s.byteLength;case Xl:return i*t*2/s.components*s.byteLength;case td:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case Yl:return i*t*4/s.components*s.byteLength;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case H0:case X0:return Math.max(i,16)*Math.max(t,8)/4;case V0:case W0:return Math.max(i,8)*Math.max(t,8)/2;case Y0:case q0:case j0:case K0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case J0:case Z0:case $0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pl:case Al:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t1(i){switch(i){case Un:case Ju:return{byteLength:1,components:1};case Ro:case ju:case Yi:return{byteLength:2,components:1};case Ql:case Vl:return{byteLength:2,components:4};case _i:case zl:case On:return{byteLength:4,components:1};case Ku:case Zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gl}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gl);function _d(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e1(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const g=u[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var n1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i1=`#ifdef USE_ALPHAHASH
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
#endif`,s1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c1=`#ifdef USE_AOMAP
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
#endif`,l1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h1=`#ifdef USE_BATCHING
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
#endif`,f1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A1=`#ifdef USE_IRIDESCENCE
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
#endif`,m1=`#ifdef USE_BUMPMAP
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S1=`#define PI 3.141592653589793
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
} // validated`,E1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B1=`vec3 transformedNormal = objectNormal;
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
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F1="gl_FragColor = linearToOutputTexel( gl_FragColor );",R1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V1=`#ifdef USE_GRADIENTMAP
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
}`,H1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y1=`uniform bool receiveShadow;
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
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,J1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$1=`PhysicalMaterial material;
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
#endif`,tg=`uniform sampler2D dfgLUT;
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
}`,eg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n2=`uniform sampler2D t2D;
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
}`,i2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`#include <common>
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
}`,c2=`#if DEPTH_PACKING == 3200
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
}`,l2=`#define DISTANCE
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
}`,h2=`#define DISTANCE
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
}`,f2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d2=`uniform float scale;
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
}`,p2=`uniform vec3 diffuse;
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
}`,A2=`#include <common>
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#define LAMBERT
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
}`,v2=`#define LAMBERT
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
}`,x2=`#define MATCAP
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
}`,M2=`#define MATCAP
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
}`,w2=`#define NORMAL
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
}`,b2=`#define NORMAL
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
}`,_2=`#define PHONG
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
}`,y2=`#define PHONG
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
}`,S2=`#define STANDARD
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
}`,E2=`#define STANDARD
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
}`,B2=`#define TOON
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
}`,C2=`#define TOON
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
}`,T2=`uniform float size;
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
}`,D2=`uniform vec3 diffuse;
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
}`,P2=`#include <common>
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
}`,F2=`uniform vec3 color;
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
}`,R2=`uniform float rotation;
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
}`,I2=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:n1,alphahash_pars_fragment:i1,alphamap_fragment:s1,alphamap_pars_fragment:r1,alphatest_fragment:o1,alphatest_pars_fragment:a1,aomap_fragment:c1,aomap_pars_fragment:l1,batching_pars_vertex:h1,batching_vertex:f1,begin_vertex:u1,beginnormal_vertex:d1,bsdfs:p1,iridescence_fragment:A1,bumpmap_pars_fragment:m1,clipping_planes_fragment:g1,clipping_planes_pars_fragment:v1,clipping_planes_pars_vertex:x1,clipping_planes_vertex:M1,color_fragment:w1,color_pars_fragment:b1,color_pars_vertex:_1,color_vertex:y1,common:S1,cube_uv_reflection_fragment:E1,defaultnormal_vertex:B1,displacementmap_pars_vertex:C1,displacementmap_vertex:T1,emissivemap_fragment:D1,emissivemap_pars_fragment:P1,colorspace_fragment:F1,colorspace_pars_fragment:R1,envmap_fragment:I1,envmap_common_pars_fragment:L1,envmap_pars_fragment:U1,envmap_pars_vertex:N1,envmap_physical_pars_fragment:q1,envmap_vertex:k1,fog_vertex:O1,fog_pars_vertex:G1,fog_fragment:z1,fog_pars_fragment:Q1,gradientmap_pars_fragment:V1,lightmap_pars_fragment:H1,lights_lambert_fragment:W1,lights_lambert_pars_fragment:X1,lights_pars_begin:Y1,lights_toon_fragment:J1,lights_toon_pars_fragment:j1,lights_phong_fragment:K1,lights_phong_pars_fragment:Z1,lights_physical_fragment:$1,lights_physical_pars_fragment:tg,lights_fragment_begin:eg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:ag,map_fragment:cg,map_pars_fragment:lg,map_particle_fragment:hg,map_particle_pars_fragment:fg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:dg,morphinstance_vertex:pg,morphcolor_vertex:Ag,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:vg,normal_fragment_begin:xg,normal_fragment_maps:Mg,normal_pars_fragment:wg,normal_pars_vertex:bg,normal_vertex:_g,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:Cg,opaque_fragment:Tg,packing:Dg,premultiplied_alpha_fragment:Pg,project_vertex:Fg,dithering_fragment:Rg,dithering_pars_fragment:Ig,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:kg,shadowmap_vertex:Og,shadowmask_pars_fragment:Gg,skinbase_vertex:zg,skinning_pars_vertex:Qg,skinning_vertex:Vg,skinnormal_vertex:Hg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:Yg,tonemapping_pars_fragment:qg,transmission_fragment:Jg,transmission_pars_fragment:jg,uv_pars_fragment:Kg,uv_pars_vertex:Zg,uv_vertex:$g,worldpos_vertex:t2,background_vert:e2,background_frag:n2,backgroundCube_vert:i2,backgroundCube_frag:s2,cube_vert:r2,cube_frag:o2,depth_vert:a2,depth_frag:c2,distance_vert:l2,distance_frag:h2,equirect_vert:f2,equirect_frag:u2,linedashed_vert:d2,linedashed_frag:p2,meshbasic_vert:A2,meshbasic_frag:m2,meshlambert_vert:g2,meshlambert_frag:v2,meshmatcap_vert:x2,meshmatcap_frag:M2,meshnormal_vert:w2,meshnormal_frag:b2,meshphong_vert:_2,meshphong_frag:y2,meshphysical_vert:S2,meshphysical_frag:E2,meshtoon_vert:B2,meshtoon_frag:C2,points_vert:T2,points_frag:D2,shadow_vert:P2,shadow_frag:F2,sprite_vert:R2,sprite_frag:I2},wt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},vi={basic:{uniforms:Mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Mn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Mn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Mn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Mn([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Mn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Mn([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Mn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Mn([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Mn([wt.common,wt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Mn([wt.lights,wt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};vi.physical={uniforms:Mn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Ca={r:0,b:0,g:0},Ps=new $n,L2=new Kt;function U2(i,t,e,n,s,r){const o=new Wt(0);let a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const x=v.backgroundBlurriness>0;M=t.get(M,x)}return M}function p(v){let M=!1;const x=d(v);x===null?A(o,a):x&&x.isColor&&(A(x,1),M=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,M){const x=d(M);x&&(x.isCubeTexture||x.mapping===Ac)?(l===void 0&&(l=new Ye(new yi(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Yr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,_,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Ps.copy(M.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L2.makeRotationFromEuler(Ps)),l.material.toneMapped=ce.getTransfer(x.colorSpace)!==de,(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ye(new je(2,2),new Sn({name:"BackgroundMaterial",uniforms:Yr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ce.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function A(v,M){v.getRGB(Ca,xd(i)),e.buffers.color.setClear(Ca.r,Ca.g,Ca.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,A(o,a)},render:p,addToRenderList:g,dispose:m}}function N2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(C,R,F,I,O){let N=!1;const z=u(C,I,F,R);r!==z&&(r=z,l(r.object)),N=d(C,I,F,O),N&&p(C,I,F,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,x(C,R,F,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,R,F,I){const O=I.wireframe===!0;let N=n[R.id];N===void 0&&(N={},n[R.id]=N);const z=C.isInstancedMesh===!0?C.id:0;let tt=N[z];tt===void 0&&(tt={},N[z]=tt);let K=tt[F.id];K===void 0&&(K={},tt[F.id]=K);let at=K[O];return at===void 0&&(at=f(c()),K[O]=at),at}function f(C){const R=[],F=[],I=[];for(let O=0;O<e;O++)R[O]=0,F[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:I,object:C,attributes:{},index:null}}function d(C,R,F,I){const O=r.attributes,N=R.attributes;let z=0;const tt=F.getAttributes();for(const K in tt)if(tt[K].location>=0){const lt=O[K];let ut=N[K];if(ut===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor)),lt===void 0||lt.attribute!==ut||ut&&lt.data!==ut.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function p(C,R,F,I){const O={},N=R.attributes;let z=0;const tt=F.getAttributes();for(const K in tt)if(tt[K].location>=0){let lt=N[K];lt===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor));const ut={};ut.attribute=lt,lt&&lt.data&&(ut.data=lt.data),O[K]=ut,z++}r.attributes=O,r.attributesNum=z,r.index=I}function g(){const C=r.newAttributes;for(let R=0,F=C.length;R<F;R++)C[R]=0}function A(C){m(C,0)}function m(C,R){const F=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;F[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),O[C]!==R&&(i.vertexAttribDivisor(C,R),O[C]=R)}function v(){const C=r.newAttributes,R=r.enabledAttributes;for(let F=0,I=R.length;F<I;F++)R[F]!==C[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function M(C,R,F,I,O,N,z){z===!0?i.vertexAttribIPointer(C,R,F,O,N):i.vertexAttribPointer(C,R,F,I,O,N)}function x(C,R,F,I){g();const O=I.attributes,N=F.getAttributes(),z=R.defaultAttributeValues;for(const tt in N){const K=N[tt];if(K.location>=0){let at=O[tt];if(at===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(at=C.instanceColor)),at!==void 0){const lt=at.normalized,ut=at.itemSize,Nt=t.get(at);if(Nt===void 0)continue;const qt=Nt.buffer,ft=Nt.type,H=Nt.bytesPerElement,et=ft===i.INT||ft===i.UNSIGNED_INT||at.gpuType===zl;if(at.isInterleavedBufferAttribute){const Y=at.data,xt=Y.stride,St=at.offset;if(Y.isInstancedInterleavedBuffer){for(let gt=0;gt<K.locationSize;gt++)m(K.location+gt,Y.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let gt=0;gt<K.locationSize;gt++)A(K.location+gt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let gt=0;gt<K.locationSize;gt++)M(K.location+gt,ut/K.locationSize,ft,lt,xt*H,(St+ut/K.locationSize*gt)*H,et)}else{if(at.isInstancedBufferAttribute){for(let Y=0;Y<K.locationSize;Y++)m(K.location+Y,at.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Y=0;Y<K.locationSize;Y++)A(K.location+Y);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Y=0;Y<K.locationSize;Y++)M(K.location+Y,ut/K.locationSize,ft,lt,ut*H,ut/K.locationSize*Y*H,et)}}else if(z!==void 0){const lt=z[tt];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(K.location,lt);break;case 3:i.vertexAttrib3fv(K.location,lt);break;case 4:i.vertexAttrib4fv(K.location,lt);break;default:i.vertexAttrib1fv(K.location,lt)}}}}v()}function S(){y();for(const C in n){const R=n[C];for(const F in R){const I=R[F];for(const O in I){const N=I[O];for(const z in N)h(N[z].object),delete N[z];delete I[O]}}delete n[C]}}function _(C){if(n[C.id]===void 0)return;const R=n[C.id];for(const F in R){const I=R[F];for(const O in I){const N=I[O];for(const z in N)h(N[z].object),delete N[z];delete I[O]}}delete n[C.id]}function E(C){for(const R in n){const F=n[R];for(const I in F){const O=F[I];if(O[C.id]===void 0)continue;const N=O[C.id];for(const z in N)h(N[z].object),delete N[z];delete O[C.id]}}}function w(C){for(const R in n){const F=n[R],I=C.isInstancedMesh===!0?C.id:0,O=F[I];if(O!==void 0){for(const N in O){const z=O[N];for(const tt in z)h(z[tt].object),delete z[tt];delete O[N]}delete F[I],Object.keys(F).length===0&&delete n[R]}}}function y(){L(),o=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:L,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:w,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:A,disableUnusedAttributes:v}}function k2(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*f[g];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function O2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Gn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const w=E===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Un&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==On&&!w)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Xt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:A,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,maxSamples:S,samples:_}}function G2(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Us,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,g=u.clipIntersection,A=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!A)r?h(null):l();else{const v=r?0:n,M=v*4;let x=m.clippingState||null;c.value=x,x=h(p,f,M,d);for(let S=0;S!==M;++S)x[S]=e[S];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const g=u!==null?u.length:0;let A=null;if(g!==0){if(A=c.value,p!==!0||A===null){const m=d+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(A===null||A.length<m)&&(A=new Float32Array(m));for(let M=0,x=d;M!==g;++M,x+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(A,x),A[x+3]=o.constant}c.value=A,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,A}}const ps=4,Ff=[.125,.215,.35,.446,.526,.582],Os=20,z2=256,so=new ch,Rf=new Wt;let p0=null,A0=0,m0=0,g0=!1;const Q2=new T;class If{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Q2}=r;p0=this._renderer.getRenderTarget(),A0=this._renderer.getActiveCubeFace(),m0=this._renderer.getActiveMipmapLevel(),g0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(p0,A0,m0),this._renderer.xr.enabled=g0,t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===Qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),p0=this._renderer.getRenderTarget(),A0=this._renderer.getActiveCubeFace(),m0=this._renderer.getActiveMipmapLevel(),g0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:Yi,format:Gn,colorSpace:Hr,depthBuffer:!1},s=Lf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=V2(r)),this._blurMaterial=W2(r,t,e),this._ggxMaterial=H2(r,t,e)}return s}_compileMaterial(t){const e=new Ye(new Be,t);this._renderer.compile(e,so)}_sceneToCubeUV(t,e,n,s,r){const c=new Hn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Rf),u.toneMapping=Mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ye(new yi,new an({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,A=g.material;let m=!1;const v=t.background;v?v.isColor&&(A.color.copy(v),t.background=null,m=!0):(A.color.copy(Rf),m=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const S=this._cubeSize;xr(s,x*S,M>2?S:0,S,S),u.setRenderTarget(s),m&&u.render(g,c),u.render(t,c)}u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Js||t.mapping===Qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;xr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,so)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=0+l*1.25,d=u*f,{_lodMax:p}=this,g=this._sizeLods[n],A=3*g*(n>p-ps?n-p+ps:0),m=4*(this._cubeSize-g);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=p-e,xr(r,A,m,3*g,2*g),s.setRenderTarget(r),s.render(a,so),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,xr(t,A,m,3*g,2*g),s.setRenderTarget(t),s.render(a,so)}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ae("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[s];u.material=l;const f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Os-1),g=r/p,A=isFinite(r)?1+Math.floor(h*g):Os;A>Os&&Xt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${A} samples when the maximum is set to ${Os}`);const m=[];let v=0;for(let E=0;E<Os;++E){const w=E/g,y=Math.exp(-w*w/2);m.push(y),E===0?v+=y:E<A&&(v+=2*y)}for(let E=0;E<m.length;E++)m[E]=m[E]/v;f.envMap.value=t.texture,f.samples.value=A,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;const x=this._sizeLods[s],S=3*x*(s>M-ps?s-M+ps:0),_=4*(this._cubeSize-x);xr(e,S,_,3*x,2*x),c.setRenderTarget(e),c.render(u,so)}}function V2(i){const t=[],e=[],n=[];let s=i;const r=i-ps+1+Ff.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ps?c=Ff[o-i+ps-1]:o===0&&(c=0),e.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,g=3,A=2,m=1,v=new Float32Array(g*p*d),M=new Float32Array(A*p*d),x=new Float32Array(m*p*d);for(let _=0;_<d;_++){const E=_%3*2/3-1,w=_>2?0:-1,y=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];v.set(y,g*p*_),M.set(f,A*p*_);const L=[_,_,_,_,_,_];x.set(L,m*p*_)}const S=new Be;S.setAttribute("position",new Ee(v,g)),S.setAttribute("uv",new Ee(M,A)),S.setAttribute("faceIndex",new Ee(x,m)),n.push(new Ye(S,null)),s>ps&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Lf(i,t,e){const n=new wi(i,t,e);return n.texture.mapping=Ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function H2(i,t,e){return new Sn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:z2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function W2(i,t,e){const n=new Float32Array(Os),s=new T(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Uf(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Nf(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}class yd extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Wi});r.uniforms.tEquirect.value=e;const o=new Ye(s,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=Ke),new Zm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}function X2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Lc||d===Uc)if(t.has(f)){const p=t.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const g=new yd(p.height);return g.fromEquirectangularTexture(i,f),t.set(f,g),f.addEventListener("dispose",l),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){const d=f.mapping,p=d===Lc||d===Uc,g=d===Js||d===Qr;if(p||g){let A=e.get(f);const m=A!==void 0?A.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new If(i)),A=p?n.fromEquirectangular(f,A):n.fromCubemap(f,A),A.texture.pmremVersion=f.pmremVersion,e.set(f,A),A.texture;if(A!==void 0)return A.texture;{const v=f.image;return p&&v&&v.height>0||g&&v&&c(v)?(n===null&&(n=new If(i)),A=p?n.fromEquirectangular(f):n.fromCubemap(f),A.texture.pmremVersion=f.pmremVersion,e.set(f,A),f.addEventListener("dispose",h),A.texture):null}}}return f}function a(f,d){return d===Lc?f.mapping=Js:d===Uc&&(f.mapping=Qr),f}function c(f){let d=0;const p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function l(f){const d=f.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Y2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&sc("WebGLRenderer: "+n+" extension not supported."),s}}}function q2(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,p=u.attributes.position;let g=0;if(p===void 0)return;if(d!==null){const v=d.array;g=d.version;for(let M=0,x=v.length;M<x;M+=3){const S=v[M+0],_=v[M+1],E=v[M+2];f.push(S,_,_,E,E,S)}}else{const v=p.array;g=p.version;for(let M=0,x=v.length/3-1;M<x;M+=3){const S=M+0,_=M+1,E=M+2;f.push(S,_,_,E,E,S)}}const A=new(p.count>=65535?rd:$l)(f,1);A.version=g;const m=r.get(u);m&&t.remove(m),r.set(u,A)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function J2(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let A=0;for(let m=0;m<p;m++)A+=d[m];e.update(A,n,1)}function u(f,d,p,g){if(p===0)return;const A=t.get("WEBGL_multi_draw");if(A===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],g[m]);else{A.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*g[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function j2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ae("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function K2(i,t,e){const n=new WeakMap,s=new ye;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let x=a.attributes.position.count*M,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const _=new Float32Array(x*S*4*u),E=new nd(_,x,S,u);E.type=On,E.needsUpdate=!0;const w=M*4;for(let L=0;L<u;L++){const C=A[L],R=m[L],F=v[L],I=x*S*4*L;for(let O=0;O<C.count;O++){const N=O*w;d===!0&&(s.fromBufferAttribute(C,O),_[I+N+0]=s.x,_[I+N+1]=s.y,_[I+N+2]=s.z,_[I+N+3]=0),p===!0&&(s.fromBufferAttribute(R,O),_[I+N+4]=s.x,_[I+N+5]=s.y,_[I+N+6]=s.z,_[I+N+7]=0),g===!0&&(s.fromBufferAttribute(F,O),_[I+N+8]=s.x,_[I+N+9]=s.y,_[I+N+10]=s.z,_[I+N+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new mt(x,S)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Z2(i,t,e,n,s){let r=new WeakMap;function o(l){const h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const $2={[zu]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[Hu]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[Yu]:"NEUTRAL_TONE_MAPPING",[Wu]:"CUSTOM_TONE_MAPPING"};function t3(i,t,e,n,s){const r=new wi(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),o=new wi(t,e,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),a=new Be;a.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new re([0,2,0,0,2,0],2));const c=new zm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Ye(a,c),h=new ch(-1,1,1,-1,0,1);let u=null,f=null,d=!1,p,g=null,A=[],m=!1;this.setSize=function(v,M){r.setSize(v,M),o.setSize(v,M);for(let x=0;x<A.length;x++){const S=A[x];S.setSize&&S.setSize(v,M)}},this.setEffects=function(v){A=v,m=A.length>0&&A[0].isRenderPass===!0;const M=r.width,x=r.height;for(let S=0;S<A.length;S++){const _=A[S];_.setSize&&_.setSize(M,x)}},this.begin=function(v,M){if(d||v.toneMapping===Mi&&A.length===0)return!1;if(g=M,M!==null){const x=M.width,S=M.height;(r.width!==x||r.height!==S)&&this.setSize(x,S)}return m===!1&&v.setRenderTarget(r),p=v.toneMapping,v.toneMapping=Mi,!0},this.hasRenderPass=function(){return m},this.end=function(v,M){v.toneMapping=p,d=!0;let x=r,S=o;for(let _=0;_<A.length;_++){const E=A[_];if(E.enabled!==!1&&(E.render(v,S,x,M),E.needsSwap!==!1)){const w=x;x=S,S=w}}if(u!==v.outputColorSpace||f!==v.toneMapping){u=v.outputColorSpace,f=v.toneMapping,c.defines={},ce.getTransfer(u)===de&&(c.defines.SRGB_TRANSFER="");const _=$2[f];_&&(c.defines[_]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=x.texture,v.setRenderTarget(g),v.render(l,h),g=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),c.dispose()}}const Sd=new fn,Sl=new ko(1,1),Ed=new nd,Bd=new PA,Cd=new cd,kf=[],Of=[],Gf=new Float32Array(16),zf=new Float32Array(9),Qf=new Float32Array(4);function Jr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xc(i,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e3(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function i3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function s3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function r3(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Qf.set(n),i.uniformMatrix2fv(this.addr,!1,Qf),$e(e,n)}}function o3(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),$e(e,n)}}function a3(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),$e(e,n)}}function c3(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function l3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function h3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function f3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function u3(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function d3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function p3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function A3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function m3(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sl.compareFunction=e.isReversedDepthBuffer()?Jl:ql,r=Sl):r=Sd,e.setTexture2D(t||r,s)}function g3(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bd,s)}function v3(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Cd,s)}function x3(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ed,s)}function M3(i){switch(i){case 5126:return e3;case 35664:return n3;case 35665:return i3;case 35666:return s3;case 35674:return r3;case 35675:return o3;case 35676:return a3;case 5124:case 35670:return c3;case 35667:case 35671:return l3;case 35668:case 35672:return h3;case 35669:case 35673:return f3;case 5125:return u3;case 36294:return d3;case 36295:return p3;case 36296:return A3;case 35678:case 36198:case 36298:case 36306:case 35682:return m3;case 35679:case 36299:case 36307:return g3;case 35680:case 36300:case 36308:case 36293:return v3;case 36289:case 36303:case 36311:case 36292:return x3}}function w3(i,t){i.uniform1fv(this.addr,t)}function b3(i,t){const e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function _3(i,t){const e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function y3(i,t){const e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function S3(i,t){const e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function E3(i,t){const e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B3(i,t){const e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C3(i,t){i.uniform1iv(this.addr,t)}function T3(i,t){i.uniform2iv(this.addr,t)}function D3(i,t){i.uniform3iv(this.addr,t)}function P3(i,t){i.uniform4iv(this.addr,t)}function F3(i,t){i.uniform1uiv(this.addr,t)}function R3(i,t){i.uniform2uiv(this.addr,t)}function I3(i,t){i.uniform3uiv(this.addr,t)}function L3(i,t){i.uniform4uiv(this.addr,t)}function U3(i,t,e){const n=this.cache,s=t.length,r=xc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sl:o=Sd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function N3(i,t,e){const n=this.cache,s=t.length,r=xc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bd,r[o])}function k3(i,t,e){const n=this.cache,s=t.length,r=xc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Cd,r[o])}function O3(i,t,e){const n=this.cache,s=t.length,r=xc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ed,r[o])}function G3(i){switch(i){case 5126:return w3;case 35664:return b3;case 35665:return _3;case 35666:return y3;case 35674:return S3;case 35675:return E3;case 35676:return B3;case 5124:case 35670:return C3;case 35667:case 35671:return T3;case 35668:case 35672:return D3;case 35669:case 35673:return P3;case 5125:return F3;case 36294:return R3;case 36295:return I3;case 36296:return L3;case 35678:case 36198:case 36298:case 36306:case 35682:return U3;case 35679:case 36299:case 36307:return N3;case 35680:case 36300:case 36308:case 36293:return k3;case 36289:case 36303:case 36311:case 36292:return O3}}class z3{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M3(e.type)}}class Q3{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G3(e.type)}}class V3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const v0=/(\w+)(\])?(\[|\.)?/g;function Vf(i,t){i.seq.push(t),i.map[t.id]=t}function H3(i,t,e){const n=i.name,s=n.length;for(v0.lastIndex=0;;){const r=v0.exec(n),o=v0.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Vf(e,l===void 0?new z3(a,i,t):new Q3(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new V3(a),Vf(e,u)),e=u}}}class qa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);H3(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Hf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const W3=37297;let X3=0;function Y3(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Wf=new $t;function q3(i){ce._getMatrix(Wf,ce.workingColorSpace,i);const t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case ic:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Y3(i.getShaderSource(t),a)}else return r}function J3(i,t){const e=q3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const j3={[zu]:"Linear",[Qu]:"Reinhard",[Vu]:"Cineon",[Hu]:"ACESFilmic",[Xu]:"AgX",[Yu]:"Neutral",[Wu]:"Custom"};function K3(i,t){const e=j3[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ta=new T;function Z3(){ce.getLuminanceCoefficients(Ta);const i=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function tv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ev(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xo(i){return i!==""}function Yf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(i){return i.replace(nv,sv)}const iv=new Map;function sv(i,t){let e=te[t];if(e===void 0){const n=iv.get(t);if(n!==void 0)e=te[n],Xt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}const rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(rv,ov)}function ov(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const av={[yo]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function cv(i){return av[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lv={[Js]:"ENVMAP_TYPE_CUBE",[Qr]:"ENVMAP_TYPE_CUBE",[Ac]:"ENVMAP_TYPE_CUBE_UV"};function hv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":lv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const fv={[Qr]:"ENVMAP_MODE_REFRACTION"};function uv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const dv={[pc]:"ENVMAP_BLENDING_MULTIPLY",[qp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};function pv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dv[i.combine]||"ENVMAP_BLENDING_NONE"}function Av(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=cv(e),l=hv(e),h=uv(e),u=pv(e),f=Av(e),d=$3(e),p=tv(r),g=s.createProgram();let A,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xo).join(`
`),A.length>0&&(A+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xo).join(`
`),m.length>0&&(m+=`
`)):(A=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),m=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?te.tonemapping_pars_fragment:"",e.toneMapping!==Mi?K3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,J3("linearToOutputTexel",e.outputColorSpace),Z3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),o=El(o),o=Yf(o,e),o=qf(o,e),a=El(a),a=Yf(a,e),a=qf(a,e),o=Jf(o),a=Jf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,A=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,m=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=v+A+o,x=v+m+a,S=Hf(s,s.VERTEX_SHADER,M),_=Hf(s,s.FRAGMENT_SHADER,x);s.attachShader(g,S),s.attachShader(g,_),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(_)||"",O=R.trim(),N=F.trim(),z=I.trim();let tt=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,_);else{const at=Xf(s,S,"vertex"),lt=Xf(s,_,"fragment");ae("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+at+`
`+lt)}else O!==""?Xt("WebGLProgram: Program Info Log:",O):(N===""||z==="")&&(K=!1);K&&(C.diagnostics={runnable:tt,programLog:O,vertexShader:{log:N,prefix:A},fragmentShader:{log:z,prefix:m}})}s.deleteShader(S),s.deleteShader(_),w=new qa(s,g),y=ev(s,g)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,W3)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X3++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=_,this}let gv=0;class vv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xv(t),e.set(t,n)),n}}class xv{constructor(t){this.id=gv++,this.code=t,this.usedTimes=0}}function Mv(i,t,e,n,s,r){const o=new id,a=new vv,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer;let f=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,y,L,C,R){const F=C.fog,I=R.geometry,O=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?C.environment:null,N=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,z=t.get(w.envMap||O,N),tt=z&&z.mapping===Ac?z.image.height:null,K=d[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&Xt("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const at=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,lt=at!==void 0?at.length:0;let ut=0;I.morphAttributes.position!==void 0&&(ut=1),I.morphAttributes.normal!==void 0&&(ut=2),I.morphAttributes.color!==void 0&&(ut=3);let Nt,qt,ft,H;if(K){const ue=vi[K];Nt=ue.vertexShader,qt=ue.fragmentShader}else Nt=w.vertexShader,qt=w.fragmentShader,a.update(w),ft=a.getVertexShaderID(w),H=a.getFragmentShaderID(w);const et=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),xt=R.isInstancedMesh===!0,St=R.isBatchedMesh===!0,gt=!!w.map,Vt=!!w.matcap,Mt=!!z,j=!!w.aoMap,nt=!!w.lightMap,$=!!w.bumpMap,pt=!!w.normalMap,P=!!w.displacementMap,Et=!!w.emissiveMap,ct=!!w.metalnessMap,Rt=!!w.roughnessMap,st=w.anisotropy>0,D=w.clearcoat>0,b=w.dispersion>0,U=w.iridescence>0,X=w.sheen>0,Z=w.transmission>0,q=st&&!!w.anisotropyMap,yt=D&&!!w.clearcoatMap,rt=D&&!!w.clearcoatNormalMap,Dt=D&&!!w.clearcoatRoughnessMap,zt=U&&!!w.iridescenceMap,it=U&&!!w.iridescenceThicknessMap,ht=X&&!!w.sheenColorMap,Lt=X&&!!w.sheenRoughnessMap,kt=!!w.specularMap,Bt=!!w.specularColorMap,ee=!!w.specularIntensityMap,k=Z&&!!w.transmissionMap,At=Z&&!!w.thicknessMap,dt=!!w.gradientMap,Pt=!!w.alphaMap,ot=w.alphaTest>0,J=!!w.alphaHash,Ut=!!w.extensions;let jt=Mi;w.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(jt=i.toneMapping);const _e={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:Nt,fragmentShader:qt,defines:w.defines,customVertexShaderID:ft,customFragmentShaderID:H,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:St,batchingColor:St&&R._colorsTexture!==null,instancing:xt,instancingColor:xt&&R.instanceColor!==null,instancingMorph:xt&&R.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Hr,alphaToCoverage:!!w.alphaToCoverage,map:gt,matcap:Vt,envMap:Mt,envMapMode:Mt&&z.mapping,envMapCubeUVHeight:tt,aoMap:j,lightMap:nt,bumpMap:$,normalMap:pt,displacementMap:P,emissiveMap:Et,normalMapObjectSpace:pt&&w.normalMapType===$p,normalMapTangentSpace:pt&&w.normalMapType===mc,metalnessMap:ct,roughnessMap:Rt,anisotropy:st,anisotropyMap:q,clearcoat:D,clearcoatMap:yt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Dt,dispersion:b,iridescence:U,iridescenceMap:zt,iridescenceThicknessMap:it,sheen:X,sheenColorMap:ht,sheenRoughnessMap:Lt,specularMap:kt,specularColorMap:Bt,specularIntensityMap:ee,transmission:Z,transmissionMap:k,thicknessMap:At,gradientMap:dt,opaque:w.transparent===!1&&w.blending===Ir&&w.alphaToCoverage===!1,alphaMap:Pt,alphaTest:ot,alphaHash:J,combine:w.combine,mapUv:gt&&p(w.map.channel),aoMapUv:j&&p(w.aoMap.channel),lightMapUv:nt&&p(w.lightMap.channel),bumpMapUv:$&&p(w.bumpMap.channel),normalMapUv:pt&&p(w.normalMap.channel),displacementMapUv:P&&p(w.displacementMap.channel),emissiveMapUv:Et&&p(w.emissiveMap.channel),metalnessMapUv:ct&&p(w.metalnessMap.channel),roughnessMapUv:Rt&&p(w.roughnessMap.channel),anisotropyMapUv:q&&p(w.anisotropyMap.channel),clearcoatMapUv:yt&&p(w.clearcoatMap.channel),clearcoatNormalMapUv:rt&&p(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&p(w.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&p(w.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(w.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(w.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&p(w.sheenRoughnessMap.channel),specularMapUv:kt&&p(w.specularMap.channel),specularColorMapUv:Bt&&p(w.specularColorMap.channel),specularIntensityMapUv:ee&&p(w.specularIntensityMap.channel),transmissionMapUv:k&&p(w.transmissionMap.channel),thicknessMapUv:At&&p(w.thicknessMap.channel),alphaMapUv:Pt&&p(w.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(pt||st),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(gt||Pt),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||I.attributes.normal===void 0&&pt===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:R.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ut,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:gt&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===de,decodeVideoTextureEmissive:Et&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===de,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Je,flipSided:w.side===Tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ut&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&w.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function A(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)y.push(L),y.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(m(y,w),v(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function m(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function v(w,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){const y=d[w.type];let L;if(y){const C=vi[y];L=km.clone(C.uniforms)}else L=w.uniforms;return L}function x(w,y){let L=h.get(y);return L!==void 0?++L.usedTimes:(L=new mv(i,y,w,s),l.push(L),h.set(y,L)),L}function S(w){if(--w.usedTimes===0){const y=l.indexOf(w);l[y]=l[l.length-1],l.pop(),h.delete(w.cacheKey),w.destroy()}}function _(w){a.remove(w)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:M,acquireProgram:x,releaseProgram:S,releaseShaderCache:_,programs:l,dispose:E}}function wv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,g,A,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:A,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=A,v.group=m),t++,v}function c(f,d,p,g,A,m){const v=a(f,d,p,g,A,m);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function l(f,d,p,g,A,m){const v=a(f,d,p,g,A,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||bv),n.length>1&&n.sort(d||Kf),s.length>1&&s.sort(d||Kf)}function u(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function _v(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Zf,i.set(n,[o])):s>=r.length?(o=new Zf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function yv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Wt};break;case"SpotLight":e={position:new T,direction:new T,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function Sv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ev=0;function Bv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cv(i){const t=new yv,e=Sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const s=new T,r=new Kt,o=new Kt;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,p=0,g=0,A=0,m=0,v=0,M=0,x=0,S=0,_=0,E=0;l.sort(Bv);for(let y=0,L=l.length;y<L;y++){const C=l[y],R=C.color,F=C.intensity,I=C.distance;let O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Vr?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=R.r*F,u+=R.g*F,f+=R.b*F;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],F);E++}else if(C.isDirectionalLight){const N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,tt=e.get(C);tt.shadowIntensity=z.intensity,tt.shadowBias=z.bias,tt.shadowNormalBias=z.normalBias,tt.shadowRadius=z.radius,tt.shadowMapSize=z.mapSize,n.directionalShadow[d]=tt,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=N,d++}else if(C.isSpotLight){const N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(R).multiplyScalar(F),N.distance=I,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[g]=N;const z=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,z.updateMatrices(C),C.castShadow&&_++),n.spotLightMatrix[g]=z.matrix,C.castShadow){const tt=e.get(C);tt.shadowIntensity=z.intensity,tt.shadowBias=z.bias,tt.shadowNormalBias=z.normalBias,tt.shadowRadius=z.radius,tt.shadowMapSize=z.mapSize,n.spotShadow[g]=tt,n.spotShadowMap[g]=O,x++}g++}else if(C.isRectAreaLight){const N=t.get(C);N.color.copy(R).multiplyScalar(F),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=N,A++}else if(C.isPointLight){const N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){const z=C.shadow,tt=e.get(C);tt.shadowIntensity=z.intensity,tt.shadowBias=z.bias,tt.shadowNormalBias=z.normalBias,tt.shadowRadius=z.radius,tt.shadowMapSize=z.mapSize,tt.shadowCameraNear=z.camera.near,tt.shadowCameraFar=z.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=C.shadow.matrix,M++}n.point[p]=N,p++}else if(C.isHemisphereLight){const N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(F),N.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[m]=N,m++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==d||w.pointLength!==p||w.spotLength!==g||w.rectAreaLength!==A||w.hemiLength!==m||w.numDirectionalShadows!==v||w.numPointShadows!==M||w.numSpotShadows!==x||w.numSpotMaps!==S||w.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=A,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+S-_,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,w.directionalLength=d,w.pointLength=p,w.spotLength=g,w.rectAreaLength=A,w.hemiLength=m,w.numDirectionalShadows=v,w.numPointShadows=M,w.numSpotShadows=x,w.numSpotMaps=S,w.numLightProbes=E,n.version=Ev++)}function c(l,h){let u=0,f=0,d=0,p=0,g=0;const A=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const M=l[m];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(A),u++}else if(M.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(A),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(A),d++}else if(M.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(A),o.identity(),r.copy(M.matrixWorld),r.premultiply(A),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(A),f++}else if(M.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(A),g++}}}return{setup:a,setupView:c,state:n}}function $f(i){const t=new Cv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Tv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new $f(i),t.set(s,[a])):r>=o.length?(a=new $f(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
}`,Fv=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],Rv=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],tu=new Kt,ro=new T,x0=new T;function Iv(i,t,e){let n=new eh;const s=new mt,r=new mt,o=new ye,a=new Vm,c=new Hm,l={},h=e.maxTextureSize,u={[xs]:Tn,[Tn]:xs,[Je]:Je},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Dv,fragmentShader:Pv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Be;p.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ye(p,f),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let m=this.type;this.render=function(_,E,w){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||_.length===0)return;this.type===Tp&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=yo);const y=i.getRenderTarget(),L=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Wi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const F=m!==this.type;F&&E.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=_.length;I<O;I++){const N=_[I],z=N.shadow;if(z===void 0){Xt("WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const tt=z.getFrameExtents();s.multiply(tt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,z.mapSize.y=r.y));const K=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=K,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===go){if(N.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new wi(s.x,s.y,{format:Vr,type:Yi,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),z.map.texture.name=N.name+".shadowMap",z.map.depthTexture=new ko(s.x,s.y,On),z.map.depthTexture.name=N.name+".shadowMapDepth",z.map.depthTexture.format=qi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=hn,z.map.depthTexture.magFilter=hn}else N.isPointLight?(z.map=new yd(s.x),z.map.depthTexture=new im(s.x,_i)):(z.map=new wi(s.x,s.y),z.map.depthTexture=new ko(s.x,s.y,_i)),z.map.depthTexture.name=N.name+".shadowMap",z.map.depthTexture.format=qi,this.type===yo?(z.map.depthTexture.compareFunction=K?Jl:ql,z.map.depthTexture.minFilter=Ke,z.map.depthTexture.magFilter=Ke):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=hn,z.map.depthTexture.magFilter=hn);z.camera.updateProjectionMatrix()}const at=z.map.isWebGLCubeRenderTarget?6:1;for(let lt=0;lt<at;lt++){if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(z.map),i.clear());const ut=z.getViewport(lt);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),R.viewport(o)}if(N.isPointLight){const ut=z.camera,Nt=z.matrix,qt=N.distance||ut.far;qt!==ut.far&&(ut.far=qt,ut.updateProjectionMatrix()),ro.setFromMatrixPosition(N.matrixWorld),ut.position.copy(ro),x0.copy(ut.position),x0.add(Fv[lt]),ut.up.copy(Rv[lt]),ut.lookAt(x0),ut.updateMatrixWorld(),Nt.makeTranslation(-ro.x,-ro.y,-ro.z),tu.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),z._frustum.setFromProjectionMatrix(tu,ut.coordinateSystem,ut.reversedDepth)}else z.updateMatrices(N);n=z.getFrustum(),x(E,w,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===go&&v(z,w),z.needsUpdate=!1}m=this.type,A.needsUpdate=!1,i.setRenderTarget(y,L,C)};function v(_,E){const w=t.update(g);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new wi(s.x,s.y,{format:Vr,type:Yi})),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(E,null,w,f,g,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(E,null,w,d,g,null)}function M(_,E,w,y){let L=null;const C=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)L=C;else if(L=w.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const R=L.uuid,F=E.uuid;let I=l[R];I===void 0&&(I={},l[R]=I);let O=I[F];O===void 0&&(O=L.clone(),I[F]=O,E.addEventListener("dispose",S)),L=O}if(L.visible=E.visible,L.wireframe=E.wireframe,y===go?L.side=E.shadowSide!==null?E.shadowSide:E.side:L.side=E.shadowSide!==null?E.shadowSide:u[E.side],L.alphaMap=E.alphaMap,L.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,L.map=E.map,L.clipShadows=E.clipShadows,L.clippingPlanes=E.clippingPlanes,L.clipIntersection=E.clipIntersection,L.displacementMap=E.displacementMap,L.displacementScale=E.displacementScale,L.displacementBias=E.displacementBias,L.wireframeLinewidth=E.wireframeLinewidth,L.linewidth=E.linewidth,w.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const R=i.properties.get(L);R.light=w}return L}function x(_,E,w,y,L){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&L===go)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);const F=t.update(_),I=_.material;if(Array.isArray(I)){const O=F.groups;for(let N=0,z=O.length;N<z;N++){const tt=O[N],K=I[tt.materialIndex];if(K&&K.visible){const at=M(_,K,y,L);_.onBeforeShadow(i,_,E,w,F,at,tt),i.renderBufferDirect(w,null,F,at,_,tt),_.onAfterShadow(i,_,E,w,F,at,tt)}}}else if(I.visible){const O=M(_,I,y,L);_.onBeforeShadow(i,_,E,w,F,O,null),i.renderBufferDirect(w,null,F,O,_,null),_.onAfterShadow(i,_,E,w,F,O,null)}}const R=_.children;for(let F=0,I=R.length;F<I;F++)x(R[F],E,w,y,L)}function S(_){_.target.removeEventListener("dispose",S);for(const w in l){const y=l[w],L=_.target.uuid;L in y&&(y[L].dispose(),delete y[L])}}}function Lv(i,t){function e(){let k=!1;const At=new ye;let dt=null;const Pt=new ye(0,0,0,0);return{setMask:function(ot){dt!==ot&&!k&&(i.colorMask(ot,ot,ot,ot),dt=ot)},setLocked:function(ot){k=ot},setClear:function(ot,J,Ut,jt,_e){_e===!0&&(ot*=jt,J*=jt,Ut*=jt),At.set(ot,J,Ut,jt),Pt.equals(At)===!1&&(i.clearColor(ot,J,Ut,jt),Pt.copy(At))},reset:function(){k=!1,dt=null,Pt.set(-1,0,0,0)}}}function n(){let k=!1,At=!1,dt=null,Pt=null,ot=null;return{setReversed:function(J){if(At!==J){const Ut=t.get("EXT_clip_control");J?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),At=J;const jt=ot;ot=null,this.setClear(jt)}},getReversed:function(){return At},setTest:function(J){J?et(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(J){dt!==J&&!k&&(i.depthMask(J),dt=J)},setFunc:function(J){if(At&&(J=lA[J]),Pt!==J){switch(J){case U0:i.depthFunc(i.NEVER);break;case N0:i.depthFunc(i.ALWAYS);break;case k0:i.depthFunc(i.LESS);break;case zr:i.depthFunc(i.LEQUAL);break;case O0:i.depthFunc(i.EQUAL);break;case G0:i.depthFunc(i.GEQUAL);break;case z0:i.depthFunc(i.GREATER);break;case Q0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=J}},setLocked:function(J){k=J},setClear:function(J){ot!==J&&(ot=J,At&&(J=1-J),i.clearDepth(J))},reset:function(){k=!1,dt=null,Pt=null,ot=null,At=!1}}}function s(){let k=!1,At=null,dt=null,Pt=null,ot=null,J=null,Ut=null,jt=null,_e=null;return{setTest:function(ue){k||(ue?et(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(ue){At!==ue&&!k&&(i.stencilMask(ue),At=ue)},setFunc:function(ue,Di,Pi){(dt!==ue||Pt!==Di||ot!==Pi)&&(i.stencilFunc(ue,Di,Pi),dt=ue,Pt=Di,ot=Pi)},setOp:function(ue,Di,Pi){(J!==ue||Ut!==Di||jt!==Pi)&&(i.stencilOp(ue,Di,Pi),J=ue,Ut=Di,jt=Pi)},setLocked:function(ue){k=ue},setClear:function(ue){_e!==ue&&(i.clearStencil(ue),_e=ue)},reset:function(){k=!1,At=null,dt=null,Pt=null,ot=null,J=null,Ut=null,jt=null,_e=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,g=!1,A=null,m=null,v=null,M=null,x=null,S=null,_=null,E=new Wt(0,0,0),w=0,y=!1,L=null,C=null,R=null,F=null,I=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,z=0;const tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(tt)[1]),N=z>=1):tt.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),N=z>=2);let K=null,at={};const lt=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),Nt=new ye().fromArray(lt),qt=new ye().fromArray(ut);function ft(k,At,dt,Pt){const ot=new Uint8Array(4),J=i.createTexture();i.bindTexture(k,J),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<dt;Ut++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(At+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return J}const H={};H[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(zr),$(!1),pt(Lh),et(i.CULL_FACE),j(Wi);function et(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Y(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function xt(k,At){return u[k]!==At?(i.bindFramebuffer(k,At),u[k]=At,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function St(k,At){let dt=d,Pt=!1;if(k){dt=f.get(At),dt===void 0&&(dt=[],f.set(At,dt));const ot=k.textures;if(dt.length!==ot.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Ut=ot.length;J<Ut;J++)dt[J]=i.COLOR_ATTACHMENT0+J;dt.length=ot.length,Pt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(dt)}function gt(k){return p!==k?(i.useProgram(k),p=k,!0):!1}const Vt={[ks]:i.FUNC_ADD,[Pp]:i.FUNC_SUBTRACT,[Fp]:i.FUNC_REVERSE_SUBTRACT};Vt[Rp]=i.MIN,Vt[Ip]=i.MAX;const Mt={[Lp]:i.ZERO,[Up]:i.ONE,[Np]:i.SRC_COLOR,[I0]:i.SRC_ALPHA,[Vp]:i.SRC_ALPHA_SATURATE,[zp]:i.DST_COLOR,[Op]:i.DST_ALPHA,[kp]:i.ONE_MINUS_SRC_COLOR,[L0]:i.ONE_MINUS_SRC_ALPHA,[Qp]:i.ONE_MINUS_DST_COLOR,[Gp]:i.ONE_MINUS_DST_ALPHA,[Hp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[Yp]:i.ONE_MINUS_CONSTANT_ALPHA};function j(k,At,dt,Pt,ot,J,Ut,jt,_e,ue){if(k===Wi){g===!0&&(Y(i.BLEND),g=!1);return}if(g===!1&&(et(i.BLEND),g=!0),k!==Dp){if(k!==A||ue!==y){if((m!==ks||x!==ks)&&(i.blendEquation(i.FUNC_ADD),m=ks,x=ks),ue)switch(k){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fo:i.blendFunc(i.ONE,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",k);break}else switch(k){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uh:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",k);break}v=null,M=null,S=null,_=null,E.set(0,0,0),w=0,A=k,y=ue}return}ot=ot||At,J=J||dt,Ut=Ut||Pt,(At!==m||ot!==x)&&(i.blendEquationSeparate(Vt[At],Vt[ot]),m=At,x=ot),(dt!==v||Pt!==M||J!==S||Ut!==_)&&(i.blendFuncSeparate(Mt[dt],Mt[Pt],Mt[J],Mt[Ut]),v=dt,M=Pt,S=J,_=Ut),(jt.equals(E)===!1||_e!==w)&&(i.blendColor(jt.r,jt.g,jt.b,_e),E.copy(jt),w=_e),A=k,y=!1}function nt(k,At){k.side===Je?Y(i.CULL_FACE):et(i.CULL_FACE);let dt=k.side===Tn;At&&(dt=!dt),$(dt),k.blending===Ir&&k.transparent===!1?j(Wi):j(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Pt=k.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(k){L!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),L=k)}function pt(k){k!==Bp?(et(i.CULL_FACE),k!==C&&(k===Lh?i.cullFace(i.BACK):k===Cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),C=k}function P(k){k!==R&&(N&&i.lineWidth(k),R=k)}function Et(k,At,dt){k?(et(i.POLYGON_OFFSET_FILL),(F!==At||I!==dt)&&(F=At,I=dt,o.getReversed()&&(At=-At),i.polygonOffset(At,dt))):Y(i.POLYGON_OFFSET_FILL)}function ct(k){k?et(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function Rt(k){k===void 0&&(k=i.TEXTURE0+O-1),K!==k&&(i.activeTexture(k),K=k)}function st(k,At,dt){dt===void 0&&(K===null?dt=i.TEXTURE0+O-1:dt=K);let Pt=at[dt];Pt===void 0&&(Pt={type:void 0,texture:void 0},at[dt]=Pt),(Pt.type!==k||Pt.texture!==At)&&(K!==dt&&(i.activeTexture(dt),K=dt),i.bindTexture(k,At||H[k]),Pt.type=k,Pt.texture=At)}function D(){const k=at[K];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(k){ae("WebGLState:",k)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(k){ae("WebGLState:",k)}}function X(){try{i.texSubImage2D(...arguments)}catch(k){ae("WebGLState:",k)}}function Z(){try{i.texSubImage3D(...arguments)}catch(k){ae("WebGLState:",k)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ae("WebGLState:",k)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ae("WebGLState:",k)}}function rt(){try{i.texStorage2D(...arguments)}catch(k){ae("WebGLState:",k)}}function Dt(){try{i.texStorage3D(...arguments)}catch(k){ae("WebGLState:",k)}}function zt(){try{i.texImage2D(...arguments)}catch(k){ae("WebGLState:",k)}}function it(){try{i.texImage3D(...arguments)}catch(k){ae("WebGLState:",k)}}function ht(k){Nt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Nt.copy(k))}function Lt(k){qt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),qt.copy(k))}function kt(k,At){let dt=l.get(At);dt===void 0&&(dt=new WeakMap,l.set(At,dt));let Pt=dt.get(k);Pt===void 0&&(Pt=i.getUniformBlockIndex(At,k.name),dt.set(k,Pt))}function Bt(k,At){const Pt=l.get(At).get(k);c.get(At)!==Pt&&(i.uniformBlockBinding(At,Pt,k.__bindingPointIndex),c.set(At,Pt))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,at={},u={},f=new WeakMap,d=[],p=null,g=!1,A=null,m=null,v=null,M=null,x=null,S=null,_=null,E=new Wt(0,0,0),w=0,y=!1,L=null,C=null,R=null,F=null,I=null,Nt.set(0,0,i.canvas.width,i.canvas.height),qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:Y,bindFramebuffer:xt,drawBuffers:St,useProgram:gt,setBlending:j,setMaterial:nt,setFlipSided:$,setCullFace:pt,setLineWidth:P,setPolygonOffset:Et,setScissorTest:ct,activeTexture:Rt,bindTexture:st,unbindTexture:D,compressedTexImage2D:b,compressedTexImage3D:U,texImage2D:zt,texImage3D:it,updateUBOMapping:kt,uniformBlockBinding:Bt,texStorage2D:rt,texStorage3D:Dt,texSubImage2D:X,texSubImage3D:Z,compressedTexSubImage2D:q,compressedTexSubImage3D:yt,scissor:ht,viewport:Lt,reset:ee}}function Uv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,b){return d?new OffscreenCanvas(D,b):Uo("canvas")}function g(D,b,U){let X=1;const Z=st(D);if((Z.width>U||Z.height>U)&&(X=U/Math.max(Z.width,Z.height)),X<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const q=Math.floor(X*Z.width),yt=Math.floor(X*Z.height);u===void 0&&(u=p(q,yt));const rt=b?p(q,yt):u;return rt.width=q,rt.height=yt,rt.getContext("2d").drawImage(D,0,0,q,yt),Xt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+yt+")."),rt}else return"data"in D&&Xt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),D;return D}function A(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,b,U,X,Z=!1){if(D!==null){if(i[D]!==void 0)return i[D];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let q=b;if(b===i.RED&&(U===i.FLOAT&&(q=i.R32F),U===i.HALF_FLOAT&&(q=i.R16F),U===i.UNSIGNED_BYTE&&(q=i.R8)),b===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.R8UI),U===i.UNSIGNED_SHORT&&(q=i.R16UI),U===i.UNSIGNED_INT&&(q=i.R32UI),U===i.BYTE&&(q=i.R8I),U===i.SHORT&&(q=i.R16I),U===i.INT&&(q=i.R32I)),b===i.RG&&(U===i.FLOAT&&(q=i.RG32F),U===i.HALF_FLOAT&&(q=i.RG16F),U===i.UNSIGNED_BYTE&&(q=i.RG8)),b===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RG8UI),U===i.UNSIGNED_SHORT&&(q=i.RG16UI),U===i.UNSIGNED_INT&&(q=i.RG32UI),U===i.BYTE&&(q=i.RG8I),U===i.SHORT&&(q=i.RG16I),U===i.INT&&(q=i.RG32I)),b===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGB8UI),U===i.UNSIGNED_SHORT&&(q=i.RGB16UI),U===i.UNSIGNED_INT&&(q=i.RGB32UI),U===i.BYTE&&(q=i.RGB8I),U===i.SHORT&&(q=i.RGB16I),U===i.INT&&(q=i.RGB32I)),b===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),U===i.UNSIGNED_INT&&(q=i.RGBA32UI),U===i.BYTE&&(q=i.RGBA8I),U===i.SHORT&&(q=i.RGBA16I),U===i.INT&&(q=i.RGBA32I)),b===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),b===i.RGBA){const yt=Z?ic:ce.getTransfer(X);U===i.FLOAT&&(q=i.RGBA32F),U===i.HALF_FLOAT&&(q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(q=yt===de?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(D,b){let U;return D?b===null||b===_i||b===Io?U=i.DEPTH24_STENCIL8:b===On?U=i.DEPTH32F_STENCIL8:b===Ro&&(U=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===_i||b===Io?U=i.DEPTH_COMPONENT24:b===On?U=i.DEPTH_COMPONENT32F:b===Ro&&(U=i.DEPTH_COMPONENT16),U}function S(D,b){return A(D)===!0||D.isFramebufferTexture&&D.minFilter!==hn&&D.minFilter!==Ke?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function _(D){const b=D.target;b.removeEventListener("dispose",_),w(b),b.isVideoTexture&&h.delete(b)}function E(D){const b=D.target;b.removeEventListener("dispose",E),L(b)}function w(D){const b=n.get(D);if(b.__webglInit===void 0)return;const U=D.source,X=f.get(U);if(X){const Z=X[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&y(D),Object.keys(X).length===0&&f.delete(U)}n.remove(D)}function y(D){const b=n.get(D);i.deleteTexture(b.__webglTexture);const U=D.source,X=f.get(U);delete X[b.__cacheKey],o.memory.textures--}function L(D){const b=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(b.__webglFramebuffer[X]))for(let Z=0;Z<b.__webglFramebuffer[X].length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[X][Z]);else i.deleteFramebuffer(b.__webglFramebuffer[X]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[X])}else{if(Array.isArray(b.__webglFramebuffer))for(let X=0;X<b.__webglFramebuffer.length;X++)i.deleteFramebuffer(b.__webglFramebuffer[X]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let X=0;X<b.__webglColorRenderbuffer.length;X++)b.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[X]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const U=D.textures;for(let X=0,Z=U.length;X<Z;X++){const q=n.get(U[X]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(U[X])}n.remove(D)}let C=0;function R(){C=0}function F(){const D=C;return D>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function I(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function O(D,b){const U=n.get(D);if(D.isVideoTexture&&ct(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&U.__version!==D.version){const X=D.image;if(X===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{H(U,D,b);return}}else D.isExternalTexture&&(U.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+b)}function N(D,b){const U=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&U.__version!==D.version){H(U,D,b);return}else D.isExternalTexture&&(U.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+b)}function z(D,b){const U=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&U.__version!==D.version){H(U,D,b);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+b)}function tt(D,b){const U=n.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&U.__version!==D.version){et(U,D,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+b)}const K={[js]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[nc]:i.MIRRORED_REPEAT},at={[hn]:i.NEAREST,[Kp]:i.NEAREST_MIPMAP_NEAREST,[$o]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[Nc]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},lt={[tA]:i.NEVER,[rA]:i.ALWAYS,[eA]:i.LESS,[ql]:i.LEQUAL,[nA]:i.EQUAL,[Jl]:i.GEQUAL,[iA]:i.GREATER,[sA]:i.NOTEQUAL};function ut(D,b){if(b.type===On&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ke||b.magFilter===Nc||b.magFilter===$o||b.magFilter===Qi||b.minFilter===Ke||b.minFilter===Nc||b.minFilter===$o||b.minFilter===Qi)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,K[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,at[b.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hn||b.minFilter!==$o&&b.minFilter!==Qi||b.type===On&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Nt(D,b){let U=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",_));const X=b.source;let Z=f.get(X);Z===void 0&&(Z={},f.set(X,Z));const q=I(b);if(q!==D.__cacheKey){Z[q]===void 0&&(Z[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),Z[q].usedTimes++;const yt=Z[D.__cacheKey];yt!==void 0&&(Z[D.__cacheKey].usedTimes--,yt.usedTimes===0&&y(b)),D.__cacheKey=q,D.__webglTexture=Z[q].texture}return U}function qt(D,b,U){return Math.floor(Math.floor(D/U)/b)}function ft(D,b,U,X){const q=D.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,U,X,b.data);else{q.sort((it,ht)=>it.start-ht.start);let yt=0;for(let it=1;it<q.length;it++){const ht=q[yt],Lt=q[it],kt=ht.start+ht.count,Bt=qt(Lt.start,b.width,4),ee=qt(ht.start,b.width,4);Lt.start<=kt+1&&Bt===ee&&qt(Lt.start+Lt.count-1,b.width,4)===Bt?ht.count=Math.max(ht.count,Lt.start+Lt.count-ht.start):(++yt,q[yt]=Lt)}q.length=yt+1;const rt=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let it=0,ht=q.length;it<ht;it++){const Lt=q[it],kt=Math.floor(Lt.start/4),Bt=Math.ceil(Lt.count/4),ee=kt%b.width,k=Math.floor(kt/b.width),At=Bt,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,ee,k,At,dt,U,X,b.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function H(D,b,U){let X=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=i.TEXTURE_3D);const Z=Nt(D,b),q=b.source;e.bindTexture(X,D.__webglTexture,i.TEXTURE0+U);const yt=n.get(q);if(q.version!==yt.__version||Z===!0){e.activeTexture(i.TEXTURE0+U);const rt=ce.getPrimaries(ce.workingColorSpace),Dt=b.colorSpace===us?null:ce.getPrimaries(b.colorSpace),zt=b.colorSpace===us||rt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let it=g(b.image,!1,s.maxTextureSize);it=Rt(b,it);const ht=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type);let kt=M(b.internalFormat,ht,Lt,b.colorSpace,b.isVideoTexture);ut(X,b);let Bt;const ee=b.mipmaps,k=b.isVideoTexture!==!0,At=yt.__version===void 0||Z===!0,dt=q.dataReady,Pt=S(b,it);if(b.isDepthTexture)kt=x(b.format===Vs,b.type),At&&(k?e.texStorage2D(i.TEXTURE_2D,1,kt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,kt,it.width,it.height,0,ht,Lt,null));else if(b.isDataTexture)if(ee.length>0){k&&At&&e.texStorage2D(i.TEXTURE_2D,Pt,kt,ee[0].width,ee[0].height);for(let ot=0,J=ee.length;ot<J;ot++)Bt=ee[ot],k?dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Bt.width,Bt.height,ht,Lt,Bt.data):e.texImage2D(i.TEXTURE_2D,ot,kt,Bt.width,Bt.height,0,ht,Lt,Bt.data);b.generateMipmaps=!1}else k?(At&&e.texStorage2D(i.TEXTURE_2D,Pt,kt,it.width,it.height),dt&&ft(b,it,ht,Lt)):e.texImage2D(i.TEXTURE_2D,0,kt,it.width,it.height,0,ht,Lt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,kt,ee[0].width,ee[0].height,it.depth);for(let ot=0,J=ee.length;ot<J;ot++)if(Bt=ee[ot],b.format!==Gn)if(ht!==null)if(k){if(dt)if(b.layerUpdates.size>0){const Ut=Pf(Bt.width,Bt.height,b.format,b.type);for(const jt of b.layerUpdates){const _e=Bt.data.subarray(jt*Ut/Bt.data.BYTES_PER_ELEMENT,(jt+1)*Ut/Bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,jt,Bt.width,Bt.height,1,ht,_e)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Bt.width,Bt.height,it.depth,ht,Bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,kt,Bt.width,Bt.height,it.depth,0,Bt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Bt.width,Bt.height,it.depth,ht,Lt,Bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,kt,Bt.width,Bt.height,it.depth,0,ht,Lt,Bt.data)}else{k&&At&&e.texStorage2D(i.TEXTURE_2D,Pt,kt,ee[0].width,ee[0].height);for(let ot=0,J=ee.length;ot<J;ot++)Bt=ee[ot],b.format!==Gn?ht!==null?k?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Bt.width,Bt.height,ht,Bt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,kt,Bt.width,Bt.height,0,Bt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Bt.width,Bt.height,ht,Lt,Bt.data):e.texImage2D(i.TEXTURE_2D,ot,kt,Bt.width,Bt.height,0,ht,Lt,Bt.data)}else if(b.isDataArrayTexture)if(k){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,kt,it.width,it.height,it.depth),dt)if(b.layerUpdates.size>0){const ot=Pf(it.width,it.height,b.format,b.type);for(const J of b.layerUpdates){const Ut=it.data.subarray(J*ot/it.data.BYTES_PER_ELEMENT,(J+1)*ot/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,ht,Lt,Ut)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ht,Lt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,it.width,it.height,it.depth,0,ht,Lt,it.data);else if(b.isData3DTexture)k?(At&&e.texStorage3D(i.TEXTURE_3D,Pt,kt,it.width,it.height,it.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ht,Lt,it.data)):e.texImage3D(i.TEXTURE_3D,0,kt,it.width,it.height,it.depth,0,ht,Lt,it.data);else if(b.isFramebufferTexture){if(At)if(k)e.texStorage2D(i.TEXTURE_2D,Pt,kt,it.width,it.height);else{let ot=it.width,J=it.height;for(let Ut=0;Ut<Pt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,kt,ot,J,0,ht,Lt,null),ot>>=1,J>>=1}}else if(ee.length>0){if(k&&At){const ot=st(ee[0]);e.texStorage2D(i.TEXTURE_2D,Pt,kt,ot.width,ot.height)}for(let ot=0,J=ee.length;ot<J;ot++)Bt=ee[ot],k?dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ht,Lt,Bt):e.texImage2D(i.TEXTURE_2D,ot,kt,ht,Lt,Bt);b.generateMipmaps=!1}else if(k){if(At){const ot=st(it);e.texStorage2D(i.TEXTURE_2D,Pt,kt,ot.width,ot.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Lt,it)}else e.texImage2D(i.TEXTURE_2D,0,kt,ht,Lt,it);A(b)&&m(X),yt.__version=q.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function et(D,b,U){if(b.image.length!==6)return;const X=Nt(D,b),Z=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+U);const q=n.get(Z);if(Z.version!==q.__version||X===!0){e.activeTexture(i.TEXTURE0+U);const yt=ce.getPrimaries(ce.workingColorSpace),rt=b.colorSpace===us?null:ce.getPrimaries(b.colorSpace),Dt=b.colorSpace===us||yt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const zt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,ht=[];for(let J=0;J<6;J++)!zt&&!it?ht[J]=g(b.image[J],!0,s.maxCubemapSize):ht[J]=it?b.image[J].image:b.image[J],ht[J]=Rt(b,ht[J]);const Lt=ht[0],kt=r.convert(b.format,b.colorSpace),Bt=r.convert(b.type),ee=M(b.internalFormat,kt,Bt,b.colorSpace),k=b.isVideoTexture!==!0,At=q.__version===void 0||X===!0,dt=Z.dataReady;let Pt=S(b,Lt);ut(i.TEXTURE_CUBE_MAP,b);let ot;if(zt){k&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,ee,Lt.width,Lt.height);for(let J=0;J<6;J++){ot=ht[J].mipmaps;for(let Ut=0;Ut<ot.length;Ut++){const jt=ot[Ut];b.format!==Gn?kt!==null?k?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ut,0,0,jt.width,jt.height,kt,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ut,ee,jt.width,jt.height,0,jt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ut,0,0,jt.width,jt.height,kt,Bt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ut,ee,jt.width,jt.height,0,kt,Bt,jt.data)}}}else{if(ot=b.mipmaps,k&&At){ot.length>0&&Pt++;const J=st(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,ee,J.width,J.height)}for(let J=0;J<6;J++)if(it){k?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ht[J].width,ht[J].height,kt,Bt,ht[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ee,ht[J].width,ht[J].height,0,kt,Bt,ht[J].data);for(let Ut=0;Ut<ot.length;Ut++){const _e=ot[Ut].image[J].image;k?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ut+1,0,0,_e.width,_e.height,kt,Bt,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ut+1,ee,_e.width,_e.height,0,kt,Bt,_e.data)}}else{k?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,kt,Bt,ht[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ee,kt,Bt,ht[J]);for(let Ut=0;Ut<ot.length;Ut++){const jt=ot[Ut];k?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ut+1,0,0,kt,Bt,jt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ut+1,ee,kt,Bt,jt.image[J])}}}A(b)&&m(i.TEXTURE_CUBE_MAP),q.__version=Z.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Y(D,b,U,X,Z,q){const yt=r.convert(U.format,U.colorSpace),rt=r.convert(U.type),Dt=M(U.internalFormat,yt,rt,U.colorSpace),zt=n.get(b),it=n.get(U);if(it.__renderTarget=b,!zt.__hasExternalTextures){const ht=Math.max(1,b.width>>q),Lt=Math.max(1,b.height>>q);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,Dt,ht,Lt,b.depth,0,yt,rt,null):e.texImage2D(Z,q,Dt,ht,Lt,0,yt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Z,it.__webglTexture,0,P(b)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Z,it.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(D,b,U){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){const X=b.depthTexture,Z=X&&X.isDepthTexture?X.type:null,q=x(b.stencilBuffer,Z),yt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(b),q,b.width,b.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(b),q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,D)}else{const X=b.textures;for(let Z=0;Z<X.length;Z++){const q=X[Z],yt=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),Dt=M(q.internalFormat,yt,rt,q.colorSpace);Et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(b),Dt,b.width,b.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(b),Dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(D,b,U){const X=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(b.depthTexture);if(Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,b.depthTexture.addEventListener("dispose",_)),Z.__webglTexture===void 0){Z.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ut(i.TEXTURE_CUBE_MAP,b.depthTexture);const zt=r.convert(b.depthTexture.format),it=r.convert(b.depthTexture.type);let ht;b.depthTexture.format===qi?ht=i.DEPTH_COMPONENT24:b.depthTexture.format===Vs&&(ht=i.DEPTH24_STENCIL8);for(let Lt=0;Lt<6;Lt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,ht,b.width,b.height,0,zt,it,null)}}else O(b.depthTexture,0);const q=Z.__webglTexture,yt=P(b),rt=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,Dt=b.depthTexture.format===Vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===qi)Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,rt,q,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,rt,q,0);else if(b.depthTexture.format===Vs)Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,rt,q,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,rt,q,0);else throw new Error("Unknown depthTexture format")}function gt(D){const b=n.get(D),U=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const X=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){const Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",Z)};X.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=X}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(U)for(let X=0;X<6;X++)St(b.__webglFramebuffer[X],D,X);else{const X=D.texture.mipmaps;X&&X.length>0?St(b.__webglFramebuffer[0],D,0):St(b.__webglFramebuffer,D,0)}else if(U){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=i.createRenderbuffer(),xt(b.__webglDepthbuffer[X],D,!1);else{const Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,q)}}else{const X=D.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),xt(b.__webglDepthbuffer,D,!1);else{const Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(D,b,U){const X=n.get(D);b!==void 0&&Y(X.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&gt(D)}function Mt(D){const b=D.texture,U=n.get(D),X=n.get(b);D.addEventListener("dispose",E);const Z=D.textures,q=D.isWebGLCubeRenderTarget===!0,yt=Z.length>1;if(yt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=b.version,o.memory.textures++),q){U.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer[rt]=[];for(let Dt=0;Dt<b.mipmaps.length;Dt++)U.__webglFramebuffer[rt][Dt]=i.createFramebuffer()}else U.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)U.__webglFramebuffer[rt]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(yt)for(let rt=0,Dt=Z.length;rt<Dt;rt++){const zt=n.get(Z[rt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Et(D)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let rt=0;rt<Z.length;rt++){const Dt=Z[rt];U.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[rt]);const zt=r.convert(Dt.format,Dt.colorSpace),it=r.convert(Dt.type),ht=M(Dt.internalFormat,zt,it,Dt.colorSpace,D.isXRRenderTarget===!0),Lt=P(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ht,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,U.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(U.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),ut(i.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Dt=0;Dt<b.mipmaps.length;Dt++)Y(U.__webglFramebuffer[rt][Dt],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt);else Y(U.__webglFramebuffer[rt],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);A(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let rt=0,Dt=Z.length;rt<Dt;rt++){const zt=Z[rt],it=n.get(zt);let ht=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ht=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,it.__webglTexture),ut(ht,zt),Y(U.__webglFramebuffer,D,zt,i.COLOR_ATTACHMENT0+rt,ht,0),A(zt)&&m(ht)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(rt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,X.__webglTexture),ut(rt,b),b.mipmaps&&b.mipmaps.length>0)for(let Dt=0;Dt<b.mipmaps.length;Dt++)Y(U.__webglFramebuffer[Dt],D,b,i.COLOR_ATTACHMENT0,rt,Dt);else Y(U.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,rt,0);A(b)&&m(rt),e.unbindTexture()}D.depthBuffer&&gt(D)}function j(D){const b=D.textures;for(let U=0,X=b.length;U<X;U++){const Z=b[U];if(A(Z)){const q=v(D),yt=n.get(Z).__webglTexture;e.bindTexture(q,yt),m(q),e.unbindTexture()}}}const nt=[],$=[];function pt(D){if(D.samples>0){if(Et(D)===!1){const b=D.textures,U=D.width,X=D.height;let Z=i.COLOR_BUFFER_BIT;const q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(D),rt=b.length>1;if(rt)for(let zt=0;zt<b.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer);const Dt=D.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let zt=0;zt<b.length;zt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[zt]);const it=n.get(b[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,U,X,0,0,U,X,Z,i.NEAREST),c===!0&&(nt.length=0,$.length=0,nt.push(i.COLOR_ATTACHMENT0+zt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(nt.push(q),$.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let zt=0;zt<b.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[zt]);const it=n.get(b[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function P(D){return Math.min(s.maxSamples,D.samples)}function Et(D){const b=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ct(D){const b=o.render.frame;h.get(D)!==b&&(h.set(D,b),D.update())}function Rt(D,b){const U=D.colorSpace,X=D.format,Z=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||U!==Hr&&U!==us&&(ce.getTransfer(U)===de?(X!==Gn||Z!==Un)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",U)),b}function st(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=R,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=tt,this.rebindTextures=Vt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Et,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Nv(i,t){function e(n,s=us){let r;const o=ce.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return i.BYTE;if(n===ju)return i.SHORT;if(n===Ro)return i.UNSIGNED_SHORT;if(n===zl)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Yi)return i.HALF_FLOAT;if(n===$u)return i.ALPHA;if(n===td)return i.RGB;if(n===Gn)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===Vs)return i.DEPTH_STENCIL;if(n===Hl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===Vr)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===Ha||n===Wa||n===Xa||n===Ya)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===V0||n===H0||n===W0||n===X0)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===V0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===H0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===W0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===X0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Y0||n===q0||n===J0||n===j0||n===K0||n===Z0||n===$0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Y0||n===q0)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===J0)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===j0)return r.COMPRESSED_R11_EAC;if(n===K0)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Z0)return r.COMPRESSED_RG11_EAC;if(n===$0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===fl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===Al||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===vl||n===xl||n===Ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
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

}`;class Gv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ld(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Sn({vertexShader:kv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zv extends qr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const g=typeof XRWebGLBinding<"u",A=new Gv,m={},v=e.getContextAttributes();let M=null,x=null;const S=[],_=[],E=new mt;let w=null;const y=new Hn;y.viewport=new ye;const L=new Hn;L.viewport=new ye;const C=[y,L],R=new $m;let F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let et=S[H];return et===void 0&&(et=new Vc,S[H]=et),et.getTargetRaySpace()},this.getControllerGrip=function(H){let et=S[H];return et===void 0&&(et=new Vc,S[H]=et),et.getGripSpace()},this.getHand=function(H){let et=S[H];return et===void 0&&(et=new Vc,S[H]=et),et.getHandSpace()};function O(H){const et=_.indexOf(H.inputSource);if(et===-1)return;const Y=S[et];Y!==void 0&&(Y.update(H.inputSource,H.frame,l||o),Y.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",z);for(let H=0;H<S.length;H++){const et=_[H];et!==null&&(_[H]=null,S[H].disconnect(et))}F=null,I=null,A.reset();for(const H in m)delete m[H];t.setRenderTarget(M),d=null,f=null,u=null,s=null,x=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",N),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,xt=null,St=null;v.depth&&(St=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=v.stencil?Vs:qi,xt=v.stencil?Io:_i);const gt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new wi(f.textureWidth,f.textureHeight,{format:Gn,type:Un,depthTexture:new ko(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Y={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new wi(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function z(H){for(let et=0;et<H.removed.length;et++){const Y=H.removed[et],xt=_.indexOf(Y);xt>=0&&(_[xt]=null,S[xt].disconnect(Y))}for(let et=0;et<H.added.length;et++){const Y=H.added[et];let xt=_.indexOf(Y);if(xt===-1){for(let gt=0;gt<S.length;gt++)if(gt>=_.length){_.push(Y),xt=gt;break}else if(_[gt]===null){_[gt]=Y,xt=gt;break}if(xt===-1)break}const St=S[xt];St&&St.connect(Y)}}const tt=new T,K=new T;function at(H,et,Y){tt.setFromMatrixPosition(et.matrixWorld),K.setFromMatrixPosition(Y.matrixWorld);const xt=tt.distanceTo(K),St=et.projectionMatrix.elements,gt=Y.projectionMatrix.elements,Vt=St[14]/(St[10]-1),Mt=St[14]/(St[10]+1),j=(St[9]+1)/St[5],nt=(St[9]-1)/St[5],$=(St[8]-1)/St[0],pt=(gt[8]+1)/gt[0],P=Vt*$,Et=Vt*pt,ct=xt/(-$+pt),Rt=ct*-$;if(et.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Rt),H.translateZ(ct),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),St[10]===-1)H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const st=Vt+ct,D=Mt+ct,b=P-Rt,U=Et+(xt-Rt),X=j*Mt/D*st,Z=nt*Mt/D*st;H.projectionMatrix.makePerspective(b,U,X,Z,st,D),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function lt(H,et){et===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(et.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let et=H.near,Y=H.far;A.texture!==null&&(A.depthNear>0&&(et=A.depthNear),A.depthFar>0&&(Y=A.depthFar)),R.near=L.near=y.near=et,R.far=L.far=y.far=Y,(F!==R.near||I!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,I=R.far),R.layers.mask=H.layers.mask|6,y.layers.mask=R.layers.mask&-5,L.layers.mask=R.layers.mask&-3;const xt=H.parent,St=R.cameras;lt(R,xt);for(let gt=0;gt<St.length;gt++)lt(St[gt],xt);St.length===2?at(R,y,L):R.projectionMatrix.copy(y.projectionMatrix),ut(H,R,xt)};function ut(H,et,Y){Y===null?H.matrix.copy(et.matrixWorld):(H.matrix.copy(Y.matrixWorld),H.matrix.invert(),H.matrix.multiply(et.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=No*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(R)},this.getCameraTexture=function(H){return m[H]};let Nt=null;function qt(H,et){if(h=et.getViewerPose(l||o),p=et,h!==null){const Y=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let xt=!1;Y.length!==R.cameras.length&&(R.cameras.length=0,xt=!0);for(let Mt=0;Mt<Y.length;Mt++){const j=Y[Mt];let nt=null;if(d!==null)nt=d.getViewport(j);else{const pt=u.getViewSubImage(f,j);nt=pt.viewport,Mt===0&&(t.setRenderTargetTextures(x,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(x))}let $=C[Mt];$===void 0&&($=new Hn,$.layers.enable(Mt),$.viewport=new ye,C[Mt]=$),$.matrix.fromArray(j.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(j.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(nt.x,nt.y,nt.width,nt.height),Mt===0&&(R.matrix.copy($.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),xt===!0&&R.cameras.push($)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const Mt=u.getDepthInformation(Y[0]);Mt&&Mt.isValid&&Mt.texture&&A.init(Mt,s.renderState)}if(St&&St.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let Mt=0;Mt<Y.length;Mt++){const j=Y[Mt].camera;if(j){let nt=m[j];nt||(nt=new ld,m[j]=nt);const $=u.getCameraImage(j);nt.sourceTexture=$}}}}for(let Y=0;Y<S.length;Y++){const xt=_[Y],St=S[Y];xt!==null&&St!==void 0&&St.update(xt,et,l||o)}Nt&&Nt(H,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}const ft=new _d;ft.setAnimationLoop(qt),this.setAnimationLoop=function(H){Nt=H},this.dispose=function(){}}}const Fs=new $n,Qv=new Kt;function Vv(i,t){function e(A,m){A.matrixAutoUpdate===!0&&A.updateMatrix(),m.value.copy(A.matrix)}function n(A,m){m.color.getRGB(A.fogColor.value,xd(i)),m.isFog?(A.fogNear.value=m.near,A.fogFar.value=m.far):m.isFogExp2&&(A.fogDensity.value=m.density)}function s(A,m,v,M,x){m.isMeshBasicMaterial?r(A,m):m.isMeshLambertMaterial?(r(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(A,m),u(A,m)):m.isMeshPhongMaterial?(r(A,m),h(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(A,m),f(A,m),m.isMeshPhysicalMaterial&&d(A,m,x)):m.isMeshMatcapMaterial?(r(A,m),p(A,m)):m.isMeshDepthMaterial?r(A,m):m.isMeshDistanceMaterial?(r(A,m),g(A,m)):m.isMeshNormalMaterial?r(A,m):m.isLineBasicMaterial?(o(A,m),m.isLineDashedMaterial&&a(A,m)):m.isPointsMaterial?c(A,m,v,M):m.isSpriteMaterial?l(A,m):m.isShadowMaterial?(A.color.value.copy(m.color),A.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(A,m){A.opacity.value=m.opacity,m.color&&A.diffuse.value.copy(m.color),m.emissive&&A.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.bumpMap&&(A.bumpMap.value=m.bumpMap,e(m.bumpMap,A.bumpMapTransform),A.bumpScale.value=m.bumpScale,m.side===Tn&&(A.bumpScale.value*=-1)),m.normalMap&&(A.normalMap.value=m.normalMap,e(m.normalMap,A.normalMapTransform),A.normalScale.value.copy(m.normalScale),m.side===Tn&&A.normalScale.value.negate()),m.displacementMap&&(A.displacementMap.value=m.displacementMap,e(m.displacementMap,A.displacementMapTransform),A.displacementScale.value=m.displacementScale,A.displacementBias.value=m.displacementBias),m.emissiveMap&&(A.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,A.emissiveMapTransform)),m.specularMap&&(A.specularMap.value=m.specularMap,e(m.specularMap,A.specularMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,x=v.envMapRotation;M&&(A.envMap.value=M,Fs.copy(x),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),A.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(Fs)),A.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,A.reflectivity.value=m.reflectivity,A.ior.value=m.ior,A.refractionRatio.value=m.refractionRatio),m.lightMap&&(A.lightMap.value=m.lightMap,A.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,A.lightMapTransform)),m.aoMap&&(A.aoMap.value=m.aoMap,A.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,A.aoMapTransform))}function o(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform))}function a(A,m){A.dashSize.value=m.dashSize,A.totalSize.value=m.dashSize+m.gapSize,A.scale.value=m.scale}function c(A,m,v,M){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.size.value=m.size*v,A.scale.value=M*.5,m.map&&(A.map.value=m.map,e(m.map,A.uvTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function l(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.rotation.value=m.rotation,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function h(A,m){A.specular.value.copy(m.specular),A.shininess.value=Math.max(m.shininess,1e-4)}function u(A,m){m.gradientMap&&(A.gradientMap.value=m.gradientMap)}function f(A,m){A.metalness.value=m.metalness,m.metalnessMap&&(A.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,A.metalnessMapTransform)),A.roughness.value=m.roughness,m.roughnessMap&&(A.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,A.roughnessMapTransform)),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)}function d(A,m,v){A.ior.value=m.ior,m.sheen>0&&(A.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),A.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(A.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,A.sheenColorMapTransform)),m.sheenRoughnessMap&&(A.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,A.sheenRoughnessMapTransform))),m.clearcoat>0&&(A.clearcoat.value=m.clearcoat,A.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(A.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,A.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(A.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&A.clearcoatNormalScale.value.negate())),m.dispersion>0&&(A.dispersion.value=m.dispersion),m.iridescence>0&&(A.iridescence.value=m.iridescence,A.iridescenceIOR.value=m.iridescenceIOR,A.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],A.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(A.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,A.iridescenceMapTransform)),m.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),m.transmission>0&&(A.transmission.value=m.transmission,A.transmissionSamplerMap.value=v.texture,A.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(A.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,A.transmissionMapTransform)),A.thickness.value=m.thickness,m.thicknessMap&&(A.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=m.attenuationDistance,A.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(A.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(A.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=m.specularIntensity,A.specularColor.value.copy(m.specularColor),m.specularColorMap&&(A.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,A.specularColorMapTransform)),m.specularIntensityMap&&(A.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,A.specularIntensityMapTransform))}function p(A,m){m.matcap&&(A.matcap.value=m.matcap)}function g(A,m){const v=t.get(m).light;A.referencePosition.value.setFromMatrixPosition(v.matrixWorld),A.nearDistance.value=v.shadow.camera.near,A.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const x=M.program;n.uniformBlockBinding(v,x)}function l(v,M){let x=s[v.id];x===void 0&&(p(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",A));const S=M.program;n.updateUBOMapping(v,S);const _=t.render.frame;r[v.id]!==_&&(f(v),r[v.id]=_)}function h(v){const M=u();v.__bindingPointIndex=M;const x=i.createBuffer(),S=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return ae("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const M=s[v.id],x=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let _=0,E=x.length;_<E;_++){const w=Array.isArray(x[_])?x[_]:[x[_]];for(let y=0,L=w.length;y<L;y++){const C=w[y];if(d(C,_,y,S)===!0){const R=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let I=0;for(let O=0;O<F.length;O++){const N=F[O],z=g(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,R+I,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,I),I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,M,x,S){const _=v.value,E=M+"_"+x;if(S[E]===void 0)return typeof _=="number"||typeof _=="boolean"?S[E]=_:S[E]=_.clone(),!0;{const w=S[E];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[E]=_,!0}else if(w.equals(_)===!1)return w.copy(_),!0}return!1}function p(v){const M=v.uniforms;let x=0;const S=16;for(let E=0,w=M.length;E<w;E++){const y=Array.isArray(M[E])?M[E]:[M[E]];for(let L=0,C=y.length;L<C;L++){const R=y[L],F=Array.isArray(R.value)?R.value:[R.value];for(let I=0,O=F.length;I<O;I++){const N=F[I],z=g(N),tt=x%S,K=tt%z.boundary,at=tt+K;x+=K,at!==0&&S-at<z.storage&&(x+=S-at),R.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=z.storage}}}const _=x%S;return _>0&&(x+=S-_),v.__size=x,v.__cache={},this}function g(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Xt("WebGLRenderer: Unsupported uniform value type.",v),M}function A(v){const M=v.target;M.removeEventListener("dispose",A);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}const Wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let di=null;function Xv(){return di===null&&(di=new $s(Wv,16,16,Vr,Yi),di.name="DFG_LUT",di.minFilter=Ke,di.magFilter=Ke,di.wrapS=zi,di.wrapT=zi,di.generateMipmaps=!1,di.needsUpdate=!0),di}class Yv{constructor(t={}){const{canvas:e=aA(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=d,A=new Set([Yl,Xl,Wl]),m=new Set([Un,_i,Ro,Io,Ql,Vl]),v=new Uint32Array(4),M=new Int32Array(4);let x=null,S=null;const _=[],E=[];let w=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let L=!1;this._outputColorSpace=_n;let C=0,R=0,F=null,I=-1,O=null;const N=new ye,z=new ye;let tt=null;const K=new Wt(0);let at=0,lt=e.width,ut=e.height,Nt=1,qt=null,ft=null;const H=new ye(0,0,lt,ut),et=new ye(0,0,lt,ut);let Y=!1;const xt=new eh;let St=!1,gt=!1;const Vt=new Kt,Mt=new T,j=new ye,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function pt(){return F===null?Nt:1}let P=n;function Et(B,G){return e.getContext(B,G)}try{const B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gl}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",_e,!1),P===null){const G="webgl2";if(P=Et(G,B),P===null)throw Et(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw ae("WebGLRenderer: "+B.message),B}let ct,Rt,st,D,b,U,X,Z,q,yt,rt,Dt,zt,it,ht,Lt,kt,Bt,ee,k,At,dt,Pt;function ot(){ct=new Y2(P),ct.init(),At=new Nv(P,ct),Rt=new O2(P,ct,t,At),st=new Lv(P,ct),Rt.reversedDepthBuffer&&f&&st.buffers.depth.setReversed(!0),D=new j2(P),b=new wv,U=new Uv(P,ct,st,b,Rt,At,D),X=new X2(y),Z=new e1(P),dt=new N2(P,Z),q=new q2(P,Z,D,dt),yt=new Z2(P,q,Z,dt,D),Bt=new K2(P,Rt,U),ht=new G2(b),rt=new Mv(y,X,ct,Rt,dt,ht),Dt=new Vv(y,b),zt=new _v,it=new Tv(ct),kt=new U2(y,X,st,yt,p,c),Lt=new Iv(y,yt,Rt),Pt=new Hv(P,D,Rt,st),ee=new k2(P,ct,D),k=new J2(P,ct,D),D.programs=rt.programs,y.capabilities=Rt,y.extensions=ct,y.properties=b,y.renderLists=zt,y.shadowMap=Lt,y.state=st,y.info=D}ot(),g!==Un&&(w=new t3(g,e.width,e.height,s,r));const J=new zv(y,P);this.xr=J,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const B=ct.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=ct.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(B){B!==void 0&&(Nt=B,this.setSize(lt,ut,!1))},this.getSize=function(B){return B.set(lt,ut)},this.setSize=function(B,G,W=!0){if(J.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=B,ut=G,e.width=Math.floor(B*Nt),e.height=Math.floor(G*Nt),W===!0&&(e.style.width=B+"px",e.style.height=G+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,B,G)},this.getDrawingBufferSize=function(B){return B.set(lt*Nt,ut*Nt).floor()},this.setDrawingBufferSize=function(B,G,W){lt=B,ut=G,Nt=W,e.width=Math.floor(B*W),e.height=Math.floor(G*W),this.setViewport(0,0,B,G)},this.setEffects=function(B){if(g===Un){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let G=0;G<B.length;G++)if(B[G].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(N)},this.getViewport=function(B){return B.copy(H)},this.setViewport=function(B,G,W,V){B.isVector4?H.set(B.x,B.y,B.z,B.w):H.set(B,G,W,V),st.viewport(N.copy(H).multiplyScalar(Nt).round())},this.getScissor=function(B){return B.copy(et)},this.setScissor=function(B,G,W,V){B.isVector4?et.set(B.x,B.y,B.z,B.w):et.set(B,G,W,V),st.scissor(z.copy(et).multiplyScalar(Nt).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(B){st.setScissorTest(Y=B)},this.setOpaqueSort=function(B){qt=B},this.setTransparentSort=function(B){ft=B},this.getClearColor=function(B){return B.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(B=!0,G=!0,W=!0){let V=0;if(B){let Q=!1;if(F!==null){const bt=F.texture.format;Q=A.has(bt)}if(Q){const bt=F.texture.type,Ct=m.has(bt),_t=kt.getClearColor(),Ot=kt.getClearAlpha(),Qt=_t.r,Zt=_t.g,ne=_t.b;Ct?(v[0]=Qt,v[1]=Zt,v[2]=ne,v[3]=Ot,P.clearBufferuiv(P.COLOR,0,v)):(M[0]=Qt,M[1]=Zt,M[2]=ne,M[3]=Ot,P.clearBufferiv(P.COLOR,0,M))}else V|=P.COLOR_BUFFER_BIT}G&&(V|=P.DEPTH_BUFFER_BIT),W&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",_e,!1),kt.dispose(),zt.dispose(),it.dispose(),b.dispose(),X.dispose(),yt.dispose(),dt.dispose(),Pt.dispose(),rt.dispose(),J.dispose(),J.removeEventListener("sessionstart",vh),J.removeEventListener("sessionend",xh),ys.stop()};function Ut(B){B.preventDefault(),Vh("WebGLRenderer: Context Lost."),L=!0}function jt(){Vh("WebGLRenderer: Context Restored."),L=!1;const B=D.autoReset,G=Lt.enabled,W=Lt.autoUpdate,V=Lt.needsUpdate,Q=Lt.type;ot(),D.autoReset=B,Lt.enabled=G,Lt.autoUpdate=W,Lt.needsUpdate=V,Lt.type=Q}function _e(B){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ue(B){const G=B.target;G.removeEventListener("dispose",ue),Di(G)}function Di(B){Pi(B),b.remove(B)}function Pi(B){const G=b.get(B).programs;G!==void 0&&(G.forEach(function(W){rt.releaseProgram(W)}),B.isShaderMaterial&&rt.releaseShaderCache(B))}this.renderBufferDirect=function(B,G,W,V,Q,bt){G===null&&(G=nt);const Ct=Q.isMesh&&Q.matrixWorld.determinant()<0,_t=np(B,G,W,V,Q);st.setMaterial(V,Ct);let Ot=W.index,Qt=1;if(V.wireframe===!0){if(Ot=q.getWireframeAttribute(W),Ot===void 0)return;Qt=2}const Zt=W.drawRange,ne=W.attributes.position;let Ht=Zt.start*Qt,ge=(Zt.start+Zt.count)*Qt;bt!==null&&(Ht=Math.max(Ht,bt.start*Qt),ge=Math.min(ge,(bt.start+bt.count)*Qt)),Ot!==null?(Ht=Math.max(Ht,0),ge=Math.min(ge,Ot.count)):ne!=null&&(Ht=Math.max(Ht,0),ge=Math.min(ge,ne.count));const Ne=ge-Ht;if(Ne<0||Ne===1/0)return;dt.setup(Q,V,_t,W,Ot);let Pe,ve=ee;if(Ot!==null&&(Pe=Z.get(Ot),ve=k,ve.setIndex(Pe)),Q.isMesh)V.wireframe===!0?(st.setLineWidth(V.wireframeLinewidth*pt()),ve.setMode(P.LINES)):ve.setMode(P.TRIANGLES);else if(Q.isLine){let un=V.linewidth;un===void 0&&(un=1),st.setLineWidth(un*pt()),Q.isLineSegments?ve.setMode(P.LINES):Q.isLineLoop?ve.setMode(P.LINE_LOOP):ve.setMode(P.LINE_STRIP)}else Q.isPoints?ve.setMode(P.POINTS):Q.isSprite&&ve.setMode(P.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)sc("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ve.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const un=Q._multiDrawStarts,Gt=Q._multiDrawCounts,Dn=Q._multiDrawCount,le=Ot?Z.get(Ot).bytesPerElement:1,ei=b.get(V).currentProgram.getUniforms();for(let fi=0;fi<Dn;fi++)ei.setValue(P,"_gl_DrawID",fi),ve.render(un[fi]/le,Gt[fi])}else if(Q.isInstancedMesh)ve.renderInstances(Ht,Ne,Q.count);else if(W.isInstancedBufferGeometry){const un=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Gt=Math.min(W.instanceCount,un);ve.renderInstances(Ht,Ne,Gt)}else ve.render(Ht,Ne)};function gh(B,G,W){B.transparent===!0&&B.side===Je&&B.forceSinglePass===!1?(B.side=Tn,B.needsUpdate=!0,Ko(B,G,W),B.side=xs,B.needsUpdate=!0,Ko(B,G,W),B.side=Je):Ko(B,G,W)}this.compile=function(B,G,W=null){W===null&&(W=B),S=it.get(W),S.init(G),E.push(S),W.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),B!==W&&B.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights();const V=new Set;return B.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const bt=Q.material;if(bt)if(Array.isArray(bt))for(let Ct=0;Ct<bt.length;Ct++){const _t=bt[Ct];gh(_t,W,Q),V.add(_t)}else gh(bt,W,Q),V.add(bt)}),S=E.pop(),V},this.compileAsync=function(B,G,W=null){const V=this.compile(B,G,W);return new Promise(Q=>{function bt(){if(V.forEach(function(Ct){b.get(Ct).currentProgram.isReady()&&V.delete(Ct)}),V.size===0){Q(B);return}setTimeout(bt,10)}ct.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let yc=null;function ep(B){yc&&yc(B)}function vh(){ys.stop()}function xh(){ys.start()}const ys=new _d;ys.setAnimationLoop(ep),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(B){yc=B,J.setAnimationLoop(B),B===null?ys.stop():ys.start()},J.addEventListener("sessionstart",vh),J.addEventListener("sessionend",xh),this.render=function(B,G){if(G!==void 0&&G.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;const W=J.enabled===!0&&J.isPresenting===!0,V=w!==null&&(F===null||W)&&w.begin(y,F);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(G),G=J.getCamera()),B.isScene===!0&&B.onBeforeRender(y,B,G,F),S=it.get(B,E.length),S.init(G),E.push(S),Vt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),xt.setFromProjectionMatrix(Vt,xi,G.reversedDepth),gt=this.localClippingEnabled,St=ht.init(this.clippingPlanes,gt),x=zt.get(B,_.length),x.init(),_.push(x),J.enabled===!0&&J.isPresenting===!0){const Ct=y.xr.getDepthSensingMesh();Ct!==null&&Sc(Ct,G,-1/0,y.sortObjects)}Sc(B,G,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(qt,ft),$=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,$&&kt.addToRenderList(x,B),this.info.render.frame++,St===!0&&ht.beginShadows();const Q=S.state.shadowsArray;if(Lt.render(Q,B,G),St===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),(V&&w.hasRenderPass())===!1){const Ct=x.opaque,_t=x.transmissive;if(S.setupLights(),G.isArrayCamera){const Ot=G.cameras;if(_t.length>0)for(let Qt=0,Zt=Ot.length;Qt<Zt;Qt++){const ne=Ot[Qt];wh(Ct,_t,B,ne)}$&&kt.render(B);for(let Qt=0,Zt=Ot.length;Qt<Zt;Qt++){const ne=Ot[Qt];Mh(x,B,ne,ne.viewport)}}else _t.length>0&&wh(Ct,_t,B,G),$&&kt.render(B),Mh(x,B,G)}F!==null&&R===0&&(U.updateMultisampleRenderTarget(F),U.updateRenderTargetMipmap(F)),V&&w.end(y),B.isScene===!0&&B.onAfterRender(y,B,G),dt.resetDefaultState(),I=-1,O=null,E.pop(),E.length>0?(S=E[E.length-1],St===!0&&ht.setGlobalState(y.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function Sc(B,G,W,V){if(B.visible===!1)return;if(B.layers.test(G.layers)){if(B.isGroup)W=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(G);else if(B.isLight)S.pushLight(B),B.castShadow&&S.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||xt.intersectsSprite(B)){V&&j.setFromMatrixPosition(B.matrixWorld).applyMatrix4(Vt);const Ct=yt.update(B),_t=B.material;_t.visible&&x.push(B,Ct,_t,W,j.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||xt.intersectsObject(B))){const Ct=yt.update(B),_t=B.material;if(V&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),j.copy(B.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),j.copy(Ct.boundingSphere.center)),j.applyMatrix4(B.matrixWorld).applyMatrix4(Vt)),Array.isArray(_t)){const Ot=Ct.groups;for(let Qt=0,Zt=Ot.length;Qt<Zt;Qt++){const ne=Ot[Qt],Ht=_t[ne.materialIndex];Ht&&Ht.visible&&x.push(B,Ct,Ht,W,j.z,ne)}}else _t.visible&&x.push(B,Ct,_t,W,j.z,null)}}const bt=B.children;for(let Ct=0,_t=bt.length;Ct<_t;Ct++)Sc(bt[Ct],G,W,V)}function Mh(B,G,W,V){const{opaque:Q,transmissive:bt,transparent:Ct}=B;S.setupLightsView(W),St===!0&&ht.setGlobalState(y.clippingPlanes,W),V&&st.viewport(N.copy(V)),Q.length>0&&jo(Q,G,W),bt.length>0&&jo(bt,G,W),Ct.length>0&&jo(Ct,G,W),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function wh(B,G,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){const Ht=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new wi(1,1,{generateMipmaps:!0,type:Ht?Yi:Un,minFilter:Qi,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace})}const bt=S.state.transmissionRenderTarget[V.id],Ct=V.viewport||N;bt.setSize(Ct.z*y.transmissionResolutionScale,Ct.w*y.transmissionResolutionScale);const _t=y.getRenderTarget(),Ot=y.getActiveCubeFace(),Qt=y.getActiveMipmapLevel();y.setRenderTarget(bt),y.getClearColor(K),at=y.getClearAlpha(),at<1&&y.setClearColor(16777215,.5),y.clear(),$&&kt.render(W);const Zt=y.toneMapping;y.toneMapping=Mi;const ne=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),St===!0&&ht.setGlobalState(y.clippingPlanes,V),jo(B,W,V),U.updateMultisampleRenderTarget(bt),U.updateRenderTargetMipmap(bt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ge=0,Ne=G.length;ge<Ne;ge++){const Pe=G[ge],{object:ve,geometry:un,material:Gt,group:Dn}=Pe;if(Gt.side===Je&&ve.layers.test(V.layers)){const le=Gt.side;Gt.side=Tn,Gt.needsUpdate=!0,bh(ve,W,V,un,Gt,Dn),Gt.side=le,Gt.needsUpdate=!0,Ht=!0}}Ht===!0&&(U.updateMultisampleRenderTarget(bt),U.updateRenderTargetMipmap(bt))}y.setRenderTarget(_t,Ot,Qt),y.setClearColor(K,at),ne!==void 0&&(V.viewport=ne),y.toneMapping=Zt}function jo(B,G,W){const V=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,bt=B.length;Q<bt;Q++){const Ct=B[Q],{object:_t,geometry:Ot,group:Qt}=Ct;let Zt=Ct.material;Zt.allowOverride===!0&&V!==null&&(Zt=V),_t.layers.test(W.layers)&&bh(_t,G,W,Ot,Zt,Qt)}}function bh(B,G,W,V,Q,bt){B.onBeforeRender(y,G,W,V,Q,bt),B.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),Q.onBeforeRender(y,G,W,V,B,bt),Q.transparent===!0&&Q.side===Je&&Q.forceSinglePass===!1?(Q.side=Tn,Q.needsUpdate=!0,y.renderBufferDirect(W,G,V,Q,B,bt),Q.side=xs,Q.needsUpdate=!0,y.renderBufferDirect(W,G,V,Q,B,bt),Q.side=Je):y.renderBufferDirect(W,G,V,Q,B,bt),B.onAfterRender(y,G,W,V,Q,bt)}function Ko(B,G,W){G.isScene!==!0&&(G=nt);const V=b.get(B),Q=S.state.lights,bt=S.state.shadowsArray,Ct=Q.state.version,_t=rt.getParameters(B,Q.state,bt,G,W),Ot=rt.getProgramCacheKey(_t);let Qt=V.programs;V.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?G.environment:null,V.fog=G.fog;const Zt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;V.envMap=X.get(B.envMap||V.environment,Zt),V.envMapRotation=V.environment!==null&&B.envMap===null?G.environmentRotation:B.envMapRotation,Qt===void 0&&(B.addEventListener("dispose",ue),Qt=new Map,V.programs=Qt);let ne=Qt.get(Ot);if(ne!==void 0){if(V.currentProgram===ne&&V.lightsStateVersion===Ct)return yh(B,_t),ne}else _t.uniforms=rt.getUniforms(B),B.onBeforeCompile(_t,y),ne=rt.acquireProgram(_t,Ot),Qt.set(Ot,ne),V.uniforms=_t.uniforms;const Ht=V.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Ht.clippingPlanes=ht.uniform),yh(B,_t),V.needsLights=sp(B),V.lightsStateVersion=Ct,V.needsLights&&(Ht.ambientLightColor.value=Q.state.ambient,Ht.lightProbe.value=Q.state.probe,Ht.directionalLights.value=Q.state.directional,Ht.directionalLightShadows.value=Q.state.directionalShadow,Ht.spotLights.value=Q.state.spot,Ht.spotLightShadows.value=Q.state.spotShadow,Ht.rectAreaLights.value=Q.state.rectArea,Ht.ltc_1.value=Q.state.rectAreaLTC1,Ht.ltc_2.value=Q.state.rectAreaLTC2,Ht.pointLights.value=Q.state.point,Ht.pointLightShadows.value=Q.state.pointShadow,Ht.hemisphereLights.value=Q.state.hemi,Ht.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ht.spotLightMatrix.value=Q.state.spotLightMatrix,Ht.spotLightMap.value=Q.state.spotLightMap,Ht.pointShadowMatrix.value=Q.state.pointShadowMatrix),V.currentProgram=ne,V.uniformsList=null,ne}function _h(B){if(B.uniformsList===null){const G=B.currentProgram.getUniforms();B.uniformsList=qa.seqWithValue(G.seq,B.uniforms)}return B.uniformsList}function yh(B,G){const W=b.get(B);W.outputColorSpace=G.outputColorSpace,W.batching=G.batching,W.batchingColor=G.batchingColor,W.instancing=G.instancing,W.instancingColor=G.instancingColor,W.instancingMorph=G.instancingMorph,W.skinning=G.skinning,W.morphTargets=G.morphTargets,W.morphNormals=G.morphNormals,W.morphColors=G.morphColors,W.morphTargetsCount=G.morphTargetsCount,W.numClippingPlanes=G.numClippingPlanes,W.numIntersection=G.numClipIntersection,W.vertexAlphas=G.vertexAlphas,W.vertexTangents=G.vertexTangents,W.toneMapping=G.toneMapping}function np(B,G,W,V,Q){G.isScene!==!0&&(G=nt),U.resetTextureUnits();const bt=G.fog,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?G.environment:null,_t=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Hr,Ot=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Qt=X.get(V.envMap||Ct,Ot),Zt=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ne=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ht=!!W.morphAttributes.position,ge=!!W.morphAttributes.normal,Ne=!!W.morphAttributes.color;let Pe=Mi;V.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Pe=y.toneMapping);const ve=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,un=ve!==void 0?ve.length:0,Gt=b.get(V),Dn=S.state.lights;if(St===!0&&(gt===!0||B!==O)){const tn=B===O&&V.id===I;ht.setState(V,B,tn)}let le=!1;V.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Dn.state.version||Gt.outputColorSpace!==_t||Q.isBatchedMesh&&Gt.batching===!1||!Q.isBatchedMesh&&Gt.batching===!0||Q.isBatchedMesh&&Gt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Gt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Gt.instancing===!1||!Q.isInstancedMesh&&Gt.instancing===!0||Q.isSkinnedMesh&&Gt.skinning===!1||!Q.isSkinnedMesh&&Gt.skinning===!0||Q.isInstancedMesh&&Gt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Gt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Gt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Gt.instancingMorph===!1&&Q.morphTexture!==null||Gt.envMap!==Qt||V.fog===!0&&Gt.fog!==bt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ht.numPlanes||Gt.numIntersection!==ht.numIntersection)||Gt.vertexAlphas!==Zt||Gt.vertexTangents!==ne||Gt.morphTargets!==Ht||Gt.morphNormals!==ge||Gt.morphColors!==Ne||Gt.toneMapping!==Pe||Gt.morphTargetsCount!==un)&&(le=!0):(le=!0,Gt.__version=V.version);let ei=Gt.currentProgram;le===!0&&(ei=Ko(V,G,Q));let fi=!1,Ss=!1,tr=!1;const we=ei.getUniforms(),cn=Gt.uniforms;if(st.useProgram(ei.program)&&(fi=!0,Ss=!0,tr=!0),V.id!==I&&(I=V.id,Ss=!0),fi||O!==B){st.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),we.setValue(P,"projectionMatrix",B.projectionMatrix),we.setValue(P,"viewMatrix",B.matrixWorldInverse);const ts=we.map.cameraPosition;ts!==void 0&&ts.setValue(P,Mt.setFromMatrixPosition(B.matrixWorld)),Rt.logarithmicDepthBuffer&&we.setValue(P,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&we.setValue(P,"isOrthographic",B.isOrthographicCamera===!0),O!==B&&(O=B,Ss=!0,tr=!0)}if(Gt.needsLights&&(Dn.state.directionalShadowMap.length>0&&we.setValue(P,"directionalShadowMap",Dn.state.directionalShadowMap,U),Dn.state.spotShadowMap.length>0&&we.setValue(P,"spotShadowMap",Dn.state.spotShadowMap,U),Dn.state.pointShadowMap.length>0&&we.setValue(P,"pointShadowMap",Dn.state.pointShadowMap,U)),Q.isSkinnedMesh){we.setOptional(P,Q,"bindMatrix"),we.setOptional(P,Q,"bindMatrixInverse");const tn=Q.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),we.setValue(P,"boneTexture",tn.boneTexture,U))}Q.isBatchedMesh&&(we.setOptional(P,Q,"batchingTexture"),we.setValue(P,"batchingTexture",Q._matricesTexture,U),we.setOptional(P,Q,"batchingIdTexture"),we.setValue(P,"batchingIdTexture",Q._indirectTexture,U),we.setOptional(P,Q,"batchingColorTexture"),Q._colorsTexture!==null&&we.setValue(P,"batchingColorTexture",Q._colorsTexture,U));const $i=W.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&Bt.update(Q,W,ei),(Ss||Gt.receiveShadow!==Q.receiveShadow)&&(Gt.receiveShadow=Q.receiveShadow,we.setValue(P,"receiveShadow",Q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&G.environment!==null&&(cn.envMapIntensity.value=G.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=Xv()),Ss&&(we.setValue(P,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&ip(cn,tr),bt&&V.fog===!0&&Dt.refreshFogUniforms(cn,bt),Dt.refreshMaterialUniforms(cn,V,Nt,ut,S.state.transmissionRenderTarget[B.id]),qa.upload(P,_h(Gt),cn,U)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qa.upload(P,_h(Gt),cn,U),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&we.setValue(P,"center",Q.center),we.setValue(P,"modelViewMatrix",Q.modelViewMatrix),we.setValue(P,"normalMatrix",Q.normalMatrix),we.setValue(P,"modelMatrix",Q.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const tn=V.uniformsGroups;for(let ts=0,er=tn.length;ts<er;ts++){const Sh=tn[ts];Pt.update(Sh,ei),Pt.bind(Sh,ei)}}return ei}function ip(B,G){B.ambientLightColor.needsUpdate=G,B.lightProbe.needsUpdate=G,B.directionalLights.needsUpdate=G,B.directionalLightShadows.needsUpdate=G,B.pointLights.needsUpdate=G,B.pointLightShadows.needsUpdate=G,B.spotLights.needsUpdate=G,B.spotLightShadows.needsUpdate=G,B.rectAreaLights.needsUpdate=G,B.hemisphereLights.needsUpdate=G}function sp(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(B,G,W){const V=b.get(B);V.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),b.get(B.texture).__webglTexture=G,b.get(B.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,G){const W=b.get(B);W.__webglFramebuffer=G,W.__useDefaultFramebuffer=G===void 0};const rp=P.createFramebuffer();this.setRenderTarget=function(B,G=0,W=0){F=B,C=G,R=W;let V=null,Q=!1,bt=!1;if(B){const _t=b.get(B);if(_t.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(P.FRAMEBUFFER,_t.__webglFramebuffer),N.copy(B.viewport),z.copy(B.scissor),tt=B.scissorTest,st.viewport(N),st.scissor(z),st.setScissorTest(tt),I=-1;return}else if(_t.__webglFramebuffer===void 0)U.setupRenderTarget(B);else if(_t.__hasExternalTextures)U.rebindTextures(B,b.get(B.texture).__webglTexture,b.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const Zt=B.depthTexture;if(_t.__boundDepthTexture!==Zt){if(Zt!==null&&b.has(Zt)&&(B.width!==Zt.image.width||B.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(B)}}const Ot=B.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(bt=!0);const Qt=b.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Qt[G])?V=Qt[G][W]:V=Qt[G],Q=!0):B.samples>0&&U.useMultisampledRTT(B)===!1?V=b.get(B).__webglMultisampledFramebuffer:Array.isArray(Qt)?V=Qt[W]:V=Qt,N.copy(B.viewport),z.copy(B.scissor),tt=B.scissorTest}else N.copy(H).multiplyScalar(Nt).floor(),z.copy(et).multiplyScalar(Nt).floor(),tt=Y;if(W!==0&&(V=rp),st.bindFramebuffer(P.FRAMEBUFFER,V)&&st.drawBuffers(B,V),st.viewport(N),st.scissor(z),st.setScissorTest(tt),Q){const _t=b.get(B.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,_t.__webglTexture,W)}else if(bt){const _t=G;for(let Ot=0;Ot<B.textures.length;Ot++){const Qt=b.get(B.textures[Ot]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ot,Qt.__webglTexture,W,_t)}}else if(B!==null&&W!==0){const _t=b.get(B.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_t.__webglTexture,W)}I=-1},this.readRenderTargetPixels=function(B,G,W,V,Q,bt,Ct,_t=0){if(!(B&&B.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=b.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ot=Ot[Ct]),Ot){st.bindFramebuffer(P.FRAMEBUFFER,Ot);try{const Qt=B.textures[_t],Zt=Qt.format,ne=Qt.type;if(B.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t),!Rt.textureFormatReadable(Zt)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(ne)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=B.width-V&&W>=0&&W<=B.height-Q&&P.readPixels(G,W,V,Q,At.convert(Zt),At.convert(ne),bt)}finally{const Qt=F!==null?b.get(F).__webglFramebuffer:null;st.bindFramebuffer(P.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(B,G,W,V,Q,bt,Ct,_t=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=b.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ot=Ot[Ct]),Ot)if(G>=0&&G<=B.width-V&&W>=0&&W<=B.height-Q){st.bindFramebuffer(P.FRAMEBUFFER,Ot);const Qt=B.textures[_t],Zt=Qt.format,ne=Qt.type;if(B.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t),!Rt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.bufferData(P.PIXEL_PACK_BUFFER,bt.byteLength,P.STREAM_READ),P.readPixels(G,W,V,Q,At.convert(Zt),At.convert(ne),0);const ge=F!==null?b.get(F).__webglFramebuffer:null;st.bindFramebuffer(P.FRAMEBUFFER,ge);const Ne=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await cA(P,Ne,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,bt),P.deleteBuffer(Ht),P.deleteSync(Ne),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,G=null,W=0){const V=Math.pow(2,-W),Q=Math.floor(B.image.width*V),bt=Math.floor(B.image.height*V),Ct=G!==null?G.x:0,_t=G!==null?G.y:0;U.setTexture2D(B,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,Ct,_t,Q,bt),st.unbindTexture()};const op=P.createFramebuffer(),ap=P.createFramebuffer();this.copyTextureToTexture=function(B,G,W=null,V=null,Q=0,bt=0){let Ct,_t,Ot,Qt,Zt,ne,Ht,ge,Ne;const Pe=B.isCompressedTexture?B.mipmaps[bt]:B.image;if(W!==null)Ct=W.max.x-W.min.x,_t=W.max.y-W.min.y,Ot=W.isBox3?W.max.z-W.min.z:1,Qt=W.min.x,Zt=W.min.y,ne=W.isBox3?W.min.z:0;else{const cn=Math.pow(2,-Q);Ct=Math.floor(Pe.width*cn),_t=Math.floor(Pe.height*cn),B.isDataArrayTexture?Ot=Pe.depth:B.isData3DTexture?Ot=Math.floor(Pe.depth*cn):Ot=1,Qt=0,Zt=0,ne=0}V!==null?(Ht=V.x,ge=V.y,Ne=V.z):(Ht=0,ge=0,Ne=0);const ve=At.convert(G.format),un=At.convert(G.type);let Gt;G.isData3DTexture?(U.setTexture3D(G,0),Gt=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(U.setTexture2DArray(G,0),Gt=P.TEXTURE_2D_ARRAY):(U.setTexture2D(G,0),Gt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);const Dn=P.getParameter(P.UNPACK_ROW_LENGTH),le=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ei=P.getParameter(P.UNPACK_SKIP_PIXELS),fi=P.getParameter(P.UNPACK_SKIP_ROWS),Ss=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Pe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Qt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ne);const tr=B.isDataArrayTexture||B.isData3DTexture,we=G.isDataArrayTexture||G.isData3DTexture;if(B.isDepthTexture){const cn=b.get(B),$i=b.get(G),tn=b.get(cn.__renderTarget),ts=b.get($i.__renderTarget);st.bindFramebuffer(P.READ_FRAMEBUFFER,tn.__webglFramebuffer),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let er=0;er<Ot;er++)tr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,b.get(B).__webglTexture,Q,ne+er),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,b.get(G).__webglTexture,bt,Ne+er)),P.blitFramebuffer(Qt,Zt,Ct,_t,Ht,ge,Ct,_t,P.DEPTH_BUFFER_BIT,P.NEAREST);st.bindFramebuffer(P.READ_FRAMEBUFFER,null),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Q!==0||B.isRenderTargetTexture||b.has(B)){const cn=b.get(B),$i=b.get(G);st.bindFramebuffer(P.READ_FRAMEBUFFER,op),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,ap);for(let tn=0;tn<Ot;tn++)tr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,cn.__webglTexture,Q,ne+tn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,cn.__webglTexture,Q),we?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$i.__webglTexture,bt,Ne+tn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$i.__webglTexture,bt),Q!==0?P.blitFramebuffer(Qt,Zt,Ct,_t,Ht,ge,Ct,_t,P.COLOR_BUFFER_BIT,P.NEAREST):we?P.copyTexSubImage3D(Gt,bt,Ht,ge,Ne+tn,Qt,Zt,Ct,_t):P.copyTexSubImage2D(Gt,bt,Ht,ge,Qt,Zt,Ct,_t);st.bindFramebuffer(P.READ_FRAMEBUFFER,null),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else we?B.isDataTexture||B.isData3DTexture?P.texSubImage3D(Gt,bt,Ht,ge,Ne,Ct,_t,Ot,ve,un,Pe.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(Gt,bt,Ht,ge,Ne,Ct,_t,Ot,ve,Pe.data):P.texSubImage3D(Gt,bt,Ht,ge,Ne,Ct,_t,Ot,ve,un,Pe):B.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,bt,Ht,ge,Ct,_t,ve,un,Pe.data):B.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,bt,Ht,ge,Pe.width,Pe.height,ve,Pe.data):P.texSubImage2D(P.TEXTURE_2D,bt,Ht,ge,Ct,_t,ve,un,Pe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Dn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,le),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ei),P.pixelStorei(P.UNPACK_SKIP_ROWS,fi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ss),bt===0&&G.generateMipmaps&&P.generateMipmap(Gt),st.unbindTexture()},this.initRenderTarget=function(B){b.get(B).__webglFramebuffer===void 0&&U.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?U.setTextureCube(B,0):B.isData3DTexture?U.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?U.setTexture2DArray(B,0):U.setTexture2D(B,0),st.unbindTexture()},this.resetState=function(){C=0,R=0,F=null,st.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const Td=24,oo=Td*5,ao=26,co=new T,eu=new T,nu=new Xe;class qv{constructor(t,e,n,...s){this.rider=t,this.traffic=e,this.shadow=n,this.stride=ao+t.poseSize+e.snapshotSize;for(const r of s)r.traverse(o=>{o instanceof ti&&(this.meshes.push(o),this.stride+=1+o.instanceMatrix.count*15)});this.width=ao+t.poseSize,this.data=new Float32Array(oo*this.stride)}rider;traffic;shadow;data;cursor=0;length=0;now=0;due=0;width;stride;meshes=[];start=0;impactAt=-1;time=0;sounded=!1;index=0;actions=[];doorStation=0;doorAngle=0;doors(t){for(const e of t)e.doorAngle=Math.abs(e.station-this.doorStation)<.005?this.doorAngle:0}impact;playing=!1;get bytes(){return this.data.byteLength}clear(){this.cursor=this.length=this.now=this.due=this.time=0,this.playing=this.sounded=!1,this.impact=void 0,this.impactAt=-1}capture(t,e,n,s,r,o=!1){const a=r&&!this.impact;if(a&&(this.impact=r,this.impactAt=this.now),this.now+=t,!a&&!o&&this.now<this.due)return;this.due=Math.max(this.now+.001,this.due+1/Td);const c=this.cursor*this.stride,l=this.data;l[c]=this.now,l[c+1]=e.distance,l[c+2]=e.speed,l[c+3]=e.vx,n.position.toArray(l,c+4),n.quaternion.toArray(l,c+7),l[c+11]=n.fov,this.shadow.position.toArray(l,c+12),this.shadow.quaternion.toArray(l,c+15),l[c+19]=r?1:0,this.actions[this.cursor]=r?"Crash":this.rider.state,l[c+20]=e.x,l[c+21]=e.height,l[c+22]=e.phase,l[c+23]=e.air;const h=s.find(f=>f.doorAngle);l[c+24]=h?.station??-1,l[c+25]=h?.doorAngle??0,this.rider.capture(l,c+ao),this.traffic.capture(l,c+this.width);let u=c+this.width+this.traffic.snapshotSize;for(const f of this.meshes){const d=f.visible&&f.parent?.visible?f.count:0;l[u++]=d;const p=f.instanceMatrix.array;for(let g=0;g<4*d;g++)l[u+3*g]=p[g*4],l[u+3*g+1]=p[g*4+1],l[u+3*g+2]=p[g*4+2];d&&f.instanceColor&&l.set(f.instanceColor.array.subarray(0,3*d),u+12*d),u+=15*f.instanceMatrix.count}this.cursor=(this.cursor+1)%oo,this.length=Math.min(oo,this.length+1)}at(t){return(this.cursor+oo-this.length+t)%oo*this.stride}begin(){return!this.impact||this.impact.strength<.82||this.impact.speed<13||this.length<6?!1:(this.start=Math.max(this.data[this.at(0)],this.impactAt-1.2),this.index=0,this.time=this.start,this.playing=!0)}step(t,e,n,s){const r=this.data,o=this.length-1,a=this.time-this.impactAt;for(this.time+=t*(a<-.13?1.08:a<.55?.72:1.24),(e||this.time>=r[this.at(o)])&&(this.time=r[this.at(o)],this.playing=!1),!this.sounded&&this.time>=this.impactAt&&!e&&(s(this.impact),this.sounded=!0);this.index<o&&r[this.at(this.index+1)]<=this.time;)this.index++;const c=this.at(this.index),l=this.at(Math.min(o,this.index+1)),h=c===l?0:(this.time-r[c])/(r[l]-r[c]),u=d=>r[c+d]+(r[l+d]-r[c+d])*h;this.rider.restore(r,c+ao,l+ao,h),this.traffic.restore(r,c+this.width,l+this.width,h),this.shadow.position.fromArray(r,c+12).lerp(eu.fromArray(r,l+12),h),this.shadow.quaternion.fromArray(r,c+15).slerp(nu.fromArray(r,l+15),h),this.doorStation=r[(h<.5?c:l)+24],this.doorAngle=u(25);let f=(h<.5?c:l)+this.width+this.traffic.snapshotSize;for(const d of this.meshes){const p=d.count=r[f++];if(d.visible=p>0,p){const g=d.instanceMatrix.array;for(let A=0;A<4*p;A++)g[4*A]=r[f+3*A],g[4*A+1]=r[f+3*A+1],g[4*A+2]=r[f+3*A+2],g[4*A+3]=+(A%4===3);d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.array.set(r.subarray(f+12*p,f+15*p)),d.instanceColor.needsUpdate=!0)}f+=15*d.instanceMatrix.count}if(n.position.fromArray(r,c+4).lerp(eu.fromArray(r,l+4),h),n.quaternion.fromArray(r,c+7).slerp(nu.fromArray(r,l+7),h),n.fov=u(11),this.playing){const d=this.impact.nx>.1?1:-1;if(r[c+19]){co.copy(this.rider.focus);const p=Math.min(1,Math.max(0,a/2.4));n.position.y=Math.max(n.position.y+.52,co.y+2.35),n.position.x+=d*(.32+.86*p),n.position.z+=.5-p*.74,n.fov=47+p*5}else co.set(u(20),u(21)+.87,0),n.position.set(co.x+d*1.13,2.62,4.1),n.fov=51;n.lookAt(co)}return n.updateProjectionMatrix(),u(1)}}function Jv(i){const t={value:new mt(1,1)},e={value:0},n=new Set;return i.traverse(s=>{if(!(s instanceof Ye)||!s.userData.blur||!s.material.map||n.has(s.material))return;const r=s.material,o=r.onBeforeCompile,a=r.customProgramCacheKey();n.add(r),r.customProgramCacheKey=()=>a+"-exposure",r.onBeforeCompile=function(c,l){o.call(this,c,l),c.uniforms.screenPx=t,c.uniforms.exposureLength=e,c.fragmentShader=`uniform vec2 screenPx; uniform float exposureLength;
`+c.fragmentShader.replace("#include <map_fragment>",`
        vec2 focusOffset = gl_FragCoord.xy/screenPx - vec2(.5,.56);
        vec2 derivX=dFdx(vMapUv),derivY=dFdy(vMapUv);
        float smear=smoothstep(.23,.53,length(focusOffset))*exposureLength;
        vec4 albedo=texture2D(map,vMapUv);
        if(smear>.012){
          vec2 stepUV=clamp((derivX*focusOffset.x+derivY*focusOffset.y)*smear,vec2(-.009),vec2(.009));
          albedo=(textureGrad(map,vMapUv-stepUV,derivX,derivY)+albedo*2.+textureGrad(map,vMapUv+stepUV,derivX,derivY))*.25;
        }
        diffuseColor*=albedo;`)}}),(s,r,o)=>{t.value.set(s,r),e.value=o*Math.min(s,1720)*.008}}const Mr=new T(0,1,0),jv=new T(0,0,1),Fe=new T,Ni=new T,pi=new be,as=new T,iu=new T,Kv=new Kt,Zv=new an({color:6821911,transparent:!0,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Je});class $v{root=new Jn;spots=new ti(new nh(1,9),Zv,56);drops=new ti(new Zs(1,0),new an({color:9181973}),28);pool=Array.from({length:28},()=>({pos:new T,v:new T,r:0}));marks=Array.from({length:56},()=>({pos:new T,normal:new T,r:0,aspect:1,dx:0,dz:0,level:0,box:void 0,id:void 0}));force=0;bursts=0;gap=.19;age=0;last=new T;count=0;constructor(){this.root.add(this.spots,this.drops),this.spots.frustumCulled=this.drops.frustumCulled=!1,this.clear()}clear(){this.age=this.force=this.bursts=this.count=this.spots.count=this.drops.count=0,this.root.visible=!1;for(const t of this.pool)t.r=0;for(const t of this.marks)t.box=void 0}begin(t,e){this.clear(),!(!e||!t.fatal||t.speed<9||t.strength<.65)&&(this.force=t.strength*Math.min(1,(t.speed-7)/13),this.root.visible=!0,this.last.set(0,10,0))}mark(t,e,n,s,r,o=0,a=1,c=0){if(this.count>=this.marks.length||r?.bystander)return;const l=this.marks[this.count++];l.dx=o,l.dz=a,l.level=c,l.box=r,l.id=r?.id,l.pos.copy(t),l.normal.copy(e),l.r=n,l.aspect=s,r&&(l.pos.x-=r.x,l.pos.z-=r.z,l.pos.applyAxisAngle(Mr,-r.yaw),l.normal.applyAxisAngle(Mr,-r.yaw),Math.abs(l.normal.y)<.5&&(Math.abs(l.normal.x)>.7?l.pos.x=Math.sign(l.normal.x)*r.halfWidth:l.pos.z=Math.sign(l.normal.z)*r.halfDepth))}step(t,e,n,s,r,o){if(this.force){if(this.age+=t,s&&!s.box?.bystander&&s.speed>2.1&&this.bursts<2&&(this.bursts===0||this.age>.33)){const a=this.force*Math.min(1,s.speed/5),c=Math.ceil((this.bursts?6:15)*a);this.bursts++,s.box&&this.mark(s.point,s.normal,.047*a,1.36,s.box,0,1,r(s.box.z));let l=0;for(const h of this.pool)if(!h.r&&(h.pos.copy(s.point).addScaledVector(s.normal,.025),h.v.set(e.vx*.26+e.nx+Math.random()*1.55-.78,.34+Math.random()*1.2,-e.speed*.145+e.nz+Math.random()-.5).addScaledVector(s.normal,.68).multiplyScalar(.66+.42*a),o&&h.v.lerp(as.copy(o.velocity).multiplyScalar(.19),.36),h.v.addScaledVector(s.normal,Math.max(0,.44-h.v.dot(s.normal))),h.r=.006+.011*Math.random()*a,++l===c))break;s.speed=0}for(const a of this.pool){if(!a.r)continue;a.v.y-=9.81*t,a.pos.addScaledVector(a.v,t);const c=r(a.pos.z,a.pos.x);a.pos.y<=c&&(a.pos.y=c,this.mark(a.pos,Mr,a.r*1.24,1+Math.random()*.69,void 0,a.v.x,a.v.z),a.r=0)}if(this.bursts&&this.age>.16&&o&&!o.box&&o.normal.y>.7){const{point:a,velocity:c}=o,l=Math.hypot(c.x,c.z);if(l>1.4&&a.distanceToSquared(this.last)>this.gap*this.gap&&Math.abs(a.y-r(a.z,a.x))<.075){this.gap=.14+Math.random()**2*.66,this.last.copy(a),Fe.copy(a),Fe.y=r(Fe.z,Fe.x);const h=this.force*Math.min(1,l/8);this.mark(Fe,Mr,.006+h*.014,1.5+Math.random()*3.9,void 0,c.x,c.z)}}}}draw(t){if(this.force){this.spots.count=this.drops.count=0;for(let e=0;e<this.count;e++){const n=this.marks[e],s=n.box;if(Fe.copy(n.pos),Ni.copy(n.normal),s){if(s.id!==n.id)continue;Fe.applyAxisAngle(Mr,s.yaw),Fe.x+=s.x,Fe.z+=s.z,Fe.y+=t(s.z)-n.level,Ni.applyAxisAngle(Mr,s.yaw),pi.quaternion.setFromUnitVectors(jv,Ni)}else{const r=t(Fe.z,Fe.x),o=n.aspect*n.r,a=t(Fe.z,Fe.x-o)-t(Fe.z,Fe.x+o),c=t(Fe.z-o,Fe.x)-t(Fe.z+o,Fe.x);if(Math.abs(a)+Math.abs(c)>o*1.75)continue;Ni.set(a,2*o,c).normalize(),Fe.y=r,as.set(n.dx,0,n.dz),as.lengthSq()<.001&&(as.z=1),as.addScaledVector(Ni,-Ni.dot(as)).normalize(),iu.crossVectors(as,Ni),pi.quaternion.setFromRotationMatrix(Kv.makeBasis(iu,as,Ni))}pi.position.copy(Fe).addScaledVector(Ni,.0025),pi.scale.set(n.r,n.r*n.aspect,1),pi.updateMatrix(),this.spots.setMatrixAt(this.spots.count++,pi.matrix)}for(const e of this.pool)e.r&&(pi.position.copy(e.pos),pi.scale.setScalar(e.r*.74),pi.updateMatrix(),this.drops.setMatrixAt(this.drops.count++,pi.matrix));this.spots.instanceMatrix.needsUpdate=this.drops.instanceMatrix.needsUpdate=!0}}}function _s(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function Si(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function Ki(i,t=!1){const e=new nm(i.canvas);return e.colorSpace=_n,t&&(e.wrapS=e.wrapT=js),e.anisotropy=4,e}function bn(i,t,e,n,s,r,o=1){i.strokeStyle=r,i.lineWidth=o,i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}function Dd(i,t){const{width:e,height:n}=i.canvas,s=i.getImageData(0,0,e,n),r=s.data,o=_s(493);for(let a=0;a<r.length;a+=4){const c=(o()+o()-1)*t;r[a]+=c,r[a+1]+=c,r[a+2]+=c}i.putImageData(s,0,0)}function tx(){const i=Si(384,384),t=_s(225);i.fillStyle="#808080",i.fillRect(0,0,384,384);for(let n=0;n<18e3;n++){const s=t()*384,r=t()*384,o=.25+t()**3*2.3;i.fillStyle=t()<.7?"#1212124b":"#eeeeee76",i.fillRect(s,r,o,o*.71),i.fillStyle="#f1f1f152",i.fillRect(s-1,r-1,o,.45)}Dd(i,61);const e=Ki(i,!0);return e.colorSpace="",e}function ex(){const i=Si(512,512),t=_s(1853);i.fillStyle="#76736a",i.fillRect(0,0,512,512);for(let n=0;n<16;n++)for(let s=-1;s<8;s++){const r=s*64+n%2*32,o=n*32;i.fillStyle="hsl("+(24+t()*25)+",9%,"+(62+t()*10)+"%)",i.fillRect(r+1,o+1,63,31),bn(i,r+1,o+2,r+63,o+2,"#e2ded5",1.3)}for(const n of[8,95])for(let s=0;s<(n===8?8:16);s++){const r=n===8?64:32,o=n===8?24:21;if(i.fillStyle="#6f716a",i.fillRect(n-1,s*r,o+2,r),i.fillStyle=n===8?"#bcb9af":"#b09967",i.fillRect(n,s*r+1,o,r-2),n===95)for(let a=0;a<4;a++)bn(i,n+3+a*5,s*r+3,n+3+a*5,s*r+r-3,"#817452",2)}for(let n=0;n<8;n++)i.fillStyle=n%3?"#b2aea1":"#a19e93",i.fillRect(0,n*64,8,63);const e=i.createLinearGradient(0,0,512,0);return e.addColorStop(0,"#322c2700"),e.addColorStop(.46,"#37302709"),e.addColorStop(.96,"#17203094"),i.fillStyle=e,i.fillRect(0,0,512,512),Dd(i,31),Ki(i,!0)}function nx(){const i=Si(512,512),t=_s(881);i.scale(.5,.5),i.fillStyle="#000",i.fillRect(0,0,1024,1024);for(let e=0;e<3;e++){const n=e===1?5:4,s=e===1?2:3;for(let r=0;r<4;r++)for(let o=0;o<n;o++){const a=e%2*512+o*512/n,c=(e===2?512:0)+r*128,l=[18,23,7][e],h=(512/n-l*2-4)/s,u=t()<.27?"#cde6ff":t()<.5?"#ffd297":"#ffb972";for(let f=0;f<s;f++){const d=a+l+f*h+4,p=i.createLinearGradient(d,c+24,d,c+102);p.addColorStop(0,u),p.addColorStop(.28,u),p.addColorStop(1,"#744124"),i.fillStyle=p,i.globalAlpha=.68+.31*t(),i.fillRect(d,c+24,h-4,21),i.fillRect(d,c+48,h-4,54),i.fillStyle="#fff5d4",i.fillRect(d+1,c+26,h*.18,55),i.fillStyle="#221820";const g=6+t()*26;i.fillRect(d+1,c+102-g,4+t()*10,g)}}}i.globalAlpha=1;for(let e=0;e<4;e++)for(let n=0;n<10;n++){const s=516+51*n+(n%3===0?5:0),r=512+128*e,o=n%3===0?42:n%3===2?46:47,a=i.createLinearGradient(s,r+34,s,r+106);if(a.addColorStop(0,"#ffd08c"),a.addColorStop(.55,e===2?"#91a19e":e===1?"#996e43":"#9c582a"),a.addColorStop(1,"#301b12"),i.fillStyle=a,i.fillRect(s,r+35,o,70),i.fillStyle="#3f281f",n%3!==1){i.fillRect(s+3,r+67,o-9,3),i.fillRect(s+o-8,r+48,3,31);for(let c=0;c<5;c++){const l=6+8*t();i.fillStyle=c%2?"#946043":"#602f20",i.fillRect(s+3+c*6,r+67-l,4,l)}}else i.fillRect(s+19,r+35,1,17),i.beginPath(),i.arc(s+28,r+64,4.8,0,Math.PI*2),i.fill(),i.fillRect(s+23,r+68,11,18);i.fillStyle="#fff3bd",i.fillRect(s+10,r+(n%3===1?50:44),19,4),i.fillStyle="#39281c",i.fillRect(s,r+78,o,4);for(let c=0;c<7;c++)i.fillRect(s+c*5,r+93+t()*6,3,9)}return Ki(i)}function ix(){const i=Si(512,128);for(let t=0;t<16;t++){const e=16+t*32;bn(i,e,3,e,125,"#444b4c",3.5),bn(i,e-1,3,e-1,125,"#858684",1),t%2===0?(bn(i,e,60,e+32,14,"#495250",3),bn(i,e,60,e+32,105,"#404d50",3)):(bn(i,e,14,e+32,60,"#495250",3),bn(i,e,105,e+32,60,"#404d50",3))}return bn(i,0,13,512,13,"#414b4a",4),bn(i,0,106,512,106,"#414b4a",4),Ki(i)}function sx(){const i=Si(512,190);return i.fillStyle="#205184",i.fillRect(0,0,512,190),i.strokeStyle="white",i.lineWidth=5,i.strokeRect(7,7,498,176),i.fillStyle="white",i.font="bold 55px Arial",i.fillText("Beşiktaş",35,79),i.fillText("Ortaköy",35,149),i.fillRect(420,54,11,93),bn(i,396,82,425,47,"white",11),bn(i,454,82,425,47,"white",11),i.fillStyle="#23634d",i.fillRect(289,34,87,52),i.font="bold 32px Arial",i.fillStyle="white",i.fillText("E-5",304,71),Ki(i)}function lh(){const i=Si(128,128),t=i.createRadialGradient(64,64,0,64,64,63);return t.addColorStop(0,"#070b19d0"),t.addColorStop(.56,"#070b1963"),t.addColorStop(1,"#10172500"),i.fillStyle=t,i.fillRect(0,0,128,128),Ki(i)}const rx={sun:[16769210,14871802,12047345,10862302],rim:[15722713,13950954,16768688,16768697],sky:[14938623,14477556,11323647,11387872],ground:[9799549,8946046,11506561,11837841],fog:[13948625,11714504,3162457,3491416]},ox=Object.fromEntries(Object.entries(rx).map(([i,t])=>[i,t.map(e=>new Wt(e))])),ax=new Wt(16756082),cx=new Wt(11701111),Da=i=>Math.max(0,Math.min(1,i)),su={low:420,medium:1120,high:2048},lx={low:0,medium:1,high:2};function hx(){const t=_s(4053),e=new Uint8Array(16384*4),n=Float32Array.from({length:16384},t);function s(o,a,c){const l=o*c/128,h=a*c/128,u=Math.floor(l),f=Math.floor(h),d=l-u,p=h-f,g=d*d*(3-2*d),A=p*p*(3-2*p),m=(u+1)%c,v=(f+1)%c;return(1-A)*((1-g)*n[f*128+u]+g*n[f*128+m])+A*((1-g)*n[v*128+u]+g*n[v*128+m])}for(let o=0;o<128;o++)for(let a=0;a<128;a++){const c=o*128+a;e[4*c]=n[c]*255,e[4*c+1]=255*(.43*s(a,o,5)+.24*s(a,o,11)+.18*s(a,o,23)+.1*s(a,o,47)+.05*n[c]),e[4*c+2]=255*s(a,o,29),e[4*c+3]=255}const r=new $s(e,128,128);return r.wrapS=r.wrapT=js,r.magFilter=Ke,r.minFilter=Qi,r.generateMipmaps=r.needsUpdate=!0,r}class fx{sky=new T;motion=new ye(0,1,0,0);uniforms={weather:{value:this.sky},motion:{value:this.motion},waves:{value:hx()},rainfall:{value:0},station:{value:0},haze:{value:new Wt(13948625)},drift:{value:0}};rain=this.shower();distance=0;lights;overcast=new Wt;bind(t,e,n,s){this.lights={scene:t,sun:e,rim:n,hemi:s}}set(t,e,n,s=e){const r=Da(t),o=Da(e),a=Da(n);this.sky.set(r,o,a);const c=this.uniforms.rainfall.value=Da(s);if(!this.lights)return;const{scene:l,sun:h,rim:u,hemi:f}=this.lights,d=4*r*(1-r)*(1-.79*a);this.tone(h.color,"sun",r,a).lerp(ax,d*.75),this.tone(u.color,"rim",r,a),this.tone(f.color,"sky",r,a),this.tone(f.groundColor,"ground",r,a),h.intensity=(1-r)*(2.65-1.93*a)+r*(.56-.13*a),u.intensity=(1-r)*(.64-.26*a)+r*.39,f.intensity=(1-r)*(1.45+.49*a-.27*c)+r*.66,h.shadow.intensity=1-.67*Math.max(r,a),l.fog&&(this.tone(l.fog.color,"fog",r,a).multiplyScalar(1-.23*c).lerp(cx,.63*d),this.uniforms.haze.value.copy(l.fog.color),l.background instanceof Wt&&l.background.copy(l.fog.color))}tone(t,e,n,s){const r=ox[e];return t.lerpColors(r[0],r[1],s).lerp(this.overcast.lerpColors(r[2],r[3],s),n)}tick(t,e,n){const s=t>0?(e-this.distance)/t:0;this.distance=e,this.motion.set(this.motion.x+t,lx[n],e%180,Math.max(-10,Math.min(52,s)));const r=this.uniforms.drift;r.value=(r.value+t*(.0016+.0015*this.sky.z))%10,this.uniforms.station.value=Math.min(100,e),this.rain.visible=this.uniforms.rainfall.value>.001,this.rain.geometry.setDrawRange(0,su[n]*2)}shower(){const t=_s(8654),e=new Float32Array(su.high*6);for(let o=0;o<e.length;o+=6)e[o]=e[o+3]=t()*40-20,e[o+1]=t(),e[o+4]=e[o+1]+1,e[o+2]=e[o+5]=t()*45;const n=new Be;n.setAttribute("position",new Ee(e,3));const s=new Sn({transparent:!0,depthWrite:!1,uniforms:this.uniforms,vertexShader:`
        uniform vec4 motion;
        uniform float rainfall;
        varying float opacity;
        void main(){
          float t=motion.x, tail=floor(position.y);
          float fall=fract(position.y-t*(1.36+.19*fract(position.z)));
          float y=fall*12.-1.;
          vec3 p=vec3(position.x-y*.125,y,mod(position.z+motion.z,45.)-35.);
          p+=tail*vec3(-.036,.29,-.014*motion.w);
          vec4 view=modelViewMatrix*vec4(p,1.);
          float dist=-view.z;
          opacity=rainfall*(.43-.36*tail)*smoothstep(1.,3.,dist)
            *(1.-smoothstep(12.,32.,dist))*smoothstep(-.6,.15,y);
          gl_Position=projectionMatrix*view;
        }`,fragmentShader:`
        varying float opacity;
        void main(){gl_FragColor=vec4(.8,.88,.97,opacity);}
      `}),r=new tm(n,s);return r.frustumCulled=r.visible=!1,r.renderOrder=9,r}}const Ms=`
  uniform vec3 weather;
  uniform vec4 motion;
  uniform sampler2D waves;
  uniform float station;
`;function ux(i,t,e){Object.assign(i.uniforms,t.uniforms,{panorama:{value:e}}),i.fragmentShader=Ms+`uniform sampler2D panorama; uniform float rainfall;
`+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float night=weather.x, wet=weather.y;
    diffuseColor.rgb/=mix(vec3(1.),vColor.rgb,.88*max(night,weather.z));
    float crossRoad=(vMapUv.x-.5)*15.;
    float roadStation=motion.z-roadXZ.y;
    vec2 dz=mod(roadStation-vec2(12.,30.)+18.,36.)-18.;
    vec2 dx=crossRoad-vec2(-6.15,6.15);
    vec2 beam=vec2(1.,smoothstep(48.,66.,station-roadXZ.y));
    float puddle=0.;
    float shine=0.;
    if(wet>.001){
      vec2 uv=vec2(vMapUv.x*1.86,vMapUv.y*3.);
      vec3 grain=texture2D(waves,uv).rgb;
      float low=grain.g+.047*grain.b+.028*grain.r;
      if(motion.y>.5)low+=.087*(texture2D(waves,uv*3.).b-.5);
      puddle=smoothstep(.683,.73,low);
      float grazing=.31+.65*abs(normalize(vViewPosition).z);
      float reflectedSky=1.-.63*smoothstep(.19,.43,(cameraPosition.x-roadXZ.x)/max(2.,-roadXZ.y));
      float ripple=grain.r;
      vec3 skyLight=vec3(.42,.54,.64);
      if(motion.y>1.5){
        vec2 view=roadXZ-cameraPosition.xz;
        vec3 direction=normalize(vec3(view,abs(cameraPosition.y)));
        vec2 reflection=vec2(.5+.43*direction.x,.387+.58*direction.z);
        reflection+=.03*(grain.rb-.5);
        skyLight=texture2D(panorama,reflection,2.).rgb*vec3(.73,.83,.91);
        // A new ring grows then dies out in each rain cell, anchored to
        // the same road coordinates as the irregular puddle boundary.
        vec2 cell=uv*vec2(28.,32.);
        vec3 seed=texture2D(waves,(mod(floor(cell),vec2(28.,96.))+.5)/128.).rgb;
        float age=fract(seed.r+motion.x*1.94);
        float radius=length(fract(cell)-.5-.33*(seed.bg-.5));
        float ring=1.-smoothstep(.0,.059,abs(radius-age*.31));
        ripple+=rainfall*ring*(1.-age)*puddle;
      }
      shine=(.049+.235*puddle)*grazing*reflectedSky*(.64+.64*ripple);
      diffuseColor.rgb*=1.-wet*(.27+.24*puddle);
      totalEmissiveRadiance+=wet*shine*mix(skyLight,vec3(.09,.138,.21),night);
    }
    if(night>.001){
      vec2 pools=max(vec2(0.),1.-dx*dx*.022-dz*dz*.011);
      float direct=dot(pools*pools,beam);
      totalEmissiveRadiance+=night*direct*vec3(.92,.59,.29)*diffuseColor.rgb;
      if(wet>.001 && motion.y>.5){
        // Elongate a broken reflection towards the viewer on the wet surface.
        vec2 reflected=dx+.21*(roadXZ.x-cameraPosition.x);
        float ripple=texture2D(waves,vec2(vMapUv.x,vMapUv.y*5.)).r;
        reflected+=.72*(ripple-.5);
        vec2 glow=1./(1.+reflected*reflected*3.2+(.039*(dz+5.)*(dz+5.)));
        glow*=1.-smoothstep(vec2(12.),vec2(18.),abs(dz));
        totalEmissiveRadiance+=night*wet*dot(glow,beam)*vec3(.94,.58,.25)
          *(.07+1.68*shine+.22*ripple*ripple);
      }
    }
  `)}function dx(){const i=Si(1536,320),t=_s(4479);i.scale(.5,.5),i.translate(0,-640);function e(h,u,f,d,p,g=1){i.globalAlpha=g,i.fillStyle=p,i.fillRect(h,u,f,d)}const n=Si(32,32),s=n.createRadialGradient(16,16,1,16,16,16);s.addColorStop(0,"#ffe5a6ad"),s.addColorStop(.33,"#ffc67749"),s.addColorStop(1,"#ffa15d00"),n.fillStyle=s,n.fillRect(0,0,32,32);function r(h,u,f){i.globalAlpha=.88,i.drawImage(n.canvas,h-f,u-f,f*2,f*2)}i.globalCompositeOperation="lighter";const o="#ffb565",a="#fff3c8",c="#f27555";for(let h=0;h<3072;h+=3+t()*6){const u=846+19*Math.sin(h/96)+11*Math.cos(h/63),f=t()<.52?o:t()<.78?a:"#a3c7e3";for(let g=u+t()*32;g<938;g+=6+t()*7)t()<.57||(e(h,g,2+t()*2,2.3,f,.22+.75*t()),e(h+5,g,2,2,f,.24+.67*t()));if(t()>.76)continue;const d=1.7+t()*2;e(h,938-d,d,d,f),r(h+d*.5,938-d*.5,8);const p=14+114*t()**2;for(let g=0;g<p;g+=2+t()*4){const A=2+g*.095;e(h+(t()-.8)*A,944+g,2+t()*A,1+t()*1.8,f,.82*(1-g/p))}}const l=h=>875+(h-2024)*.047;for(let h=1750;h<2726;h+=3){const u=(h-2024)/456,f=u<0?167*(1+(h-2024)/311)**2:u>1?126*(1-(h-2480)/291)**2:167-41*u-524*u*(1-u);e(h,l(h)-f+1,3,2.4,"#ffd7a0",.78)}for(let h=1870;h<2650;h+=17)e(h,l(h)-7,3,2.5,a,1),r(h+1,l(h)-6,11),e(h,l(h)+2,17,2,o,.7);for(const h of[2024,2480]){const u=l(h)-(h===2024?167:126);for(const f of[0,h===2024?25:18]){const d=h+f;e(d-4,u,9,940-u,"#ffa474",.3),e(d-2,u,3,940-u,"#ffcaa0",.87),e(d-2,u-3,5,5,c,1),r(d,u,14);for(let p=0;p<175;p+=3)e(d-6+12*(t()-.5),950+p,7+t()*15,1.2+t(),o,.78*(1-p/175))}}return Ki(i)}const Qo=245/350,Ur=Math.PI*.225;function Pd(i,t,e){const n=245/Math.cos(Math.min(Math.abs(i),Ur));e.set(n*Math.sin(i),(768-t)*Qo/3,-n*Math.cos(i))}function px(i){const t=i-1536,e=Math.tan(Ur)*1050;return Math.abs(t)<e?Math.atan(t/1050):Math.sign(t)*(Ur+(Math.abs(t)-e)/990)}function Ax(i,t){const e=new je(1,1,96,3),n=new T,{position:s,uv:r}=e.attributes;for(let c=0;c<s.count;c++){const l=(r.getX(c)-.5)*Math.PI*2,h=Math.floor(c/97),u=Math.abs(l),f=u<Ur?Math.tan(u)*1050:Math.tan(Ur)*1050+(u-Ur)*990;Pd(l,h<2?0:1536,n),s.setXYZ(c,n.x,h===0?580*Qo:h===3?-650*Qo:n.y,n.z),r.setXY(c,.5+Math.sign(l)*f/3072,h<2?1:0)}const o=new Ye(e,new an({map:i,fog:!1,depthWrite:!1})),a=dx();return a.wrapS=js,o.material.onBeforeCompile=c=>{Object.assign(c.uniforms,t.uniforms,{bank:{value:a}}),c.fragmentShader=Ms+`
      uniform sampler2D bank;
      uniform vec3 haze;
      uniform float drift;
      uniform float rainfall;
    `+c.fragmentShader.replace("#include <map_fragment>",`
      float night=weather.x, clouds=weather.z, time=motion.x;
      vec2 uv=vMapUv;
      float shore=.38671875;
      float depth=shore-uv.y;
      float light=1.;
      float mirror=0.;
      float cloud=0.;
      vec2 coord=uv;
      if(depth>.004){
        vec2 w=vec2(uv.x*3.6,log(1.+depth*36.)*.56);
        float a=texture2D(waves,w+time*vec2(.011,.018)).r-.5;
        float b=motion.y>.5?texture2D(waves,w*1.53+time*vec2(-.017,.012)).r-.5:0.;
        float mask=smoothstep(.004,.012,depth);
        coord+=vec2(.0019*a,.00105*b+.00072*a)*mask;
        light+=mask*(.31*a+.21*b+.43*smoothstep(.49,.79,a+b));
        float glint=1.-smoothstep(.0,.046+depth*.36,abs(uv.x-.61));
        light+=1.35*glint*smoothstep(.23,.61,a+b)*(1.-clouds);
        mirror=(.89+.9*a+.75*b)*mask;
      }else if(depth<-.052){
        vec2 p=vec2(uv.x*2.7,uv.y*3.8+.09*uv.x);
        float a=texture2D(waves,p+vec2(drift,0.)).g;
        float b=motion.y>.5?texture2D(waves,p*2.1+vec2(drift*1.3,0.)).g:a;
        cloud=(.69*a+.31*b)*smoothstep(.056,.132,-depth);
      }
      vec2 sampleUV=coord;
      // Replace just the baked hulls by nearby open water. The moving vessels
      // and wakes share the panorama projection, with independent depth lanes.
      if(depth>.004 && depth<.046){
        if(abs(uv.x-.705)<.0205)sampleUV.x+=.051;
        if(abs(uv.x-.863)<.0095 && depth<.016)sampleUV.x+=.032;
      }
      vec4 photo=texture2D(map,sampleUV);
      if(uv.x>.95)photo=mix(photo,texture2D(map,sampleUV-vec2(.95,0.)),smoothstep(.95,1.,uv.x));
      vec3 sky=photo.rgb;
      float gray=dot(sky,vec3(.24,.67,.09));
      float altitude=smoothstep(.023,.34,-depth);
      sky=mix(sky,vec3(gray)*vec3(.63,.753,.84),clouds*.88);
      sky*=1.-rainfall*.26;
      sky+=smoothstep(.43,.75,cloud)*vec3(.17,.142,.124)*(1.-clouds*.63);
      sky*=1.-clouds*.36*smoothstep(.47,.67,cloud);
      if(night>.001){
        vec3 twilight=vec3(.047,.081,.135)*gray+vec3(.003,.006,.016);
        twilight*=1.-altitude*.84;
        twilight+=vec3(.011,.016,.029)*cloud*(.45+clouds);
        if(depth>.0)twilight=vec3(.009,.029,.059)*(.5+1.7*gray);
        sky=mix(sky,twilight,night);
        float afterglow=4.*night*(1.-night)*(1.-.79*clouds);
        sky*=mix(vec3(1.),vec3(1.26,.78,.58),afterglow*(1.-altitude));
        vec2 cityUV=vec2(coord.x,(coord.y-1./6.)*2.4);
        if(cityUV.y>.0 && cityUV.y<1.){
          vec4 lit=texture2D(bank,cityUV);
          float visibility=smoothstep(.013,.074,abs(coord.x-.5));
          sky+=night*lit.rgb*lit.a*visibility*(1.-.32*rainfall)*(depth>.004?mirror:1.);
        }
      }
      float fog=1.-smoothstep(.022,.078,length(vec2(uv.x-.5,depth*.5)));
      diffuseColor.rgb*=mix(sky*light,haze,fog);
    `)},o.renderOrder=10,o}function mx(){const i=Si(192,128);i.fillStyle="#cc212f",i.fillRect(0,0,192,128);function t(e,n,s){i.beginPath(),i.arc(e,64,n,0,2*Math.PI),i.fillStyle=s,i.fill()}t(64,32,"white"),t(72,25.6,"#cc212f"),i.beginPath();for(let e=0;e<10;e++){const n=e%2?6.1:16;i.lineTo(107-n*Math.cos(e*Math.PI*.2),64-n*Math.sin(e*Math.PI*.2))}return i.fillStyle="white",i.fill(),Ki(i)}class gx{positions=new Ee(new Float32Array(144),3);types=new Ee(new Float32Array(48),1);p=new T;pose=new Kt;count=0;flags;points;constructor(t,e){const n=new bi({map:mx(),side:Je});n.onBeforeCompile=a=>{Object.assign(a.uniforms,e.uniforms),a.vertexShader=Ms+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float phase=motion.x*3.6-uv.x*6.7+uv.y*.48+instanceMatrix[3].x;
        float wave=sin(phase)+.39*sin(phase*1.93-.7);
        transformed.z+=uv.x*wave*(.225+.058*weather.z);
        transformed.y+=uv.x*(.08*wave-.14);
        transformed.x-=uv.x*.083*wave*wave;
      `)},this.flags=new ti(new je(1.77,1.18,12,4).translate(.885,0,0),n,10),this.flags.instanceMatrix.setUsage(We);const s=new Be;s.setAttribute("position",this.positions.setUsage(We)),s.setAttribute("kind",this.types.setUsage(We));const r={value:1},o=new Sn({transparent:!0,blending:Fo,depthWrite:!1,uniforms:{...e.uniforms,viewportHeight:r},vertexShader:Ms+`
        uniform float viewportHeight;
        attribute float kind;
        varying vec4 bulb;
        varying float core;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          float t=mod(motion.x,22.);
          float signal=t<11.?4.:t<13.?3.:2.;
          bool traffic=kind>1.5;
          float radius=traffic?.68:(kind>.5?2.25:4.);
          vec3 tint=kind<1.5?vec3(1.,.79,.49):kind<2.5?vec3(1.,.066,.016):
            kind<3.5?vec3(1.,.57,.017):vec3(.036,1.,.49);
          float brightness=traffic?(signal==kind?1.:.08):weather.x;
          bulb=vec4(tint,brightness*(1.-smoothstep(54.,103.,-p.z)));
          core=traffic?.29:(kind>.5?.135:.105);
          gl_PointSize=clamp(.5*viewportHeight*projectionMatrix[1][1]*radius/max(.3,-p.z),3.,156.);
          gl_Position=projectionMatrix*p;
        }`,fragmentShader:`
        varying vec4 bulb;
        varying float core;
        void main(){
          float r=length(gl_PointCoord-.5)*2.;
          float glow=max(0.,1.-r);
          float glass=1.-smoothstep(.72*core,core,r);
          gl_FragColor=vec4(bulb.rgb,bulb.a*(glass+.53*glow*glow*glow));
        }`});this.points=new ad(s,o),this.points.onBeforeRender=a=>{r.value=a.domElement.height},this.flags.frustumCulled=this.points.frustumCulled=!1,this.points.renderOrder=3,t.add(this.flags,this.points)}begin(){this.flags.count=this.count=0}banner(t,e,n,s){this.pose.makeTranslation(t,e,n).premultiply(s),this.flags.setMatrixAt(this.flags.count++,this.pose)}bulb(t,e,n,s,r){const o=this.p.set(t,e,n).applyMatrix4(r);this.positions.setXYZ(this.count,o.x,o.y,o.z),this.types.setX(this.count++,s)}flush(){this.positions.needsUpdate=this.types.needsUpdate=this.flags.instanceMatrix.needsUpdate=!0,this.points.geometry.setDrawRange(0,this.count)}}const Bl=[{x:2393,y:961,speed:1.85,scale:.31},{x:2167,y:986,speed:-4.65,scale:.49},{x:1970,y:1025,speed:8.5,scale:.235}];function vx(i,t){const e=Bl[i];return 1450+Me.euclideanModulo(e.x-1450+e.speed*t,1800)}function xx(){const i=Si(512,512),t=_s(4135),e=(c,l,h,u,f)=>{i.fillStyle=f,i.fillRect(c,l,h,u)},n=(c,...l)=>{i.beginPath(),i.moveTo(l[0],l[1]);for(let h=2;h<l.length;h+=2)i.lineTo(l[h],l[h+1]);i.fillStyle=c,i.fill()},s="#f9f0da",r="#ffdd87",o="#2a3541",a="#ab4a31";for(let c=0;c<3;c++){i.save(),i.translate(0,c*128);for(let l=0;l<180;l++){const h=27+t()*454;e(h,98+t()*6,4+t()*28,1+t()*2,"#f1f4e348"),h<310&&e(h,103+t()*17,2+t()*14,1.6,t()<.6?"#243c5055":"#efd8a748")}if(n(o,18,76,299,77,284,94,259,101,51,100),bn(i,32,90,286,90,a,4),c===0){e(216,47,48,32,s),e(204,44,63,8,o),e(229,23,4,26,o),e(234,31,19,12,a);for(let l=0;l<8;l++)e(34+22*l,62,21,14,l%3?a:"#636974"),l%4&&e(34+22*l,49,21,12,l%2?o:"#978671")}else if(c===1){for(let l=0;l<2;l++){e(30+16*l,59-16*l,246-32*l,17,s),e(24+16*l,55-16*l,258-32*l,3,o);for(let h=0;h<18-2*l;h++)e(35+15*l+h*13,61-16*l,10,9,(h+l)%4?o:r)}e(59,23,49,17,s),e(55,20,56,3,o),e(59,27,49,7,o),e(153,13,23,26,"#cc8727"),e(153,10,23,9,o),e(126,5,2,35,o),e(270,20,2,55,o),e(272,21,24,13,"#c73c32"),bn(i,48,40,126,6,o,1.2),bn(i,126,6,226,39,o,1.2)}else n(s,16,64,105,60,131,31,226,32,239,65,298,69,298,79,33,84),n(o,120,55,135,37,212,37,216,55),e(163,36,4,22,s),e(170,6,3,26,o),e(163,11,20,3,o),e(281,58,12,14,o),e(223,42,5,6,r);i.restore()}return n("#66717a",0,505,93,450,195,409,272,418,357,400,512,388,379,424,282,456,195,446,84,482),n("#dce2e4",0,505,195,430,274,444,443,401,315,458,188,446),Ki(i)}class Mx{constructor(t){this.air=t;const e=new Be,n=new Ee(new Float32Array(240),2),s=[];for(let r=0;r<30;r++){const o=4*r,a=1-.25*Math.min(r,3);n.setXY(o,0,a),n.setXY(o+1,1,a),n.setXY(o+2,0,a-.25),n.setXY(o+3,1,a-.25),s.push(o,o+1,o+2,o+2,o+1,o+3)}e.setAttribute("position",this.positions.setUsage(We)),e.setAttribute("uv",n),e.setIndex(s),this.mesh=new Ye(e,new Sn({uniforms:{...t.uniforms,harbour:{value:xx()}},transparent:!0,side:Je,depthWrite:!1,vertexShader:`
        varying vec2 tex;
        varying float fade;
        void main(){
          tex=uv;
          float a=atan(position.x,-position.z);
          fade=smoothstep(-.034,.2,a)*(1.-smoothstep(1.278,1.5,a));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:Ms+`
        uniform sampler2D harbour;
        varying vec2 tex;
        varying float fade;
        void main(){
          vec4 col=texture2D(harbour,tex);
          float windows=step(.91,col.r)*step(.45,col.g)*(1.-step(.37,col.b));
          col.rgb=mix(col.rgb,vec3(.2,.29,.37),.12+.31*weather.y);
          col.rgb*=mix(vec3(1.),vec3(.072,.12,.19),weather.x);
          col.rgb+=weather.x*windows*vec3(.94,.59,.19);
          gl_FragColor=vec4(col.rgb,col.a*fade);
          #include <colorspace_fragment>
        }`})),this.mesh.material.forceSinglePass=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-8}air;mesh;point=new T;positions=new Ee(new Float32Array(360),3);count=0;corner(t,e){Pd(px(t),e,this.point),this.positions.setXYZ(this.count++,this.point.x,this.point.y,this.point.z)}update(){const t=this.air.motion.x,e=this.air.motion.y;this.count=0;for(let s=0;s<Bl.length;s++){const{scale:r,speed:o,y:a}=Bl[s],c=vx(s,t),l=a+.64*Math.sin(2*t+s),h=r*Math.sign(-o),u=c-158*h,f=c+354*h;this.corner(u,l-100*r),this.corner(f,l-100*r),this.corner(u,l+28*r),this.corner(f,l+28*r)}const n=e===0?4:e===1?8:13;for(let s=0;s<n;s++){const r=s<5?0:1,o=t*(.034+.008*r)+.056*s+2.8*r,a=2090+479*Math.sin(o)+29*Math.sin(s*3.71),c=641+18*Math.cos(o*2)+14*Math.sin(s*4.58)+6*Math.sin(t*.79+s),l=5+3*Math.sin(s*.79+1),h=l*(.24+.58*Math.cos(t*6+s*3)*Math.max(.1,Math.sin(t*.9+s)));for(let u=-1;u<=1;u+=2){const f=a+l*u;this.corner(a,c-l*.34),this.corner(f,c-h),this.corner(a,c),this.corner(f,c+.34*l-h)}}this.positions.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,this.count/4*6)}}const M0=[[[-.5,.4,.42],[-.41,.84,.84],[-.22,.95,.95],[.06,1,1],[.29,.96,.96],[.42,.81,.81],[.5,.43,.43]],[[-.5,.84,.87],[-.42,.94,.96],[-.27,.86,.89],[.01,.9,.94],[.24,1,1,.02],[.404,1.06,.91],[.5,.42,.55]],[[-.5,.38,.44,.15],[-.41,.68,.71,.083],[-.23,.86,.83,.046],[.024,1,.99],[.21,.99,.99,-.018],[.39,.83,.85,-.04],[.5,.42,.48,-.05]],[[-.5,.82,.82],[-.45,.94,.9],[-.22,1,1],[.01,1.04,1],[.22,.96,.86,-.02],[.4,.68,.65,-.04],[.5,.28,.29,-.02]],[[-.5,.79,.91],[-.39,.95,1],[-.18,1,.96],[.04,.93,.75,-.09],[.22,.88,.59,-.175],[.4,.81,.47,-.22],[.5,.68,.36,-.26]],[[-.5,.55,.59],[-.43,.78,.8],[-.24,.79,.83],[.01,.89,.9,-.026],[.22,1,1,-.026],[.389,.95,.95],[.5,.66,.65]],[[-.5,.41,.5],[-.413,.58,.65],[-.2,.61,.68],[.06,.81,.89,-.04],[.21,.97,1,-.04],[.381,.87,.88],[.5,.58,.64]],[[-.5,.36,.63],[-.38,.56,.88],[-.19,.75,.96],[.02,.9,1],[.23,.81,.82],[.4,.73,.76],[.5,.65,.69]],[[-.5,.92,.98],[-.38,.98,1],[-.18,.85,.87],[.02,.81,.88],[.23,.94,1,.024],[.39,1,.89],[.5,.41,.52]],[[-.5,.94,.96],[-.42,.97,1],[-.27,.94,.93],[.01,.917,.96],[.24,1,1,.02],[.404,1.06,.91],[.5,.51,.68]]];function wx(i){const n=[];for(let h=0;h<6;h++)for(let u=0;u<8;u++){const f=h*8+u,d=h*8+(u+1)%8;n.push(f,d,f+8,d,d+8,f+8)}for(let h=1;h<7;h++)n.push(0,h+1,h,48,48+h,48+h+1);const s=new Float32Array(448*M0.length);let r;M0.forEach((h,u)=>{const f=[];for(const[p,g,A,m=0]of h)for(let v=0;v<8;v++){const M=v*2*Math.PI/8,x=Math.cos(M),S=u===2?Math.sign(x)*Math.abs(x)**.76:x,_=u===4?.92+.13*x:1;f.push(.5*g*Math.sin(M)*_,p,.5*A*S+m)}const d=new Be;d.setIndex(n),d.setAttribute("position",new re(f,3)),d.computeVertexNormals();for(let p=0;p<56;p++){const g=8*(56*u+p);s.set(f.slice(p*3,p*3+3),g),s.set(d.attributes.normal.array.subarray(p*3,p*3+3),g+4)}u||(r=d)});const o=new $s(s,112,M0.length,Gn,On);o.needsUpdate=!0;const a=new Wr(new Float32Array(i),1).setUsage(We);r.setAttribute("shape",a);const c=new Md({roughness:.84,metalness:0});c.onBeforeCompile=h=>{h.uniforms.contours={value:o},h.vertexShader=`uniform highp sampler2D contours; attribute float shape; varying float textile; varying vec3 surface;
`+h.vertexShader.replace("#include <beginnormal_vertex>",`
        ivec2 cell=ivec2(2*gl_VertexID,int(shape));
        vec3 objectNormal=texelFetch(contours,cell+ivec2(1,0),0).xyz;
        textile=shape;
      `).replace("#include <begin_vertex>","vec3 transformed=texelFetch(contours,cell,0).xyz; surface=transformed;"),h.fragmentShader=`varying float textile; varying vec3 surface;
`+h.fragmentShader.replace("#include <roughnessmap_fragment>",`float roughnessFactor=textile==2.?.66:textile==3.?.55:textile==4.?.76:.91;
      // Collar, hem seam, centre zip and folds stay in garment coordinates.
      if(textile==1. || textile>7.5){
        float y=surface.y, x=surface.x;
        diffuseColor.rgb*=.96+.038*sin(y*50.+5.*x)+.022*sin(y*82.-8.*x);
        diffuseColor.rgb*=1.-.28*smoothstep(.40,.49,y);
        if(abs(y+.423)<.011)diffuseColor.rgb*=.72;
        if(textile==9. && surface.z>0. && abs(x)<.024)diffuseColor.rgb*=.24;
      }
      if(textile==2.){
        diffuseColor.rgb*=1.-.2*smoothstep(.14,.35,surface.y);
        diffuseColor.g*=.96+.04*smoothstep(-.4,0.,surface.y);
      }
      if(textile==3.)diffuseColor.rgb*=.92+.08*cos(surface.x*60.+surface.z*27.);
      if(textile==4. && surface.y<-.285)diffuseColor.rgb*=.59;
      `)};const l=new ti(r,c,i);return l.frustumCulled=!1,l.instanceMatrix.setUsage(We),l.count=0,l}const Do=92,hh=i=>(i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),(i^i>>>16)>>>0),ru=[10048324,4153955,16051420,5793607,12747846,7767445,3424084,10455157,5785666],ou=[3553080,3623006,7038555,3686214,4538430,5728377],au=[13207136,14261112,10906702,14723453,13012848],cu=[3418145,6571569,2565664,4403239,8880250],bx=new T(0,1,0),w0=new T,cs=new be,ls=[-1,1],lu=Math.PI*2;class _x{parts=Array.from({length:Do},()=>new Kt);shapes=new Uint8Array(Do);colors=new Uint32Array(Do);shoes=[new T,new T];count=0;id=0;activity="walk";scale=1;width=1;x=0;station=0;yaw=0;lastUpdate=-1/0;visible=!1;detailed=!1;dog=!1;dogMode="walk";dogX=0;dogZ=1.24;dogScale=1;elder=!1;suit=!1;shirt=0;pants=0;skin=0;hair=0;style=0;offset=0;assign(t,e){const n=hh(t+175);this.id=t,this.activity=e,this.lastUpdate=-1/0,this.style=e==="couple"?t%16===1?5:2:n%8,this.dog=e==="walk"&&(t&15)===4&&Math.abs(Math.floor(t/16))%3===0,this.dogScale=.72+.37*((n>>>10)%4)/3,this.elder=e!=="run"&&!this.dog&&this.style===4,this.suit=e==="walk"&&!this.dog&&(this.style===0||this.style===6),this.offset=n%251*.114,this.shirt=e==="run"?4216938:ru[(n>>>4)%ru.length],this.suit&&(this.shirt=3357770),this.pants=ou[(n>>>9)%ou.length],this.skin=au[(n>>>13)%au.length],this.hair=cu[(n>>>17)%cu.length],this.elder&&(this.hair=11511709),this.suit&&(this.pants=this.shirt),this.scale=.907+.157*((n>>>20)%101)/100,this.elder&&(this.scale*=.96),this.width=(e==="run"?.86:.9)+(n>>>14)%9*.032}store(t){cs.updateMatrix(),this.parts[this.count].copy(cs.matrix),this.shapes[this.count]=0,this.colors[this.count++]=t}solid(t,e,n,s,r,o,a,c=0,l=0,h=0){cs.position.set(t,e,n),cs.scale.set(s,r,o),cs.rotation.set(c,l,h,"YXZ"),this.store(a)}link(t,e,n,s,r,o,a,c,l=a){w0.set(s-t,r-e,o-n),cs.position.set((t+s)*.5,(e+r)*.5,(n+o)*.5),cs.scale.set(a,w0.length()+a*.23,l),cs.quaternion.setFromUnitVectors(bx,w0.normalize()),this.store(c)}pose(t,e,n,s){this.count=0,this.lastUpdate=t,this.detailed=s;const{activity:r,width:o,style:a,skin:c,shirt:l,pants:h,hair:u,offset:f}=this,d=r==="sit",p=r==="run",g=r==="fish",A=e>0,m=!p&&(a===0||a===4||g),v=!m&&(p||a===1||a===3),M=a===1||a===5||a===6,x=p&&(a&1)===0,S=t*1.92+f,_=Math.sin(S),E=(p?2.04:this.elder?1.14:1.31+.022*a)*this.scale,w=t*e/E+f,y=w%1*lu,L=A?Math.cos(2*y)*(p?-.043:-.019):.002*_,C=A?.024*Math.sin(y):.012*Math.sin(t+f);let R=d?.555/this.scale:(A?.894:.929)+L;if(A)for(const ft of ls){const H=(w+(ft===1?.5:0))%1,et=p?.344:.54;if(H<=et){const Y=(.5*et-H)*E/this.scale;R=Math.min(R,.092-n*Math.cos(this.yaw)*Y+Math.sqrt(.844**2-Y*Y))}}const F=(d?.102:p?.133:g?.072:this.elder?.138:.034)+.006*_,I=R+.493+.005*_,O=(M?.175:.195)*o,N=A?.054*Math.cos(y):.016*Math.sin(S*.65),z=g?.5+.105*Math.sin(.94*t+f)+.16*Math.pow(Math.max(0,Math.sin(.67*t+f)),9):0;for(const ft of ls){const H=(w+(ft===1?.5:0))%1,et=p?.344:.54,Y=Math.max(0,(H-et)/(1-et)),xt=Math.sin(Y*Math.PI),St=H<=et?(.5*et-H)*E/this.scale:((Y*Y*(3-2*Y)-.5)*et-.035*Math.sin(lu*Y))*E/this.scale,gt=A?St:d?.51+ft*.047:ft*.073,Vt=A?xt*(1.46-Y)*(p?.294:.112):0,Mt=.092+Vt-n*Math.cos(this.yaw)*gt,j=R-Mt,nt=gt,$=Math.hypot(j,nt),pt=Math.sqrt(Math.max(4e-4,.423**2-.25*$*$))/$,P=(R+Mt)*.5+nt*pt,Et=.5*gt+j*pt,ct=ft*(A?.088:.115);this.link(ct,P,Et,C+ft*.083*o,R,0,.159*o,h,.177*o),this.shapes[this.count-1]=5,this.link(ct*1.06,Mt,gt,ct,P,Et,.113*o,x?c:h,.127*o),this.shapes[this.count-1]=6;const Rt=Math.atan(n*Math.cos(this.yaw))+(A?xt*(p?.84:.43)*(1-Y):0);this.shoes[ft<0?0:1].set(ct*1.06,Vt,gt+.047),this.solid(ct*1.06,Mt-.034,gt+.042,.11,.108,.256,p?12434352:3420979,Rt,ft*.055),this.shapes[this.count-1]=4,s&&(this.solid(ct*1.06,Mt-.074,gt+.043,.114,.035,.259,p?14933714:2500394,Rt,ft*.055),x&&this.solid(ct,Mt+.056,gt,.109,.091,.109,15197657))}this.solid(C,R-.003,0,.351*o,.198,.238,h),m&&!d&&(this.solid(C,R+.012,0,.356*o,.225,.263,l,F*.8),this.shapes[this.count-1]=1);const tt=.007*Math.sin(t*(p?9.3:4.8)+f)*(m?1.6:1);if(this.link(C,R-.011,tt,C*.6,I+.022,F,(M?.353:.39)*o,l,(m?.289:.247)*o),this.shapes[this.count-1]=m?9:M?8:1,s&&(this.solid(C*.6,I+.034,F+.012,.188,.049,.199,l,F*1.83),p&&(this.solid(C,R+.132,.024,.366*o,.044,.256,10900530),this.solid(C*.6,I-.146,F*.71+.12*o,.149,.089,.023,15000028,.23)),a===5&&!p&&(this.solid(C*.6,I+.043,F,.241,.091,.247,12947022),this.link(C+.034,I-.27,F+.117,C+.025,I+.043,F+.104,.069,12352323,.035)),(m||a===2)&&this.solid(C*.61,I+.038,F,.211,.068,.216,m?4604988:12696747),(a===2||a===5)&&A&&!p&&(this.solid(C,R+.313,F-.198,.286,.367,.161,4341047,.1),this.solid(C,R+.242,F-.273,.227,.151,.07,5852224,.1)),a===3&&!A&&!d&&!g&&this.solid(C+.188,R-.065,.05,.117,.205,.242,6768181,-.11)),s&&this.suit){this.link(0,I+.035,F+.1,0,I-.237,F+.103,.084,15327959,.033),this.link(0,I+.033,F+.124,0,I-.177,F+.126,.043,7684148,.024);for(const ft of ls)this.link(.093*ft,I+.03,F+.1,0,I-.21,F+.107,.047,4608096,.034)}s&&this.elder&&(this.solid(C*.6,I+.01,F-.041,.395,.11,.242,6643283),this.solid(C*.6,I-.15,F-.123,.316,.259,.153,l,.23));const K=r==="phone"?.44+.058*_:r==="talk"?.075*_:.055+.026*_,at=.198*Math.sin(t*.77+f)+(r==="couple"?-.34:0),lt=C*.5,ut=I+.232,Nt=F+.03+.115*K;this.link(C*.6,I,F,lt,ut-.076,Nt,.115,c),this.solid(lt,ut,Nt,M?.164:.176,.232,.203,c,K,at),this.shapes[this.count-1]=2;const qt=(ft,H,et,Y,xt,St,gt,Vt=0)=>{const Mt=H*Math.cos(K)-et*Math.sin(K),j=H*Math.sin(K)+et*Math.cos(K);this.solid(lt+ft*Math.cos(at)+j*Math.sin(at),ut+Mt,Nt+j*Math.cos(at)-ft*Math.sin(at),Y,xt,St,gt,K,at,Vt)};if(qt(0,.078,-.017,.186,this.elder?.081:.119,.215,u),this.shapes[this.count-1]=3,s){qt(0,.014,-.079,.17,.161,.077,u),qt(0,-.016,.099,.027,.051,.033,c),qt(0,-.052,.098,.048,.007,.009,9065286);for(const ft of ls)qt(.085*ft,-.013,-.011,.029,.052,.038,c),qt(.034*ft,.004,.091,.028,.009,.009,5125162),qt(.034*ft,.02,.092,.041,.007,.011,u,-ft*.08),qt(.079*ft,.045,-.003,.026,.069,.116,u),(a===3||a===5)&&qt(.047*ft,.077,.062,.098,.05,.081,u,ft*.38);if(a===6)for(const ft of ls)this.solid(lt+ft*.08,ut-.047,Nt-.055,.083,.241,.136,u,.14);else M?(this.solid(lt,ut+.027,Nt-.129,.112,.13,.095,u),this.solid(lt,ut-.068,Nt-.156,.078,.18,.086,u,.28+.14*N)):g||a===7?(this.solid(lt,ut+.103,Nt,.215,.104,.23,3424842),this.solid(lt,ut+.071,Nt+.1,.204,.021,.184,2700864,.09)):a===0&&this.solid(lt,ut-.078,Nt+.032,.165,.071,.142,u,K)}for(const ft of ls){const H=C*.6+ft*O,et=ft*Math.cos(y-.095);let Y=H+ft*(.034+.012*_),xt=I-(d?.217:.268)+(A?.039*et*et:0),St=F+N*ft+(A?(p?.188:.133)*et:d?.198:g?.072:.024),gt=Y,Vt=xt-.259,Mt=St+.061+.012*_;if(A)Mt=St+(p?.176:.102)+(p?.066:.105)*et,Vt=xt+(p?.219*et:-.216+.062*et),gt-=ft*(p?.073:.036)*Math.max(0,et);else if(g){const rt=.32+.085*ft;gt=.038*ft,Vt=1.09+z*.26+.076*ft*Math.sin(z),Mt=rt+F}else d?(gt=ft*.107,Vt=R+.085,Mt=.362+.044*ft):r==="talk"&&ft===1?(gt+=.086*Math.sin(S*.9),Vt=xt+.025+.124*_,Mt=St+.234):r==="phone"?(gt=ft*.045,Vt=I-.131+ft*.017*_,Mt=F+.246):r==="view"&&(gt=Y-.028*ft,Vt=1.092/this.scale,Mt=.408);this.dog&&ft===-1&&(gt=-.229,Vt=R+.113,Mt=.232);const j=F+N*ft,nt=gt-H,$=Vt-I,pt=Mt-j,P=Math.hypot(nt,$,pt)||1,Et=Math.min(.56,Math.max(.086,P)),ct=nt/P,Rt=$/P,st=pt/P;gt=H+ct*Et,Vt=I+Rt*Et,Mt=j+st*Et;const D=(.295**2-.268**2+Et**2)/(2*Et),b=Math.sqrt(.295**2-D**2),U=.042*ft,X=xt-I,Z=St-j-.062,q=U*ct+X*Rt+Z*st,yt=b/Math.max(.001,Math.hypot(U-ct*q,X-Rt*q,Z-st*q));if(Y=H+ct*D+yt*(U-ct*q),xt=I+Rt*D+yt*(X-Rt*q),St=j+st*D+yt*(Z-st*q),this.dog&&ft===-1&&this.pet(t,e,n,s,gt,Vt,Mt),this.suit&&ft===-1&&s&&(this.solid(gt-.045,Vt-.225,Mt,.115,.298,.389,4338990),this.link(gt,Vt,Mt,gt-.045,Vt-.125,Mt,.024,2170395)),this.link(Y,xt,St,H,I,F+N*ft,(m?.132:.116)*o,l),this.shapes[this.count-1]=5,this.link(gt,Vt,Mt,Y,xt,St,.098*o,v?c:l),this.shapes[this.count-1]=6,s){const rt=p||this.dog&&ft===-1||g,Dt=rt?-1.26:Math.min(-.16,Math.max(-1.08,-Math.atan2(Mt-St,xt-Vt))),zt=Vt-.041*Math.cos(Dt),it=Mt-.041*Math.sin(Dt);this.solid(gt,zt,it,.068,rt?.103:.141,.085,c,Dt),this.shapes[this.count-1]=7,this.solid(gt-.025*ft,zt+.014,it+.034,.032,.061,.029,c,Dt-.28)}}if(r==="phone"&&s&&this.solid(0,I-.111,F+.243,.089,.148,.024,2369324,-.43),g){const ft=F+.32,H=1.09+z*.26,et=H+2.67*Math.sin(z),Y=ft+2.67*Math.cos(z);this.link(.012,H-.16,ft-.29,0,et,Y,.032,3420459),s&&(this.solid(.018,H-.035,ft,.04,.203,.04,9130801,Math.PI/2-z),this.solid(.016,H-.077,ft,.117,.096,.102,8876616),this.link(0,et,Y,.02,-.28,Y+.42,.009,10399144),this.solid(.467,.162,.065,.294,.322,.294,12434867),this.solid(.467,.31,.065,.306,.047,.306,4477006))}}pet(t,e,n,s,r,o,a){const c=this.dogScale,l=this.dogX,h=this.dogZ,u=this.dogMode==="walk"&&e>0,f=t*10.3+this.offset,d=this.dogMode==="sniff",p=this.style%3===0?4798769:this.style%3===1?10908996:3552050,g=-n*Math.cos(this.yaw)*h,A=g+c*(.364+(u?.019*Math.cos(f*2):0)),m=A+c*(d?-.075:.094),v=m+c*(d?-.123:.081);this.link(l,A,h-.21*c,l,A,h+.176*c,.213*c,p,.226*c),this.link(l,A,h+.116*c,l,m,h+.255*c,.154*c,p),this.link(l,m,h+.248*c,l,v,h+.325*c,.151*c,p),this.solid(l,v,h+.345*c,.161*c,.169*c,.194*c,p),this.solid(l,v-.033*c,h+.447*c,.101*c,.098*c,.132*c,7492929,d?.36:0),this.solid(l,v-.017*c,h+.519*c,.065*c,.049*c,.044*c,2301465);for(const S of ls){s&&(this.solid(l+S*.077*c,v-.01*c,h+.319*c,.064*c,.157*c,.083*c,3418144,.31),this.solid(l+S*.055*c,v+.024*c,h+.41*c,.026*c,.026*c,.027*c,1644057));for(const _ of ls){const E=S*_,w=u?Math.cos(f)*E:0,y=l+S*.065*c,L=h+_*.153*c,C=L+w*.142*c,R=g+c*(.027+(u?Math.max(0,E*Math.sin(f))*.082:0)),F=(C+L)*.5+.043*c*_;this.link(y,A,L,y,g+.177*c,F,.085*c,p),this.link(y,g+.177*c,F,y,R,C,.047*c,p),s&&this.solid(y,R,C+.018*c,.062*c,.05*c,.097*c,10258799)}}this.link(l,A,h-.185*c,l+.082*Math.sin(t*6),A+.142*c,h-.399*c,.051*c,p),this.solid(l,m,h+.247*c,.171*c,.045*c,.169*c,10241576);const M=(r+l)*.5,x=(o+m)*.5-.108;this.link(r,o,a,M,x,h*.55,.014,5254946),this.link(M,x,h*.55,l,m,h+.247*c,.014,5254946)}}const Nn=36,Nr=4.4,hu=3.28,yx=i=>Nn*i+(i===0?5.35:3.2+hh(i+434)%35*.1),fs=(i,t)=>he(i)+t*Hi(i),Ja=i=>hh(i)%100/100;function Vn(i,t=0){let e=Math.imul(i+19+t*733,73244475);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}const Cl=2*Nn+1,Fd=i=>{const t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)};class Sx{index=NaN;count=0;props=Array.from({length:18},()=>({}));path=new Float32Array(4*Cl);routed=!1;add(t,e,n,s,r,o,a=0,c=0){const l=this.props[this.count++];l.kind=t,l.side=e,l.station=n,l.offset=s,l.halfWidth=r,l.halfDepth=o,l.index=a,l.yaw=qs(n)+c}place(t){this.index=t,this.count=0,this.routed=!1;const e=t*Nn;for(let c=t*2;c<t*2+2;c++){const l=c*18+6;c%5!==4&&this.add("tree",-1,l+Vn(c,9)*7-3,1.21+Vn(c,4)*.63,.54,.67,c),c>=3&&c%2===1&&Vn(c,5)<.82&&this.add("tree",1,l+Vn(c,8)*2-1,3.59,.54,.67,c),c%2===0&&this.add("lamp",-1,l+6,.58,.2,.2),c>1&&c%2!==0&&this.add("lamp",1,l+6,.58,.2,.2),c%9===1&&this.add("sign",-1,l,.65,.15,.15)}this.add("rail",1,e+18,Nr,.18,18);const n=yx(t);this.add("bench",1,n,hu,.29,1.08),this.add("bin",1,n+1.88,3.38,.27,.27),this.add("light",1,e+28,3.83,.15,.15);const s=t*16;t%5!==3&&this.add("sit",1,n,hu,.23,.36,s+5,Math.PI/2);const r=t%3!==2,o=e+9.1+Ja(t+781)*2;this.add(r?"fish":"phone",1,o,3.88,.33,.35,s+6,Math.PI/2),r&&this.add("bucket",1,o+.46,3.94,.18,.18),this.add(t%2===0?"view":"phone",1,e+17+Ja(t+494)*2,3.91,.32,.36,s+7,Math.PI/2-.12);const a=e+7+Ja(t+924)*9;t%3!==2?(this.add("talk",-1,a,4.55,.34,.34,s+8,Math.PI-.2),this.add("talk",-1,a+1.12,4.49,.34,.34,s+9,-.24)):this.add("phone",-1,a,4.5,.33,.34,s+8,.86)}avoid(t){const e=this.index*Nn;for(let n=0;n<t.count;n++){const s=t.props[n],r=s.halfDepth+.76,o=s.station-e,a=Math.max(0,Math.floor((o-r-3.6)*2)),c=Math.min(Cl-1,Math.ceil((o+r+3.6)*2)),l=s.offset<2,h=s.halfWidth+.425;for(let u=a;u<=c;u++){const f=1-Fd((Math.abs(u*.5-o)-r)/3.6),d=u*4+(s.side===1?0:2);if(l){const p=s.side===1?1:1.9;this.path[d]=Math.max(this.path[d],p+(s.offset+h-p)*f)}else{const p=s.side===1?3.29:3.99;this.path[d+1]=Math.min(this.path[d+1],p+(s.offset-h-p)*f)}}}}}class Ex{cells=Array.from({length:12},()=>new Sx);block(t){const e=this.cells[(t%12+12)%12];return e.index!==t&&e.place(t),e}offset(t,e,n){const s=Math.floor(t/Nn),r=this.block(s);if(!r.routed){for(let d=0;d<r.path.length;d+=4)r.path[d]=1,r.path[d+1]=3.29,r.path[d+2]=1.9,r.path[d+3]=3.99;for(let d=s-1;d<=s+1;d++)r.avoid(this.block(d));r.routed=!0}const o=(t-s*Nn)*2,a=Math.min(Cl-2,Math.floor(o)),c=o-a,l=a*4+(e>=3?2:0),h=r.path[l]*(1-c)+r.path[l+4]*c,u=r.path[l+1]*(1-c)+r.path[l+5]*c;if(e<=2){const d=Math.max(0,u-h-1.49);return e===0?h+d*.53*(1-n):h+.745*e+d*(.07+.85*n)}const f=Math.max(0,u-h-.84);return e===3?h+f*(.47-.39*n):u-f*(.48-.39*n)}}const Pa=[{lane:0,gap:44,speed:-2.69,start:21},{lane:1,gap:27,speed:1.25,start:12},{lane:3,gap:26,speed:-1.41,start:14},{lane:4,gap:31,speed:1.28,start:23}];function Rd(i,t,e){return i.start+i.speed*e+i.gap*t+Ja(246+16*t+i.lane)*5-2.5}function Bx(i,t,e){const n=Math.round((t-i.start-i.speed*e)/i.gap),s=Math.abs(t-Rd(i,n,e));return 1-Fd((s-1.7)/5.6)}const Cx={low:{end:53,detail:12,hz:20},medium:{end:82,detail:19,hz:30},high:{end:104,detail:27,hz:50}},Mo=48,Tx=new Wt,Qe=new be,lo=new Kt,ki=new T;function Dx(){const i=new hi(.48,.39,1,6,1),t=new ti(i,new bi,Mo*Do);return t.frustumCulled=!1,t.instanceMatrix.setUsage(We),t.count=0,t}function b0(i){i.visible=i.count>0;const t=i.instanceMatrix;t.clearUpdateRanges(),t.addUpdateRange(0,i.count*16),t.needsUpdate=!0;const e=i.instanceColor;e&&(e.clearUpdateRanges(),e.addUpdateRange(0,i.count*3),e.needsUpdate=!0)}class Px{root=new Jn;actors=new Map;paths=new Ex;spare=Array.from({length:Mo},()=>new _x);near=wx(Mo*Do);far=Dx();contacts;time=0;distance=0;end=0;level=0;detail=0;hz=0;incident;stopped=new Map;bystanders=Array.from({length:Mo},()=>({}));constructor(t){this.contacts=new ti(new je().rotateX(-Math.PI/2),new an({map:t,transparent:!0,depthWrite:!1,opacity:.82}),Mo*4),this.contacts.frustumCulled=!1,this.contacts.instanceMatrix.setUsage(We),this.root.add(this.near,this.far,this.contacts)}animate(t,e,n,s,r,o){this.incident=o,!o&&(t>0||r)&&this.stopped.clear();const a=Cx[s];this.time+=t,this.distance=e,this.level=qn(e),this.end=Math.min(a.end,n-.5,r?72:1/0),this.detail=a.detail,this.hz=r?Math.min(24,a.hz):a.hz,this.near.count=this.far.count=this.contacts.count=0;for(const[l,h]of this.actors)h.station<e-7||h.station>e+this.end+1?(this.actors.delete(l),this.spare.push(h)):h.visible=!1;for(let l=0;l<Pa.length;l++)this.flow(Pa[l],Pa[l^1]);for(let l=Math.floor((e-7)/Nn);l<=(e+this.end)/Nn;l++){const h=this.paths.block(l);for(let u=0;u<h.count;u++){const f=h.props[u];switch(f.kind){case"sit":case"fish":case"view":case"talk":case"phone":this.actor(f.index,f.kind,f.station,fs(f.station,f.side)+f.offset*f.side,f.yaw)}}}for(const[l,h]of this.actors)h.visible||(this.actors.delete(l),this.spare.push(h));const c=this.near.geometry.attributes.shape;c.clearUpdateRanges(),c.addUpdateRange(0,this.near.count),c.needsUpdate=!0,b0(this.near),b0(this.far),b0(this.contacts)}fallBoxes(t,e){let n=0;for(const s of this.actors.values()){const r=this.distance-s.station;if(Math.abs(r-e.z)>6||Math.abs(s.x-e.x)>5)continue;const o=this.bystanders[n++];o.bystander=!0,o.x=s.x,o.z=r,o.yaw=s.yaw,o.height=(s.activity==="sit"?1.36:1.83)*s.scale+.18,o.halfWidth=.34,o.halfDepth=s.activity==="sit"?.57:.35,t.push(o)}}pathX(t,e,n,s){const r=t<3?1:-1;return fs(e,r)+r*this.paths.offset(e,t,Bx(s,e,n))}flow(t,e){const{lane:n,gap:s,speed:r,start:o}=t,a=o+r*this.time,c=Math.floor((this.distance-12-a)/s),l=(this.distance+this.end-a+4)/s;for(let h=c;h<=l;h++){const u=h*16+n,f=Rd(t,h,this.time),d=n===1&&h%3!==2;for(let p=0;p<=(d?1:0);p++){const g=u+p,A=this.stopped.get(g);if(A&&!this.incident){this.actor(g,A.activity,A.station,A.x,A.yaw);continue}const m=A??(this.incident&&this.actors.get(g));if(m&&this.incident){const _=this.incident.x-m.x,E=this.incident.z+m.station-this.distance;if(A||_*_+E*E<2.45**2){const w=Math.atan2(_,E)-m.yaw,y=m.yaw+.12*Math.atan2(Math.sin(w),Math.cos(w));A?A.yaw=y:this.stopped.set(g,{x:m.x,station:m.station,yaw:y,activity:m.activity}),this.actor(g,m.activity,m.station,m.x,y);continue}}const v=f+.127*p;if(v<this.distance-5||v>this.distance+this.end)continue;const M=this.pathX(n+p,v,this.time,e),x=this.pathX(n+p,v+.15*r,this.time+.15,e),S=Math.atan2(x-M,-.15*r);this.actor(u+p,d?"couple":n===0?"run":"walk",v,M,S,Math.abs(r))}}}actor(t,e,n,s,r,o=0){const a=n-this.distance;if(a<-5||a>this.end)return;let c=this.actors.get(t);if(!c){if(c=this.spare.pop(),!c)return;c.assign(t,e),this.actors.set(t,c)}const l=qn(n)-this.level+.18,h=a<this.detail,u=h?1/this.hz:a<55?.113:.214;if(c.station=n,c.x=s,c.yaw=r,c.visible=!0,c.dog){const d=(this.time+Math.abs(t)*.63)%8,g=1.74-1.28*Math.min(.63,d)+.8064*Math.min(1,Math.max(0,(d-.63)/1.2)),A=n+g,m=this.pathX(4,A,this.time,Pa[2])-s;c.dogMode=o?d<.19?"wait":d<.63?"sniff":"walk":"wait",c.dogX=(m*Math.cos(r)+g*Math.sin(r)-.24)/c.scale,c.dogZ=(m*Math.sin(r)-g*Math.cos(r))/c.scale}(c.detailed!==h||this.time-c.lastUpdate>=u-1e-5)&&c.pose(this.time,o,qe(n),h),Qe.position.set(s,l,-a),Qe.rotation.set(0,r,0),Qe.scale.setScalar(c.scale),Qe.updateMatrix();const f=h?this.near:this.far;for(let d=0;d<c.count;d++)lo.multiplyMatrices(Qe.matrix,c.parts[d]),f.setMatrixAt(f.count,lo),h&&f.geometry.attributes.shape.setX(f.count,c.shapes[d]),f.setColorAt(f.count++,Tx.setHex(c.colors[d]));if(a<57&&(lo.copy(Qe.matrix),Qe.position.set(s+.093,l+.013,-a-.06),Qe.rotation.set(Math.atan(qe(n)),0,0),Qe.scale.set(1.27,1,.99),Qe.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,Qe.matrix),c.dog&&(ki.set(c.dogX,0,c.dogZ).applyMatrix4(lo),Qe.position.set(ki.x,qn(this.distance-ki.z)-this.level+.194,ki.z),Qe.rotation.set(Math.atan(qe(this.distance-ki.z)),r,0),Qe.scale.set(.64*c.dogScale,1,1.06*c.dogScale),Qe.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,Qe.matrix)),h))for(const d of c.shoes){ki.copy(d).applyMatrix4(lo);const p=Math.max(.12,1-2.3*d.y);Qe.position.set(ki.x,qn(this.distance-ki.z)-this.level+.19,ki.z),Qe.scale.set(.43*p,1,.55*p),Qe.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,Qe.matrix)}}}const wr=5;class Fx{count={value:0};centers=new Float32Array(2*wr);axes=new Float32Array(4*wr);set(t){this.count.value=0;for(const e of t){if(this.count.value===wr)break;if(!(e.halfWidth>0&&e.halfDepth>0))continue;const n=this.count.value++,s=Math.cos(e.yaw),r=Math.sin(e.yaw);this.centers[2*n]=e.x,this.centers[2*n+1]=e.z,this.axes[4*n]=s/e.halfWidth,this.axes[4*n+1]=-r/e.halfWidth,this.axes[4*n+2]=r/e.halfDepth,this.axes[4*n+3]=s/e.halfDepth}}attach(t){t.uniforms.openingCount=this.count,t.uniforms.openingCenters={value:this.centers},t.uniforms.openingAxes={value:this.axes},t.vertexShader=`varying vec2 roadXZ;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadXZ=position.xz;`),t.fragmentShader=`
      varying vec2 roadXZ;
      uniform int openingCount;
      uniform vec2 openingCenters[${wr}];
      uniform vec4 openingAxes[${wr}];
      `+t.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        for(int i=0;i<${wr};i++){
          if(i>=openingCount)break;
          vec2 d=roadXZ-openingCenters[i];
          vec4 axes=openingAxes[i];
          vec2 p=vec2(dot(d,axes.xy),dot(d,axes.zw));
          if(dot(p,p)<1.)discard;
        }
      `)}}const Rx=["asphalt","facade","foliage","bosphorus"],Hs={};async function Ix(){const i=new qm;await Promise.all(Rx.map(async t=>{const e="textures/"+t+".webp",n=await i.loadAsync(window.gameAsset?.(e)??"/"+e);Hs[t]=n,n.colorSpace=_n,n.anisotropy=t==="asphalt"?4:2,t==="asphalt"&&(n.wrapT=js),t==="bosphorus"&&(n.wrapS=nc)}))}class Br extends ti{frame;pose=new be;tint=new Wt;constructor(t,e,n,s){super(e,n,s),this.frustumCulled=!1,this.instanceMatrix.setUsage(We),this.count=0,t.add(this)}put(t,e,n,s,r,o,a,c=0,l=0,h=0){const u=this.pose;u.position.set(t,e,n),u.scale.set(s,r,o),u.rotation.set(c,l,h),u.updateMatrix(),this.frame&&u.matrix.premultiply(this.frame),this.setMatrixAt(this.count,u.matrix),this.setColorAt(this.count++,this.tint.setHex(a))}flush(){this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.needsUpdate=!0)}}class _0 extends Br{tiles;constructor(t,e,n,s){super(t,e,n,s),this.tiles=new Wr(new Float32Array(4*s),4),e.setAttribute("tile",this.tiles),n.onBeforeCompile=r=>{r.vertexShader=`attribute vec4 tile;
`+r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * tile.zw + tile.xy;`)}}select(t,e,n,s){this.tiles.setXYZW(this.count,t,e,n,s)}flush(){this.tiles.needsUpdate=!0,super.flush()}}const Tl=i=>i<1?4:3+Math.floor(Vn(i,2)*5),wo=18,Cr=120;class Lx extends Ye{mask=new Fx;constructor(t){const e=new je(15,240,16,Cr);e.rotateX(-Math.PI/2).translate(0,0,-110);const n=new bi({map:Hs.asphalt,vertexColors:!0}),s=tx();n.onBeforeCompile=o=>{this.mask.attach(o),ux(o,t,Hs.bosphorus),o.uniforms.aggregate={value:s},o.fragmentShader=`uniform sampler2D aggregate;
`+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= 0.37 + texture2D(aggregate,vMapUv*vec2(6.,12.)).r*1.26;`)},super(e,n);const{uv:r}=e.attributes;for(let o=0;o<r.count;o++)r.setY(o,r.getY(o)*8);e.setAttribute("color",new Ee(new Float32Array(3*r.count),3)),this.frustumCulled=!1}update(t,e){const{position:n,color:s}=this.geometry.attributes;for(let r=0;r<n.count;r+=17){const o=n.getZ(r),a=e(o),c=t-o,l=he(c),h=Hi(c),u=(c-6-8)/wo+.5,f=Math.floor(u),d=Math.min(1,Math.max(0,(u-f-.8)*5)),p=-13.8+(Tl(f)*(1-d)+Tl(f+1)*d+1)*2.47;for(let g=0;g<=16;g++){const A=(g/8-1)*h;n.setXY(r+g,A+l,a);const m=Math.min(1,Math.max(0,.67+(p-A)*.62));s.setXYZ(r+g,1-.49*m,1-.42*m,1-.31*m)}}n.needsUpdate=s.needsUpdate=!0,this.material.map.offset.y=t%30/30}}const ho=[[0,-.5,0],[0,.14,6],[.035,.18,9],[.29,.18,32],[6.72,.18,512]];class Ux extends Ye{constructor(t){const e=new Be,n=(Cr+1)*10;e.setAttribute("position",new Ee(new Float32Array(n*3),3));const s=new Ee(new Float32Array(n*2),2),r=new Ee(new Float32Array(n*3),3),o=new Ee(new Float32Array(n),1),a=[];for(let c=0;c<=Cr;c++)for(let l=0;l<2;l++)for(let h=0;h<5;h++){const u=c*10+l*5+h,f=ho[h][2];o.setX(u,l?h===4?Nr+.27:ho[h][0]:-ho[h][0]),s.setXY(u,(h===4&&l?361:f)/512,(Cr-c)*2/6),r.setXYZ(u,h<2?l?-1:1:0,h<2?.08:1,0),c<Cr&&h<4&&(l?a.push(u,u+10,u+1,u+10,u+11,u+1):a.push(u,u+1,u+10,u+10,u+1,u+11))}e.setAttribute("normal",r),e.setAttribute("lateral",o),e.setAttribute("uv",s),e.setIndex(a),super(e,new bi({map:ex(),side:Je})),this.material.onBeforeCompile=c=>{Object.assign(c.uniforms,t.uniforms),c.vertexShader=`attribute float lateral; varying vec2 walk;
`+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        walk=vec2(lateral,position.z);
      `),c.fragmentShader=Ms+`varying vec2 walk;
`+c.fragmentShader.replace("#include <emissivemap_fragment>",`
        if(weather.x>.001){
          float dz=mod(motion.z-walk.y-(walk.x>0.?28.:12.)+18.,36.)-18.;
          float offset=walk.x>0.?walk.x-3.83:walk.x+.58;
          float nearLamp=max(0.,1.-dz*dz*.024-offset*offset*.037);
          float store=smoothstep(2.,5.8,-walk.x);
          totalEmissiveRadiance+=weather.x*diffuseColor.rgb*vec3(.65,.345,.125)
            *(.76*store+nearLamp*nearLamp);
        }
      `)},this.frustumCulled=!1}update(t,e){const{position:n}=this.geometry.attributes;for(let s=0;s<=Cr;s++){const r=s*2-230,o=e(r),a=t-r,c=he(a),l=Hi(a);for(let h=0;h<2;h++){const u=h?1:-1;for(let f=0;f<5;f++){const d=f===4&&h?Nr+.27:ho[f][0];n.setXYZ(s*10+h*5+f,c+u*(l+d),o+ho[f][1],r)}}}n.needsUpdate=!0,this.material.map.offset.y=t%6/6}}const fu=[15784386,14997187,15122346,16775403,14210252,14729368,15130330],fo=6449514,nn=4015688;class Nx{root=new Jn;air=new fx;road=new Lx(this.air);pavement=new Ux(this.air);skyline=Ax(Hs.bosphorus,this.air);harbour=new Mx(this.air);lights=new gx(this.root,this.air);shadow=lh();people=new Px(this.shadow);box=new Br(this.root,new yi,new bi,1700);poles=new Br(this.root,new hi(.73,1,1,8),new bi,140);trees=new _0(this.root,new je,new an({map:Hs.foliage,side:Je,alphaTest:.38}),90);shade=new _0(this.root,new je,new an({map:Hs.foliage,transparent:!0,depthWrite:!1,opacity:.34,side:Je}),30);contact=new Br(this.root,new je().rotateX(-Math.PI/2),new an({map:this.shadow,transparent:!0,depthWrite:!1,opacity:.72}),110);fronts=new _0(this.root,new yi,new bi({map:Hs.facade,emissive:1053206}),100);rail=new Br(this.root,new je().rotateY(-Math.PI/2),new an({map:ix(),side:Je,alphaTest:.44}),64);signs=new Br(this.root,new je,new an({map:sx()}),8);batches=[this.box,this.poles,this.trees,this.shade,this.fronts,this.signs,this.contact,this.rail];frame=new Kt;distance=0;range=0;level=0;height=t=>qn(this.distance-t)-this.level;constructor(){this.skyline.add(this.harbour.mesh),this.root.add(this.road,this.pavement,this.skyline,this.people.root,this.air.rain);for(const o of[this.road,this.pavement,this.box,this.poles,this.trees,this.fronts,this.rail])o.userData.blur=!0;const t=this.trees.material,e=t.onBeforeCompile;t.onBeforeCompile=(o,a)=>{e.call(t,o,a),Object.assign(o.uniforms,this.air.uniforms),o.vertexShader=Ms+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float phase=motion.x*1.58+instanceMatrix[3].x*.91;
        transformed.x+=uv.y*uv.y*(.008+.012*weather.z)
          *(sin(phase+uv.y*3.)+.35*sin(phase*2.3+uv.x*5.));
      `)};const n=this.fronts.material,s=n.onBeforeCompile,r=nx();n.onBeforeCompile=(o,a)=>{s.call(n,o,a),Object.assign(o.uniforms,this.air.uniforms,{interiors:{value:r}}),o.vertexShader=`varying float house;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        house=instanceColor.x*53.+instanceColor.z*17.+instanceMatrix[1].y;
      `),o.fragmentShader=Ms+`varying float house; uniform sampler2D interiors;
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`
          if(weather.x>.001){
            vec2 cell=vMapUv*vec2(2.,8.);
            bool shop=cell.x>=1. && cell.y<4.;
            float bays=cell.x>=1.?5.:4.;
            float bay=floor(fract(cell.x)*bays);
            float lit=fract(sin(house+bay*42.1+floor(cell.y)*6.7)*4375.7);
            vec3 glow=texture2D(interiors,vMapUv).rgb;
            float emission=shop?.72:step(.51,lit)*(.38+.41*lit);
            totalEmissiveRadiance+=weather.x*emission*glow;
            if(shop && fract(cell.y)>.74)totalEmissiveRadiance+=weather.x*.66*diffuseColor.rgb;
          }
        `)}}bindLights(t,e,n,s){this.air.bind(t,e,n,s)}weather(t,e,n,s=e){this.air.set(t,e,n,s),this.trees.material.color.setRGB((1-.82*t)*(1-.16*n),(1-.79*t)*(1-.13*n),(1-.68*t)*(1-.1*n)),this.rail.material.color.setScalar(1-.74*t),this.signs.material.color.setScalar(1-.55*t),this.shade.material.opacity=.34-.27*Math.max(t,n),this.pavement.material.color.setScalar(1-e*.28)}setShadowReceiver(){this.road.receiveShadow=!0}cutouts(t){this.road.mask.set(t)}animate(t,e,n,s){this.air.tick(t,this.distance,e),this.harbour.update(),this.people.animate(t,this.distance,this.range,e,n,s)}bystanders(t,e){this.people.fallBoxes(t,e)}crashFixtures(t,e){for(let n=Math.floor((t-10)/Nn);n<=Math.floor((t+48)/Nn);n++){const s=this.people.paths.block(n);for(let r=0;r<s.count;r++){const o=s.props[r],a=o.kind;if(a==="sit"||a==="view"||a==="fish"||a==="talk"||a==="phone"||a==="rail")continue;const c=a==="tree"||a==="lamp"||a==="light"||a==="sign",l=a==="tree"?.19:c?.095:o.halfWidth;e.push({x:fs(o.station,o.side)+o.offset*o.side,z:t-o.station,halfWidth:l,halfDepth:c?l:o.halfDepth,yaw:o.yaw,height:c?4:a==="bucket"?.48:1.14})}}for(let n=-9;n<49;n+=3){const s=t+n;e.push({x:fs(s,1)+Nr,z:-n,halfWidth:.09,halfDepth:1.56,height:1.3,yaw:qs(s)})}}update(t,e){this.distance=t,this.range=e,this.level=qn(t),this.road.update(t,this.height),this.pavement.update(t,this.height),this.skyline.position.x=he(t)+Math.sin(t/240)*9*Qo,this.skyline.position.y=(58-this.level*.75)*Qo,this.lights.begin();for(const n of this.batches)n.count=0,n.frame=void 0;for(let n=Math.floor((t-8)/4);n<=(t+e+4)/4;n++)this.railing(n);for(const n of this.batches)n.frame=this.frame;for(let n=Math.floor((t-16)/wo);n<(t+e+12)/wo;n++){const s=n*wo+6;this.building(n,s,t-s)}for(let n=Math.floor((t-12)/Nn);n<=(t+e+7)/Nn;n++){const s=this.people.paths.block(n);for(let r=0;r<s.count;r++)this.fixture(s.props[r])}for(const n of this.batches)n.flush();this.lights.flush()}orient(t,e,n){this.frame.makeRotationY(n);const s=this.frame.elements;this.frame.setPosition(t-t*s[0]-e*s[8],0,e-t*s[2]-e*s[10])}fixture(t){const e=t.station,n=this.distance-e;if(n>12||n<-this.range-7||t.kind==="rail"||t.kind==="bucket"||t.kind==="sit"||t.kind==="fish"||t.kind==="view"||t.kind==="talk"||t.kind==="phone")return;const s=fs(e,t.side)+t.side*t.offset;switch(this.orient(s,n,t.yaw),t.kind){case"tree":return this.tree(t.index,t.side,e,s);case"lamp":return this.lamp(t.side,e,s);case"light":return this.promenadeLight(e,s);case"bench":n>-111&&this.bench(e,s);return;case"bin":n>-65&&this.bin(e,s);return;case"sign":{const r=this.height(n);this.poles.put(s,r+3.8,n,.14,7.6,.14,fo),this.box.put(s+1.62,r+6.9,n,3.5,.13,.15,fo),this.box.put(s+2.9,r+6.9,n,4.85,1.86,.13,nn),this.signs.put(s+2.9,r+6.9,n+.072,4.8,1.8,1,16777215)}}}railing(t){const e=t*4,n=this.distance-e,s=fs(e-2,1)+Nr,r=fs(e+2,1)+Nr,o=this.height(n+2),a=this.height(n-2),c=(s+r)*.5,l=(o+a)*.5,h=Math.hypot(4,s-r,a-o)+.015,u=Math.atan((a-o)*.25),f=Math.atan2(s-r,Math.hypot(4,a-o)),d=this.box;d.put(c,l+.25,n,.36,.21,h,11511191,u,f),d.put(c,l+1.24,n,.093,.076,h,nn,u,f),d.put(c,l+.4,n,.066,.06,h,nn,u,f),d.put(s,o+.82,n+2,.108,.99,.115,nn,0,f),n>-82&&(d.put(s,o+1.31,n+2,.142,.041,.148,11178866,0,f),this.rail.put(c,l+.825,n,1,.85,h,15790320,u,f))}bench(t,e){const n=this.distance-t,s=this.height(n),r=Math.atan(qe(t));this.contact.put(e,s+.193,n,1.8,1,3.3,3487277,r);for(const o of[-.77,.77])this.box.put(e,s+.39,n+o,.5,.46,.085,nn,r),this.box.put(e-.2,s+.78,n+o,.06,.68,.07,nn,r),this.box.put(e,s+.88,n+o,.45,.047,.065,nn,r),this.box.put(e+.18,s+.74,n+o,.055,.24,.06,nn,r);for(let o=0;o<3;o++)this.box.put(e-.18+o*.17,s+.635,n,.149,.061,2.13,9855039,r),this.box.put(e-.16,s+.78+o*.115,n,.07,.094,2.13,9657404,r)}bin(t,e){const n=this.distance-t,s=this.height(n);this.contact.put(e,s+.196,n,1.22,1,1.22,3487277,Math.atan(qe(t))),this.poles.put(e,s+.593,n,.248,.807,.248,nn,Math.PI),this.poles.put(e,s+1.006,n,.239,.114,.239,2435367),this.poles.put(e,s+1.084,n,.268,.091,.268,5661028);for(let r=0;r<8;r++){const o=r*Math.PI*.25;this.box.put(e+.218*Math.sin(o),s+.586,n+.218*Math.cos(o),.121,.584,.026,8541244,0,o)}}promenadeLight(t,e){const n=this.distance-t,s=this.height(n);this.lights.bulb(e,s+4.11,n+.25,1,this.frame),this.poles.put(e,s+2.04,n,.079,3.72,.079,nn),this.poles.put(e,s+.58,n,.14,.8,.14,nn),this.poles.put(e,s+3.91,n,.22,.11,.22,nn,Math.PI),this.poles.put(e,s+4.11,n,.205,.34,.205,16116950,Math.PI),this.poles.put(e,s+4.36,n,.286,.173,.286,nn);for(const r of[-1,1])this.box.put(e+.166*r,s+4.12,n,.023,.39,.025,nn)}building(t,e,n){const s=this.box,r=this.height(n),o=Tl(t),a=Math.floor(Vn(t,3)*3),c=Math.floor(Vn(t,10)*4),l=fu[Math.floor(Vn(t)*fu.length)],h=fs(e,-1)-5.68-Vn(t,1)*.91,u=qs(e);this.orient(h,n,u);const f=wo/Math.cos(u)-.25-(t%6===3?2.65:0),d=3.02,p=r+3.68,g=p+d*o;this.fronts.select(.5,(3-c)*.125,.5,.125),this.fronts.put(h-6.4,r+1.38,n,12.8,4.6,f,15064791);for(let m=0;m<o;m+=4){const v=Math.min(o-m,4);this.fronts.select(a%2*.5,a<2?.5:0,.5,.125*v),this.fronts.put(h-6.5,p+d*(m+.5*v),n,13,d*v,f,l)}if(s.put(h-6.45,g,n,13.53,.3,f+.19,11642007),s.put(h-6.54,g+.38,n,12.97,.63,f-.3,a===2?9473154:9984318),s.put(h-6.8,g+1.08,n+1,5.9,1.32,5.2,10852484),s.put(h-6.4,r-1,n,12.8,1.1,f,9405556),n<-92)return;const A=[8469805,4739146,8468022,5785396][c];s.put(h+.37,p-.12,n,1.36,.19,f+.11,12694949);for(const m of[-1,1]){const v=n+m*f*.242;s.put(h+.62,r+2.55,v,1.37,.112,f*.45,A,0,0,-.19),s.put(h+1.27,r+2.36,v,.09,.17,f*.45,A),s.put(h+.115,r+1.65,n+m*f*.477,.31,3.67,.49,13813949)}if(!(n<-59))for(let m=0;m<o;m++){const v=p+d*m;if(a===1&&m%2===0)continue;const M=n+(t%2?-1:1)*(a===2?3.9:5.2),x=a===2?6.9:4.55;s.put(h+.5,v,M,1.19,.18,x,14341321),s.put(h+1.06,v+.61,M,.056,.9,x-.08,a===2?6780792:5595238),s.put(h+1.06,v+1.1,M,.08,.07,x,nn);for(const S of[-1,1])s.put(h+.51,v+.58,M+S*(x/2-.05),1.08,.98,.08,10853778);m%3===1&&(s.put(h+.2,v+2,n+.13,.39,.65,.93,13420219),s.put(h+.42,v+2,n+.09,.04,.49,.59,7368038)),a===0&&m===2&&(s.put(h+.94,v+1.23,M+1,.28,.21,1.32,9520434),s.put(h+.95,v+1.45,M+1,.33,.24,1.23,5595460))}}tree(t,e,n,s){const r=this.distance-n,o=this.height(r)+.18,a=Math.atan(qe(n)),c=(e<0?6.1:5.3)+Vn(t,6)*3.25,l=c*(.71+Vn(t,7)*.42),h=Vn(t,12)>.52?.5:0,u=e<0&&t%2===0?l*.78:l;if(this.contact.put(s,o+.013,r,2.74,1,3,4539960,a),this.box.put(s,o+.011,r,1.08,.018,1.33,6051400,a),this.trees.select(h,0,.5,1),this.trees.put(s,o+c*.5,r,u,c,1,e<0?14539988:16775397,0,-e*.33),r>-78&&(this.trees.select(h,0,.5,1),this.trees.put(s,o+c*.5,r,u*.89,c,1,13421252,0,e*1.17)),e<0&&r>-56){this.shade.select(h,0,.5,1);const f=r-c*.25;this.shade.put(s+c*.41,this.height(f)+.028,f,l*.88,c*.96,1,2698552,-Math.PI/2+Math.atan(qe(this.distance-f)),0,-1.023)}}lamp(t,e,n){const s=this.distance-e,r=this.height(s);if(this.contact.put(n,r+.193,s,1.28,1,1.24,4409685,Math.atan(qe(e))),this.poles.put(n,r+4.03,s,.102,7.88,.102,fo),this.poles.put(n,r+.68,s,.171,1.03,.171,4606027),this.box.put(n,r+.29,s,.38,.22,.38,7499881),this.poles.put(n-t*.3,r+8.32,s,.064,1.06,.064,fo,0,0,t*.74),this.poles.put(n-t*1.04,r+8.77,s,.055,.99,.055,fo,0,0,t*1.32),this.box.put(n-t*1.91,r+8.89,s,1.04,.146,.46,5396832),this.box.put(n-t*1.92,r+8.79,s,.83,.071,.35,14473161),this.lights.bulb(n-t*1.92,r+8.71,s+.18,0,this.frame),t<0){const o=Math.floor(e/Nn);if(o%2===0&&(this.box.put(n+.39,r+6.02,s,.8,.052,.06,nn),this.box.put(n+.75,r+6.02,s,.058,1.33,.058,nn),this.lights.banner(n+.75,r+6.02,s,this.frame)),o%3===0){this.box.put(n+.61,r+3.57,s,1.26,.077,.088,nn),this.box.put(n+1.18,r+3.57,s,.41,1.06,.26,2107691);for(let a=0;a<3;a++){const c=r+3.89-a*.32;this.poles.put(n+1.18,c,s+.15,.145,.165,.145,1054747,Math.PI/2),this.lights.bulb(n+1.18,c,s+.244,2+a,this.frame)}}}}}const mn={x:.872,z:-.89,length:1.085,thickness:.108,height:1.395};function kx(i,t){const e=i.doorAngle??0,n=(e<0?-1:1)*mn.x,s=Math.sin(i.yaw),r=Math.cos(i.yaw),o=i.x+n*r+mn.z*s,a=i.z-n*s+mn.z*r;return t.yaw=i.yaw+e,t.halfDepth=mn.length/2,t.halfWidth=mn.thickness/2,t.height=mn.height,t.x=o+t.halfDepth*Math.sin(t.yaw),t.z=a+t.halfDepth*Math.cos(t.yaw),t.speed=t.vx=t.vz=0,t}const jn=[-1,1],Tt=2106151,En=1382169,Ge=10331562,Te=-1,Vi=-2,ci=-3,As=-4,ms=-5,Mc=-6,ac=-7,Ox=[0,16777215,1055524,10818077,5382179,5382179,15066590,16757552],Ie=(i,t,e)=>i+(t-i)*e;let Gx=class{constructor(t){this.vehicle=t}vehicle;pos=[];rgb=[];indices=[];surfaces=[];panes=[];hubs=[];hinges=[];doorSide=0;smooth=new Map;axle=0;radius=0;color=new Wt;face(t,...e){const n=this.pos.length/3,s=this.color.setHex(t<0?Ox[-t]:t);for(let r=0;r<e.length;++r){const o=e[r];this.pos.push(...o),this.rgb.push(s.r,s.g,s.b),this.surfaces.push(t<0?-t:0),this.panes.push(r===1||r===2?1:0,r>=2?1:0),this.hubs.push(this.radius,this.axle),this.hinges.push(this.doorSide)}for(let r=2;r<e.length;r++)this.indices.push(n,n+r-1,n+r)}curve(t,...e){const n=this.pos.length/3;this.face(t,...e),e.forEach((s,r)=>{let o=this.smooth.get(s);o||this.smooth.set(s,o=[]),o.push(n+r)})}window(t,e,n){const s=e===2?6:3;let r=[];for(let o=0;o<=2;o++){const a=o/2,c=[];for(let l=0;l<=s;l++){const h=l/s,u=t(h,a);u[e]+=(e===2?.036:.017)*n*16*h*(1-h)*a*(1-a),c.push(u),!(!o||!l)&&(this.curve(Vi,r[l-1],r[l],c[l],c[l-1]),this.panes.length-=8,this.panes.push((l-1)/s,a-.5,h,a-.5,h,a,(l-1)/s,a))}r=c}}box(t,e,n,s,r,o,a){const c=t-s/2,l=t+s/2,h=e-r/2,u=e+r/2,f=n-o/2,d=n+o/2;for(const p of[c,l])this.face(a,[p,h,f],[p,u,f],[p,u,d],[p,h,d]);for(const p of[h,u])this.face(a,[c,p,f],[c,p,d],[l,p,d],[l,p,f]);for(const p of[f,d])this.rect(a,c,h,l,u,p)}rect(t,e,n,s,r,o){this.face(t,[e,n,o],[s,n,o],[s,r,o],[e,r,o])}plate(t,e,n){if(this.rect(16119534,-.26,t-.056,.26,t+.056,e),!n)return;this.rect(1919930,-.26,t-.056,-.218,t+.056,e+.003);const s={sedan:"TSK012",suv:"STK210",van:"KTS120",truck:"TKS201",taxi:"TST210",minibus:"KSK020",bus:"SSK320",dolmus:"STS121",cargo:"TKT323",motorcycle:"KST303",delivery:"SKT213",fastback:"STT011",crossover:"KKS233"}[this.vehicle.type],r={3:[21,21,31],4:[28,4,31],T:[16,31,16],S:[29,21,23],K:[31,4,27],0:[31,17,31],1:[9,31,1],2:[23,21,29]},o=Array.from("34"+s,a=>r[a]);for(const[a,c]of o.entries()){const l=-.197+a*.051+(a>=2?.023:0)+(a>=5?.02:0);for(const[h,u]of c.entries())for(let f=0;f<5;f++){if(!(u&1<<f))continue;const d=f;for(;u&1<<f+1;)f++;this.rect(1712678,l+h*.012,t-.035+d*.014,l+(h+1)*.012,t-.035+(f+1)*.014,e+.004)}}}geometry(){const t=new Be;t.setAttribute("position",new re(this.pos,3)),t.setAttribute("color",new re(this.rgb,3)),t.setAttribute("surface",new re(this.surfaces,1)),t.setAttribute("pane",new re(this.panes,2)),t.setAttribute("hub",new re(this.hubs,2)),t.setAttribute("doorSide",new re(this.hinges,1)),t.setIndex(this.indices),t.computeVertexNormals();const e=t.getAttribute("normal"),n=new T,s=new T;for(const r of this.smooth.values())if(!(r.length<2)){n.set(0,0,0);for(const o of r)n.add(s.fromBufferAttribute(e,o));n.normalize();for(const o of r)e.setXYZ(o,n.x,n.y,n.z)}return t}};function zx(i,t,e,n,s){const r=e.type==="motorcycle",o=r?t*.078:(e.width/2+(e.type==="bus"?.027:s?-.012:.012))*t,a=s?20:8,c=e.wheel,h=e.type==="truck"||e.type==="van"||e.height>2,u=(f,d,p=0)=>[o+p*t,c+Math.cos(f)*c*d,n+Math.sin(f)*c*d];for(let f=0;f<a;f++){const d=f*2*Math.PI/a,p=(f+1)*2*Math.PI/a,g=u(d,1),A=u(p,1);if(i.face(En,g,A,u(p,1,r?-.078:-.235),u(d,1,r?-.078:-.235)),!s){i.face(En,g,A,[o,c,n]);continue}const m=u(d,.69,.006),v=u(p,.69,.006);i.face(2105896,g,A,v,m),i.radius=c,i.axle=n;const M=u(d,.612,.012),x=u(p,.612,.012);i.face(Ge,m,v,x,M),i.face(h?5461594:3159354,M,x,[o,c,n]);const S=h?.41:.168;if(i.face(h?8225927:4409675,u(d,S,.02),u(p,S,.02),[o+.026*t,c,n]),f%2===0){const _=h?2303014:f%4?8291462:13159630;i.face(_,u(d,S,.02),u(p,S,.02),u(p+.09,h?.553:.625,.016),u(d+.16,h?.553:.625,.016))}i.radius=i.axle=0}}function Qx(i,t,e,n,s){const r=t.width/2,o=t.length/2,a=t.type==="sedan"?.155:.215,c=t.height>1.9,l=t.type==="suv"||t.type==="crossover",h=t.wheel+.037,u=v=>r*(1-.139*Math.max(0,1-(o-Math.abs(v))/.39)**2),f=[-o,-o+.39,o-.39,o],d=e&&t.type==="sedan",p=mn.z,g=p+mn.length;if(e){f.push(-o+.13,o-.13,-o+.04,o-.04,0),d&&f.push(p,g);for(const v of s){f.push(v-h-.02,v+h+.02);for(let M=0;M<=8;M++)f.push(v+Math.cos(M*Math.PI/8)*h)}f.sort((v,M)=>v-M)}for(const v of jn){let M=[];for(const x of f){const S=v*u(x);let _=a;if(e)for(const C of s){const R=h**2-(C-x)**2;R>-1e-6&&(_=t.wheel+Math.sqrt(Math.max(0,R)))}const E=n-.22*Math.max(0,-x/o-.58)-(c?.16:0)*Math.max(0,-x/o-.82),w=[[S*.923,_,x],[S*.979,_+.05,x],[S*.999,E-.11,x],[S*.991,E-.066,x],[S*.97,E-.028,x],[S*.926,E,x],[S*.66,E+.023,x],[0,E+.034,x]];if(e){const C=Math.max(0,1-Math.abs(Math.abs(x)-o*.61)/.68);w.splice(2,0,[S*(.992+.012*C),Ie(_+.05,E-.11,.28),x],[S*(.994+.016*C),Ie(_+.05,E-.11,.72),x])}else w.splice(6,1),w.splice(3,2),w.splice(1,1);const y=Math.abs(x)===o,L=d&&M.length&&M[0][2]>=p&&x<=g;for(let C=1;C<w.length;C++){if(M.length){if(L&&C>w.length-3)continue;L&&C>1&&(i.doorSide=v),e&&C>1?i.curve(Te,M[C-1],M[C],w[C],w[C-1]):i.face(C===1&&e?Tt:Te,M[C-1],M[C],w[C],w[C-1]),i.doorSide=0}y&&C<w.length-1&&i.face(Te,[0,w[C-1][1],x],w[C-1],w[C],[0,w[C][1],x])}y&&i.face(Te,[0,w[w.length-2][1],x],w[w.length-2],w[w.length-1]),e&&M.length&&(_>a||M[0][1]>a)&&i.face(En,M[0],w[0],[S*.68,_,x],[M[0][0]*.68,M[0][1],M[0][2]]),M=w}if(d){const x=(p+g)/2;i.box(v*.7,a+.056,x,.36,.082,mn.length,Tt),i.box(v*.43,.45,x,.55,.2,.63,2368809),i.box(v*.43,.715,.045,.53,.68,.158,3158326),i.box(v*.43,1.108,.075,.285,.201,.123,Tt);for(const S of[p,g])i.box(v*.734,.558,S,.315,.705,.02,En);i.doorSide=v,i.box(v*.856,.565,x,.082,.7,mn.length,Tt),i.box(v*.81,.6,x,.05,.088,.51,3421752),i.box(v*.802,.745,x-.185,.024,.025,.143,Ge),i.box(v*.853,.34,g,.056,.085,.014,14954530),i.doorSide=0}}if(d){i.box(0,n-.07,-1.01,1.55,.251,.478,Tt),i.box(0,n-.047,-.768,1.45,.012,.015,Ge),i.box(0,.571,-.484,.255,.31,.915,3158840),i.box(0,.755,-.704,.281,.367,.168,Tt),i.rect(3492184,-.099,.764,.099,.892,-.616),i.box(-.43,.86,-.649,.097,.078,.262,En);const v=(M,x)=>[-.43+x*Math.cos(M),.86+x*Math.sin(M),-.55-.35*x*Math.sin(M)];for(let M=0;M<16;M++){const x=M*Math.PI/8,S=(M+1)*Math.PI/8;i.face(En,v(x,.144),v(x,.176),v(S,.176),v(S,.144)),(M===0||M===7||M===12)&&i.face(Tt,v(x,.158),v(S,.158),v(S,0),v(x-1,.04))}}if(i.box(0,a+.14,0,1.39*r,.256,t.length-.23,En),e)for(const v of s){const M=2*t.wheel+.05-a;i.box(0,a+.01+M/2,v,1.55*r,M,2*h+.08,En)}i.face(Tt,[-.702*r,a+.061,-o-.005],[-.602*r,a+.24,-o-.005],[.602*r,a+.24,-o-.005],[.702*r,a+.061,-o-.005]);const A=a+(c?.186:l?.143:.113);i.rect(Tt,-.832*r,a+.012,.832*r,A,o+.005),i.face(Tt,[-.43*r,n-.103,-o-.012],[.43*r,n-.103,-o-.012],[.36*r,n-.335,-o-.012],[-.36*r,n-.335,-o-.012]);const m=n-(c?.436:.307);if(e){i.rect(3686471,-.274,m-.07,.274,m+.072,o+.005),i.rect(6448234,-.64*r,A+.115,.64*r,A+.126,o+.005),i.box(0,A+.046,o+.015,1.67*r,.115,.054,c?Tt:Te),i.face(c?Tt:Te,[-.835*r,A+.1,o+.042],[.835*r,A+.1,o+.042],[.745*r,A+.172,o+.001],[-.745*r,A+.172,o+.001]),c&&i.rect(Tt,-.007,A+.112,.007,m-.061,o+.006),l&&i.rect(Ge,-.481,a+.028,.481,a+.074,o+.009);for(let v=0;v<4;v++){const M=n-.294+v*.052,x=(.352+.016*v)*r;i.rect(8095629,-x,M,x,M+.009,-o-.02)}i.rect(12435900,-.256,n-.302,.256,n-.194,-o-.026),i.rect(1647145,-.064,n-.195,.064,n-.114,-o-.03),i.face(Ge,[-.053,n-.124,-o-.032],[0,n-.184,-o-.032],[.053,n-.124,-o-.032])}i.plate(m,o+.012,e);for(const v of jn){const M=v*r,x=o+.012;if(i.face(5397089,[M*.427,n-.145,-o-.008],[M*.82,n-.117,-o-.008],[M*.815,n-.25,-o-.008],[M*.489,n-.239,-o-.008]),i.face(Mc,[M*.442,n-.148,-o-.012],[M*.815,n-.127,-o-.012],[M*.815,n-.169,-o-.012],[M*.458,n-.175,-o-.012]),c?(i.rect(ci,M*.704,n-.531,M*.83,n-.056,x),i.rect(15131097,M*.712,n-.357,M*.819,n-.277,x+.004)):l?(i.rect(ci,M*.345,n-.17,M*.827,n-.057,x),i.rect(ci,M*.681,n-.248,M*.827,n-.164,x)):i.face(ci,[M*.347,n-.055,x],[M*.83,n-.074,x],[M*.814,n-.216,x],[M*.405,n-.167,x]),e?i.rect(v<0?As:ms,M*(c?.708:.63),n-.18,M*.818,n-.11,x+.009):i.rect(v<0?As:ms,M*(c?.679:.57),n-.205,M*.828,n-.073,x+.032),!e)continue;i.rect(Ge,M*.513,n-.222,M*.585,n-.182,-o-.014),i.rect(Ge,M*.614,n-.222,M*.699,n-.182,-o-.014),i.rect(Tt,M*.67,a+.197,M*.827,a+.321,-o-.012),i.rect(12499893,M*.7,a+.218,M*.794,a+.235,-o-.015);for(const[_,E]of[[o,o-.13],[o-.13,o-.39]]){const w=v*(u(_)+.009),y=v*(u(E)+.009);i.face(ci,[w,n-.069,_],[y,n-.069,E],[y,n-.181,E],[w,n-.212,_]),i.face(6910070,[w,n-.144,-_],[y,n-.116,-E],[y,n-.18,-E],[w,n-.224,-_])}c||(i.face(14889766,[M*.369,n-.077,x+.008],[M*.812,n-.085,x+.008],[M*.812,n-.111,x+.008],[M*.389,n-.101,x+.008]),i.rect(15195340,M*.436,n-.156,M*.617,n-.125,x+.007),i.rect(6317674,M*.53,a+.028,M*.705,a+.089,x+.002),i.rect(Tt,M*.56,a+.037,M*.674,a+.08,x+.006),i.face(6448234,[M*.51,A+.157,x-.006],[M*.521,A+.157,x-.006],[M*.576,n-.163,x-.006],[M*.565,n-.163,x-.006])),i.rect(11868441,M*.574,A+.029,M*.787,A+.065,o+.049),i.box(M,a+.057,0,.031,.066,s[1]-s[0]-2*h-.12,Tt);const S=d?g:(c?-.327:l?-.037:.086)*o;for(const _ of[d?p:(c?-.46:-.388)*o,S,.401*o])i.box(M,(n+a)/2,_,.008,n-a-.11,.009,Tt);d&&(i.doorSide=v),i.box(M,n-.136,S-.16,.033,.039,.189,Ge),i.doorSide=0,i.box(M,n-.136,c?S+.16:.401*o-.16,.033,.039,.189,Ge),i.box(M,n-.156,-o*.478,.018,.027,.088,v<0?As:ms),d||i.box(M,a+.14,0,.019,.018,o*.775,l?Ge:Te)}e&&(i.rect(Ge,-.344*r,n-.163,.344*r,n-.14,o+.009),i.rect(3752783,-.067,n-.199,.067,n-.106,o+.016),i.face(Ge,[-.058,n-.13,o+.02],[0,n-.182,o+.02],[.058,n-.13,o+.02]))}function Vx(i,t,e,n){const s=t.width/2,r=t.length/2,o=t.height>1.9,a=t.type==="suv"||t.type==="crossover",c=t.type==="fastback",l=t.type==="crossover",h=(o?-.848:c?-.67:-.593)*r,u=(o?.958:a?.925:c?.938:.765)*r,f=(o?t.type==="minibus"?-.68:-.589:c?-.14:-.175)*r,d=(o?.918:l?.58:a?.782:c?.41:.354)*r,p=t.height-(t.type==="taxi"?.188:.065),g=n-.012,A=o?.845:a?.793:c?.692:.75;function m(E,w,y,L){function C(O,N,z,tt,K){i.face(K,E(O,z),E(N,z),E(N,tt),E(O,tt))}const R=y?.044:o?.093:.05,F=.083;C(0,1,0,F,Te),C(0,1,.922,1,Te),C(0,R,F,.922,Te),C(1-R,1,F,.922,Te);const I=(1-2*R)/w;for(let O=0;O<w;O++){const N=R+O*I,z=N+I,tt=e?.012:.008;if(C(N,N+tt,F,.922,Tt),e){const K=N+tt,at=z-tt;C(K,at,F,.108,y?Ge:Tt),C(K,at,.89,.922,Tt),i.window((lt,ut)=>E(Ie(K,at,lt),Ie(.108,.89,ut)),y?0:2,L)}else C(N+tt,z-tt,F,.922,Vi);C(z-tt,z,F,.922,Tt)}}const v=E=>s*Ie(.93,A,E),M=e&&t.type==="sedan";for(const E of jn){const w=(F,I)=>[E*v(I),Ie(g,p,I),Ie(Ie(h,f,I),Ie(u,d,I),F)];if(M){const F=mn.z+mn.length,I=(O,N)=>[E*v(N),Ie(g,p,N),Ie(Ie(mn.z,f+.057,N),F,O)];m((O,N)=>[E*v(N),Ie(g,p,N),Ie(w(0,N)[2],I(0,N)[2],O)],1,!0,E),i.doorSide=E,m(I,1,!0,E),i.doorSide=0,m((O,N)=>[E*v(N),Ie(g,p,N),Ie(F,w(1,N)[2],O)],1,!0,E)}else if(t.type==="cargo"||t.type==="delivery"){const F=t.type==="cargo"?.435:.325;if(m((I,O)=>w(I*F,O),1,!0,E),i.face(Te,w(F,0),w(1,0),w(1,1),w(F,1)),e)for(const I of[F,.94])i.face(Tt,w(I,0),w(I+.004,0),w(I+.004,.925),w(I,.925))}else m(w,t.type==="minibus"?5:o?4:a&&!l?3:2,!0,E);const y=(F,I)=>[(2*F-1)*v(I),Ie(g,p,I),E===1?Ie(u,d,I):Ie(h,f,I)];if(t.type==="delivery"&&E===1?(i.face(Te,y(0,0),y(1,0),y(1,1),y(0,1)),i.face(Tt,y(.497,0),y(.503,0),y(.503,1),y(.497,1))):m(y,E===1&&o?2:1,!1,E),E===1&&e&&(a||o)){const F=(I,O)=>{const N=y(I,O);return N[2]+=.021,N};i.face(Tt,F(.46,.108),F(.464,.15),F(.85,.128),F(.85,.096))}const L=E*s*A,C=p+.065;if(!e)continue;const R=M?mn.z+.12:Ie(h,u,.133);if(M&&(i.doorSide=E),i.box(E*s,n+.085,R,.217,.055,.096,Tt),i.box(E*(s+.098),n+.154,R,.208,o?.268:.109,.138,Tt),i.box(E*(s+.099),n+(o?.271:.196),R-.012,.193,.057,.126,Te),i.rect(7572897,E*(s+.012),n+(o?.043:.114),E*(s+.182),n+(o?.26:.19),R+.074),i.doorSide=0,a){i.box(L*.88,C+.016,(f+d)/2,.044,.037,d-f-.15,Tt);for(const F of[f+.14,d-.14])i.box(L*.88,C-.025,F,.044,.067,.106,Tt)}o&&(i.box(E*s*.954,n-.035,u-.159,.049,.075,.29,12856875),i.box(E*s,n-.227,r*.37,.022,.042,r*.8,Tt))}let x=[];const S=e?[-1,-.925,-.79,-.49,0,.49,.79,.925,1]:[-1,-.79,0,.79,1],_=e?[0,.048,.14,.5,.86,.952,1]:[0,.14,.86,1];for(const E of _){const w=Ie(f,d,E),y=Math.min(1,Math.min(E,1-E)*8)**.56,L=S.map(C=>[C*s*A,p+.065*y*(1-C*C)**.37,w]);if(x.length)for(let C=1;C<L.length;C++)i.curve(Te,x[C-1],L[C-1],L[C],x[C]);x=L}if(e&&!o){const E=Ie(f,d,.76);for(const w of jn)i.face(Tt,[0,p+.149,E+.067],[w*.041,p+.06,E-.093],[w*.042,p+.061,E+.095])}(a||o)&&i.box(0,p,d+.039,s*1.53,.052,.105,Te),e&&i.box(0,p-.016,d+.039,.36,.031,.12,ci)}function Hx(i,t,e){const n=t.length/2,s=t.width/2,r=t.height,o=-n+2.21;i.box(0,.668,0,1.6,.39,t.length-.18,Tt),i.box(0,.964,0,2*s-.142,.181,t.length-.124,Tt),i.box(0,1.912,-n+1,2*s-.18,1.839,2,Te),i.face(Te,[-s+.12,2.83,-n+.28],[s-.12,2.83,-n+.28],[s-.12,r-.04,o],[-s+.12,r-.04,o]),i.box(0,(r+1.066)/2,(n+o)/2,2*s,r-1.066,n-o,13290179),i.rect(Vi,-s+.18,1.824,s-.18,2.574,-n-.015),i.rect(Tt,-.651,1.08,.651,1.588,-n-.015),i.box(0,.544,n-.104,s*1.87,.168,.182,Ge),i.plate(.804,n-.031,e),i.rect(7107450,-.027,1.078,.027,r,n+.005);for(const a of jn){const c=a*s;if(i.box(c*.88,.815,n-.074,.265,.162,.165,ci),i.box(c*.91,1.21,-n-.009,.184,.159,.043,Mc),i.box(c*.95,2.173,-n+.817,.035,.728,1.248,Vi),i.face(Te,[c*.901,2.83,-n+.28],[c*.901,r-.04,o],[c*.901,2.83,o]),i.rect(7634562,.969*c,1.079,c,r,n+.009),i.rect(13907495,.406*c,1.165,.889*c,1.304,n+.012),i.rect(15975224,.43*c,1.202,.858*c,1.272,n+.016),i.rect(a<0?As:ms,c*(e?.89:.815),.749,c*.978,.879,n+(e?.018:.043)),!!e){i.rect(13185319,c*.79,r-.093,c*.964,r-.024,n+.008),i.box(c,3.499,(o+n)/2,.036,.063,n-o,10397092),i.box(c,1.271,(o+n)/2,.036,.038,n-o,12944177),i.box(c*.89,.712,-n+1.982,.226,.639,.135,Tt),i.box(c*.89,.538,n-.75,.238,.735,.073,En);for(const l of[o+.24,o+2,o+3.8,n-.24])i.box(c,1.12,l,.06,.065,.169,13074474);i.box(c,1.843,-n+.227,.342,.045,.064,Tt),i.box(c*1.09,2.052,-n+.227,.182,.448,.141,Tt),i.rect(7176590,c*1.042,1.907,c*1.143,2.243,-n+.305),i.box(c*.909,1.658,-n+1.39,.074,.057,.183,Tt),i.box(c*.922,1.552,-n+1.598,.043,1.127,.011,Tt),i.box(c*.67,2.313,n+.024,.053,r-1.17,.062,9542300),i.box(c*.695,1.674,n+.062,.305,.053,.062,Tt),i.box(c,1.138,(n+o)/2,.022,.095,n-o,Ge),i.box(c*.884,.658,.047,.085,.225,2.14,Ge);for(let l=0;l<7;l++)i.box(c*.97,1.273+l*.335,n+.02,.119,.054,.052,9673372),i.box(c,2.326,o+l*.882,.017,2.287,.025,13619924)}}}function Vo(i,t,e,n,s,r){const o={T:[16,31,16],A:[15,20,15],K:[31,4,27],S:[29,21,23],I:[17,31,17],B:[31,21,10],D:[31,17,14],1:[9,31,1],2:[23,21,29],3:[21,21,31],4:[28,4,31]},a=-s*(t.length*4-1)*.5;for(let c=0;c<t.length;c++)for(let l=0;l<3;l++)for(let h=0;h<5;h++){if(!(o[t[c]][l]&1<<h))continue;const u=a+(c*4+l)*s;i.rect(r,u,e+s*(h-2.5),u+s,e+s*(h-1.5),n)}}function Wx(i,t,e){const n=t.width*.5,s=t.length*.5,r=[[-s,.92],[-s+.1,.975],[-s+.32,1],[s-.22,1],[s-.055,.964],[s,.913]],o=[[.89,.19],[.99,.25],[1,.47],[1,1.15],[.996,2.66],[.98,2.96],[.923,3.055],[.74,3.11],[0,3.135]];for(const a of jn){let c=[];for(const[h,u]of r){const f=o.map(([d,p])=>[n*d*a*u,p,h]);for(let d=1;d<f.length;d++){const p=d===1||d===4?Tt:d>5?14803415:Te;c.length&&i.curve(p,c[d-1],c[d],f[d],f[d-1]),Math.abs(h)===s&&i.face(p,[0,f[d-1][1],h],f[d-1],f[d],[0,f[d][1],h])}c=f}const l=n*a;for(let h=0;h<8;h++){const u=-s+.38+h*1.24,f=a>0&&(h===0||h===4||h===7),d=l+a*.007;if(i.face(Vi,[d,1.19,u],[d,1.19,u+1.177],[d,2.586,u+1.177],[d,2.586,u]),f){i.box(d,1.373,u+.59,.035,2.33,1.18,Tt);for(const p of[.3,.87])i.box(d+a*.02,1.54,u+p,.018,1.75,.48,Vi)}else e&&(i.box(d,2.27,u+.59,.022,.032,1.19,Tt),i.box(d,.86,u+.59,.018,.062,1.25,5066834))}i.rect(ci,l*.73,.565,l*.87,1.13,s+.012),i.rect(a<0?As:ms,l*.725,.84,l*.878,.974,s+.022),i.rect(Mc,l*.49,.59,l*.863,.748,-s-.013),i.rect(a<0?As:ms,l*.77,.75,l*.86,.835,-s-.013),i.rect(ci,l*.722,2.717,l*.856,2.79,s+.01);for(const h of[-2.98,2.91]){const u=e?18:8;for(let f=0;f<u;f++){const d=(A,m)=>[l+a*.012,.48+m*Math.sin(A),h+m*Math.cos(A)],p=(f/u-.055)*Math.PI*1.13,g=((f+1)/u-.055)*Math.PI*1.13;i.face(En,d(p,.41),d(g,.41),d(g,.556),d(p,.556))}}e&&(i.box(l,2.48,-s+.11,.338,.073,.142,Tt),i.box(l*1.11,2.23,-s+.11,.157,.445,.164,Tt),i.rect(6584455,l*1.065,2.04,l*1.153,2.41,-s+.207))}if(i.rect(Vi,-1.075,1.101,1.075,2.65,-s-.012),i.rect(Vi,-1.06,1.428,1.06,2.594,s+.015),i.rect(Tt,-.818,.484,.818,1.213,s+.014),i.rect(Tt,-.989,2.62,.989,2.94,-s-.017),i.rect(Tt,-.463,2.172,.463,2.536,s+.023),i.box(0,3.149,.89,1.76,.222,3.37,13948373),i.box(0,.325,s-.013,2.22,.204,.115,Tt),e){for(let a=0;a<8;a++)i.rect(6119778,-.774,.54+.08*a,.774,.564+.08*a,s+.024);for(let a=0;a<7;a++)i.box(0,3.225,-.48+a*.439,1.49,.077,.102,10132122);Vo(i,"34B",2.35,s+.03,.051,ac),Vo(i,"34B",2.78,-s-.021,.047,ac)}i.plate(.39,s+.06,e)}function Xx(i,t){const e=t?10:6;function n(s,r,o=!1){let a=[];for(const[c,l,h,u,f]of r){const d=Array.from({length:e},(p,g)=>{const A=f*Math.sin(g*2*Math.PI/e);return[c+u*Math.cos(g*2*Math.PI/e),o?l+A:l,o?h:h+A]});for(let p=0;p<e;p++)if(a.length){const g=(p+1)%e;i.curve(s,a[p],a[g],d[g],d[p])}a=d}i.face(s,...a)}n(Tt,[[0,.185,.05,.104,.184],[0,.392,.06,.144,.398],[0,.554,.092,.127,.465]]),n(Te,[[0,.456,-.083,.16,.42],[0,.718,-.164,.217,.41],[0,.853,-.195,.124,.23]]),n(Te,[[0,.522,.378,.105,.364],[0,.683,.471,.159,.455],[0,.753,.448,.134,.381]]),n(En,[[0,.736,.386,.145,.396],[0,.799,.296,.13,.354]]);for(const s of jn){n(2106668,[[s*.166,.25,.247,.045,.072],[s*.175,.572,-.078,.082,.092],[s*.182,.648,-.067,.09,.106],[s*.105,.831,.165,.101,.16]]),n(En,[[s*.174,.202,.181,.069,.167],[s*.178,.26,.195,.074,.164],[s*.174,.35,.176,.067,.068]]),n(2502974,[[s*.235,.976,-.142,.063,.071],[s*.219,1.074,-.12,.083,.081],[s*.18,1.182,-.119,.09,.111],[s*.147,1.244,-.116,.077,.096]]),n(2502974,[[s*.295,.969,-.467,.048,.051],[s*.259,.988,-.334,.059,.062],[s*.234,1.023,-.165,.074,.074],[s*.229,1.03,-.12,.06,.066]],!0),t&&n(Ge,[[s*.284,.974,-.429,.058,.059],[s*.28,.975,-.406,.06,.062]],!0),n(Tt,[[s*.286,.911,-.483,.057,.066],[s*.284,1.003,-.46,.065,.071]]);const a=s*.111;i.box(s*.199,.634,.906,.082,.039,.079,s<0?As:ms),i.box(s*.222,.769,-.664,.069,.037,.087,s<0?As:ms),t&&(n(Ge,[[a,.279,-.746,.022,.023],[a,.934,-.446,.022,.024]]),i.box(a,.329,.43,.04,.068,.67,4934990),i.box(s*.25,.967,-.46,.26,.045,.043,Tt),i.box(s*.292,1.034,-.489,.024,.164,.031,Tt),i.box(s*.306,1.117,-.501,.123,.065,.047,Tt),i.box(s*.306,1.119,-.474,.101,.04,.01,Ge))}n(2700611,[[0,.774,.164,.158,.138],[0,.927,.102,.178,.139],[0,1.158,-.052,.226,.162]]),n(12040888,[[0,1.158,-.052,.227,.163],[0,1.181,-.067,.226,.162]]),n(2700611,[[0,1.181,-.067,.225,.161],[0,1.246,-.116,.209,.142],[0,1.313,-.159,.106,.093]]),n(13948365,[[0,1.272,-.19,.097,.133],[0,1.336,-.221,.145,.183],[0,1.521,-.228,.157,.183],[0,1.603,-.227,.121,.142],[0,1.657,-.232,.044,.061]]),n(Vi,[[0,1.372,-.308,.133,.107],[0,1.43,-.288,.158,.155],[0,1.529,-.269,.15,.138]]),n(Te,[[0,.698,-.632,.157,.132],[0,.895,-.589,.193,.177],[0,1.049,-.526,.13,.104]]),i.rect(Mc,-.128,.762,.128,.868,-.781),i.rect(ci,-.121,.663,.121,.727,.931),i.rect(15067108,-.101,.467,.101,.585,.87),t&&(n(Tt,[[0,1.311,-.221,.144,.18],[0,1.334,-.221,.151,.188]]),i.box(0,.594,.86,.057,.146,.056,Tt),i.box(0,.463,.328,.301,.214,.23,Tt),i.box(.188,.38,.652,.108,.115,.473,Ge),i.rect(Tt,.148,.343,.222,.421,.894),Vo(i,"34",.536,.88,.014,Tt))}function Yx(i,t,e){const n=t.width/2,s=t.length/2;if(t.type==="taxi"){if(i.box(0,1.492,-.042,.484,.157,.166,ac),i.box(0,1.426,-.042,.548,.032,.214,Tt),e){Vo(i,"TAKSI",1.506,.045,.021,Tt);for(const r of jn)for(let o=0;o<27;o++)i.box(r*n,.667+o%2*.054,-.844+o*.064,.018,.055,.065,2113907)}}else if(t.type==="minibus"||t.type==="dolmus"){const r=t.height,o=t.type==="minibus";i.box(0,r-.174,s*.934,.857,.204,.105,Tt),e&&Vo(i,o?"D12":"D24",r-.174,s*.934+.06,.032,ac);for(const a of jn)i.box(a*n,o?.869:.813,.06,.023,o?.211:.078,s*1.57,o?15197912:2312296),e&&i.box(a*n,.552,s*.065,.024,.034,s*1.51,Tt);o&&i.box(0,r-.028,.138,1.02,.144,1.443,15197912)}else if(t.type==="delivery"||t.type==="cargo"){for(const r of jn){const o=r*n;if(i.box(o,.647,.37,.029,.096,s*1.25,Tt),t.type==="delivery")for(let a=0;a<3;a++){const c=.35+a*.51,l=h=>o*(.939-.085*(h-1.23)/1.38);i.face(a===0?2504267:14116133,[l(1.41),1.41,c],[l(1.41),1.41,c+.39],[l(2.18),2.18,c+.094],[l(2.18),2.18,c-.296])}e&&i.box(o*.851,1.01,s*.616,.09,.03,s*.51,Ge)}if(t.type==="cargo")for(const r of[-.536,.687])i.box(0,t.height,r,1.69,.075,.096,Tt)}else if(t.type==="fastback")i.rect(ci,-.699,.848,.699,.882,s+.038),i.box(0,.974,s-.065,1.49,.054,.164,Tt),i.box(0,.274,-s,1.48,.084,.089,En);else if(t.type==="crossover"){i.box(0,t.height-.069,s*.623,1.553,.087,.31,Tt);for(const r of jn)i.box(r*n,.344,.03,.052,.155,1.736,En)}}const Id=i=>i.type==="truck"?2.855:i.type==="bus"?2.98:i.type==="motorcycle"?.746:i.length*.315,Ld=i=>i.type==="truck"?2.829:i.type==="bus"?2.91:i.type==="motorcycle"?.749:i.length*.304;function qx(i,t){const e=new Gx(i),n=[-Id(i),Ld(i)];if(i.type==="truck"&&n.splice(1,0,1.695),i.type==="truck")Hx(e,i,t);else if(i.type==="bus")Wx(e,i,t);else if(i.type==="motorcycle")Xx(e,t);else{const s=i.height>1.9?1.23:i.type==="suv"?1.087:i.type==="crossover"?1.041:.951;Qx(e,i,t,s,n),Vx(e,i,t,s),Yx(e,i,t)}for(const s of n)for(const r of jn)zx(e,r,i,s,t);return e.geometry()}const Fa=64,y0=384,bo=6,Ra=bo*3,Ia=(i,t)=>new Ee(new Float32Array(i*t),t).setUsage(We);class Jx{p=Ia(Fa*Ra,3);rgb=Ia(Fa*Ra,3);d=Ia(y0,3);size=Ia(y0,2);lamps=0;drops=0;wet=0;night=0;quality=2;pools=new Ye(new Be,new an({transparent:!0,vertexColors:!0,opacity:.23,depthWrite:!1,side:Je,blending:Fo,forceSinglePass:!0,fog:!1}));mist=new ad(new Be,new Sn({transparent:!0,depthWrite:!1,uniforms:{shade:{value:1}},vertexShader:`
      attribute vec2 droplet;
      varying float opacity;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        opacity=droplet.y;
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(droplet.x/max(1.,-p.z),1.5,46.);
      }`,fragmentShader:`
      uniform float shade;
      varying float opacity;
      void main(){
        vec2 q=gl_PointCoord*2.-1.;
        float f=max(0.,1.-dot(q,q));
        gl_FragColor=vec4(vec3(.78,.84,.89)*shade,opacity*f*f);
      }`}));constructor(){this.pools.name="Vehicle reflections",this.mist.name="Tyre mist",this.pools.frustumCulled=this.mist.frustumCulled=!1,this.pools.visible=this.mist.visible=!1,this.pools.geometry.setAttribute("position",this.p).setAttribute("color",this.rgb),this.mist.geometry.setAttribute("position",this.d).setAttribute("droplet",this.size);const t=[];for(let e=0;e<Fa;e++)for(let n=0;n<bo-1;n++)for(let s=0;s<2;s++){const r=e*Ra+n*3+s;t.push(r,r+3,r+4,r+4,r+1,r)}this.pools.geometry.setIndex(t)}begin(t,e,n){this.wet=t,this.night=e,this.quality=n,this.drops=this.lamps=0}streak(t,e,n,s,r,o,a,c,l){if(l<.01||this.lamps>=Fa)return;let h=this.lamps++*Ra;const u=c?-1:1;for(let f=0;f<bo;f++){const d=f/(bo-1),p=u*(o-.21+d*(c?10.4:2+3.23*this.wet)),g=c?.46+d*1.43:.53-d*.19,A=l*(1-d)*Math.min(1,5*d);for(let m=-1;m<=1;m++){const v=a+m*g,M=n+p*s-v*r;this.p.setXYZ(h,e+p*r+v*s,t(M)+.045,M);const x=m?0:A;this.rgb.setXYZ(h++,x,c?x*.91:x*.032,c?x*.73:x*.008)}}}car(t,e,n,s,r,o,a,c,l,h,u,f){const d=Math.abs(s),p=28+this.quality*15;if(d>=p)return;const g=Math.min(1,(p-d)/11),A=this.wet*Math.min(1,Math.max(0,(h-2)/9))*g,v=d<p*.62?5+this.quality*5:4+this.quality;for(let M=-1;M<=1;M+=2){if(f&&M===1)continue;const x=f?0:M*c*.32;if(this.streak(t,n,s,r,o,a*.5,x,!0,g*(this.night+.12*this.wet)),this.streak(t,n,s,r,o,a*.5,x,!1,g*(.18*this.night+.77*this.wet)*(.48+.52*this.night+u)),!(A<.01))for(let S=0;S<v&&this.drops<y0;S++){const _=(e*.213+S*.618+M*.171+93)%1,E=Math.sin(S*12.91+M*3.32),w=l+_*(.82+.175*h),y=(f?0:M*c*.409)+(E*.5+M*.24)*_,L=s+w*r-y*o,C=.093+_*(1.08+E*.68)*(1-_*.7),R=S%4===0;this.d.setXYZ(this.drops,n+w*o+y*r,t(L)+C,L),this.size.setXY(this.drops++,R?245+_*460:24+_*94,(R?.174:.51)*A*(1-_))}}}finish(){this.pools.visible=!!this.lamps,this.mist.visible=!!this.drops,this.lamps&&(this.pools.geometry.setDrawRange(0,this.lamps*(bo-1)*12),this.p.needsUpdate=this.rgb.needsUpdate=!0),this.drops&&(this.mist.material.uniforms.shade.value=1-.45*this.night,this.mist.geometry.setDrawRange(0,this.drops),this.d.needsUpdate=this.size.needsUpdate=!0)}}const _o=Ol+32,uo=11;function jx(i){const t=new Qm({vertexColors:!0,side:Je,specular:7830399,shininess:72});return t.onBeforeCompile=e=>{e.uniforms.climate={value:i},e.vertexShader=`
      uniform vec2 climate;
      attribute float surface;
      attribute vec2 hub;
      attribute vec4 signals;
      attribute float doorSide;
      attribute vec4 articulation;
      attribute vec2 pane;
      varying vec4 finish;
      varying vec3 lampLight;
    `+e.vertexShader.replace("#include <color_vertex>",`
      vColor = vec4(surface == 1.0 ? instanceColor : color, 1.0);
      finish = vec4(pane,position.y,surface);
      lampLight = vec3(0.0);
      if (surface == 3.0 && signals.x >= 0.0)
        lampLight = vec3(1.0,0.024,0.012) * (0.065 + .21*climate.x + 1.25*signals.x);
      if ((surface == 4.0 && signals.y < 0.0) || (surface == 5.0 && signals.y > 0.0))
        lampLight = vec3(1.0,0.48,0.012);
      if (surface == 6.0 && signals.x >= 0.0)
        lampLight = vec3(0.46,0.45,0.39) * (1.0 + 5.0 * articulation.w + 2.7*climate.x);
      if (surface == 7.0 && signals.x >= 0.0)
        lampLight = vec3(1.0,0.51,0.04)*(.16+.59*climate.x);
    `).replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      mat2 swivel = mat2(articulation.z,-articulation.y,articulation.y,articulation.z);
      bool opening = doorSide * articulation.x > 0.5;
      if (opening) objectNormal.xz = swivel * objectNormal.xz;
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      if (opening) {
        vec2 pivot = vec2(doorSide * ${mn.x}, ${mn.z});
        transformed.xz = pivot + swivel * (position.xz - pivot);
      }
      if (hub.x > 0.0) {
        mat2 rotation = mat2(signals.w, -signals.z, signals.z, signals.w);
        transformed.yz = hub + rotation * (position.yz - hub);
      }
    `),e.fragmentShader=`
      uniform vec2 climate;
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
        vec3 daylight=mix(street,skyColor,smoothstep(roof-0.06,roof+0.055,ray.y));
        float windows=step(.63,fract(az*4.))*step(.53,fract(ray.y*27.))*step(ray.y,roof)*step(0.,ray.y);
        vec3 dusk=daylight*vec3(.074,.093,.143)+vec3(.28,.16,.059)*windows;
        return mix(daylight,dusk,climate.x);
      }
    `+e.fragmentShader.replace("#include <specularmap_fragment>",`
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
            outgoingLight = mix(outgoingLight,environment,0.047+0.42*fresnel+climate.y*.053);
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
      `)},t}function Kx(){const t=new Uint8Array(16384);for(let r=0;r<64;r++)for(let o=0;o<64;o++){const a=(o+.5)/64*2-1,c=(r+.5)/64*2-1,l=Math.hypot(Math.max(0,Math.abs(a)-.48),Math.max(0,Math.abs(c)-.68)*1.6),h=Math.hypot(Math.max(0,Math.abs(a-.13)-.49),Math.max(0,Math.abs(c-.05)-.7)*1.6),u=Math.max(0,Math.min(1,(.47-l)*3.9))*.48+Math.max(0,Math.min(1,(.36-h)*10))*.34;t.set([8,14,23,Math.round(u*255)],(r*64+o)*4)}const e=new $s(t,64,64);e.colorSpace=_n,e.magFilter=e.minFilter=Ke,e.needsUpdate=!0;const n=new an({map:e,transparent:!0,depthWrite:!1}),s=new ti(new je(1,1).rotateX(-Math.PI/2),n,_o);return s.instanceMatrix.setUsage(We),s.frustumCulled=!1,s}function Zx(){const i=new je(1,1,14,12),t=i.getAttribute("uv"),e=[];for(let s=0;s<t.count;s++){const r=t.getY(s),o=Math.abs(t.getX(s)-.5),c=Math.min(1,r*12)*(1-r*r)*Math.exp(-(((o-.19)/(.105+r*.05))**2));e.push(c,c*.93,c*.76)}i.setAttribute("color",new re(e,3));const n=new Ye(i,new an({blending:Fo,vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1}));return n.name="Headlight beams",n.visible=n.frustumCulled=!1,n}class $x extends _p{night=0;quality=2;snapshotSize=4+Ol*uo;frame=new Float32Array(this.snapshotSize);playback=!1;root=new Jn;pose=new be;color=new Wt;cinematic=!1;shadows=Kx();beams=Zx();climate=new mt;weather=new Jx;batches=[];constructor(){super();const t=jx(this.climate);this.root.add(this.shadows);for(const e of Cn)for(const n of[!0,!1]){const s=qx(e,n),r=new Wr(new Float32Array(_o*4),4).setUsage(We),o=new Wr(new Float32Array(_o*4),4).setUsage(We);s.setAttribute("signals",r),s.setAttribute("articulation",o);const a=new ti(s,t,_o);a.setColorAt(0,this.color),a.instanceColor.setUsage(We),a.instanceMatrix.setUsage(We),a.frustumCulled=!1,a.count=0,this.root.add(a),this.batches.push({mesh:a,signals:r,articulation:o})}this.root.add(this.beams,this.weather.pools,this.weather.mist),this.reset()}capture(t,e){t[e++]=this.distance,t[e++]=this.playerX,t[e++]=this.night,t[e++]=this.wet;for(const n of this.cars)t[e]=n.active?n.id:0,n.active&&(t[e+1]=n.x,t[e+2]=n.ahead,t[e+3]=n.yaw,t[e+4]=n.widthScale,t[e+5]=n.brakeLight,t[e+6]=n.speed,t[e+7]=n.kind,t[e+8]=n.color,t[e+9]=n.flashing,t[e+10]=+n.headlights),e+=uo}restore(t,e,n,s){this.playback=!0;const r=this.frame,o=s<.5?e:n;for(let a=0;a<4;a++)r[a]=t[e+a]*(1-s)+t[n+a]*s;for(let a=4;a<this.snapshotSize;a+=uo){if(r[a]=t[o+a],!r[a])continue;const c=t[e+a]===t[n+a];for(let l=a+1;l<a+uo;l++)r[l]=c&&l<a+7?t[e+l]*(1-s)+t[n+l]*s:t[o+l]}}live(){this.playback=!1}reset(){this.live(),super.reset()}update(t,e,n,s,r){return this.live(),super.update(t,e,n,s,r)}get station(){return this.playback?this.frame[0]:this.distance}get climateNight(){return this.playback?this.frame[2]:this.night}get rain(){return this.playback?this.frame[3]:this.wet}shine(t,e,n,s,r){const{uv:o,position:a}=this.beams.geometry.attributes,c=Math.sin(s),l=Math.cos(s);for(let h=0;h<o.count;h++){const u=o.getY(h),f=(o.getX(h)-.5)*(3.25+4*u),d=r+18*u,p=e+f*l-d*c,g=n-f*c-d*l;a.setXYZ(h,p,t(g)+Tc(this.station-g,p)+.044,g)}a.needsUpdate=!0,this.beams.visible=!0}place(t,e,n,s,r,o,a,c,l,h,u,f=!1,d=0,p=0){const g=Cn[n],A=g.length/2;if(f&&this.shine(t,r,o,a,A),o<-e-A||o>(this.cinematic?20:6)+A||this.shadows.count>=_o||!this.cinematic&&g.height>2&&o>A+.43&&Math.abs(r-(this.playback?this.frame[1]:this.playerX))<g.width*.5+.38)return;const{mesh:m,signals:v,articulation:M}=this.batches[n*2+(o<-(this.quality===0?19:this.quality===1?29:39)&&!d?1:0)],x=this.pose,S=-Math.atan((t(o+1)-t(o-1))*.5),_=Id(g),E=Ld(g),w=this.station-o,y=Math.sin(a),L=Math.cos(a);l>=0&&(this.climate.x>0||this.climate.y>0)&&this.weather.car(t,w,r,o,L,y,g.length,g.width*c,E,p,l,g.type==="motorcycle");const C=Tc(w+_*L,r-_*y),R=Tc(w-E*L,r+E*y),F=Math.atan((C-R)/(_+E));x.position.set(r,t(o)+(C*E+R*_)/(_+E),o),x.rotation.set(S+F,a,0),x.scale.set(c,1,1),x.updateMatrix();const I=m.count++;m.setMatrixAt(I,x.matrix),m.setColorAt(I,this.color.setHex(s)),v.setXYZW(I,l,h,Math.sin(u),Math.cos(u)),M.setXYZW(I,Math.sign(d),Math.sin(d),Math.cos(d),+f),x.position.y=t(o)+.039,x.rotation.x=S,x.scale.set(g.width*c*1.48,1,g.length*1.17),x.updateMatrix(),this.shadows.setMatrixAt(this.shadows.count++,x.matrix)}render(t,e,n,s=!1){this.cinematic=s,this.climate.set(this.climateNight,this.rain),this.weather.begin(this.rain,this.climateNight,this.quality);for(const{mesh:r}of this.batches)r.count=0;if(this.shadows.count=0,this.beams.visible=!1,this.playback){const r=this.frame;for(let o=4;o<this.snapshotSize;o+=uo)r[o]&&this.place(t,e,r[o+7],r[o+8],r[o+1],-r[o+2],r[o+3],r[o+4],r[o+5],r[o+9],(r[0]+r[o+2])/Cn[r[o+7]].wheel,!!r[o+10],0,r[o+6])}else for(const r of this.cars)r.active&&this.place(t,e,r.kind,r.color,r.x,-r.ahead,r.yaw,r.widthScale,r.brakeLight,r.flashing,(this.distance+r.ahead)/Cn[r.kind].wheel,r.headlights,0,r.speed);if(n)for(const r of n)this.place(t,e,r.kind,r.color,r.x,r.z,r.yaw,1,-1,0,0,!1,r.kind===0?r.doorAngle:0);this.shadows.instanceMatrix.needsUpdate=!0,this.weather.finish();for(const{mesh:r,signals:o,articulation:a}of this.batches)r.visible=r.count>0,r.visible&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0,o.needsUpdate=!0,a.needsUpdate=!0)}}const uu=new T(0,-1,0),sn=new T,gn=new T,In=new T,La=["wheels","buckle","knees","stretch","gloves","helmet","look","weight","rest","ready"],{smoothstep:br}=Me,_r=new T,du=new Kt,Rs=new Xe,Ua=new Xe;class tM{constructor(t=!0){this.hasHelmet=t}hasHelmet;action="wheels";clock=-2.4;duration=3.6;release=0;initial=0;weight=0;advance(t,e){if(!e){this.release||(this.initial=this.weight),this.release+=t,this.weight=this.initial*(1-br(this.release,0,.54));return}if(this.release=0,this.clock+=t,this.clock>=this.duration){this.clock=-1.3-Math.random()*2;const s=La.indexOf(this.action);this.action=La[(s+1+Math.floor(Math.random()*(La.length-1)))%La.length],!this.hasHelmet&&this.action==="helmet"&&(this.action="look"),this.duration=2.7+Math.random()*1.25}const n=this.clock/this.duration;this.weight=br(n,0,.33)*(1-br(n,.64,1))}body(t,e,n,s){const r=this.weight;switch(this.action){case"wheels":t.position.x+=.058*r,t.position.y-=.066*r,t.position.z+=.096*r,e.rotateX(.304*r),e.rotateY(.735*r),n.rotateY(.83*r),n.rotateX(-.156*r);break;case"buckle":t.position.x+=.027*r,t.position.z+=.082*r,t.position.y-=.355*r,e.rotateX(-1.135*r),e.rotateZ(.143*r),n.rotateX(-1.1*r);break;case"stretch":case"knees":{const o=this.action==="knees"?.14+.073*Math.sin(s*5):.186;t.position.y-=o*r,e.rotateX(-.34*r),t.position.z+=.08*r;break}case"weight":t.position.x-=.159*r,t.rotateZ(.075*r),e.rotateZ(.1*r);break;case"look":n.rotateY(.76*r),e.rotateY(.28*r),n.rotateX(.085*r);break;case"helmet":case"gloves":n.rotateX(-.38*r);break;case"rest":e.rotateX(-.12*r),n.rotateX(-.2*r);break;case"ready":t.position.y-=.086*r,t.position.z+=.046*r,e.rotateX(-.34*r),n.rotateY(-.24*r);break}}skate(t,e){const n=this.weight;t===-1&&(this.action==="wheels"?(e.position.lerp(In.set(-.102,.83,.563),n),e.rotateX(-1.42*n),e.rotateY(-.56*n)):this.action==="buckle"?(e.position.lerp(In.set(-.187,.048,-.387),n),e.rotateY(-.61*n)):this.action==="stretch"?(e.position.x-=.37*n,e.rotateY(.47*n)):this.action==="ready"&&(e.position.z+=.155*n,e.rotateY(-.3*n)))}alignCuff(t,e,n){if(this.action!=="wheels"||!this.weight)return;const s=sn.set(0,1,0).applyQuaternion(t.quaternion),r=gn.subVectors(n,e).normalize();Rs.setFromUnitVectors(s,r),Ua.identity().slerp(Rs,br(this.weight,0,.32)*.94),t.quaternion.premultiply(Ua),t.position.copy(e).sub(In.set(0,.184,.044).applyQuaternion(t.quaternion))}alignLeg(t,e,n){if(this.action!=="wheels"||!this.weight)return;const s=br(this.weight,.12,.85);In.set(0,.184,.044).applyQuaternion(t.quaternion).add(t.position);for(const r of[t,e,n])sn.set(0,1,0).applyQuaternion(r.quaternion),gn.set(1,0,-.18),_r.crossVectors(gn,sn).normalize(),gn.crossVectors(sn,_r),Rs.setFromRotationMatrix(du.makeBasis(gn,sn,_r)),r.quaternion.slerp(Rs,s);t.position.copy(In).sub(sn.set(0,.184,.044).applyQuaternion(t.quaternion))}arm(t,e,n,s,r,o,a,c,l,h){const u=this.weight;if(!u)return;const f=t<0&&(this.action==="wheels"||this.action==="buckle");if(f)In.copy(this.action==="wheels"?l:h).applyQuaternion(s.quaternion).add(s.position),gn.set(1,0,0).applyQuaternion(s.quaternion),sn.subVectors(e.position,In),sn.addScaledVector(gn,-sn.dot(gn)).normalize(),_r.crossVectors(gn,sn),Rs.setFromRotationMatrix(du.makeBasis(gn,sn,_r)),In.sub(_r.set(-t*.048,-.043,-.009).applyQuaternion(Rs));else if(this.action==="wheels"||this.action==="buckle")In.set(t*.47,.14,this.action==="wheels"?-.15:-.24).applyQuaternion(o.quaternion).add(o.position);else if(this.action==="helmet")In.set((this.hasHelmet?.155:.137)*t,.035,.006).applyQuaternion(r.quaternion).add(r.position);else if(this.action==="gloves")In.set(t*.061,.344+.032*Math.sin(a*6)*t,-.342).applyQuaternion(o.quaternion).add(o.position);else return;sn.set(0,-.265,0).applyQuaternion(n.quaternion).add(n.position).lerp(In,u).sub(e.position);const d=Me.clamp(sn.length(),.192,.559);sn.normalize();const p=(.295**2-.265**2+d*d)/(2*d);gn.set(t,-.5,.21).lerp(In.subVectors(n.position,e.position).normalize(),1-u),gn.addScaledVector(sn,-gn.dot(sn)).normalize(),n.position.copy(e.position).addScaledVector(sn,p).addScaledVector(gn,Math.sqrt(.295**2-p**2)),e.quaternion.setFromUnitVectors(uu,gn.subVectors(n.position,e.position).normalize()),n.quaternion.setFromUnitVectors(uu,sn.multiplyScalar(d).add(e.position).sub(n.position).normalize()),f&&(Ua.copy(n.quaternion).invert().multiply(Rs),c.quaternion.slerp(Ua,br(u,.18,.92)))}}const vt={cloth:0,rubber:1,shell:2,lens:3,metal:4,skin:5},eM=[[219,0,.48],[179,0,.22],[89,8,.055],[37,69,.012],[97,186,.08],[163,0,.13]],nM=[[223,0,.19],[179,0,.22],[132,8,.055],[37,69,.012],[97,186,.08],[173,0,.032]],wn=128,S0=wn*3,pu=wn*2,iM=[];function sM(i){const t=i?eM:nM,e=new Uint8Array(S0*pu*4),n=new Uint8Array(e.length),s=new Float32Array(wn*wn);let r=387;const o=()=>((r=Math.imul(r,1664525)+1013904223>>>0)>>>9)/8388608,a=(l,h)=>(l+wn)%wn+(h+wn)%wn*wn;for(let l=0;l<t.length;l++){const[h,u,f]=t[l],d=l===vt.cloth,p=l===vt.metal,g=(A,m)=>4*(A+wn*(l%3)+(m+wn*Math.floor(l/3))*S0);for(let A=0;A<wn;A++)for(let m=0;m<wn;m++){const v=g(m,A),M=Math.cos(m*1.57)*Math.sin(A*1.57)+.43*Math.sin((2*m+A)*.785),x=(m+(A&8))%16<2&&A%8<2,S=o()-.5,_=d?M*.38+(x?-.65:0)+S*.27:p?Math.sin(A*2.25)*.2+S*.18:S;s[a(m,A)]=_,e[v]=Math.min(255,i?d?224+52*_:247+_*15:d?231+16*_:247+_*8),e[v+1]=h+Math.round(_*21),e[v+2]=u;const w=Math.sin((m+.285*A+1.6*Math.sin(A*.028))*.81)>.78&&Math.sin(m*.68+A*.079)>-.36;e[v+3]=w?213+42*o():21+78*o()}for(let A=0;A<wn;A++)for(let m=0;m<wn;m++){const v=g(m,A),M=(s[a(m-1,A)]-s[a(m+1,A)])*f,x=(s[a(m,A-1)]-s[a(m,A+1)])*f,S=127/Math.sqrt(M*M+x*x+1);n[v]=128+M*S,n[v+1]=128+x*S,n[v+2]=128+S,n[v+3]=255}}function c(l){const h=new $s(l,S0,pu);return h.generateMipmaps=!0,h.magFilter=Ke,h.minFilter=Qi,h.needsUpdate=!0,h}return{surface:c(e),normal:c(n)}}function rM(i=!1){const{surface:t,normal:e}=iM[+i]??=sM(i),n=new Md({vertexColors:!0,roughnessMap:t,metalnessMap:t,normalMap:e,roughness:1,metalness:1});return i||n.normalScale.setScalar(.34),n.onBeforeCompile=s=>{s.vertexShader=`attribute float abrasion; varying float vWear;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWear = abrasion;`),s.fragmentShader=`varying float vWear;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      diffuseColor.rgb *= texelRoughness.r;
      float scratches = smoothstep(.35,.9,texelRoughness.a);
      vec3 dust = mix(vec3(.116,.097,.084),vec3(.48,.437,.392),scratches);
      diffuseColor.rgb = mix(diffuseColor.rgb, dust, vWear*(.29 + .70*texelRoughness.a));
      roughnessFactor = mix(roughnessFactor,.93,vWear*.8);`)},n}const Ft=1185049,Ue=2632752,Ce=4475213,Dl=11350293,on=16079645,Ud=16744744,An=15855076,Ei=12154962,kr=1316377,yn=9803413,Gs=Math.PI*2,oM={body:An,cuff:on,frame:Ud,rim:on,tire:An};class aM{constructor(t=!1){this.racing=t}racing;positions=[];colors=[];finishUV=[];coating=vt.cloth;joints=[];indices=[];color=new Wt;bones=[];joint(t){const e=new od;return e.name=t,this.bones.push(e),e}vertex(t,e,n,s=1){const r=this.positions.length/3;this.positions.push(t,e,n),this.colors.push(this.color.r*s,this.color.g*s,this.color.b*s);const o=this.bones[this.bones.length-1].name,a=o==="jacket"?.29:o==="inline skate"?.184:o==="thigh"||o==="shin"?-.22:o==="sleeve"||o==="elbow"?-.13:0,c=o==="jacket"?1.2:o==="wheel"?4:o==="glove"?2.9:1.48,l=.5+c*(t+.64*n),h=.5+c*(e-a-.19*n);return this.finishUV.push((this.coating%3+Math.max(.05,Math.min(.95,l)))/3,(Math.floor(this.coating/3)+Math.max(.05,Math.min(.95,h)))/2),this.joints.push(this.bones.length-1,0,0,0),r}triangle(t,e,n){this.indices.push(t,e,n)}quad(t,e,n,s){this.indices.push(t,e,s,e,n,s)}loft(t,e,n=12,s=0,r=n,o=0){this.color.setHex(t);const a=r===n,c=a?n:r+1;let l=this.positions.length/3;for(let h=0;h<e.length;h++,l+=c){const[u,f,d,p=0,g=0]=e[h];for(let A=0;A<c;A++){const m=Gs*(s+A)/n,v=this.coating===vt.cloth&&f>.055?Math.sin(6*m+u*21)*Math.cos(4*m-u*37):0;this.vertex(g+Math.sin(m)*(f+o+.0021*v),u+.003*v,p+Math.cos(m)*(d+o+.0021*v),(h===0?.8:1)*(1+.1*v))}if(h)for(let A=0;A<r;A++){const m=l+A,v=l+(A+1)%c;this.quad(m-c,v-c,v,m)}}if(a&&o===0)for(const h of[0,e.length-1]){const[u,f,d,p=0,g=0]=e[h],A=this.vertex(g,u,p,h===0?.7:1);for(let m=0;m<n;m++){const v=Gs*m/n,M=this.vertex(g+Math.sin(v)*f,u,p+Math.cos(v)*d),x=A+1+(m+1)%n;h?this.indices.push(A,M,x):this.indices.push(A,x,M)}}}oval(t,[e,n,s],[r,o,a],c=8){this.loft(t,[-1,-.74,0,.74,1].map(l=>{const h=Math.sqrt(1-l*l)||.12;return[n+o*l,r*h,a*h,s,e]}),c)}cord(t,e,n,s=n,r=5){this.color.setHex(t);const o=e.map(u=>new T(...u)),a=new T,c=new T,l=new T;let h=this.positions.length/3;for(let u=0;u<o.length;u++,h+=r){const f=o[u];a.subVectors(o[u+1]??f,o[u-1]??f).normalize(),u||(Math.abs(a.x)<.85?c.set(1,0,0):c.set(0,0,1)),l.crossVectors(c,a).normalize(),c.crossVectors(a,l).normalize();for(let d=0;d<r;d++){const p=n*Math.sin(Gs*d/r),g=s*Math.cos(Gs*d/r);if(this.vertex(f.x+c.x*p+l.x*g,f.y+c.y*p+l.y*g,f.z+c.z*p+l.z*g),u){const A=h+d,m=h+(d+1)%r;this.quad(A-r,m-r,m,A)}}}}print(t,e,n,s,r){this.color.setHex(t);const o=(a,c)=>(a+=(c-.386)*.2,this.vertex(a,c,.011+.127*Math.sqrt(1-(a/.201)**2)));for(let a=0;a<=4;a++){const c=s+(r-s)*a/4,l=o(c,e);o(c,n),a&&this.quad(l-2,l,l+1,l-1)}}wheel(t){const n=[[-.016,.001,kr],[-.016,.007,yn],[-.013,.009,Ft],[-.014,.011,yn],[-.012,.014,Ce],[-.01,.025,Ce],[-.013,.03,t.rim],[-.012,.035,kr],[-.011,.043,t.tire],[-.007,.049,11840411],[0,.051,8683380]];let s=this.positions.length/3;const r=n.concat(n.slice(0,-1).reverse().map(([o,a,c])=>[-o,a,c]));for(let o=0;o<r.length;o++,s+=24){const[a,c,l]=r[o];this.coating=c<.031?vt.metal:vt.rubber;for(let h=0;h<24;h++){const u=h*Gs/24;if(this.color.setHex(c>=.014&&c<.03?h%3?Ft:yn:c===.043&&(h===1||h===2||h===13)?t.rim:l),this.vertex(a,c*Math.sin(u),c*Math.cos(u)),o){const f=s+h,d=s+(h+1)%24;this.quad(f-24,f,d,d-24)}}}}blends=[];pivots=[];blend(t,e,n,s,r,o){const a=this.joint(t.name+" seam");return e.add(a),this.pivots.push({joint:a,at:n}),this.blends.push({a:this.bones.indexOf(t),b:this.bones.indexOf(a),lo:s,hi:r,max:o}),a}finish(){const t=new Be,e=new Float32Array(this.joints.length);for(let s=0;s<e.length;s+=4){e[s]=1;const r=this.positions[s*3/4+1];for(const{a:o,b:a,lo:c,hi:l,max:h}of this.blends){if(this.joints[s]!==o)continue;const u=Math.max(0,Math.min(1,(r-c)/(l-c))),f=h*u*u*(3-2*u);f&&(this.joints[s+1]=a,e[s]=1-f,e[s+1]=f)}}t.setAttribute("position",new re(this.positions,3)),t.setAttribute("color",new re(this.colors,3)),t.setAttribute("uv",new re(this.finishUV,2)),t.setAttribute("skinIndex",new $l(this.joints,4)),t.setAttribute("skinWeight",new re(e,4)),t.setIndex(this.indices),t.computeVertexNormals();const n=new XA(t,rM(this.racing));n.name="Traffic Skater",n.add(...this.bones.filter(s=>!s.parent)),n.bind(new th(this.bones));for(const{joint:s,at:r}of this.pivots)s.position.set(...r);return n.frustumCulled=!1,n.castShadow=!0,n}}function cM(i){i.loft(Ue,[[-.092,.129,.078,.024],[-.05,.166,.12,.022],[.012,.178,.131,.013],[.064,.154,.112]],16)}function lM(i){const t=i.joint("jacket"),e=[[.004,.155,.117],[.043,.169,.129],[.062,.165,.123],[.081,.172,.131],[.156,.16,.121],[.21,.153,.111],[.262,.169,.118],[.311,.187,.124],[.338,.201,.125,.006],[.451,.201,.127,.004],[.49,.224,.115],[.522,.206,.1],[.552,.136,.086],[.568,.07,.068]];i.loft(Ue,e,20),i.loft(Ft,e.slice(0,3),20,0,20,.002),i.loft(Ce,e.slice(2,4),20,0,20,.003);for(const s of[-1,1])i.loft(Ft,e.slice(2,9),20,5*s-2,4,.004),i.loft(Ce,e.slice(5,9),20,5*s-1,2,.006),i.loft(on,e.slice(7,9),20,5*s-2,4,.007),i.loft(on,e.slice(8,11),20,5*s-2,4,.004),i.loft(Ft,e.slice(3,5),20,s===1?0:-3,3,.006);i.loft(on,e.slice(10),20,0,20,.005),i.loft(Ft,[[.526,.109,.106],[.552,.105,.097],[.598,.085,.081]]),i.loft(Ce,[[.581,.095,.089],[.589,.093,.087]]),i.coating=vt.skin,i.loft(Ei,[[.554,.067,.067],[.666,.063,.067,-.005]]),i.coating=vt.cloth,i.loft(on,e.slice(9,11),20,-3,6,.003),i.loft(Ft,[[.447,.202,.127,.006],[.457,.21,.131,.004]],20,-3,6),i.loft(An,[[.461,.212,.131],[.47,.218,.128]],20,-3,6),i.loft(Ft,[[.153,.164,.128],[.169,.162,.127]],20,-3,6),i.loft(yn,[[.157,.169,.132],[.162,.169,.132]],20,-2,4),i.loft(on,[[.124,.009,.007,.125,-.046],[.164,.006,.005,.127,-.043]],6);for(let s=-2;s<=2;s++)i.loft(s?yn:on,[[.023,.173,.133],[.033,.175,.134]],40,2*s,1);i.coating=vt.rubber,i.print(An,.424,.447,-.11,-.007),i.print(An,.346,.426,-.073,-.044),i.print(An,.424,.447,.008,.102),i.print(An,.385,.426,.008,.034),i.print(An,.385,.407,.032,.102),i.print(An,.365,.386,.076,.102),i.print(An,.346,.367,.008,.102);const n=e.map(([s,,r,o=0])=>[0,s,o-r-.004]);i.cord(Ft,n,.01,.005),i.cord(7500402,n.map(([s,r,o])=>[s,r,o-.005]),.0024),i.coating=vt.metal,i.cord(yn,[[0,.534,-.108],[.003,.516,-.115],[.005,.484,-.129]],.004,.003),i.cord(on,[[.005,.502,-.123],[.008,.481,-.135],[.004,.469,-.133]],.0045),i.coating=vt.cloth;for(const s of[-1,1]){const r=e.slice(2,9).map(([o,a,c,l=0])=>[s*a*.811,o,l+c*.588+.006]);i.cord(5593178,r,.0026),i.cord(4343368,[[s*.13,.315,-.096],[s*.112,.262,-.094],[s*.098,.226,-.093],[s*.115,.16,-.091],[s*.132,.082,-.089]],.003),i.cord(Ft,[[s*.024,.443,-.126],[s*.09,.437,-.111],[s*.153,.432,-.081],[s*.19,.437,-.044]],.006),i.cord(13847064,[[s*.026,.443,-.131],[s*.09,.437,-.116],[s*.153,.432,-.085]],.0027)}return i.cord(An,[[.045,.396,-.123],[.092,.402,-.112],[.128,.407,-.096]],.005),i.cord(on,[[.045,.38,-.123],[.088,.385,-.112]],.004),t}function hM(i,t){const e=[[-.324,.046,.047],[-.282,.058,.055],[-.248,.06,.063],[-.204,.061,.071,.004],[-.173,.064,.073,.004],[-.152,.065,.076],[-.092,.071,.077],[-.053,.076,.082],[-.011,.074,.084],[.025,.066,.073],[.053,.048,.053],[.066,.022,.027]];i.loft(on,e),i.loft(Ue,e.slice(0,6),12,0,12,.001),i.loft(Ft,e.slice(0,3),12,0,12,.002),i.loft(An,e.slice(4,6),12,0,12,.002),i.loft(on,e.slice(5),12,0,12,.002),i.loft(Dl,e.slice(5,9),12,t*3-1,2,.004),i.loft(Ft,e.slice(6,8),12,t*3-1,2,.006),i.cord(Dl,[[t*.067,-.142,.021],[t*.075,-.09,.026],[t*.078,-.045,.029],[t*.069,.011,.033],[t*.051,.042,.026]],.0027)}function fM(i){const t=[[-.268,.039,.037],[-.223,.042,.044],[-.173,.045,.047],[-.161,.047,.048],[-.11,.055,.056],[-.053,.057,.058],[.012,.052,.05],[.042,.036,.035]];i.loft(Ce,t),i.coating=vt.rubber,i.loft(on,t.slice(2,4),12,0,12,.001)}function uM(i,t){i.coating=vt.rubber,i.loft(Ft,[[-.11,.055,.056],[-.053,.057,.058],[.012,.052,.05]],12,-3,6,.007),i.coating=vt.shell,i.loft(Ue,[[-.107,.024,.01,.058],[-.067,.047,.023,.051],[-.021,.052,.026,.046],[.014,.039,.016,.048],[.026,.023,.009,.039]],10),i.cord(Ce,[[t*.028,-.079,.069],[t*.028,-.048,.072],[t*.019,.011,.062]],.004)}function dM(i,t){i.coating=vt.rubber,i.loft(Ft,[[-.284,.042,.044],[-.227,.045,.046]]),i.loft(Ce,[[-.258,.044,.046],[-.25,.045,.046]],12),i.loft(An,[[-.25,.045,.045],[-.244,.046,.047]],12,t*3-1,2)}function pM(i,t){i.oval(Ue,[0,-.04,-.009],[.033,.053,.047]),i.oval(3356731,[t*.025,-.039,-.007],[.014,.033,.04]),i.oval(Ft,[-t*.023,-.036,-.05],[.017,.038,.017]),i.oval(Ft,[-t*.029,-.037,-.009],[.019,.036,.042]);for(let e=0;e<4;e++){const n=[.067,.075,.069,.054][e],s=-.041+e*.021;i.loft(Ft,[[-.062-n,.007,.006,s,-t*.021],[-.056-n,.012,.009,s,-t*.019],[-.06-n*.55,.015,.0105,s,-t*.004],[-.068,.02,.011,s,t*.003],[-.053,.017,.011,s,t*.006]],7),i.oval(e?Ce:on,[t*.026,-.061,s],[.009,.013,.01],6)}}function AM(i,t){const e=[[-.507,.045,.046],[-.474,.06,.064],[-.434,.065,.074],[-.388,.064,.076],[-.301,.074,.089,-.008],[-.219,.083,.098,-.009],[-.134,.09,.104,-.005],[-.086,.092,.11],[-.031,.092,.117,.012],[.012,.083,.113,.018],[.046,.065,.077,.016]];i.loft(Ue,e),i.loft(Ft,e.slice(0,4),12,0,12,.002),i.loft(Ft,e.slice(3,9),12,t*3-1,2,.002),i.loft(Ce,e.slice(4,8),12,t===1?2:-3,1,.004),i.loft(on,[[-.348,.072,.085],[-.337,.075,.088]],12,t*3-1,2,.004),i.loft(yn,[[-.373,.07,.081],[-.361,.073,.084]],12,t*3-1,2,.004)}function mM(i,t){const e=[[-.284,.044,.052,.007],[-.268,.046,.056,.009],[-.207,.054,.064,.012],[-.153,.059,.069,.013],[-.113,.06,.067,.008],[-.075,.057,.06],[-.005,.06,.059],[.042,.042,.044]];i.loft(Ue,e),i.loft(Ft,e.slice(4),12,0,12,.003),i.loft(Ce,e.slice(2,5),12,t*3-2,3,.002)}function gM(i){const t=[[-.434,.039,.043],[-.329,.04,.045],[-.268,.046,.056,.009]];i.loft(Ue,t),i.loft(Ft,t.slice(1,3),12,0,12,.002),i.loft(An,[[-.277,.047,.056,.009],[-.266,.049,.059,.009]],12)}function vM(i,t){i.coating=vt.shell,i.loft(Ft,[[-.104,.029,.01,-.05],[-.067,.056,.031,-.045],[-.015,.067,.042,-.045],[.039,.06,.031,-.043],[.058,.039,.02,-.041]]),i.loft(Ce,[[-.055,.026,.008,-.079],[-.009,.051,.014,-.078],[.023,.044,.012,-.073],[.039,.024,.007,-.071]],10),i.cord(Ft,[[t*.031,.016,-.084],[t*.023,-.013,-.092],[t*.013,-.044,-.087]],.004),i.cord(7501435,[[t*.047,.028,-.065],[t*.055,-.009,-.068],[t*.041,-.051,-.071]],.003)}const Nd=15066079,ja=13092542,kd=2764864,cc=2172727,Ae=i=>Math.exp(-i*i),Kn=i=>Math.max(0,Math.min(1,i));function Bi(i,t,e,n,s){const r=[];i.color.setHex(t);let o=0;for(let a=0;a<e.length;a++){const[c,l,h,u=0,f=0]=e[a],d=[];let p=0;for(let g=0;g<n;g++){const A=g*Gs/n,m=Math.sin(A),v=Math.cos(A),[M,x,S]=s(c,A,m,v,a),_=[f+m*(l+M),c+x,u+v*(h+M)];d.push(_);const E=i.vertex(..._,S);if(g||(p=E),a){const w=(g+1)%n;i.quad(o+g,o+w,p+w,E)}}r.push(d),o=p}if(i.coating!==vt.skin)for(const a of[0,e.length-1]){const[c,,,l=0,h=0]=e[a],u=i.vertex(h,c,l,a?.82:.36);for(let f=0;f<n;f++){const d=i.vertex(...r[a][f],a?.88:.49),p=u+1+(f+1)%n;a?i.triangle(u,d,p):i.triangle(u,p,d)}}return{hem(a,c,l=.0014){const h=r[a];i.cord(c,[...h,h[0]],l,l,3)},seam(a,c,l,h,u=.0014){i.cord(h,r.slice(c,l+1).map(f=>f[(n+a)%n]),u,u,3)}}}function xM(i,t){const e=i.joint("hips");if(i.coating=vt.cloth,t.bottom==="pro")cM(i);else{const n=Bi(i,kd,[[-.105,.091,.062,.019],[-.084,.142,.098,.023],[-.058,.162,.121,.025],[-.031,.17,.126,.019],[.004,.169,.121,.008],[.026,.161,.113,.006],[.039,.151,.099,.004],[.061,.139,.09,.002],[.079,.115,.065,.001]],16,(s,r,o,a)=>{const c=Math.max(a,0),l=Kn((s+.01)/.08),h=.003*Math.sin(11*r+s*14)*l,u=Ae((s+.047)/.052)*c,f=Ae(o/.17)*u;return[h+.006*u-.011*f,.009*l*a,.94-.24*f+.05*c-.17*l]});n.seam(0,1,6,cc),n.seam(8,1,6,cc)}return e}function MM(i,t){if(i.coating=vt.cloth,t.shirt==="pro")return lM(i);const e=i.joint("jacket"),n=t.body==="pro";i.coating=vt.skin,Bi(i,Ei,[[.495,.11,.073,-.002],[.52,.086,.064,-.004],[.545,.071,.061,-.005],[.568,.063,.06,-.008],[.592,.056,.058,-.011],[.62,.053,.056,-.016],[.643,.052,.053,-.023],[.681,.046,.044,-.029]],14,(o,a,c,l)=>{const h=Ae((Math.abs(c)-.2-(o-.521)*4)/.155)*Math.max(0,-l);return[.0024*h+.0028*Number(n),0,.87+.12*h-.24*Kn((o-.61)/.04)]}),i.coating=vt.cloth;const r=Bi(i,Nd,[[.016,.181,.142,.009],[.021,.184,.146,.009],[.03,.185,.146,.009],[.036,.182,.142,.009],[.044,.182,.14,.01],[.057,.177,.134,.009],[.068,.18,.135,.009],[.084,.174,.131,.008],[.096,.171,.129,.007],[.111,.176,.132,.006],[.138,.173,.13,.004],[.177,.168,.123,.001],[.223,.164,.12],[.259,.166,.119],[.293,.173,.122],[.33,.183,.125],[.369,.191,.127,.003],[.403,.194,.127,.003],[.428,.19,.124,.004],[.452,.19,.118,.005],[.473,.208,.112,.005],[.497,.217,.109,.005],[.511,.211,.103,.005],[.524,.188,.095,.002],[.536,.153,.09,.001],[.546,.122,.087,-.002],[.551,.096,.082,-.003],[.557,.085,.077,-.004],[.562,.078,.073,-.004],[.557,.059,.054,-.007]],28,(o,a,c,l,h)=>{const u=Kn(1.1-o*6),f=Kn((o-.481)/.072),d=Ae((o-.4)/.075),p=Math.max(0,l),g=Math.max(0,-l),A=Ae((Math.abs(c)-.49)/.28)*p*d,m=Ae((Math.abs(c)-.43)/.41)*g*d,v=Ae((o-.412)/.071)*Math.abs(c)**8,M=Ae((o-.336)/.028)*g,x=Math.sin(7*a+o*5)+.57*Math.sin(13*a-o*7)+.25*Math.cos(a*17+11*o),S=Ae((o-.247+.12*c-.056*l)/.024)*Math.abs(c)**1.3,_=(.7*Math.sin(a*8-17*o)+.36*Math.sin(a*11+12*o))*u,E=x*(.0011+.0023*u)+.005*_+.006*S,w=(.01*Math.sin(a*3+.38)+.006*Math.sin(a*5-.3)-.009*l)*u,y=f*(-.035*g*g+.003*p);return[(.008*A+.007*m)*(n?1.38:1)-.009*v-.003*M+E*(1-f),w+y,1-.21*v-.076*M+.064*_+.035*x-.07*+(h===3)-.17*+(h===29)]});r.hem(2,ja),r.hem(28,14210512,.0024);for(const o of[-1,1])r.seam(o*7,1,18,ja),r.seam(o*7,21,26,ja,.0019);return e}function wM(i,t,e,n){i.coating=vt.skin,n||Bi(i,Ei,[[-.267,.045,.049,.002],[-.235,.047,.052],[-.211,.049,.056],[-.183,.05,.058,-.001],[-.144,.049,.054],[-.119,.044,.048]],10,(r,o,a,c)=>{const l=Ae((r+.194)/.049)*(1.1-.29*a*t),h=Ae((r+.257)/.021)*Math.max(0,-c);return[(.0025+Number(e)*.003)*l-.0024*h,0,.97-.08*h-.25*Kn((r+.197)/.052)]}),i.coating=vt.cloth;const s=Bi(i,Nd,[[-.183,.064,.067],[-.179,.071,.072],[-.17,.072,.074],[-.165,.07,.073],[-.146,.068,.071],[-.12,.071,.073],[-.095,.07,.078,-.001],[-.066,.073,.081],[-.036,.073,.082,.001,-t*.003],[-.009,.07,.08,.002,-t*.005],[.017,.065,.074,.002,-t*.008],[.033,.054,.062,.002,-t*.012],[.046,.039,.049,0,-t*.016],[.054,.023,.031,0,-t*.022],[.057,.012,.017,0,-t*.027]],16,(r,o,a,c)=>{const l=Kn(-r*5.8),h=Math.max(0,-t*a),u=Ae((r+.053)/.05)*h,f=(Math.sin(6*o+12*r)+.48*Math.cos(10*o-7*r+t))*.0035*l;return[f-.01*u,l*(.012*a*t+.004*c),1-.29*u+.06*f/.004-.052*h]});s.hem(2,ja),s.seam(t*4,7,13,14276304)}function bM(i,t,e,n){const s=n?[[-.035,.042,.044,.001],[-.019,.041,.043,.003],[-.007,.042,.043,.006],[.005,.043,.044,.007],[.018,.043,.044,.004],[.033,.044,.047,.001],[.057,.047,.052],[.084,.049,.055],[.111,.05,.057,-.001],[.144,.049,.054],[.172,.044,.048]]:[];i.coating=vt.skin,Bi(i,Ei,[[-.241,.03,.036],[-.217,.031,.036],[-.199,.03,.036],[-.173,.032,.039,-.001],[-.143,.037,.043,-.003],[-.107,.044,.047,-.005],[-.084,.046,.048,-.005],[-.052,.044,.045,-.002],...s],10,(r,o,a,c)=>{const l=Ae((r+.106)/.067)*Math.max(0,a*t-.38*c),h=Ae((r+.185)/.053)*Math.max(0,c),u=Ae((r-.103)/.05)*Math.max(0,-c),f=Ae(r/.023)*Math.max(0,c),d=Ae(r/.014)*Math.max(0,-c);return[l*(e?.007:.0037)+h*.0016+.004*u+.003*f-.005*d,0,.985+.055*l-.08*h-.095*d-.21*Kn((r-.118)/.05)]})}function _M(i,t,e){i.coating=vt.cloth;const n=[[-.109,.048,.053,-.004],[-.104,.052,.055,-.004],[-.093,.053,.057,-.003],[-.077,.055,.058,-.001],[-.054,.058,.06,.001],[-.027,.059,.059,.003],[.003,.057,.057,.003],[.026,.055,.056],[.037,.051,.046]];if(e)for(const s of n)s[1]+=.007,s[2]+=.006;i.loft(Ue,n,10),i.loft(Ft,n.slice(2,4),10,0,10,.0023),i.loft(Ft,n.slice(-3,-1),10,0,10,.0023),i.coating=vt.rubber,i.loft(1448222,[[-.086,.021,.008,.051],[-.066,.038,.015,.051],[-.035,.05,.018,.052],[-.007,.049,.021,.052],[.018,.041,.016,.05],[.035,.026,.008,.046]],10),i.loft(3553855,[[-.066,.024,.005,.063],[-.041,.037,.01,.064],[-.014,.038,.011,.065],[.002,.034,.01,.063],[.019,.021,.006,.059]],8);for(let s=0;s<2;s++){const r=t*(.018-s*.012);i.cord(5527643,[[r,-.033,.074],[r+t*.004,-.021,.075],[r+t*.004,-.01,.074]],95e-5)}}function yM(i,t){i.coating=vt.cloth;const e=[[-.282,.034,.037],[-.267,.04,.042],[-.254,.041,.042],[-.232,.041,.044],[-.221,.041,.044],[-.206,.042,.044],[-.202,.039,.042]];i.loft(Ft,e,10),i.loft(3488320,e.slice(2,4),10,0,10,.0018),i.coating=vt.rubber,i.loft(Ue,e.slice(1,6),10,t===1?-4:1,3,.003),i.loft(4409422,e.slice(2,4),10,t===1?1:-4,3,.004),i.cord(Ft,[[.041*t,-.231,.017],[.046*t,-.231,.012],[.047*t,-.254,.012],[.041*t,-.254,.017]],.0025)}function SM(i,t){i.coating=vt.cloth;const e=[[-.086,.016,.032,-.006,.004*t],[-.077,.023,.045,-.006,.003*t],[-.063,.025,.047,-.006,.002*t],[-.047,.026,.046,-.006],[-.031,.027,.043,-.006,-.001*t],[-.018,.028,.039,-.004],[-.006,.032,.037,-.002],[.014,.031,.034]];i.loft(2435373,e,10),i.loft(1645857,e.slice(3,6),10,0,10,.0014),i.coating=vt.rubber,i.loft(Ft,[[-.077,.006,.02,-.006,-.019*t],[-.065,.013,.034,-.006,-.022*t],[-.046,.015,.04,-.006,-.027*t],[-.026,.014,.038,-.005,-.028*t],[-.009,.011,.029,-.003,-.027*t]],8),i.loft(3751232,[[-.062,.005,.023,-.007,-.034*t],[-.05,.009,.031,-.007,-.038*t],[-.039,.009,.032,-.006,-.039*t],[-.026,.008,.029,-.006,-.039*t],[-.016,.004,.021,-.005,-.037*t]],8),i.loft(Ue,[[-.063,.011,.011,-.061,-.019*t],[-.057,.014,.013,-.057,-.018*t],[-.041,.017,.017,-.049,-.016*t],[-.026,.018,.019,-.04,-.009*t],[-.014,.014,.012,-.03,-.004*t]],10),i.coating=vt.skin,i.loft(Ei,[[-.093,.005,.004,-.067,-.035*t],[-.09,.01,.009,-.068,-.034*t],[-.081,.012,.011,-.068,-.029*t],[-.071,.011,.011,-.065,-.023*t],[-.062,.012,.011,-.062,-.019*t],[-.054,.011,.01,-.056,-.016*t]],10),i.loft(14392443,[[-.088,.003,.001,-.076,-.031*t],[-.082,.006,.001,-.079,-.029*t],[-.076,.005,.001,-.078,-.026*t]],7);for(let n=0;n<4;n++){const s=[-.038,-.015,.007,.027][n],r=[-.079,-.081,-.079,-.073][n],o=[.075,.081,.075,.061][n],a=[.01,.0105,.0097,.0085][n],c=.025+.0035*n,l=(n-1.5)*.0016,h=[];for(const[f,d]of[[1,.41],[.976,.74],[.915,.91],[.735,.98],[.47,1.05],[.27,1.03],[.08,1.08]]){const p=c*(.18*f+Math.max(0,f-.42)*1.13+Math.max(0,f-.78)*.75);h.push([r-o*f,a*d,a*d*.96,s+l*f,t*(.004-p)])}i.coating=vt.skin,i.loft(Ei,h,6),i.color.setHex(14261116);let u=0;for(let f=1;f<=3;f++){const[d,p,,g=0,A=0]=h[f],m=A+t*(p*.87+5e-4),v=i.vertex(m,d,g+t*p*.58);i.vertex(m,d,g-t*p*.58),f>1&&i.quad(u,u+1,v+1,v),u=v}i.coating=vt.cloth,i.loft(Ft,[[r-.018,.012,.011,s,.003*t],[r-.013,.014,.012,s,.004*t],[r,.017,.012,s,.006*t],[r+.014,.016,.014,s,.004*t]],6),i.cord(4211784,[[t*.019,r-.005,s],[t*.023,r+.002,s],[t*.025,r+.015,s*.75],[t*.024,r+.027,s*.6]],.002)}}function EM(i,t,e){i.coating=vt.cloth;const n=e.elbows==="none",s=i.joint("sleeve");e.shirt==="pro"?hM(i,t):(wM(i,t,e.body==="pro",n),n||i.loft(Ft,[[-.314,.047,.049,.003],[-.27,.05,.054,.002],[-.246,.05,.055]],10));const r=i.joint("elbow");e.shirt==="pro"?fM(i):bM(i,t,e.body==="pro",n),e.elbows==="pro"?(e.shirt==="starter"&&(i.coating=vt.cloth,i.loft(Ue,[[-.112,.055,.057,-.004],[-.065,.058,.059,-.003],[-.022,.056,.056],[.026,.052,.054]],12)),uM(i,t)):n||_M(i,t,e.shirt==="pro"),e.gloves==="pro"?dM(i,t):yM(i,t);const o=i.joint("glove");return r.add(o),e.gloves==="pro"?pM(i,t):SM(i,t),{upper:s,lower:r,hand:o}}function BM(i,t,e,n){i.coating=vt.skin,n||Bi(i,Ei,[[-.417,.055,.062,-.003],[-.389,.057,.065,-.003],[-.364,.061,.071,-.004],[-.331,.064,.078,-.006],[-.294,.068,.081,-.006],[-.264,.066,.078,-.007]],12,(o,a,c,l)=>{const h=Ae((o+.407)/.034)*Math.max(0,-c*t-.27*l),u=Ae((o+.344)/.066)*Math.max(0,t*c-.31*l),f=Ae((o+.455)/.027)*Math.max(0,-l);return[.006*h+(e?.006:.003)*u+.004*f,0,1-.22*Kn((o+.341)/.045)-.13*Math.max(0,-c*t)]}),i.coating=vt.cloth;const s=Bi(i,kd,[[-.321,.077,.089,-.006,.006*t],[-.317,.082,.094,-.006,.006*t],[-.31,.083,.095,-.006,.006*t],[-.303,.081,.093,-.006,.006*t],[-.28,.083,.097,-.006,.006*t],[-.251,.082,.096,-.005,.006*t],[-.22,.084,.099,-.005,.006*t],[-.168,.086,.106,-.004,.006*t],[-.148,.088,.103,-.002,.006*t],[-.128,.088,.108,.002,.006*t],[-.096,.091,.112,.006,.004*t],[-.069,.091,.117,.012,.004*t],[-.034,.088,.113,.012,.002*t],[.009,.074,.098,.014],[.024,.059,.074,.009],[.034,.035,.046,.009]],16,(o,a,c,l)=>{const h=Math.max(0,t*c),u=Math.max(0,-t*c),f=Ae((o+.112+.045*c*t-.016*l)/.02),d=Kn((-o-.03)/.21),p=d*(Math.sin(7*a+o*7+t)+.58*Math.sin(11*a-o*13)),g=.003*p-.005*f-.004*u*d,A=d*(.007*c*t+.006*l+.003*Math.cos(a*3+t));return[g,A,1+.07*p-.095*f-.21*u+.035*h]});s.hem(2,4474964,.0016),s.seam(4*t,0,13,4014672,.00185);const r=[[t*.093,-.181,.007],[t*.094,-.153,-.009],[t*.091,-.124,-.036],[t*.079,-.092,-.062],[t*.069,-.064,-.078]];if(i.cord(cc,r,.0039,.003),i.cord(4540502,r.map(([o,a,c])=>[o+.001*t,a,c+.004]),.0012),t===1){const o=[[-.039,-.098,.108],[0,-.105,.118],[.036,-.109,.11],[.059,-.111,.095]];i.cord(cc,o,.005,.004),i.cord(3883088,o.map(([a,c,l])=>[a,c+.004,l+.002]),.0017)}}function CM(i,t,e,n){const s=n?[[-.038,.047,.052,-.002],[-.024,.048,.052,-.004],[-.011,.05,.053,-.005],[.002,.052,.056,-.005],[.016,.052,.056,-.006],[.03,.053,.058,-.005],[.048,.055,.062,-.003],[.076,.057,.065,-.003],[.101,.061,.071,-.004],[.134,.064,.078,-.006],[.171,.068,.081,-.006],[.201,.066,.078,-.007]]:[];i.coating=vt.skin,Bi(i,Ei,[[-.275,.038,.046,.007],[-.241,.043,.052,.009],[-.211,.048,.057,.011],[-.181,.052,.061,.014],[-.155,.054,.063,.014],[-.132,.055,.062,.011],[-.11,.053,.058,.008],[-.085,.05,.056,.004],[-.056,.047,.051],...s],12,(r,o,a,c)=>{const l=Ae((r+.161)/.064)*Ae((a*t+.39)/.44)*Math.max(c,0),h=Ae((r+.13)/.056)*Ae((a*t-.57)/.42)*Math.max(c,0),u=Ae((a*t+.22)/.26)*Math.max(-c,0),f=e?.012:.008,d=Ae((r-.075)/.052)*Math.max(0,-t*a-.3*c),p=Ae(r/.033)*Math.max(0,-c)**4,g=Ae(r/.019)*Math.max(0,c);return[f*(l+h)+.002*u+.006*d+.008*p-.007*g,0,.97+.042*u-.055*Math.max(0,-t*a)-.09*g-.18*Kn((r-.123)/.05)]})}function TM(i){i.coating=vt.cloth,Bi(i,14145230,[[-.406,.034,.037],[-.336,.039,.043,.003],[-.321,.041,.046,.004],[-.31,.04,.045,.005],[-.296,.044,.051,.006],[-.284,.044,.053,.007],[-.273,.048,.056,.008],[-.267,.049,.059,.009],[-.251,.05,.06,.009],[-.244,.048,.057,.009]],12,(e,n)=>{const s=Kn((e+.278)/.005),r=Math.cos(10*n)*s;return[65e-5*r,(1-s)*.003*Math.sin(3*n+e*16),.9+.08*s+.059*r-.12*Kn((-e-.345)/.05)]}).hem(8,13684423)}function DM(i,t,e){i.coating=vt.cloth;const n=[[-.097,.053,.059,.006],[-.093,.057,.062,.006],[-.076,.056,.062,.003],[-.059,.057,.06,.001],[-.031,.058,.061,-.002],[-.007,.06,.064,-.002],[.022,.06,.067,-.002],[.046,.059,.066,-.002],[.06,.058,.062,-.002]];if(e)for(const s of n)s[1]+=.009,s[2]+=.01;i.loft(2237740,n,12),i.loft(Ft,n.slice(1,3),12,0,12,.002),i.loft(Ft,n.slice(6,8),12,0,12,.002),i.loft(Ce,n.slice(1,3),12,t===1?2:-4,2,.003),i.coating=vt.rubber,i.loft(Ft,[[-.093,.026,.009,-.05],[-.071,.046,.019,-.048],[-.042,.059,.029,-.041],[-.008,.065,.035,-.04],[.024,.061,.03,-.041],[.045,.048,.016,-.05],[.051,.033,.01,-.054]],10),i.loft(3158841,[[-.078,.022,.005,-.062],[-.065,.038,.012,-.06],[-.041,.049,.017,-.061],[-.014,.052,.021,-.06],[.008,.051,.021,-.059],[.029,.046,.014,-.06],[.041,.031,.007,-.062]],10);for(const s of[-1,1])i.cord(5198165,[[s*.035,.022,-.072],[s*.043,.007,-.072],[s*.044,-.014,-.072],[s*.04,-.035,-.072],[s*.032,-.053,-.072]],.0017);i.cord(6644581,[[t*.023,-.025,-.079],[t*.016,-.014,-.08],[t*.013,-.009,-.081]],95e-5)}function PM(i,t,e){const n=e.knees==="none",s=i.joint("thigh");i.coating=vt.cloth,e.bottom==="pro"?AM(i,t):(BM(i,t,e.body==="pro",n),n||i.loft(Ft,[[-.476,.056,.055,-.004],[-.413,.064,.067,-.003],[-.393,.064,.068,-.003]],12));const r=i.joint("shin");return i.coating=vt.cloth,e.bottom==="pro"?mM(i,t):CM(i,t,e.body==="pro",n),i.coating=vt.cloth,e.socks==="pro"?gM(i):TM(i),e.knees==="pro"?(e.bottom==="starter"&&i.loft(Ue,[[-.094,.058,.063,.005],[-.064,.057,.06],[-.018,.061,.062],[.038,.057,.055]],12),vM(i,t)):n||DM(i,t,e.bottom==="pro"),{thigh:s,shin:r}}const FM=[{mesh:0,scale:[1e-5,1e-5,1e-5]}],RM=[{buffer:0,byteOffset:0,byteLength:14096,target:34962,byteStride:8},{buffer:0,byteOffset:14096,byteLength:7048,target:34962},{buffer:0,byteOffset:21144,byteLength:20400,target:34963}],IM=JSON.parse('[{"byteLength":41544,"uri":"data:application/octet-stream;base64,3A0q/S7cAABcD837f9wAAE4MCvzN2wAAHQwO/bzbAAAQETb8cd0AALsQaftp3QAAHBJ1+mnfAAAuEpf7kN4AAAkSI/oC4AAA+BJj+nLgAAASEnv5Q+AAAI0RlvmO3wAA5Q+n+HDdAAAaENv3FN4AANAKRfiU3AAAYgzS+BTcAABPDsn4ZNwAAG8JGfm/3AAAAAfe+bPdAADhBzL469wAAB4JsPsO3AAAuAd2+uTcAACMBiH6Ot0AAKMFIfkY3QAAfBA19zvfAADmEnj48OAAAGsHvPYa3QAASgxM9qrdAACDBKb6u9wAABgIT/1A2wAAfgTn+bjcAADRAiH63toAAMEEAvgF3AAArAOn/E3aAACGAkb8ANoAAPgBJvsm2gAACAHs+XjZAAAsAZf49tgAAKYCEffj2AAAeQLo84nVAAAAAJP7eNkAAAAAz/k72QAAAACD9wfYAACpFIT6C+EAAEsVW/sW4QAA8BFF/djdAACjBTH84tsAAOMFbf6D2QAA4wqs/1/ZAAAaCk39sNsAABQOy/392wAAJBFm/5nbAADiE5X+l90AAG4USACj3QAAbRHnAEDbAAC6F4/+k+IAAAcORgF12QAAawZpATvYAABHBD7/iNgAAKcVwvZ/4gAACBgk/XrjAAAAAHT/lNgAAJoU6gH+3QAAbBHDAn7bAAAVDkgDrNkAAI8KeAdh2QAAzAIwAvPXAAAAACMCRdgAAIsGuQVY2AAA9Rb0Cj7nAAB2FpcJX+UAAHkTzwoR4AAAwRQLDuDiAABFEBsOW94AAMUQHxCv3wAAHQxpD2XcAABnDMMRe90AAPUWHPf84wAAxBZiAMngAACYF6YCnOIAAGsZcwNl7gAAWRhjBkzpAABxGGMHI+sAALIXOg4b7AAAJBZFCKXjAADdBF/tYNQAAM8D6Oxy0gAA2QMW8FzUAADQBVTwLNoAAJkG1Oz82AAAewN+8v7VAAC5AsPvstIAAK8CD+7K0QAAdAHk7SbRAACYAXvv8dEAAGsCW/Ku1AAAkwJ97GrRAADoA+XqRtUAADoCd+rW0gAAYQPf607SAABWBprrRNgAAJUGdeou2wAA/wWZ6sHZAAAAAOnpR9IAAAAA0eos0QAA+QDj6mPRAAB3AmPq8dQAANkBfulp1QAA+AIj60LXAAAxAiXordYAAJMFNukR2gAASwSb6f/YAACKBCrqtdgAACYFZerE2AAAtAQY6xzWAACNA9noA9gAAJQF+uvw1QAA7wfy74bbAABzC9PuTdwAAKYOKu1R3QAA2gsx6TbcAACoBPnqgNcAAPsDaeub1wAACQNc69/VAAByA3zrkdcAAL0J695A3AAAYAv83GXdAAB8B9vdeNoAALwCFeWO1gAAAADN5JPWAAB0AavmldYAAPoJ3uCp2wAAtwUo4pPXAADGBbjiXtcAAH0Fz+BJ2QAAHwen3zvaAACnCeLfmNwAAKwIQeBj3QAACgkN4OXcAABlCF7gadwAAFkJLuB73AAA2gOg5n3XAABHA03j9dUAAB4Cy+BS2AAAYAMN4qfWAAAAAG7in9UAAAAAF+NV1QAA6AF745nVAABxBUPeBtkAAP0Ejt/o2AAAkgSX4H/ZAABeAoff99cAAKQCHN7j1wAAXQJj3F3ZAABhBdXc5NkAAAAAFtxd2QAAwQId3VPYAADi/cvgUtgAAIIGu+Dy2wAAAABt4BPYAABXA7LgddkAAAYCreDM2QAA5gTK4NPZAAA6BLPgEtoAACMHOOA13QAAAABc4KDZAAAAAPfgfdkAAKkJpN943gAAYwJ84G3ZAACeCHfgvdwAAPEFAeG/2gAArAJb4izaAABoBBjiMNsAAMkDOuKX2gAATgoC38neAACtCBTizNwAAJsIreA53QAAEwoZ4HPeAADzBiTiW9wAAD0HWNzq3QAA/Aoh4fPeAAB6C4HgJt8AAGP/oeWx2QAAswKw3U3aAAB3AwXmONoAAFwKuN0G3wAA4QVe5BTbAAA3BX3cCNwAADMHtdpQ3wAAhAWN2jreAAAAAJXlh9kAAJMCN9y52gAAYAri3FTfAADcCCvcqN4AANIJp+Vp3QAA7gB79Kb+AAAAACL0nP4AAAAAtvSz/wAAPAIJ9ND/AAAbCYPoldwAACQK6+fS3QAAWgfG6HzbAABCBKPoXNoAAFYFKdoL4gAAUQdD20vjAADvCPHa5t8AAJIA5Of02QAAAACi5yTaAAAAAFrdSusAAKIC/tfO4AAAAAC812vhAAD7Ae/Z19wAAEYAm+tR3QAAAAA365HdAABLAnjsed0AAPQKZ93u4wAAhQoQ3IfgAAAnCebbsuMAAMUIXuuH3wAARAqJ6h3gAAAAADnc99kAAHYDk+zF3QAACweN4brrAAAKBTHguusAAAAAUd182QAA2AxU5pjiAADxC4/kheAAAIMMvuGH4QAAyg1r4wnkAACtCJ7ipusAAAAA9d6+2QAA/A3X6M/mAAAcDgvmm+gAADYAdO8Y4wAAAADQ7jHjAAAAADvgMNkAAIEClvA84wAArgoh4zvrAAAlBtrv1+MAAMIKsu2R5AAAtgOp8GfjAACnBbzrffUAALkCVPVt/gAAaQS79Ir9AABOB8LrrfQAADYPduqU7QAAVw6e6fvvAABPAEbxausAAAAAlvAW6wAAXgOT8qjrAABXCT7x+OsAAO8ExfKv6wAAUAwU7z/sAACoABfwqfMAAAAAgO9n8wAAAADx3YLXAACBA+rwOPQAAAAF+vBE9AAAAAi68Dz6AAApCRjrofMAAEAG4fKp+wAAywq47pb0AACJDHDt1PQAAEgJku909AAAqgMS867/AAAAANLcv9cAAD0P7upJ9gAAUw2/66v3AABxCcHrIfwAABwLX+uN/AAA7gcY7OH7AAAGA9jsdPsAAFgFUPGw/wAAVw0F65/9AAD8C53rtP4AALEAdOwa+wAAAAA+7Kz6AABHBXvsb/sAAL0Gme56/wAAtwUv7WgAAACiAkfuLAAAAPoDJO52AAAAAABm7vD/AABjAZXuWAAAAA8GIusiAAAAaQYh7Dv7AADkCHHrnAAAAAAAHetu/wAApgMJ6xYAAADOB2EQctsAANQH+xJ+3AAAXgLP2SzaAABNBTHawdoAABoKYNpM3QAA0wKX0CniAACnBezRmOMAADcFR9Si5wAAkAJn0gjmAABfCOLzg/sAAJEKUfDF+AAA+guL8bH5AAAbCqHz+PsAAGEGU/V9AAAAnQjS9DAAAAC0CsHzywEAAKcHhfWhAQAA8wVr8b0AAABtBnDzmAEAAKMFefXC/gAARQcm9QH+AADsCEL0gf4AAAwHcPVE/wAADwVp80b/AACwBZ70zv8AAE0Pv+9R+QAAowRR2GbsAADJA1feAPIAAAAAxNqT7wAAWQKA1TjqAABtAgnnjPgAADkBAeb89wAAWAU79Rv9AADcFOkPX+UAAMAFEPAaAAAA4hD/7rgEAADFCCn1mQMAAIAG0PTkAgAAygZ98R4DAADDBgDv+wEAADcJb/QKBgAAAgd89X8EAACEBgzzIQQAAKgGgfUFBgAA4AUv9OoEAACZBs7vJAUAAEAH++5bBAAAJwtO8GQLAABdBlzyrgwAANcFWfWHBwAA+ATL9NQFAACsBTTw1AUAAOgCIPUmBwAAlwTx74EGAABiBtvtnBMAANcDzfRPCgAATgPV7w0HAABOAr/s7xYAALf+NvTzCwAASQE29PMLAAAAAFP1ygcAAAAAMu8mBwAA0wBC7ykHAAAWHpX/uQkAAKMdqAYwBgAATB1GDFkJAAAxHR4J4w0AAEAcYhC7DAAAhBoIDUISAADcG5vynPcAAOwaLvch7wAAdRyB9VX6AAArHGz7aPgAAAsbKhMz/gAA4RvtEpMFAADEHEIOSgMAAAAc8A0S/gAAwhqW7RDzAAA9GzDuHvgAAPAZLfR7EQAAoBZX9WYWAADxEpryShoAAM4ZPAXH8gAAkxPB9rwbAAB6D7DsDfUAADsSg+xA9QAAvBEj7XcJAADgDtrsDQ4AAPYJ8uvXFAAAawee6ycXAAAxFAf4U+EAAPEVXvM34gAAQRSj8YDgAABBEK/ymN4AAAoUqewr+AAAyxTc67z7AADlFQbrOPQAAPAC88+g3wAA8wUH0fvgAAB2CLLTpOMAAGQKndcO5wAAognE2hvrAAARCIfV3OYAAG4IoN/87wAATwdM2YvrAACRCongMu8AANQLU9ys6gAA1QjM5cLzAAA1BZXpE/gAANQDW/BL/AAAtAOv7PL6AABFA4HpqfkAANgEkeMK9QAA3Ab+5H70AAArBlPeifAAAOMGH+uy9wAAWgTh9Nz9AAD0BYL1nf0AAMwEKvVP/gAAOAcj9dP8AACKEfft0f8AAOsTnuzQAgAAXB5nA/sEAAAVHgH8oQQAAHwdn/3bAAAADRwA7QH8AADpGdwVxA8AAKcXVRB9FgAADBpJ62/4AABCGi/rfPsAAPkUsAbfHAAAQRblC3kaAAADDxcPLSEAAKER6AcCIAAALRaL63EGAAD4AkzrYB4AAAAAXevYHgAAfgIM6xEbAAAABzDwPSAAAJsH/PMCIgAAngMR9MAiAABoA3DwySEAAJwI++pGGgAA5g4R63ATAABPFQ3rkgwAAJsEFu3TFQAAQwUy648ZAAAjGuX4wxIAALATtvu0HAAALwRc+O8kAAChBLn9GSYAAAAAvf3zJgAAAABJ+OolAADiDkLz9h0AAAcQp/xAIAAAXgw2/c8iAAA0G3nzGg4AAA0ckfftDgAAUBQrAXYdAADLECgC0iAAADQYowTgFwAA+QTrAyImAABLBZQKMiUAAAAASwr8JgAAnByg+/QOAAAfHSH/Ag4AADUN+AJPIwAAvxNZEyQaAAA8EBcWchwAAKEdDAI2DAAArRuHBWUQAAB0Ec4VTuQAAIcVaBKr5wAAowOZE1rcAAAAAN8OXNoAAJgMyxSN3wAAtAw+GMjiAACxFesU4eoAAEIabQwE9gAAwhm+Ejz4AAAvFwPrDAIAAE4YAOvaBAAAvBf16lAJAACPHGb2ngsAABsdH/uFCwAAsBicETDzAAAAAP3zLSQAAOIBNvWHBwAA3xlG7agLAAAOG13vlwcAAIocqfP8CAAAThok8KsMAADhCJD9kSQAAG0JjgMDJQAA9QpeEJgiAAAfAp3vLgcAAAAAKdrs2QAAAAAW5gb4AAAAAMDPXN8AAOYFTvev3AAAUAW79uzbAACVDOLZ8uYAAMMKFdYK5AAAnwgX03bhAAAOBgDRSd8AAAADL9AX3gAA7QYW7CDbAADpA4zxRP4AAF8EI/LE/gAAjR7Y+NcGAAAZHiD7WggAAGMMDxgWHgAAbwzo+1DdAABUCPP5kd0AAJMJXPkC3QAAMA4P+YHcAADLCNH69dwAAGYMK/l33QAAehBu+ezfAACUEQ36UOAAAEQOGfns3QAAHgmi+W3eAAC6CBH75t0AAL8RRfoJ4QAAWggc+ibeAACOEQj7cuAAALAKsvtd3QAA5Qfd+8DdAABjCjL93twAAPgLB/dm3QAAPgpS95PdAAAQEU/4qN8AAPMPoPfu3gAAQAyU/djcAAByD8H7Ut4AAHEPSf3e3QAAMhJE+0LgAABvElX6e+AAABIHtvqe3gAAYBLr+fLgAABABzb5td4AABIKqP4d3gAAEwwC/yPeAAAbEmb8k+AAANgSZ/oq4QAA6g38/mzeAABYCLr9c94AAOIL1vU+3wAA/AlD9lvfAAB+EcD3jeAAACsQzvYC4AAAaw8//yPgAABMB7383t4AAPYHRvfF3wAAnBDN/aLfAAB2Bqz51N8AAMwN2P/C3wAA7AZv/SzgAAAfCID+098AAMwJtfVE4gAAywfq9hXhAAAPBkb7ueAAANYSjvoi4gAANBKF+DLiAAAoEv78dOEAACEGsfkL4QAA6Qma/6LfAADfC9//lt8AAMwLPfVm4gAAeRGN9+zhAAA9EHf2iuEAAMsLPgDP4AAALQgc/+7hAAAKEH/2xuIAAAIHCf4O4gAA0gfu9v7iAABMBun8LuIAAIgS0/qJ4wAAHRFe/qfiAAAVBgv6POMAAOIQ4PeK5AAAwwkb9grkAACmC6/1ReQAAHcNVgDi4QAACw/d/wviAADECQwA0eEAABQG7fsI4wAAMQfP95rjAAB7CB//pOMAAIsO3v+04wAAMBHH/TbkAACQCzAAnOMAAMEP6faP5AAAARBj/hLlAAAfCof/v+QAAP4M1v+55AAArgZX++nkAADkByD+vuQAAAcP6Pdn5gAAphCT+RzmAABWCPL3mOUAAAkKNPf75QAA/xD+/FflAAAlEbD61uUAAJ0L9PY65gAAFweW+T7lAACrDTX78OcAAM4PifoE5wAA0wxK+crnAABCDXX9YecAAKUN5/4Z5gAA1A/r/IvmAADHCx74O+cAAK0Lefna5wAA3QmW+ArnAADmCnD9WecAALkK2/4i5gAA8Qf1+oHmAABzCmz70+cAAL0JY/4w5gAAcAgi/UjmAACBDTj3Y+YAABgZ5epE8wAAvxC09pLfAAByA5bw2v0AAOwDjvNK/QAAFQUg8yb8AADHDHXhMO4AACMOHepP8wAALQ6z3UzpAAAAALrrtdAAAOUKzN/93gAAewvH3uLgAAB+DD/g7uMAAPcMa+TP6QAAows/6t3xAABsCszt2fgAADsJ1Oxe/wAATgz86hb9AAAVDpPravUAAN0NT+y47AAA2wxl65flAAClC3LoN+EAAEMLOeOt3wAAggnm37/cAAB+CrffmdwAABED6O5L/QAA8AWd7EPWAAAUCw/iPd8AAKUKKOKB2wAA/wYNCnPZAADPCJr5uN0AALMG2ffY3AAA+gtj9NLdAACnByXz9NsAAJgIKPTv3AAAvAVL9J3aAABqA9HzgtYAADIBPfLG0wAAzAgw9V/dAABzBij2tdwAAEMPiQpi3AAAIwc95kfZAAC9BwjpStsAACwBvedf1gAAbgBv6LzVAAA/CTHiQ9oAABsL2eXI2wAArRIVCQnfAAA+BmTxldoAAM4Hgfh33gAAyxXwBgriAABnFc4Fm+AAAMQCvtey2QAAAACF1+3YAAA7GlL4BusAAKYZ/Pj/6AAAsBkT/pbnAAA3GmT+G+sAAD8FdtgX2wAAIQq32IHeAAB2DK7aY98AAMcOVt8/3wAA5w1S4eXdAACMC//ixtsAANkMs+aU3AAARgoF6LzbAABUGF4Ef+UAAOAXM+xM6QAA3Bfo6q3sAAArFibpYusAAFQW7el15wAA/RmH8QLsAAAEGWnwSOgAAFcZ1+6u6gAABhjd7YrmAADrFb/ruOQAACoDV9N62gAAAAAk087ZAAAAAHvV8NgAABoDftWW2QAAMw+C4eHeAAAZBgXUudsAAC0GptED3gAAEAPf0LvcAACSChvXX98AAO0Kn9XD4QAAzwr41UjgAAClCArUkt4AADcQeN9I4gAAuAg909ffAACMFQvuqeIAAJ0XCvBk5AAAdxmF6x/wAABhBVPzzNkAANkXH/TL5AAA5haq8S3jAACkGSYC7OoAACsXRept8AAAvhTt6b/wAACMFLjmuugAAGEU5ec65QAAAACf0HDcAABNEJrhieAAAKEFLdYh2wAA9A0A5HfdAACADwfeDOYAAMkMt9j+4wAAAADzz9LdAABKESPkyeoAAAkTNOiG7gAA0AdHFqHeAACNAxQXcd4AAAAAWhd+3gAAZBL35fziAAAAAHjwVyIAAAAAdu37IAAAPwNC7W0gAAAUBh3rCR0AALUG6OxEHwAAtQlc7PwcAABCDk7vXxwAAAMN3useGgAALhKM7nIYAADhEH/r2RUAADUYVu3EDgAAJxdJ6+oNAAACGX3rvgoAACMZY+sUBwAAihmF7D4IAAB7Dxnk+t4AAJQOJefC3QAAThCn50bfAADrELjk6eAAAEgRSeLg4gAAYxDX7V/eAADMEbbwBt8AAMISm+6o3wAApxIQ5KLlAADbDn/1xt4AAKQOVvaG3gAA+A0O9oHkAAA+Dpv1l+IAAFIOrfVE4QAAXg4m9nnfAABVE1jsMuEAAH8P0+ri3QAAAwgS40rZAADBBSzijNsAACYGrBGKIwAAAAA5EhMkAAAgHUMI6wEAADYbfwcO+AAAaB1kBPb+AAC0HRoBYP8AAO0ctP9z+wAA6hkw7FUFAAByGlrtiAYAAGoZXOuQAwAArR29/MgCAAB+HsT2UwcAAAYeDfRlBwAAACEg+10FAABQIkz68QYAAFoiuvvjBQAASxsX69D+AABhG2vrSv0AAIoc3+z+AgAAKxyb69sBAACoHjDuEwQAABsfZes6AgAAiSC/7zkGAAC1Hi38PAAAACAgi/zr/wAA5x5r++7+AAArHuf7/f4AAIUeROuu/wAA1x02+uf9AACxHW77r/0AALQcAe66BAAA1yDH+HAGAAA2IpP4qAcAAA4dFO1V/QAA6x2362z+AAC2HGHrx/0AAHofkPHwBQAAjiBQ8QEHAAAVHoX3DP4AANAeQvkW/gAAXh2x7kL+AAD/HNDz7v0AAEMhAu2jAwAAKCT79+4GAAD/H5frfwIAAOgcT/nG+wAAUR2a9t79AABkI1L8tgMAABwiI/0vBAAADCTE+lcFAABgI6j1uAcAANwhWPYKCAAAQiHq85YHAADhIqTzxgcAABYiAvHrBgAABSFs+9z/AACJIq389AEAAKYh7/1AAgAARiBp+icAAAAoHxv5ff8AAJ0hMvsaAgAAZSIS+6wDAACPIYztJAMAAOUgkeyAAgAAAh9+7QMAAAAAHlHtQf8AAKUds/E6/gAA1SEL75AEAADaIrH3dwYAAJohuPmjBAAA2iJ99dcGAAD+Ilvz5QYAALEin/FlBgAAPx4Z90T+AACgHKfzWP8AAKwf/O25AAAAJSDa7rcBAACEIOTtDQIAAMocuO/7/gAA6x2/7mf/AAApHiTuTv8AAJEe0/mbAAAAqx6t+LX/AADQIc3wYgUAAK0iw/LYBAAAWyIQ8zYGAADmHI3zgf4AAFsgfe/UAgAAMCGS8CkEAAAUIcHvVAQAAJ8enPcD/wAA+SFO9x8GAABeItL2vgQAAHEfOu7K/wAAayAi8I4CAAAfID3vZgAAAAYcYvBAAgAAUxtR8oEBAACMGx/xfAIAAMsdRvXi/wAAzhwI9BkAAAAUG2TxOwAAAJUeJfQhBAAAIh6A8esDAAALHHDxJgMAAEAduPBOAwAADB3k9HgDAACcIcD0LQQAAEIeivb2AAAAyx3K9QIBAADfHVv2jgAAABUh8/J4BAAA8SA+960CAABqH9v1dAIAAOMebu9ZAAAAih4W8PABAAC2Is30MgUAANob2O99/wAAZxzr8sz/AABaG5jy7QAAAAghavGZAwAAshui7y8AAAD4HQryJP8AABYWVBce7wAALCCj8FcCAAB4IRXx8AMAAN0hkPfEAwAAoR/b75kAAAAfHB3vwf8AAN8dPfnQAAAA4h12+AAAAADFHUjyzv8AADkhy/qpAwAAoCD1+ksCAABOHGH0YQEAAEQdBPOJAwAA1xw39WUCAACvH9H41AEAAJEcivS7AgAA3Bv48lMBAAB/H6P8RgIAAGMgfPz/AwAAGSD/89sGAACQHjr6cwYAAD4d2/0x/wAATB2K/Zj9AAB+GSsYxwYAACTyKv0u3AAA4/MO/bzbAACy8wr8zdsAAKTwzft/3AAA8O42/HHdAABF72n7ad0AAF7u8vpq3gAA0u2X+5DeAAD37SP6AuAAADzulPn/3wAADOxz+trgAAAb8Kf4cN0AAObv2/cU3gAACe84+ZLeAACE9r34sNwAAHLzuvfP3AAAnvPS+BTcAAAA+d75s90AAB/4Mvjr3AAA4vaw+w7cAABI+Hb65NwAAHT5Ifo63QAAXfoh+RjdAACE7zX3O98AABrtePjw4AAAU/dx9/LcAAC280z2qt0AABDuRf3Y3QAAffum+rvcAADo90/9QNsAAIL75/m43AAAL/0h+t7aAAA/+wL4BdwAAFT8p/xN2gAAev1G/ADaAAAI/ib7JtoAAPj+7Pl42QAA1P6X+PbYAABa/RH349gAAIf96POJ1QAAuOqs+m3hAABd+jH84tsAAB36bf6D2QAAHfWs/1/ZAADm9U39sNsAAOzxy/392wAA3O5m/5nbAAAe7JX+l90AAAnquvt24QAAkutIAKPdAACT7ucAQNsAAPnxRgF12QAAlflpATvYAAC5+z7/iNgAAFnqwvZ/4gAA+Ock/XrjAABm6+oB/t0AAJTuwwJ+2wAA6/FIA6zZAABx9XgHYdkAAHX5uQVY2AAANP0wAvPXAADy/EkI4tgAAAvp9Ao+5wAAP+sLDuDiAACH7M8KEeAAAIrplwlf5QAAO+8fEK/fAAC77xsOW94AAJnzwxF73QAA4/NpD2XcAAAL6Rz3/OMAAD3pYgDJ4AAA9eZqAMvlAABo6KYCnOIAAJXmcwNl7gAAj+djByPrAACn52MGTOkAAE7oOg4b7AAA3OlFCKXjAADp5LP6LvIAADLmPAXH8gAAjP7k7SbRAAAj+1/tYNQAADD6VPAs2gAAJ/wW8FzUAAAx/OjsctIAAPn5be5d2QAAhfx+8v7VAABH/cPvstIAAGj+e+/x0QAAUf0P7srRAACV/VvyrtQAAG39fexq0QAA+PsE663UAACf/N/rTtIAAMb9d+rW0gAAqvma60TYAAAB+pnqwdkAAGv5deou2wAAB//j6mPRAACJ/WPq8dQAAIf+DulY1QAApP1V6vTVAADP/SXordYAAAj9I+tC1wAA5vqi6bTZAAB2+yrqtdgAALX7m+n/2AAAbfo26RHaAADa+mXqxNgAAEz7GOsc1gAAc/zZ6APYAABs+vrr8NUAABH48u+G2wAAJvQx6TbcAABa8SrtUd0AAI300+5N3AAA1P6951/WAAAY/OXqRtUAAFj7+eqA1wAABvxp65vXAAD3/Fzr39UAAI78fOuR1wAAQ/br3kDcAACE+NvdeNoAAKD0/Nxl3QAARP0V5Y7WAACM/qvmldYAAMn2muGG2gAAOvq44l7XAAAG9t7gqdsAAH725t+/3AAAd/ae33TcAACy9TTgVtwAAOH4p9872gAAVPdB4GPdAACb917gadwAAPb2DeDl3AAAVfn14ILZAAAU92fgGNwAALn8TeP11QAAJvyg5n3XAACg/A3ip9YAAEn6KOKT1wAAGP5745nVAAAD+47f6NgAAI/6Q94G2QAAbvuX4H/ZAACi/Yff99cAAFz9HN7j1wAAo/1j3F3ZAACf+tXc5NkAAD/9Hd1T2AAAfvm74PLbAAD6/a3gzNkAAKn8suB12QAAGvvK4NPZAADd+DjgNd0AAMf7s+AS2gAA7fUZ4HPeAABm9t7ffd0AAJ39fOBt2QAAV/ak33jeAABi93fgvdwAAA/6AeG/2gAAVv5V4vHZAAA3/Dril9oAAJj7GOIw2wAAsvUC38neAABT9xTizNwAAGX3reA53QAADfkk4lvcAADD+Fjc6t0AAAT1IeHz3gAAhvSB4CbfAABN/bDdTdoAAIn8BeY42gAApPW43QbfAAAf+l7kFNsAAMn6fdwI3AAAzfi12lDfAAB8+o3aOt4AAG39N9y52gAAoPXi3FTfAAAk9yvcqN4AAC72p+Vp3QAAEv979Kb+AADE/Qn00P8AAOX2g+iV3AAA3PXr59LdAACm+MbofNsAAIT9iegb2gAAvvuj6FzaAACv+EPbS+MAAKr6KdoL4gAAEffx2ubfAABu/+Tn9NkAAF79/tfO4AAABf7v2dfcAAC6/5vrUd0AALX9eOx53QAADPVn3e7jAADZ9ubbsuMAAHv1ENyH4AAAO/de64ffAAC89YnqHeAAAIr8k+zF3QAA9fiN4brrAAD2+jHguusAACjzVOaY4gAANvJr4wnkAAB9877hh+EAAA/0j+SF4AAAU/ee4qbrAAAE8tfoz+YAAOTxC+ab6AAAyv907xjjAACA/ZbwPOMAAFL1IeM76wAA2/na79fjAAA+9bLtkeQAAEr8qfBn4wAAWfq86331AABH/VT1bf4AAJf7u/SK/QAAsvjC6630AADK8HbqlO0AAKnxnun77wAAsf9G8WrrAACi/JPyqOsAABH7xfKv6wAAqfY+8fjrAACw8xTvP+wAAFj/F/Cp8wAAf/zq8Dj0AAAA+/rwRPQAAAD4uvA8+gAAwPnh8qn7AADX9hjrofMAADX1uO6W9AAAd/Nw7dT0AAC49pLvdPQAAFb8EvOu/wAAw/Du6kn2AACt8r/rq/cAAI/2wesh/AAA5PRf6438AAAS+Bjs4fsAAPr82Ox0+wAAqPpQ8bD/AACp8gXrn/0AAAT0neu0/gAAT/907Br7AAC5+nvsb/sAAEP5me56/wAASfov7WgAAABe/UfuLAAAAAb8JO52AAAAnf6V7lgAAADx+SLrIgAAAJf5Iew7+wAAHPdx65wAAABa/AnrFgAAACz4+xJ+3AAAMvhhEHLbAACi/c/ZLNoAALP6MdrB2gAA5vVg2kzdAAAt/ZfQKeIAAHD9Z9II5gAAyfpH1KLnAABZ+uzRmOMAAKH34vOD+wAA5fWh8/j7AAAG9IvxsfkAAG/1UfDF+AAAn/lT9X0AAABZ+IX1oQEAAEz1wfPLAQAAY/fS9DAAAAAN+mvxvQAAAJP5cPOYAQAAXfp59cL+AAD0+HD1RP8AABT3QvSB/gAAu/gm9QH+AADx+mnzRv8AAFD6nvTO/wAAs/C/71H5AABd+1HYZuwAAKf9gNU46gAAN/xX3gDyAADH/gHm/PcAAJP9CeeM+AAAqPo79Rv9AAAk6+kPX+UAAED6EPAaAAAAO/cp9ZkDAAAe7//uuAQAAD35AO/7AQAANvl98R4DAACA+dD05AIAAMn2b/QKBgAA/vh89X8EAAB8+QzzIQQAAFj5gfUFBgAAIPov9OoEAADA+PvuWwQAAGf5zu8kBQAA2fRO8GQLAACj+VzyrgwAACn6WfWHBwAACPvL9NQFAABU+jTw1AUAABj9IPUmBwAAafvx74EGAACe+dvtnBMAACn8zfRPCgAAsvzV7w0HAACy/b/s7xYAAC3/Qu8pBwAA6uGV/7kJAADP4h4J4w0AALTiRgxZCQAAXeKoBjAGAAB85QgNQhIAAMDjYhC7DAAAJOSb8pz3AACL44H1VfoAABTlLvch7wAA1eNs+2j4AAD15CoTM/4AAADk8A0S/gAAPONCDkoDAAAf5O0SkwUAAD7llu0Q8wAAw+Qw7h74AAAQ5i30exEAAA/tmvJKGgAAYOlX9WYWAABt7MH2vBsAAIbwsOwN9QAAxe2D7ED1AABE7iPtdwkAACDx2uwNDgAACvby69cUAACV+J7rJxcAAM/rB/hT4QAAD+pe8zfiAAC/76/ymN4AAL/ro/GA4AAANevc67z7AAD266nsK/gAABvqBus49AAADfoH0fvgAAAQ/fPPoN8AAIr3stOk4wAA7/eH1dzmAABe9sTaG+sAAJz1ndcO5wAAkveg3/zvAACx+EzZi+sAAG/1ieAy7wAALPRT3KzqAAAr98zlwvMAANT65u52+gAATPyv7PL6AAAs/FvwS/wAACj7keMK9QAAu/yB6an5AAAk+f7kfvQAANX5U96J8AAAHfkf67L3AACm++H03P0AADT7KvVP/gAADPqC9Z39AADI+CP10/wAAHbu9+3R/wAAFeye7NACAACk4WcD+wQAAPLhEP4zBgAAhOKf/dsAAADz4wDtAfwAAFnoVRB9FgAAF+bcFcQPAAC+5S/rfPsAAPTlSetv+AAAB+uwBt8cAABf7ugHAiAAAP3wFw8tIQAAv+nlC3kaAADT6YvrcQYAAAj9TOtgHgAAgv0M6xEbAAAA+TDwPSAAAJn8cPDJIQAAYvwR9MAiAABl+PzzAiIAAGT3++pGGgAAGvER63ATAACx6g3rkgwAAGX7Fu3TFQAAvfoy648ZAABQ7Lb7tBwAAN3l5fjDEgAA0ftc+O8kAABf+7n9GSYAAB7xQvP2HQAAovM2/c8iAAD576f8QCAAAMzkefMaDgAA8+OR9+0OAACw6ysBdh0AADXvKALSIAAAzOejBOAXAAAH++sDIiYAALb6lAoyJQAAZOOg+/QOAADh4iH/Ag4AAMvy+AJPIwAAxO8XFnIcAABB7FkTJBoAAF/iDAI2DAAAU+SHBWUQAAB56mgSq+cAAIzuzhVO5AAAXfyZE1rcAABM8z4YyOIAAGnzyxSN3wAAT+rrFOHqAAC+5W0MBPYAAD7mvhI8+AAA0egD6wwCAACy5wDr2gQAAETo9epQCQAAceNm9p4LAADl4h/7hQsAAFDnnBEw8wAAHv429YcHAAAh5kbtqAsAALLlJPCrDAAAduOp8/wIAADy5F3vlwcAAB/3kP2RJAAAk/aOAwMlAAAL9V4QmCIAAOH9ne8uBwAAPP2+17LZAAAa+k73r9wAALD6u/bs2wAAa/Pi2fLmAAA99RXWCuQAAGH3F9N24QAA8vkA0UnfAAAA/S/QF94AABP5Fuwg2wAAF/yM8UT+AACh+yPyxP4AAHPh2PjXBgAA5+Eg+1oIAACd8w8YFh4AADX30fr13AAAbfZc+QLdAADQ8Q/5gdwAADjwNvml3QAAdu7e+dPfAACa8yv5d90AAPP0NfmJ3QAAhu9u+ezfAAC88Rn57N0AAJHz6PtQ3QAAjvDB+1LeAADi9qL5bd4AAEHuRfoJ4QAApvcc+ibeAABG9xH75t0AAK338/mR3QAAcu4I+3LgAABQ9bL7Xd0AABb3kPw83QAAnfUy/d7cAAAI9Af3Zt0AAML1UveT3QAA8O5P+KjfAAAN8KD37t4AABbykf073QAAj/BJ/d7dAACs+Db7Nd4AAM7tRPtC4AAAke1V+nvgAACg7ev58uAAAMD4Nvm13gAAwPOU/djcAADu9aj+Hd4AAO3zAv8j3gAA5e1m/JPgAAAo7Wf6KuEAABby/P5s3gAAqPe6/XPeAAAe9Nb1Pt8AAAT2Q/Zb3wAAgu7A943gAADV7872AuAAAJXwP/8j4AAAtPi9/N7eAAAK+Eb3xd8AAGTvzf2i3wAAivms+dTfAAA08tj/wt8AABT5b/0s4AAA4feA/tPfAAA09rX1ROIAADX46vYV4QAA8flG+7ngAAAq7Y76IuIAAMzthfgy4gAA2O3+/HThAADf+bH5C+EAABf2mv+i3wAAIfTf/5bfAAA09D31ZuIAAIfujffs4QAAw+939orhAABO9F0Az+EAANP3HP/u4QAAPPYMANHhAAD18N3/C+IAAC747vb+4gAA4+5e/qfiAAC0+en8LuIAAHjt0/qJ4wAAne0S+rnjAADr+Qv6POMAAB7v4PeK5AAAP/Dp9o/kAABa9K/1ReQAAD32G/YK5AAAifJWAOLhAADP+M/3muMAAP74Cf4O4gAAhfcf/6TjAAAX9t3/m+MAAHXx3v+04wAAaO75/G3kAABw9DAAnOMAAP/vY/4S5QAAAvPW/7nkAABS+Vf76eQAAL74Nv3U5AAAHPgg/r7kAABa75P5HOYAAPnw6Pdn5gAA9/U09/vlAACq9/L3mOUAANvusPrW5QAAY/T09jrmAADp+Jb5PuUAAFXyNfvw5wAALfNK+crnAAAy8In6BOcAADn0Hvg75wAAU/R5+drnAAAj9pb4CucAABr1cP1Z5wAAvvJ1/WHnAABH9dv+IuYAAI31bPvT5wAAD/j1+oHmAABD9mP+MOYAAAzwRvy45gAAePB4/W/mAABb8uf+GeYAAJD3Iv1I5gAAf/I492PmAADo5uXqRPMAAI78lvDa/QAAFPyO80r9AADr+iDzJvwAAN3xHepP8wAAOfN14TDuAADT8bPdTOkAABv1zN/93gAAhfTH3uLgAACC8z/g7uMAAAnza+TP6QAAXfQ/6t3xAACU9czt2fgAAMX21Oxe/wAAsvP86hb9AADr8ZPravUAACPyT+y47AAAJfNl65flAABb9HLoN+EAAL30OeOt3wAA7/zo7kv9AAD9+TTtuNYAAOz0D+I93wAAW/Uo4oHbAAAB+Q0Kc9kAADH3mvm43QAABvRj9NLdAABo9yj079wAAFn4JfP02wAAlvzR84LWAABE+kv0ndoAAM7+PfLG0wAANPcw9V/dAACV+Lz2Gt0AAI35KPa13AAAvfCJCmLcAADd+D3mR9kAAEP4COlK2wAA5fTZ5cjbAABN+dn32NwAAFPtFQkJ3wAAwvlk8ZXaAAAy+IH4d94AAJnqzgWb4AAANerwBgriAADW/FfTetoAAOb8ftWW2QAAxeVS+AbrAADJ5WT+G+sAAFDmE/6W5wAAWub8+P/oAADB+nbYF9sAAN/1t9iB3gAAivOu2mPfAAA58VbfP98AABnyUuHl3QAAdPT/4sbbAAC69QXovNsAACfzs+aU3AAArOdeBH/lAAAg6DPsTOkAAKzp7el15wAA1ekm6WLrAAAk6OjqrewAAPzmafBI6AAAA+aH8QLsAACp5tfuruoAAPrn3e2K5gAAFeq/67jkAADN8ILh4d4AAOf5BdS52wAA8Pzf0LvcAADT+abRA94AAG71G9df3wAAMfX41UjgAAAT9Z/Vw+EAAFv3CtSS3gAAye9430jiAABI9z3T198AAHTqC+6p4gAAY+gK8GTkAACJ5oXrH/AAAJ/6U/PM2QAAJ+gf9MvkAAAa6arxLeMAAFzmJgLs6gAA1ehF6m3wAABC6+3pv/AAAJ/r5ec65QAAdOu45rroAACz75rhieAAAF/6LdYh2wAADPIA5HfdAAA387fY/uMAAIDwB94M5gAAtu4j5MnqAAD37DTohu4AADD4Rxah3gAAc/wUF3HeAACc7ffl/OIAAMH8Qu1tIAAA7Pkd6wkdAABL+ejsRB8AAEv2XOz8HAAAvvFO718cAAD98t7rHhoAANLtjO5yGAAAH+9/69kVAADL51btxA4AANnoSevqDQAA/uZ9674KAAB25oXsPggAAN3mY+sUBwAAhfAZ5PreAAAV77jk6eAAALLvp+dG3wAAbPEl58LdAAC47kni4OIAAJ3v1+1f3gAAPu2b7qjfAAA07rbwBt8AAFntEOSi5QAAJfF/9cbeAABc8Vb2ht4AALHxyfhk3AAACPIO9oHkAADC8Zv1l+IAAK7xrfVE4QAAovEm9nnfAACr7FjsMuEAAIHw0+ri3QAA/fcS40rZAAA/+izijNsAANr5rBGKIwAA6+EB/KEEAADg4kMI6wEAAJjiZAT2/gAAm+MpAy36AAAT47T/c/sAAEziGgFg/wAAjuVa7YgGAAAW5jDsVQUAAJbmXOuQAwAAU+K9/MgCAACC4cT2UwcAAPrhDfRlBwAAAN8g+10FAACm3br74wUAALDdTPrxBgAAteQX69D+AACf5GvrSv0AAHbj3+z+AgAA1eOb69sBAABY4TDuEwQAAHffv+85BgAA5eBl6zoCAABL4S38PAAAANXh5/v9/gAAGeFr++7+AADg34v86/8AAHvhROuu/wAAT+Ju+6/9AAAp4jb65/0AAEzjAe66BAAAKd/H+HAGAADK3ZP4qAcAAPLiFO1V/QAASuNh68f9AAAV4rfrbP4AAIbgkPHwBQAAct9Q8QEHAADr4YX3DP4AADDhQvkW/gAAouKx7kL+AAAB49Dz7v0AAL3eAu2jAwAA2Nv79+4GAAAB4JfrfwIAAJzcUvy2AwAA9NvE+lcFAADk3SP9LwQAAKDcqPW4BwAAH92k88YHAAC+3urzlgcAACTeWPYKCAAA690C8esGAAD83mz73P8AAHfdrfz0AQAAWt7v/UACAAAY40/5xvsAANHi4fQa/gAAut9p+icAAABj3jL7GgIAAJvdEvusAwAAcd6M7SQDAAAb35HsgAIAAP7gfu0DAAAAAOJR7UH/AABb4rPxOv4AACveC++QBAAAZt64+aMEAAAm3bH3dwYAACbdffXXBgAAAt1b8+UGAABP3Z/xZQYAAHzf5O0NAgAA29/a7rcBAABU4PztuQAAADbjuO/7/gAA1+Ek7k7/AAAV4r/uZ/8AAGngH/qHAAAA2OAb+X3/AABV4a34tf8AAG/h0/mbAAAAMN7N8GIFAACl3RDzNgYAAFPdw/LYBAAA7N7B71QEAADQ3pLwKQQAAKXffe/UAgAAYeGc9wP/AAAH3k73HwYAAGzeZfkHBAAAot3S9r4EAACP4Druyv8AAJXfIvCOAgAA4d8972YAAAD642LwQAIAAHTkH/F8AgAAreRR8oEBAAA14kb14v8AAGDjp/NY/wAAMuMI9BkAAADs5GTxOwAAAGvhJfQhBAAA9eNw8SYDAADe4YDx6wMAAMDiuPBOAwAA9OLk9HgDAADr3vPyeAQAAGTewPQtBAAAvuGK9vYAAAAh4lv2jgAAADXiyvUCAQAAluDb9XQCAAAP3z73rQIAAB7hbu9ZAAAAduEW8PABAABK3c30MgUAAKbkmPLtAAAAmePr8sz/AAAn5Njvff8AAPjeavGZAwAATuSi7y8AAADB4Rn3RP4AABrjjfOB/gAACOIK8iT/AADq6VQXHu8AAIjeFfHwAwAA1N+j8FcCAAAj3pD3xAMAAF/g2++ZAAAA4eMd78H/AAAh4j350AAAAB7idvgAAAAAO+JI8s7/AADH3sv6qQMAAGDf9fpLAgAAsuNh9GEBAAC84gTziQMAACnjN/VlAgAAUeDR+NQBAAAk5PjyUwEAAG/jivS7AgAAnd98/P8DAACB4KP8RgIAAOff//PbBgAAcOE6+nMGAADC4tv9Mf8AALTiiv2Y/QAAguYrGMcGAAAvEwn/LhIJ/ycPCP8tEgn/OhcL/zkWC/9NHA7/RRoN/1AdDv9VHw//WCAQ/1MeD/9WHw//ZCMR/1YgD/9KHA3/TRwO/08eDv9WIQ//YyYS/zUVCv9JHQ3/VyIQ/2YoEv9uJhP/aiUS/3IrFP9wKBP/YycS/0UbDf9oKBL/bysU/3IsFP9mKBL/bSoT/3AsFP92LhX/eC8V/3kvFf98MBX/dy4V/3gvFf97MBX/YyUR/2MlEv9JHA3/VSEP/2ImEf9fJRH/NxYK/zkWC/9iJhH/ZicS/3UtFP90LRT/dy4V/3QtFP94LxX/cSwU/4MtFv91LRT/ei8V/3svFf97LxX/ezAV/3wwFv97MBX/fDAV/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/4EuFv95LxX/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/dy4V/2wqE/98MBb/fS8W/30vFv98MBb/fDAW/3ovFf97LxX/fDAW/3wwFv9oKBL/MhQK/0EaDP9QHw7/fS8W/30wFv97Lxb/dC0V/3cuFf9sKhP/ORcL/0oeDv88GAv/TiAQ/3cuFf93LxX/ei8W/3ovFv9HHA3/cy4V/20qE/9/Lxb/hC0X/4ksF/+BLhb/QxoM/3swFv9CGgz/QhoM/00iFP9KIxT/TiIU/1gkFP9XIxT/WSYU/1EgE/9fHRL/ZSAT/1AYEP9YHxP/USIU/1QjFP9TIhT/VCET/1MiFP9XJRP/Yh8T/0wTDv9dGRH/YRoS/2IeE/9gHxP/ViEU/1wdE/9SFxD/YBsS/1whFP9TJBT/TiMU/1clFP9WIxT/TBMO/1QcEv9TFA//TxUP/04UD/9PFxD/UBYP/1ciFP9VFRD/SRIO/08kFP9SFRD/VCET/08YEP9hGxL/XhsS/2AbEv9KIxT/XCQU/1QiE/9QJBT/YCIT/0ojFP9SJRX/TiQV/1YlFP9ZIhT/WyYV/0kjFP9vKBX/TCMU/0kjFP9JIxT/ViQU/1EkFP9JIxT/SSMU/24sFf9jKhX/YyoV/2wsFf9tLBX/fi8W/3wvFv99Lxb/ci0V/0kjFP9JIxT/SSMU/2grFf9lKhX/SSMU/0kjFP9JIxT/SSMU/3wwFv98MBb/fDAW/0kjFP9JIxT/SSMU/38vFv+ALxb/WCUU/3wwFv9JIxT/SSMU/10jFP9oKhX/YSkV/08lFf9RJRX/SSMU/2IdE/90Kxb/VSUV/3wwFv98MBb/WBYQ/3wwFv9JIxT/fS8W/4IuFv98MBb/TSQV/2UqFf9hKhX/TiQV/3srFv9bJhX/fDAW/3wwFv98MBb/gC4W/3wwFv+GLRf/fDAW/3wwFv9gIRT/fDAW/30wFv9bKBX/TSQV/10oFf+DLhb/hi0X/4AuFv9tLBX/WyQU/3krFv9pKhX/fy8W/4EuFv9+Lxb/fDAW/20sFf96LRb/di0W/3wwFv98MBb/fTAW/3AtFf92LhX/di8V/3YuFf95LxX/dy8V/3wwFv99Lxb/ei8W/3wwFv98MBb/fDAW/3wwFv9JIxT/SSMU/0kjFP9JIxT/SSMU/0kjFP9JIxT/WCcV/1MmFf9XJxX/XSgV/3ItFf9vLRX/di8V/3kvFf90LhX/fDAW/2UqFf9jKhX/ZysV/2krFf9oKxX/bCwV/1ooFf9JIxT/SSMU/0kjFP9JIxT/TyUV/04lFf9bKBX/fDAW/28tFf98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAV/3wwFv98MBb/fDAW/3wwFv98MBb/fi8W/34vFv99Lxb/ey8V/3wwFv98MBb/fDAW/3wwFv9wKxb/dSwW/4AuFv+ELRf/jCsY/3wwFv+ELBb/UCUV/1QmFf99MBb/fi8W/30vFv99MBb/dCkU/4csF/+MKxf/iysX/1woFf9lKhX/ViYV/0kjFP9JIxT/SSMU/0kjFP9JIxT/SSMU/0kjFP9JIxT/SSMU/0kjFP9JIxT/TiUV/1YnFf9TJhX/UCUV/0okFP9KIxT/SSMU/04lFf9dKRX/XykV/2EpFf9dKBX/biwV/3YuFv98MBb/fDAV/3swFf9yLBb/fDAW/3wwFv9pKhX/bCsV/3wwFv98MBb/fDAW/3wwFv99Lxb/fDAW/3wwFv98MBb/fi8W/34vFv98MBb/fDAW/34vFv+CLhb/gC8W/3wwFv98MBb/fS8W/2IlEf94LhX/aSkS/3gvFf97MBX/iSwX/0gcDf9CGgz/fy8W/30vFv96LxX/ei8V/3wwFv98MBb/fDAW/3wwFv97LxX/ezAV/3swFf98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/di0W/3wuFv9/Lxb/fS8W/3swFf98MBb/fDAW/3wwFv+BLhb/fy8W/34vFv+BLhb/Tx8O/3swFf98MBb/fDAW/00kFf9OJRX/SSMU/3IsFP92LRX/SSMU/0kjFP9JIxT/SSMU/0kjFP99Lxb/YCkV/2QqFf98MBb/fDAV/3wwFv8mDwj/Sh0N/0odDf9IGw3/PRgL/0QaDP9NHA7/TRwO/0gaDf9JHA3/OxcL/0scDv9IHA3/QhkM/ysRCP8/GQz/NBUK/2clEv9lJhL/YiIR/2YkEv80FQr/LhIJ/zcVCv9HGw3/UR4O/00eDv9VHw//WyMQ/04fDv9QHw7/RRoN/1QfD/9QHw7/SBwN/3UpFP9xKhT/bCUT/3InFP9ZIxD/RxwN/2wpE/9FGw3/XCQQ/2EmEf9QHw7/VSEP/38vFv9vKhT/UyAP/2YlEv96KxX/SBwN/14lEf9gJRH/YSYR/4IuFv+ALBb/hCwX/2goEv9lJxL/hCwW/14lEf97LxX/WyQQ/2IkEf9cIxD/aikT/30rFf9+Lhb/gS4W/24qE/9qKRP/bCoT/10kEf94LhX/ZCcS/2kpEv9WIQ//bCoT/4IsFv9XIhD/ZScS/2coEv9cJBD/WiMQ/3srFf9qJhL/dy0V/3suFf9PHg7/XCIQ/30tFv9rKRP/SBsN/1ggEP9mJhL/RBsM/1kjEP9IHA3/dSsU/2MlEf9xKhT/RhsN/1ojEP9YIhD/SBwN/1UhD/9PHw7/fiwW/2AoFf91JxT/XSgV/1ooFf9XJxX/SSMU/0wkFf9JIxT/eS8V/0wkFf9JIxT/SSMU/0ojFf9OJBX/XigV/3MtFf+ALhb/hi0X/4csF/+ELRf/ey4W/1woFf9SIhT/TyIU/1ooFf94LhX/VycV/1kjFP98MBb/Sx0O/2wpE/9/LBb/fS8W/3wuFf97LxX/fDAV/3wwFv95LRX/di0V/3wwFv9nKhX/fS8W/18oFP9pKxT/XCEU/2wrFf98MBb/fS8W/2AlEf98MBb/fDAW/0kjFP9JIxT/fS8W/30vFv95LxX/ei8V/0kjFP9JIxT/SSMU/0ojFP9MIxT/WyUV/20qFv98Lhb/fDAW/24pFv9jJxb/VSQV/2MmFv+BLhb/gy4W/3gsFv95Kxb/dCkW/0kjFP9JIxT/SSMU/0kjFP9KIxX/SSMU/0kjFP9JIxT/SSMU/0kjFP9JIxT/SSMU/0ojFP9JIxT/hysX/4YtF/9lKBX/fC8W/4MtFv+HLBf/fDAW/1kmFf9QJBX/SyMV/1slFf9JIxT/SiMV/0kjFP9aJhX/SSMU/0kjFP9JIxT/SiMU/0ojFf98MBb/fDAW/3wwFv9XJRX/fDAW/3wwFv98MBb/fTAW/30vFv+ALhb/iisX/4UtF/+OKhj/iCwX/4QtFv+CLhb/gC4W/4AvFv+BLhb/VyYV/2wpFv9rKBb/VSUV/0ojFf+MKxj/jioY/44qGP9KIxX/fCkV/3MnFP+DLRb/hS0X/3kpFf91KBT/hSoX/4UsF/9jIxT/YB4T/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFf9/Lhb/gC4W/3suFv97MBX/fDAW/30wFv9xLBT/bysT/3MsFP9vLBX/bywV/3kuFv92Lhb/ei8W/2wrFP9nKBL/fDAV/3QtFP9yLBT/fDAV/2gqFP98MBb/fDAV/3wvFv9rKhP/aikT/3ItFf9uLBX/bSwV/2MnEv9kJxL/fDAW/2wqE/92Lhb/fS8W/2kqE/9pKRL/aysU/3wwFv99MBb/dC0U/3YuFf9wLBT/ZCcS/2UnEv9iJhH/YiYR/2QnEv9yLBT/dS0U/3cuFf9vKxT/bCoT/3EsFP9xLBT/ZykT/2kqE/9lKBP/dC0V/3svFv9mKBL/aCkS/24rE/9kJxL/YiYR/2MnEv98MBb/fi8W/2UoE/9kKBL/ZigT/3kuFv92Lhb/dS4V/3wwFv98MBb/ZCcS/2EmEf9iJhH/fS8W/2QnEv9jJxL/ZScS/3wwFv9nKBL/ZigS/2QoE/9jJxL/YycS/30vFv9/Lxb/fi8W/30wFv99Lxb/fy8W/3wwFv98Lxb/fi8W/3wvFv99Lxb/YyYR/3wwFv99MBb/fDAW/2ImEf9nKBL/ZCcS/2MnEv95Lxb/YiYR/3suFv9+Lxb/fy8W/2ImEv98Lhb/ey8W/3wwFv9iJxL/YicS/2goEv9iJxL/ei4W/3wwFv98MBb/fC8W/3AsFP9xLBT/fi8W/30vFv99Lxb/ayoT/30vFv9+Lxb/dS0U/3QtFP9iJhH/fDAW/3swFf97MBX/fDAW/y8TCf8tEgn/Jw8I/y4SCf86Fwv/ORYL/0QZDP9FGg3/UB0O/1QfD/9dIhH/Vh8P/2QjEf9UHg//VCAP/10iEP9KHA3/ViEP/2MmEv81FQr/SR0N/1ciEP9mKBL/biYT/2olEv9oKBL/cCgT/0kcDf9jJxL/RRsN/2goEv9vKxT/ciwU/2YoEv9tKhP/cCwU/3YuFf94LxX/eS8V/3wwFf9mJhL/VSEP/2ImEf9fJRH/NxYK/zkWC/9iJhH/ZicS/2cnEv91LRT/dC0U/3QtFP94LxX/cSwU/4MtFv91LRT/ey8V/3svFf97MBX/fDAW/3wwFv97MBX/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/gS4W/3kvFf97LxX/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/ey8V/3wwFv97LxX/dy4V/30vFv98MBb/bCoT/30vFv98MBb/fDAW/3wwFv96LxX/fDAW/2goEv83Fgr/UB8O/0EaDP99Lxb/ey8W/30wFv9sKhP/ORcL/1gjEf87GAv/TiAQ/zwYC/94Lxb/ei8W/3cvFf93LhX/ei8W/0ccDf9zLhX/bSoT/38vFv+BLhb/iSwX/4QtF/9fKBT/MhQK/0MaDP97MBb/QhoM/0IaDP9NIhT/TiIU/0ojFP9YJBT/WSYU/1UfEv9lIBP/USAT/1IiFP9RIhT/UCIU/1gfE/9UIxT/VCET/1MiFP9QGRD/UyAT/2IfE/9XJRP/XRkR/18dEv9gHxP/XB0T/1YhFP9SFxD/YBsS/1whFP9TJBT/TiMU/1YjFP9UHBL/ThQP/08VD/9PFxD/VyIU/1AWD/9QJBT/USMU/1IVEP9PJBT/VCET/08YEP9gGhL/YBsS/14bEv9KIxT/XCQU/1QiE/9gIhP/SiMU/1IlFf9OJBX/WSIU/1smFf9JIxT/bygV/0wjFP9JIxT/SSMU/1EkFP9JIxT/SSMU/24sFf9jKhX/bSwV/34vFv98Lxb/fS8W/28tFf9yLRX/SSMU/0kjFP9JIxT/aCsV/0kjFP9JIxT/fDAW/3wwFv9JIxT/SSMU/0kjFP9/Lxb/gC8W/3wwFv9JIxT/SSMU/2gqFf9RJRX/TyUV/2EpFf9JIxT/dCsW/1UlFf98MBb/fDAW/0kjFP99Lxb/gi4W/3wwFv9NJBX/ZSoV/2EqFf9OJBX/eysW/1smFf98MBb/fDAW/3wwFv+ALhb/hi0X/3wwFv98MBb/fTAW/1soFf9dKBX/TSQV/4MuFv+GLRf/gC4W/20sFf95Kxb/aSoV/38vFv+BLhb/fi8W/3wwFv9tLBX/ei0W/3YtFv98MBb/fTAW/3AtFf92LhX/di8V/3YuFf93LxX/fDAW/30vFv96Lxb/fDAW/3wwFv98MBb/SSMU/0kjFP9JIxT/SSMU/0kjFP9JIxT/SSMU/1gnFf9dKBX/VycV/1MmFf9yLRX/eS8V/3YvFf9vLRX/dC4V/3wwFv9lKhX/aSsV/2crFf9jKhX/aCsV/2wsFf9aKBX/SSMU/0kjFP9JIxT/TiUV/08lFf9bKBX/fDAW/28tFf98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBX/fDAW/3wwFv98MBb/fDAW/3wwFv9+Lxb/fS8W/34vFv97LxX/fDAW/3wwFv98MBb/fDAW/3ArFv91LBb/gC4W/4wrGP+ELRf/hCwW/1AlFf9UJhX/fTAW/34vFv99Lxb/fTAW/3QpFP+HLBf/iysX/4wrF/9lKhX/XCgV/1YmFf9JIxT/SSMU/0kjFP9JIxT/SSMU/0kjFP9JIxT/SSMU/0kjFP9JIxT/SSMU/1ImFf9TJhX/VicV/0okFP9QJRX/SiMU/0kjFP9OJRX/XSkV/2EpFf9fKRX/XSgV/24sFf92Lhb/fDAW/3swFf97MBX/ciwW/3wwFv98MBb/bCsV/2kqFf98MBb/fDAW/3wwFv98MBb/fS8W/3wwFv98MBb/fi8W/3wwFv98MBb/fi8W/34vFv+CLhb/gC8W/3wwFv98MBb/YiUR/30vFv94LhX/aSkS/4ksF/9CGgz/SBwN/38vFv99Lxb/ei8V/3ovFf98MBb/fDAW/3wwFv97LxX/ezAV/3swFf98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv98MBb/fDAW/3wwFv92LRb/fC4W/38vFv99Lxb/ezAV/3wwFv98MBb/gS4W/4EuFv9+Lxb/fy8W/08fDv97MBX/fDAW/3wwFv9JIxT/ciwU/3YtFf9JIxT/SSMU/0kjFP9JIxT/SSMU/30vFv9gKRX/ZCoV/3wwFv98MBX/fDAW/z0YC/9KHQ3/SBsN/0wcDv9PHQ7/RBoM/0YbDf9NHA7/SBoN/yYPCP8uEgn/SRwN/0scDv9IHA3/OxcL/0odDf9CGQz/KxEI/zgWCv80FQr/ZyUS/2UmEv9iIhH/ZiQS/zUVCv83FQr/RxwN/0cbDf9RHg7/VR8P/1sjEP80FQr/Th8O/1AfDv9FGg3/VB8P/1AfDv9IHA3/dSkU/3EqFP9sJRP/cicU/1kjEP9HHA3/bCkT/0UbDf9cJBD/YSYR/1AfDv9VIQ//fy8W/28qFP9TIA//ZiUS/3orFf9IHA3/XiUR/2AlEf9hJhH/gi4W/4AsFv+ELBf/bisT/2UnEv9sKhP/aikT/3svFf9cIxD/WyQQ/2IkEf9pJhL/aikT/30rFf+CLBb/gS4W/34uFv9uKhP/eC4V/14lEf9kJxL/aikT/2kpEv9SIA//bCoT/1ciEP9nKBL/XCQQ/1YiD/9aIxD/aiYS/3srFf97LhX/dy0V/1wiEP99LRb/aykT/0gbDf9mJhL/WCAQ/3UrFP9jJRH/cSoU/0YbDf9EGwz/WiMQ/0gcDf9YIhD/VSEP/0gcDf9KHQ3/WSMQ/08fDv9+LBb/YCgV/10oFf9aKBX/VycV/0wkFf9JIxT/SSMU/0wkFf9JIxT/SSMU/0ojFf9OJBX/XigV/3MtFf+ALhb/hi0X/4csF/+ELRf/ey4W/1woFf9aKBX/ey8V/1cnFf9ZIxT/fDAW/0sdDv9/LBb/fC4V/30vFv98MBX/ey8V/3wwFv95LRX/cisU/3YtFf98MBb/ZyoV/30vFv9sKxX/bCkT/3wwFv99Lxb/YCUR/3wwFv98MBb/SSMU/0kjFP99Lxb/ei8V/3kvFf99Lxb/SSMU/0kjFP9JIxT/SiMU/0wjFP9bJRX/fC4W/20qFv98MBb/bikW/2MmFv9VJBX/YycW/4MuFv+BLhb/eCwW/3krFv90KRb/SiMV/0kjFP9JIxT/SSMU/0kjFP9JIxT/SSMU/0kjFP9KIxT/SSMU/4crF/+GLRf/ZSgV/3wvFv+DLRb/hywX/3wwFv9ZJhX/UCQV/1slFf9LIxX/SiMV/0kjFP9aJhX/SSMU/0kjFP9KIxT/SiMV/3wwFv98MBb/VyUV/3wwFv99MBb/fS8W/4AuFv+KKxf/hS0X/44qGP+ILBf/hC0W/4IuFv+ALhb/gS4W/4AvFv9XJhX/VSUV/2soFv9sKRb/SiMV/4wrGP+OKhj/jioY/0ojFf98KRX/cycU/00cDv+DLRb/hS0X/3kpFf91KBT/hSoX/4UsF/9jIxT/YB4T/3wwFv98MBX/fDAW/3wwFv98MBb/fDAV/3wwFv+ALhb/fy4W/3suFv97MBX/fDAW/30wFv9xLBT/cywU/28rE/9vLBX/bywV/3kuFv92Lhb/ei8W/2coEv9sKxT/fDAV/3wwFf9yLBT/dC0U/2gqFP98MBX/fDAW/3wvFv9rKhP/aikT/3ItFf9tLBX/biwV/2MnEv9kJxL/fDAW/2wqE/92Lhb/fS8W/2kqE/9pKRL/aysU/3QtFP9wLBT/di4V/2QnEv9iJhH/YiYR/2UnEv9kJxL/ciwU/3UtFP93LhX/fDAW/30vFv9vKxT/cSwU/3EsFP9nKRP/aSoT/2UoE/90LRX/ey8W/2YoEv9uKxP/aCkS/2QnEv9iJhH/YycS/2YoE/9kKBL/ZSgT/3kuFv91LhX/di4W/28rE/9sKhP/fDAW/3wwFv9kJxL/YiYR/2EmEf9lJxL/YycS/2QnEv98MBb/ZygS/20qE/9mKBL/ZCgT/2MnEv9jJxL/fS8W/34vFv9/Lxb/fTAW/34vFv99Lxb/fy8W/3wwFv9+Lxb/fC8W/3wvFv99Lxb/YiYR/2MmEf98MBb/fDAW/30wFv9kJxL/ZygS/2MnEv95Lxb/YiYR/38vFv9+Lxb/ey4W/2ImEv98Lhb/fDAW/30vFv97Lxb/fDAW/2InEv9iJxL/aCgS/2InEv96Lhb/fDAW/3wwFv98Lxb/cCwU/3EsFP9+Lxb/fS8W/30vFv9rKhP/fi8W/30vFv90LRT/dS0U/2ImEf98MBb/ezAV/3swFf98MBb/AAABAAIAAAACAAMABAABAAAABQABAAQABgAEAAcABgAFAAQACAAGAAcACAAHAAkACAAJAAoACwAIAAoADAALAA0ADgAPABAAEQAPAA4AEgARAA4AEgAOABMAFAACABUAFgAUABUAFgAVABIAFwAWABIAGAANABkAGgAQABsAFAAWABwAHQAUABwAHAAXAB4AHwAcAB4AHwAeACAAIQAcAB8AIgAhACMAIwAhAB8AIwAfACQAJAAfACUAJQAfACAAJQAgACYAJwAlACYAKAAjACkAKQAjACQAKQAkACUAKQAlACoAKwAJACwALAAJAC0ALgAdABwALgAhAC8AIwAoACIAMAAxAB0AMAAdAC8AMAAyADEAMwAtADIANAAtADMAMwAyADAALQA0ACwANQA0ADMANQAzADYANAA1ADcAOAAwADkAOQAwAC8AOQAvADoAOwArACwAPAAsADQAOAAzADAANgAzADgAIQAiADoAIQA6AC8AIgA9ADoAIgAoAD0APgA1ADYAPgA2AD8APwA2ADgAPwA4AEAAQAA4AEEAQgA9AEMARAA5AEIAOQA6AD0AOQA9AEIARABCAEMARQBGAEcARQBHAEgASABHAEkASABJAEoASgBJAEsASgBLAEwATQA7ACwATQAsADwAPAA0ADcANwBOAE8APgBOADcAPgA3ADUAPgBPAE4AUABRAFIARQBTAFIAVABGAFEAVQBWAFcAVQBXAFgAWQBVAFgAWgBYAFcAWwBcAF0AWwBdAF4AXgBfAFsAXABgAF0AXwBaAFcAXwBXAFsAYQBiAGMAZABlAGYAZwBoAGkAagBrAGIAawBsAG0AbgBvAHAAcQByAGYAYgBhAGoAcwBsAG8AbgBzAG8AbgBwAHEAbgBxAGYAZgByAGQAZAByAHQAYQBjAHQAYQB0AHIAdQB2AHcAdQB3AHgAeQByAHEAeQBxAHAAagBsAGsAcwBtAGwAcgB5AGEAegB5AHAAagBhAHsAegBwAG8AewBhAHkAagB7AGwAewB5AHoAewB6AHwAegBvAHwAfABvAGwAfABsAHsAfQB+AH8AgACBAIIAgwCEAIUAgwCGAIQAhwCIAH0AiQCKAIsAhgCDAIwAhwCKAIgAgACCAI0AgACNAI4AjwCQAIYAjgCEAJAAkQCOAJAAhACOAIUAjgCRAJIAjgCSAJMAhwB9AH8AhwB/AJQAhwCUAJUAlQCWAIcAiwCHAJYAlwCVAJgAmACVAJQAmQCaAJsAlACcAJgAiwCKAIcAkQCQAI8AkQCPAJ0AlgCeAIsAnwCWAJUAnwCVAJcAjwCgAKEAhgCiAKAAhgCgAI8AlgCjAKQAlgCkAJ4AiQCLAJ4AjwChAKUApQChAKYApwCKAIkAowCWAKgApwCJAJ4ApwCeAKQAqQCqAIwAoQCrAKYAoACrAKEAogCsAK0ArgCnAKQArwCpALAArwCwALEAqQCvALIAqQCyAKoAogCtAKsAogCrAKAAswCkAKMAtACxALUAqwC2AKYAowCoALcArAC4AK0AuQCuAKQAuQCkALMArwC6ALIAowC7ALMAvACzALsAvAC7AL0AqwC+ALYAuwCjALcAuwC3AL8AwAC5ALMAwACzAMEArwCxAMIAwwDEAMUAwwDFAMYArQC4AL4ArQC+AKsAxwCvAMIAxwDCAMgArwDHAMkArwDJALoAuADKAL4AvQDLAMwAvQDMALwAzQDBALMAzQCzALwAvgDOAM8A0ADRANIAvgDKAM4AvQC7AL8AvQC/ANMAzgDUANUAzgDVAM8A0QDTANIAygDWANQAygDUAM4AywC9ANMAywDTANEA1wDYAM0A1wDNANkA2gDHAMgA2gDIANsAxwDaAMkA3ADTAL8AygDdANYA3gDMAMsA3gDLAN8A2QDNALwA2QC8AMwAvwC3AOAAvwDgANwA4QDiAOMA4QDjAOQA5QDZAMwA5QDMAN4AtwCoAOYAtwDmAOAA5wDhAOQA5wDkAOgA1ADpAOoA1ADqANUAqADrAOYA1gDsANQA1ADsAOkA3wDLANEA3wDRANAA7QDXANkA7QDZAOUA7gDaANsA7gDbAO8AqACWAJ8AqACfAOsA3QDwAOwA3QDsANYA3gDfAPEA8gDzAPEA9ADlAN4A9ADeAPEA9QDnAOgA9QDoAPYA6QD3APgA6QD4AOoA7AD5APcA7AD3AOkA8QDfANAA8QDQAMQA8AD6APsA+gDuAO8A+gDvAPwA8AD7APkA8AD5AOwA9wD9AP4A9wD+APgAlwCYAP8AlwD/AJ8A+QAAAf0A+QD9APcA8gDxAMQA8gDEAMMA+gABAfsAAgEDAfQAAgH0AAQBBQH6APwABQH8AAYB+gAFAQcB+wABAQAB+wAAAfkAxgAIAfMAxgDzAPIABAH0APEABAHxAPMACQH/AJgACQGYAJwACgH1APYACgH2AAsBDAEFAQYBDAEGAQ0BBQEMAQ4BBQEOAQcBAQEPAQABEAEEAfMAEAHzAAgBEQEKAQsBEQELARIB/QATARQB/QAUAf4AAAEPARMBAAETAf0AxgDyAMMAAQEVAQ8BFgECAQQBFgEEARABFwEWARABGAEZAQgBGAEIAcYAxgDFABoBxgAaARsBHAEMAQ0BDAEcAQ4BHQEOARwBFwEQAQgBFwEIARkBHgERARIBEwEfARQBDwEgAR8BDwEfARMBxgAbARgBFQEgAQ8BTABLACEBTAAhASIBIwGbAJoAIwGaACQBfgAlAX8AJgEnASgBJgEoASkBKgErASwBKgEsAS0BLgEvATABLgEwATEBMgEuATEBMgExATMBNAE1ATYBNAE2ATcBOAE0ATcBOAE3ATkBLQEsAToBLQE6ATYBOwE8AT0BOwE9AT4BPAE/AUABPAFAAT0BQQErASoBUwBFAEgAUwBIAEIBLwE3ATYBLwEuATkBLwE5ATcBLgEyAUMBLgFDATkBMAFEAUUBMAFFATEBMwFGAUcBMwFHAUgBMQFFAUYBMQFGATMBRAFJAUUBRQFJAUoBRQFKAUYBRgFKAUsBRgFLAUcBSQFMAUoBSgFMAU0BSgFNAUsBSwFNAU4BSwFOAU8BUAFRAUkBSQFRAVIBSQFSAUwBTAFSAVMBTAFTAU0BTQFTAVQBTQFUAU4BUgFVAVMBUwFVAVYBUwFWAVQBUAFXAVEBUQFXAVgBUQFYAVIBUgFYAVUBVQFZAVYBWgFbAVwBXQFeAV8BYAFhAWIBYAFiAWMBYwFiAWQBYwFkAWUBZgFnAWgBZwFpAWgBagFrAWwBagFsAW0BbgFmAW8BcAFxAXIBZwFQAHMBZwFzAWkBcQF0AXIBdQF2AToBdQE6ASwBMAEvAUQBSQFEAXcBUAFJAXcBUAF3AXgBUAF4AXkBVwFQAXkBVwF5AXoBewEZACsAewErADsAfAF9AX4BfAF+AXsBLgAcACEAHQAuAC8ANgE6AX8BNgF/AYABdgGBAX8BdgF/AToBJwEmAYIBJwGCAYMBhAGFAYYBhAGGAYcBiAGJAYcBiAGHAYYBigGGAYUBigGFAYsBigGMAYgBigGIAYYBjQGOAY8BjQGPAZABjQGQAZEBkgGTAYkBkgGJAYgBkgGUAY0BlQFBAZYBlQGWAZcBmAEtATUBmAE1AZYBQQGYAZYBmQE2AYABLQE2ATUBmgFEAS8BmgEvAZkBYAGbAWEBnAGdAZsBnAGbAWABbwFmAZ4BZQFkAZ8BZQGfAaABgAF/AaEBgAGhAaIBowGkAaUBowGlAaYBpwF3AUQBpwFEAZoBqAGpAaoBqwGsAa0BqwGtAa4BrwF6AXkBsAGvAXkBsAF5AXgBsQGwAXgBsQF4AXcBsgFXAXoBsgF6AbMBcQG0AbUBcQG1AXQBtgG3AbgBtgG4AbkBcAG0AXEBugG7AbwBvQG+AbQBvQG0AXABdAG1AbsBdAG7AboBvwGjAaYBvwGmAcABvwHBAaMBwgHDAcQBwgHEAbgBxQHGAcEBxQHBAb8BwAGmAccBpQHIAckBygFgAWMBygFjAcsBpAGgAcgBpAHIAaUBwQFlAaABwQGgAaQBywFjAWUBywFlAcEBQgFKAMwBQgHMAc0BUwBzAVIAUwBCAc0BdAG6AXIBzgEhAc8BzAFKANABzAHQAdEBIgEhAc4BUwDNAdIBUwDTAXMBugG8AawB0wHUAWoB0wFqAW0BKAE7AT4BKAE+ASkBrAG2Aa0BjQGRAZMBjQGTAZIBiAGMAZQBiAGUAZIBKgEtAZgBQQEqAZgBLwE2AZkB1QGaAZkB1QGZAYAB1gGnAZoB1gGaAdUB1wGxAXcB1wF3AacBvQHYAb4B2QHGAcUB1AHTAdoBrQG2AbkBrQG5AdsBXAFdAdwB3QHeAd8B3QHfAeABrAHhAbcBrAG3AbYBsgFaAVwB4gHjAcMB4gHDAcIB3AFdAV8B3AFfAeQBOAA5AEQAOABEAEEAJAGaAH8AJAF/ACUBmwAjAeUBhAGHAScBhAEnAYMBhwGJASgBhwEoAScBOwEoAYkBOwGJAZMBkwGRATwBkwE8ATsBPwE8AZEBPwGRAZABPQFAAeYBggEmAecB6AHpASAA6gGLAYUB6gGFAesB6wGFAYQB6wGEAewB7AGEAYMB7AGDAe0B7QGDAYIB7QGCAe4BWQBYAO8B8AGVAZcB8AGXAfEBNQE0AZcBNQGXAZYBNAE4AfEBNAHxAZcB2AG9Ad8B8gHzAcYB8gHGAdkBxgHKAcsBWgGyAbMBWgGzAaoBWAFcAdwBWAHcAVUBvAHhAawBVwFcAVgBpQHJAfQBpQH0AeMBVwGyAVwBxwHjAeIBVQHcAeQBVQHkAVkBAQD1AQIAFQD2ARIA9wEPABEA+AEPAPcB+QEVAAIA+gH4AfcB+wH8AQsA+wELAP0B+gH3Af4B/wH2AfkBAAIIAPwBAQL2Af8BAgIIAAAC/wH5AQMCBAL/AQMCBAIDAgUCBgL6AQcCCAL7Af0BCAL9AQkCCgL1AQsCCgILAgwCBwL6Af4BDQIAAg4CDwL/AQQCDgIAAhACDAILAgICEQIBAv8BEQL/AQ8CDAICAg0CBQIDAvUBBQL1AQoCDQICAgACEgIFAgoCEgIKAhMCFAINAhUCCgIWAhMCFwIEAgUCFwIFAhICGAIGAgcCGAIHAhkCGgIIAgkCGgIJAhsCFgIKAgwCFgIMAhwCHQIEAhcCGQIHAh4CFQINAg4CHAIMAh8CDwIdAiACHQIPAgQCFQIOAhACHwIMAhQCIAIRAg8CFQIQAhoCFAIMAg0CIQIWAhwCIgIdAhcCIgIXAiMCJAIZAh4CJAIeAiUCHQImAiACJgIdAiICJwIVAigCHAIfAhQCHAIUAikCKgIgAiYCKAIVAhoCKwISAhMCKwITAiwCKQIUAhUCFgIhAiwCFgIsAhMCIwIXAhICIwISAisCLQIYAhkCLQIZAiQCLgIaAhsCLgIbAi8CKQIVAicCIQIwAiwCMQIjAisCLgIvAjICMwIiAiMCMwIjAjECJAIlAjQCNQImAiICNQIiAjMCNgInAigCNwIcAikCOAIqAiYCKwIsAjACKQInAjYCKAI5AjYCLgIyAjkCLQIkAjoCLQI6AjsCPAIhAhwCPAIcAj0CJAI0AjoCKwI+AjECNQI/AiYCOAImAj8CNAIlAkACKwIwAj4CPAIwAiECHAI3Aj0CLgI5AigCGgIuAigCGgIQAggCPgJBAjECPQJCAjwCMQJBAjMCKQJDAjcCMAJEAj4CMgJFAjkCNgJDAikCPAJEAjACQwJGAjcCPgJHAkECPAJIAkQCPwJJAjgCMwJKAjUCPQJGAkICQQJKAjMCQgJIAjwCNwJGAj0CRAJHAj4CRQJLAkwCRQJMAjkCOgJNAk4CNgJPAkMCNQJKAkkCNQJJAj8CNgJQAk8CQQJHAkoCNAJNAjoCOgJOAlECOgJRAjsCQwJPAkYCOAJJAlICUwJUAlUCVgJXAlgCWQJaAlUCWgJZAlsCXAJdAlYCWgJbAl4CWgJeAl8CXAJgAl0CVwJWAl0CVgJYAlMCVAJTAlgCYAJcAmECXwJeAmECXwJhAlwCVwJIAkICUAJUAlgCWwJOAk0CRwJgAkoCVwJCAkYCWAJPAlACWQJRAk4CWQJOAlsCSgJgAmECSgJhAkkCXgJJAmECSAJXAl0CSAJdAkQCUQJZAlUCUQJVAmICVAJMAksCVAJLAlUCYwKhAX8BYwJ/AYEBogHVAYABOwB8AXsBewFkAhkACgANAAsA/AH7AQAC+wEIAhAC+wEQAgACZQJmApUBZQKVAfABZgJnAkEBZgJBAZUBQQFnAo0BQQGNAZQBjAFoAmkCjAFpAisBagJoAosBagKLAeoBYABrAl0ApwBsArUApwC1ALEAbQJuAuQAbQLkAOMAbwJuAtcAbwLXAO0AcAJvAu0AcALtAAMBcAJxAgsBcAILAfYAcQJyAhIBcQISAQsBcgIXAR4BcgIeARIBHAFzAhEBHAERAR4BcwJ0AgoBcwIKAREBdQJ0AgYBdQIGAfwAdQJ2AucAdQLnAPUAdwJ2Au8AdwLvANsAyAB3AtsAyAB4AuIAsQCwAHkCjAB6AogAegKMAIMAewKOAWYCewJmAmUCjgGNAWcCjgFnAmYCKwFBAZQBKwGUAYwBigGLAWgCigFoAowBfAJWAFUAegJ9AIgAeQKIAIoAsQB5AooAsQCKAKcApwCuAGwC6ADkAG4C6ABuAm8C9gDoAG8C9gBvAnACAwECAXECAwFxAnACAgEWAXICAgFyAnECFgEXAXICHgEXARwBHAENAXMCDQEGAXQCDQF0AnMC9QAKAXQC9QB0AnUC/ADvAHYC/AB2AnUC4QDnAHYC4QB2AncC4gDhAHcC4gB3AsgAyADCAHgCwgCxAH0CwgB9AngCtAB9ArEAeQKwAKkAiAB5AqkAiACpAIwAgwB+AnoCQQBEAH8CRADPAX8CgAIRABIAAwACABQACQAHAC0AgQIOABoAGAAZAGQCLQAEAAAALQAAADIAHAAWABcABwAEAC0AGQAKACsAMgAAAAMAMgADADEADgAQABoAMQADABQAMQAUAB0AgQITAA4AKwAKAAkADQAKABkAggKDAoQC6QGFAoYChwInAF8AhwJfAF4AZQBkAFkAZQBZAO8BhwJeAF0AhAKDAoUCZQBuAGYAiAKJAhoAfwLPASEBQQB/AiEBQQAhAUsASwCKAkEAbQBzAI0AbQCNAIIAiwKNAHMAiwJzAG4AjAKLAm4AjAJuAGUAawBtAI0CawCNAo4CYgBrAI4CYgCOAmcAZwBpAGMAZwBjAGIAYwBpAGAAYABcAFYAjwKQAn4CjwJ+AoMAaQBrAmAAawJpAGgAHgAXAIECigKRAj8AkgLvAVgAVQBZAHwCYwJuAW8BYwJvAaEBggKEAogCogGhAW8B9wERAIAC/gH3AYACBwL+AZMCHgIHApMCOQJQAjYCQAJNAjQCOQJMAlACXgJSAkkCYAJHAl0CVwJGAk8CVwJPAlgCTAJUAlACVQJLAmICWwJNAlICWwJSAl4CkQKUApUCkQKVAj8AFwATAIEClgKXAuUBlgLlASMBGwCCAogCGwCIAhoAfAJkAHQAXABbAFcAXABXAFYAdABjAHwCggCNAm0AmAKZApoCmAKaApsCjAJlAO8BjQKCAIEAIwEkAZwCIwGcApYCnQKcAiQBnQIkASUBngIlAX4AYwBgAFYAfAJjAFYAfAJZAGQAfgCfAp4CoAKfAn4AegJ+AqECegKhAqACfgKQAqEC7wF1AHgAeACiApACeACQAqMC7wGSAnUA6QEmACAATwCVApQCTwCUAqQCpAKaAk8AiQKFAukBpQKmAqcCpQKnAqgCmAKpAqoCqgKpAqsCpQKsAqoCpQKqAqsCrQKsAqUCrQKlAqgCagJpAmgCrgKvArACrgKwArECKgAlAIcCJQAnAIcCsgKfAqACswK0ArUCswK1Aq4CtgK3ArgCswK5ArQCtgK4ArkCtgK5ArMCugK3ArYCuQK7ArQCvAK9AqwCvAKsAq0CqwK+AqYCqwKmAqUCvQKqAqwCvQKZAqoCvwKGAoUCmQKYAqoCTQA8AJkCTQDAAjsAwALBAnwBwAJ8ATsAwQJ9AXwBRgBUAEcAZwGbAlAAUACbAsICUADCAlEAvgLDAqYCwwLEAqcCwwKnAqYCqAKnAsUCqALFAsYCtQLHAq8CtQKvAq4CyAK6Ap8CyAKfArICyQKzAq4CyQKuArECngK2Ap0CnQKzAskCnQK2ArMCngKfAroCngK6ArYCuAK3ArsCuAK7ArkCgwK/AoUCdgB1AIMCsgKgAqECsgKhAsoCugLLAswCugLMArcC7gHNAscC7gHHArUCzgJqAssCxQKnAsQCxQLEAs8CQgFIAEoASgBMANABcwFQAFIARgBFAFIARgBSAFEA0AFMACIB0AEiAdACqQJnAWYBbgGpAmYBzwLEAnYBzwJ2AXUBxALDAoEBxAKBAXYB0QLOAdIC0AIiAc4B0ALOAdECvgJjAoEBvgKBAcMCvgJuAWMCdQEsASsBdQErAWkCzALqAesBzALrAbcCgQIaAOgBgQLoASAAgQIgAB4AhAKFAokChAKJAogCJwAmAOkBJwDpAYYCrQKoAsYCrQLGAtMCkAKiAsoCkALKAqECgwJ1AJICkgJYAL8CkgK/AoMCWABaAL8CJQGeAp0CWgCGAr8ChgJaAF8AhgJfACcAnAKdAskCyQKxApYCyQKWApwCsQKwApcCsQKXApYCrgHUAtUCrgHVAtYC1wLYAtYC1wLWAqgBrwHZAtgCrwHYAtcC2gKsAdkC2gLZAtsC3ALaAtsC3ALbAt0C3gLcAt0C3gLdAt8C3QHeAt8C3QHfAuAC1wHhAuIC1wHiAuAC2wLZAq8B1gLVAqkB1gKpAagB4ALfArEB4AKxAdcBswHXAqgBswGoAaoB3QLbAq8B3QKvAbAB3wLdArAB3wKwAbEBegGvAdcCegHXArMBpwHWAeECpwHhAtcB4wLkAuUC4wLlAuYCsgLKAuMCsgLjAsgC5ALjAsoC5ALKAqICeADkAqIC4wLmAucC4wLnAsgC5wLLAroC5wK6AsgCtwLrAewBtwLsAbsCuwLsAe0BuwLtAbQCtALtAe4BtALuAbUCywJqAuoBywLqAcwCggHnAc0CggHNAu4BaQJqAs4C6AJ2AOkC6ALpAuoCzgLLAucCzgLnAusCdgCCAn4BdgB+AekCzgLrAsUCzgLFAs8CdgDoAncAggJ2AIMC6wLTAsYC6wLGAsUCaQLOAs8CaQLPAnUB5gLTAusC5gLrAucCGgCJAukBGgDpAegB0wLmAuUC6gLpAn0B6gJ9AcECfQHpAn4B7AJ7AX4BZAJ7AewCZALsAu0C7QIYAGQCGADtAg0ADAANABAAqQJuAb4CqQK+AqsCqQKYAmcBZwGYApsCwgKbApoCUQDCApoCUQCaAqQCXQJHAkQCSwJFAu4CSwLuAmIC7wLuAkUC7wJFAjICMgIvAvACMgLwAu8CLwIbAvECLwLxAvACGwIJAvEC/QELAPgBpAKUAlQApAJUAFEARwBUAJQCRwCUApECSQBHAJECSQCRAooCSwBJAIoCYgLuAjsCYgI7AlECOAJSAk0COAJNAkAC7AJ+AYICggIbAOwC7QLsAhsAXwJcAlYCVgJTAl8CWgJfAlMCUwJVAloCOwLuAu8C7wItAjsCLQLvAvAC8ALxAhgC8AIYAi0C8QIJAgYC8QIGAhgC+gEGAgkC+gEJAv0B+AH6Af0BDQDtAhsADQAbABAAEgATABcA/gGAAvYB/gH2AQECkwL+AQECkwIBAhECEQIgAh4CEQIeApMCJQIeAiACJQIgAioCKgI4AkACKgJAAiUC0wLyArwC0wK8Aq0C5AJ4APMC5ALzAuUC5QLzAvIC5QLyAtMCowKQAvQC9AKQAo8ChQCPAoMAoAJ+AHoCgACOAJMAnACUAJoAnACaAJkAfwCaAJQAnACZAJsAnACbAAkBegJ+AH0A9AKPAoUAowL0AosCowKLAowC9AKFAIsCjALvAaMC7wF4AKMCdwDzAngAdwDoAvMC8gLzAugC8gLoAuoC6gLBArwC6gK8AvICkwCSAIEAkwCBAIAAkACEAIYAqgD1AqwAqgCsAKIA9QK6ALgA9QK4AKwAugDJAMoAugDKALgAyQDaAN0AyQDdAMoA2gDuAPAA2gDwAN0A7gD6APAA+gAHAQEBBwEdARUBBwEVAQEBHQEcASABHQEgARUBjgCNAIsCjgCLAoUAFwEZASABFwEgARwBGQEYASABGAEbAR8BGAEfASABGwEaAR8BBwEOAR0BugD1ArIA9QKqALIAqgCiAIwAhgCMAKIAvQK8AsECvQLBAsACmQK9AsACmQLAAk0AmgKZAjwAPAA3AJoCNwBPAJoClQJPAD4APgA/AJUCPwBAAIoCQABBAIoCpgGlAccBwQGkAaMBwwH2AvcCwwH3AsQBxgHLAcEBxgFgAcoB4wH2AsMBxwGlAeMBYAHGAfMBYAHzAZwB4AG9AXAB3wG9AeAB0wFpAXMBbQH4AvkCbQH5AtMB+AL6AvkC+gL7AvwC/AL5AvoC4QL9Av4C4QL+AuIC1QH/AtYB/QLhAtYB/QLWAf8CbQFsAfgCngFmAWgBAAOdAZwBAQPYAd8BAQPfAQIDAwMEAwUDBgPVAaIBBgOiAQcDCAP9Av8CCAP/AgkDCgMLAwwDDQMOAw8DDQMPAxADBgMRAwsDEAMPAxIDEAMSAxMDAgPfARQDFQMWAwQDFQMEAwMDFwMYAxkDGgMMAxsDHAMSAx0DHgMXA2gBHgNoAR8DCwMgAwwDDwMdAxIDFgMhAwQDEQMiAwsDIwMkAx8DJQMmAwUDJQMFAycDKAMpAyoDKAMqAysDKwMqAxsDKwMbAywDBAMhAycDBAMnAwUDFwMeAxgDDgMtAx0DDgMdAw8DDAMsAxsDLgMvAyYDLgMmAyUDIwMfA2gBIAMLAyIDLQMwAzEDLQMxAx0DMgMuAyUDMgMlAzMDNAMgAyIDNAMiAzUDNgMRAxgDNgMYAzcDOAMeAx8DIAM0AzkDHQMxAxwDIQM6AzsDEQM2AzUDEQM1AyIDMwMlAycDMwMnAzsDPAMoAysDPAMrAz0DPQMrAywDPQMsAz4DIQM7AycDHgM3AxgDPwNAAx8DNQNBA0IDNQNCA0MDRANFA0YDMANHA0gDMANIAzEDSQNKA0sDHwNAA0wDQwNNA04DQwNOA08DMQNIA1ADUQNSAzsDNgNTA0EDNgNBAzUDVANNA0IDVANCA1UDVQNTA0UDVgNXA1gDWQNaA0ADVwNWA1sDXANdA14DVgNYA14DVgNeA18DYANhA1wDYgNjA2QDXQNcA2UDXANhA2UDYgNmA2cDaANWA2kDagNnA2YDWwNrA2wDWwNsA20DaQNfA10DaQNdA24DbQNsA0ADVgNoA28DVgNvA1sDWQNQA2QDMQNQAxwDHANQAz8DJAMcAz8DPwMfAyQDOAMfA0wDOANMA3AD2AKrAa4B2AKuAdYC2QKsAasB2QKrAdgC2gFTANIB2gHSAXED2gHTAVMA4ALiAt4B4ALeAd0BrQHbAdQCrQHUAq4BugGsAdoCcgG6AdoCcgHaAtwCcgHcAt4CcAFyAd4C4AFwAd4C4AHeAt0B0wH5AmkB+QL8AmkB4gL+At4BEwMSAyMDCgMMAxoDEgMcAyQDEgMkAyMDDAMgAywDIAM5Az4DIAM+AywDTwNOA0kDawNbA28DaQNWA18DXQNlA24DHgM4A3ADHgNwA0QDRANGAzcDRAM3Ax4DVANyA24DVANuA3MDUgN0AzsDVQNoA3UDRANrA3YDRAN2A0UDdwNiA3gDcwNuA0oDcwNKA0kDUwM2A0YDUwNGA0UDNgM3A0YDNAM1A0MDQwNPAzkDQwM5AzQDPgM5A08DPgNPA0kDZANjA1kDbQNAA1oDTQNDA0IDRANwA3kDagNRA0sDagNLA0oDSQNLAz4DPQM+A0sDeQNwA0wDPAM9A0sDPANLA1EDUQM7AzoDMwM7A3oDMgMzA3oDMgN6A3sDXwNeA10DWwNtA1cDWgNZA3wDVwNeA1gDXANeA30DXAN9A2ADfgN8A1kDfgNZA2MDZgNiA38DYAOAA34DfAOAA4EDVwNtA4EDYgNnA2MDgQOAA2ADgQNgA30DfgOAA3wDWgN8A4EDZwNgA34DgQNtA1oDVwOBA30DfQNeA1cDbAN5A0wDbANMA0ADawNEA3kDawN5A2wDZgN6AzsDZgM7A3QDfwN7A3oDfwN6A2YDcgNUA1UDcgNVA3UDaANVA0UDaANFA3YDTQNUA3MDTQNzA04DSAN4A1ADUwNVA0EDQQNVA0IDRwN3A3gDRwN4A0gDPwNQA0ADTgNzA0kDQANQA1kDawNvA3YDaAN2A28DaANpA3UDcgN1A2kDaQNuA3IDSgNuA2UDSgNlA2EDagNKA2EDagNmA3QDYgNkA3gDZANQA3gDLwOCA4MDLwODAyYDKQMVA4QDKQOEAyoDhQMDA5wBEQMGAxkDEQMZAxgDMgN7AzADCAMKAxQDnQENAxADnQEQA4YDhgMQAxMDhgMTA4cDewNHAzADKgOEAxoDKgMaAxsDBgMLAwkD8gEVAwMD8gEDA4UDJgODAwMDJgMDAwUDngEXAxkDngEZAwcDhwMTAyMDFAMKAxoDggMAA5wBggOcAYMDFQMBAwIDFQMCA4QDBgMHAxkDCgMIAwkDCgMJAwsDFwOeAWgBhAMCAxQDhAMUAxoDgwOcAQMD8wGFA5wBdwNHA3sDaQEjA2gB/QIIAxQD/QIUA/4C+wKdAYYD+wKGA4cD+wKHA/wCdwN7A38DdwN/A2ID1QEGAwkD1QEJA/8C/AIjA2kB8gGFA/MBbwGeAQcDbwEHA6IB3gEUA98B/AKHAyMD/gIUA94BZwN+A2MDYQNgA2cDYQNnA2oDagN0A1IDUQNqA1IDPANRAzoDKAM8AzoDKAM6AyEDIQMWAykDIQMpAygDFQMpAxYDAQMVA/IB8gHYAQED8gHZAdgBvgHYAdkBvgHZAcUBxQG0Ab4BxQG/AbQBMAMtAy4DMAMuAzIDLwMuAy0DLwMtAw4DggMvAw4DggMOAw0DAAOCAw0DAAMNA50BmwGdAfsCmwH7AvoCYQGbAfoCYQH6AvgCYgFhAfgCYgH4AmwBZAFiAWwBZAFsAWsBnwFkAWsBnwFrAYgDvwG1AbQBvwHAAbsBvwG7AbUBwAHHAbwBwAG8AbsB4QG8AccB4QHHAeIB4gHCAbcB4gG3AeEBwgG4AbcBAgIGAAgACwIFAAYACwIGAAICCwIBAAUAAwICAPUB9gGAAhIA9gEVAPkB+QECAAMCCAALAPwB9QEBAAsCEAD4AQsAEAALAAwADwD4ARAAiQOKA4sDjAOJA4sDjQOJA4wDjgONA4wDjwOQA40DjwONA44DjwORA5ADkgOTA5EDlAOVA5YDlwOYA5kDmgObA5cDnAOdA4sDngOdA5wDngOaA50DnwOaA54DoAOhA5UDmAOiA6MDkwOkA5ADkwOQA5EDnAOlA54DpgOlA5wDpQOnA58DqAOnA6UDqAOpA6cDqgOoA6UDqwOsA6oDrAOtA6gDrAOoA6oDrQOuA6gDrgOvA6kDrgOpA6gDsAOvA64DKAApAKwDKQCtA6wDKQAqAK4DKQCuA60DsQOkA5MDsgOlA6YDsgOzA6oDrAOrAygAtAOzA6YDtAOmA7UDtAO1A7YDtwO2A6QDuAO3A6QDtwO0A7YDuQO4A7EDpAOxA7gDugO7A7cDugO3A7gDvAO9A7QDvQO+A7MDvQOzA7QDvwO5A7EDwAO4A7kDvAO0A7cDuwO8A7cDqgOzA74DqgO+A6sDqwO+Az0AqwM9ACgAwQPCA7sDwQO7A7oDwgPDA7wDwgO8A7sDwwPEA7wDxQPGA70DvQPGAz0AvQM9AL4DxQPHA8YDxwNEAEMAxwNDAMYDyAPJA8oDyAPKA8sDyQPMA80DyQPNA8oDzAPOA88DzAPPA80D0AO5A78D0APAA7kDwAPRA7oDwAO6A7gD0gPTA9ED0gPRA8ADwQO6A9EDwQPRA9MD1APVA9YDyAPVA9cD2APWA8sD2QPaA9QDawLbA10A3APdA94D3APeA98D4APdA9wD4QPeA90D4gPjA9sD4gPbA+QD4wPiA+UD5APbA+YDXQDbA+MD5QPiA94D5QPeA+ED5wPoA+kD6gPrA+wDZwDtA2gA7gPpA+8D7gPvA/AD8APvA/ED8APxA/IDjgLvA2cA8wP0A/UD8wP1A/YD9wPrA/gD6QPuA+cD+QP1A/ID9gP1A/kD8wPrA/cD8wP3A/QD6wPqA/gD6gP6A/gD5wP4A/oD5wP6A+gD9gPrA/MD+wP8A/0D+wP9A/4DjQL/A+8DjQLvA44C5wPuAwAEAQT0A/cDAQT3A/gDgQD/A40C+QPyA/ED+APnAwAE+AMABAEEAgT0AwEE7gMDBAAEAgT1A/QDAwQBBAAE7gPwAwME8APyAwMEAwQCBAEEAwQEBAIEAgQEBPUDBATyA/UDBAQDBPIDBQQGBAcECAQJBIEACgQLBAwEDQQOBA8EEAQFBA4EEQQSBBMEFAQVBAwEDwQOBAcEEAQOBBMECAQWBBcECAQXBAkEFgQYBBkEkQAYBBYEGQQLBBYEFgQaBJEAkgCRABoEEAQGBAUEEAQbBBwEEAQcBAYEGwQQBB0EEgQdBBAEHgQfBBsEHwQcBBsEIASbACEEHAQfBCIEEgQQBBMEkQCdABgEHQQSBCMEHgQbBB0EnQAkBCUEnQAlBCYEHQQjBCcEHQQnBCgEEQQjBBIEnQCPAKUAnQClACQEKQQqBA0EKwSfAB0ELAQRBBMEKAQrBB0ELAQnBCMELAQjBBEELQQVBC4EJQQkBC8EJASmAC8EJgQwBDEEMgQnBCwEMwQpBDQEMwQ0BC0ELQQuBDUELQQ1BDMEJgQlBC8EJgQvBDAENgQoBCcENwQ4BCkELwSmALYAKAQ5BCsEMQQwBDoEOwQ2BCcEOwQnBDIEMwQ1BDwEKAQ2BD0EPgQ/BD0EPgQ9BDYEPQRABDkEPQQ5BCgEQQRCBDYEQQQ2BDsEMwRDBCkERARFBMUARATFAMQAMAQvBLYAMAS2ADoERgRHBEMERgRDBDMEMwQ8BEgEMwRIBEYE0ABEBMQAOgS2AEkEOgRJBEoEPwQ+BEsEPwRLBEwETQQ+BDYETQQ2BEIEtgC+AM8AtgDPAE4E0ADSAE8EtgBOBEkEPwRQBEAEPwRABD0ETgTPANUATgTVAFEETwTSANMATwTTAFAESQROBFEESQRRBFIETARPBFAETARQBD8EUwRUBE0EUwRNBFUEVgRXBEcEVgRHBEYERgRIBFYE3ABABFAE3ABQBNMASgRJBFIESgRSBFgEWQRaBEwEWQRMBEsEVARLBD4EVAQ+BE0EQATcAOAAQATgADkEWwRcBF0EWwRdBF4EXwRZBEsEXwRLBFQEOQTgAOYAOQTmACsEYARhBFwEYARcBFsEUQTVAOoAUQTqAGIEKwTmAOsAUgRRBGMEUQRiBGMEWgTQAE8EWgRPBEwEZARfBFQEZARUBFMEZQRmBFcEZQRXBFYEWARSBGMEWARjBGcEWQRoBFoEaQRoBGoEawRoBFkEawRZBF8EbARtBGEEbARhBGAEYgTqAPgAYgT4AG4EYwRiBG4EYwRuBG8EaATQAFoEZwRwBHEEcQRyBGYEcQRmBGUEZwRjBG8EZwRvBHAEbgT4AP4AbgT+AHMEbwRuBHMEbwRzBHQEaQREBNAAaQTQAGgEcQRwBHUEdgR3BGsEdgRrBHgEeQR6BHIEeQRyBHEEcQR7BHkEcARvBHQEcAR0BHUERQRpBGoERQRqBHwEdwRqBGgEdwRoBGsEfQR+BG0EfQRtBGwEfwSABHoEfwR6BHkEeQR7BIEEeQSBBH8EdQR0BIIEgwR8BGoEgwRqBHcEhASFBH4EhAR+BH0EcwT+ABQBcwQUAYYEdASGBIIEdARzBIYERQREBGkEdQSCBIcEiASDBHcEiAR3BHYEiQSDBIgEigRFBHwEigR8BIsERQSMBBoBRQQaAcUAjQSABH8EfwSBBI0EjgSNBIEEiQSLBHwEiQR8BIMEjwSFBIQEhgQUAR8BggSGBB8BggQfAZAERQSKBIwEhwSCBJAEzgORBJIEzgOSBM8DkwSUBCEEkwQhBJsABwQGBJUElgSXBJgElgSYBJkEmgSbBJwEmgScBJ0EngSfBKAEngSgBKEEogSjBJ8EogSfBJ4EpASlBKYEpASmBKcEqASpBKUEqASlBKQEmwSmBKoEmwSqBJwEqwSsBD0BqwQ9Aa0ErQQ9Aa4ErQSuBK8EsASaBJ0E1wOxBMkD1wPJA8gDoQSmBKUEoQSlBKkEoQSpBJ4EngSpBLIEngSyBKIEoASfBLMEoASzBLQEowS1BLYEowS2BLcEnwSjBLcEnwS3BLMEtASzBLgEswS3BLkEswS5BLgEtwS2BLoEtwS6BLkEuAS5BLsEuQS6BLwEuQS8BLsEugS9BL4EugS+BLwEvwS4BMAEuAS7BMEEuATBBMAEuwS8BMIEuwTCBMEEvAS+BMMEvATDBMIEwQTCBMQEwgTDBMUEwgTFBMQEvwTABMYEwATBBMcEwATHBMYEwQTEBMcExATFBMgEyQRbAVoBWwFdAVwBXQHKBF4BywTMBM0EywTNBM4EzATPBNAEzATQBM0E0QTSBNME0wTSBNQE0wTUBNkD1QTWBNcE1QTXBNgE2QTaBNEE2wTcBN0E2QPUBNoD3QTcBN4E3wScBKoE3wSqBOAEoAS0BKEEuAThBLQEvwTiBOEEvwThBLgEvwTjBOIExgTkBOMExgTjBL8EkgOxA5MDoAPlBKED5QSxA6ED5QS/A7ED5gTlBOcE5gTnBOgEsgOqA6UDpgOzA7IDpgTpBOoEpgTqBKoE4ASqBOoE4ATqBOsEmQTsBO0EmQTtBJYE7gTvBPAE7gTwBPEE8gTwBO8E8gTvBPME9AT1BPEE9ATxBPAE9ATwBPIE9ATyBPYE9wT4BPkE+AT6BPsE/ATyBPME/ATzBP0E/AT4BPcE/AT3BP4E/wQABQEF/wQBBbAEAgUBBacEAgWnBJsEsAQBBQIFAwXpBKYEmwSnBKYEBAUDBaEEBAWhBLQEywTOBAUFBgXLBAUFBgUFBQcF2gQIBdEEzwQJBQoFzwQKBdAE6QQLBQwF6QQMBeoEDQUOBQ8FDQUPBRAFEQUEBbQEEQW0BOEEEgUTBaoBEgWqAakBFAUVBRYFFAUWBRcFGAXjBOQEGQXiBOMEGQXjBBgFGgXiBBkFGgXhBOIEGwUcBeQEGwXkBMYE3QTeBB0F3QQdBR4FHwW5AbgBHwW4ASAF2wTdBB4FIQUiBSMFJAXbBB4FJAUeBSUF3gQhBSMF3gQjBR0FJgUnBQ4FJgUOBQ0FJgUNBSgFKQW4AcQBKQXEASoFKwUmBSgFKwUoBSwFJwUtBQ4FDwUuBS8FMAUxBcwEMAXMBMsEEAUPBS8FEAUvBQkFKAUQBQkFKAUJBc8EMQUoBc8EMQXPBMwEsQQyBTMFsQQzBcwD1wPVA9oD1wMyBbEE3gTcBCEFNAXOAc8BNAXPAZIEMwU1BTYFMwU2BcwDkQQ0BZIE1wM3BTIF1wPaAzgFIQUXBSIFOAXWBNUEOAXVBDkFmASXBKwEmASsBKsEFwUWBR8F+AT8BP0E+AT9BPoE8gT8BP4E8gT+BPYEmgQCBZsEsAQCBZoEoQQDBaYEOgXpBAMFOgUDBQQFOwU6BQQFOwUEBREFPAURBeEEPAXhBBoFJAUlBT0FPgUrBSwFOQU/BTgFFgXbAbkBFgW5AR8FWwFABV0BQQVCBUMFQQVDBUQFFwUfBSAFFwUgBUUFGwVbAckERgUpBSoFRgUqBUcFWgGqARMFWgETBckEQAVIBcoEQAXKBF0BvAPEA8UDvAPFA70DlASVBAYElAQGBCEESQWTBOUBSQXlAZcC7gTsBJkE7gSZBO8E7wSZBJgE7wSYBPMEqwT9BPMEqwTzBJgE/QSrBK0E/QStBPoErwT7BPoErwT6BK0EPQHmAa4ErAQ+AT0BPgGsBJcEPgGXBCkBKQGXBJYEKQGWBCYB7QTnASYB7QQmAZYESgWpA0sFTAVNBfEETAXxBPUETQVOBe4ETQXuBPEETgVPBewETgXsBO4ETwVQBe0ETwXtBOwE4ANRBd0DUgVTBQAFUgUABf8EpwQBBQAFpwQABaQEpAQABVMFpARTBagEPQVDBSQFVAU+BSwFVAUsBVUFLAUxBTAFyQQTBRwFyQQcBRsFxwTEBEAFxwRABVsBIgUXBUUFxgTHBFsBDwVHBVYFDwVWBS4FxgRbARsFLQVGBUcFxATIBEgFxARIBUAFnQOaA1cFWAWXA5kDWQVYBZkDVwWLA50DlgNaBZQDkQNbBZIDXAVdBVgFXAVYBVkFXgVfBVoFYAVhBYsDXQViBVgFYwVbBZEDZAVlBVcFZAVXBWYFZwVjBZEDZQVoBVcFaQVqBWgFaQVoBWUFawVsBV0FawVdBVwFbQVuBV8FbQVfBV4FbwVwBWEFbwVhBWAFcQVpBWUFbAViBV0FcgVzBWMFcAVnBWEFcwV0BWMFdQVxBWUFdQVlBWQFcAVyBWcFagV2BWAFagVgBWgFcgVjBWcFYAV2BW8FdwV4BXYFdwV2BWoFeQV6BXIFbwV2BXgFbwV4BXsFfAV3BWoFfAVqBWkFfQV+BWwFfQVsBWsFfwWABW4FfwVuBW0FewWBBXAFewVwBW8FggV8BWkFggVpBXEFfgWDBWwFegVzBXIFgQWEBXAFcQWFBYIFegV0BXMFhAV5BXAFhQVxBXUFegV/BXQFeQVyBXAFhgWBBXsFhwWIBXwFhwV8BYIFiQWKBYMFiQWDBX4FggWFBYsFiwWHBYIFjAWNBXoFgQWOBXkFgQV5BYQFjwWLBYUFjQV/BXoFkAWRBXgFkAV4BXcFjgV6BXkFewV4BZEFewWRBYYFiAWQBXcFiAV3BXwFkgWJBX4FkgV+BX0FkwWUBYAFkwWABX8FjgWMBXoFhgWRBZUFlgWXBZAFlgWQBYgFhgWYBYEFhwWWBYgFiQWZBYoFmAWaBYEFmwWHBYsFnAWdBY0FnAWNBYwFmgWOBYEFngWLBY8FlwWVBZEFlwWRBZAFjgWcBYwFjQWdBZ8FkwWfBaAFkwWgBZQFkgWhBaIFkgWiBYkFowWYBYYFiQWiBZkFngWbBYsFmQWkBYoFmwWlBYcFhwWlBZYFowWGBZUFkwWNBZ8FfwWNBZMFfwVtBXQFlwWWBaYFlwWmBacFmAWjBagFlgWlBaYFjgWaBakFlQWXBacFlQWnBaoFnAWOBakFowWVBaoFqQWaBasFowWqBawFmwWeBa0FmwWtBa4FpQWbBa4FpQWuBa8FmAWoBasFpgWlBa8FqAWjBawFmgWYBasFoAWfBbAFoAWwBbEFogWyBbMFnAWpBbQFmQWiBbMFogWhBbUFogW1BbIFnQWcBbQFpwWmBa8FngW2Ba0FtwW4BbkFugW4BbsFuwW8BboFvQW+Bb8FuwXABcEFuwXBBbwFvQW/BcIFwwXEBb4FxQW/Bb4FvgW3BcMFuQXDBbcFwgXGBb0FwAW9BcYFwAXGBcEFxQWoBawFtAXDBbkFvAWzBbIFxQXEBasFxQWrBagFwwW0BakFugW8BbIFugWyBbUFrwWuBcYFrwXGBcIFqQXEBcMFwQXGBa4FwQWuBa0FrAWqBb8FrAW/BcUFtQXHBbgFtQW4BboFuQW4BbEFuQWxBbAFyAXrBOoEyAXqBAwFCwXpBDoFvwPlBOYEkgOWA5UDlgNbBVoFWgVbBWMFWgVjBV4FXgVjBXQFXgV0BW0FyQVSBf8EyQX/BMoFygX/BLAEygWwBMsFsAT+BPcEsAT3BMsF9gSdBMwF9gTMBc0FzgVMBfUEzgX1BM0F5gPbA2sCLAQpBDgELAQ4BM8F0AVdBFwE0AVcBNEF0gVkBFME0gVTBNEF0wV4BGQE0wVkBNIF0wVtBH4E0wV+BNQF1AV+BIUE1AWFBNUF1QWFBI8E1QWPBIkEjQSPBIQEjQSEBNYF1gWEBH0E1gV9BNcF2AVyBHoE2AV6BNcF2AVsBGAE2AVgBNkF2gVXBGYE2gVmBNkFRwRXBNoFRwReBNsFKQQNBDQEDQQVBC0EDwQMBA0E3AXJBcoF3AXKBfkE+QTKBcsF+QTLBfcEnQT2BP4EnQT+BLAE9AT2BM0F9ATNBfUE3QXcA98DDQQTBA4EKgQTBA0EKQQsBBMEKQQTBCoELATPBTIEYQTSBdEFYQTRBVwEbQTTBdIFbQTSBWEEeATTBdQFeATUBXYEdgTUBdUFdgTVBYgEiATVBYkEjwSNBIkEjQTWBYAEgATWBdcFgATXBXoEbATYBdcFbATXBX0EcgTYBdkFcgTZBWYEWwTaBdkFWwTZBWAEXgRHBNoFXgTaBVsERwTbBUMEQwTbBd4FQwTeBSkENwQpBN4FDQQtBDQEFQQNBAwEDAQPBN8FUQXgA90FxAPgBcUDxQPgBccD4QWaA5cDigOcA4sDogOYA5cDpAO2A4kDpAOJA40DpQOfA54DkAOkA40DtgO1A4oDtgOKA4kDtQOmA5wDtQOcA4oDogOXA5sDlQOhA5ID4gXjBeQFSwXlBeYF5wXlA7AD5wXjA+UD7ANRBd0F7APdBeoDhwJdAOMDhwLjA+cF4wXmBeQF7APrA/YD6AWiA+kF6AXpBeoFxwOSBM8B4AWSBMcDxAPPA5IExAOSBOAFzwPEA+sF8QMJBBcE8QMXBPkD7AX2A/kD7AX5AxcE7QXsA/YD7QX2A+wF7wP/A/ED6QNnAO8DZwDpA+gDZwDoA+0D6APmA+0D5gPfA+QDCgQMBN8FCgTfBe4F7QPmA2sCawJoAO0DpwPvBaIDpwOiA58D6wXCA/AF8QXdA1EF3APdBeADyAUMBdoEyAXaBNkEoQOxA5ID4gXoBeMFCwXaBAwFWAXhBZcDYgXhBVgFbAXyBWIFgwXyBWwFnwWdBbQFpAWZBbMFnwW0BbAFwQWtBbYFwgW/BacFwgWnBa8FxAWpBasFsAW0BbkFuAXHBbEFvAXBBbYFvAW2BbMF8AXCA/MF8AXzBfQFnwOiA5sD9QX2BbAC9QWwAq8CowOiA+gFowPoBeIF5APfA94D5APeA+IDCQTxA/8D9wX4BfkF9wX5BfoF7QVRBewD/wOBAAkEkwRJBfsFkwT7BZQE/AWVBJQE/AWUBPsF/QUHBJUE6APfA+YD+gPdBd8D+gPfA+gD3QX6A+oDBwT9Bf4F/wUHBP4FDwT/BQAGDwQABt8F3wUABu4FUQX8A/sD/AMBBu4F/APuBQIGUQX7A/EFSwWpA68D0wMDBvQF0wP0BfMFAwbTA9ID0gP5BfgF6gVLBeYFBAYFBgYGBAYGBgcG9wUIBgkGCAYKBgkGBAYKBggGBAYIBgsGDAYFBgQGDAYEBgsGzgXNBcwFKgCHAucFKgDnBa4DrgPnBbADDQb/Bf4FDgb1BQ8GDgYPBhAGEQYSBhMGDgYQBhQGEQYOBhQGEQYUBhIG7QRQBc0C7QTNAucBFQYRBhMGFAYQBhYGFwYMBgsGFwYLBhgGCgYEBgcGCgYHBhkGGAYLBggGGAYIBvoFGgbmBeUF+gUIBvcF0AP6BcAD0AO/AxsGGwa/A+YEGwbmBBwGHAbmBOgEywPKA9gD+AXUAx0G1APWAx0GGQYHBh4GHgYHBgYGHgYGBh8GBQYgBiEGBQYhBgYGIgYNBv4FIgb+BRUGIwb2BfUFIwb1BQ4G/QX8BREG/AUjBg4G/AUOBhEG/QUVBv4F/QURBhUGEgYUBhYGEgYWBhMG5AXmBRoG/gPkBfsDDQYkBgAGDQYABv8FFQYTBiUGFQYlBiYGJwYmBs4FIQYoBh8GIQYfBgYGsQTMA8kDzAM2Bc4D2gPVA9QDywPWA9UDywPVA8gD+AXZA9QDNgUpBpEENgWRBM4DCQbRBNME2QTRBAkGKAbfBOAEKAbgBB8GHwbgBOsEHwbrBB4GKgbSAs4BKgbOATQFKQYqBjQFKQY0BZEEGQYeBusEGQbrBMgFGQbIBdkE3wTMBZ0E3wSdBJwEJQYTBk0FJQZNBUwFogPvBUoFogNKBekF7wWnA6kD7wWpA0oF4wXoBeoF4wXqBeYFsAPlBUsFsANLBa8DDAYrBiAGDAYgBgUG7gUABiQG7gUkBgIG5AXxBfsD8QXkBRoG8QUaBt0D3QMaBuEDlQT8Bf0F4QMaBuUF5QWwA+UD5QXlA+ED+wUjBvwFIwb7BUkFIwZJBfYFFQUsBtUCFQXVAtQCLQYSBSwGLQYsBi4GGAUtBi4GGAUuBi8GMAYxBi8GMAYvBhcFMgYzBjEGMgYxBjAGNAY1BjMGNAYzBjIGQQU2BjUGQQU1BjQGPAU2BjcGPAU3BjgGMQYYBS8GLAYSBakBLAapAdUCNgY8BRoFNgYaBTUGHAUTBRIFHAUSBS0GMwYZBRgFMwYYBTEGNQYaBRkFNQYZBTMG5AQcBS0G5AQtBhgFEQU8BTgGEQU4BjsFOQY6BjsGOQY7BjwGDQYiBjkGDQY5BiQGPAYCBiQGPAYkBjkG/AMCBjwGOQYiBj0GOQY9BjoGPQYiBhUGPQYVBiYGEwYWBk4FEwZOBU0FFgYQBk8FFgZPBU4FEAYPBlAFEAZQBU8FJgYlBkwFJgZMBc4FzAUnBs4FPgY/BkAGPgZABv4DJwZBBj0GJwY9BiYG/gNABucE/gPnBOIFJwYoBiEGJwYhBkEG/gP9Az4G4gXkBf4DQQYhBiAGQQYgBisGzAXfBCgGzAUoBicGOgY9BkEGOgZBBisG6QVKBUsF6QVLBeoFKwY7BjoGPwYcBugEPwboBEAG6ATnBEAGQgbnBOUEoANDBkIGoANCBuUEoAOVA0MGlANEBpUDCQYKBhkGCQYZBtkECQbTBPcF2QP4BfcF2QP3BdMEHQbSA/gF1gMDBtID1gPSAx0GvwWqBacFsQXHBUUGsQVFBqAFRgagBUUGRgaUBaAFlAVGBkcGlAVHBkgGlAVIBoAFgAVIBm4FXwVZBVoFAwbWA9gDAwbYA/QFygPwBfQFygP0BdgDzQPrBfAFzQPwBcoDzwPrBc0DxwW1BaEFxwWhBUUGngWkBbMFngWzBbYFQgbiBecE4gVCBqMDQwajA0IGvgXEBcUFwAW+Bb0FvgXABbcFuwW3BcAFtwW7BbgFoQVGBkUGRgahBZIFkgVHBkYGRwaSBX0FRwZ9BUgGSAZ9BWsFSAZrBW4FXAVfBW4FXAVuBWsFWQVfBVwFRAaZA5gDRAaYA5UDlQOYA6MDlQOjA0MGmgOfA5sDYgVkBWYFYgVmBeEF8gV1BWQF8gVkBWIFdQXyBYMFdQWDBYUFigWPBYUFigWFBYMFjwWKBaQFjwWkBZ4FKwYMBhcGKwYXBkkGPAY7BkoGPAZKBvwDOwYrBkkGOwZJBkoGAQZLBu4FSwYKBO4F/wUPBAcECAQaBBYEIgQgBCEEIgQhBBwEBgQcBCEEDgQFBAcESwYLBAoEFAQMBBkECwQZBAwEAQbtBewFAQbsBUsGSwbsBQsE7QUBBlEFUQUBBvwD/QP8A0oG/QNKBj4GSQY/Bj4GSQY+BkoGPwZJBhcGPwYXBhwGkgAaBIEAGgQIBIEAGASdABQEGAQUBBkELgQmBDEELgQxBEwGTAYxBDoETAY6BDwEPAQ6BEoEPARKBEgESARKBFgESARYBFYEVgRYBGcEVgRnBGUEZQRnBHEEcQR1BHsEewR1BIcEewSHBI4EjgSHBJAEjgSQBI0EFgQLBOwFFgTsBRcEiQSNBJAEiQSQBIsEiwSQBIoEigSQBB8BigQfAYwEjAQfARoBewSOBIEEPAQ1BEwGTAY1BC4ELgQVBCYEFASdACYEFAQmBBUEGAYcBhcGGAYbBhwG+gXQAxsG+gUbBhgG+QXAA/oFwAP5BdID8wXBA9MDwQPzBcIDwgPrBcMDwwPrBcQDDgUtBQ8FKAUNBRAFKgXEAfcCKgX3Ak0GLAUoBTEFLAUwBcsERwUqBU0GLQVHBQ8FBgVOBssEywROBlUFywRVBSwFQgXbBCQFQwVCBSQF1gQ4BU8GTwY4BVAGOAXaA9QEUQZQBjgFUAZSBlMGOAXUBFIGUgZQBlEGOAY3BlQGOAZUBlUGOgU7BVYGVQZWBjsFVQY7BTgG1gRPBtcECAXSBNEEVwZOBgYFVwYGBQcFWAZZBkMFWAZDBT0FWgZbBlwGXQZeBgsFXQYLBToFXwZgBlYGXwZWBlUGYQZiBmMGZAZlBmYGZAZmBmcGXQZjBmgGZQZpBmoGZQZqBmYGWQZrBkMFbAZaBlwGbAZcBm0GbgZvBnAGcQZyBmIGcwZ0BmoGdQZ2BtIEdQbSBG4GYwZiBncGZgZqBnQGbQZcBngGaAZjBnkGegZ7BlsGegZbBnwGfQZ+Bn8GfQZ/BoAGfgaBBnIGfgZyBn8GXAZbBnsGXAZ7BngGbgZwBnUGZwZmBnQGZwZ0BoIGYgZyBoEGgwZ6BnwGgwZ8BoQGhQbSBHYGhQZ2BoYGdwZ5BmMGggZ0BocGiAaJBnoGiAZ6BoMGigaLBnkGigZ5BncGjAaNBnAGjAZwBmgGjgZ2BnUGdwaPBooGdAZzBocGeAaQBpEGaAZ5BosGaAaLBowGiQaQBnsGiQZ7BnoGkgaTBn4GkgZ+Bn0GkwaUBoEGkwaBBn4GeAZ7BpAGdQZwBo0GiwaVBpYGiwaWBpcGmAaZBpoGmwacBp0GmwadBp4GnwagBqEGlQaiBqMGlQajBqQGnAalBp0GpgaQBqcGpganBqgGjAaLBpcGjAaXBqkGqgarBpYGqgaWBqQGqwaaBqkGrAatBq4GrwawBrEGrgayBqwGswa0BrUGrAa2BrQGrAa0Bq0GtwazBrgGtwa4BrkGuga7BrwGtQa4BrMGuga9Br4GvwbABqwGwQa+Br0GsgbCBsMGsgbDBsQGwAbFBrUGwAa1BrYGwgawBsMGrAayBsYGrAbGBr8Grwa7BqUGmwaHBpwGnAaHBnMGnAZzBqUGcwbHBqUGhgbHBnMGhgZ2BsgGjgbJBsgGjgbIBnYGLgYsBhUFLgYVBRQFLwYuBhQFLwYUBRcFPwXKBjcFPwU3BdcDPwXXAzgFNgZBBUQFNgZEBTcGFgUVBdQCFgXUAtsBIQUwBhcF3AQyBjAG3AQwBiEF3AQ0BjIG2wQ0BtwEQgVBBTQGQgU0BtsEUQY4BVIGNwZEBVQGaQaFBmoGYQZxBmIGagaFBoYGagaGBnMGYgaBBncGdwaBBpQGdwaUBo8GogafBqMGxAbGBrIGwAa2BqwGtQbFBrgGdQaYBskGdQbJBo4GmAZ1Bo0GmAaNBpkGqgbLBsUGqgbFBswGqAanBs0GqwbOBr8GmAaaBs8GmAbPBsQG0AbRBroGhgbIBrAGxwaGBq8GywafBqEGywahBsUGqQaaBpkGqQaZBowGjAaZBo0GigaVBosGlQaKBo8GlQaPBqIGlAafBqIGlAaiBo8GwgaxBrAGpAaWBpUGmAbSBskGwQahBqAGwQagBqYGnwaUBqAG0wanBpAGkwagBpQG0gbIBskGkgamBqAGkgagBpMGpgaRBpAGiQbTBpAGiAbUBtMGiAbTBokGtga1BrQGsQa8Bq8GvAa7Bq8GsgauBsIGsQbVBrwGrgatBrQGswbWBrQGswa3BtYG1wa8BtUGvgbYBroG1QbZBtoGrgbZBsIGuga8Br0G2QbWBtoG1wbVBtoGsQbZBtUG1ga3BtoG2QaxBsIG1wa3Br0GtwbXBtoGrgbWBtkG1gauBrQGwwawBsgGwwbIBtIGxAbDBtIGxAbSBpgGvgbNBqcGvganBtMG2Aa+BtMG2AbTBtQGzAbOBqsGzAarBqoGrwalBscGvwbPBpoGvwaaBqsGpAajBssGpAbLBqoGnQalBtEGqQaXBqsGlwaWBqsGngadBtEGngbRBtAGowafBssGrwaGBrAGxAbPBsYGvwbGBs8GvwbOBsAGzAbABs4GwAbMBsUGoQa4BsUGwQa5BrgGwQa4BqEGwQbNBr4GugbRBrsGuwbRBqUGhAZ8BtsGhAbbBtwGgAZ/Bt0GgAbdBmwG3gZOBloGaAZwBm8GaAZvBl0GiAaHBpsGiAabBtQGXwZrBmEGBwXfBmUGBwVlBmQG3wbgBmkG3wZpBmUG1AabBp4GfwZyBnEGfwZxBt0GXQZgBmMGVAXeBloGVAVaBmwGfAZbBloGfAZaBtsGCAVeBm8GCAVvBm4G4AaFBmkGawZxBmEG3AbbBk4G3AZOBlcGbAbdBlkGbAZZBlgGXQZvBl4GYQZjBmAGYQZgBl8GbgbSBAgF3QZxBmsG3QZrBlkG2wZaBk4GVQVOBt4G0AbUBp4G1ATSBIUGVQZUBmsGVQZrBl8GUwbfBgcFUwZSBuAGUwbgBt8G0Aa6BtgG0AbYBtQGOgVWBmAGOgVgBl0GUgbUBIUGVAVVBd4G2gQLBV4G2gReBggFRAVDBWsGUgaFBuAGVAZEBWsGvQa8BtcGuQa9BrcGuQbBBr0GwQaoBs0GpgaoBsEGkgaRBqYGfQZ4BpEGfQaRBpIGeAZ9BoAGeAaABm0GbAZtBoAGWAZUBWwGVAVYBj0FVAU9BT4FJQUrBT4FJQU+BT0FKwUlBR4FKwUeBSYFhwaIBoMGhwaDBoIGhAZnBoIGhAaCBoMG3AZkBmcG3AZnBoQGVwYHBWQGVwZkBtwGBQVQBlMGBQVTBgcFzgRPBlAGzgRQBgUFzQTXBE8GzQRPBs4E0ATYBNcE0ATXBM0ECgXhBtgECgXYBNAEJgUeBR0FJgUdBSMFJgUjBScFJwUjBSIFJwUiBS0FRQVGBS0FRQUtBSIFRgVFBSAFRgUgBSkFKQUgBbgBZwWRA48DZwWPA44DYQVnBY4DYQWOA4wDaAVgBYsDZgWaA+EFZgVXBZoDVwVoBYsDiwNhBYwDlgOSA1sFRAaUA1oFRAZaBVkFmQNEBlkFxwPPAUQAxgNDAD0AKwTrAJ8AHQSfAB4EHgSfAP8AHgT/AB8ECQEiBB8ECQEfBP8AIgQJAZsAIgSbACAEmwDlAZME9gVJBZcC9gWXArACDwb1Ba8CDwavAscCUAUPBscCUAXHAs0CJASlAKYA"}]'),LM={nodes:FM,bufferViews:RM,buffers:IM};function UM(){const i=LM,t=i.bufferViews,e=i.buffers[0],n=Uint8Array.from(atob(e.uri.split(",")[1]),a=>a.charCodeAt(0));if(n.byteLength!==e.byteLength||t[0].byteStride!==8)throw Error("Damaged HM08 mesh");const s=new Int16Array(n.buffer,t[0].byteOffset,t[0].byteLength/2),r=new Uint8Array(n.buffer,t[1].byteOffset,t[1].byteLength),o=new Uint16Array(n.buffer,t[2].byteOffset,t[2].byteLength/2);return{xyz:s,rgb:r,triangles:o,scale:i.nodes[0].scale[0]}}const NM=UM();function kM(i){const{xyz:t,rgb:e,triangles:n,scale:s}=NM;i.coating=vt.skin;let r=0;for(let o=0;o<t.length;o+=4){i.color.setRGB(e[o]/255,e[o+1]/255,e[o+2]/255);const a=i.vertex(t[o]*s,t[o+1]*s,t[o+2]*s);o||(r=a)}for(let o=0;o<n.length;o+=3)i.triangle(r+n[o],r+n[o+1],r+n[o+2]);for(const o of[-1,1]){const a=o*.032,c=-.0134,l=-.0732;i.coating=vt.lens;let h=0;for(const[d,p,g]of[[1e-4,.017,1643799],[.0028,.0168,1511953],[.003,.0166,5714463],[.005,.0162,6833196],[.0059,.0158,2563351],[.0061,.0157,11642519],[.011,.0121,11773591],[.016,.003,10906453]]){i.color.setHex(g);let A=0;for(let m=0;m<20;m++){const v=m*Math.PI/10,M=i.vertex(a+d*Math.cos(v),c+d*Math.sin(v),l-p+o*.082*d*Math.cos(v));m||(A=M)}if(h)for(let m=0;m<20;m++){const v=(m+1)%20;i.quad(h+m,h+v,A+v,A+m)}h=A}i.oval(14737105,[a+.0015,c+.002,-.0902],[74e-5,74e-5,5e-4],6),i.coating=vt.skin;const u=[[.012,2e-4,-.102],[.016,.001,-.1027],[.024,.002,-.102],[.033,.0035,-.0998],[.041,.0038,-.096],[.048,.002,-.091],[.054,-.0014,-.0862]];let f=0;for(let d=0;d<u.length;d++){const[p,g,A]=u[d],m=[.001,.0023,.00255,.0023,.00185,.00115,21e-5][d];for(let v=-1;v<=1;v++){i.color.setHex(v===0?3416090:5387049);const M=i.vertex(o*p,g+v*m,A-.0016-.0039*Math.max(0,(d-3)/3)+4e-4*Math.abs(v));!v&&!d&&(f=M-1)}}for(let d=0;d<u.length-1;d++)for(let p=0;p<2;p++){const g=f+d*3+p;o>0?i.quad(g,g+1,g+4,g+3):i.quad(g,g+3,g+4,g+1)}i.cord(5714211,[[o*.021,-.013,-.0902],[o*.026,-.0109,-.092],[o*.032,-.0099,-.0924],[o*.037,-.0103,-.0913],[o*.043,-.0118,-.087],[o*.046,-.0131,-.085]],7e-4,52e-5,5)}}function OM(i){i.coating=vt.rubber,i.loft(3154718,[[-.073,.052,.073,.008],[-.052,.072,.089],[-.022,.083,.1],[.034,.089,.11]],28,-6,12);for(let t=-10;t<=10;t++){const e=t*.146,n=Math.sin(e),s=Math.cos(e),r=.097*s,o=.081*n,a=-.085+.036*n*n+.008*Math.cos(t*3);i.loft([3417116,2694425,4337703][(t+12)%3],[[a,.002,.002,r*.89,o*.89+.004],[a+.016,.009,.007,r*.94,o*.95+.004],[-.035,.012,.011,r,o],[-.012,.013,.012,r*1.02,o*1.05],[.025,.015,.014,r*1.03,o*1.05]],7),i.cord(4929320,[[o*.91+.005,a+.006,r*.909],[o+.006*n,-.04,r+.009*s],[o+.009*n,-.016,r+.012*s]],.001)}for(const t of[-1,1])i.loft(3352097,[[-.041,.003,.005,-.022,t*.073],[-.019,.009,.017,-.023,t*.072],[.004,.012,.043,-.025,t*.073],[.036,.014,.041,-.026,t*.071]],9)}function GM(i,t){i.coating=vt.rubber,i.coating=vt.skin,i.loft(11760206,[[-.111,.021,.015,-.082],[-.098,.036,.031,-.065],[-.08,.046,.046,-.043],[-.062,.054,.054,-.023],[-.041,.059,.061,-.012]],18),i.coating=vt.rubber;const e=64,n=14;let s=0;for(let r=0;r<=n;r++){const o=r/n,a=o*Math.PI/2;for(let c=0;c<e;c++){const l=c*2*Math.PI/e,h=Math.sin(l),u=Math.cos(l),f=Math.max(0,-u),d=.48*Math.sin(3*l+.7)+.52*Math.sin(7*l-.5),p=-.008+.056*f**1.25-.073*Math.max(u,0)**1.7+.006*d,g=l+.48*o+.095*Math.sin(l*2+o*4),A=.57*Math.sin(18*g)+.28*Math.sin(31*g-o*2)+.15*Math.sin(9*g),m=Math.sin(o*Math.PI)*f,v=.0028*A+.002*d+.007*m,M=(1-Math.min(1,o*2.7))**2,x=(.087+v)*Math.cos(a)+.006*Math.sin(2*a)-M*(.007+.012*Math.max(0,u)),S=(.109+v)*Math.cos(a)+.012*Math.sin(2*a)-.029*Math.max(u,0)*M,_=p*(1-o)**2+.115*Math.sin(a)+.014*m+v*Math.sin(2*a);i.color.setHex(t?2366747:3876894);const E=i.vertex(h*x-.012*o,_,u*S+.003-.014*m,(.68+.43*A+.1*d+.23*o)*(r?1:.66));if(!c&&!r&&(s=E),r){const w=c===e-1?E+1-e:E+1;i.quad(E-e,w-e,w,E)}}}for(let r=0;r<e;r++){const o=r*2*Math.PI/e,a=Math.sin(o),c=Math.cos(o),l=i.vertex(a*.065,.017,c*.075,.45);i.quad(l,r===e-1?l+1-e:l+1,s+(r+1)%e,s+r)}for(let r=-12;r<=12;r++){const o=r*.133,a=.079*Math.sin(o),c=.095*Math.cos(o),l=-.082+.06*Math.sin(o)**2+.006*Math.cos(r*3.51);i.loft(t?2235417:r%3?3219993:3811359,[[l,.003,.004,c*.78,a*.86],[l+.014,.01,.009,c*.86,a*.92],[l+.034,.013,.011,c*.93,a*.97],[.005,.009,.01,c*.97,a*.96],[.039,.002,.002,c*.91,a*.9]],7)}for(let r=-6;r<=6;r++){const o=r*.0097,a=(o/.069)**2,c=-.104+.033*a,l=.042-.014*a+.007*Math.sin(r*2.7);i.loft(t?2366232:r%2?3613721:4270880,[[l,.001,.001,c+.002,o+.008],[l+.012,.009,.005,c-.001,o+.002],[l+.025,.012,.007,c-.001,o-.006],[l+.04,.014,.009,c+.007,o-.015],[l+.053,.009,.007,c+.024,o-.016],[l+.062,.002,.002,c+.047,o-.012]],7)}}function zM(i){const e=[[-.029,.096,.122,.015],[-.026,.099,.125,.014],[-.019,.101,.127,.014],[.006,.102,.128,.013],[.037,.1,.124,.012],[.067,.093,.114,.01],[.088,.079,.098,.009],[.107,.058,.069,.009],[.117,.033,.04,.008],[.12,.001,.001,.008]];function n(r,o,a=0){const c=r*2*Math.PI/40,[l,h,u,f]=e[o],d=Math.cos(c),p=Math.max(0,-d);return[Math.sin(c)*(h+a),l+(.05*p-.008*d+.006*Math.sin(c)**2)*Math.max(0,1-o/7)+a*o/9,f+(u+a)*d]}i.coating=vt.rubber;const s=i.vertex(0,.009,0);for(let r=0;r<e.length;r++){r===2&&(i.coating=vt.shell);for(let o=0;o<40;o++){const a=Math.min(o,40-o),c=(r===5||r===6)&&(a===3||a===8||a===15);i.color.setHex(r<2?1579290:c?1711132:4672588);const l=i.vertex(...n(o,r));if(r||i.triangle(s,s+1+(o+1)%40,l),r){const h=l+(o===39?-39:1);i.quad(l-40,h-40,h,l)}}}for(const r of[-1,1]){i.coating=vt.rubber,i.cord(Ft,[[r*.087,.009,-.041],[r*.078,-.038,-.024],[r*.068,-.073,-.018],[r*.054,-.102,-.045],[r*.037,-.121,-.067],[r*.015,-.131,-.077],[0,-.132,-.077]],.004,.008),i.cord(Ue,[[r*.093,-.007,.037],[r*.085,-.045,.029],[r*.067,-.073,-.019]],.004,.007),i.loft(1513754,[[-.081,.005,.009,-.018,r*.066],[-.065,.006,.012,-.018,r*.07]],7);for(const o of[6,13]){const[a,c,l]=n(o*r,3,.001);i.coating=vt.metal,i.oval(9605258,[a,c,l],[.003,.005,.005],8),i.oval(2369062,[a+r*.002,c,l],[.002,.002,.002],6)}}i.coating=vt.rubber;for(const r of[3,4])for(const o of[-3,0,3])i.cord(2237734,[n(o-.5,r,.001),n(o,r+0,.001),n(o+.5,r,.001)],.004,.002)}function QM(i){i.coating=vt.skin;const t=[[-.116,.027,.032,-.061],[-.111,.041,.049,-.048],[-.101,.056,.062,-.036],[-.092,.065,.066,-.028],[-.08,.069,.078,-.019],[-.064,.073,.083,-.014],[-.036,.081,.092,-.004],[-.021,.082,.096],[.054,.081,.102],[.089,.051,.06]];i.loft(Ei,t,20),i.loft(9262138,t.slice(0,4),20,0,20,9e-4),i.loft(10708294,t.slice(3,5),20,0,20,.001),i.loft(12944991,[[-.066,.01,.009,-.096],[-.058,.016,.013,-.1],[-.053,.011,.019,-.101],[-.025,.009,.015,-.095]],10),i.cord(6829866,[[-.023,-.079,-.094],[-.011,-.078,-.098],[0,-.079,-.099],[.011,-.078,-.098],[.023,-.079,-.094]],.0019,.0013),i.cord(11627598,[[-.014,-.082,-.097],[.001,-.083,-.1],[.014,-.082,-.097]],.0027);for(const e of[-1,1])i.oval(9918007,[e*.011,-.061,-.106],[.006,.004,.005],6),i.oval(5977127,[e*.01,-.063,-.107],[.003,.002,.003],6),i.oval(Ei,[e*.08,-.037,.005],[.012,.023,.016]),i.oval(8868151,[e*.09,-.035,.005],[.004,.015,.01],6)}function VM(i){i.coating=vt.rubber,i.loft(2957340,[[-.066,.066,.088],[-.043,.083,.103],[.025,.093,.11]],20,-5,10);for(let t=-6;t<=6;t++){const e=.212*t,n=Math.sin(e),s=Math.cos(e),r=t%2?3219996:2168851;i.loft(r,[[-.075+.009*Math.sin(t*4),.003,.003,s*.086,n*.075+.004],[-.045,.015,.012,s*.097,n*.079],[-.012,.013,.011,s*.105,n*.084]],6)}}function HM(i){i.coating=vt.lens,i.loft(4537138,[[-.043,.087,.112],[-.021,.095,.12],[.006,.097,.122]],24,6,12),i.loft(8212788,[[-.019,.095,.122],[-.008,.098,.124],[.003,.098,.123]],24,7,10),i.loft(11239504,[[-.023,.096,.121],[-.02,.097,.123]],24,8,8),i.coating=vt.rubber;for(const e of[-1,1])i.cord(Ft,[[e*.09,.008,-.047],[e*.079,-.046,-.025],[e*.068,-.085,-.024],[e*.053,-.108,-.043],[e*.033,-.118,-.055],[0,-.116,-.06]],.0045,.0084),i.cord(Ue,[[e*.088,.01,.048],[e*.083,-.04,.033],[e*.069,-.083,-.021]],.005,.008),i.oval(Ce,[e*.072,-.08,-.02],[.007,.012,.013],6);const t=[[-.014,.094,.12,.012],[.005,.105,.136,.017],[.032,.113,.144,.019],[.054,.114,.149,.016],[.095,.096,.128,.014],[.124,.068,.089,.009],[.137,.024,.047]];i.coating=vt.shell,i.loft(An,t,24),i.loft(Ft,t.slice(0,3),24,0,24,.002),i.loft(Ft,t.slice(2,5),24,-1,2,.002),i.loft(on,t.slice(2),24,-1,2,.004),i.loft(Dl,t.slice(1,3),24,-1,2,.004),i.loft(An,[[.011,.111,.146,.015],[.017,.113,.148,.015]],24,-1,2,.005);for(const e of[-1,1])i.loft(Ft,t.slice(3,6),24,e===1?1:-2,1,.003),i.loft(Ft,t.slice(3,5),24,e===1?3:-4,1,.003),i.loft(Ft,t.slice(3,5),24,e===1?5:-6,1,.003),i.loft(Ue,t.slice(4,6),24,e===1?8:-9,1,.002),i.loft(Ft,t.slice(2,4),24,e===1?4:-10,6,.003),i.loft(on,t.slice(2,4),24,e===1?7:-8,1,.004),i.cord(10855066,[[e*.044,.021,.158],[e*.046,.054,.159],[e*.041,.094,.132],[e*.031,.123,.092],[e*.021,.133,.04]],.0032);i.coating=vt.rubber,i.loft(Ft,[[-.05,.041,.014,.102],[-.031,.05,.017,.113],[-.012,.05,.016,.122]],10),i.oval(Ce,[0,-.029,.132],[.02,.017,.006]),i.oval(Ft,[0,-.029,.135],[.015,.012,.005]),i.cord(Ud,[[0,-.031,.141],[0,-.021,.141]],.0027),i.coating=vt.cloth}function WM(i,t){const e=i.joint("helmet");return t.body==="starter"||t.helmet!=="pro"?kM(i):QM(i),t.helmet==="none"?GM(i,t.hair==="pro"):t.hair==="starter"?OM(i):VM(i),t.helmet==="starter"?zM(i):t.helmet==="pro"&&HM(i),e}const XM=[-.127,-.047,.033,.113],YM=[-.114,-.006,.102];function qM(i,t,e=-1,n=oM){const s=i.joint("inline skate"),r=t.wheels==="pro",o=r?.051:.038,a=r?YM:XM,c=t.frame==="pro";c?JM(i,a,o,n):ZM(i,a,o);const l=t.boot==="pro"?jM(i,e,n):tw(i,e),h=new T(e*(c?.03:.027),o,a[a.length-1]),u=a.map((f,d)=>{const p=i.joint("wheel");return s.add(p),r?i.wheel(n):KM(i,d+e),{wheel:p,z:f}});return{foot:s,wheels:u,radius:o,heel:h,buckle:l}}function JM(i,t,e,n){i.coating=vt.metal;for(const s of[-1,1]){const r=s*.02;for(const o of t)i.loft(on,[[e-.011,.003,.009,o,r],[e+.001,.006,.017,o,r],[.103,.006,.048,o*.88,r]],8),i.oval(yn,[r*1.25,e,o],[.004,.008,.008],6),i.oval(Ft,[r*1.39,e,o],[.003,.004,.004],6);i.loft(n.frame,[[.089,.005,.147,-.006,r],[.105,.008,.142,-.006,r]],10);for(let o=1;o<t.length;o++){const a=(t[o]+t[o-1])/2;i.cord(yn,[[r,e+.01,t[o-1]],[r,.094,a],[r,e+.01,t[o]]],.004,.005)}}}function jM(i,t,e){const n=[[.103,.048,.139,-.019],[.113,.059,.152,-.02],[.128,.062,.157,-.02],[.145,.063,.151,-.017],[.16,.062,.123,.008],[.178,.061,.104,.025],[.194,.057,.096,.034],[.223,.055,.08,.046],[.252,.052,.064,.047]];i.coating=vt.rubber,i.loft(kr,n,16),i.loft(Ce,n.slice(1,3),16,0,16,.002),i.coating=vt.shell,i.loft(e.body,n.slice(2,6),16,0,16,.003),i.loft(e.body,n.slice(5),16,-5,10,.003),i.loft(Ft,n.slice(2,8),16,-1,2,.005),i.loft(e.cuff,n.slice(3,6),16,t===1?2:-4,2,.005),i.loft(Ft,n.slice(4,7),16,t===1?4:-6,2,.006),i.loft(Ft,n.slice(3,6),16,7,2,.005),i.coating=vt.cloth;const s=[[.022,.151,-.142],[.024,.157,-.12],[.025,.164,-.103],[.026,.171,-.088],[.026,.18,-.073],[.025,.19,-.062]];for(const r of[-1,1]){const o=s.map(([a,c,l])=>[r*a,c,l]);i.cord(3751230,o,.005,.004);for(let a=1;a<o.length;a++){const[c,l,h]=o[a-1],[u,f,d]=o[a];i.cord(a===5?e.cuff:12697784,[[c,l+.003,h],[0,(l+f)*.5+.006,(h+d)*.5-.009],[-u,f+.004,d]],.0023)}}return i.coating=vt.rubber,i.loft(Ft,[[.196,.061,.093,.037],[.214,.061,.086,.043]],16),i.loft(Ft,[[.235,.057,.078,.045],[.266,.056,.064,.046],[.289,.048,.055,.042]]),i.loft(e.cuff,[[.239,.061,.079,.045],[.257,.061,.073,.045]],16),i.loft(Ue,[[.174,.006,.008,.13],[.248,.01,.011,.117],[.278,.009,.007,.122],[.289,.008,.006,.106]],6),i.coating=vt.metal,i.oval(Ce,[t*.057,.248,.025],[.012,.014,.027],6),i.cord(yn,[[t*.065,.248,.048],[t*.072,.248,.012],[t*.06,.248,-.006]],.006,.005),i.cord(Ft,[[t*.062,.205,.046],[t*.066,.205,.014],[t*.05,.205,-.03]],.006,.004),i.oval(yn,[t*.066,.205,.023],[.006,.01,.013],6),i.oval(yn,[t*.063,.194,.05],[.007,.014,.014],8),i.oval(Ft,[t*.068,.194,.05],[.007,.009,.009],6),new T(t*.077,.248,.012)}function lc(i,t,e,n,s,r){let o=0;for(let a=0;a<n.length;a++){const[c,l,h]=n[a];r!==void 0&&(i.coating=l<.011?vt.metal:vt.rubber);let u=0;for(let f=0;f<s;f++){const d=f*Gs/s;let p=h,g=1;r!==void 0&&(l===.018&&(p=f%4<2?1645340:5658970),l===.0305&&(f+r+4)%17<2&&(p=9538690),l>.03&&(g=.91+.082*Math.sin(f*13.85+r*17.2+c*68))),i.color.setHex(p);const A=i.vertex(c,t+l*Math.sin(d),e+l*Math.cos(d),g);if(f||(u=A),a){const m=(f+1)%s;i.quad(o+f,A,u+m,o+m)}}o=u}}function KM(i,t){const e=[[-.012,.004,yn],[-.009,.018,Ue],[-.011,.023,Ce],[-.012,.0305,4606026],[-.01,.034,6052953],[-.006,.0374,8420982],[0,.038,9998982]];for(let n=e.length-2;n>=0;n--){const[s,r,o]=e[n];e.push([-s,r,o])}lc(i,0,0,e,16,t)}function Od(i,t,e,n){const s=e.length;let r=0;for(const[o,a,c,l,h]of t){let u=0;for(let f=0;f<s;f++){const[d,p]=e[f];i.color.setHex(n[Math.min(f,s-f-1)]);const g=i.vertex(a+d*c,l+p*(h-l),o,.68+.32*p);if(f||(u=g),o!==t[0][0]){const A=(f+1)%s;i.quad(r+f,r+A,u+A,g)}}if(o===t[0][0]||o===t[t.length-1][0])for(let f=1;f<s-1;f+=2)o<0?i.quad(u,u+f+2,u+f+1,u+f):i.quad(u,u+f,u+f+1,u+f+2);r=u}}function gi(i,t,e,n,s){i.color.setHex(t);let r=-1;for(const[o,a,c]of e){const l=i.vertex(o-n[0],a-n[1],c-n[2]);i.vertex(o+n[0],a+n[1],c+n[2]),r>=0&&(s?i.quad(r,l,l+1,r+1):i.quad(r,r+1,l+1,l)),r=l}}function ZM(i,t,e){const n=[[.53,0],[1,.07],[1,1],[-1,1],[-1,.07],[-.53,0]];for(const s of[-1,1]){const r=s*.0187,o=[];for(const[a,c]of t.entries())a===0&&o.push([c-.017,r,.003,e+.004,.084]),o.push([c-.008,r,.005,e-.009,.101],[c+.008,r,.005,e-.009,.101]),a+1===t.length?o.push([c+.017,r,.003,e+.004,.084]):o.push([(c+t[a+1])/2,r,.004,e+.01,.101]);i.coating=vt.rubber,Od(i,o,n,[Ue,3684922,6645348]),gi(i,Ft,o.map(([a,,c,,l])=>[r+s*(c+4e-4),l-.009,a]),[0,.002,0],s<0);for(const a of[t[0],t[t.length-1]])gi(i,6514022,[[r+s*.0055,e+.012,a],[r+s*.0055,.084,a]],[0,0,.0021],s>0)}for(const s of[1,t.length-1]){const r=(t[s-1]+t[s])/2;i.loft(Ue,[[.086,.021,.01,r],[.1,.027,.033,r],[.108,.031,.035,r]],6)}i.coating=vt.metal;for(const s of t)lc(i,e,s,[[-.027,4e-4,Ft],[-.027,.003,Ft],[-.025,.0065,10001304],[-.02,.004,Ce],[.02,.004,Ce],[.025,.0065,10001304],[.027,.003,Ft],[.027,4e-4,Ft]],6)}const $M=[[.75,0],[.934,.048],[.991,.173],[1,.522],[.954,.744],[.811,.887],[.529,.971],[.183,1],[-.183,1],[-.529,.971],[-.811,.887],[-.954,.744],[-1,.522],[-.991,.173],[-.934,.048],[-.75,0]];function tw(i,t){const e=[[-.179,-t*.011,.012,.123,.132],[-.174,-t*.011,.031,.113,.144],[-.161,-t*.008,.047,.107,.153],[-.142,-t*.004,.055,.104,.158],[-.121,-t*.002,.058,.103,.161],[-.101,0,.058,.103,.165],[-.08,0,.056,.103,.171],[-.059,t*.001,.054,.104,.18],[-.038,t*.002,.052,.106,.193],[-.02,t*.002,.051,.106,.211],[-.004,t*.002,.051,.105,.231],[.019,t*.001,.053,.103,.243],[.047,0,.054,.103,.247],[.076,0,.053,.103,.242],[.099,0,.046,.106,.235],[.114,0,.032,.112,.214],[.118,0,.014,.124,.195]];i.coating=vt.rubber,Od(i,e,$M,[kr,2040356,2435114,3487803,3750717,3619130,2764080,Ft]);for(const h of[-1,1]){const u=([f,d,p,g,A],m,v=0)=>[d+h*(p+v),g+(A-g)*m,f];gi(i,Ft,e.map(f=>u(f,.17,35e-5)),[0,.0025,0],h<0),gi(i,Ce,e.slice(1,9).map(f=>u(f,.54,45e-5)),[0,.0016,0],h<0);for(let f=4;f<8;f++){const d=u(e[f],.57),p=u(e[f],.32,-2e-4);d[2]+=.005,p[2]-=.003,gi(i,1316377,[d,p],[0,0,.0028],h<0)}for(const[f,d]of[[2,.37],[3,.494],[4,.365],[12,.27],[13,.375]]){const p=u(e[f],d,5e-4),g=u(e[f+1],d-.075,25e-5);gi(i,f%2?6908779:5527385,[p,g],[0,47e-5,0],h<0)}}gi(i,5263956,e.slice(0,5).map(([h,u,,,f])=>[u,f+3e-4,h]),[65e-5,0,0],!0),i.loft(3487803,[[.182,.024,.01,-.035],[.211,.032,.017,-.019],[.239,.034,.017,-.019],[.257,.03,.012,-.015]],8,1,6);const n=e.slice(4,11);i.coating=vt.cloth;const s=h=>n.map(([u,f,d,p,g])=>[f+h*d*.457,g-.021*(g-p)+.003,u]),r=s(-1),o=s(1);for(const h of[r,o])h[0][1]-=.004,h[h.length-1][1]-=.003,i.cord(5461594,h,.005,.0055,4);for(let h=1;h<n.length;h++)for(const[u,f]of[[r[h-1],o[h]],[o[h-1],r[h]]]){const d=u[0]>0,p=[(u[0]+f[0])/2,(u[1]+f[1])/2+(d?.009:.0063),(u[2]+f[2])/2];gi(i,d?9803413:8093053,[[u[0],u[1]+.002,u[2]],p,[f[0],f[1]+.002,f[2]]],[0,(f[1]-u[1])*.122,.0025],d)}i.coating=vt.cloth;const a=[[.223,.048,.063,.043],[.252,.054,.068,.041],[.268,.053,.065,.042],[.277,.05,.062,.042],[.282,.045,.056,.043],[.279,.037,.047,.043],[.263,.034,.046,.043]];i.loft(5592921,a,10,0,10,1e-4),i.loft(3685181,a.slice(2,4),10,0,10,.001),i.coating=vt.rubber;const c=[[.166,.048,.069,.043],[.181,.059,.08,.044],[.209,.059,.078,.043],[.234,.058,.075,.043],[.254,.059,.073,.043],[.26,.052,.065,.043]];i.loft(2566699,c,16,-5,10,4e-4),i.loft(4014145,c.slice(1,5),16,-2,4,.001);for(const h of[.196,.205,.214]){const u=.124-(h-.196)*.084;i.cord(Ft,[[-.02,h,u-.005],[0,h,u],[.02,h,u-.005]],.0017,.0023,4)}i.cord(1579548,[[0,.249,.111],[0,.276,.119],[0,.287,.107],[0,.276,.095]],.008,.003,5);for(const h of[-1,1])i.cord(Ce,[[h*.05,.165,.08],[h*.055,.19,.074],[h*.055,.22,.069]],.002,.003),i.cord(Ft,[[h*.052,.166,.061],[h*.059,.195,.053],[h*.058,.218,.049]],.002,.004);lc(i,.187,.043,[[-.066,.001,Ft],[-.065,.005,yn],[-.064,.009,Ue],[-.061,.015,Ce],[-.057,.017,kr]],8),lc(i,.187,.043,[[.057,.017,kr],[.061,.015,Ce],[.064,.009,Ue],[.065,.005,yn],[.066,.001,Ft]],8);const l=[[.043,.166,.024],[.056,.176,.012],[.056,.179,-.006],[.053,.183,-.021],[.043,.195,-.033],[.026,.206,-.038],[0,.209,-.039]];for(const[h,u,f]of l.slice(0,-1).reverse())l.push([-h,u,f]);gi(i,1513755,l,[0,.007,.008],!0),i.loft(3750972,[[.226,.055,.068,.043],[.23,.062,.08,.043],[.248,.062,.078,.043],[.252,.055,.068,.043]],16,0,16,5e-4);for(let h=0;h<6;h++){const u=2.1+h*.149,f=t*.063*Math.sin(u),d=.043+.081*Math.cos(u);gi(i,Ft,[[f,.232,d],[f,.246,d]],[t*.0013*Math.cos(u),0,-.0013*Math.sin(u)],t<0)}return i.loft(1579547,[[.226,.006,.024,.014,t*.058],[.229,.009,.028,.014,t*.058],[.249,.009,.028,.014,t*.058],[.252,.006,.024,.014,t*.058]],8),i.coating=vt.metal,i.cord(9277582,[[t*.053,.239,-.016],[t*.064,.239,-.004],[t*.066,.239,.021],[t*.062,.239,.04]],.004,.009,6),i.coating=vt.rubber,i.cord(5066833,[[t*.065,.239,.034],[t*.069,.239,.016],[t*.066,.239,.005]],.004,.009,6),new T(t*.073,.239,.016)}class ew{data;zones=new Map;abrasion;local;changed=!1;constructor(t){const{skinIndex:e,position:n,uv:s}=t.geometry.attributes;this.local=new Float32Array(n.array),this.abrasion=new Ee(new Float32Array(n.count),1).setUsage(We),t.geometry.setAttribute("abrasion",this.abrasion);for(let r=0;r<n.count;r++){let o=t.skeleton.bones[e.getX(r)];if(o.name==="wheel")continue;o.name==="glove"&&(this.local[3*r+1]-=.265,o=o.parent),s.getX(r)>2/3&&s.getY(r)>.5&&(this.local[3*r]=100);let a=this.zones.get(o);if(!a){const c=o.name==="jacket"?.205:o.name==="elbow"||o.name==="helmet"?.135:.161;a={start:r,end:r,offset:8*this.zones.size,radius:c,dirty:!1},this.zones.set(o,a)}a.end=r+1}this.data=new Float32Array(this.zones.size*8)}rub(t,e,n){const s=this.zones.get(t);if(!s||n<8e-4)return;const r=this.data;let o=1/0,a=s.offset;for(let c=s.offset;c<=s.offset+4;c+=4){const l=r[c+3]?(e.x-r[c])**2+(e.y-r[c+1])**2+(e.z-r[c+2])**2:1/0;l<o&&(o=l,a=c)}if(o>(s.radius*.63)**2){const c=s.offset;if(a=r[c+3]<=r[c+7]?c:c+4,r[a+3]>.08)return;e.toArray(r,a)}r[a+3]!==1&&(r[a+3]=Math.min(1,r[a+3]+n),this.changed=s.dirty=!0)}flush(){if(!this.changed)return;const{data:t,local:e,abrasion:n}=this;for(const s of this.zones.values()){if(!s.dirty)continue;s.dirty=!1;const r=1/(s.radius*s.radius);for(let o=s.start;o<s.end;o++){let a=0;for(let c=s.offset;c<s.offset+8;c+=4){if(!t[c+3])continue;const l=(e[o*3]-t[c])**2+(e[o*3+1]-t[c+1])**2+(e[o*3+2]-t[c+2])**2;a=Math.max(a,t[c+3]*Math.min(1,(1-l*r)*1.55))}n.setX(o,a)}}n.needsUpdate=!0,this.changed=!1}restore(t,e){for(const n of this.zones.values())for(let s=n.offset;s<n.offset+8;s++)this.data[s]!==t[e+s]&&(this.data[s]=t[e+s],this.changed=n.dirty=!0);this.flush()}reset(){this.data.fill(0),this.abrasion.array.fill(0),this.abrasion.needsUpdate=!0,this.changed=!1}}function nw(i=Za){const t=new aM(i.shirt==="pro"),e=xM(t,i),n=MM(t,i),s=WM(t,i),r=[-1,1].map(l=>({side:l,...EM(t,l,i),...PM(t,l,i),...qM(t,i,l)})),o=i.shirt==="starter"?t.blend(n,e,[0,0,0],.285,.025,.86):t.blend(n,n,[0,0,0],.325,.045,.84);for(const{side:l,upper:h,lower:u,thigh:f,shin:d,foot:p}of r)t.blend(h,n,[l*.207,.475,0],-.094,.053,.52),i.elbows==="none"&&i.shirt==="starter"?t.blend(u,h,[0,-.295,0],-.055,.055,1):t.blend(u,h,[0,-.295,0],-.066,.042,.34),t.blend(f,e,[l*.09,0,0],-.137,.035,.42),t.blend(d,p,[0,.44+.184,.044],-.202,-.356,1),i.knees==="none"&&i.bottom==="starter"?t.blend(d,f,[0,-.465,0],-.069,.069,1):t.blend(d,f,[0,-.465,0],-.069,.032,.29);const a=t.finish();for(const{wheels:l,hand:h,radius:u}of r){h.position.y=-.265;for(const{wheel:f,z:d}of l)f.position.set(0,u,d)}const c=new ew(a);return{pelvis:e,torso:n,head:s,limbs:r,mesh:a,hem:o,wear:c,loadout:i}}const iw={grade:0,tuck:0,prepare:0,air:0,landing:0,crash:0,menu:!1},{damp:Re,smoothstep:Is}=Me,Na=[[10,0,9,25,17,1,1,19,13,-6,-39],[8,0,8,11,13,-3,0,-12,8,-2,-32],[6,-1,7,-5,11,8,1,-42,-6,0,2],[5,-1,5,-20,11,11,1,-51,-27,-2,46],[2,-1,5,-27,7,14,0,-54,-35,-1,61],[1,-1,5,-27,4,17,-2,-52,-37,0,66],[-2,-1,1,-31,1,15,-4,-44,-36,2,66],[-3,-1,-1,-30,0,16,-4,-33,-32,2,62],[-4,0,-5,-13,-2,12,-5,-7,-18,-1,48],[-5,0,-6,-1,-8,-8,-1,26,7,0,0],[-6,0,-8,10,-12,-16,3,40,25,4,-40],[-6,1,-9,19,-14,-19,3,48,30,3,-47],[-6,2,-8,22,-16,-19,3,49,32,3,-52],[-5,2,-6,21,-14,-16,2,46,31,2,-51],[0,1,-1,22,-4,-10,1,37,26,0,-47],[5,1,4,24,6,-4,1,28,20,-3,-43]];class sw{frame=0;pose=new Float32Array(11);advance(t,e,n,s){this.frame=(this.frame+8*t*(.89+.36*e))%16;const r=Math.floor(this.frame),o=this.frame-r,a=Na[(r+15)%16],c=Na[r],l=Na[(r+1)%16],h=Na[(r+2)%16];for(let u=0;u<11;u++){const f=.5*(l[u]-a[u]),d=.5*(h[u]-c[u]),p=l[u]-c[u],g=c[u]+o*(f+o*(3*p-2*f-d+o*(f+d-2*p)));this.pose[u]=.001*s*(1-n*(u<5?.56:.84))*g}}}class Au{state="Idle";time=0;drive=0;turn=0;stop=0;tuck=0;uphill=0;sprint=0;menu=0;air=0;compress=0;prepare=0;stumble=0;recoil=0;staggerTime=0;bump=0;ramp=0;launch=0;reach=0;brace=0;aero=0;crash=0;gather=0;balance=new sw;launchPush=0;impact=0;advance(t,e,n,s,r,o,a){this.time+=t;const c=Math.min(1,e/23),l=Is(a.grade,.012,.09),h=Math.max(a.tuck,Is(-a.grade,.025,.11)*c),u=this.select(e,n,s,r,o,a,l,h);this.state=u,this.menu=a.menu?1:Re(this.menu,0,8,t),this.crash=a.menu?0:Re(this.crash,a.crash,17,t);const f=a.menu?0:Me.clamp(a.stumble??0,0,1);this.staggerTime=f>.01&&this.stumble<.01?0:this.staggerTime+t,this.stumble=Re(this.stumble,f,19,t),this.bump=Re(this.bump,a.menu?0:Me.clamp(a.bump??0,0,1),31,t);const d=u==="Bracing"?a.brace?.amount??0:0;this.brace=d>0?Re(this.brace,d,22,t):0,this.recoil=Re(this.recoil,f*(a.stumbleSide||1),13,t);const p=u==="Jump"||u==="Landing"||u==="Jump Preparation";this.gather=Re(this.gather,p?1:0,p?16:8,t),this.ramp=Re(this.ramp,a.approach??0,18,t),this.launch=Re(this.launch,a.takeoff??0,13,t),this.reach=Re(this.reach,a.descending??0,21,t),this.air=Re(this.air,p?a.air:0,a.takeoff?10:30,t),this.prepare=Re(this.prepare,u==="Jump Preparation"?a.prepare:0,22,t),this.compress=Re(this.compress,p?Math.max(a.prepare,a.landing):0,27,t);const g=(1-this.menu)*(1-this.crash),A=g*(1-Math.max(Is(this.gather,0,.88),this.air,this.compress)),m=u==="Braking";this.stop=Re(this.stop,m?r*Is(e,0,2.4):0,15,t);const v=(a.aero??Is(e,12,23))*g*A*(1-.76*Math.abs(n))*(1-f)*(1-this.ramp)*(1-d)*(1-r);return this.aero=Re(this.aero,v,9,t),this.turn=Re(this.turn,a.menu?0:n*(.36+.64*Math.sqrt(c)),12,t),this.drive=Re(this.drive,m||a.menu?0:s,10,t),this.launchPush=Re(this.launchPush,(1-Is(e,1,7))*s*A,13,t),this.impact=Re(this.impact,a.landing,a.landing>this.impact?24:8,t),this.balance.advance(t,c,this.drive,A*(1-d)*(1-this.aero*.86)*(1-f)*(1-this.stop)*(1-this.ramp)*Is(e,.15,2.9)),this.sprint=Re(this.sprint,u==="Sprint"?1:0,7,t),this.uphill=Re(this.uphill,u==="Uphill Skating"?l:0,7,t),this.tuck=Re(this.tuck,(u==="Downhill Tuck"?h:c*.72)*(1-this.drive)*(1-this.stop)*A,8,t),A*(1-.98*this.ramp)}select(t,e,n,s,r,o,a,c){return o.menu?"Idle":o.crash>0?"Crash":o.air>0?"Jump":(o.brace?.amount??0)>.01?"Bracing":o.landing>0?"Landing":o.prepare>0?"Jump Preparation":(o.stumble??0)>.025?"Stumble":s>.025&&t>.02?"Braking":t<.05&&n<.025?"Idle":Math.abs(e)>.24?e>0?"Lean Right":"Lean Left":n>.06?a>.12?"Uphill Skating":t>15&&n>.72?"Sprint":Math.sin(r)>0?"Push Right":"Push Left":c>.28?"Downhill Tuck":"Coasting"}}const Wn=1/120,{clamp:Ys}=Me,kn=new T,li=new T,Le=new T,Ln=new T,ke=new Xe,Xn=new Xe,Oe=new T,oe=new T,yr=new T,rw=new T(1,0,0),Ai=new T,ow={hips:[[-.066,0,.012,.132],[.066,0,.012,.132]],jacket:[[0,.095,0,.171],[-.075,.26,0,.131],[.075,.26,0,.131],[-.093,.437,0,.144],[.093,.437,0,.144],[0,.545,0,.102]],helmet:[[0,.025,.01,.162]],sleeve:[[0,-.022,0,.093],[0,-.147,0,.089],[0,-.257,0,.075]],elbow:[[0,-.03,0,.073],[0,-.13,0,.076],[0,-.232,0,.063],[0,-.322,-.008,.071]],thigh:[[0,-.023,.01,.127],[0,-.167,0,.123],[0,-.304,-.01,.101],[0,-.419,0,.091]],shin:[[0,-.026,-.012,.091],[0,-.142,.012,.084],[0,-.25,.01,.077],[0,-.359,0,.065]],"inline skate":[[0,.06,-.114,.071],[0,.06,-.006,.064],[0,.06,.102,.068],[0,.133,-.106,.087],[0,.164,.032,.105],[0,.237,.051,.085]]},aw=[[0,.045,-.127,.051],[0,.045,-.047,.048],[0,.045,.033,.048],[0,.045,.113,.051],[0,.121,-.104,.077],[0,.164,.032,.096],[0,.237,.046,.081]];function Gd(i){return i.name==="inline skate"&&i.children.length===4?aw:ow[i.name]}function mu(i,t,e){Xn.copy(i.quaternion).invert().multiply(t.quaternion),Ln.set(0,1,0).applyQuaternion(Xn);const n=Math.acos(Ys(Ln.y,-1,1));n<.035||(i.rotateY(Math.atan2(Ln.x*e,Ln.z*e)),t.quaternion.copy(i.quaternion).multiply(Xn.setFromAxisAngle(rw,e*n)))}function hc(i,t,e){const n=t.x*e*.5,s=t.y*e*.5,r=t.z*e*.5;i.set(i.x+n*i.w+s*i.z-r*i.y,i.y+s*i.w+r*i.x-n*i.z,i.z+r*i.w+n*i.y-s*i.x,i.w-n*i.x-s*i.y-r*i.z).normalize()}class cw{constructor(t,e,n,s,r){this.bone=t,this.center=new T(...e),this.invMass=1/n,this.invI=this.invMass/(s*s),t.getWorldQuaternion(this.q),t.getWorldPosition(this.p).add(Le.copy(this.center).applyQuaternion(this.q)),this.probes=r.map(([o,a,c,l])=>({local:new T(o,a,c).sub(this.center),world:new T,radius:l})),this.extent=Math.max(...this.probes.map(o=>o.local.length()+o.radius))}bone;p=new T;q=new Xe;before=new T;previous=new Xe;v=new T;omega=new T;center;probes;extent;invMass;invI;contact=!1;patch=new T;abrasion=0;predict(){this.before.copy(this.p),this.previous.copy(this.q),this.v.y-=9.81*Wn,this.p.addScaledVector(this.v,Wn),hc(this.q,this.omega,Wn),this.contact=!1,this.abrasion=0}weight(t,e){return this.invMass+this.invI*Ln.crossVectors(t,e).lengthSq()}project(t,e,n){this.p.addScaledVector(e,this.invMass*n),hc(this.q,Ln.crossVectors(t,e),this.invI*n)}finish(){const t=this.v.y;this.v.subVectors(this.p,this.before).multiplyScalar(1/Wn),this.contact&&(this.v.y=Math.min(this.v.y,.22+Math.max(t,-.14*t))),Xn.copy(this.previous).invert().premultiply(this.q),this.omega.set(Xn.x,Xn.y,Xn.z).multiplyScalar(Math.sign(Xn.w)*2/Wn),this.omega.clampLength(0,11).multiplyScalar(this.contact?.72:.973)}energy(){return this.v.lengthSq()/this.invMass+this.omega.lengthSq()/this.invI}}class lw{constructor(t,e,n,s,r,o=0){this.a=t,this.b=e,this.limits=r,this.region=o,this.localA=new T(...n).sub(t.center),this.localB=new T(...s).sub(e.center)}a;b;limits;region;guard=0;rest=0;localA;localB;limit(t,e){ke.copy(t).invert().multiply(e);const n=Math.sqrt(ke.x**2+ke.y**2+ke.z**2);if(n<1e-8)return!1;const s=(ke.w<0?-2:2)*Math.atan2(n,Math.abs(ke.w))/n,r=ke.x*s,o=ke.y*s,a=ke.z*s,c=this.limits;let l=Ys(r,c[0],c[1]),h=Ys(o,c[2],c[3]),u=Ys(a,c[4],c[5]);if(this.region&&this.guard){const d=this.region===1,p=this.region===2,g=this.guard,A=this.rest;if(d||p){const m=d?1.39-A*.18:1.26-A*.16,v=d?.88-A*.24:.435-A*.116,M=d?.39:.45,x=Math.hypot((l-M)/m,h/(d?.98:.62),u/v),S=1-g*(1-1/Math.max(1,x));l=M+(l-M)*S,h*=S,u*=S}else this.region===3?l+=g*(Math.max(l,.46-.22*A)-l):this.region===4&&(l+=g*(Math.min(l,-.31+.18*A)-l))}const f=Math.sqrt(l*l+h*h+u*u);return l===r&&h===o&&u===a&&f<=2.68?!1:(ke.setFromAxisAngle(Ln.set(l,h,u).normalize(),Math.min(2.68,f)).premultiply(t),!0)}solve(){const{a:t,b:e}=this;if(this.limit(t.q,e.q)){ke.multiply(Xn.copy(e.q).invert()),Ln.set(ke.x,ke.y,ke.z),Ln.clampLength(0,.055);const s=Math.sign(ke.w)*1.73/(t.invI+e.invI);hc(t.q,Ln,-s*t.invI),hc(e.q,Ln,s*e.invI)}if(kn.copy(this.localA).applyQuaternion(t.q),li.copy(this.localB).applyQuaternion(e.q),Le.subVectors(e.p,t.p).add(li).sub(kn),Le.lengthSq()<1e-10)return;oe.copy(Le).normalize();const n=1/(t.weight(kn,oe)+e.weight(li,oe));t.project(kn,Le,n),e.project(li,Le,-n)}damp(){const{a:t,b:e}=this,n=(t.contact||e.contact?.31:.14)/(t.invI+e.invI);if(Le.subVectors(e.omega,t.omega),this.region&&this.guard){ke.copy(t.q).invert().multiply(e.q);const s=ke.w<0?-1:1,r=this.region===1?.57:this.region===2?.49:this.region===3?.84:-.74;Ln.set(2*ke.x*s-r,ke.y*s,2*ke.z*s).applyQuaternion(t.q).clampLength(0,1.25),Le.addScaledVector(Ln,this.guard*(1-.82*this.rest)*(e.contact?.28:1)*2.75)}t.omega.addScaledVector(Le,n*t.invI),e.omega.addScaledVector(Le,-n*e.invI)}pose(){const{a:t,b:e}=this,n=t.bone,s=e.bone;s.quaternion.copy(this.limit(n.quaternion,e.q)?ke:e.q),s.position.copy(n.position).add(kn.addVectors(this.localA,t.center).applyQuaternion(n.quaternion)).sub(li.addVectors(this.localB,e.center).applyQuaternion(s.quaternion))}}class hw{constructor(t,e,n=0,s=0){this.a=t,this.b=e,this.startA=n,this.startB=s,this.extentSq=(t.extent+e.extent)**2}a;b;startA;startB;extentSq;solve(){const{a:t,b:e}=this;if(t.p.distanceToSquared(e.p)>this.extentSq)return;let n=0;for(let r=this.startA;r<t.probes.length;++r){const o=t.probes[r];for(let a=this.startB;a<e.probes.length;++a){const c=e.probes[a],l=o.radius+c.radius-.009,h=o.world.distanceToSquared(c.world);if(h>=l*l)continue;const u=l-Math.sqrt(h);u<=n||(n=u,oe.subVectors(o.world,c.world),h<1e-10&&oe.subVectors(t.p,e.p),oe.normalize(),kn.subVectors(o.world,t.p),li.subVectors(c.world,e.p))}}if(n<=0)return;const s=1/(t.weight(kn,oe)+e.weight(li,oe));Le.copy(oe).multiplyScalar(Math.min(.021,.78*n)),t.project(kn,Le,s),e.project(li,Le,-s)}}class fw{c=1;s=0;top=0;box;set(t,e){this.box=t,this.c=Math.cos(t.yaw),this.s=Math.sin(t.yaw),this.top=e(t.z)+t.height}penetration(t,e){const n=this.box,s=this.top+e-t.y;if(s<=0)return 0;const r=t.x-n.x,o=t.z-n.z,a=this.c*r-this.s*o,c=n.halfWidth+e-Math.abs(a);if(c<=0)return 0;const l=this.s*r+this.c*o,h=n.halfDepth+e-Math.abs(l);return h<=0?0:(s<c&&s<h?oe.set(0,1,0):c<h?oe.set(this.c,0,-this.s).multiplyScalar(a<0?-1:1):oe.set(this.s,0,this.c).multiplyScalar(l<0?-1:1),Math.min(c,h,s))}}function gu(i,t,e,n,s){i.contact=!0,kn.copy(e).applyQuaternion(i.q).addScaledVector(oe,-n),li.copy(e).applyQuaternion(i.previous).addScaledVector(oe,-n),yr.subVectors(i.before,i.p).add(li).sub(kn),yr.x+=(s?.vx??0)*Wn,yr.z+=(s?.vz??0)*Wn,yr.addScaledVector(oe,-oe.dot(yr)).clampLength(0,t*(s?.34:.72)),Le.copy(yr).addScaledVector(oe,t),i.project(kn,Le,1/i.weight(kn,oe))}class uw{constructor(t,e,n,s,r,o,a){this.severity=o,this.spin=a,this.surface=t.mesh,this.wear=t.wear,this.hem=t.hem;for(const{upper:v,lower:M,thigh:x,shin:S,hand:_}of t.limbs)mu(v,M,1),mu(x,S,-1),_.quaternion.identity();this.surface.updateWorldMatrix(!0,!0);const c=(v,M,x,S)=>{const _=new cw(v,M,x,S,Gd(v));return this.bodies.push(_),_},l=(v,M,x,S,_=[0,0,0],E=0)=>this.joints.push(new lw(v,M,x,_,S,E));this.hips=c(t.pelvis,[0,0,.01],11,.137),this.torso=c(t.torso,[0,.287,0],26,.198);const h=c(t.head,[0,.017,.01],5,.121);l(this.hips,this.torso,[0,0,0],[-.79,.33,-.56,.56,-.43,.43]),l(this.torso,h,[0,.682,-.035],[-.55,.7,-.89,.89,-.47,.47]);const u=[],f=(v,M,x=0,S=0)=>this.contacts.push(new hw(v,M,x,S));for(const v of t.limbs){const M=v.side,x=c(v.upper,[0,-.147,0],2.3,.111),S=c(v.lower,[0,-.169,0],1.8,.124),_=c(v.thigh,[0,-.201,0],7.9,.154),E=c(v.shin,[0,-.212,0],3.9,.143),w=c(v.foot,[0,.133,0],1.9,.111);l(this.torso,x,[M*.207,.475,0],[-.95,2.38,-.98,.98,M>0?-.25:-2.1,M>0?2.1:.25],void 0,1),l(x,S,[0,-.295,0],[.035,2.39,-.47,.47,-.08,.08],void 0,3),l(this.hips,_,[M*.09,0,0],[-.39,2.14,-.57,.57,M>0?-.15:-.89,M>0?.89:.15],void 0,2),l(_,E,[0,-.465,0],[-2.42,-.018,-.1,.1,-.045,.045],void 0,4),l(E,w,[0,-.44,0],[-.53,.78,-.57,.57,-.32,.32],[0,.184,.044]),u.push({upper:x,lower:S,thigh:_,shin:E,skate:w}),f(this.torso,x,0,2),f(this.torso,_,1,2),f(x,h),f(S,h),f(x,this.hips);for(const y of[S,E,w])f(y,this.torso),f(y,this.hips);f(_,w),f(E,h),f(w,h)}const[d,p]=u;this.pairs.push({a:d.skate,b:p.skate,limit:.86},{a:d.lower,b:p.lower,limit:1.02},{a:d.shin,b:p.shin,limit:.65}),f(d.thigh,p.thigh,1,1),f(d.upper,p.upper),f(d.lower,p.lower),f(d.shin,p.shin),f(d.skate,p.skate);for(const v of u){const M=v===d?p:d;f(v.upper,M.lower),f(v.thigh,M.shin),f(v.thigh,M.skate),f(v.shin,M.skate);for(const x of u)f(v.lower,x.thigh),f(v.lower,x.shin),f(v.lower,x.skate)}const g=Ys(o,0,1);oe.set(s,0,r).normalize();const m=Math.max(0,n*oe.z-e*oe.x)*(.32+.17*g)+.92*g;for(const v of this.bodies){const M=Ys(v.p.y-this.hips.p.y,-.9,.76);v.v.set(e,.14+.36*g,-n),v.v.addScaledVector(oe,m*(1-.41*M)),v.v.z-=M*(1.15+g),v.omega.set(-2.6-g,oe.x*2.2+.45,oe.x*2.87+.57)}}severity;spin;bodies=[];joints=[];contacts=[];nearby=[];count=0;remaining=0;slope=0;firstStep=!0;elapsed=0;pairs=[];hit={point:new T,normal:new T,speed:0,box:void 0};slide={point:new T,normal:new T,velocity:new T,speed:0,box:void 0,region:""};wear;hem;record(t,e,n){if(n?.bystander)return;const s=li.subVectors(Oe,t.p).addScaledVector(oe,-e);Ai.crossVectors(t.omega,s).add(t.v),Ai.x-=n?.vx??0,Ai.z-=n?.vz??0;const r=Ai.dot(oe);Ai.addScaledVector(oe,-r);const o=Ai.length(),a=(Wn*o*.51+Math.max(0,-r-1.25)*.079)*this.severity;a>t.abrasion&&(t.patch.copy(s).applyQuaternion(Xn.copy(t.q).invert()).add(t.center),t.abrasion=a),o>this.slide.speed&&t.bone.name!=="inline skate"&&(this.slide.speed=o,this.slide.point.copy(Oe).addScaledVector(oe,-e),this.slide.normal.copy(oe),this.slide.velocity.copy(Ai),this.slide.box=n,this.slide.region=t.bone.name),!(-r<=this.hit.speed)&&(this.hit.speed=-r,this.hit.point.copy(Oe).addScaledVector(oe,-e),this.hit.normal.copy(oe),this.hit.box=n)}hips;torso;surface;collide(t,e){for(const{local:n,radius:s}of t.probes){Oe.copy(n).applyQuaternion(t.q).add(t.p);const r=e(Oe.z,Oe.x)+s-Oe.y;r>0&&(oe.set(0,1,-this.slope).normalize(),this.record(t,s),gu(t,r,n,s));for(let o=0;o<this.count;++o){const a=this.nearby[o],c=a.penetration(Oe,s);c>0&&(this.record(t,s,a.box),gu(t,c,n,s,a.box))}}}integrate(t){const e=this.hips.p.z;this.slope=(t(e+.15)-t(e-.15))/.3,this.elapsed+=Wn,this.spin(Wn),Ai.copy(this.torso.v).applyQuaternion(Xn.copy(this.torso.q).invert()).multiplyScalar(-63e-5).clampLength(0,.011),this.hem.position.lerp(Ai,.105),this.hem.quaternion.slerp(Xn.identity(),.072);const n=Me.smoothstep(this.elapsed,.02,.28),s=Me.smoothstep(this.elapsed,.3,1.1);for(const a of this.joints)a.guard=n,a.rest=s;let r=0;for(const a of this.bodies)a.predict(),r+=a.energy();for(let a=0;a<7;++a){for(const{a:c,b:l,limit:h}of this.pairs){Le.subVectors(c.p,l.p);const u=Le.length(),f=u-h-(1-s)*.16;if(f<=0)continue;const d=n*Math.min(.0045,.068*f)/(u*(c.invMass+l.invMass));c.p.addScaledVector(Le,-d*c.invMass),l.p.addScaledVector(Le,d*l.invMass)}for(const c of this.joints)c.solve();for(const c of this.bodies)for(const l of c.probes)l.world.copy(l.local).applyQuaternion(c.q).add(c.p);for(const c of this.contacts)c.solve();for(const c of this.bodies)this.collide(c,t)}let o=0;for(const a of this.bodies){a.abrasion>0&&this.wear.rub(a.bone,a.patch,a.abrasion);const c=Math.max(3.2,a.v.length()+.55);a.finish(),a.v.clampLength(0,Math.min(32,c)).multiplyScalar(.9987),o+=a.energy()}for(const a of this.joints)a.damp();if(o>r){const a=Math.sqrt(r/o);for(const c of this.bodies)c.v.multiplyScalar(a),c.omega.multiplyScalar(a)}}advance(t,e,n,s,r){this.slide.speed=0,this.remaining+=Ys(t,0,.125),this.count=0;for(const o of n){const a=1.55+32*this.remaining,c=Math.cos(o.yaw),l=Math.sin(o.yaw),h=this.hips.p.x-o.x,u=this.hips.p.z-o.z;if(Math.abs(c*h-l*u)>o.halfWidth+a||Math.abs(l*h+c*u)>o.halfDepth+a)continue;(this.nearby[this.count]??=new fw).set(o,e),this.count++}for(this.firstStep&&(this.clearance(e,s,!0),this.firstStep=!1);this.remaining+1e-10>=Wn;)this.integrate(e),this.remaining-=Wn;r?(this.wear.flush(),this.pose(s),this.clearance(e,s,!1)):s.copy(this.torso.p)}clearance(t,e,n){const s=this.surface;s.updateWorldMatrix(!0,!0);const{position:r,skinIndex:o,skinWeight:a}=s.geometry.attributes,c=s.skeleton.bones,l=r.array,h=o.array,u=a.array,f=kn.set(0,0,0),d=t(e.z),p=(t(e.z+.3)-t(e.z-.3))/.6;for(let g=0;g<4;++g){let A=0,m=0;for(let v=0,M=0;v<l.length;v+=3,M+=4){const x=c[h[M]].matrixWorld.elements,S=l[v],_=l[v+1],E=l[v+2],w=u[M+1];if(Oe.y=x[1]*S+x[5]*_+x[9]*E+x[13],Oe.z=x[2]*S+x[6]*_+x[10]*E+x[14],!(!this.count&&!w&&Oe.y+f.y>d+p*(Oe.z+f.z-e.z)+.25)){Oe.x=x[0]*S+x[4]*_+x[8]*E+x[12],w&&Oe.lerp(Ai.set(S,_,E).applyMatrix4(c[h[M+1]].matrixWorld),w),Oe.add(f),Oe.y<d+p*(Oe.z-e.z)+.25&&(A=Math.max(A,t(Oe.z,Oe.x)+.004-Oe.y));for(let y=0;y<this.count;y++){const L=this.nearby[y].penetration(Oe,0);L>m&&(m=L,Le.copy(oe))}}}if(m>0&&f.addScaledVector(Le,m+.001),A>0&&(f.y+=A+.001),!m)break}for(const g of this.bodies)g.bone.position.add(f),n&&g.p.add(f);e.add(f)}pose(t){const{hips:e,torso:n}=this;e.bone.quaternion.copy(e.q),e.bone.position.copy(e.p).sub(Le.copy(e.center).applyQuaternion(e.q));for(const s of this.joints)s.pose();t.copy(n.center).applyQuaternion(n.bone.quaternion).add(n.bone.position)}}const{clamp:ka,smoothstep:Oa,damp:dw}=Me,pw=Math.PI*2;class vu{extension=0;reach=0;lift=0;yaw=0;spin=0;x=0;z=0;rolling=0;tracked=!1;normal=new T;axis=new T;radius;first;last;constructor(t){this.radius=t[0].wheel.position.y,this.first=t[0].wheel.position.z,this.last=t[t.length-1].wheel.position.z}reset(){this.rolling=this.spin=this.yaw=0,this.tracked=!1}coast(t,e=.13){const n=Math.exp(-e*t);this.spin=this.rolling*(1-n)/(this.radius*e),this.rolling*=n}sample(t,e){const n=t/pw+(e<0?.5:0),s=n-Math.floor(n);this.extension=Oa(s,.126,.511)*(1-Oa(s,.538,.924)),this.reach=Oa(s,.152,.549)*(1-Oa(s,.611,.981)),this.lift=Math.sin(Math.PI*ka((s-.55)/.389,0,1))**2}plant(t,e,n,s){const r=this.normal.set(-n,1,e).normalize(),o=this.axis,a=t.quaternion,c=Math.abs(r.dot(o.set(1,0,0).applyQuaternion(a)));let l=r.dot(o.set(0,1,0).applyQuaternion(a)),h=r.dot(o.set(0,0,1).applyQuaternion(a));(e||n)&&!s&&(t.rotateX(Math.atan2(h,l)),l=Math.hypot(l,h),h=0);const u=Math.sqrt(Math.max(0,1-c*c)),d=(this.radius<.045?Math.max(this.radius*u,.006*c+.0374*u,.01*c+.034*u,.012*c+.0305*u):Math.max(this.radius*u,.007*c+.049*u,.011*c+.043*u,.012*c+.035*u))-l*this.radius-Math.min(h*this.first,h*this.last)-r.dot(t.position);(!s||d>0)&&(t.position.y+=d/r.y)}track(t,e,n,s,r,o,a,c,l,h=0){const u=s+n.x*r+n.z*o,f=n.z*r-n.x*o,d=this.tracked&&t>0&&t<=.09&&Math.abs(u-this.x)<.7,p=d?ka((u-this.x)/t,-8,8):0,g=e-(d?ka((f-this.z)/t,-3,3):0);this.x=u,this.z=f,this.tracked=!0;const A=p*r+g*o,m=g*r-p*o,v=ka(-Math.atan2(A,Math.max(1.6,m)),-.53,.53),M=Me.lerp(a,v,d?c:0);this.yaw=d?dw(this.yaw,M,28,t):M;const x=Math.max(0,m*Math.cos(this.yaw)-A*Math.sin(this.yaw));if(l){this.coast(t);return}this.rolling=x*(1-.58*h),this.spin=this.rolling*t/this.radius}}const{clamp:E0,smoothstep:xu}=Me,Mu=new T(0,-1,0),po=.295,B0=.265;class Aw{normal=new T;tangent=new T;up=new T;rotation=new Xe;basis=new Kt;wrist=new T;target=new T;line=new T;pole=new T;outward=new T;span=0;offset=0;height=0;side=!1;gap=0;set(t,e){const n=Math.cos(e.yaw),s=Math.sin(e.yaw),r=t.position.x-e.x,o=t.position.z-e.z,a=n*r-s*o,c=s*r+n*o,l=Math.abs(a)-e.halfWidth,h=Math.abs(c)-e.halfDepth;this.side=l>h,this.gap=Math.max(l,h),this.offset=this.side?c:a,this.span=Math.max(0,(this.side?e.halfDepth:e.halfWidth)-.116),this.normal.set(this.side?n:s,0,this.side?-s:n).multiplyScalar((this.side?a:c)<0?-1:1),this.tangent.set(this.side?s:n,0,this.side?n:-s),this.rotation.copy(t.quaternion).invert(),this.normal.applyQuaternion(this.rotation),this.tangent.applyQuaternion(this.rotation),this.up.set(0,1,0).applyQuaternion(this.rotation),this.height=e.height<1.6?.842:e.height<1.92?.978:1.14}protect(t,e){let n=0;for(const s of[-1,0,1])this.target.set(s*.207,s?.475:.682,s?0:-.035).applyQuaternion(e.quaternion).add(e.position),n=Math.max(n,(s?.098:.172)-this.gap-this.normal.dot(this.target));t.position.addScaledVector(this.normal,n),e.position.copy(t.position)}protectSkate(t){const e=this.normal,n=.085+.108*Math.abs(e.dot(this.line.set(0,0,1).applyQuaternion(t.quaternion))),s=this.gap+e.dot(this.target.set(0,.15,0).applyQuaternion(t.quaternion).add(t.position));if(s<n){const r=(n-s)/(1-e.y*e.y);t.position.x+=e.x*r,t.position.z+=e.z*r}}protectKnee(t,e,n,s){const r=this.normal,o=.098-this.gap-r.dot(t);if(s*r.dot(n)>=o)return;this.outward.copy(r).addScaledVector(e,-r.dot(e));const a=s*this.outward.length();if(a<1e-6)return;this.outward.normalize();const c=E0(o/a,-1,1);this.line.crossVectors(e,this.outward);const l=Math.sqrt(1-c*c)*(this.line.dot(n)<0?-1:1);n.copy(this.outward).multiplyScalar(c).addScaledVector(this.line,l)}solve(t,e,n,s,r){const{normal:o,tangent:a,up:c,line:l,pole:h,wrist:u,target:f,outward:d}=this,p=e.position,g=this.side&&t*o.x>0,A=a.dot(p)+(this.side?-.235:t*.132),m=E0(A+this.offset,-this.span,this.span)-this.offset;f.copy(o).multiplyScalar(.054-this.gap).addScaledVector(a,m),f.addScaledVector(c,(this.height-f.y)/c.y),l.subVectors(f,p);const v=l.dot(o),M=.554**2-v*v;M>0&&l.lengthSq()>.554**2&&Math.abs(m)<this.span&&(l.addScaledVector(o,-v).setLength(Math.sqrt(M)),f.copy(p).addScaledVector(o,v).add(l));const x=g?0:r*(1-xu(f.distanceTo(p),.58,.94));u.copy(s.position).applyQuaternion(n.quaternion).add(n.position);const S=this.gap+o.dot(u);if(x===0&&S>.192&&this.gap+o.dot(n.position)>.09)return;const _=Math.max(x,1-xu(S,.06,.19));u.lerp(f,x);const E=.054+.133*(1-_**5);u.addScaledVector(o,Math.max(0,E-this.gap-o.dot(u))),l.subVectors(u,p);const w=E0(l.length(),.209,po+B0-.002);l.normalize(),u.copy(p).addScaledVector(l,w);const y=(po*po-B0*B0+w*w)/(2*w),L=Math.sqrt(Math.max(0,po*po-y*y));h.set((this.side?.61:1.35)*t,-1,.27).addScaledVector(o,.36),h.lerp(d.subVectors(n.position,p).normalize(),1-_),n.position.copy(p).addScaledVector(l,y),h.addScaledVector(l,-h.dot(l)).normalize(),this.gap+o.dot(n.position)+L*o.dot(h)<.085&&(d.copy(o).addScaledVector(l,-o.dot(l)),d.lengthSq()>1e-6&&h.copy(d).normalize()),n.position.addScaledVector(h,L),e.quaternion.setFromUnitVectors(Mu,l.subVectors(n.position,p).normalize()),n.quaternion.setFromUnitVectors(Mu,l.subVectors(u,n.position).normalize()),d.copy(o).multiplyScalar(t),h.copy(c).negate(),l.crossVectors(d,h),this.rotation.setFromRotationMatrix(this.basis.makeBasis(d,h,l)),s.quaternion.copy(n.quaternion).invert().multiply(this.rotation),this.rotation.identity(),s.quaternion.slerp(this.rotation,1-_)}}class wu{time=0;velocity=new T;speed=0;air=0;target=new T;update(t,e,n,s,r,o,a){const{clamp:c}=Me,l=c(e,0,.05),h=c((n+Math.abs(s)*.42)/24,0,1),u=c((this.speed-n)*1.2,-1,1),f=c((this.air-r)*19,-1,1);this.speed=n,this.air=r,this.time+=l*(8+13*h);const d=Math.sin(this.time)+.48*Math.sin(this.time*1.64),p=Math.cos(this.time*.78);this.target.set(.006*c(s/7,-1,1)+.004*p*h,.0035*h*d+.009*f+.006*a,.008*h+.003*p*h-.008*o-.005*u);const g=Math.ceil(l*120);for(let A=0;A<g;A++){const m=l/g;this.velocity.addScaledVector(this.target,1260*m).addScaledVector(t.position,-1260*m).multiplyScalar(Math.exp(-31*m)),t.position.addScaledVector(this.velocity,m).clampLength(0,.017)}t.rotation.set(-t.position.z*2.05,.028*h*d,-t.position.x*1.4)}}const mw=13,{smoothstep:Ga,clamp:C0,damp:za}=Me;class gw{panels=[];pos;norm;state=new Float32Array(8);phase=0;speed=0;constructor(t,e){const{position:n,normal:s,skinIndex:r,uv:o}=t.geometry.attributes;this.pos=n,this.norm=s;const a=t.skeleton.bones;for(const[c,l]of a.entries()){const h=l.name==="thigh",u=l.name==="sleeve";if(h?e.bottom!=="starter":e.shirt!=="starter"||!u&&l.name!=="jacket")continue;const f=l.name==="jacket"?0:a.findIndex(A=>A.name===l.name)===c?-1:1,d=[];let p=1/0,g=0;for(let A=0;A<n.count;A++){if(r.getX(A)!==c||o.getX(A)>=1/3||o.getY(A)>=.5)continue;const m=n.getX(A),v=n.getY(A),M=n.getZ(A),x=h?Ga(-v,.105,.32):u?Ga(-v,.046,.175)*(1-Ga(-v,.192,.22)):1-Ga(v,.026,.414);if(!x)continue;const S=Math.hypot(m,M),_=m/(S||1),E=M/(S||1),w=h?.74+.26*_*f:u?.67+.23*_*f:.82+.18*E,y=Math.atan2(m,M),L=(h?3:4)*y+(h?35:24)*v+f*1.41,C=2*y-37*v+f*2.13;d.push(3*A,m,v,M,s.getX(A),s.getY(A),s.getZ(A),x*w,_,E,Math.sin(L),Math.cos(L),Math.sin(C)),p=Math.min(p,A),g=A}d.length&&this.panels.push({first:p,last:g,leg:h,sleeve:u,side:f,samples:Float32Array.from(d)})}this.panels.length&&(this.pos.setUsage(We),this.norm.setUsage(We))}reset(){this.phase=this.speed=0,this.state.fill(0),this.apply()}update(t,e,n,s,r,o,a,c,l){if(!this.panels.length||t<=0)return;const h=Math.min(.06,t),u=this.state,f=C0((e+Math.abs(n)*.56)/24,0,1),d=C0(n/9-.72*s,-1,1);this.phase+=h*(5+f*16+Math.abs(r)*3);const p=C0((this.speed-e)/h/9,-1,1);this.speed=e;const g=(.045+.92*f+.15*o+.23*c)*(1-.32*l);u[0]=Math.sin(this.phase)*g,u[1]=Math.cos(this.phase)*g,u[2]=Math.sin(this.phase*.71)*g,u[3]=Math.cos(this.phase*.71)*g,u[4]=za(u[4],f*(1-.24*l),9,h),u[5]=za(u[5],d*(.16+.84*f),10,h),u[6]=za(u[6],r,16,h),u[7]=za(u[7],o*.57+c*.92-a*.51-p*.23,14,h),this.apply()}settle(t){if(!this.panels.length)return;const e=Math.exp(-7*t);for(let n=0;n<this.state.length;n++)this.state[n]*=e;this.apply()}apply(){if(!this.panels.length)return;const t=this.state,e=this.pos.array,n=this.norm.array;this.pos.clearUpdateRanges(),this.norm.clearUpdateRanges();for(const{first:s,last:r,leg:o,sleeve:a,side:c,samples:l}of this.panels){const h=o?.008:a?.006:.012,u=c*t[6]*(o?1:-.65);for(let f=0;f<l.length;f+=mw){const d=l[f],p=l[f+7],g=l[f+8],A=l[f+9],m=l[f+10]*t[1]-l[f+11]*t[0],v=l[f+11]*t[1]+l[f+10]*t[0],M=l[f+12]*t[2]+l[f+10]*t[3]*.46,x=h*p,S=x*(.63*m+.32*M+.49*t[4]+.32*u+.28*g*t[5]);e[d]=l[f+1]+g*S+x*(.64*t[5]+.17*t[6]),e[d+1]=l[f+2]+x*(.81*m+.42*M+.52*u+.76*t[7]+.54*A*t[4]),e[d+2]=l[f+3]+A*S+x*(.54*t[4]+.22*v-.38*u);const _=x*(o?26:18)*v;n[d]=l[f+4]-A*_,n[d+1]=l[f+5]-_+.14*p*l[f+12]*t[3],n[d+2]=l[f+6]+g*_}this.pos.addUpdateRange(3*s,3*(r-s+1)),this.norm.addUpdateRange(3*s,3*(r-s+1))}this.pos.needsUpdate=this.norm.needsUpdate=!0}}const vw=new T(0,-1,0),T0=.465,bu=.44;function Qa(i,t,e){i.quaternion.setFromUnitVectors(vw,t.normalize()),i.rotateY(e)}class xw{root=new Jn;rig;delta=new T;bendPole=new T;elbowLine=new T;sleevePoint=new T;clearance=new T;visibility(t){const e=this.rig.mesh.material;if(e.opacity===t)return;const n=t>0&&t<1;e.transparent!==n&&(e.transparent=n,e.needsUpdate=!0),e.opacity=t}bend=new T;ankle=new T;brakeFoot=new T;warmup;motion=new Au;left;right;support=new Aw;fabric;cloth=new wu;ragdoll;focus=new T;get fallHit(){return this.ragdoll?.hit}get slideHit(){return this.ragdoll?.slide.speed?this.ragdoll.slide:void 0}get skeleton(){return this.rig.mesh.skeleton}get falling(){return this.ragdoll!==void 0}get state(){return this.falling?"Crash":this.motion.state}nodes;key=new Xe;poseSize;debugSpheres;probes(){this.root.updateMatrixWorld(!0);const t=this.debugSpheres??=[];let e=0;for(const n of this.skeleton.bones){const s=Gd(n);if(s)for(const[r,o,a,c]of s)(t[e++]??={point:new T,radius:c}).point.set(r,o,a).applyMatrix4(n.matrixWorld)}return t}capture(t,e=0){for(const n of this.nodes)n.position.toArray(t,e),n.quaternion.toArray(t,e+3),e+=7;this.focus.toArray(t,e),t[e+3]=this.rig.mesh.material.roughness,t.set(this.rig.wear.data,e+4),t.set(this.fabric.state,e+4+this.rig.wear.data.length)}restore(t,e=0,n=e,s=0){s=Me.clamp(s,0,1);for(const o of this.nodes)o.position.fromArray(t,e).lerp(this.delta.fromArray(t,n),s),o.quaternion.fromArray(t,e+3).slerp(this.key.fromArray(t,n+3),s).normalize(),e+=7,n+=7;this.focus.fromArray(t,e).lerp(this.delta.fromArray(t,n),s),this.rig.mesh.material.roughness=Me.lerp(t[e+3],t[n+3],s),this.rig.wear.restore(t,e+4);const r=4+this.rig.wear.data.length;for(let o=0;o<this.fabric.state.length;o++)this.fabric.state[o]=Me.lerp(t[e+r+o],t[n+r+o],s);this.fabric.apply()}constructor(t){this.rig=nw(t),this.warmup=new tM(this.rig.loadout.helmet!=="none"),this.left=new vu(this.rig.limbs[0].wheels),this.right=new vu(this.rig.limbs[1].wheels),this.nodes=[this.root,...this.skeleton.bones],this.fabric=new gw(this.rig.mesh,this.rig.loadout),this.poseSize=this.nodes.length*7+4+this.rig.wear.data.length+this.fabric.state.length,this.root.add(this.rig.mesh),this.update(0,0,0,0,0,0)}bounds(t){return this.root.updateWorldMatrix(!0,!1),this.root.updateMatrixWorld(!0),t.setFromObject(this.rig.mesh,!0)}fall(t,e,n,s,r){this.ragdoll||(this.root.updateMatrixWorld(!0),this.ragdoll=new uw(this.rig,t,e,n,s,r,this.coast),this.root.position.set(0,0,0),this.root.quaternion.identity(),this.ragdoll.pose(this.focus))}coast=t=>{for(const{side:e,wheels:n}of this.rig.limbs){const s=e<0?this.left:this.right;s.coast(t,2.6);for(const{wheel:r}of n)r.rotation.x-=s.spin}};simulateFall(t,e,n,s=!0){this.ragdoll&&this.fabric.settle(t),this.ragdoll?.advance(t,e,n,this.focus,s)}recover(){this.ragdoll=void 0,this.motion=new Au,this.cloth=new wu,this.fabric.reset(),this.rig.hem.position.set(0,0,0),this.rig.wear.reset(),this.left.reset(),this.right.reset(),this.focus.set(0,0,0);for(const{wheels:t}of this.rig.limbs)for(const{wheel:e}of t)e.rotation.x=0;this.update(0,0,0,0,0,0)}solveLeg(t,e,n,s,r){const{ankle:o,delta:a,bend:c}=this;this.motion.brace&&this.support.protectSkate(n),o.set(0,.184,.044).applyQuaternion(n.quaternion).add(n.position),a.subVectors(o,t.position);const l=T0+bu-.006;if(a.lengthSq()>l*l){const d=Math.sqrt(Math.max(0,l*l-a.y*a.y)/(a.x*a.x+a.z*a.z||1));n.position.x+=a.x*(d-1),n.position.z+=a.z*(d-1),a.x*=d,a.z*=d,o.copy(t.position).add(a)}const h=a.length(),u=(h*h+T0**2-bu**2)/(2*h),f=Math.sqrt(Math.max(0,T0**2-u**2));a.divideScalar(h),c.set(s*.09-Math.sin(r),0,-Math.cos(r)),s===-1&&this.warmup.action==="wheels"&&this.warmup.weight&&c.lerp(this.bendPole.set(-.12,-1,-.25),this.warmup.weight),c.addScaledVector(a,-c.dot(a)).normalize(),e.position.copy(t.position).addScaledVector(a,u),this.motion.brace&&this.support.protectKnee(e.position,a,c,f),e.position.addScaledVector(c,f),s<0&&this.warmup.alignCuff(n,o,e.position),Qa(t,a.subVectors(e.position,t.position),r*.65),Qa(e,a.subVectors(o,e.position),r),s<0&&this.warmup.alignLeg(n,e,t)}clearArm(t,e,n,s,r){const{elbowLine:o,sleevePoint:a,clearance:c,delta:l}=this;l.normalize();const h=t*l.x;let u=h;for(let p=0;p<3;p++){const g=p===0?this.rig.pelvis.position:p===1?n.position:s.position;p?o.subVectors(p===1?s.position:this.ankle,g):o.set(0,.43,0).applyQuaternion(this.rig.torso.quaternion);const A=1/o.lengthSq(),m=p===0?.226:p===1?.157:.131;for(let v=1;v<=3;v++){const M=.112*v;a.copy(e.position).addScaledVector(l,M).sub(g),c.copy(o).multiplyScalar(Me.clamp(a.dot(o)*A,0,1)),a.sub(c);const x=Math.sqrt(a.z*a.z+a.y*a.y);if(x>m+.045||a.x*t>=m)continue;const S=m*(1-.62*(x/m)**2),_=1-Me.smoothstep(x,m*.72,m+.045);u=Math.max(u,h+_*(S-t*a.x)/M)}}if(u<=h)return;const f=Me.lerp(h,Math.min(.89,u),r),d=Math.sqrt((1-f*f)/Math.max(1e-8,1-h*h));l.set(t*f,l.y*d,l.z*d)}update(t,e,n,s,r,o,a=iw){if(this.ragdoll)return;const{pelvis:c,torso:l,head:h,limbs:u}=this.rig;this.warmup.advance(t,a.menu);const f=this.motion,d=f.advance(t,e,n,s,r,o,a);this.cloth.update(this.rig.hem,t,a.menu?0:e,a.wind??0,f.air,f.stop,a.landing),this.rig.mesh.material.roughness=1-.29*Me.clamp(a.wet??0,0,1);const{menu:p,crash:g,time:A,prepare:m,bump:v}=f,M=Math.max(f.compress,f.ramp*.69,f.reach*.38),x=Math.min(1,f.air*(1-.45*f.reach)),S=Me.smoothstep(f.brace,0,.72);S&&a.brace&&this.support.set(this.root,a.brace.box);const _=this.support.normal.x*S,E=f.stumble*(1-S),w=f.recoil*Math.cos(f.staggerTime*13.5)*(1-S),y=Math.cos(this.root.rotation.y),L=Math.sin(this.root.rotation.y),C=Me.clamp(e/23,0,1)*(1-p),R=f.turn*(1-p)*(1-g)*(1-.65*x)*(1-S),F=f.stop*d,I=f.drive*(1-F)*(1-Math.abs(R)*.26)*(1-.76*E)*d*(1-S),O=f.aero*(1-S)*(1-f.stop)*d,N=I*(1-.29*C+.09*f.uphill-.08*O),z=f.tuck*d,tt=f.balance.pose,K=f.launchPush*I,at=Math.cos(o-.66)*N;this.fabric.update(t,a.menu?0:e,a.wind??0,R,at,x,F,a.landing,a.wet??0);const lt=Math.sin(o-.08)*N,ut=Math.cos(o*2-.47)*N,Nt=1-Math.max(I,Me.smoothstep(C,0,.16),g),qt=Math.sin(A*1.86)*Nt,ft=Math.sin(A*.82)*p,H=.193+.326*C+.172*I+.077*f.sprint*I+.109*f.uphill*I+.286*z-.255*F+.26*M+.11*x+.51*g-.081*p+.012*qt+.103*E+.092*m+.105*v,et=Me.lerp(H+.136*O+.116*K-tt[2],Me.clamp(this.support.gap*1.16-.073,.28,.67),S);c.position.set(.084*at+.179*R-.074*F+.055*p+tt[0]+.014*ft-.116*g+.096*w,.998-.073*C-.088*I-.085*z-.143*F-.024*ut-.047*K+tt[1]-.035*Math.abs(R)-.166*M-.118*x-.301*g+.006*qt-.083*E-.044*m-.128*v-.173*S-.028*O,.035+.078*C+.034*F+.074*M+.07*g+.033*K+(.06-Me.clamp(this.support.gap-.53,0,.13)*.67)*S+.047*O),c.rotation.set(-.09,.155*at-.088*R-.235*F+.094*p,-.143*R-.079*lt+.055*p-.136*w,"ZXY"),l.position.copy(c.position),l.rotation.set(-et,-.242*at-.066*lt-.114*R+.171*F+tt[3]-.161*p+.032*ft+.27*g+.3*_,-.348*R-.126*at-.041*lt+.063*F-.048*p+tt[4]+.36*g-.348*w+.065*_,"ZYX"),S&&this.support.protect(c,l),h.position.set(0,.682+.003*qt,-.035).applyQuaternion(l.quaternion).add(l.position),h.rotation.set(-et*(.31-.19*O)+a.grade*.5+.016*qt-.47*g,-.225*R-.058*at+.265*p+.102*ft+.47*_,-.159*R-.043*lt+.21*g-.184*w,"ZXY"),this.warmup.weight&&(this.warmup.body(c,l,h,A),l.position.copy(c.position),h.position.set(0,.682,-.035).applyQuaternion(l.quaternion).add(l.position));for(const{side:Y,foot:xt,shin:St,thigh:gt,upper:Vt,lower:Mt,hand:j,wheels:nt,heel:$,buckle:pt}of u){const P=Y===1,Et=P?this.right:this.left;Et.sample(o,Y);const{extension:ct,reach:Rt}=Et,st=Et.lift*I,D=-.078*R-Y*(.035+.345*ct*N+.192*E+.16*K)+(P?-1.326:-.051)*F+(P?-.12:.65)*p-Y*(.218*x+.423*g),b=-.251*R*(1-f.ramp)+Y*(.275*ct*N-.071*I*(1-ct))+(P?.241:.033)*F-.113*w;xt.position.set(Y*(.117-.051*I+.454*ct*N-.039*F+.088*g+.096*E)+(P?.024:-.112)*p+.024*Y*x,(.143-.043*C)*st+(P?.168:.101)*x*(.91+.52*f.launch),Y*(-.056*(1-I)-.084*R*(1-F)+.268*F-.093*x)+.067*F+I*(-.135+(.438-.118*C)*Rt)+(P?-.02:.055)*p+.154*Y*w+(P?.31:-.185)*g),Et.track(t,e,xt.position,this.root.position.x,y,L,D,.91*I*(1-st)*(1-.42*K),st>.02||a.air>0,P?F:0),xt.rotation.set(-.372*st+(P?.215:-.216)*x,Et.yaw,b,"YXZ");const U=st>1e-4||x>1e-4&&a.air>0;U||(xt.rotation.x=0),this.warmup.weight&&this.warmup.skate(Y,xt),Et.plant(xt,a.deck?.forward??0,a.deck?.across??0,U||xt.position.y>0&&!!this.warmup.weight),gt.position.set(Y*.09,0,0).applyQuaternion(c.quaternion).add(c.position),this.solveLeg(gt,St,xt,Y,D+(P?.897:0)*F-.067*R);for(const{wheel:ht}of nt)ht.rotation.x=a.menu?0:(ht.rotation.x-Et.spin)%(Math.PI*2);P&&(this.brakeFoot.set(b>0?-.006:.006,0,(nt[0].wheel.position.z+nt[nt.length-1].wheel.position.z)*.5).applyQuaternion(xt.quaternion).add(xt.position),this.brakeFoot.y=0);const X=Y*Math.cos(o-.46)*N*(1-.29*O+.12*K),Z=Y*Math.cos(o-.71)*N*(1-.29*O),q=P?8:5,yt=O*(1-I),rt=Math.max(0,Z)+z+1.17*m,Dt=Math.max(0,-Z),zt=Math.max(0,Y*_),it=.28*Math.abs(R)+.64*F+(.88+.28*f.launch)*x+.36*(M-m)+.21*f.impact+.135*Y*R+.14*x*Y*Math.sin(2.4*A)+1.2*E+.76*zt;Vt.position.set(Y*.207,.475+.006*qt,0).applyQuaternion(l.quaternion).add(l.position),this.delta.set(Y*(.245+.18*rt+it+.26*g)+.12*R,-.879+.45*rt+.556*x+.25*g+.55*E+.29*Y*w+.14*m+.33*zt,.237+1.25*X+.804*z+.26*M+.64*m-.34*x-.79*g+Y*(.16*p-.24*F)+.048*qt),this.delta.addScaledVector(this.bend.fromArray(tt,q),1.78),this.delta.lerp(this.bend.set(.26*Y,-.28,1.24),yt),Qa(Vt,this.delta,-.18*Y),Mt.position.copy(Vt.position).addScaledVector(this.delta,.295),this.delta.set(Y*(-.026-.78*Dt-.366*rt+.55*it+.23*m)+.21*R,-.865+1.22*Dt+.345*rt+.87*x+.46*g+.84*E-.115*m,-.574-.47*Dt+1.29*rt-.61*g+.159*p+.076*ft),this.delta.addScaledVector(this.bend.fromArray(tt,q),2),this.delta.lerp(this.bend.set(-.35*Y,-.62+.09*Y,.88),yt),this.clearArm(Y,Mt,gt,St,(1-this.warmup.weight)*(1-S)),Qa(Mt,this.delta,-.31*Y),j.quaternion.identity(),this.warmup.weight&&this.warmup.arm(Y,Vt,Mt,xt,h,l,A,j,$,pt),S&&this.support.solve(Y,Vt,Mt,j,S)}}}function zd(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Be;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=_u(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][f]);const p=_u(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function _u(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ee(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const g=h.getComponent(f,p);a.setComponent(f+u,p,g)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}class wc{pieces=[];part(t,e,n=0,s=0,r=0){t.index&&(t=t.toNonIndexed());const o=new Wt(e),a=t.attributes.position.count,c=new Float32Array(3*a);for(let l=0;l<a;l++)o.toArray(c,l*3);t.deleteAttribute("uv"),t.setAttribute("color",new Ee(c,3)),this.pieces.push(t.translate(n,s,r))}box(t,e,n,s,r,o,a,c=0,l=0){this.part(new yi(r,o,a).rotateX(c).rotateY(l),t,e,n,s)}finish(){const t=zd(this.pieces);for(const e of this.pieces)e.dispose();return t}}const Pl=Math.PI*2,Ws=i=>.5+.5*Math.sin(i*73.739+Math.cos(2.89*i)*18.8);function Mw(i){const t=new wc,e=pe.rampHeights[i],n=pe.rampLengths[i],s=Math.atan2(e,n),r=Math.hypot(n,e),o=2.36,a=i===0,c=i===1,l=a?7491635:c?5593948:3947322,h=a?[10385490,12227172,11962969,9925198]:c?[7435635,7961724]:[5591634,5591637],u=a?20:c?5:8;for(let f=0;f<u;f++){const d=(f+.5)/u;if(t.box(h[f%h.length],0,d*e-.02,(.5-d)*n,o,.05,r/u-(a?.009:.002),s),a)for(const p of[-1.01,-.88,.88,1.01])t.box(4143411,p,d*e+.008,(.5-d)*n,.024,.006,.024,s)}if(c)for(let f=1;f<29;f++)t.box(4607055,0,e*f/29+.008,n*(.5-f/29),2.23,.017,.031,s);if(i===2){const f=new pd;f.moveTo(-n/2,0),f.lineTo(n/2,e),f.lineTo(n/2,0),t.part(new rh(f,{depth:o-.018,bevelEnabled:!1}).translate(0,0,-o/2+.009).rotateY(Math.PI/2),l);for(let d=0;d<145;d++){const p=Ws(d);t.box(d%3?5065806:6710630,(Ws(d+403)-.5)*2.28,e*p+.007,n*(.5-p),.01+Ws(5+d)*.06,.004,.05,s)}}else for(const f of[-1.11,0,1.11]){t.box(l,f,e/2-.052,0,.09,.105,r,s);for(let d=1;d<=5;d++){const p=d/5,g=e*p-.045;t.box(l,f,g/2,n*(.5-p)+.08,.11,g,.12)}t.box(l,f,.055,-.26,.115,.105,n-.4)}for(const f of[-1,1]){t.box(3420982,1.13*f,e/2+.015,0,.096,.036,r,s);for(let d=0;d<8;d++){const p=(d+.5)/8;t.box(14263374,1.13*f,p*e+.035,n*(.5-p),.091,.007,.29,s)}}t.box(3487543,0,e-.007,.07-n/2,o,.037,.146,s);for(let f=-4;f<=4;f++)t.box(13871973,f*.25,e+.013,.07-n/2,.128,.008,.117,s,-.26);return t.finish()}function ww(){const i=new wc,t=34,e=(s,r)=>{const o=s*Pl/t,a=Ws(s%t),c=[.001,.49+.2*a,.84+.123*a,1.02+.06*a,1.085+.24*a][r];return[Math.cos(o)*c,[-1,-.86+.19*a,-.28+.24*a,.045+.092*a,.016][r],Math.sin(o)*c]},n=[[2367777,3156778],[3814192,2630694],[5591637,3815479],[6841705,4407876]];for(let s=0;s<t;s++){for(let a=0;a<4;a++){const c=e(s,a),l=e(s+1,a),h=e(s+1,a+1),u=e(s,a+1),f=new Be;f.setAttribute("position",new re([...c,...l,...h,...c,...h,...u],3)),f.computeVertexNormals(),i.part(f,n[a][+(Ws(s+a*10)>.5)])}const r=Pl*s/t,o=1.13+Ws(s+8)*.51;if(s%5===0){const a=-r+.19;i.box(2697002,Math.cos(r)*1.37,.037,Math.sin(r)*1.37,.67,.012,.029,0,a),i.box(2697002,Math.cos(r)*1.78,.038,Math.sin(r)*1.78,.33,.012,.018,0,a-.62)}i.part(new Zs(.035+.052*Ws(s+35),0).scale(1,2.6,.84),s%2?7565163:4538430,o*Math.cos(r),.04,o*Math.sin(r))}return i.finish()}function bw(i){const t=new wc;if(i===1){t.box(2630950,0,-.058,0,.713,.033,.68);for(let e=-5;e<=5;e++)t.box(6907235,e*.055,-.037,0,.032,.033,.57);for(const e of[-1,1])t.box(4275772,e*.308,-.022,0,.066,.063,.667),t.box(4933446,0,-.02,e*.29,.69,.06,.11),t.box(5722961,0,-.024,e*.13,.6,.025,.047)}else{const e=i===2?.062:.006;for(const[n,s,r]of[[.354,e-.005,3486259],[.338,e,6841956],[.317,e+.001,1973534],[.302,e+.003,4473927]])t.part(new hi(n,n,.025+s,32),r,0,(s-.025)/2,0);for(let n=-6;n<=6;n++){const s=n*.042,r=Math.sqrt(.283**2-s*s)*2;t.box(6315353,0,e+.007,s,r,.009,.013),t.box(5460047,s,e+.007,0,.012,.008,r)}for(let n=0;n<6;n++){const s=Pl*n/6;t.part(new hi(.014,.014,.01,6),2433826,.328*Math.cos(s),e+.004,.328*Math.sin(s))}}return t.finish()}function yu(i){const t=new wc,e=16,n=i===1,s=n?.65:2.05,r=n?.067:.089,o=n?10:1;for(let a=0;a<e;a++){const c=r*Math.sin(Math.PI*a/e)**2,l=r*Math.sin(Math.PI*(a+1)/e)**2,h=s*(.5-(a+.5)/e),u=Math.atan2(l-c,s/e);for(let f=0;f<o;f++){const d=2.98/o,p=(f+.5)*d-1.49,g=n?f%2?12290349:2565930:5263185;if(t.box(g,p,(c+l)/2-.042,h,d-.002,.1,s/e/Math.cos(u)+.004,u),!n&&a>=2&&a<8)for(const A of[-1,1])t.box(13091503,A*(8-a)*.17,(c+l)/2+.012,h,.31,.009,s/e,u)}}return t.finish()}function _w(){return new Sn({uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 eye; varying vec2 p;
      void main(){
        p=position.xz;
        vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
        eye=cameraPosition-w.xyz;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      varying vec3 eye; varying vec2 p; uniform float time;
      void main(){
        float rim=length(p)+.051*sin(12.*p.y+4.*p.x)+.034*sin(21.*p.x+17.*p.y)+.016*cos(40.*p.y);
        if(rim>1.)discard;
        vec3 v=normalize(eye);
        float wave=.014*sin(41.*p.y+time*2.+sin(11.*p.x))+.011*cos(121.*p.y-1.3*time+3.*p.x);
        float sky=smoothstep(.08,.48,.57+v.x+wave+.14*sin(14.*v.x+36.*wave));
        vec3 reflected=mix(vec3(.082,.092,.091),vec3(.51,.60,.65),sky);
        vec3 c=mix(vec3(.018,.023,.026),reflected,pow(1.-abs(v.y),2.)*(1.-smoothstep(.77,.93,rim)));
        gl_FragColor=vec4(c+wave*.43,.66*(1.-smoothstep(.89,1.,rim)));
        #include <colorspace_fragment>
      }`})}class yw{root=new Jn;pose=new be;cuts=[];wet=_w();batches=new Map;constructor(){const t=new bi({vertexColors:!0,side:Je}),e=(n,s,r=t)=>{const o=s.map(a=>{const c=new ti(a,r,10);return c.instanceMatrix.setUsage(We),c.frustumCulled=!1,this.root.add(c),c});this.batches.set(n,o)};e("ramp",[0,1,2].map(Mw)),e("cover",[0,1,2].map(bw)),e("hole",[ww()]),e("puddle",[new je(2.2,2.2).rotateX(-Math.PI/2)],this.wet),e("bump",[yu(0),yu(1)])}render(t,e,n,s){this.wet.uniforms.time.value=(this.wet.uniforms.time.value+s)%300,this.cuts.length=0;for(const r of this.batches.values())for(const o of r)o.count=0;for(const r of vs(t)){const o=t-r.station;if(r.type==="debris"||o>9||o<-Math.min(e,r.type==="ramp"?146:99))continue;const a=this.batches.get(r.type),c=a[r.variant]??a[0];(r.type==="hole"||r.type==="cover"&&r.variant===1)&&(r.z=o,this.cuts.push(r));const l=this.pose;l.rotation.set(Math.atan(qe(r.station)),r.yaw,0,"XYZ"),l.position.set(r.x,n(o)+.005,o),r.type==="hole"?l.scale.set(r.halfWidth,r.height,r.halfDepth):r.type==="puddle"?l.scale.set(r.halfWidth,1,r.halfDepth):r.type==="bump"&&r.variant===0?l.scale.set(1,r.height/.089,r.halfDepth*2/2.05):l.scale.setScalar(1),l.updateMatrix(),c.setMatrixAt(c.count++,l.matrix)}for(const r of this.batches.values())for(const o of r)o.visible=!!o.count,o.visible&&(o.instanceMatrix.needsUpdate=!0);return this.cuts}}class Sw extends Hn{mode="";impulse=0;wait=0;pan=0;get edgeSpeed(){return this.impulse}escape(t){this.wait>0||(this.wait=.94,this.pan=Math.sign(t),this.impulse=Math.abs(t))}horizontal=0;lift=0;incline=0;side=0;response=0;turn=0;subject=new T;cameraLift=0;opening=new T;startAngle=new Xe;initialFov=0;startOrbit(){this.opening.copy(this.position),this.startAngle.copy(this.quaternion),this.initialFov=this.fov}orbit(t){const e=t*t*(3-2*t);this.position.lerp(this.opening,1-e),this.position.y+=.24*Math.sin(Math.PI*e),this.position.z+=.69*Math.sin(Math.PI*e),this.quaternion.slerp(this.startAngle,1-e),this.fov+=(this.initialFov-this.fov)*(1-e),this.updateProjectionMatrix()}heading=0;from=new T;startRotation=new Xe;fromFov=0;end=new T;endRotation=new Xe;offset=new T;corner=new T;extent=new Ci;target=new T;direction=new T;framedAspect=0;reset(){this.wait=this.impulse=0,this.mode="",this.response=this.side=this.cameraLift=0,this.updateProjectionMatrix()}projectBounds(t){this.updateMatrixWorld(),this.extent.makeEmpty();for(let e=0;e<8;e++)this.corner.set(e&1?t.min.x:t.max.x,e&2?t.min.y:t.max.y,e&4?t.min.z:t.max.z),this.extent.expandByPoint(this.corner.project(this));return this.extent}finish(t,e,n,s=0){if(this.mode!=="framed"&&(this.from.copy(this.position),this.startRotation.copy(this.quaternion),this.fromFov=this.fov,this.mode="framed",this.framedAspect=0),this.aspect!==this.framedAspect){this.framedAspect=this.aspect;const o=this.aspect<=1,a=t.getCenter(this.target),c=this.direction.subVectors(this.from,a);c.y=0,c.normalize();for(const p of n){if(p.height<.5)continue;const g=a.x-p.x,A=a.z-p.z,m=Math.cos(p.yaw),v=Math.sin(p.yaw),M=g*m-A*v,x=g*v+A*m;if(Math.abs(M)>p.halfWidth+1.9||Math.abs(x)>p.halfDepth+1.9)continue;const S=M-Jt(M,-p.halfWidth,p.halfWidth),_=x-Jt(x,-p.halfDepth,p.halfDepth),E=Math.hypot(S,_)||1;c.x+=(m*S+v*_)*1.5/E,c.z+=(m*_-v*S)*1.5/E}c.lengthSq()||(c.z=1);const l=Math.atan2(c.x,c.z);let h=1/0,u=l;for(let p=0;p<=16;p++){const g=l+(p%2?1:-1)*Math.ceil(p/2)*Math.PI/8,A=Math.sin(g),m=Math.cos(g),v=.18+.5*(Math.abs(m)*(t.max.x-t.min.x)+Math.abs(A)*(t.max.z-t.min.z));let M=.04*p;for(const x of n){if(x.height<1.1)continue;const S=x.x-a.x,_=x.z-a.z,E=S*A+_*m;if(E<=0||E>5+x.halfDepth)continue;const w=Math.cos(x.yaw),y=Math.sin(x.yaw),L=Math.abs(m*w+A*y)*x.halfWidth+Math.abs(m*y-A*w)*x.halfDepth,C=Math.abs(S*m-_*A)-L;C<v&&E<.95*x.height+L&&(M+=1+Math.max(0,v-C))}if(M<h&&(h=M,u=g),!M)break}c.set(Math.sin(u),1.25,Math.cos(u)),c.normalize(),this.fov=46,this.updateProjectionMatrix();let f=1,d=14;for(let p=0;p<14;p++){const g=p===13?d:(f+d)/2;this.position.copy(a).addScaledVector(c,g),this.lookAt(a);const{max:A,min:m}=this.projectBounds(t);A.x-m.x>(o?1.68:.77)||A.y-m.y>(o?.57:1.18)?f=g:d=g}this.extent.getCenter(this.offset),this.offset.x+=o?0:.53,this.offset.y+=o?-.435:.105,this.end.copy(this.position),this.endRotation.copy(this.quaternion)}const r=e*e*(3-2*e);return this.position.lerpVectors(this.from,this.end,r),this.quaternion.slerpQuaternions(this.startRotation,this.endRotation,r),this.translateZ(s*.82),this.fov=this.fromFov+(46-this.fromFov)*r,this.updateProjectionMatrix(),this.projectionMatrix.elements[8]=this.offset.x*r,this.projectionMatrix.elements[9]=this.offset.y*r,this.projectionMatrixInverse.copy(this.projectionMatrix).invert(),this.projectBounds(t)}crash(t,e,n,s,r,o){const a=this.mode!=="crash";this.mode="crash";const c=e.strength,l=(.26+.81*(n*n*(3-2*n)))*c,h=Math.abs(e.nx)>.45?Math.sign(e.nx):t.x>0?-1:1,u=(this.aspect<1?5.7:4.25)-.8*n;a&&this.subject.copy(t),this.subject.lerp(t,1-Math.exp(-s*19));const f=this.subject,d=r.shake?c*Math.exp(-14*n):0,p=h*u*Math.sin(l),g=u*Math.cos(l);let A=1.38+.66*n;for(const m of o){if(m.height<.5||Math.abs(m.z-f.z)>10||Math.abs(m.x-f.x)>7)continue;const v=Math.cos(m.yaw),M=Math.sin(m.yaw);for(let x=1;x<=8;x++){const S=x/8,_=f.x+p*S-m.x,E=f.z+g*S-m.z;if(Math.abs(_*v-E*M)<m.halfWidth+.1&&Math.abs(E*v+_*M)<m.halfDepth+.1){A=Math.max(A,Math.min(5.2,(m.height+.36)/S));break}}}this.cameraLift=a?A:xe(this.cameraLift,A,A>this.cameraLift?18:4,s),this.position.set(f.x+p+.08*d*Math.sin(142*n),f.y+this.cameraLift+.095*d*Math.sin(112*n),f.z+g),this.lookAt(f.x,f.y+.08,f.z),this.rotateZ(d*.022*Math.sin(84*n)),this.fov=52+(r.dynamicFov?6*(1-n):0),this.updateProjectionMatrix()}constructor(){super(56,1,.07,520)}follow(t,e,n,s,r,o){const a=n?"menu":s.camera,c=this.mode!==a;this.mode=a;const l=this.aspect<1.05,h=a==="fps",u=t.speed/25,f=Math.atan(t.tilt),d=s.shake?1:0,p=s.dynamicFov?u:0;this.side=xe(this.side,Jt(o,-1,1),4.5,e);let g;if(n){g=l?54:45;const A=l?4.5:3.38,m=(l?.3:.54)+this.side*.105,v=Math.cos(m)*A,x=Math.atan(2*(l?.085:.167)*this.aspect*Math.tan(g*Math.PI/360))-m;this.position.set(t.x-Math.sin(m)*A,r(v)+(l?1.33:1.04),v),this.rotation.set(f-(l?.051:.02),x,0,"YXZ")}else{const A=t.x-he(t.distance)-t.sway*.87,m=qs(t.distance+(h?7:3));this.heading=c?m:xe(this.heading,m,9,e),this.horizontal=c?A:xe(this.horizontal,A,h?23:9.8,e),this.incline=c?f:xe(this.incline,f,5,e),this.turn=c?t.lean:xe(this.turn,t.lean,7,e),this.response=xe(this.response,Jt(t.acceleration/8,-1,1),5.5,e);const v=t.height*((h?.78:.55)+.085*t.takeoff)-(t.prepare*.045+t.landing*.078)*d;this.lift=c?v:xe(this.lift,v,14,e);const M=(Math.cos(2*t.phase)*t.drive*(1-t.air)+t.kick*3.2*Math.sin(t.elapsed*82))*d,x=(this.turn*(h?.021:.017)+t.stumble*t.stumbleSide*.027*Math.sin(t.elapsed*19))*d;if(h){const _=1.63-.206*u-.064*t.drive-.082*t.brake;this.position.set(he(t.distance+.24)+this.horizontal+.105*this.turn,_+this.lift-.009*M,-.24),this.rotation.set(this.incline*.88-.076+d*.012*this.response+.0018*M,this.heading-.044*this.turn,x,"YXZ"),g=68+11*p}else{const _=4.04+.63*u+.104*this.response*d;this.position.set(he(t.distance-_)+this.horizontal,r(_)+2.04+.18*u+this.lift+.008*M,_),this.rotation.set(this.incline-.163-.009*u+d*.009*this.response,this.heading-.047*this.turn,x,"YXZ"),g=54+8*p}this.wait=Math.max(0,this.wait-e);const S=this.impulse*Math.sin(Math.PI*Jt((.94-this.wait)/.37));this.wait<.57&&(this.impulse=0),s.dynamicFov&&(g+=S*(h?1.4:4.2)),s.shake&&(this.rotateZ(this.pan*S*(h?.0024:.009)),this.translateX(this.pan*S*(h?.011:.043)),this.position.y+=Math.sin(t.elapsed*48)*.004*Jt((t.speed-14)/10)*(h?.36:1)),l&&(g+=12)}this.fov=c||n?g:xe(this.fov,g,4.6,e),this.updateProjectionMatrix()}}const Ew=new Xe,vn=new T,Va=new T,Bw=[[-.15,-.084,-.15],[.15,-.084,-.15],[-.15,-.084,.15],[.15,-.084,.15],[0,.197,0]],Su=32;class Cw{bodies=Array.from({length:Su},()=>({key:NaN,pos:new T,v:new T,spin:new T,rotation:new Xe,quiet:0}));index=0;reset(){for(const t of this.bodies)t.key=NaN}find(t){for(const e of this.bodies)if(e.key===t)return e}strike(t,e,n,s){if(this.find(t.station))return;const r=this.bodies[this.index++%Su];r.key=t.station,r.quiet=0,r.pos.set(t.x,qn(t.station)+.092,-t.station);const o=Jt(e/.29,-1,1),a=Math.min(6.7,.35*s);r.v.set(.29*n-a*.53*o,Math.min(.84,a*.145),-a*(1-.5*Math.abs(o))),r.spin.set(-Math.min(17,a*4.8),-6*o,o*9-n*.56),r.rotation.setFromAxisAngle(vn.set(1,0,0),Math.atan(qe(t.station)))}step(t,e,n,s){for(const r of this.bodies){if(!Number.isFinite(r.key))continue;if(r.key<e-23||r.key>e+260){r.key=NaN;continue}const{pos:o,v:a,spin:c,rotation:l}=r,h=-o.z;for(const g of s){const A=o.z+e-g.z,m=o.x-g.x;if(Math.abs(A)>g.halfDepth+.6)continue;const v=Math.cos(g.yaw),M=Math.sin(g.yaw),x=m*v-A*M,S=m*M+A*v;if(Math.abs(x)>g.halfWidth+.16||Math.abs(S)>g.halfDepth+.16)continue;const _=Math.sign(x)||1;o.x+=_*(g.halfWidth+.17-Math.abs(x)),r.quiet=0,a.x=_*1.55,c.z=-_*7,a.z=Math.min(0,(g.vz??0)*.23)}if(r.quiet>.45)continue;a.y-=9.81*t,o.addScaledVector(a,t);const u=c.length();u>1e-4&&l.premultiply(Ew.setFromAxisAngle(vn.copy(c).normalize(),u*t)).normalize();let f=0;for(const g of Bw){Va.fromArray(g).applyQuaternion(l);const A=qn(-o.z-Va.z)-o.y-Va.y+(g[1]>0?.039:.008);A>f&&(f=A,vn.copy(Va))}if(f>0){o.y+=f;const g=a.y+c.z*vn.x-c.x*vn.z,A=Math.max(0,-1.12*g)/(1+57*(vn.x**2+vn.z**2));a.y+=A,c.x-=vn.z*A*57,c.z+=vn.x*A*57;const m=Math.max(0,1-4.6*t);a.x*=m,a.z*=m,c.multiplyScalar(1-5*t),a.lengthSq()<.054&&c.lengthSq()<1.3?r.quiet+=t:r.quiet=0}const d=Hi(h)-.165,p=o.x-he(h);Math.abs(p)>d&&(o.x=he(h)+Math.sign(p)*d,a.x*=-.23,c.z*=.52);for(const g of n){if(g.type!=="cone"||g.station===r.key)continue;const A=this.find(g.station),m=o.x-(A?.pos.x??g.x),v=o.z-(A?.pos.z??-g.station),M=Math.hypot(m,v);if(M>=.308||M<1e-4)continue;const x=(m*a.x+v*a.z)/M;if(x>=0)continue;A||this.strike(g,0,0,0);const S=A??this.find(g.station);S.quiet=0,vn.set(m/M,0,v/M),S.v.addScaledVector(vn,x*.59),S.spin.x+=vn.z*x*2,S.spin.z-=vn.x*x*2,a.addScaledVector(vn,-x*.59),o.addScaledVector(vn,.309-M)}}}}const bc={branch:[.47,.11,.056],bottle:[.242,.072,.074],can:[.122,.068,.048],rock:[.108,.083,.058],bark:[.32,.111,.067],asphalt:[.46,.29,.049]},Eu=[8726559,12370621,13155488,5266789,3558243,15592678],Tw=Object.keys(bc);class Dw{cones=new Cw;items=[];parked=[];pool=Array.from({length:80},()=>({type:"cone",x:0,station:0,halfDepth:0,halfWidth:0,height:0,kind:0,color:0,yaw:0,z:0,span:0,depth:0}));section=-1;lastContact=-1;lastCrossing=-1;exit=0;perfect=!1;seed=-1;triggered=-1;opening=0;door={type:"door",kind:0,color:0,id:-1};doors=[];constructor(){this.sync(0)}reset(){this.cones.reset(),this.lastContact=this.lastCrossing=this.triggered=this.section=-1,this.exit=this.opening=0,this.doors.length=0,this.sync(0)}add(t,e,n,s,r,o,a,c=0,l=0){const h=this.pool[this.items.length];h.station=e,h.type=t,h.x=n+he(e),h.halfWidth=s*.5,h.halfDepth=r*.5,h.height=o,h.kind=c,h.openSide=h.doorAngle=0,h.color=l,h.yaw=a;const u=Math.abs(Math.cos(a)),f=Math.abs(Math.sin(a));h.span=(s*u+r*f)/2,h.depth=(s*f+r*u)/2,this.items.push(h)}closure(t){const e=Rr(t),n=uc(t);if(Uu(t)){for(const s of[8,15,22,27,34,41,48,56,64,71]){const r=e+s;this.add("cone",r,n*(Hi(r)-.3),.32,.32,.32,0),s<42&&this.add("cone",r,n*(Wo(r)+.18),.32,.32,.32,0)}return}for(let s=0;s<5;s++){const r=e+7+2.5*s;this.add("cone",r,n*(Hi(r)-.4-s*.53),.32,.32,.32,0)}for(const s of[25,39,60]){const r=e+s,o=s===39?0:(t+s)%3,a=Cn[o];this.add("parked",r,n*(Hi(r)-1.52),a.width,a.length,a.height,qs(r),o,Eu[(t+s)%Eu.length]),s===39&&(t===1||rn(t,50)<pe.doorChance[Oi(r).level])&&(this.items[this.items.length-1].openSide=-n)}}sync(t){const e=Math.floor(t/24);if(e===this.section&&tc()===this.seed)return;this.seed=tc(),this.section=e,this.items.length=0;const n=e*24-24,s=e*24+252;for(const r of vs(t)){if(r.type!=="debris"||r.station<n||r.station>s)continue;const o=Tw[r.variant],[a,c,l]=bc[o];this.add(o,r.station,r.x-he(r.station),a,c,l,r.id?r.yaw+(rn(r.id,31)-.5)*2.55:.29)}for(let r=Math.max(0,Gr(n));r<=Gr(s);r++)Po(r)&&this.closure(r)}animateDoor(t){this.doors.length=0;for(const e of this.items){if(!e.openSide)continue;const n=e.station-t.distance;if(e.station!==this.triggered&&n>=pe.doorWarning-1&&n<=pe.doorWarning&&(this.triggered=e.station,this.opening=t.elapsed),this.triggered!==e.station||n<-10)continue;const s=Math.min(1,(t.elapsed-this.opening)/pe.doorDuration);e.doorAngle=e.openSide*1.12*s*s*(3-2*s),e.z=-n;const r=kx(e,this.door);r.station=t.distance-r.z,s>.04&&this.doors.push(r)}}encounter(t,e){this.sync(t.distance),this.animateDoor(t);for(const n of this.doors){const s=t.x-n.x,r=Math.cos(n.yaw),o=Math.sin(n.yaw);if(Math.abs(s*r+n.z*o)<n.halfWidth+.25&&Math.abs(s*o-n.z*r)<n.halfDepth+.21)return n}this.exit&&(!t.airborne||t.stumble>0?this.exit=0:t.distance>=this.exit&&(t.clearObstacle(this.perfect),this.exit=0));for(const n of this.items){const s=t.distance-n.station;if(Math.abs(s)>n.depth+.75||this.lastContact===n.station)continue;const r=t.x-n.x;if(Math.abs(r)>n.span+.48)continue;const o=Math.cos(n.yaw),a=Math.sin(n.yaw),c=r*o+s*a,l=r*a-s*o,h=n.type==="parked";if(!(Math.abs(c)>n.halfWidth+(h?.42:.133)||Math.abs(l)>n.halfDepth+(h?.6:.175))&&!(n.type==="cone"&&this.cones.find(n.station))){if(t.height<=n.height+.012||h)return n.type==="cone"&&this.cones.strike(n,r,t.vx,t.speed),this.exit=0,h||(this.lastContact=n.station),n;e<n.station&&s>=0&&this.lastCrossing!==n.station&&t.airborne&&Math.abs(r)<=n.span+.07&&(this.lastCrossing=n.station,this.perfect=Math.abs(r)<=Math.max(.085,n.span*.6)&&t.height>.34&&t.height>n.height+.1,this.exit=n.station+n.depth+.24)}}}position(t,e){this.sync(t),this.parked.length=0;for(const n of this.items)n.z=t-n.station,n.type==="parked"&&n.z<=6+n.halfDepth&&n.z>=-e-n.halfDepth&&this.parked.push(n);return this.parked}}function Pw(i){const t=[];function e(h,u,f,d,p,g,A,m,v=0,M=0){const x=h.index?h.toNonIndexed():h,S=new Wt(u),_=x.getAttribute("position").count,E=new Float32Array(_*3);for(let w=0;w<_;w++)S.toArray(E,w*3);x.deleteAttribute("uv"),x.setAttribute("color",new Ee(E,3)),x.scale(g,A,m).rotateZ(M).rotateY(v).translate(f,d,p),t.push(x)}function n(h,u,f,d,p,g,A,m=0){e(new hi(g,p,d,10).rotateZ(-Math.PI/2),A,h,u,f,1,1,1,m)}if(i==="branch")n(-.09,.023,0,.28,.023,.018,8606516,.092),n(.136,.021,0,.19,.018,.011,11368520,-.158),n(.108,.026,-.042,.14,.011,.004,7951159,.42),n(-.229,.023,.012,.009,.023,.023,14068341,.092),e(new oh,12028987,.154,.02,-.075,.058,.012,.02,.22);else if(i==="bottle"){n(-.024,.036,0,.183,.035,.035,11454159),n(.078,.036,0,.04,.035,.014,14016221),n(.11,.036,0,.024,.014,.014,2906773),n(-.025,.036,0,.065,.036,.036,3301779),n(-.005,.036,0,.017,.037,.037,15921119);for(const h of[-.103,-.088,.021,.044])n(h,.036,0,.006,.036,.036,16186363)}else if(i==="can"){const h=new hi(1,1,1,10,4).rotateZ(-Math.PI/2),u=h.getAttribute("position");for(let f=0;f<u.count;f++){const d=u.getX(f);u.setY(f,u.getY(f)*(.44+Math.abs(d))+.18*Math.sin(d*9))}h.computeVertexNormals(),e(h,11610129,0,.024,0,.11,.022,.034);for(const f of[-.056,.056])e(new hi(1,1,1,12).rotateZ(-Math.PI/2),14605525,f,.024,0,.007,.022,.034,0,.11);e(new yi,15320994,-.009,.024,.029,.018,.022,.003,0,.4)}else if(i==="bark")for(let h=0;h<6;h++)e(new Bo(1),h%2?9458487:11962199,Math.sin(h)*.019,.024,(h-2.5)*.015,.13+.009*Math.cos(h),.027,.014,.035*h-.08);else if(i==="rock")e(new Bo(.6),11510933,0,.026,0,.1,.056,.08,.23,.15),e(new Zs(.52),8747885,-.056,.011,.031,.046,.024,.035);else{e(new Bo,2565926,0,.003,0,.24,.009,.15);for(let h=0;h<15;h++){const u=h*2*Math.PI/15;e(new Zs,h%2?6905685:9208441,Math.cos(u)*.19,.01,Math.sin(u)*.116,.038,.018+.019*Math.sin(h*2)**2,.047,-u)}}const s=zd(t);s.computeBoundingBox();const r=s.boundingBox,o=r.getSize(new T),[a,c,l]=bc[i];s.translate(-(r.min.x+r.max.x)*.5,-r.min.y,-(r.min.z+r.max.z)*.5),s.scale(a/o.x,c/o.y,l/o.z);for(const h of t)h.dispose();return s}class zs extends ti{tint=new Wt;pose=new be;constructor(t,e,n,s=new bi){super(e,s,n),this.instanceMatrix.setUsage(We),this.frustumCulled=!1,this.count=0,t.add(this)}addPiece(t,e,n,s,r,o,a,c=0,l=0,h=0){this.pose.position.set(t,e,n),this.pose.rotation.set(c,h,l),this.pose.scale.set(s,r,o),this.pose.updateMatrix(),this.setMatrixAt(this.count,this.pose.matrix),this.setColorAt(this.count++,this.tint.setHex(a))}rotated(t,e,n,s,r,o,a){const c=this.pose;c.position.set(0,n,0).applyQuaternion(e).add(t),c.quaternion.copy(e),c.scale.set(s,r,o),c.updateMatrix(),this.setMatrixAt(this.count,c.matrix),this.setColorAt(this.count++,this.tint.setHex(a))}finish(){this.visible=this.count>0,this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.needsUpdate=!0)}}const Bu=14371092,Cu=16774104,Tu=2302755;class Fw{root=new Jn;objects=new Dw;coneCenter=new T;solids=new zs(this.root,new yi,40);cones=new zs(this.root,new hi(.036,.15,.3,10),40);band=new zs(this.root,new hi(.066,.094,.075,10),40);ambient=new zs(this.root,new je().rotateX(-Math.PI/2),50,new an({map:lh(),transparent:!0,opacity:.78,depthWrite:!1}));debris=new Map;constructor(){const t=new bi({vertexColors:!0});for(const e of Object.keys(bc))this.debris.set(e,new zs(this.root,Pw(e),12,t))}render(t,e,n){const s=this.objects.position(t,e),{solids:r,cones:o,band:a,ambient:c}=this;r.count=o.count=a.count=c.count=0;for(const l of this.debris.values())l.count=0;for(const l of this.objects.items){const{x:h,z:u,type:f}=l;if(f==="parked"||f==="door"||u>6||u<-e)continue;if(f==="cone"){const g=this.objects.cones.find(l.station);if(g){const A=this.coneCenter.copy(g.pos),m=g.rotation;A.z+=t,A.y-=qn(t),r.rotated(A,m,-.068,.32,.046,.32,Tu),o.rotated(A,m,.098,.95,1,.95,Bu),a.rotated(A,m,.131,1,1,1,Cu),c.addPiece(A.x,n(A.z)+.01,A.z,.57,1,.57,16777215,Math.atan(qe(t-A.z)));continue}}const d=n(u),p=Math.atan(qe(l.station));c.addPiece(h,d+.009,u,l.halfWidth*3.1,1,l.halfDepth*4.2,16777215,p,0,l.yaw),f==="cone"?(r.addPiece(h,d+.024,u,.32,.046,.32,Tu,p),o.addPiece(h,d+.19,u,.95,1,.95,Bu,p),a.addPiece(h,d+.223,u,1,1,1,Cu,p)):this.debris.get(f).addPiece(h,d+.003,u,1,1,1,16777215,p,0,l.yaw)}r.finish(),o.finish(),a.finish(),c.finish();for(const l of this.debris.values())l.finish();return s}}class Rw{root=new Jn;grit=new zs(this.root,new Zs(1,0),64,new an({transparent:!0,opacity:.54,depthWrite:!1}));trails=new zs(this.root,new je().rotateX(-Math.PI/2),54,new an({transparent:!0,opacity:.27,depthWrite:!1}));dust=Array.from({length:64},()=>({x:0,s:0,vx:0,vy:0,age:1,life:.3,size:0,water:!1}));marks=Array.from({length:54},()=>({x:0,s:0,age:2,size:0}));m=0;p=0;emit=0;last=-1;landing=0;clear(){for(const t of this.dust)t.age=2;for(const t of this.marks)t.age=2;this.last=-1,this.landing=this.emit=0,this.grit.visible=this.trails.visible=!1}update(t,e,n,s,r,o){const a=o??Jt((t.brake-.16)*1.2)*Jt(t.speed/9)*+!t.airborne,c=s==="high"?1:s==="medium"?.68:.32,l=t.landings>this.landing;this.landing=t.landings;const h=(t.inWater||t.rainGrip>.17&&!t.airborne)&&o===void 0;for(this.emit+=(a*62+(h?Jt(t.speed/14)*(t.inWater?165:88*t.rainGrip):0))*e*c+(l?15*c:0);this.emit>=1;){const u=this.dust[this.p++%this.dust.length];u.age=0,u.life=.12+Math.random()*.24,u.x=(l?t.x+(Math.random()-.5)*.46:n.x)+(Math.random()-.5)*(o?.56:.115),u.s=t.distance-(l?.02:n.z),u.vx=(Math.random()-.5)*1.25,u.vy=.35+Math.random()*.78,u.size=.006+Math.random()*(o?.026:.015),u.water=h,h&&(u.x=t.x+(Math.random()-.5)*.59,u.vx=(u.x-t.x)*7,u.vy*=2,u.size*=1.45),this.emit--}if(!h&&o===void 0&&a>.04&&t.distance-this.last>.17){const u=this.marks[this.m++%this.marks.length];u.s=t.distance-n.z,u.x=n.x,u.age=0,u.size=a,this.last=t.distance}this.trails.count=this.grit.count=0;for(const u of this.dust){if(u.age>=u.life)continue;u.age+=e;const f=u.age,d=t.distance-u.s;if(d>5)continue;const p=u.size*Jt(1-f/u.life),g=r(d)+.028+Math.max(0,u.vy*f-3.6*f*f);this.grit.addPiece(u.x+u.vx*f,g,d,p,p*(u.water?1.65:.6),p,u.water?14085622:11709860)}for(const u of this.marks){if(u.age>=1.3)continue;u.age+=e;const f=t.distance-u.s;f>6||this.trails.addPiece(u.x,r(f)+.011,f,.135*u.size*(1-u.age/1.4),1,.34,2301466,Math.atan(qe(u.s)))}this.trails.finish(),this.grit.finish()}}const Iw={low:{ratio:1,range:102,pixels:9e5},medium:{ratio:1.5,range:145,pixels:197e4},high:{ratio:2,range:194,pixels:35e5}};class Lw{constructor(t,e){this.settings=t,this.rider=new xw(e),this.film=new qv(this.rider,this.traffic,this.shadow,this.stains.root,this.fx.root,this.roadside.root);const n=new Df(16769210,2.65);n.position.set(-36,44,22);const s=new Df(15722713,.64);s.position.set(14,9,-24),this.scene.background=new Wt(13948625),this.scene.fog=new Zl(13948625,25,160);const r=new Jm(14938623,9799549,1.45);this.city.bindLights(this.scene,n,s,r),this.blur=Jv(this.city.root),this.scene.add(n,s,r,this.city.root,this.traffic.root,this.rider.root,this.shadow,this.stains.root,this.fx.root,this.roadside.root,this.surfaces.root),n.castShadow=!0,Object.assign(n.shadow.camera,{left:-3,right:3,bottom:-3,top:3,near:55,far:78}),n.shadow.camera.updateProjectionMatrix(),n.shadow.mapSize.set(512,512),n.shadow.bias=-35e-5,this.scene.add(n.target),this.sun=n,this.rider.root.traverse(o=>{o.castShadow=!0}),this.city.setShadowReceiver(),this.renderer.shadowMap.type=yo,this.renderer.domElement.id="view",document.getElementById("app").prepend(this.renderer.domElement),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.domElement.addEventListener("webglcontextrestored",()=>location.reload())}settings;renderer=new Yv({antialias:!0,alpha:!1,powerPreference:"high-performance"});scene=new OA;camera=new Sw;roadside=new Fw;fx=new Rw;stains=new $v;coneCars=[];stepCones(t,e){const n=this.roadside.objects;if(n.cones.bodies.some(s=>Number.isFinite(s.key))){this.coneCars.length=0;for(const s of this.traffic.writeBoxes(this.moving))this.coneCars.push(s);for(const s of n.items)s.type==="parked"&&(s.z=e-s.station,this.coneCars.push(s));n.cones.step(t,e,n.items,this.coneCars)}}surfaces=new yw;body=new Ci;framing=0;brakeFoot=new T;city=new Nx;rider;traffic=new $x;shadow=new Ye(new je(1.28,1).rotateX(-Math.PI/2),new an({map:lh(),transparent:!0,depthWrite:!1}));weather=new Ep;film;blur;escape(t){this.camera.escape(t)}scale=1;ratio=1;range=140;fallbackCount=0;menu;sun;menuTime=0;fall;boxes=[];fixed=[];moving=[];remainder=0;crashSeconds=0;station=0;raised=[];ground=(t,e)=>{const n=this.city.height(t);if(e===void 0)return n;const s=this.station-t;for(const r of this.raised)if(dc(r,s,e))return n+kl(r,Dr(r,s,e));return n+.183*Jt((Math.abs(e-he(s))-Hi(s)+.105)/.105)};marker=new T;resize(){const{innerWidth:t,innerHeight:e}=window,n=Iw[this.settings.quality];this.range=this.menu?Math.min(n.range,124):n.range,this.scene.fog.far=n.range,this.camera.aspect=t/e;const s=this.menu?Math.min(n.pixels,155e4):n.pixels;this.ratio=Math.min(devicePixelRatio,n.ratio,Math.sqrt(s/(t*e)))*(this.menu?1:this.scale),this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1),this.framing&&this.finish(this.framing)}configure(){this.scale=1,this.fallbackCount=0,this.menu=void 0,this.resize()}adapt(t){if(t<this.settings.fps*.82?this.fallbackCount=Math.min(this.fallbackCount-1,-1):t>this.settings.fps*.946?this.fallbackCount=Math.max(this.fallbackCount+1,1):this.fallbackCount=0,this.fallbackCount<=-2||this.fallbackCount>=6){const e=this.scale;this.scale=Jt(this.scale+(this.fallbackCount<0?-.12:.06),.62,1),this.fallbackCount=0,e!==this.scale&&this.resize()}}stats(){const{render:t,memory:e}=this.renderer.info,n=performance.memory;return t.calls+" çizim · "+Math.round(t.triangles/1e3)+"k üçgen · "+e.textures+" doku · "+(n?Math.round(n.usedJSHeapSize/1048576)+" MB · ":"")+this.ratio.toFixed(2)+"×"}reset(){this.film.clear(),this.deckSlope=0,this.framing=0,this.camera.reset(),delete this.renderer.domElement.dataset.frame,pp(Math.floor(Math.random()*4294967296)),this.fx.clear(),this.stains.clear(),this.fall=void 0,this.rider.recover(),this.roadside.objects.reset(),this.remainder=this.crashSeconds=this.menuTime=0,this.traffic.reset()}deckSlope=0;plane={forward:0,across:0};place(t,e,n){const s=t.deckUnderfoot,r=qe(t.distance),o=s?s.height/(2*s.halfDepth):0;this.deckSlope=xe(this.deckSlope,o,s?20:13,n);const a=Math.atan(r+this.deckSlope);if(this.rider.root.position.set(t.x,t.height,0),this.rider.root.rotation.set(a*(1-t.air*.66),e?.055:qs(t.distance)-.72*Math.atan2(t.vx,Math.max(6,t.speed)),0,"YXZ"),s){const c=this.rider.root.rotation.y;this.plane.forward=o*Math.cos(c-s.yaw)+r*Math.cos(c)-Math.tan(a),this.plane.across=o*Math.sin(c-s.yaw)+r*Math.sin(c)}this.rider.update(n,t.speed,t.lean,t.drive,t.brake,t.phase,{wind:this.weather.wind,wet:this.weather.wet,aero:t.aero,deck:s?this.plane:void 0,grade:Math.tan(a),tuck:t.tuck,prepare:t.prepare,air:t.air,landing:t.landing,crash:0,menu:e,stumble:t.stumble,stumbleSide:t.stumbleSide,brace:t.brace,bump:t.bump,approach:t.approach,takeoff:t.takeoff,descending:t.descending})}beginCrash(t,e){this.fall=e,this.stains.begin(e,this.settings.blood),this.station=t.distance,this.remainder=this.crashSeconds=0,this.fixed.length=0,this.city.crashFixtures(this.station,this.fixed),this.raised.length=0;for(const n of vs(this.station))Math.abs(n.station-this.station)<50&&(n.type==="ramp"||n.type==="bump"||n.type==="cover"&&n.height>0)&&this.raised.push({...n});this.place(t,!1,0);for(const n of this.roadside.objects.items){const s=t.distance-n.station;n.type==="parked"&&Math.abs(s)<48&&this.fixed.push({...n,z:s})}for(const n of this.roadside.objects.doors)this.fixed.push({...n});this.rider.fall(e.vx,e.speed,e.nx,e.nz,e.strength)}finish(t,e=0){this.framing||this.rider.bounds(this.body),this.framing=t;const{min:n,max:s}=this.camera.finish(this.body,t,this.boxes,e);this.renderer.render(this.scene,this.camera),this.settings.dev&&(this.renderer.domElement.dataset.frame=JSON.stringify({left:(n.x+1)/2,top:(1-s.y)/2,right:(s.x+1)/2,bottom:(1-n.y)/2,t}))}simulate(t,e,n){const s=.008333333333333333;for(this.remainder+=e*(1-.48*this.fall.strength*Math.sin(n*Math.PI)**2);this.remainder>=s;){this.remainder-=s,this.crashSeconds+=s,this.traffic.update(s,t.distance,t.x,0,t.elapsed+this.crashSeconds),this.stepCones(s,t.distance),this.boxes.length=0;for(const r of this.traffic.writeBoxes(this.moving))Math.abs(r.z-this.rider.focus.z)<15&&this.boxes.push(r);for(const r of this.fixed)Math.abs(r.z-this.rider.focus.z)<10&&Math.abs(r.x-this.rider.focus.x)<6&&this.boxes.push(r);this.city.bystanders(this.boxes,this.rider.focus),this.rider.simulateFall(s,this.ground,this.boxes,this.remainder<s),this.stains.step(s,this.fall,this.rider.focus,this.rider.fallHit,this.ground,this.rider.slideHit)}}warning(t){const e=document.getElementById("hazard");let n=46,s;for(const a of this.roadside.objects.items){const c=a.station-t.distance;a.type==="parked"||a.type==="cone"||c<2||c>=n||Math.abs(a.x-he(a.station)-t.x+he(t.distance))>1.45||(n=c,s=a)}for(const a of vs(t.distance)){const c=a.station-t.distance;c<2||c>=n||!(a.type==="hole"||a.type==="ramp"||a.type==="cover"&&a.variant)||Math.abs(a.x-he(a.station)-t.x+he(t.distance))>a.halfWidth+1||(n=c,s=a)}if(!s){e.hidden=!0;return}const r=this.marker.set(s.x,this.city.height(-n)+s.height+.17,-n).project(this.camera);e.hidden=r.z>1||Math.abs(r.x)>1||Math.abs(r.y)>1,e.style.left=50+50*r.x+"%",e.style.top=50-50*r.y+"%";const o=Math.ceil(n)+" m";e.textContent!==o&&(e.textContent=o)}playback(t,e,n){const{city:s,camera:r,traffic:o,film:a,rider:c,sun:l}=this,h=a.step(t,e,r,n);s.update(h,this.range),s.cutouts(this.surfaces.render(h,this.range,s.height,0)),s.animate(0,this.settings.quality,!1,a.playing?void 0:c.focus);const u=this.roadside.objects.position(h,this.range);a.doors(u),o.render(s.height,this.range,u,!0);const f=this.shadow.position;l.target.position.copy(f),l.position.set(f.x-36,f.y+44,f.z+22),this.shadow.material.opacity=a.playing?.84:.78,this.renderer.render(this.scene,r),a.playing||o.live()}startOrbit(){this.camera.startOrbit()}draw(t,e,n,s=0,r=0,o=0,a=1){const{distance:c,x:l,steer:h,brake:u}=t,f=this.fall,d=!n&&!f&&this.settings.camera==="fps"&&a>=.81,{camera:p,city:g,rider:A,shadow:m,sun:v}=this,M=this.menu!==n;M&&(this.menu=n,this.resize()),(!n||M)&&g.update(c,this.range),g.cutouts(this.surfaces.render(c,this.range,g.height,e)),n&&(this.menuTime+=e,this.traffic.update(Math.min(e,.05),0,l,0,this.menuTime));const x=this.weather;x.step(e,this.settings,n),g.weather(x.night,x.wet,x.clouds,x.rain),this.traffic.night=x.night,this.traffic.wet=x.wet,this.traffic.quality=this.settings.quality==="low"?0:this.settings.quality==="medium"?1:2,g.animate(e,this.settings.quality,n,f?A.focus:void 0),f?this.simulate(t,e,r):this.place(t,n,e);const S=n&&!M?this.roadside.objects.parked:this.roadside.render(c,this.range,g.height);this.traffic.render(g.height,this.range,S,!!f),A.visibility(!n&&!f&&this.settings.camera==="fps"?1-Me.smoothstep(a,.64,.81):1),A.root.visible=!d,m.visible=!d,this.renderer.shadowMap.enabled=!d&&this.settings.quality!=="low";const _=f?A.focus.x:l,E=f?A.focus.z:0,w=f?this.ground(E,_):g.height(E);if(v.target.position.set(_,w,E),v.position.set(_-36,w+44,E+22),m.position.set(_,w+.015+(f?0:t.lift),E),m.material.opacity=f?.78:1-.65*t.air,m.rotation.x=Math.atan(t.tilt),f){const R=A.focus.y<w+.63?Jt((1-r)*1.45)*f.strength:0;this.fx.update(t,e,A.focus,this.settings.quality,g.height,R),this.stains.draw(this.ground),p.crash(A.focus,f,r,e,this.settings,this.boxes)}else n||(this.brakeFoot.copy(A.brakeFoot).applyQuaternion(A.root.quaternion).add(A.root.position),this.fx.update(t,e,this.brakeFoot,this.settings.quality,g.height)),p.follow(t,e,n,this.settings,g.height,s),a<1&&p.orbit(a),o&&(p.translateZ(1.32*o),p.position.y+=.43*o,p.rotateX(-.06*o));const y=this.renderer.domElement,L=this.settings.motionBlur&&this.traffic.quality&&!n&&!f?Jt((t.speed-12)/10+.6*p.edgeSpeed)*(this.traffic.quality===1?.64:1)*(d?.57:1):0;this.blur(y.width,y.height,L),this.settings.replay&&!n&&!o&&a===1&&e>0&&this.film.capture(e,t,p,S,f,r>=1),this.renderer.render(this.scene,p),!n&&!f&&this.warning(t);const C=this.renderer.domElement.dataset;this.settings.dev?C.motion=JSON.stringify({x:l,steer:h,brake:u,altitude:t.height,landings:t.landings,stumble:t.stumble,charge:t.power,jumps:t.jumps,score:t.score,pose:f?"Crash":A.state,eye:p.position.x,orbit:a,idle:n?A.warmup.action:void 0,weight:A.warmup.weight,sky:x.rain,night:x.night,aero:t.aero,blur:L,station:c,lean:t.lean,heading:p.rotation.y,wet:t.wet,rampPoints:t.rampPoints,fov:p.fov,mode:f?"crash":n?"menu":this.settings.camera,progress:r,body:f?A.focus:void 0}):C.motion&&delete C.motion}}const Uw={settings:'<circle cx="12" cy="12" r="3.2"/><path d="M9.4 4.1 10.1 2h3.8l.7 2.1 2.05 1.16 2.15-.42 1.95 3.3-1.52 1.7v2.5l1.52 1.9-1.95 3.35-2.3-.45-1.9 1.14L13.9 21h-3.8l-.7-2.7-2.06-1.15L5 17.6l-1.88-3.3 1.52-1.91V9.83L3.1 8.14l1.92-3.3 2.28.42Z"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',silent:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',shrink:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',arrow:'<path d="m5 4 7 8-7 8m9-16 7 8-7 8" stroke-width="3.6" stroke-linecap="square" stroke-linejoin="miter"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',trophy:'<path d="M6 3h12v5c0 4-2 7-6 7s-6-3-6-7ZM6 5H2c0 5 2 7 5 7m11-7h4c0 5-2 7-5 7m-5 3v5m-4 1h8"/>',coin:'<path d="M3 7c0-5 18-5 18 0v10c0 5-18 5-18 0ZM3 7c0 5 18 5 18 0M3 12c0 5 18 5 18 0"/>',flag:'<path d="M3 22V3h6c5 0 5 3 12 1v11c-7 2-7-1-12-1H3"/><path d="M6 4h4v4H6zm4 4h4v5h-4zm4-3h4v4h-4z" stroke="none" fill="currentColor"/>',jump:'<path stroke-width="2.6" d="M4 20h16M12 15V3m-6 6 6-6 6 6"/>',road:'<path d="M3 21 8 3m13 18L16 3m-4 0v3m0 4v3m0 4v4"/>',controls:'<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pause:'<path stroke-width="4" stroke-linecap="square" d="M8 5v14m8-14v14"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',left:'<path d="m15 5-7 7 7 7" stroke-width="3.5"/>',right:'<path d="m9 5 7 7-7 7" stroke-width="3.5"/>',throttle:'<path d="m5 12 7-7 7 7M5 20l7-7 7 7" stroke-width="2.7"/>',brake:'<path d="M5 6h14v3H5zM5 14h14v3H5z"/>',home:'<path d="M3 10 12 3l9 7v11h-6v-7H9v7H3z"/>',retry:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',tilt:'<rect x="4" y="7" width="16" height="10" rx="2" transform="rotate(-15 12 12)"/><path d="m3 6 3-3m12 18 3-3"/>'},Yn=i=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${Uw[i]}</svg>`,mi=(i,t,e)=>`<button class="tool" id="${i}" aria-label="${e}" title="${e}">${Yn(t)}</button>`,Yt=i=>document.getElementById(i),He=(i,t)=>{const e=Yt(i);e.textContent!==String(t)&&(e.textContent=String(t))},me=(i,t)=>Yt(i).hidden=!t,fh=i=>i<1e3?Math.floor(i)+" m":(i/1e3).toFixed(2).replace(".",",")+" km",Fr=new Intl.NumberFormat("tr-TR"),Du=i=>`<span class="money">${Yn("coin")}<b id="${i}">0</b></span>`,Pu=(i,t)=>`<button class="cta" id="${i}"><span>${t}</span>${Yn("arrow")}</button>`,Ao=(i,t)=>`<button id="${i}" data-action="${i}" aria-label="${t}">${Yn(i)}</button>`;function Nw(){Yt("app").innerHTML=`
  <div id="home">
    <div class="top">
      <div class="place">${Yn("pin")} <b>İSTANBUL</b><i></i>SAHİL YOLU</div>
      <div class="actions">${Du("wallet")}${mi("sound","sound","Ses")}${mi("full","expand","Tam ekran")}${mi("settings","settings","Ayarlar")}</div>
    </div>
    <div class="intro">
      <h1 aria-label="Traffic Skater"><span>TRAFFIC</span><span>SKATER</span></h1>
      <div class="route">${Yn("road")}<b>SONSUZ SÜRÜŞ</b><i></i>TEK YÖN</div>
      ${Pu("start","SÜRÜŞE BAŞLA")}
    </div>
    <div class="bottom">
      <div class="record">${Yn("trophy")} <span>REKOR</span><b id="record">0 m</b></div>
      <div class="about"><span id="release"></span><button class="help" id="hint">${Yn("controls")}Kontroller</button></div>
    </div>
  </div>
  <div id="hud" hidden>
    <div id="wind"></div>
    <div class="top">
      <div class="run">
        <div class="speed"><b id="speed">0</b><span>km/h</span><div><i id="meter"></i></div></div>
        <div class="distance"><b id="distance">0 m</b><span id="score">0 puan</span></div>
      </div>
      <div class="actions">${Du("earned")}${mi("camera","camera","Kamera değiştir (C)")}${mi("pause","pause","Duraklat (Esc)")}</div>
    </div>
    <div class="near" id="near" hidden><strong id="combo"></strong><span id="reward"></span></div>
    <div id="hazard" hidden></div>
    <div id="pads"><div id="arrows">${Ao("left","Sol")}${Ao("right","Sağ")}</div><div id="pedals">${Ao("jump","Zıpla")}${Ao("brake","Fren")}${Ao("throttle","Hızlan")}</div></div>
    <div id="startTip">Hızlanmak için W veya ↑ tuşuna basılı tut</div>
  </div>
  <div id="cinema" hidden><button id="skip" hidden>TEKRARI ATLA ››</button></div>
  <div id="cut" hidden></div>
  <div id="overlay" hidden>
    <section id="menu" class="panel" hidden>
      <header><h2>AYARLAR</h2>${mi("close","close","Kapat")}</header>
      <label>Kontrol<select id="control"><option value="touch">Butonlar</option><option value="tilt">Telefonu eğ</option></select></label>
      <div id="tiltConfig">
        <label>Hassasiyet <output id="sensValue"></output><input type="range" id="sensitivity" min="30" max="200" step="5"></label>
        <label>Ölü bölge <output id="deadValue"></output><input type="range" id="deadZone" min="0" max="12"></label>
        <label><span id="sensor">Telefonu düz tutun.</span><button id="calibrate">Kalibre et</button></label>
      </div>
      <label>Grafik kalitesi<select id="quality"><option value="low">Düşük</option><option value="medium">Orta</option><option value="high">Yüksek</option></select></label>
      <label>Kare hızı<select id="fps"><option value="60">60 FPS</option><option value="30">30 FPS</option></select></label>
      <label>Hava<select id="sky"><option value="auto">Değişken</option><option value="sun">Güneşli</option><option value="cloud">Bulutlu</option><option value="rain">Yağmurlu</option></select></label>
      <label>Zaman<select id="time"><option value="auto">Gündüz / Gece</option><option value="day">Gündüz</option><option value="night">Gece</option></select></label>
      <label>Hareket bulanıklığı<input type="checkbox" id="motionBlur"></label>
      <label>Kaza tekrarı<input type="checkbox" id="replay"></label>
      <label id="vibrateRow">Titreşim<input type="checkbox" id="haptics"></label>
      <label id="strengthRow">Yoğunluk <output id="intensityValue"></output><input type="range" id="intensity" min="15" max="100" step="5"></label>
      <label>Kamera sallantısı<input type="checkbox" id="shake"></label>
      <label>Dinamik görüş açısı<input type="checkbox" id="dynamicFov"></label>
      <label>Kan efektleri<input type="checkbox" id="blood"></label>
      <label>Ses efektleri<input type="checkbox" id="audio"></label>
      <label>Geliştirici bilgileri<input type="checkbox" id="dev"></label>
      <label id="serverRow" hidden>Güncelleme sunucusu<button id="source">HTTPS adresi</button></label>
      <label id="refreshRow" hidden><span id="appVersion"></span><button id="refresh">Güncellemeleri denetle</button></label>
    </section>
    <section id="instructions" class="panel" hidden>
      <header><h2>KONTROLLER</h2>${mi("closeHelp","close","Kapat")}</header>
      <label>İtiş · Hızlanma<b>W &nbsp; / &nbsp; ↑</b></label>
      <label>Fren<b>S &nbsp; / &nbsp; ↓</b></label>
      <label>Sola ve sağa yönelme<b>A D &nbsp; / &nbsp; ← →</b></label>
      <label>Zıplama<b>Boşluk</b></label>
      <label>Kamera değiştir<b>C</b></label>
      <label>Duraklat · Devam et<b>Esc / P</b></label>
      <p>İşaretli nesnelerin üstünden geçip dengeli inersen 50 puan, tam ortasından yüksek bir atlayışla geçersen 100 puan kazanırsın. Peş peşe başarılı atlayışlar ek puan verir.</p>
      <p>Telefonda aynı anda yön verip hızlanabilirsin. Eğimle yön vermek için ayarlardan sensörü aç ve kalibre et.</p>
      <p>Araçları yakından geçerek para kazan. Dört saniye içinde bir geçiş daha yaparsan kombon büyür.</p>
    </section>
    <section id="summary" class="panel" hidden>
      <div class="finishTitle">
        <header><h2 id="result"></h2>${mi("options","settings","Ayarlar")}</header>
        <div id="total"><small>TOPLAM SKOR</small><strong id="totalScore"></strong><b id="newRecord" hidden>${Yn("trophy")} YENİ REKOR</b></div>
      </div>
      <div class="metrics">
        <div id="figures"></div>
        <div class="row">${mi("back","home","Ana menü")}${mi("retry","retry","Yeniden başla")}${Pu("resume","DEVAM ET")}</div>
      </div>
    </section>
  </div>
  <div id="stats" hidden></div>`,He("release",Yt("version").textContent??"v0.08"),document.fullscreenEnabled||me("full",!1)}function uh(i){He("record",fh(i.record)),He("wallet",Fr.format(i.coins)),Yt("sound").innerHTML=Yn(i.settings.sound?"sound":"silent"),Yt("sound").setAttribute("aria-pressed",String(i.settings.sound));const t=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;Yt("hud").classList.toggle("touch",t),He("startTip",t?"Hızlanmak için çift oka basılı tut":"Hızlanmak için W veya ↑ tuşuna basılı tut"),me("stats",i.settings.dev)}function Qd(i){Yt("jump").classList.toggle("locked",!i.canJump&&!i.charging),He("speed",Math.round(i.speed*3.6)),Yt("meter").style.transform="scaleX("+i.speed/25+")",He("distance",fh(i.distance)),He("score",Fr.format(i.score)+" puan"),He("earned",i.coins),me("near",i.noticeUntil>i.elapsed),i.noticeUntil>i.elapsed&&(He("combo",i.notice),He("reward",i.detail)),me("startTip",i.distance<1&&i.speed<1&&!i.charging&&!i.airborne),Yt("wind").style.opacity=String(Math.max(0,(i.speed-15)*.015))}let Vd=0;function dh(){cancelAnimationFrame(Vd),Yt("overlay").classList.remove("finished"),me("hazard",!1)}function Hd(i,t,e=0,n=!1){dh(),Yt("overlay").classList.toggle("finished",t),He("result",t?"SÜRÜŞ SONU":"DURAKLATILDI"),Yt("resume").querySelector("span").textContent=t?"TEKRAR OYNA":"DEVAM ET",me("retry",!t),me("options",!t),me("newRecord",t&&n);const s=[["Mesafe",fh(i.distance)],["En yüksek hız",Math.round(i.maxSpeed*3.6)+" km/sa"],["Yakın geçiş",i.near],["Başarılı zıplama",i.jumps],["En iyi kombo","×"+i.bestCombo],[t?"Kişisel rekor":"Skor",t?Fr.format(e):Fr.format(i.score)],["Kazanç",Yn("coin")+'<span id="prize">0</span>']];Yt("figures").innerHTML=s.map(([a,c])=>"<div><small>"+a+"</small><b>"+c+"</b></div>").join("");const r=performance.now();function o(a){const c=t?Math.max(0,Math.min(1,(a-r-140)/950)):1,l=1-(1-c)**3;He("totalScore",Fr.format(Math.round(i.score*l))),He("prize",Fr.format(Math.round(i.coins*l))),c<1&&(Vd=requestAnimationFrame(o))}o(r)}const kw=new Map([["ArrowUp","throttle"],["KeyW","throttle"],["ArrowDown","brake"],["KeyS","brake"],["ArrowLeft","left"],["KeyA","left"],["ArrowRight","right"],["KeyD","right"],["Space","jump"]]);function Ow(i,t,e){const n=e*Math.PI/180,s=i*Math.PI/180,r=t*Math.PI/180,o=Math.cos(n)*Math.sin(r)*Math.cos(s)+Math.sin(n)*Math.sin(s);return Math.asin(Jt(o,-1,1))*180/Math.PI}class Gw{constructor(t){this.prefs=t,window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(this.cursor=e.clientX/innerWidth*2-1)}),window.addEventListener("keydown",e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement)return;const n=kw.get(e.code);n&&(e.code==="Space"&&!document.getElementById("home").hidden||(e.preventDefault(),!e.repeat&&(n==="jump"&&(this.jump=!0),this.active.set(e.code,n))))}),window.addEventListener("keyup",e=>this.active.delete(e.code)),document.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("pointerdown",s=>{s.preventDefault(),e.setPointerCapture(s.pointerId),e.dataset.action==="jump"&&(this.jump=!0),e.classList.add("pressed"),this.active.set(String(s.pointerId),e.dataset.action)});const n=s=>{this.active.delete(String(s.pointerId)),this.held(e.dataset.action)||e.classList.remove("pressed")};e.addEventListener("lostpointercapture",n),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)}),window.addEventListener("orientationchange",()=>{this.neutral=void 0,this.angle=void 0,this.arrows()})}prefs;active=new Map;angle;jump=!1;listening=!1;menu=!1;cursor=0;neutral;get parallax(){return this.angle===void 0?this.cursor:Jt((this.angle-(this.neutral??0))/20,-1,1)}sample=t=>{if(t.beta==null||t.gamma==null||!Number.isFinite(t.beta+t.gamma))return;const e=screen.orientation?.angle??window.orientation??0,n=this.angle;this.angle=Ow(t.beta,t.gamma,e),this.neutral??=this.angle,n===void 0&&this.arrows()};listen(t){t!==this.listening&&(this.listening=t,t?window.addEventListener("deviceorientation",this.sample):(window.removeEventListener("deviceorientation",this.sample),this.angle=this.neutral=void 0))}setMenu(t){this.menu=t;const e=window.DeviceOrientationEvent;t&&e&&window.isSecureContext&&this.listen(!0),!t&&this.prefs.control!=="tilt"&&this.listen(!1),this.arrows()}arrows(){me("arrows",this.prefs.control==="touch"||this.angle===void 0)}async sensor(t=!1){if(this.arrows(),this.prefs.control==="touch")return this.menu||this.listen(!1),!1;try{const e=window.DeviceOrientationEvent;if(!e||!window.isSecureContext||this.angle===void 0&&e.requestPermission&&await e.requestPermission()!=="granted"||(this.listen(!0),this.angle===void 0&&await new Promise(n=>setTimeout(n,550)),this.angle===void 0))throw Error();return t&&(this.prefs.calibration=this.angle),He("sensor",t?"Kalibrasyon tamamlandı.":"Telefonu dengede tutun."),!0}catch{return He("sensor","Sensör yok veya izin kapalı. Yön tuşları etkin."),this.arrows(),!1}}clear(){this.active.clear(),this.jump=!1;for(const t of document.querySelectorAll("#pads button"))t.classList.remove("pressed")}held(t){for(const e of this.active.values())if(e===t)return!0;return!1}read(){const{control:t,calibration:e,sensitivity:n,deadZone:s}=this.prefs;let r=+this.held("right")-+this.held("left");if(!r&&t==="tilt"&&this.angle!==void 0){const a=this.angle-e;r=Math.sign(a)*Jt((Math.abs(a)-s)*n/2200)}const o=this.jump||this.held("jump");return this.jump=!1,{turn:r,push:this.held("throttle"),brake:this.held("brake"),jump:o}}}function Wd(i){return 343/(343-Math.max(-36,Math.min(36,i)))}const D0=4,zw=[[.31,.69,.34,.2,.14,.054,.074,.04],[.67,.54,.44,.53,.14,.18,.17,.11,.19,.08,.11,.05],[.16,.36,.85,.44,.12,.18,.31,.14,.13,.09],[.39,.72,.29,.32,.22,.05,.19,.09]];class Qw{constructor(t,e,n){this.c=t,this.waves=zw.map(s=>t.createPeriodicWave(new Float32Array(s.length+1),new Float32Array([0,...s])));for(let s=0;s<D0;s++){const r=t.createOscillator(),o=t.createGain(),a=t.createBiquadFilter(),c=t.createBufferSource(),l=t.createBiquadFilter(),h=t.createGain(),u=t.createPanner();u.panningModel="equalpower",u.distanceModel="inverse",u.refDistance=2,u.rolloffFactor=.84,u.connect(e),a.type="lowpass",l.type="bandpass",l.Q.value=.59,o.gain.value=h.gain.value=0,r.connect(a).connect(o).connect(u),c.buffer=n,c.loop=!0,c.connect(l).connect(h).connect(u),r.start(),c.start(0,.48*s),this.pool.push({id:0,kind:-1,cylinder:r,motor:o,filter:a,tyre:h,contact:l,point:u})}}c;waves;pool=[];closest=[];distances=new Float32Array(D0);next=0;mute(t){if(t.id){t.id=0;for(const e of[t.motor,t.tyre])e.gain.setTargetAtTime(0,this.c.currentTime,.046)}}rest(){for(const t of this.pool)this.mute(t)}step(t,e){const n=this.c.currentTime;if(n<this.next)return;this.next=n+.029;const s=Math.min(D0,2+e.quality);this.closest.length=0,this.distances.fill(1225);for(const r of e.cars){if(!r.active||Math.abs(r.ahead)>35)continue;const o=(t.x-r.x)**2+r.ahead**2;if(o>=this.distances[s-1])continue;let a=s-1;for(;a>0&&o<this.distances[a-1];)this.closest[a]=this.closest[a-1],this.distances[a]=this.distances[a-1],a--;this.distances[a]=o,this.closest[a]=r}for(const r of this.pool){let o=!1;for(const a of this.closest)if(a&&a.id===r.id){o=!0;break}o||this.mute(r)}for(const r of this.closest){if(!r)continue;let o;for(const v of this.pool)(v.id===r.id||!o&&!v.id)&&(o=v);if(!o)continue;const a=Cn[r.kind],c=a.type==="motorcycle",l=a.length>6.5;o.kind!==r.kind&&(o.kind=r.kind,o.cylinder.setPeriodicWave(this.waves[c?2:l?1:a.height>1.85?3:0])),o.id=r.id;const h=r.x-t.x,u=r.ahead,f=Math.hypot(h,u,1),d=(u*(t.speed-r.speed)+h*(t.vx-r.vx))/f,p=Wd(d),g=r.speed*(c?7.2:l?2.3:3.15),A=Math.min(1,(36-f)*.15),m=Math.max(.28,1-f*.017)*(u<0?.74:1);o.point.positionX.setTargetAtTime(h,n,.026),o.point.positionY.setTargetAtTime(-.95-t.height,n,.026),o.point.positionZ.setTargetAtTime(-u,n,.026),o.cylinder.frequency.setTargetAtTime((a.idle+g)*p*(1+.027*Math.sin(r.id)),n,.047),o.motor.gain.setTargetAtTime(A*(l?.157:c?.118:.093)*(1-.33*r.brakeLight),n,.063),o.filter.frequency.setTargetAtTime((c?2340:l?817:1370)*m,n,.048),o.tyre.gain.setTargetAtTime(A*Math.min(1,r.speed/16)*(.155+.085*r.brakeLight+.17*e.wet),n,.044),o.contact.frequency.setTargetAtTime((652+r.speed*42+1170*e.wet)*p*m,n,.057)}}}const ri=()=>.91+Math.random()*.18,Fu=[{low:414,high:508,hold:.17},{low:361,high:433,hold:.23},{low:306,high:388,hold:.27},{low:169,high:222,hold:.38},{low:442,high:538,hold:.142},{low:191,high:239,hold:.425},{low:385,high:482,hold:.185},{low:273,high:334,hold:.285},{low:537,high:646,hold:.117},{low:350,high:457,hold:.206},{low:424,high:514,hold:.192},{low:392,high:478,hold:.226},{low:287,high:370,hold:.244}];class Vw{ctx;bus;buffer;diaphragm;air;wheel;scrape;water;rain;fabric;engines;moisture=0;lastWorld=0;previousDeck=-1;nextJoint=0;bird=0;ferry=0;breath=0;edge=0;offBalance=!1;shots=0;enabled=!1;previous=-1;previousPass=-1;source(t,e,n=!1,s=0){const r=this.ctx,o=r.createBufferSource();o.buffer=this.buffer,o.loop=n;const a=r.createBiquadFilter();a.type="bandpass",a.Q.value=e,a.frequency.value=t;const c=r.createGain(),l=r.createStereoPanner();return l.pan.value=s,c.gain.value=0,o.connect(a).connect(c).connect(l).connect(this.bus),o.onended=()=>{o.disconnect(),a.disconnect(),c.disconnect(),l.disconnect(),n||this.shots--},o.start(0,Math.random()*1.6),{tone:a,gain:c,noise:o,pan:l}}ambient(t,e,n,s,r){const o=this.ctx,a=this.source(t,e,!0,s);a.gain.gain.value=n;const c=o.createOscillator(),l=o.createGain();c.frequency.value=r,l.gain.value=n*.65,c.connect(l).connect(a.gain.gain),c.start()}start(t){if(this.enabled=t,!t){this.suspend();return}if(window.AudioContext){if(!this.ctx){const e=this.ctx=new AudioContext;this.diaphragm=e.createPeriodicWave(new Float32Array(9),new Float32Array([0,.97,.78,.42,.28,.31,.12,.08,.05])),this.buffer=e.createBuffer(1,e.sampleRate*4,e.sampleRate);const n=this.buffer.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;this.bus=e.createGain();const s=e.createDynamicsCompressor();s.threshold.value=-15,s.ratio.value=4,this.bus.connect(s).connect(e.destination),this.air=this.source(430,.56,!0),this.wheel=this.source(1350,1.25,!0),this.scrape=this.source(2250,1.6,!0),this.water=this.source(2470,.89,!0),this.rain=this.source(3970,.42,!0,.08),this.fabric=this.source(1540,.98,!0),this.engines=new Qw(e,this.bus,this.buffer),this.ambient(655,.68,.067,.76,.16),this.ambient(137,1.25,.088,-.42,.083),this.ambient(425,5,.043,-.63,.44),this.ambient(865,6,.023,.39,.71),this.ambient(237,8,.039,-.31,.29)}this.previous=-1,this.previousDeck=-1,this.ferry=this.ctx.currentTime+12*ri(),this.bird=this.ctx.currentTime+4*ri(),this.offBalance=!1,this.edge=0,this.bus.gain.setTargetAtTime(.85,this.ctx.currentTime,.045),this.ctx.resume()}}accent(t,e,n,s,r,o=0,a=1.2){if(!this.ctx||!this.enabled||this.shots>=14)return;this.shots++;const c=this.ctx.currentTime,l=this.source(t*ri(),a,!1,o);return l.tone.frequency.exponentialRampToValueAtTime(e*ri(),c+r*.84),l.gain.gain.linearRampToValueAtTime(n*ri(),c+s),l.gain.gain.exponentialRampToValueAtTime(1e-4,c+r),l.noise.stop(c+r+.04),l}call(t,e,n,s,r,o,a=0){if(!this.ctx||!this.enabled||this.shots>=14)return;this.shots++;const c=this.ctx,l=c.currentTime+a,h=c.createOscillator(),u=c.createGain(),f=c.createStereoPanner();h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(e,l+o*.23),h.frequency.exponentialRampToValueAtTime(n,l+o*.93),f.pan.setValueAtTime(r,l),f.pan.linearRampToValueAtTime(r*.77,l+o),u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(s,l+o*.13),u.gain.linearRampToValueAtTime(s*.73,l+o*.47),u.gain.exponentialRampToValueAtTime(1e-4,l+o),h.connect(u).connect(f).connect(this.bus),h.onended=()=>{h.disconnect(),f.disconnect(),u.disconnect(),this.shots--},h.start(l),h.stop(l+o+.02)}world(t,e){if(!this.enabled||!this.ctx)return;const n=this.ctx.currentTime,s=Math.min(1,t.speed/24);if(this.engines.step(t,e),this.moisture=Math.max(e.wet,t.wet),n>=this.lastWorld&&(this.lastWorld=n+.04,this.rain.gain.gain.setTargetAtTime(.114*e.wet,n,.24),this.water.tone.frequency.setTargetAtTime(1730+1540*s,n,.09),this.water.gain.gain.setTargetAtTime(t.airborne?0:this.moisture*s*(.153+.16*+t.inWater),n,.064),this.fabric.gain.gain.setTargetAtTime(.018*s+.083*(Math.abs(t.steer)+t.prepare+t.stumble),n,.081),this.fabric.pan.pan.setTargetAtTime(t.steer*.45,n,.08)),n>this.bird){this.bird=n+6+12*Math.random();const o=ri(),a=.022*(1-.62*e.night-.31*e.wet);this.call(912*o,1630*o,684*o,a,.79,.56),this.call(1860*o,3140*o,1380*o,.28*a,.76,.53),Math.random()<.52&&this.call(1035*o,1594*o,871*o,a*.64,.64,.393,.43)}if(n>this.ferry){this.ferry=n+23+29*Math.random();const o=ri();this.call(131*o,136*o,134*o,.052,.62,2.31),this.call(267*o,271*o,268*o,.018,.67,2.18,.04),this.accent(287,138,.113,.29,2.25,.63,4)}if(n>this.breath&&s>.19){this.breath=n+(2.16-.99*s)*ri();const o=.016+.067*s*t.drive;this.accent(1170,476,o,.146,.587,-.11,.71),this.accent(627,283,o*.61,.115,.519,-.08,3)}!this.offBalance&&t.stumble>.15&&(this.accent(1993,548,.311,.042,.29,t.stumbleSide*.6,.82),this.accent(553,146,.21,.139,.47,-t.stumbleSide*.46)),this.offBalance=t.stumble>.05,t.rubbing&&n>this.edge&&(this.edge=n+.105*ri(),this.accent(1609,380,.276*s,.018,.18,t.rubbing*.72,.76));let r=-1;if(!t.airborne){for(const o of vs(t.distance))if(o.type==="ramp"&&dc(o,t.distance,t.x)){r=o.variant;break}}if(r>=0&&(r!==this.previousDeck||n>this.nextJoint)&&t.speed>.7){this.nextJoint=n+Math.max(.047,(r===0?.56:1.18)/t.speed);const o=.034+.068*s;r===0?(this.resonance(367,214,o,.119),this.accent(955,488,2.2*o,.005,.087)):r===1?(this.resonance(1137,1129,o*.67,.192),this.accent(3134,1483,2.5*o,.004,.112)):this.accent(534,170,o*3.2,.011,.102)}this.previousDeck=r}ride(t,e,n,s,r){if(!this.enabled||!this.ctx)return;const o=this.ctx.currentTime,a=t/25;this.air.gain.gain.setTargetAtTime(.44*a*a,o,.13),this.air.tone.frequency.setTargetAtTime(246+398*a,o,.153),this.wheel.gain.gain.setTargetAtTime(r?0:(.15+.045*Math.cos(2*e)*n)*a*(1-.62*this.moisture),o,.042),this.wheel.tone.frequency.setTargetAtTime(760+a*900,o,.09),this.scrape.tone.frequency.setTargetAtTime(930+1600*a,o,.062),this.scrape.gain.gain.setTargetAtTime(r?0:.33*Math.sqrt(a)*s,o,.043);const c=Math.floor((e+Math.PI-1.35)/Math.PI)%2;this.previous>=0&&c!==this.previous&&!r&&n>.3&&s<.1&&this.accent(1100+a*520,590,.1*n,.023,.21,c?.58:-.58),this.previous=c}lift(){this.accent(1240,235,.215,.018,.19)}land(t=.63){const e=.39+Math.min(1,Math.max(0,t));this.accent(610,93,.48*e,.006,.2),this.accent(1890,691,.118*e,.014,.11),this.resonance(191,97,.104*e,.217)}escape(t){const e=Math.abs(t),n=Math.sign(t)*.91;this.accent(2100,481,.49*e,.034,.413,n,.65),this.call(227,214,146,.128*e,n,.395),this.accent(386,107,.53*e,.072,.473,n,1.35)}replay(t,e){this.accent(612,81,.62*t,.013,.695,e*.38,.7),this.resonance(146,51,.153*t,.677),this.accent(1370,246,.38*t,.25,1.34,-e*.19,.79)}pass(t){if(!this.ctx||!this.enabled||Math.abs(t)<.01||this.ctx.currentTime-this.previousPass<.14)return;const e=Math.abs(t),n=this.ctx.currentTime,s=Math.sign(t);this.previousPass=n;const r=this.accent(495+520*e,367,.31*e,.17,.78,s*.53,.72);r?.pan.pan.linearRampToValueAtTime(s*.95,n+.32),r?.tone.frequency.setTargetAtTime(245,n+.68,.09),this.accent(218+59*e,107,.47*e,.16,.76,s*.67,2.7)}horn(t){const e=this.ctx;if(!e||!this.enabled||this.shots>12)return;const n=Fu[t.kind]??Fu[0],s=e.currentTime,r=Wd(t.relative)*(.982+.036*Math.random()),o=.16*t.gain,a=n.hold*ri(),c=(l,h,u)=>{this.shots++;const f=e.createOscillator(),d=e.createGain(),p=e.createStereoPanner(),g=s+u,A=g+a;f.setPeriodicWave(this.diaphragm),f.frequency.setValueAtTime(l*r*.949,g),f.frequency.linearRampToValueAtTime(l*r,g+.018),f.frequency.linearRampToValueAtTime(l*r*.992,A),f.frequency.exponentialRampToValueAtTime(l*r*.916,A+.072),d.gain.setValueAtTime(0,g),d.gain.linearRampToValueAtTime(h,g+.012),d.gain.linearRampToValueAtTime(h*.79,A),d.gain.exponentialRampToValueAtTime(1e-4,A+.095),p.pan.value=t.pan,f.connect(d).connect(p).connect(this.bus),f.onended=()=>{f.disconnect(),d.disconnect(),p.disconnect(),this.shots--},f.start(g),f.stop(A+.11)};c(n.low,o,0),c(n.high,o*.79,.007),this.accent(1670,680,.105*t.gain,.004,.083,t.pan)}resonance(t,e,n,s){if(!this.ctx||!this.enabled||this.shots>=14)return;this.shots++;const r=this.ctx,o=r.currentTime,a=ri(),c=r.createOscillator(),l=r.createGain();c.frequency.setValueAtTime(t*a,o),c.frequency.exponentialRampToValueAtTime(e*a,o+s*.65),l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(n,o+.004),l.gain.exponentialRampToValueAtTime(1e-4,o+s),c.connect(l).connect(this.bus),c.onended=()=>{c.disconnect(),l.disconnect(),this.shots--},c.start(o),c.stop(o+s+.01)}surface(t,e){if(!this.ctx||!this.enabled)return;const n=.24+.76*Math.min(1,Math.max(0,e)/25);switch(t){case"splash":this.accent(970,260,.44*n,.046,.48,0,.7);for(const s of[-1,1])this.accent(3850,970,.205*n,.09,.58,s*.61,.94);break;case"metal":this.resonance(714,697,.085*n,.31),this.resonance(1572,1559,.048*n,.255),this.accent(650,204,.61*n,.004,.18),this.accent(3490,3180,.41*n,.008,.23,0,9);break;case"hole":this.resonance(183,68,.14*n,.235),this.accent(2460,560,.27*n,.006,.135),this.accent(440,89,.74*n,.031,.31,0,.7);break;case"bump":this.resonance(125,91,.11*n,.29),this.accent(242,99,.64*n,.014,.265,0,.65),this.accent(693,305,.22*n,.052,.215);break}}plastic(t,e){const n=.11+.29*Math.min(1,t/20);this.accent(850,194,n,.003,.12,e*.45,3),this.accent(1720,470,n*.52,.012,.19,e*.45,5)}hit(t,e,n){this.accent(742,110,.28+.65*t,.007,.23+t*.15,n*.38,.74),this.accent(2820,613,.17*t,.011,.29,n*.25),e&&(this.resonance(162,51,.218*t,.464),this.accent(241,57,.79,.026,.65,0,.58),this.accent(2010,320,.36,.36,2.1,n*.29,.87),this.accent(486,130,.351*t,.21,1.7,-n*.42,1.16))}rest(){if(!this.ctx)return;const t=this.ctx.currentTime;this.engines.rest();for(const e of[this.air,this.wheel,this.scrape,this.rain,this.water,this.fabric])e.gain.gain.setTargetAtTime(0,t,.025)}suspend(){this.rest(),this.ctx?.suspend()}}const Ve=Sp(),ie=Ve.settings;Nw();await Ix();const Xd=Lu(Ve.inventory.kit),Yd=gp(Xd),fe=new Lw(ie,Xd),Zn=new Gw(ie),ln=new Vw,Qs=new up(ie);let Ho=!1;Yt("skip").onclick=()=>{Ho=!0};let It=new ku(Yd),qd=new Ou,Jd=Ve.bestScore,Se="home",Or=!1,Fl=0,Bn=0,jd=0,Qn=0,ws=0,Xs=0,Rl=!1,ph=0,Ka=0,Ns=0,hs=0,Tr=0,gs=0;const Gi=1/120;function Il(){Ve.record=Math.max(Ve.record,It.distance),Ve.bestScore=Math.max(Ve.bestScore,It.score),Ve.topSpeed=Math.max(Ve.topSpeed,It.maxSpeed),Ve.coins+=It.coins-Fl,Fl=It.coins,qo(Ve),ph=It.elapsed}function Zi(i){Or=!!i;const t=Se==="crash"||Se==="paused";me("overlay",t&&!Bn||Or),me("menu",i==="menu"),me("instructions",i==="instructions"),me("summary",t&&!Or&&!Bn),me("cinema",Bn>0),me("home",Se==="home"),me("hud",Se==="play"),uh(Ve),Zn.setMenu(Se==="home"),Zn.arrows(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function Ah(){It=new ku(Yd),qd=new Ou,Jd=Ve.bestScore,Fl=ph=0,fe.reset()}function jr(i=!0){if(!(fe.film.playing||Bn>0||Qn||ws||Xs)){if(Zn.clear(),Se==="home"&&i){Yt("home").inert=!0,Yt("home").classList.add("depart"),fe.startOrbit(),Xs=performance.now(),gs=0,ln.start(ie.sound),Zn.sensor(),matchMedia("(pointer: coarse)").matches&&document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().then(Ll).catch(()=>{});return}if(Se==="crash"&&i){ws=performance.now(),Rl=!1,Yt("overlay").inert=!0,Yt("overlay").classList.add("leaving"),me("cut",!0);return}dh(),Bn=0,i&&Ah(),Se="play",ln.start(ie.sound),Zn.sensor(),Ka=Ns=hs=Tr=gs=0,Qd(It),Zi(),matchMedia("(pointer: coarse)").matches&&document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().then(()=>Ll()).catch(()=>{})}}function Hw(i){const t=Math.max(0,(i-ws)/820);if(Yt("cut").style.opacity=String(Math.max(0,Math.min(1,(t-.15)*4.8,(.64-t)*6))),t<.42){fe.finish(1,(t/.42)**2);return}Rl||(Ah(),me("overlay",!1),Rl=!0),fe.draw(It,0,!1,0,0,Math.max(0,(1-t)/.58)**2),t>=1&&(ws=0,Yt("overlay").classList.remove("leaving"),Yt("overlay").inert=!1,me("cut",!1),jr(!1))}async function Ll(){const i=screen.orientation;try{await i?.lock?.("landscape")}catch{}}function _c(i){Se==="play"&&(Se=i?"crash":"paused",ln.rest(),i?(jd=Bn=2.05+.55*i.strength,fe.beginCrash(It,i),ln.hit(i.strength,!0,i.nx)):It.cancelCharge(),Zn.clear(),Il(),i||Hd(It,!1),Zi())}function Kd(){ws||Qn||(dh(),Se="home",Bn=0,Ah(),ln.suspend(),Zi(),fe.draw(It,1/30,!0))}function Ww(){if(fe.film.playing){Ho=!0;return}Bn||Qn||ws||Xs||(Or?Zi():Se==="play"?_c():Se==="paused"?jr(!1):Se==="crash"&&Kd())}function Zd(){ie.camera=ie.camera==="fps"?"tps":"fps",qo(Ve)}function $d(){for(const i of["control","quality","fps","sensitivity","deadZone","sky","time","intensity"])Yt(i).value=String(ie[i]);Yt("audio").checked=ie.sound,Yt("blood").checked=ie.blood,Yt("dev").checked=ie.dev,Yt("shake").checked=ie.shake,Yt("dynamicFov").checked=ie.dynamicFov;for(const i of["haptics","motionBlur","replay"])Yt(i).checked=ie[i];Yt("motionBlur").disabled=ie.quality==="low",me("vibrateRow",typeof navigator.vibrate=="function"),me("strengthRow",typeof navigator.vibrate=="function"&&ie.haptics),He("intensityValue","%"+ie.intensity),He("sensValue","%"+ie.sensitivity),He("deadValue",ie.deadZone+"°"),me("tiltConfig",ie.control==="tilt")}function Xw(){$d(),me("refreshRow",Se==="home"&&!0),He("appVersion","Sürüm "+Yt("version").textContent),Zi("menu"),ie.control==="tilt"&&Zn.sensor()}Yt("menu").addEventListener("input",i=>{const t=i.target;switch(t.id){case"control":ie.control=t.value,Zn.sensor();break;case"quality":ie.quality=t.value,fe.configure();break;case"sky":ie.sky=t.value;break;case"time":ie.time=t.value;break;case"intensity":ie.intensity=Number(t.value),Qs.pulse("tap");break;case"haptics":ie.haptics=t.checked,Qs.pulse("tap");break;case"motionBlur":case"replay":ie[t.id]=t.checked;break;case"fps":ie.fps=Number(t.value);break;case"audio":ie.sound=t.checked;break;case"dev":ie.dev=t.checked;break;case"blood":case"shake":case"dynamicFov":ie[t.id]=t.checked;break;case"sensitivity":case"deadZone":ie[t.id]=Number(t.value);break}qo(Ve),$d(),uh(Ve)});Yt("calibrate").onclick=async()=>{await Zn.sensor(!0)&&qo(Ve)};me("serverRow",!!window.configureUpdateSource);Yt("source").onclick=()=>{window.configureUpdateSource?.()};Yt("refresh").onclick=()=>{Se==="home"&&location.reload()};Yt("settings").onclick=Yt("options").onclick=Xw;Yt("close").onclick=Yt("closeHelp").onclick=()=>Zi();Yt("hint").onclick=()=>Zi("instructions");Yt("sound").onclick=()=>{ie.sound=!ie.sound,qo(Ve),uh(Ve)};Yt("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen().then(Ll).catch(()=>{})};document.addEventListener("fullscreenchange",()=>{Yt("full").innerHTML=Yn(document.fullscreenElement?"shrink":"expand")});Yt("start").onclick=Yt("retry").onclick=()=>jr();Yt("resume").onclick=()=>jr(Se==="crash");Yt("pause").onclick=()=>_c();Yt("back").onclick=Kd;Yt("camera").onclick=Zd;window.addEventListener("keydown",i=>{if(!i.repeat){if(fe.film.playing&&["Escape","Space","Enter"].includes(i.code)){Ho=!0;return}i.code==="Escape"||i.code==="KeyP"?Ww():i.code==="KeyC"&&Se==="play"?Zd():i.code==="Enter"&&!Or&&document.activeElement===document.body&&Se!=="play"&&jr(Se!=="paused")}});function mh(){Zn.clear(),Se==="play"&&_c(),ln.suspend()}window.addEventListener("blur",mh);window.addEventListener("pagehide",mh);document.addEventListener("visibilitychange",()=>{document.hidden&&mh()});function Yw(i){gs+=i;const t=Zn.read();for(It.rainGrip=fe.weather.wet,t.brake&&It.speed>4&&!It.airborne&&Qs.pulse("brake",It.speed/17);gs>=Gi;){const e=It.distance,n=It.airborne,s=It.coins;It.step(Gi,t),It.cue&&(ln.surface(It.cue,It.speed),It.cue!=="splash"&&Qs.pulse(It.cue,.42+It.speed/26)),n!==It.airborne&&(It.airborne?(ln.lift(),Qs.pulse(It.rampAir?"ramp":"lift")):(ln.land(It.landForce),Qs.pulse("land",It.landForce)));const r=fe.traffic.update(Gi,It.distance,It.x,It.speed,It.elapsed);r.horn&&ln.horn(r.horn),fe.stepCones(Gi,It.distance);const o=fe.roadside.objects.encounter(It,e),a=qd.resolve(It,r.contact,o);if(a&&Qs.pulse(a.fatal?"fall":"tap",a.strength),a?.source==="cone"&&ln.plastic(a.speed,a.nx),a?.fatal){_c(a);break}a&&a.source!=="cone"?ln.hit(a.strength,!1,a.nx):r.escape&&r.near&&!a&&!It.stumble?(fe.escape(r.escape),ln.escape(r.escape)):r.pass&&ln.pass(r.pass),r.near&&!a&&!It.stumble&&It.reward(r.near),It.coins!==s&&Il(),gs-=Gi}Se==="play"&&ln.world(It,fe.traffic),Se==="play"&&ln.ride(It.speed,It.phase,It.drive,It.brake,It.airborne),It.elapsed-ph>5&&Il(),Qd(It)}function tp(i){requestAnimationFrame(tp);const t=Se==="home";if(document.hidden||!t&&Se!=="play"&&!Bn&&!Qn&&!ws&&!fe.film.playing){Tr=hs=0;return}const e=t&&!Xs?Or?12:24:ie.fps,n=1e3/e;if(Ns&&i-Ns<n-.8)return;const s=Ka?Math.min(.1,(i-Ka)/1e3):1/e;if(Ka=i,Ns=Ns&&i-Ns<n*2?Ns+n:i,Xs){const r=Math.max(0,Math.min(1,(i-Xs)/1870));for(gs+=s;gs>=Gi;)r>.78&&It.step(Gi,{push:r<.879,turn:0,brake:!1}),fe.traffic.update(Gi,It.distance,It.x,It.speed,It.elapsed),gs-=Gi;fe.draw(It,s,!1,0,0,0,r),r===1&&(Xs=0,Yt("home").classList.remove("depart"),Yt("home").inert=!1,jr(!1));return}if(ws){Hw(i);return}if(fe.film.playing){fe.playback(s,Ho,r=>ln.replay(r.strength,r.nx)),fe.film.playing||(me("skip",!1),me("cinema",!1),Qn=1e-4);return}if(Qn){Qn=Math.min(1,Qn+s/.57),fe.finish(Qn),Qn===1&&(Qn=0,Hd(It,!0,Ve.bestScore,It.score>Jd),Zi());return}if(Se==="play"&&Yw(s),Bn>0){if(Bn=Math.max(0,Bn-s),fe.draw(It,s,!1,0,1-Bn/jd),!Bn){if(ie.replay&&fe.film.begin()){Ho=!1,me("skip",!0);return}Qn=1e-4,me("cinema",!1)}return}if(fe.draw(It,s,t,Zn.parallax),!hs||i-hs>3e3){hs=i,Tr=0;return}if(Tr++,i-hs>=1e3){const r=Tr*1e3/(i-hs);t||fe.adapt(r),ie.dev&&He("stats",Math.round(r)+" FPS · "+fe.stats()),hs=i,Tr=0}}fe.reset();Zi();fe.draw(It,.3,!0);window.gameReady?.();me("loading",!1);requestAnimationFrame(tp);
