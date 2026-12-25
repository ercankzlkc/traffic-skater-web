const Nd={lift:[12],land:[33],brake:[9,41,7],metal:[16],hole:[23,31,25],tap:[20],fall:[53,43,75],ramp:[15,25,8],bump:[14,39,9]},Fd=i=>i==="fall"?4:i==="land"||i==="hole"||i==="tap"?3:i==="brake"?1:2;class Od{constructor(t){this.settings=t}settings;until=0;rank=0;brakeAt=0;pulse(t,e=1,n=performance.now()){const s=Fd(t);if(!this.settings.haptics||!navigator.vibrate||n<this.until&&s<=this.rank)return;if(t==="brake"){if(n<this.brakeAt)return;this.brakeAt=n+1220}this.rank=s,this.until=n+(s===4?500:130);const r=Math.min(1.3,Math.max(.18,e*this.settings.intensity/70));try{return navigator.vibrate(Nd[t].map((a,o)=>o%2?a:Math.max(5,Math.round(a*r))))}catch{return!1}}}const as=[{level:0,from:0,debrisGap:98,trafficGap:75,speedSpread:.5,changeChance:.14,decisionTime:6.5},{level:1,from:250,debrisGap:78,trafficGap:43,speedSpread:.78,changeChance:.36,decisionTime:4.6},{level:2,from:500,debrisGap:60,trafficGap:31,speedSpread:1.02,changeChance:.58,decisionTime:3.4},{level:3,from:1e3,debrisGap:52,trafficGap:27,speedSpread:1.16,changeChance:.76,decisionTime:2.7},{level:4,from:2e3,debrisGap:46,trafficGap:19,speedSpread:1.27,changeChance:.86,decisionTime:2.2}],pe={airPerSecond:100,perfectLanding:150,rampClear:200,minEventGap:[64,54,41,35,30],workStart:198,workStep:252,workLength:76,workChance:[1,.65,.73,.86,.94],rampChance:[1,.36,.43,.49,.54],maxShift:24,doorChance:[0,.42,.54,.64,.68],doorWarning:50,doorDuration:1.34,rampLengths:[4.8,4.5,5.1],rampHeights:[.72,.81,.68],maxLaunch:6.15,minRampSpeed:5.2,waterHold:1.22,wetGrip:.51,wetBrakes:.58,potholeDepth:[.032,.068,.128],curveSlip:[.48,.66,.81,.94,1],bumpSpeed:11};function Li(i){for(let t=as.length-1;t>0;--t)if(i>=as[t].from)return as[t];return as[0]}function le(i){if(i<=88)return 0;const t=Math.min(1,(i-88)/142);return t*t*t*(10-15*t+6*t*t)*(6.65*Math.sin((i-120)/57)+1.48*Math.sin((i-92)/27.5))}const Oo=i=>(le(i+1)-le(i-1))*.5,kd=i=>(le(i+2)-2*le(i)+le(i-2))*.25,zs=i=>-Math.atan(Oo(i));function Ua(i){const t=Math.min(1,Math.max(0,(i-as[2].from)/115));return 3.5-.32*t*t*(3-2*t)*Math.sin(i/112)**4}function Fi(i){return 2*Ua(i)+.5}const Na=pe.workStart,Fa=pe.workStep;let xh=0;function ko(){return xh}function zd(i){xh=i>>>0}function Je(i,t=0){let e=Math.imul(i+169^xh,73244475)^Math.imul(t+415,668265261);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}const Yo=i=>Je(i,1)<.5?-1:1,br=i=>Na+Fa*i+Math.floor(Je(i,2)*pe.maxShift),Cr=i=>Math.floor((i-Na)/Fa);function Ma(i){return i<0?!1:i<=1||Je(i,3)<pe.workChance[Li(Na+i*Fa).level]}function pf(i){return i===0||i>1&&Je(i,4)<pe.rampChance[Li(Na+i*Fa).level]}function hl(i){const t=Cr(i);if(!Ma(t))return-1;const e=i-br(t);return e>=0&&e<=pe.workLength?Yo(t)===1?3:0:-1}function oc(i,t){if(t!==0&&t!==3)return 1/0;const e=Math.max(0,Cr(i));for(let n=e;n<=e+1;n++){if(!Ma(n)||(Yo(n)===1?3:0)!==t)continue;const s=br(n)-i;if(s>=-76)return Math.max(0,s)}return 1/0}const cc=["debris","hole","debris","cover","puddle","bump","debris","puddle","hole","cover","debris","bump","cover","hole","debris"],a0=[0,.5,-1,-.5,1,1.5,-1.5],zo=[],Bd=[];let As=1/0,pr=-1/0,mf=-1;function Ys(i,t,e,n,s,r,a,o){const c=zo.length,l=Bd[c]??={};l.id=t,l.station=e,l.lane=n,l.type=i,l.x=le(e)+n*Ua(e),l.halfWidth=s*.5,l.halfDepth=r*.5,l.height=a,l.variant=o,l.yaw=zs(e),l.z=0,zo.push(l)}function Vd(i){As=Math.floor(i/128)*128-384,pr=As+1216,mf=ko(),zo.length=0;for(let t=0;t<as.length;t++){const{from:e,debrisGap:n}=as[t],s=as[t+1]?.from??1/0;if(s<As||e>pr)continue;const r=Math.max(0,Math.min(.28,1-pe.minEventGap[t]/n));for(let a=Math.max(0,Math.floor((As-e)/n)-1);e+n*a<pr;a++){const o=a+t*33011,c=o===0?62:e+n*(a+.52+(Je(o,8)-.5)*r);if(c<As||c>pr||s-c<n*.36)continue;const l=Cr(c+24);if(Ma(l)&&c>=br(l)-24&&c<br(l)+pe.workLength+22)continue;const h=cc[(o+(t?Math.floor(Je(t,42)*cc.length):0))%cc.length],f=o===0?0:a0[Math.floor(Je(o,6)*a0.length)]+(Je(o,18)-.5)*.105,u=Math.floor(Je(o,7)*3);switch(h){case"debris":Ys(h,o,c,f,.1,.1,.05,o?Math.floor(Je(o,9)*6):0);break;case"ramp":break;case"hole":Ys(h,o,c,f,.45+u*.185,.42+u*.17,pe.potholeDepth[u],u);break;case"puddle":Ys(h,o,c,f,1.5+u*.42,3.45+u*.85,.006,0);break;case"cover":Ys(h,o,c,f,.68,.64,[.005,-.038,.062][u],u);break;case"bump":{const d=Je(o,10)<.5?-1:1,p=u===1;Ys(h,o,c,d*1.5,2.98,p?.65:2.05+u*.32,p?.067:.089+u*.012,+p);break}}}}for(let t=Math.max(0,Cr(As)-1);Na+t*Fa<pr;t++){if(!Ma(t)||!pf(t))continue;const e=br(t)+30+Je(t,11)*6,n=Math.floor(Je(t,12)*3);Ys("ramp",-1-t,e,Yo(t)*(1.46+Je(t,13)*.09),2.36,pe.rampLengths[n],pe.rampHeights[n],n)}}function us(i){return(i<As+96||i>pr-288||mf!==ko())&&Vd(i),zo}function jo(i,t,e,n=0){const s=e-i.x,r=i.station-t;if(Math.abs(r)>i.halfDepth+1+n)return!1;const a=Math.cos(i.yaw),o=Math.sin(i.yaw),c=(s*a-r*o)/(i.halfWidth+n),l=(s*o+r*a)/(i.halfDepth+n);return i.type==="puddle"||i.type==="hole"||i.type==="cover"&&i.variant!==1?c*c+l*l<1:Math.abs(c)<=1&&Math.abs(l)<=1}function _r(i,t,e){return .5+((t-i.station)*Math.cos(i.yaw)-(e-i.x)*Math.sin(i.yaw))/(2*i.halfDepth)}function vh(i,t){return t<0||t>1?0:i.type==="ramp"?t*i.height:i.type==="bump"?i.height*Math.sin(t*Math.PI)**2:i.type==="cover"?i.height*Math.min(1,10*t,10*(1-t)):0}function o0(i,t){if(t===1||t===2)return 1/0;for(const e of us(i))if(!(e.type!=="bump"||e.station<i||e.station>i+72)&&(t===0&&e.lane<0||t===3&&e.lane>0))return e.station-i;return 1/0}function lc(i,t){for(const e of us(i))if(!(Math.abs(i-e.station)>4||e.type!=="bump"||!jo(e,i,t)))return vh(e,_r(e,i,t));return 0}const qt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ve=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Hn=i=>5-2.55*Math.sin(i/61)+1.25*Math.cos(i/30)-.6*Math.sin(i/24),He=i=>-2.55/61*Math.cos(i/61)-1.25/30*Math.sin(i/30)-.025*Math.cos(i/24),Gd={id:"bosphorus-01",maxSpeed:25,push:5.1,drag:.0056,grip:1,brake:6.9},hc=9.81,c0=.72,l0=.31;class gf{constructor(t=Gd){this.gear=t}gear;speed=0;maxSpeed=0;distance=0;x=1.75;vx=0;steer=0;drive=0;brake=0;phase=0;elapsed=0;combo=0;bestCombo=0;near=0;coins=0;bonus=0;lastPass=-10;height=0;airborne=!1;prepare=0;landing=0;landForce=0;landings=0;tilt=He(0);tuck=0;sway=0;acceleration=0;edgeHit=!1;edgeVelocity=0;edgeSide=0;rubbing=0;stumble=0;stumbleSide=0;jumps=0;jumpChain=0;jumpPower=0;brace;approach=0;takeoff=0;descending=0;departure=0;flightSlope=0;deckSpeed(t){const e=this.vx+Oo(this.distance)*this.speed;return Math.max(0,this.speed*Math.cos(t.yaw)-e*Math.sin(t.yaw))*t.height/(2*t.halfDepth)}fallSource;rainGrip=0;aero=0;wet=0;inWater=!1;bump=0;kick=0;bend=0;lean=0;lift=0;rampAir=!1;flightTime=0;rampCount=0;rampPoints=0;cue;get deckUnderfoot(){return this.current}current;deck={};contactId=NaN;rampId=NaN;slipTime=0;exit=0;precise=!1;takeoffX=0;airTurn=0;notice="";detail="";noticeUntil=0;travelPoints=0;activeLine=0;cleanTime=0;recoverTime=0;recoverDuration=0;strength=0;cleared=0;cooldown=0;worldY=Hn(0);vertical=0;charge=0;impact=0;jumpHeld=!1;moving=!1;get score(){return Math.floor(this.travelPoints)+this.bonus}get air(){return this.airborne?qt(this.height/.45):0}get charging(){return this.charge>0}get power(){return this.charge/c0}get canJump(){return!this.airborne&&!this.charging&&!this.cooldown&&this.stumble<.12}cancelCharge(){this.prepare=this.charge=0,this.jumpHeld=!1}notify(t,e,n=1.45){this.notice=t,this.detail=e,this.noticeUntil=this.elapsed+n}stagger(t,e){this.strength=this.stumble=t,this.stumbleSide=e,this.recoverTime=this.recoverDuration=.27+.7*t,this.speed*=1-.61*t,this.drive*=.15,this.vx=e*(.65+1.3*t),this.cancelCharge(),this.cleared=this.combo=this.jumpChain=this.cleanTime=0}clearObstacle(t){this.airborne&&!this.cleared&&(this.cleared=t?100:50)}finishJump(){if(this.rampAir){this.rampAir=!1;const e=this.speed*He(this.distance)-this.vertical,n=Math.abs(this.x-le(this.distance)-this.takeoffX-this.departure*this.flightTime);if(this.stumble>0||e>7.7||n>1.65||this.airTurn>.72&&Math.abs(this.departure)<.8){e>7.8&&this.airTurn>.42||n>3.6?this.fallSource="landing":this.stagger(.65,this.vx>0?-1:1);return}const r=n<.55&&this.airTurn<.22&&e<7.5,a=Math.round(this.flightTime*pe.airPerSecond),o=pe.rampClear+a+(r?pe.perfectLanding:0);this.rampCount++,this.rampPoints+=o,this.jumps++,this.chain(),this.coins+=r?8:5,this.bonus+=o,this.notify((r?"KUSURSUZ İNİŞ":"RAMPA")+" +"+o,"HAVADA "+this.flightTime.toFixed(2).replace(".",",")+" sn  ·  +"+a,1.9),this.cleared=0;return}if(!this.cleared){this.jumpChain=0;return}this.jumps++,this.jumpChain++,this.chain(),this.bestCombo=Math.max(this.bestCombo,this.jumpChain);const t=Math.min(5,this.jumpChain-1)*25;this.bonus+=this.cleared+t,this.coins+=this.cleared/25,this.notify((this.cleared===100?"KUSURSUZ ZIPLAMA":"ZIPLAMA")+" +"+this.cleared,t?"KOMBO ×"+this.jumpChain+"  +"+t:"+"+this.cleared/25+" altın"),this.cleared=0}launch(t,e){this.airborne=!0,this.flightTime=this.airTurn=0,this.takeoffX=this.x-le(this.distance),this.worldY=Hn(this.distance)+this.height,this.departure=this.vx,this.flightSlope=Oo(this.distance),e&&(t=Math.min(pe.maxLaunch,t),this.takeoff=qt(t/pe.maxLaunch)),this.vertical=t+this.speed*He(this.distance),this.rampAir=!!e&&this.rampId!==e.id&&this.speed>=pe.minRampSpeed,this.rampAir&&(this.rampId=e.id),this.current=void 0}jump(t,e,n){this.cooldown=Math.max(0,this.cooldown-t),this.impact=Math.max(0,this.impact-t);const s=1-this.impact/l0;if(this.landing=this.impact>0?Math.sin(Math.PI*Math.sqrt(s)):0,n&&this.charging&&this.cancelCharge(),e&&!n&&(this.charging||!this.jumpHeld&&this.canJump))this.charge=Math.min(c0,this.charge+t),this.prepare=ve(this.prepare,.28+.72*Math.sqrt(this.power),24,t);else if(!e&&this.charging){this.jumpPower=this.power,this.cancelCharge();const r=this.current?.type==="ramp"?this.current:void 0,a=1.78+1.63*Math.sqrt(this.jumpPower);if(r&&_r(r,this.distance,this.x)>.76){const o=qt((_r(r,this.distance,this.x)-.76)/.18);this.launch(this.deckSpeed(r)+a*(.48+.29*o),r)}else this.launch(a)}this.jumpHeld=e}step(t,e){const{gear:n}=this;this.cue=void 0,this.bump=ve(this.bump,0,6,t),this.kick=ve(this.kick,0,12,t),this.wet=Math.max(.78*this.rainGrip,this.wet-t/pe.waterHold),this.brace&&(this.brace.hold?this.brace.hold=Math.max(0,this.brace.hold-t):this.brace.amount=Math.max(0,this.brace.amount-t*1.7),this.brace.amount||(this.brace=void 0)),this.elapsed+=t,this.cleanTime+=t,this.recoverTime=Math.max(0,this.recoverTime-t),this.stumble=this.recoverTime?this.strength*Math.sin(Math.PI*.5*this.recoverTime/this.recoverDuration):0,this.jump(t,!!e.jump,e.brake),this.rubbing*e.turn<.28&&(this.rubbing=0);const s=this.speed/n.maxSpeed,r=!this.airborne&&!this.charge&&!this.rubbing,a=qt(e.turn,-1,1)*qt(this.speed/2)*(1-.81*this.stumble);this.steer=ve(this.steer,a,this.airborne?3:14-5*s,t);const o=+(!this.airborne&&e.brake);this.brake=ve(this.brake,o,o?9:12,t),this.drive=ve(this.drive,+(e.push&&r&&!e.brake)*(1-this.landing*.68)*(1-this.stumble),r?8:17,t),this.tuck=ve(this.tuck,qt(-this.tilt*14)*qt(this.speed/14)*(1-this.brake),4,t);const c=qt((this.speed-12)/8)*qt(1-1.55*Math.abs(this.steer))*(1-this.brake)*(1-this.stumble)*(1-this.air)*(1-this.prepare)*(1-this.landing);this.aero=ve(this.aero,qt(c),c>this.aero?3.4:8,t);const l=.61+.095*this.aero+.7*Math.sqrt(s)+.48*Math.max(0,this.tilt);this.phase=(this.phase+Math.PI*2*l*this.drive*t)%(2*Math.PI),(e.push||this.speed>0)&&(this.moving=!0);const h=1/Math.sqrt(1+this.tilt*this.tilt),f=hc*h,u=1-.33*Math.cos(2*(this.phase-.24)),d=n.push*this.drive*u*qt(1-.79*s*s)*(1-.15*Math.abs(this.steer)),p=n.drag*this.speed*this.speed*(1-.17*this.tuck-.071*this.aero*(1-this.tuck)),x=.028*f+.39*this.steer*this.steer,m=n.brake*h*this.brake*(.81+.19*qt(this.speed/6))*(1-this.wet*(1-pe.wetBrakes)),g=this.airborne?-p:((this.rubbing?-6.4:d*(1-this.brake))-f*this.tilt-m-x)*h-p,M=this.speed;this.speed=this.moving?qt(M+t*g,0,n.maxSpeed):0,this.speed===0&&(e.brake||this.rubbing)&&(this.moving=!1),this.acceleration=ve(this.acceleration,(this.speed-M)/t,8,t);const _=this.airborne&&this.rampAir,v=1-this.wet*(1-pe.wetGrip),E=kd(this.distance)*this.speed*this.speed;this.bend=ve(this.bend,E,6,t),this.lean=qt(this.steer+this.bend*.24,-1,1);const w=-Math.sign(this.bend)*Math.max(0,Math.abs(this.bend)-.63*v)*pe.curveSlip[Li(this.distance).level],A=this.steer*n.grip*(3.94+s*1.22)*qt(this.speed/3)+w,y=this.airborne?.45:(10.8-4.7*s)*v*v,S=(this.airborne?1.1:(23-9*s)*v)*t;this.vx+=_?qt(e.turn,-1,1)*S:qt((A-this.vx)*y*t,-S,S),this.speed===0&&!this.airborne&&(this.vx=ve(this.vx,0,14,t));const N=(.153-.096*s)*this.drive*(1-.54*Math.abs(this.steer))*Math.cos(this.phase-.09),C=ve(this.sway,this.airborne?this.sway:N,20,t);this.x+=this.vx*t+C-this.sway,this.sway=C;const I=t*(M+this.speed)*.5,D=this.distance;this.distance+=I,this.x+=_?I*this.flightSlope:le(this.distance)-le(D),this.brace&&(this.brace.box.z+=I+(this.brace.box.vz??0)*t,this.brace.box.x+=(this.brace.box.vx??0)*t),this.activeLine=ve(this.activeLine,qt(Math.abs(this.vx)/2.2),1.6,t),this.travelPoints+=I*(.24+.42*this.activeLine+.34*qt(this.combo/3))*(1-this.stumble),this.tilt=He(this.distance),this.terrain(D,t),this.airborne?(this.flightTime+=t,this.airTurn+=Math.abs(e.turn)*t,this.worldY+=this.vertical*t-.5*hc*t*t,this.vertical-=hc*t,this.height=this.worldY-Hn(this.distance),this.descending=this.vertical<He(this.distance)*this.speed?qt(1-this.height/.85):0,this.height<=this.lift&&(this.height=this.lift,this.airborne=!1,this.takeoff=this.descending=0,this.landForce=qt((this.speed*this.tilt-this.vertical)/6,.24,1),this.impact=l0,this.cooldown=.43,this.landings++,this.finishJump())):this.height=this.lift;const U=le(this.distance),z=Fi(this.distance)-.32;this.edgeHit=Math.abs(this.x-U)>=z,this.edgeHit&&(this.edgeSide=Math.sign(this.x-U),this.edgeVelocity=this.vx,this.x=U+this.edgeSide*z,this.vx=0),this.maxSpeed=Math.max(this.speed,this.maxSpeed),this.elapsed-this.lastPass>4&&(this.combo=0)}terrain(t,e){this.lift=0,this.approach=0,this.inWater=!1,this.exit&&(this.airborne?this.distance>=this.exit&&(this.clearObstacle(this.precise),this.exit=0):this.exit=0);const n=this.current;this.current=void 0;for(const s of us(this.distance)){if(s.type==="ramp"&&!this.airborne&&this.speed>1){const c=s.station-this.distance-s.halfDepth;c>0&&c<10&&Math.abs(this.x-le(this.distance)-s.x+le(s.station))<s.halfWidth+.24&&(this.approach=.72*qt(1-c/Math.max(3,this.speed*.51)))}if(s.type==="debris"||Math.abs(this.distance-s.station)>5||!jo(s,this.distance,this.x))continue;const r=_r(s,this.distance,this.x),a=vh(s,r);if(this.airborne){this.lift=a,(s.type==="hole"||s.type==="bump"||s.type==="cover"&&s.variant!==0)&&t<s.station&&this.distance>=s.station&&this.height>Math.max(a,0)+.04&&(this.precise=this.height>.34&&Math.abs(this.x-s.x)<s.halfWidth*.62,this.exit=s.station+s.halfDepth+.08);break}this.lift=a;const o=this.contactId!==s.id;this.contactId=s.id,s.type==="ramp"?(this.current=n?.id===s.id?n:Object.assign(this.deck,s),this.approach=.74+.26*Math.sin(r*Math.PI),this.tilt+=this.deckSpeed(s)/Math.max(.1,this.speed)):s.type==="puddle"?(this.wet=1,this.inWater=!0,o&&(this.cue="splash"),this.slipTime+=Math.abs(this.steer)*e,this.speed>16&&this.slipTime>.11&&!this.stumble&&(this.stagger(.43,Math.sign(this.vx)||1),this.slipTime=0)):s.type==="bump"?(o&&(this.cue="bump",this.kick=qt(this.speed/24)),this.bump=qt(a/s.height)*.77,this.speed>pe.bumpSpeed&&r>.32&&r<.75&&(this.height=a,this.cancelCharge(),this.launch(.55+.085*(this.speed-pe.bumpSpeed)),Math.abs(this.steer)>.65&&this.speed>16&&this.stagger(.47,Math.sign(this.steer)))):s.type==="cover"&&o?(this.cue="metal",this.kick=s.variant?.62:.22,this.bump=s.variant?.46:.18,s.variant&&this.speed>9&&this.stagger(.22+.12*s.variant,Math.sign(this.steer)||1)):s.type==="hole"&&(this.lift=-s.height*.68*Math.sin(Math.PI*r),o&&(this.cue="hole",this.kick=.33+.33*s.variant,this.bump=this.kick,s.variant===2&&this.speed>=15.5?this.fallSource="hole":s.variant>0?this.stagger(.26+.17*s.variant,this.x>s.x?1:-1):this.speed*=.94));break}if(this.inWater||(this.slipTime=0),!this.airborne&&n?.type==="ramp"&&this.current!==n){const s=_r(n,this.distance,this.x)>.97,r=s?this.deckSpeed(n):0;this.height>.025&&(this.cancelCharge(),this.launch(r,s?n:void 0))}}chain(){this.combo++,this.lastPass=this.elapsed,this.bestCombo=Math.max(this.bestCombo,this.combo)}reward(t){let e=0;const n=this.cleanTime>2&&Math.abs(this.vx)>1.25&&this.speed>11;for(let s=0;s<t;++s){this.near++,this.chain();const r=Math.min(10,this.combo)*(this.speed>15?5:3);e+=r,this.bonus+=r*10}return n&&(this.bonus+=35),this.notify("YAKIN GEÇİŞ ×"+this.combo+(n?" +35":""),"+"+e+" altın"),this.coins+=e,e}}const h0=(i,t)=>le(i)+(t-1.5)*Ua(i);function Tn(i,t,e,n,s,r,a,o,c,l,h,f){return{type:i,width:t,length:e,height:n,wheel:s,pace:r,acceleration:a,braking:o,changes:c,turn:l,headway:h,idle:f}}const Sn=[Tn("sedan",1.84,4.58,1.46,.32,1,2.1,5.4,1,1,1,38),Tn("suv",1.96,4.78,1.76,.37,.96,2.02,5.2,.91,1.06,1.02,34),Tn("van",2.08,5.72,2.45,.38,.87,1.81,4.95,.78,1.15,1.08,31),Tn("truck",2.42,8.38,3.58,.47,.77,1.29,4.2,.54,1.25,1.17,24),Tn("taxi",1.78,4.49,1.57,.31,1.05,2.45,5.6,1.24,.93,.96,42),Tn("bus",2.46,10.68,3.26,.48,.73,1.17,4.05,.42,1.38,1.22,22),Tn("dolmus",1.99,5.26,2.18,.35,.94,1.95,5.1,1.09,1.03,1.03,36),Tn("minibus",2.17,6.72,2.8,.41,.85,1.68,4.6,.72,1.19,1.12,29),Tn("motorcycle",.79,2.12,1.66,.3,1.18,3.36,6.15,1.52,.79,.86,58),Tn("cargo",1.88,4.55,1.96,.33,.93,1.98,5.05,.95,1.05,1.04,33),Tn("fastback",1.89,4.86,1.39,.34,1.09,2.63,5.94,1.12,.91,.95,45),Tn("crossover",1.83,4.31,1.62,.345,1.01,2.19,5.35,1.04,.98,.99,40),Tn("delivery",2.12,6.04,2.67,.39,.89,1.75,4.75,.81,1.13,1.1,30)],Hd=[[0,0,0,0,1,1,4,4,8,8,10,10,10,11,11,9],[0,0,0,1,1,2,4,4,6,8,9,10,10,11,11,12],[0,0,1,2,3,4,4,5,6,7,8,9,10,11,12,0],[0,1,2,3,4,5,5,6,6,7,7,8,9,11,12,12]],Wd={4:16760329,5:15576087,6:16763192,7:3045535,12:15263967},Xd={side:.42,end:.6},qd={side:.33,end:.43},ul=i=>Math.abs(i)<5?Xd:qd,_s={calm:{pace:.94,headway:1.2,decision:1.35,changes:.52,signal:1.52,turn:3.7,horn:.23,flash:.26,patience:4.2},normal:{pace:1,headway:1,decision:1,changes:1,signal:1.26,turn:3.2,horn:.5,flash:.57,patience:3.1},fast:{pace:1.21,headway:.92,decision:.86,changes:1.12,signal:1.08,turn:2.8,horn:.87,flash:.89,patience:1.9},weaver:{pace:1.09,headway:.96,decision:.67,changes:1.65,signal:1.05,turn:2.9,horn:.73,flash:.74,patience:2.3},slow:{pace:.79,headway:1.14,decision:1.53,changes:.38,signal:1.61,turn:3.9,horn:.18,flash:.12,patience:5.6}},uc=[15001059,3293784,11120818,4348780,14606300,8134693,4211783,14209477,8421239,1975598,4280652,12482612],fc=[13.4,11.7,10.6,9.5],js=252,dc=-45,_h=52;function u0(i){const t=hl(i);return t<0?0:1<<t}function Va(i){return u0(i-6)|u0(i+34)}class Yd{id=0;driver="normal";active=!1;kind=0;color=0;lane=0;target=0;turn=0;turnLength=0;indicator=0;signalTime=0;advance=0;decision=0;impeded=!1;phase=0;widthScale=1;bias=0;wander=0;frequency=0;headway=1;x=0;vx=0;ahead=0;yaw=0;speed=0;cruise=0;nextSpeed=0;brakeLight=0;bumpUntil=-1/0;inPath=!1;wait=0;cooldown=0;highBeam=0;clearance=1/0;passState="behind";soundDelay=0;box={id:0,x:0,z:0,halfWidth:0,halfDepth:0,height:0,yaw:0,speed:0,vx:0,vz:0};writeBox(){const t=this.box;return t.id=this.id,t.x=this.x,t.z=-this.ahead,t.halfWidth=this.width/2,t.halfDepth=this.halfLength,t.height=Sn[this.kind].height,t.yaw=this.yaw,t.speed=this.speed,t.vx=this.vx,t.vz=-this.speed,t}get halfLength(){return Sn[this.kind].length*.5}get width(){return Sn[this.kind].width*this.widthScale}get mask(){return 1<<this.lane|1<<this.target}get braking(){return this.brakeLight>0}get headlights(){return this.highBeam>.34||this.highBeam>0&&this.highBeam<.18}get flashing(){return this.indicator&&this.signalTime%.7<.39?this.indicator:0}occupies(t){return this.lane===t||this.target===t}position(t){const e=this.turn*this.turn*(3-2*this.turn),n=Ua(t),s=this.bias+this.wander*(.76*Math.sin(this.phase)+.24*Math.sin(this.phase*1.91)),r=s+.43*ti((t-110)/210,0,1)*s*(1-s*s),a=(n-this.width)*.5-.2;return le(t)+n*(this.lane-1.5+e*(this.target-this.lane))+a*r}}const ti=(i,t,e)=>Math.min(e,Math.max(t,i)),f0=i=>3.2+1.12*i;class jd{wet=0;cars=Array.from({length:_h},()=>new Yd);distance=0;playerX=1.75;seed=1;lastId=0;refill=0;hornLock=0;flashLock=0;escapeLock=0;gaps=[0,0,0,0];writeBoxes(t){let e=0;for(const n of this.cars)n.active&&(t[e++]=n.writeBox());return t.length=e,t}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}spacing(t,e=14){const n=Li(t),s=n.level>=3?1+.24*Math.sin(t/109):1,r=n.level?ti(1.1-.009*e,.87,1.12):1;return Math.max(16,n.trafficGap*r*s*(.79+.42*this.random()))}spawn(t,e,n,s){const r=this.distance+e;if(oc(r,t)<58||hl(r-6)===t)return;let a=Va(r)|1<<t;for(const g of this.cars)if(!(!g.active||Math.abs(g.ahead-e)>16)&&(a|=g.mask,a===15||Math.abs(g.ahead-e)<(r<250?3:1.4)))return;const o=this.cars.find(g=>!g.active);if(!o)return;const c=this.random(),l=Hd[t];o.kind=n??(r<252?c<.48?0:c<.78||t===0?1:c<.94||t===1?2:3:l[Math.floor(c*l.length)]);const h=Sn[o.kind];o.color=s??Wd[o.kind]??(o.kind===2&&this.random()<.7?uc[0]:uc[Math.floor(this.random()*uc.length)]),o.active=!0,o.id=++this.lastId,o.lane=o.target=t,o.ahead=e;const f=Li(r),u=this.random(),d=h.changes>.9;o.driver=u<.21?"calm":u<.6?"normal":u<.78&&d?"fast":u<.91&&d?"weaver":"slow";const p=_s[o.driver],x=(fc[t]+this.random()*2.7-1.35)*Sn[o.kind].pace*p.pace;o.cruise=ti(11.5+(x-11.5)*f.speedSpread,6.2,18),o.speed=o.nextSpeed=o.cruise,o.decision=(.6+this.random())*p.decision*f.decisionTime,o.phase=this.random()*Math.PI*2,o.widthScale=1+(this.random()-.5)*(h.width>2.3?.05:.1);const m=this.random()*2-1;o.bias=Math.sign(m)*(.12+Math.abs(m)*.44),o.wander=.31+this.random()*.13,o.frequency=.038+this.random()*.046,o.headway=h.headway*p.headway*(.96+this.random()*.08),o.turn=o.indicator=o.signalTime=o.advance=o.soundDelay=0,o.x=o.position(r),o.yaw=-Math.atan(o.position(r+1)-o.x),o.vx=-Math.tan(o.yaw)*o.speed,o.passState=e>o.halfLength+.5?"ahead":"behind",o.impeded=o.inPath=!1,o.brakeLight=o.wait=o.cooldown=o.highBeam=0,o.bumpUntil=-1/0,o.clearance=1/0}reset(){for(const t of this.cars)t.active=!1;this.seed=1794,this.distance=this.refill=this.hornLock=this.flashLock=this.escapeLock=0,this.playerX=1.75,this.spawn(1,12,0,14934749),this.spawn(3,18,1,3953516),this.spawn(0,27,4),this.spawn(3,68,5),this.spawn(1,95,1,4475216),this.spawn(2,81,0,11611445),this.spawn(0,118,8,2507860),this.spawn(3,144,3,14343385);for(let t=0;t<4;t++){let e=[118,95,81,144][t];for(;(e+=this.spacing(e))<js;)this.spawn(t,e);this.gaps[t]=this.spacing(js),this.spawn(t,[-40,-33,-26,-45][t])}}canMerge(t,e,n,s,r){if(e<0||e>3||oc(n,e)<112||hl(n-6)===e)return!1;const o=t.lane!==t.target?0:_s[t.driver].signal+.25,c=t.ahead>0?s-t.speed:t.speed-s,l=Math.abs(t.ahead)-t.halfLength;if(l<10||Math.abs(this.playerX-h0(this.distance,e))<2.33&&l<9+(o+1.35)*Math.max(0,c))return!1;const h=o+_s[t.driver].turn*Sn[t.kind].turn*.5;let f=t.mask|1<<e|Va(n),u=t.mask|1<<e|Va(n+t.speed*h);const d=r?.64:.87-Li(this.distance).level*.055;for(const p of this.cars){if(!p.active||p===t)continue;const x=p.ahead-t.ahead;if(Math.abs(x)<11&&(f|=p.mask),Math.abs(x+(p.speed-t.speed)*h)<11&&(u|=p.mask),f===15||u===15)return!1;if(!p.occupies(e))continue;const m=Math.abs(p.ahead-t.ahead)-p.halfLength-t.halfLength,g=p.ahead>t.ahead?t.speed-p.speed:p.speed-t.speed;if(m<Math.max(6.5,d*f0(Math.max(t.speed,p.speed)))+Math.max(0,g)*(o+1.65))return!1}return!0}chooseLane(t,e,n,s,r,a){const o=s<95;if(t.target!==t.lane||Math.abs(t.ahead)<16||t.decision>0)return;const c=_s[t.driver];t.decision=o?.35:(.68+this.random()*.64)*a.decisionTime*c.decision;const l=Sn[t.kind];if(!o&&(t.speed<3||!r&&this.random()>a.changeChance*c.changes*l.changes))return;let h=o?t.lane===0?1:-1:r||this.random()<.36?-1:1;if(!this.canMerge(t,t.lane+h,e,n,o)){if(o||!this.canMerge(t,t.lane-h,e,n,!1))return;h=-h}t.target+=h,t.advance=c.signal+this.random()*.25,t.signalTime=0,t.indicator=h;const f=c.turn*l.turn+this.random()*.35,u=s-t.halfLength-4-t.advance*(t.speed+1.5);t.turnLength=ti(t.speed*f,20,Math.max(20,u))}respond(t,e,n,s,r,a){const o=_s[t.driver],c=Math.abs(r)<t.width*.5+.31;if(c&&!t.inPath&&s<5.5&&n>2&&t.cooldown<=0&&this.hornLock<=0&&Je(t.id,31)<o.horn&&(a.horn={kind:t.kind,pan:ti(-r/(1.2+s*.3),-1,1),gain:ti(1-s/10,.4,1),relative:t.speed-n},this.hornLock=3,t.cooldown=10),t.inPath=c,!c||n>t.cruise-2.2||this.distance<3){t.wait=0;return}const l=t.wait;t.wait+=e,l<o.patience&&t.wait>=o.patience&&t.cooldown<=0&&this.flashLock<=0&&Je(t.id,32)<o.flash&&(t.highBeam=.52,t.cooldown=13,this.flashLock=5,a.flash=!0)}plan(t,e,n,s,r){const a=this.distance+t.ahead,o=oc(a,t.lane);t.highBeam=Math.max(0,t.highBeam-e),t.cooldown=Math.max(0,t.cooldown-e),t.advance>0&&t.advance<=e&&!this.canMerge(t,t.target,a,n,o<95)&&(t.target=t.lane,t.advance=t.indicator=t.signalTime=0,t.decision=1);let c=1/0,l=t.cruise,h=t.mask|Va(a),f=1/0;for(const N of this.cars){if(!N.active||N.ahead<=t.ahead)continue;const C=N.ahead-t.ahead-t.halfLength-N.halfLength;C<10+Math.max(0,t.speed-N.speed)*2&&(h|=N.mask,f=Math.min(f,N.speed+(C-5.5)*.64)),N.mask&t.mask&&C<c&&(c=C,l=N.speed)}const u=ul(t.speed-n),d=-t.ahead-t.halfLength-u.end;if(d>=0&&d<Math.min(c,36)){const N=this.playerX-t.position(this.distance);(Math.abs(N)<t.width*.5+.84||Math.abs(this.playerX-h0(this.distance,t.target))<t.width*.5+.86)&&(c=d,l=n),d<19?this.respond(t,e,n,d,N,r):(t.inPath=!1,t.wait=0)}else t.inPath=!1,t.wait=0;t.decision-=e,o<95&&t.lane===t.target&&(t.indicator===0&&(t.decision=0),t.indicator=t.lane===0?1:-1);const p=Math.max(5.5,f0(t.speed)*t.headway*(1-s.level*.086))*(1+.15*this.wet),x=t.cruise*(1+.036*Math.sin(t.phase*.61))*(1-.08*this.wet),m=c<p+9&&l<x-.7;m&&!t.impeded&&s.level>=1&&(t.decision=0),t.impeded=m,this.chooseLane(t,a,n,o,m,s);const g=o-24-t.halfLength;t.lane===t.target&&g<c&&(c=g,l=0);const M=h===15?Math.max(0,f):1/0;let _=o0(a,t.lane);t.target!==t.lane&&(_=Math.min(_,o0(a,t.target))),_<5&&(t.bumpUntil=a+_+t.halfLength+1.5);const v=5.8+3*(_s[t.driver].pace-1),E=a<=t.bumpUntil?v:Math.sqrt(v*v+5.5*Math.max(0,_-t.halfLength-4)),w=Math.min(x,M,E,Math.max(0,l+(c-p)*.64)),A=Sn[t.kind],y=ti((w-t.speed)*1.6,-A.braking*(1-.12*this.wet),A.acceleration);t.nextSpeed=Math.min(t.speed+e*y,l+Math.max(0,c-.35)/e);const S=(t.speed-t.nextSpeed)/e;t.brakeLight=t.nextSpeed<.2&&c<7?.73:ti((S-.28)/2.4,0,1)}replenish(t){const e=Math.min(36,Li(this.distance).trafficGap*.83);for(let n=0;n<4;n++){let s=0,r=0;for(const a of this.cars)!a.active||!a.occupies(n)||(s=Math.max(a.ahead,s),r=Math.min(a.ahead,r));t>fc[n]*.68&&js-s>this.gaps[n]*(1-.008*Math.max(0,t-16))&&(this.spawn(n,js),this.gaps[n]=this.spacing(this.distance+js,t)),t<fc[n]+1&&r-dc>e&&this.spawn(n,dc)}}update(t,e,n,s,r){const a={crash:!1,near:0,pass:0};if(t<=0)return a;this.hornLock=Math.max(0,this.hornLock-t),this.flashLock=Math.max(0,this.flashLock-t),this.escapeLock=Math.max(0,this.escapeLock-t);const o=e-this.distance,c=Li(e);this.playerX=n;for(const l of this.cars)l.active&&this.plan(l,t,s,c,a);this.distance=e;for(const l of this.cars){if(!l.active)continue;const h=l.ahead;if(l.speed=l.nextSpeed,l.ahead+=l.speed*t-o,l.ahead>js+6||l.ahead<dc-1){l.active=!1;continue}l.advance>0?l.advance-=t:l.target!==l.lane&&(l.turn=Math.min(1,l.turn+l.speed*t/l.turnLength),l.turn>=1&&(l.lane=l.target,l.turn=l.indicator=l.signalTime=0,l.decision=Math.max(l.decision,1.6*_s[l.driver].decision)));const f=l.x;if(l.phase+=l.speed*t*l.frequency,l.x=l.position(e+l.ahead),l.vx=(l.x-f)/t,l.speed>.03&&(l.yaw=-Math.atan2(l.x-f,l.speed*t)),l.indicator!==0&&(l.signalTime+=t),l.soundDelay-=t,Math.abs(l.ahead)>l.halfLength+2)continue;const u=n-l.x,d=Math.cos(l.yaw),p=Math.sin(l.yaw),x=ul(s-l.speed),m=Math.abs(u*d-l.ahead*p)-l.width/2-x.side;if(Math.abs(u*p+l.ahead*d)<l.halfLength+x.end&&(m<0&&!a.contact&&(a.crash=!0,a.contact={...l.writeBox()}),l.clearance=Math.min(l.clearance,m)),h>0!=l.ahead>0&&l.soundDelay<=0){const M=ti(1-m/4.2,0,1)*ti(Math.abs(l.speed-s)/10,0,1);M>Math.abs(a.pass)&&(a.pass=u>0?-M:M),l.soundDelay=3}const g=l.halfLength+.67;if(l.ahead>g)l.passState==="behind"&&(l.passState="ahead"),l.clearance=1/0;else if(l.passState==="ahead"&&h>=-g&&l.ahead<-g){if(s>7&&s>l.speed+1.2&&l.clearance>0&&l.clearance<.52&&(a.near++,!this.escapeLock&&s>13&&s-l.speed>5&&l.clearance<.21)){const M=u*d-l.ahead*p>0?-1:1;a.escape=M*(1-2*l.clearance)*ti((s-l.speed)/11,.65,1),this.escapeLock=1.15}l.passState="completed"}}return a.crash&&(a.escape=void 0),this.refill-=t,this.refill<=0&&(this.refill=Math.max(.125,.32-c.level*.034-s*.002),this.replenish(s)),a}}const Zd={cone:.056,branch:.045,bottle:.038,can:.03,rock:.043,bark:.048,asphalt:.037};function pc(i,t,e,n,s=0,r=0){const a=(t==="curb"?i.edgeVelocity:i.vx)+fl(i),o=i.speed,c=o-r,l=Math.max(0,n*c-e*(a-s)),h=l/Math.max(.01,Math.hypot(c,a-s));let f;if(t==="curb")f=.019*o+(.057+.0042*o)*Math.abs(i.edgeVelocity);else if(t==="vehicle"||t==="parked"||t==="door"){if(f=.016*o+.008*Math.abs(c)+l*(.067+.018*h),Math.abs(n)<.48){const d=Math.max(0,l-1.25);f+=d*(.026+.0032*o)+Math.max(0,Math.abs(c)-6)*.022}(o<7.8||Math.abs(c)<3.2&&l<3.2)&&(f=Math.min(.49,f)),i.distance<120&&o<13&&(f*=.81),n<-.7&&(f*=.73)}else if(t==="cone"){const d=Math.abs(n);f=.02+o*(.013+.042*d**3)+.022*Math.abs(a)}else f=.04+o*(Zd[t]??.038)+Math.abs(a)*.021;const u=.86-.09*h+.047*Math.cos(i.phase*2)-.11*i.stumble;return{source:t,nx:e,nz:n,strength:qt(f,.19,1),fatal:f>=u,vx:a,speed:o}}const fl=i=>Oo(i.distance)*i.speed;class xf{key="";until=0;curbUntil=0;guidedUntil=0;resolve(t,e,n){let s;if(t.fallSource)return{source:t.fallSource,nx:-Math.sign(t.vx)*.24,nz:.97,strength:.9,fatal:!0,vx:t.vx+fl(t),speed:t.speed};if(e||n?.type==="parked"||n?.type==="door"){const a=e??n,o=n?.type==="door"&&!e,c=Math.cos(a.yaw),l=Math.sin(a.yaw),h=t.x-a.x,f=e?-e.z:n.station-t.distance,u=h*c-f*l,d=h*l+f*c,p=ul(t.speed-(e?.speed??0)),x=a.halfWidth+(e?p.side:o?.25:.42)-Math.abs(u),m=a.halfDepth+(e?p.end:o?.21:.6)-Math.abs(d),g=x<m,M=g?Math.sign(u)*c:Math.sign(d)*l,_=g?-Math.sign(u)*l:Math.sign(d)*c;s=pc(t,e?"vehicle":o?"door":"parked",M,_,e?.vx,e?.speed);const v=e?"car"+e.id:o?"door":"parked"+n.station,E=!!e&&g&&Math.abs(t.speed-e.speed)<2.2&&Math.abs(t.vx+fl(t)-e.vx)<1.85&&!t.airborne&&!t.stumble,w=v!==this.key||t.elapsed>=this.until;if(E&&(!w&&t.elapsed<this.guidedUntil||w&&(!this.guidedUntil||t.elapsed>this.guidedUntil+1)&&t.speed>7)){w&&(this.key=v,this.guidedUntil=t.elapsed+.66,this.until=t.elapsed+.69,t.brace={box:{...e},amount:1,hold:.36},t.speed*=.983),t.brace&&Object.assign(t.brace.box,e),t.x+=M*(Math.max(0,x)+.003),t.vx*M<0&&(t.vx=0);return}if(s.fatal&&(w||s.strength>.94))return s;if(g&&Math.abs(M)>.58?(t.x+=M*(Math.max(0,x)+.042),t.vx*M<0&&(t.vx=0)):_>0&&(t.speed=Math.min(t.speed,Math.max(0,(e?.speed??0)-.35)),t.distance=Math.max(0,t.distance-Math.min(.15,Math.max(0,g?x:m)))),!w)return;this.key=v,this.until=t.elapsed+.68,g||(t.x+=(h<0?-1:1)*.052),!o&&_>-.52&&!t.airborne&&Math.abs(t.speed-(e?.speed??0))<8&&Math.abs(s.speed-(e?.speed??0))<8&&(t.brace={amount:1,box:{x:a.x,z:e?e.z:t.distance-n.station,yaw:a.yaw,halfDepth:a.halfDepth,halfWidth:a.halfWidth,height:a.height,vx:e?.vx??0,vz:-(e?.speed??0)}})}else if(t.edgeHit){if(t.rubbing||t.elapsed<this.curbUntil){t.speed*=.992;return}if(s=pc(t,"curb",-t.edgeSide,0),s.fatal)return s;t.x-=t.edgeSide*.135,t.rubbing=t.edgeSide,this.curbUntil=t.elapsed+.53}else if(n){const a=n.type==="cone",o=a?qt((t.x-n.x)/.28,-.98,.98):qt((t.x-n.x)*2,-.62,.62);if(s=pc(t,n.type,o,Math.sqrt(1-o*o)),s.fatal)return s;if(a&&s.strength<.37)return t.speed*=.956,t.bump=.24,s}else return;const r=Math.abs(s.nx)>.3?Math.sign(s.nx):t.x<(e?.x??n?.x??t.x)?-1:1;return t.stagger(s.strength,r),s}}const vf="traffic-skater.profile.v1";function $d(){const i={settings:{control:"touch",sensitivity:100,deadZone:3,calibration:0,quality:"medium",fps:60,sound:!0,blood:!0,camera:"tps",dev:!1,shake:!0,dynamicFov:!0,sky:"auto",time:"auto",haptics:!0,intensity:65,motionBlur:!0,replay:!0},coins:0,record:0,topSpeed:0,bestScore:0,inventory:{equipped:"bosphorus-01",skates:{"bosphorus-01":{}},outfit:"sunset",character:"01"}};try{const t=JSON.parse(localStorage.getItem(vf)||"{}");return{...i,...t,settings:{...i.settings,...t.settings}}}catch{return i}}function Oa(i){try{localStorage.setItem(vf,JSON.stringify(i))}catch{console.warn("Kayıt için depolama alanı kullanılamıyor.")}}const d0={sun:{clouds:.04,rain:0,wind:1.3},cloud:{clouds:.91,rain:0,wind:3.8},rain:{clouds:1,rain:1,wind:5.1}},p0=["sun","cloud","rain","cloud","sun","rain","cloud","sun"];class Kd{clouds=0;wet=0;rain=0;night=0;wind=0;elapsed=0;first=!0;step(t,e,n=!1){this.elapsed+=t*(n?.22:1);const s=Math.floor(this.elapsed/49)%p0.length,r=d0[e.sky==="auto"?p0[s]:e.sky]??d0.sun,a=e.time==="auto"?+(s>=4&&s<=6):+(e.time==="night"),o=this.first?1e3:t;this.first=!1,this.clouds=ve(this.clouds,r.clouds,e.sky==="auto"?.19:1.36,o),this.rain=ve(this.rain,r.rain,e.sky==="auto"?.26:1.6,o),this.wet=ve(this.wet,r.rain,e.sky==="auto"?r.rain?.15:.06:.83,o),this.wind=ve(this.wind,r.wind*(.8+.2*Math.sin(this.elapsed*.75)),.7,o),this.night=ve(this.night,a,e.time==="auto"?.14:1.26,o)}}const Mh="183",Jd=0,m0=1,Qd=2,da=1,tp=2,aa=3,fs=0,wn=1,We=2,Oi=0,Sr=1,ya=2,g0=3,x0=4,ep=5,Ps=100,np=101,ip=102,sp=103,rp=104,ap=200,op=201,cp=202,lp=203,dl=204,pl=205,hp=206,up=207,fp=208,dp=209,pp=210,mp=211,gp=212,xp=213,vp=214,ml=0,gl=1,xl=2,Rr=3,vl=4,_l=5,Ml=6,yl=7,Zo=0,_p=1,Mp=2,di=0,_f=1,Mf=2,yf=3,bf=4,Sf=5,wf=6,Ef=7,v0="attached",yp="detached",Tf=300,Bs=301,Pr=302,mc=303,gc=304,$o=306,Vs=1e3,Ii=1001,Bo=1002,an=1003,bp=1004,Ga=1005,qe=1006,xc=1007,Ui=1008,Pn=1009,Af=1010,Cf=1011,ba=1012,yh=1013,xi=1014,In=1015,zi=1016,bh=1017,Sh=1018,Sa=1020,Rf=35902,Pf=35899,Lf=1021,Df=1022,Un=1023,Bi=1026,Us=1027,wh=1028,Eh=1029,Lr=1030,Th=1031,Ah=1033,Po=33776,Lo=33777,Do=33778,Io=33779,bl=35840,Sl=35841,wl=35842,El=35843,Tl=36196,Al=37492,Cl=37496,Rl=37488,Pl=37489,Ll=37490,Dl=37491,Il=37808,Ul=37809,Nl=37810,Fl=37811,Ol=37812,kl=37813,zl=37814,Bl=37815,Vl=37816,Gl=37817,Hl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,jl=36494,Zl=36495,$l=36283,Kl=36284,Jl=36285,Ql=36286,Sp=3200,Ko=0,wp=1,rs="",_n="srgb",Dr="srgb-linear",Vo="linear",de="srgb",Zs=7680,_0=519,Ep=512,Tp=513,Ap=514,Ch=515,Cp=516,Rp=517,Rh=518,Pp=519,M0=35044,en=35048,y0="300 es",fi=2e3,wa=2001;function Lp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dp(){const i=Ea("canvas");return i.style.display="block",i}const b0={};function S0(...i){const t="THREE."+i.shift();console.log(t,...i)}function If(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=If(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=If(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Go(...i){const t=i.join(" ");t in b0||(b0[t]=!0,Wt(...i))}function Ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Up={[ml]:gl,[xl]:Ml,[vl]:yl,[Rr]:_l,[gl]:ml,[Ml]:xl,[yl]:vl,[_l]:Rr};class Fr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let w0=1234567;const pa=Math.PI/180,Ta=180/Math.PI;function ms(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Ph(i,t){return(i%t+t)%t}function Np(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fp(i,t,e){return i!==t?(e-i)/(t-i):0}function ma(i,t,e){return(1-e)*i+e*t}function Op(i,t,e,n){return ma(i,t,1-Math.exp(-e*n))}function kp(i,t=1){return t-Math.abs(Ph(i,t*2)-t)}function zp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gp(i,t){return i+Math.random()*(t-i)}function Hp(i){return i*(.5-Math.random())}function Wp(i){i!==void 0&&(w0=i);let t=w0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xp(i){return i*pa}function qp(i){return i*Ta}function Yp(i){return(i&i-1)===0&&i!==0}function jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $p(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*h,o*l);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const be={DEG2RAD:pa,RAD2DEG:Ta,generateUUID:ms,clamp:ie,euclideanModulo:Ph,mapLinear:Np,inverseLerp:Fp,lerp:ma,damp:Op,pingpong:kp,smoothstep:zp,smootherstep:Bp,randInt:Vp,randFloat:Gp,randFloatSpread:Hp,seededRandom:Wp,degToRad:Xp,radToDeg:qp,isPowerOfTwo:Yp,ceilPowerOfTwo:jp,floorPowerOfTwo:Zp,setQuaternionFromProperEuler:$p,normalize:mn,denormalize:mr};class xt{constructor(t=0,e=0){xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||c!==u||l!==d||h!==p){let m=c*u+l*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),_=Math.sin(M);g=Math.sin(g*M)/_,o=Math.sin(o*M)/_,c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+x*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+x*o;const M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+c*d-l*u,t[e+1]=c*p+h*u+l*f-o*d,t[e+2]=l*p+h*d+o*u-c*f,t[e+3]=h*p-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(E0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(E0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vc.copy(this).projectOnVector(t),this.sub(vc)}reflect(t){return this.sub(vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vc=new P,E0=new nn;class Kt{constructor(t,e,n,s,r,a,o,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],M=s[1],_=s[4],v=s[7],E=s[2],w=s[5],A=s[8];return r[0]=a*x+o*M+c*E,r[3]=a*m+o*_+c*w,r[6]=a*g+o*v+c*A,r[1]=l*x+h*M+f*E,r[4]=l*m+h*_+f*w,r[7]=l*g+h*v+f*A,r[2]=u*x+d*M+p*E,r[5]=u*m+d*_+p*w,r[8]=u*g+d*v+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_c.makeScale(t,e)),this}rotate(t){return this.premultiply(_c.makeRotation(-t)),this}translate(t,e){return this.premultiply(_c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _c=new Kt,T0=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),A0=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){const i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Go("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Go("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:t,whitePoint:n,transfer:Vo,toXYZ:T0,fromXYZ:A0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:de,toXYZ:T0,fromXYZ:A0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}const oe=Kp();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $s;class Jp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=Ea("canvas")),$s.width=t.width,$s.height=t.height;const s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ea("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qp=0;class Lh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mc(s[a].image)):r.push(Mc(s[a]))}else r=Mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}let tm=0;const yc=new P;class on extends Fr{constructor(t=on.DEFAULT_IMAGE,e=on.DEFAULT_MAPPING,n=Ii,s=Ii,r=qe,a=Ui,o=Un,c=Pn,l=on.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ms(),this.name="",this.source=new Lh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Tf;on.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(d+1)/2,E=(g+1)/2,w=(h+u)/4,A=(f+x)/4,y=(p+m)/4;return _>v&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=A/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=y/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class em extends Fr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},r=new on(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends em{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uf extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nm extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jt{constructor(t,e,n,s,r,a,o,c,l,h,f,u,d,p,x,m){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,d,p,x,m)}set(t,e,n,s,r,a,o,c,l,h,f,u,d,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),a=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,d=c*f,p=l*h,x=l*f;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,d=c*f,p=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,d=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=p*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){const u=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,n){const s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Yi.crossVectors(n,An),Yi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Yi.crossVectors(n,An)),Yi.normalize(),Ha.crossVectors(An,Yi),s[0]=Yi.x,s[4]=Ha.x,s[8]=An.x,s[1]=Yi.y,s[5]=Ha.y,s[9]=An.y,s[2]=Yi.z,s[6]=Ha.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],_=n[7],v=n[11],E=n[15],w=s[0],A=s[4],y=s[8],S=s[12],N=s[1],C=s[5],I=s[9],D=s[13],U=s[2],z=s[6],O=s[10],V=s[14],et=s[3],K=s[7],lt=s[11],ht=s[15];return r[0]=a*w+o*N+c*U+l*et,r[4]=a*A+o*C+c*z+l*K,r[8]=a*y+o*I+c*O+l*lt,r[12]=a*S+o*D+c*V+l*ht,r[1]=h*w+f*N+u*U+d*et,r[5]=h*A+f*C+u*z+d*K,r[9]=h*y+f*I+u*O+d*lt,r[13]=h*S+f*D+u*V+d*ht,r[2]=p*w+x*N+m*U+g*et,r[6]=p*A+x*C+m*z+g*K,r[10]=p*y+x*I+m*O+g*lt,r[14]=p*S+x*D+m*V+g*ht,r[3]=M*w+_*N+v*U+E*et,r[7]=M*A+_*C+v*z+E*K,r[11]=M*y+_*I+v*O+E*lt,r[15]=M*S+_*D+v*V+E*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=c*d-l*u,_=o*d-l*f,v=o*u-c*f,E=a*d-l*h,w=a*u-c*h,A=a*f-o*h;return e*(x*M-m*_+g*v)-n*(p*M-m*E+g*w)+s*(p*_-x*E+g*A)-r*(p*v-x*w+m*A)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*o-n*a,_=e*c-s*a,v=e*l-r*a,E=n*c-s*o,w=n*l-r*o,A=s*l-r*c,y=h*x-f*p,S=h*m-u*p,N=h*g-d*p,C=f*m-u*x,I=f*g-d*x,D=u*g-d*m,U=M*D-_*I+v*C+E*N-w*S+A*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/U;return t[0]=(o*D-c*I+l*C)*z,t[1]=(s*I-n*D-r*C)*z,t[2]=(x*A-m*w+g*E)*z,t[3]=(u*w-f*A-d*E)*z,t[4]=(c*N-a*D-l*S)*z,t[5]=(e*D-s*N+r*S)*z,t[6]=(m*v-p*A-g*_)*z,t[7]=(h*A-u*v+d*_)*z,t[8]=(a*I-o*N+l*y)*z,t[9]=(n*N-e*I-r*y)*z,t[10]=(p*w-x*v+g*M)*z,t[11]=(f*v-h*w-d*M)*z,t[12]=(o*S-a*C-c*y)*z,t[13]=(e*C-n*S+s*y)*z,t[14]=(x*_-p*E-m*M)*z,t[15]=(h*E-f*_+u*M)*z,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,p=r*f,x=a*h,m=a*f,g=o*f,M=c*l,_=c*h,v=c*f,E=n.x,w=n.y,A=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+v)*E,s[2]=(p-_)*E,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(u+g))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(p+_)*A,s[9]=(m-M)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length();const o=Ks.set(s[4],s[5],s[6]).length(),c=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);const l=1/a,h=1/o,f=1/c;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,e.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=fi,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===fi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===wa)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fi,c=!1){const l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===fi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===wa)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ks=new P,$n=new jt,im=new P(0,0,0),sm=new P(1,1,1),Yi=new P,Ha=new P,An=new P,C0=new jt,R0=new nn;class Yn{constructor(t=0,e=0,n=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return C0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(C0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return R0.setFromEuler(this),this.setFromQuaternion(R0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Nf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rm=0;const P0=new P,Js=new nn,wi=new jt,Wa=new P,zr=new P,am=new P,om=new nn,L0=new P(1,0,0),D0=new P(0,1,0),I0=new P(0,0,1),U0={type:"added"},cm={type:"removed"},Qs={type:"childadded",child:null},bc={type:"childremoved",child:null};class Me extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new P,e=new Yn,n=new nn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Kt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(L0,t)}rotateY(t){return this.rotateOnAxis(D0,t)}rotateZ(t){return this.rotateOnAxis(I0,t)}translateOnAxis(t,e){return P0.copy(t).applyQuaternion(this.quaternion),this.position.add(P0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(L0,t)}translateY(t){return this.translateOnAxis(D0,t)}translateZ(t){return this.translateOnAxis(I0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(zr,Wa,this.up):wi.lookAt(Wa,zr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(wi),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(U0),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(U0),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,om,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Me.DEFAULT_UP=new P(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Wn extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lm={type:"move"};class Sc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Ph(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){const n=Ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return oe.workingToColorSpace(hn.copy(this),t),Math.round(ie(hn.r*255,0,255))*65536+Math.round(ie(hn.g*255,0,255))*256+Math.round(ie(hn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(hn.copy(this),e);const n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=_n){oe.workingToColorSpace(hn.copy(this),t);const e=hn.r,n=hn.g,s=hn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(Xa);const n=ma(ji.h,Xa.h,e),s=ma(ji.s,Xa.s,e),r=ma(ji.l,Xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Vt;Vt.NAMES=Ff;class Dh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new Dh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hm extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Kn=new P,Ei=new P,Ec=new P,Ti=new P,tr=new P,er=new P,N0=new P,Tc=new P,Ac=new P,Cc=new P,Rc=new Se,Pc=new Se,Lc=new Se;class ei{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Ei.subVectors(n,e),Ec.subVectors(t,e);const a=Kn.dot(Kn),o=Kn.dot(Ei),c=Kn.dot(Ec),l=Ei.dot(Ei),h=Ei.dot(Ec),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(a,Ti.y),c.addScaledVector(o,Ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rc.setScalar(0),Pc.setScalar(0),Lc.setScalar(0),Rc.fromBufferAttribute(t,e),Pc.fromBufferAttribute(t,n),Lc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rc,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Lc,r.z),a}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Ei.subVectors(t,e),Kn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Kn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;tr.subVectors(s,n),er.subVectors(r,n),Tc.subVectors(t,n);const c=tr.dot(Tc),l=er.dot(Tc);if(c<=0&&l<=0)return e.copy(n);Ac.subVectors(t,s);const h=tr.dot(Ac),f=er.dot(Ac);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(tr,a);Cc.subVectors(t,r);const d=tr.dot(Cc),p=er.dot(Cc);if(p>=0&&d<=p)return e.copy(r);const x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(er,o);const m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return N0.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(N0,o);const g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(tr,a).addScaledVector(er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Mi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Br),Ya.subVectors(this.max,Br),nr.subVectors(t.a,Br),ir.subVectors(t.b,Br),sr.subVectors(t.c,Br),Zi.subVectors(ir,nr),$i.subVectors(sr,ir),Ms.subVectors(nr,sr);let e=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-Ms.z,Ms.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,Ms.z,0,-Ms.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-Ms.y,Ms.x,0];return!Dc(e,nr,ir,sr,Ya)||(e=[1,0,0,0,1,0,0,0,1],!Dc(e,nr,ir,sr,Ya))?!1:(ja.crossVectors(Zi,$i),e=[ja.x,ja.y,ja.z],Dc(e,nr,ir,sr,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ai=[new P,new P,new P,new P,new P,new P,new P,new P],Jn=new P,qa=new Mi,nr=new P,ir=new P,sr=new P,Zi=new P,$i=new P,Ms=new P,Br=new P,Ya=new P,ja=new P,ys=new P;function Dc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ys.fromArray(i,r);const o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Oe=new P,Za=new xt;let um=0;class Ee{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=M0,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==M0&&(t.usage=this.usage),t}}class Ih extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Of extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}}const fm=new Mi,Vr=new P,Ic=new P;class Vi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):fm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);const e=Vr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Ic)),this.expandByPoint(Vr.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let dm=0;const Nn=new jt,Uc=new Me,rr=new P,Cn=new Mi,Gr=new Mi,$e=new P;class Te extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lp(t)?Of:Ih)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Uc.lookAt(t),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(Cn.min,Gr.min),Cn.expandByPoint($e),$e.addVectors(Cn.max,Gr.max),Cn.expandByPoint($e)):(Cn.expandByPoint(Gr.min),Cn.expandByPoint(Gr.max))}Cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)$e.fromBufferAttribute(o,l),c&&(rr.fromBufferAttribute(t,l),$e.add(rr)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let y=0;y<n.count;y++)o[y]=new P,c[y]=new P;const l=new P,h=new P,f=new P,u=new xt,d=new xt,p=new xt,x=new P,m=new P;function g(y,S,N){l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,N),u.fromBufferAttribute(r,y),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,N),h.sub(l),f.sub(l),d.sub(u),p.sub(u);const C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(C),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),o[y].add(x),o[S].add(x),o[N].add(x),c[y].add(m),c[S].add(m),c[N].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let y=0,S=M.length;y<S;++y){const N=M[y],C=N.start,I=N.count;for(let D=C,U=C+I;D<U;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const _=new P,v=new P,E=new P,w=new P;function A(y){E.fromBufferAttribute(s,y),w.copy(E);const S=o[y];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(w,S);const C=v.dot(c[y])<0?-1:1;a.setXYZW(y,_.x,_.y,_.z,C)}for(let y=0,S=M.length;y<S;++y){const N=M[y],C=N.start,I=N.count;for(let D=C,U=C+I;D<U;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h);let d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new Ee(u,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let pm=0;class Gi extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=Sr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=pl,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(n.blending=this.blending),this.side!==fs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dl&&(n.blendSrc=this.blendSrc),this.blendDst!==pl&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ci=new P,Nc=new P,$a=new P,Ki=new P,Fc=new P,Ka=new P,Oc=new P;class Jo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(Nc);const r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Ki.dot(this.direction),c=-Ki.dot($a),l=Ki.lengthSq(),h=Math.abs(1-a*a);let f,u,d,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){const x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Nc).addScaledVector($a,u),d}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);const n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){Fc.subVectors(e,t),Ka.subVectors(n,t),Oc.crossVectors(Fc,Ka);let a=this.direction.dot(Oc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ki.subVectors(this.origin,t);const c=o*this.direction.dot(Ka.crossVectors(Ki,Ka));if(c<0)return null;const l=o*this.direction.dot(Fc.cross(Ki));if(l<0||c+l>a)return null;const h=-o*Ki.dot(Oc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const F0=new jt,bs=new Jo,Ja=new Vi,O0=new P,Qa=new P,to=new P,eo=new P,kc=new P,no=new P,k0=new P,io=new P;class Ve extends Me{constructor(t=new Te,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){no.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],f=r[c];h!==0&&(kc.fromBufferAttribute(f,t),a?no.addScaledVector(kc,h):no.addScaledVector(kc.sub(e),h))}e.add(no)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Ja.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Ja,O0)===null||bs.origin.distanceToSquared(O0)>(t.far-t.near)**2))&&(F0.copy(r).invert(),bs.copy(t.ray).applyMatrix4(F0),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){const m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,E=_;v<E;v+=3){const w=o.getX(v),A=o.getX(v+1),y=o.getX(v+2);s=so(this,g,t,n,l,h,f,w,A,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const M=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=so(this,a,t,n,l,h,f,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){const m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,E=_;v<E;v+=3){const w=v,A=v+1,y=v+2;s=so(this,g,t,n,l,h,f,w,A,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const M=m,_=m+1,v=m+2;s=so(this,a,t,n,l,h,f,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function mm(i,t,e,n,s,r,a,o){let c;if(t.side===wn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===fs,o),c===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(io);return l<e.near||l>e.far?null:{distance:l,point:io.clone(),object:i}}function so(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Qa),i.getVertexPosition(c,to),i.getVertexPosition(l,eo);const h=mm(i,t,e,n,Qa,to,eo,k0);if(h){const f=new P;ei.getBarycoord(k0,Qa,to,eo,f),s&&(h.uv=ei.getInterpolatedAttribute(s,o,c,l,f,new xt)),r&&(h.uv1=ei.getInterpolatedAttribute(r,o,c,l,f,new xt)),a&&(h.normal=ei.getInterpolatedAttribute(a,o,c,l,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new P,materialIndex:0};ei.getNormal(Qa,to,eo,u.normal),h.face=u,h.barycoord=f}return h}const z0=new P,B0=new Se,V0=new Se,gm=new P,G0=new jt,ro=new P,zc=new Vi,H0=new jt,Bc=new Jo;class xm extends Ve{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=v0,this.bindMatrix=new jt,this.bindMatrixInverse=new jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ro),this.boundingBox.expandByPoint(ro)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ro),this.boundingSphere.expandByPoint(ro)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(s),t.ray.intersectsSphere(zc)!==!1&&(H0.copy(s).invert(),Bc.copy(t.ray).applyMatrix4(H0),!(this.boundingBox!==null&&Bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===v0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;B0.fromBufferAttribute(s.attributes.skinIndex,t),V0.fromBufferAttribute(s.attributes.skinWeight,t),z0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=V0.getComponent(r);if(a!==0){const o=B0.getComponent(r);G0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(gm.copy(z0).applyMatrix4(G0),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class kf extends Me{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ws extends on{constructor(t=null,e=1,n=1,s,r,a,o,c,l=an,h=an,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const W0=new jt,vm=new jt;class Uh{constructor(t=[],e=[]){this.uuid=ms(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:vm;W0.multiplyMatrices(o,e[r]),W0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Uh(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ws(e,t,t,Un,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(Wt("Skeleton: No bone found with UUID:",r),a=new kf),this.bones.push(a),this.boneInverses.push(new jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class Ir extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ar=new jt,X0=new jt,ao=[],q0=new Mi,_m=new jt,Hr=new Ve,Wr=new Vi;class jn extends Ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_m)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),q0.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(q0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Wr.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),X0.multiplyMatrices(n,ar),Hr.matrixWorld=X0,Hr.raycast(t,ao);for(let a=0,o=ao.length;a<o;a++){const c=ao[a];c.instanceId=r,c.object=this,e.push(c)}ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(s*this.count),s,this.count,wh,In));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vc=new P,Mm=new P,ym=new Kt;class Cs{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Vc.subVectors(n,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ym.getNormalMatrix(t),s=this.coplanarPoint(Vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new Vi,bm=new xt(.5,.5),oo=new P;class Nh{constructor(t=new Cs,e=new Cs,n=new Cs,s=new Cs,r=new Cs,a=new Cs){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],_=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-a,d-h,g-p,E-M).normalize(),s[1].setComponents(l+a,d+h,g+p,E+M).normalize(),s[2].setComponents(l+o,d+f,g+x,E+_).normalize(),s[3].setComponents(l-o,d-f,g-x,E-_).normalize(),n)s[4].setComponents(c,u,m,v).normalize(),s[5].setComponents(l-c,d-u,g-m,E-v).normalize();else if(s[4].setComponents(l-c,d-u,g-m,E-v).normalize(),e===fi)s[5].setComponents(l+c,d+u,g+m,E+v).normalize();else if(e===wa)s[5].setComponents(c,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);const e=bm.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(oo.x=s.normal.x>0?t.max.x:t.min.x,oo.y=s.normal.y>0?t.max.y:t.min.y,oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Sm extends Gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ho=new P,Wo=new P,Y0=new jt,Xr=new Jo,co=new Vi,Gc=new P,j0=new P;class wm extends Me{constructor(t=new Te,e=new Sm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ho.fromBufferAttribute(e,s-1),Wo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ho.distanceTo(Wo);t.setAttribute("lineDistance",new se(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,t.ray.intersectsSphere(co)===!1)return;Y0.copy(s).invert(),Xr.copy(t.ray).applyMatrix4(Y0);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){const g=h.getX(x),M=h.getX(x+1),_=lo(this,t,Xr,c,g,M,x);_&&e.push(_)}if(this.isLineLoop){const x=h.getX(p-1),m=h.getX(d),g=lo(this,t,Xr,c,x,m,p-1);g&&e.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){const g=lo(this,t,Xr,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=lo(this,t,Xr,c,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function lo(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Ho.fromBufferAttribute(o,s),Wo.fromBufferAttribute(o,r),e.distanceSqToSegment(Ho,Wo,Gc,j0)>n)return;Gc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Gc);if(!(l<t.near||l>t.far))return{distance:l,point:j0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Z0=new P,$0=new P;class Em extends wm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Z0.fromBufferAttribute(e,s),$0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Z0.distanceTo($0);t.setAttribute("lineDistance",new se(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tm extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const K0=new jt,th=new Jo,ho=new Vi,uo=new P;class zf extends Me{constructor(t=new Te,e=new Tm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;K0.copy(s).invert(),th.copy(t.ray).applyMatrix4(K0);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=u,x=d;p<x;p++){const m=l.getX(p);uo.fromBufferAttribute(f,m),J0(uo,m,c,s,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)uo.fromBufferAttribute(f,p),J0(uo,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function J0(i,t,e,n,s,r,a){const o=th.distanceSqToPoint(i);if(o<e){const c=new P;th.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Bf extends on{constructor(t=[],e=Bs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Am extends on{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Aa extends on{constructor(t,e,n=xi,s,r,a,o=an,c=an,l,h=Bi,f=1){if(h!==Bi&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Cm extends Aa{constructor(t,e=xi,n=Bs,s,r,a=an,o=an,c,l=Bi){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Vf extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class vi extends Te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function p(x,m,g,M,_,v,E,w,A,y,S){const N=v/A,C=E/y,I=v/2,D=E/2,U=w/2,z=A+1,O=y+1;let V=0,et=0;const K=new P;for(let lt=0;lt<O;lt++){const ht=lt*C-D;for(let st=0;st<z;st++){const Pt=st*N-I;K[x]=Pt*M,K[m]=ht*_,K[g]=U,l.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[g]=w>0?1:-1,h.push(K.x,K.y,K.z),f.push(st/A),f.push(1-lt/y),V+=1}}for(let lt=0;lt<y;lt++)for(let ht=0;ht<A;ht++){const st=u+ht+z*lt,Pt=u+ht+z*(lt+1),$t=u+(ht+1)+z*(lt+1),ut=u+(ht+1)+z*lt;c.push(st,Pt,ut),c.push(Pt,$t,ut),et+=6}o.addGroup(d,et,S),d+=et,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Fh extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new P,h=new xt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fh(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class si extends Te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let p=0;const x=[],m=n/2;let g=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(d,2));function M(){const v=new P,E=new P;let w=0;const A=(e-t)/n;for(let y=0;y<=r;y++){const S=[],N=y/r,C=N*(e-t)+t;for(let I=0;I<=s;I++){const D=I/s,U=D*c+o,z=Math.sin(U),O=Math.cos(U);E.x=C*z,E.y=-N*n+m,E.z=C*O,f.push(E.x,E.y,E.z),v.set(z,A,O).normalize(),u.push(v.x,v.y,v.z),d.push(D,1-N),S.push(p++)}x.push(S)}for(let y=0;y<s;y++)for(let S=0;S<r;S++){const N=x[S][y],C=x[S+1][y],I=x[S+1][y+1],D=x[S][y+1];(t>0||S!==0)&&(h.push(N,C,D),w+=3),(e>0||S!==r-1)&&(h.push(C,I,D),w+=3)}l.addGroup(g,w,0),g+=w}function _(v){const E=p,w=new xt,A=new P;let y=0;const S=v===!0?t:e,N=v===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,m*N,0),u.push(0,N,0),d.push(.5,.5),p++;const C=p;for(let I=0;I<=s;I++){const U=I/s*c+o,z=Math.cos(U),O=Math.sin(U);A.x=S*O,A.y=m*N,A.z=S*z,f.push(A.x,A.y,A.z),u.push(0,N,0),w.x=z*.5+.5,w.y=O*.5*N+.5,d.push(w.x,w.y),p++}for(let I=0;I<s;I++){const D=E+I,U=C+I;v===!0?h.push(U,U+1,D):h.push(U+1,U,D),y+=3}l.addGroup(g,y,v===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ka extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new P,v=new P,E=new P;for(let w=0;w<e.length;w+=3)d(e[w+0],_),d(e[w+1],v),d(e[w+2],E),c(_,v,E,M)}function c(M,_,v,E){const w=E+1,A=[];for(let y=0;y<=w;y++){A[y]=[];const S=M.clone().lerp(v,y/w),N=_.clone().lerp(v,y/w),C=w-y;for(let I=0;I<=C;I++)I===0&&y===w?A[y][I]=S:A[y][I]=S.clone().lerp(N,I/C)}for(let y=0;y<w;y++)for(let S=0;S<2*(w-y)-1;S++){const N=Math.floor(S/2);S%2===0?(u(A[y][N+1]),u(A[y+1][N]),u(A[y][N])):(u(A[y][N+1]),u(A[y+1][N+1]),u(A[y+1][N]))}}function l(M){const _=new P;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){const M=new P;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const v=m(M)/2/Math.PI+.5,E=g(M)/Math.PI+.5;a.push(v,1-E)}p(),f()}function f(){for(let M=0;M<a.length;M+=6){const _=a[M+0],v=a[M+2],E=a[M+4],w=Math.max(_,v,E),A=Math.min(_,v,E);w>.9&&A<.1&&(_<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,_){const v=M*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){const M=new P,_=new P,v=new P,E=new P,w=new xt,A=new xt,y=new xt;for(let S=0,N=0;S<r.length;S+=9,N+=6){M.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),w.set(a[N+0],a[N+1]),A.set(a[N+2],a[N+3]),y.set(a[N+4],a[N+5]),E.copy(M).add(_).add(v).divideScalar(3);const C=m(E);x(w,N+0,M,C),x(A,N+2,_,C),x(y,N+4,v,C)}}function x(M,_,v,E){E<0&&M.x===1&&(a[_]=M.x-1),v.x===0&&v.z===0&&(a[_]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.vertices,t.indices,t.radius,t.detail)}}class ga extends ka{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ga(t.radius,t.detail)}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new xt:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,s=[],r=[],a=[],o=new P,c=new jt;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oh extends yi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new xt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Rm extends Oh{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function kh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const fo=new P,Hc=new kh,Wc=new kh,Xc=new kh;class Pm extends yi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(fo.subVectors(s[0],s[1]).add(s[0]),l=fo);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Hc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,x,m),Wc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,x,m),Xc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Wc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Xc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Hc.calc(c),Wc.calc(c),Xc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Q0(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Lm(i,t){const e=1-i;return e*e*t}function Dm(i,t){return 2*(1-i)*i*t}function Im(i,t){return i*i*t}function xa(i,t,e,n){return Lm(i,t)+Dm(i,e)+Im(i,n)}function Um(i,t){const e=1-i;return e*e*e*t}function Nm(i,t){const e=1-i;return 3*e*e*i*t}function Fm(i,t){return 3*(1-i)*i*i*t}function Om(i,t){return i*i*i*t}function va(i,t,e,n,s){return Um(i,t)+Nm(i,e)+Fm(i,n)+Om(i,s)}class Gf extends yi{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(t,s.x,r.x,a.x,o.x),va(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class km extends yi{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(t,s.x,r.x,a.x,o.x),va(t,s.y,r.y,a.y,o.y),va(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hf extends yi{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zm extends yi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wf extends yi{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(t,s.x,r.x,a.x),xa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bm extends yi{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(t,s.x,r.x,a.x),xa(t,s.y,r.y,a.y),xa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xf extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Q0(o,c.x,l.x,h.x,f.x),Q0(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new xt().fromArray(s))}return this}}var eh=Object.freeze({__proto__:null,ArcCurve:Rm,CatmullRomCurve3:Pm,CubicBezierCurve:Gf,CubicBezierCurve3:km,EllipseCurve:Oh,LineCurve:Hf,LineCurve3:zm,QuadraticBezierCurve:Wf,QuadraticBezierCurve3:Bm,SplineCurve:Xf});class Vm extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new eh[s.type]().fromJSON(s))}return this}}class tu extends Vm{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hf(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Wf(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Gf(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Xf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new Oh(t,e,n,s,r,a,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class qf extends tu{constructor(t){super(t),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new tu().fromJSON(s))}return this}}function Gm(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Yf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Ym(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,f=c;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return Ca(r,a,e,o,c,l,0),a}function Yf(i,t,e,n,s){let r;if(s===s1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=eu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=eu(a/n|0,i[a],i[a+1],r);return r&&Ur(r,r.next)&&(Pa(r),r=r.next),r}function Gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ur(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ca(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Jm(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Wm(i,n,s,r):Hm(i)){t.push(c.i,i.i,l.i),Pa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Xm(Gs(i),t),Ca(i,t,e,n,s,r,2)):a===2&&qm(i,t,e,n,s,r):Ca(Gs(i),t,e,n,s,r,1);break}}}function Hm(i){const t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&oa(s,o,r,c,a,l,p.x,p.y)&&Ce(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wm(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ce(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,c,l),p=Math.min(h,f,u),x=Math.max(o,c,l),m=Math.max(h,f,u),g=nh(d,p,t,e,n),M=nh(x,m,t,e,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=g&&v&&v.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&oa(o,h,c,f,l,u,_.x,_.y)&&Ce(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&oa(o,h,c,f,l,u,v.x,v.y)&&Ce(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&oa(o,h,c,f,l,u,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&oa(o,h,c,f,l,u,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Xm(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ur(n,s)&&Zf(n,e,e.next,s)&&Ra(n,s)&&Ra(s,n)&&(t.push(n.i,e.i,s.i),Pa(e),Pa(e.next),e=i=s),e=e.next}while(e!==i);return Gs(e)}function qm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&e1(a,o)){let c=$f(a,o);a=Gs(a,a.next),c=Gs(c,c.next),Ca(a,t,e,n,s,r,0),Ca(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ym(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Yf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(t1(l))}s.sort(jm);for(let r=0;r<s.length;r++)e=Zm(s[r],e);return e}function jm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zm(i,t){const e=$m(i,t);if(!e)return t;const n=$f(e,i);return Gs(n,n.next),Gs(e,e.next)}function $m(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Ur(i,e))return e;do{if(Ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&jf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);Ra(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Km(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Km(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function Jm(i,t,e,n){let s=i;do s.z===0&&(s.z=nh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qm(s)}function Qm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function nh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function t1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function oa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&jf(i,t,e,n,s,r,a,o)}function e1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!n1(i,t)&&(Ra(i,t)&&Ra(t,i)&&i1(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||Ur(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ur(i,t){return i.x===t.x&&i.y===t.y}function Zf(i,t,e,n){const s=mo(Ce(i,t,e)),r=mo(Ce(i,t,n)),a=mo(Ce(e,n,i)),o=mo(Ce(e,n,t));return!!(s!==r&&a!==o||s===0&&po(i,e,t)||r===0&&po(i,n,t)||a===0&&po(e,i,n)||o===0&&po(e,t,n))}function po(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function mo(i){return i>0?1:i<0?-1:0}function n1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ra(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function i1(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $f(i,t){const e=ih(i.i,i.x,i.y),n=ih(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function eu(i,t,e,n){const s=ih(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class r1{static triangulate(t,e,n=2){return Gm(t,e,n)}}class Mr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Mr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];nu(t),iu(n,t);let a=t.length;e.forEach(nu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,iu(n,e[c]);const o=r1.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function nu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class zh extends Te{constructor(t=new qf([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:a1;let _,v=!1,E,w,A,y;if(g){_=g.getSpacedPoints(h),v=!0,u=!1;const j=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,j),w=new P,A=new P,y=new P}u||(m=0,d=0,p=0,x=0);const S=o.extractPoints(l);let N=S.shape;const C=S.holes;if(!Mr.isClockWise(N)){N=N.reverse();for(let j=0,nt=C.length;j<nt;j++){const J=C[j];Mr.isClockWise(J)&&(C[j]=J.reverse())}}function D(j){const J=10000000000000001e-36;let pt=j[0];for(let L=1;L<=j.length;L++){const Ct=L%j.length,ct=j[Ct],Lt=ct.x-pt.x,rt=ct.y-pt.y,R=Lt*Lt+rt*rt,b=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(pt.x),Math.abs(pt.y)),F=J*b*b;if(R<=F){j.splice(Ct,1),L--;continue}pt=ct}}D(N),C.forEach(D);const U=C.length,z=N;for(let j=0;j<U;j++){const nt=C[j];N=N.concat(nt)}function O(j,nt,J){return nt||ae("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(nt,J)}const V=N.length;function et(j,nt,J){let pt,L,Ct;const ct=j.x-nt.x,Lt=j.y-nt.y,rt=J.x-j.x,R=J.y-j.y,b=ct*ct+Lt*Lt,F=ct*R-Lt*rt;if(Math.abs(F)>Number.EPSILON){const X=Math.sqrt(b),Q=Math.sqrt(rt*rt+R*R),Y=nt.x-Lt/X,_t=nt.y+ct/X,at=J.x-R/Q,It=J.y+rt/Q,Gt=((at-Y)*R-(It-_t)*rt)/(ct*R-Lt*rt);pt=Y+ct*Gt-j.x,L=_t+Lt*Gt-j.y;const it=pt*pt+L*L;if(it<=2)return new xt(pt,L);Ct=Math.sqrt(it/2)}else{let X=!1;ct>Number.EPSILON?rt>Number.EPSILON&&(X=!0):ct<-Number.EPSILON?rt<-Number.EPSILON&&(X=!0):Math.sign(Lt)===Math.sign(R)&&(X=!0),X?(pt=-Lt,L=ct,Ct=Math.sqrt(b)):(pt=ct,L=Lt,Ct=Math.sqrt(b/2))}return new xt(pt/Ct,L/Ct)}const K=[];for(let j=0,nt=z.length,J=nt-1,pt=j+1;j<nt;j++,J++,pt++)J===nt&&(J=0),pt===nt&&(pt=0),K[j]=et(z[j],z[J],z[pt]);const lt=[];let ht,st=K.concat();for(let j=0,nt=U;j<nt;j++){const J=C[j];ht=[];for(let pt=0,L=J.length,Ct=L-1,ct=pt+1;pt<L;pt++,Ct++,ct++)Ct===L&&(Ct=0),ct===L&&(ct=0),ht[pt]=et(J[pt],J[Ct],J[ct]);lt.push(ht),st=st.concat(ht)}let Pt;if(m===0)Pt=Mr.triangulateShape(z,C);else{const j=[],nt=[];for(let J=0;J<m;J++){const pt=J/m,L=d*Math.cos(pt*Math.PI/2),Ct=p*Math.sin(pt*Math.PI/2)+x;for(let ct=0,Lt=z.length;ct<Lt;ct++){const rt=O(z[ct],K[ct],Ct);wt(rt.x,rt.y,-L),pt===0&&j.push(rt)}for(let ct=0,Lt=U;ct<Lt;ct++){const rt=C[ct];ht=lt[ct];const R=[];for(let b=0,F=rt.length;b<F;b++){const X=O(rt[b],ht[b],Ct);wt(X.x,X.y,-L),pt===0&&R.push(X)}pt===0&&nt.push(R)}}Pt=Mr.triangulateShape(j,nt)}const $t=Pt.length,ut=p+x;for(let j=0;j<V;j++){const nt=u?O(N[j],st[j],ut):N[j];v?(A.copy(E.normals[0]).multiplyScalar(nt.x),w.copy(E.binormals[0]).multiplyScalar(nt.y),y.copy(_[0]).add(A).add(w),wt(y.x,y.y,y.z)):wt(nt.x,nt.y,0)}for(let j=1;j<=h;j++)for(let nt=0;nt<V;nt++){const J=u?O(N[nt],st[nt],ut):N[nt];v?(A.copy(E.normals[j]).multiplyScalar(J.x),w.copy(E.binormals[j]).multiplyScalar(J.y),y.copy(_[j]).add(A).add(w),wt(y.x,y.y,y.z)):wt(J.x,J.y,f/h*j)}for(let j=m-1;j>=0;j--){const nt=j/m,J=d*Math.cos(nt*Math.PI/2),pt=p*Math.sin(nt*Math.PI/2)+x;for(let L=0,Ct=z.length;L<Ct;L++){const ct=O(z[L],K[L],pt);wt(ct.x,ct.y,f+J)}for(let L=0,Ct=C.length;L<Ct;L++){const ct=C[L];ht=lt[L];for(let Lt=0,rt=ct.length;Lt<rt;Lt++){const R=O(ct[Lt],ht[Lt],pt);v?wt(R.x,R.y+_[h-1].y,_[h-1].x+J):wt(R.x,R.y,f+J)}}}G(),$();function G(){const j=s.length/3;if(u){let nt=0,J=V*nt;for(let pt=0;pt<$t;pt++){const L=Pt[pt];Mt(L[2]+J,L[1]+J,L[0]+J)}nt=h+m*2,J=V*nt;for(let pt=0;pt<$t;pt++){const L=Pt[pt];Mt(L[0]+J,L[1]+J,L[2]+J)}}else{for(let nt=0;nt<$t;nt++){const J=Pt[nt];Mt(J[2],J[1],J[0])}for(let nt=0;nt<$t;nt++){const J=Pt[nt];Mt(J[0]+V*h,J[1]+V*h,J[2]+V*h)}}n.addGroup(j,s.length/3-j,0)}function $(){const j=s.length/3;let nt=0;tt(z,nt),nt+=z.length;for(let J=0,pt=C.length;J<pt;J++){const L=C[J];tt(L,nt),nt+=L.length}n.addGroup(j,s.length/3-j,1)}function tt(j,nt){let J=j.length;for(;--J>=0;){const pt=J;let L=J-1;L<0&&(L=j.length-1);for(let Ct=0,ct=h+m*2;Ct<ct;Ct++){const Lt=V*Ct,rt=V*(Ct+1),R=nt+pt+Lt,b=nt+L+Lt,F=nt+L+rt,X=nt+pt+rt;mt(R,b,F,X)}}}function wt(j,nt,J){c.push(j),c.push(nt),c.push(J)}function Mt(j,nt,J){Ht(j),Ht(nt),Ht(J);const pt=s.length/3,L=M.generateTopUV(n,s,pt-3,pt-2,pt-1);St(L[0]),St(L[1]),St(L[2])}function mt(j,nt,J,pt){Ht(j),Ht(nt),Ht(pt),Ht(nt),Ht(J),Ht(pt);const L=s.length/3,Ct=M.generateSideWallUV(n,s,L-6,L-3,L-2,L-1);St(Ct[0]),St(Ct[1]),St(Ct[3]),St(Ct[1]),St(Ct[2]),St(Ct[3])}function Ht(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function St(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return o1(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new eh[s.type]().fromJSON(s)),new zh(n,t.options)}}const a1={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(o,c),new xt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new xt(a,1-c),new xt(l,1-f),new xt(u,1-p),new xt(x,1-g)]:[new xt(o,1-c),new xt(h,1-f),new xt(d,1-p),new xt(m,1-g)]}};function o1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Hs extends ka{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hs(t.radius,t.detail)}}class Bh extends ka{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bh(t.radius,t.detail)}}class Xe extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const M=g*u-a;for(let _=0;_<l;_++){const v=_*f-r;p.push(v,-M,0),x.push(0,0,1),m.push(_/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<o;M++){const _=M+l*g,v=M+l*(g+1),E=M+1+l*(g+1),w=M+1+l*g;d.push(_,v,w),d.push(v,E,w)}this.setIndex(d),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.width,t.height,t.widthSegments,t.heightSegments)}}function Nr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){const t={};for(let e=0;e<i.length;e++){const n=Nr(i[e]);for(const s in n)t[s]=n[s]}return t}function c1(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const l1={clone:Nr,merge:gn};var h1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h1,this.fragmentShader=u1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nr(t.uniforms),this.uniformsGroups=c1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class f1 extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jf extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class d1 extends Gi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mi extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class p1 extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class m1 extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(su(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!su(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function su(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class g1{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){const d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const x1=new g1;class Vh{constructor(t){this.manager=t!==void 0?t:x1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Vh.DEFAULT_MATERIAL_NAME="__DEFAULT";const or=new WeakMap;class v1 extends Vh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=qc.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=or.get(a);f===void 0&&(f=[],or.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=Ea("img");function c(){h(),e&&e(this);const f=or.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}or.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),qc.remove(`image:${t}`);const u=or.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onError&&p.onError(f)}or.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qc.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class _1 extends Vh{constructor(t){super(t)}load(t,e,n,s){const r=new on,a=new v1(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Qf extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class M1 extends Qf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Yc=new jt,ru=new P,au=new P;class y1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nh,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(au),e.updateMatrixWorld(),Yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===wa||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const go=new P,xo=new nn,ai=new P;class td extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,xo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(go,xo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new P,ou=new xt,cu=new xt;class kn extends td{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,ou,cu),e.subVectors(cu,ou)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Gh extends td{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class b1 extends y1{constructor(){super(new Gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lu extends Qf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new b1}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const cr=-90,lr=1;class S1 extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(cr,lr,t,e);s.layers=this.layers,this.add(s);const r=new kn(cr,lr,t,e);r.layers=this.layers,this.add(r);const a=new kn(cr,lr,t,e);a.layers=this.layers,this.add(a);const o=new kn(cr,lr,t,e);o.layers=this.layers,this.add(o);const c=new kn(cr,lr,t,e);c.layers=this.layers,this.add(c);const l=new kn(cr,lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class w1 extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function hu(i,t,e,n){const s=E1(n);switch(e){case Lf:return i*t;case wh:return i*t/s.components*s.byteLength;case Eh:return i*t/s.components*s.byteLength;case Lr:return i*t*2/s.components*s.byteLength;case Th:return i*t*2/s.components*s.byteLength;case Df:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case Ah:return i*t*4/s.components*s.byteLength;case Po:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case El:return Math.max(i,16)*Math.max(t,8)/4;case bl:case wl:return Math.max(i,8)*Math.max(t,8)/2;case Tl:case Al:case Rl:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yl:case jl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function E1(i){switch(i){case Pn:case Af:return{byteLength:1,components:1};case ba:case Cf:case zi:return{byteLength:2,components:1};case bh:case Sh:return{byteLength:2,components:4};case xi:case yh:case In:return{byteLength:4,components:1};case Rf:case Pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mh}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mh);function ed(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function T1(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){const p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){const x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var A1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C1=`#ifdef USE_ALPHAHASH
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
#endif`,R1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I1=`#ifdef USE_AOMAP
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
#endif`,U1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N1=`#ifdef USE_BATCHING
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
#endif`,F1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B1=`#ifdef USE_IRIDESCENCE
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
#endif`,V1=`#ifdef USE_BUMPMAP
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$1=`#define PI 3.141592653589793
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
} // validated`,K1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J1=`vec3 transformedNormal = objectNormal;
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
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,Eg=`uniform sampler2D dfgLUT;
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
}`,Tg=`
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Ux=`#define DISTANCE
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
}`,Nx=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`uniform float scale;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Hx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define NORMAL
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
}`,jx=`#define PHONG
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
}`,Zx=`#define PHONG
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
}`,$x=`#define STANDARD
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
}`,Kx=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,Qx=`#define TOON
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
}`,tv=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:A1,alphahash_pars_fragment:C1,alphamap_fragment:R1,alphamap_pars_fragment:P1,alphatest_fragment:L1,alphatest_pars_fragment:D1,aomap_fragment:I1,aomap_pars_fragment:U1,batching_pars_vertex:N1,batching_vertex:F1,begin_vertex:O1,beginnormal_vertex:k1,bsdfs:z1,iridescence_fragment:B1,bumpmap_pars_fragment:V1,clipping_planes_fragment:G1,clipping_planes_pars_fragment:H1,clipping_planes_pars_vertex:W1,clipping_planes_vertex:X1,color_fragment:q1,color_pars_fragment:Y1,color_pars_vertex:j1,color_vertex:Z1,common:$1,cube_uv_reflection_fragment:K1,defaultnormal_vertex:J1,displacementmap_pars_vertex:Q1,displacementmap_vertex:tg,emissivemap_fragment:eg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:ag,envmap_pars_fragment:og,envmap_pars_vertex:cg,envmap_physical_pars_fragment:_g,envmap_vertex:lg,fog_vertex:hg,fog_pars_vertex:ug,fog_fragment:fg,fog_pars_fragment:dg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:xg,lights_pars_begin:vg,lights_toon_fragment:Mg,lights_toon_pars_fragment:yg,lights_phong_fragment:bg,lights_phong_pars_fragment:Sg,lights_physical_fragment:wg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Tg,lights_fragment_maps:Ag,lights_fragment_end:Cg,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Pg,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Dg,map_fragment:Ig,map_pars_fragment:Ug,map_particle_fragment:Ng,map_particle_pars_fragment:Fg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:kg,morphinstance_vertex:zg,morphcolor_vertex:Bg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Hg,normal_fragment_begin:Wg,normal_fragment_maps:Xg,normal_pars_fragment:qg,normal_pars_vertex:Yg,normal_vertex:jg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:Qg,opaque_fragment:tx,packing:ex,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ax,roughnessmap_pars_fragment:ox,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:lx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:fx,skinning_pars_vertex:dx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:vx,tonemapping_pars_fragment:_x,transmission_fragment:Mx,transmission_pars_fragment:yx,uv_pars_fragment:bx,uv_pars_vertex:Sx,uv_vertex:wx,worldpos_vertex:Ex,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Cx,backgroundCube_frag:Rx,cube_vert:Px,cube_frag:Lx,depth_vert:Dx,depth_frag:Ix,distance_vert:Ux,distance_frag:Nx,equirect_vert:Fx,equirect_frag:Ox,linedashed_vert:kx,linedashed_frag:zx,meshbasic_vert:Bx,meshbasic_frag:Vx,meshlambert_vert:Gx,meshlambert_frag:Hx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:jx,meshphong_frag:Zx,meshphysical_vert:$x,meshphysical_frag:Kx,meshtoon_vert:Jx,meshtoon_frag:Qx,points_vert:tv,points_frag:ev,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},vt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ui={basic:{uniforms:gn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:gn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:gn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:gn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:gn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:gn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:gn([vt.points,vt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:gn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:gn([vt.common,vt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:gn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:gn([vt.sprite,vt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:gn([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:gn([vt.lights,vt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ui.physical={uniforms:gn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const vo={r:0,b:0,g:0},ws=new Yn,av=new jt;function ov(i,t,e,n,s,r){const a=new Vt(0);let o=s===!0?0:1,c,l,h=null,f=0,u=null;function d(M){let _=M.isScene===!0?M.background:null;if(_&&_.isTexture){const v=M.backgroundBlurriness>0;_=t.get(_,v)}return _}function p(M){let _=!1;const v=d(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),_=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,_){const v=d(_);v&&(v.isCubeTexture||v.mapping===$o)?(l===void 0&&(l=new Ve(new vi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Nr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),ws.copy(_.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(ws)),l.material.toneMapped=oe.getTransfer(v.colorSpace)!==de,(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ve(new Xe(2,2),new Mn({name:"BackgroundMaterial",uniforms:Nr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=oe.getTransfer(v.colorSpace)!==de,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB(vo,Kf(i)),e.buffers.color.setClear(vo.r,vo.g,vo.b,_,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:p,addToRenderList:x,dispose:g}}function cv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(C,I,D,U,z){let O=!1;const V=f(C,U,D,I);r!==V&&(r=V,l(r.object)),O=d(C,U,D,z),O&&p(C,U,D,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(C,I,D,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,I,D,U){const z=U.wireframe===!0;let O=n[I.id];O===void 0&&(O={},n[I.id]=O);const V=C.isInstancedMesh===!0?C.id:0;let et=O[V];et===void 0&&(et={},O[V]=et);let K=et[D.id];K===void 0&&(K={},et[D.id]=K);let lt=K[z];return lt===void 0&&(lt=u(c()),K[z]=lt),lt}function u(C){const I=[],D=[],U=[];for(let z=0;z<e;z++)I[z]=0,D[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:U,object:C,attributes:{},index:null}}function d(C,I,D,U){const z=r.attributes,O=I.attributes;let V=0;const et=D.getAttributes();for(const K in et)if(et[K].location>=0){const ht=z[K];let st=O[K];if(st===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(st=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(st=C.instanceColor)),ht===void 0||ht.attribute!==st||st&&ht.data!==st.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function p(C,I,D,U){const z={},O=I.attributes;let V=0;const et=D.getAttributes();for(const K in et)if(et[K].location>=0){let ht=O[K];ht===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(ht=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(ht=C.instanceColor));const st={};st.attribute=ht,ht&&ht.data&&(st.data=ht.data),z[K]=st,V++}r.attributes=z,r.attributesNum=V,r.index=U}function x(){const C=r.newAttributes;for(let I=0,D=C.length;I<D;I++)C[I]=0}function m(C){g(C,0)}function g(C,I){const D=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;D[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),z[C]!==I&&(i.vertexAttribDivisor(C,I),z[C]=I)}function M(){const C=r.newAttributes,I=r.enabledAttributes;for(let D=0,U=I.length;D<U;D++)I[D]!==C[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function _(C,I,D,U,z,O,V){V===!0?i.vertexAttribIPointer(C,I,D,z,O):i.vertexAttribPointer(C,I,D,U,z,O)}function v(C,I,D,U){x();const z=U.attributes,O=D.getAttributes(),V=I.defaultAttributeValues;for(const et in O){const K=O[et];if(K.location>=0){let lt=z[et];if(lt===void 0&&(et==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),et==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor)),lt!==void 0){const ht=lt.normalized,st=lt.itemSize,Pt=t.get(lt);if(Pt===void 0)continue;const $t=Pt.buffer,ut=Pt.type,G=Pt.bytesPerElement,$=ut===i.INT||ut===i.UNSIGNED_INT||lt.gpuType===yh;if(lt.isInterleavedBufferAttribute){const tt=lt.data,wt=tt.stride,Mt=lt.offset;if(tt.isInstancedInterleavedBuffer){for(let mt=0;mt<K.locationSize;mt++)g(K.location+mt,tt.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let mt=0;mt<K.locationSize;mt++)m(K.location+mt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let mt=0;mt<K.locationSize;mt++)_(K.location+mt,st/K.locationSize,ut,ht,wt*G,(Mt+st/K.locationSize*mt)*G,$)}else{if(lt.isInstancedBufferAttribute){for(let tt=0;tt<K.locationSize;tt++)g(K.location+tt,lt.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let tt=0;tt<K.locationSize;tt++)m(K.location+tt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let tt=0;tt<K.locationSize;tt++)_(K.location+tt,st/K.locationSize,ut,ht,st*G,st/K.locationSize*tt*G,$)}}else if(V!==void 0){const ht=V[et];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(K.location,ht);break;case 3:i.vertexAttrib3fv(K.location,ht);break;case 4:i.vertexAttrib4fv(K.location,ht);break;default:i.vertexAttrib1fv(K.location,ht)}}}}M()}function E(){S();for(const C in n){const I=n[C];for(const D in I){const U=I[D];for(const z in U){const O=U[z];for(const V in O)h(O[V].object),delete O[V];delete U[z]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;const I=n[C.id];for(const D in I){const U=I[D];for(const z in U){const O=U[z];for(const V in O)h(O[V].object),delete O[V];delete U[z]}}delete n[C.id]}function A(C){for(const I in n){const D=n[I];for(const U in D){const z=D[U];if(z[C.id]===void 0)continue;const O=z[C.id];for(const V in O)h(O[V].object),delete O[V];delete z[C.id]}}}function y(C){for(const I in n){const D=n[I],U=C.isInstancedMesh===!0?C.id:0,z=D[U];if(z!==void 0){for(const O in z){const V=z[O];for(const et in V)h(V[et].object),delete V[et];delete z[O]}delete D[U],Object.keys(D).length===0&&delete n[I]}}}function S(){N(),a=!0,r!==s&&(r=s,l(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function lv(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function hv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const y=A===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==In&&!y)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Wt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,maxSamples:E,samples:w}}function uv(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Cs,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,_=M*4;let v=g.clippingState||null;c.value=v,v=h(p,u,_,d);for(let E=0;E!==_;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=c.value,p!==!0||m===null){const g=d+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,v=d;_!==x;++_,v+=4)a.copy(f[_]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}const os=4,uu=[.125,.215,.35,.446,.526,.582],Ls=20,fv=256,qr=new Gh,fu=new Vt;let jc=null,Zc=0,$c=0,Kc=!1;const dv=new P;class du{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=dv}=r;jc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(jc,Zc,$c),this._renderer.xr.enabled=Kc,t.scissorTest=!1,hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===Pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:zi,format:Un,colorSpace:Dr,depthBuffer:!1},s=pu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=pv(r)),this._blurMaterial=gv(r,t,e),this._ggxMaterial=mv(r,t,e)}return s}_compileMaterial(t){const e=new Ve(new Te,t);this._renderer.compile(e,qr)}_sceneToCubeUV(t,e,n,s,r){const c=new kn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(fu),f.toneMapping=di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ve(new vi,new tn({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,m=x.material;let g=!1;const M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,g=!0):(m.color.copy(fu),g=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const E=this._cubeSize;hr(s,v*E,_>2?E:0,E,E),f.setRenderTarget(s),g&&f.render(x,c),f.render(t,c)}f.toneMapping=d,f.autoClear=u,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Bs||t.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;hr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,qr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=0+l*1.25,d=f*u,{_lodMax:p}=this,x=this._sizeLods[n],m=3*x*(n>p-os?n-p+os:0),g=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=p-e,hr(r,m,g,3*x,2*x),s.setRenderTarget(r),s.render(o,qr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,hr(t,m,g,3*x,2*x),s.setRenderTarget(t),s.render(o,qr)}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ae("blur direction must be either latitudinal or longitudinal!");const h=3,f=this._lodMeshes[s];f.material=l;const u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ls-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):Ls;m>Ls&&Wt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ls}`);const g=[];let M=0;for(let A=0;A<Ls;++A){const y=A/x,S=Math.exp(-y*y/2);g.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<g.length;A++)g[A]=g[A]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;const v=this._sizeLods[s],E=3*v*(s>_-os?s-_+os:0),w=4*(this._cubeSize-v);hr(e,E,w,3*v,2*v),c.setRenderTarget(e),c.render(f,qr)}}function pv(i){const t=[],e=[],n=[];let s=i;const r=i-os+1+uu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-os?c=uu[a-i+os-1]:a===0&&(c=0),e.push(c);const l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,x=3,m=2,g=1,M=new Float32Array(x*p*d),_=new Float32Array(m*p*d),v=new Float32Array(g*p*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,y=w>2?0:-1,S=[A,y,0,A+2/3,y,0,A+2/3,y+1,0,A,y,0,A+2/3,y+1,0,A,y+1,0];M.set(S,x*p*w),_.set(u,m*p*w);const N=[w,w,w,w,w,w];v.set(N,g*p*w)}const E=new Te;E.setAttribute("position",new Ee(M,x)),E.setAttribute("uv",new Ee(_,m)),E.setAttribute("faceIndex",new Ee(v,g)),n.push(new Ve(E,null)),s>os&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function pu(i,t,e){const n=new pi(i,t,e);return n.texture.mapping=$o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function mv(i,t,e){return new Mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:fv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function gv(i,t,e){const n=new Float32Array(Ls),s=new P(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function mu(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function gu(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}class nd extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Oi});r.uniforms.tEquirect.value=e;const a=new Ve(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=qe),new S1(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}function xv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===mc||d===gc)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const x=new nd(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const d=u.mapping,p=d===mc||d===gc,x=d===Bs||d===Pr;if(p||x){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new du(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return p&&M&&M.height>0||x&&M&&c(M)?(n===null&&(n=new du(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===mc?u.mapping=Bs:d===gc&&(u.mapping=Pr),u}function c(u){let d=0;const p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function l(u){const d=u.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function vv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Go("WebGLRenderer: "+n+" extension not supported."),s}}}function _v(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function l(f){const u=[],d=f.index,p=f.attributes.position;let x=0;if(p===void 0)return;if(d!==null){const M=d.array;x=d.version;for(let _=0,v=M.length;_<v;_+=3){const E=M[_+0],w=M[_+1],A=M[_+2];u.push(E,w,w,A,A,E)}}else{const M=p.array;x=p.version;for(let _=0,v=M.length/3-1;_<v;_+=3){const E=_+0,w=_+1,A=_+2;u.push(E,w,w,A,A,E)}}const m=new(p.count>=65535?Of:Ih)(u,1);m.version=x;const g=r.get(f);g&&t.remove(g),r.set(f,m)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function Mv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function f(u,d,p,x){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)l(u[g]/a,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,p);let g=0;for(let M=0;M<p;M++)g+=d[M]*x[M];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function yv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bv(i,t,e){const n=new WeakMap,s=new Se;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const w=new Float32Array(v*E*4*f),A=new Uf(w,v,E,f);A.type=In,A.needsUpdate=!0;const y=_*4;for(let N=0;N<f;N++){const C=m[N],I=g[N],D=M[N],U=v*E*4*N;for(let z=0;z<C.count;z++){const O=z*y;d===!0&&(s.fromBufferAttribute(C,z),w[U+O+0]=s.x,w[U+O+1]=s.y,w[U+O+2]=s.z,w[U+O+3]=0),p===!0&&(s.fromBufferAttribute(I,z),w[U+O+4]=s.x,w[U+O+5]=s.y,w[U+O+6]=s.z,w[U+O+7]=0),x===!0&&(s.fromBufferAttribute(D,z),w[U+O+8]=s.x,w[U+O+9]=s.y,w[U+O+10]=s.z,w[U+O+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new xt(v,E)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];const p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Sv(i,t,e,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const wv={[_f]:"LINEAR_TONE_MAPPING",[Mf]:"REINHARD_TONE_MAPPING",[yf]:"CINEON_TONE_MAPPING",[bf]:"ACES_FILMIC_TONE_MAPPING",[wf]:"AGX_TONE_MAPPING",[Ef]:"NEUTRAL_TONE_MAPPING",[Sf]:"CUSTOM_TONE_MAPPING"};function Ev(i,t,e,n,s){const r=new pi(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),a=new pi(t,e,{type:zi,depthBuffer:!1,stencilBuffer:!1}),o=new Te;o.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new se([0,2,0,0,2,0],2));const c=new f1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Ve(o,c),h=new Gh(-1,1,1,-1,0,1);let f=null,u=null,d=!1,p,x=null,m=[],g=!1;this.setSize=function(M,_){r.setSize(M,_),a.setSize(M,_);for(let v=0;v<m.length;v++){const E=m[v];E.setSize&&E.setSize(M,_)}},this.setEffects=function(M){m=M,g=m.length>0&&m[0].isRenderPass===!0;const _=r.width,v=r.height;for(let E=0;E<m.length;E++){const w=m[E];w.setSize&&w.setSize(_,v)}},this.begin=function(M,_){if(d||M.toneMapping===di&&m.length===0)return!1;if(x=_,_!==null){const v=_.width,E=_.height;(r.width!==v||r.height!==E)&&this.setSize(v,E)}return g===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=di,!0},this.hasRenderPass=function(){return g},this.end=function(M,_){M.toneMapping=p,d=!0;let v=r,E=a;for(let w=0;w<m.length;w++){const A=m[w];if(A.enabled!==!1&&(A.render(M,E,v,_),A.needsSwap!==!1)){const y=v;v=E,E=y}}if(f!==M.outputColorSpace||u!==M.toneMapping){f=M.outputColorSpace,u=M.toneMapping,c.defines={},oe.getTransfer(f)===de&&(c.defines.SRGB_TRANSFER="");const w=wv[u];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(x),M.render(l,h),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),c.dispose()}}const id=new on,sh=new Aa(1,1),sd=new Uf,rd=new nm,ad=new Bf,xu=[],vu=[],_u=new Float32Array(16),Mu=new Float32Array(9),yu=new Float32Array(4);function Or(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=xu[s];if(r===void 0&&(r=new Float32Array(s),xu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tc(i,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Pv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;yu.set(n),i.uniformMatrix2fv(this.addr,!1,yu),je(e,n)}}function Lv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),je(e,n)}}function Dv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;_u.set(n),i.uniformMatrix4fv(this.addr,!1,_u),je(e,n)}}function Iv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Uv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Ov(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Bv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Vv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sh.compareFunction=e.isReversedDepthBuffer()?Rh:Ch,r=sh):r=id,e.setTexture2D(t||r,s)}function Gv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rd,s)}function Hv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ad,s)}function Wv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sd,s)}function Xv(i){switch(i){case 5126:return Tv;case 35664:return Av;case 35665:return Cv;case 35666:return Rv;case 35674:return Pv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Iv;case 35667:case 35671:return Uv;case 35668:case 35672:return Nv;case 35669:case 35673:return Fv;case 5125:return Ov;case 36294:return kv;case 36295:return zv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Wv}}function qv(i,t){i.uniform1fv(this.addr,t)}function Yv(i,t){const e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function jv(i,t){const e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function Zv(i,t){const e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function $v(i,t){const e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kv(i,t){const e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jv(i,t){const e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qv(i,t){i.uniform1iv(this.addr,t)}function t2(i,t){i.uniform2iv(this.addr,t)}function e2(i,t){i.uniform3iv(this.addr,t)}function n2(i,t){i.uniform4iv(this.addr,t)}function i2(i,t){i.uniform1uiv(this.addr,t)}function s2(i,t){i.uniform2uiv(this.addr,t)}function r2(i,t){i.uniform3uiv(this.addr,t)}function a2(i,t){i.uniform4uiv(this.addr,t)}function o2(i,t,e){const n=this.cache,s=t.length,r=tc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sh:a=id;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function c2(i,t,e){const n=this.cache,s=t.length,r=tc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rd,r[a])}function l2(i,t,e){const n=this.cache,s=t.length,r=tc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ad,r[a])}function h2(i,t,e){const n=this.cache,s=t.length,r=tc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sd,r[a])}function u2(i){switch(i){case 5126:return qv;case 35664:return Yv;case 35665:return jv;case 35666:return Zv;case 35674:return $v;case 35675:return Kv;case 35676:return Jv;case 5124:case 35670:return Qv;case 35667:case 35671:return t2;case 35668:case 35672:return e2;case 35669:case 35673:return n2;case 5125:return i2;case 36294:return s2;case 36295:return r2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return h2}}class f2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xv(e.type)}}class d2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u2(e.type)}}class p2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Jc=/(\w+)(\])?(\[|\.)?/g;function bu(i,t){i.seq.push(t),i.map[t.id]=t}function m2(i,t,e){const n=i.name,s=n.length;for(Jc.lastIndex=0;;){const r=Jc.exec(n),a=Jc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){bu(e,l===void 0?new f2(o,i,t):new d2(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new p2(o),bu(e,f)),e=f}}}class Uo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);m2(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Su(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const g2=37297;let x2=0;function v2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const wu=new Kt;function _2(i){oe._getMatrix(wu,oe.workingColorSpace,i);const t=`mat3( ${wu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Vo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+v2(i.getShaderSource(t),o)}else return r}function M2(i,t){const e=_2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const y2={[_f]:"Linear",[Mf]:"Reinhard",[yf]:"Cineon",[bf]:"ACESFilmic",[wf]:"AgX",[Ef]:"Neutral",[Sf]:"Custom"};function b2(i,t){const e=y2[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _o=new P;function S2(){oe.getLuminanceCoefficients(_o);const i=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function E2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ca(i){return i!==""}function Tu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const A2=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(A2,R2)}const C2=new Map;function R2(i,t){let e=Jt[t];if(e===void 0){const n=C2.get(t);if(n!==void 0)e=Jt[n],Wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rh(e)}const P2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(i){return i.replace(P2,L2)}function L2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ru(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const D2={[da]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function I2(i){return D2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const U2={[Bs]:"ENVMAP_TYPE_CUBE",[Pr]:"ENVMAP_TYPE_CUBE",[$o]:"ENVMAP_TYPE_CUBE_UV"};function N2(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":U2[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const F2={[Pr]:"ENVMAP_MODE_REFRACTION"};function O2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":F2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const k2={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[Mp]:"ENVMAP_BLENDING_ADD"};function z2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":k2[i.combine]||"ENVMAP_BLENDING_NONE"}function B2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function V2(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=I2(e),l=N2(e),h=O2(e),f=z2(e),u=B2(e),d=w2(e),p=E2(r),x=s.createProgram();let m,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ca).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ca).join(`
`),g.length>0&&(g+=`
`)):(m=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),g=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Jt.tonemapping_pars_fragment:"",e.toneMapping!==di?b2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,M2("linearToOutputTexel",e.outputColorSpace),S2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),a=rh(a),a=Tu(a,e),a=Au(a,e),o=rh(o),o=Tu(o,e),o=Au(o,e),a=Cu(a),o=Cu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===y0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===y0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=M+m+a,v=M+g+o,E=Su(s,s.VERTEX_SHADER,_),w=Su(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(w)||"",z=I.trim(),O=D.trim(),V=U.trim();let et=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,w);else{const lt=Eu(s,E,"vertex"),ht=Eu(s,w,"fragment");ae("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+lt+`
`+ht)}else z!==""?Wt("WebGLProgram: Program Info Log:",z):(O===""||V==="")&&(K=!1);K&&(C.diagnostics={runnable:et,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:g}})}s.deleteShader(E),s.deleteShader(w),y=new Uo(s,x),S=T2(s,x)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,g2)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}let G2=0;class H2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new W2(t),e.set(t,n)),n}}class W2{constructor(t){this.id=G2++,this.code=t,this.usedTimes=0}}function X2(i,t,e,n,s,r){const a=new Nf,o=new H2,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer;let u=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,S,N,C,I){const D=C.fog,U=I.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=t.get(y.envMap||z,O),et=V&&V.mapping===$o?V.image.height:null,K=d[y.type];y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&Wt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const lt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ht=lt!==void 0?lt.length:0;let st=0;U.morphAttributes.position!==void 0&&(st=1),U.morphAttributes.normal!==void 0&&(st=2),U.morphAttributes.color!==void 0&&(st=3);let Pt,$t,ut,G;if(K){const fe=ui[K];Pt=fe.vertexShader,$t=fe.fragmentShader}else Pt=y.vertexShader,$t=y.fragmentShader,o.update(y),ut=o.getVertexShaderID(y),G=o.getFragmentShaderID(y);const $=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),wt=I.isInstancedMesh===!0,Mt=I.isBatchedMesh===!0,mt=!!y.map,Ht=!!y.matcap,St=!!V,j=!!y.aoMap,nt=!!y.lightMap,J=!!y.bumpMap,pt=!!y.normalMap,L=!!y.displacementMap,Ct=!!y.emissiveMap,ct=!!y.metalnessMap,Lt=!!y.roughnessMap,rt=y.anisotropy>0,R=y.clearcoat>0,b=y.dispersion>0,F=y.iridescence>0,X=y.sheen>0,Q=y.transmission>0,Y=rt&&!!y.anisotropyMap,_t=R&&!!y.clearcoatMap,at=R&&!!y.clearcoatNormalMap,It=R&&!!y.clearcoatRoughnessMap,Gt=F&&!!y.iridescenceMap,it=F&&!!y.iridescenceThicknessMap,ft=X&&!!y.sheenColorMap,Ut=X&&!!y.sheenRoughnessMap,Ft=!!y.specularMap,Et=!!y.specularColorMap,te=!!y.specularIntensityMap,k=Q&&!!y.transmissionMap,gt=Q&&!!y.thicknessMap,dt=!!y.gradientMap,Rt=!!y.alphaMap,ot=y.alphaTest>0,Z=!!y.alphaHash,Nt=!!y.extensions;let Yt=di;y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const ye={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:Pt,fragmentShader:$t,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:G,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Mt,batchingColor:Mt&&I._colorsTexture!==null,instancing:wt,instancingColor:wt&&I.instanceColor!==null,instancingMorph:wt&&I.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Dr,alphaToCoverage:!!y.alphaToCoverage,map:mt,matcap:Ht,envMap:St,envMapMode:St&&V.mapping,envMapCubeUVHeight:et,aoMap:j,lightMap:nt,bumpMap:J,normalMap:pt,displacementMap:L,emissiveMap:Ct,normalMapObjectSpace:pt&&y.normalMapType===wp,normalMapTangentSpace:pt&&y.normalMapType===Ko,metalnessMap:ct,roughnessMap:Lt,anisotropy:rt,anisotropyMap:Y,clearcoat:R,clearcoatMap:_t,clearcoatNormalMap:at,clearcoatRoughnessMap:It,dispersion:b,iridescence:F,iridescenceMap:Gt,iridescenceThicknessMap:it,sheen:X,sheenColorMap:ft,sheenRoughnessMap:Ut,specularMap:Ft,specularColorMap:Et,specularIntensityMap:te,transmission:Q,transmissionMap:k,thicknessMap:gt,gradientMap:dt,opaque:y.transparent===!1&&y.blending===Sr&&y.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ot,alphaHash:Z,combine:y.combine,mapUv:mt&&p(y.map.channel),aoMapUv:j&&p(y.aoMap.channel),lightMapUv:nt&&p(y.lightMap.channel),bumpMapUv:J&&p(y.bumpMap.channel),normalMapUv:pt&&p(y.normalMap.channel),displacementMapUv:L&&p(y.displacementMap.channel),emissiveMapUv:Ct&&p(y.emissiveMap.channel),metalnessMapUv:ct&&p(y.metalnessMap.channel),roughnessMapUv:Lt&&p(y.roughnessMap.channel),anisotropyMapUv:Y&&p(y.anisotropyMap.channel),clearcoatMapUv:_t&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&p(y.sheenRoughnessMap.channel),specularMapUv:Ft&&p(y.specularMap.channel),specularColorMapUv:Et&&p(y.specularColorMap.channel),specularIntensityMapUv:te&&p(y.specularIntensityMap.channel),transmissionMapUv:k&&p(y.transmissionMap.channel),thicknessMapUv:gt&&p(y.thicknessMap.channel),alphaMapUv:Rt&&p(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pt||rt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(mt||Rt),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&pt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:tt,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:st,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:mt&&y.map.isVideoTexture===!0&&oe.getTransfer(y.map.colorSpace)===de,decodeVideoTextureEmissive:Ct&&y.emissiveMap.isVideoTexture===!0&&oe.getTransfer(y.emissiveMap.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===We,flipSided:y.side===wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Nt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&y.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function m(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const N in y.defines)S.push(N),S.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(g(S,y),M(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const S=d[y.type];let N;if(S){const C=ui[S];N=l1.clone(C.uniforms)}else N=y.uniforms;return N}function v(y,S){let N=h.get(S);return N!==void 0?++N.usedTimes:(N=new V2(i,S,y,s),l.push(N),h.set(S,N)),N}function E(y){if(--y.usedTimes===0){const S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:_,acquireProgram:v,releaseProgram:E,releaseShaderCache:w,programs:l,dispose:A}}function q2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=p,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=g),t++,M}function c(u,d,p,x,m,g){const M=o(u,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function l(u,d,p,x,m,g){const M=o(u,d,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||Y2),n.length>1&&n.sort(d||Pu),s.length>1&&s.sort(d||Pu)}function f(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function j2(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Lu,i.set(n,[a])):s>=r.length?(a=new Lu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Vt};break;case"SpotLight":e={position:new P,direction:new P,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function $2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let K2=0;function J2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Q2(i){const t=new Z2,e=$2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new jt,a=new jt;function o(l){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,M=0,_=0,v=0,E=0,w=0,A=0;l.sort(J2);for(let S=0,N=l.length;S<N;S++){const C=l[S],I=C.color,D=C.intensity,U=C.distance;let z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Lr?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=I.r*D,f+=I.g*D,u+=I.b*D;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],D);A++}else if(C.isDirectionalLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,et=e.get(C);et.shadowIntensity=V.intensity,et.shadowBias=V.bias,et.shadowNormalBias=V.normalBias,et.shadowRadius=V.radius,et.shadowMapSize=V.mapSize,n.directionalShadow[d]=et,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=C.shadow.matrix,M++}n.directional[d]=O,d++}else if(C.isSpotLight){const O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(I).multiplyScalar(D),O.distance=U,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[x]=O;const V=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,V.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=V.matrix,C.castShadow){const et=e.get(C);et.shadowIntensity=V.intensity,et.shadowBias=V.bias,et.shadowNormalBias=V.normalBias,et.shadowRadius=V.radius,et.shadowMapSize=V.mapSize,n.spotShadow[x]=et,n.spotShadowMap[x]=z,v++}x++}else if(C.isRectAreaLight){const O=t.get(C);O.color.copy(I).multiplyScalar(D),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const V=C.shadow,et=e.get(C);et.shadowIntensity=V.intensity,et.shadowBias=V.bias,et.shadowNormalBias=V.normalBias,et.shadowRadius=V.radius,et.shadowMapSize=V.mapSize,et.shadowCameraNear=V.camera.near,et.shadowCameraFar=V.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=C.shadow.matrix,_++}n.point[p]=O,p++}else if(C.isHemisphereLight){const O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(D),O.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[g]=O,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const y=n.hash;(y.directionalLength!==d||y.pointLength!==p||y.spotLength!==x||y.rectAreaLength!==m||y.hemiLength!==g||y.numDirectionalShadows!==M||y.numPointShadows!==_||y.numSpotShadows!==v||y.numSpotMaps!==E||y.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,y.directionalLength=d,y.pointLength=p,y.spotLength=x,y.rectAreaLength=m,y.hemiLength=g,y.numDirectionalShadows=M,y.numPointShadows=_,y.numSpotShadows=v,y.numSpotMaps=E,y.numLightProbes=A,n.version=K2++)}function c(l,h){let f=0,u=0,d=0,p=0,x=0;const m=h.matrixWorldInverse;for(let g=0,M=l.length;g<M;g++){const _=l[g];if(_.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Du(i){const t=new Q2(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function t_(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Du(i),t.set(s,[o])):r>=a.length?(o=new Du(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`,i_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],s_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Iu=new jt,Yr=new P,Qc=new P;function r_(i,t,e){let n=new Nh;const s=new xt,r=new xt,a=new Se,o=new p1,c=new m1,l={},h=e.maxTextureSize,f={[fs]:wn,[wn]:fs,[We]:We},u=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Te;p.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ve(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let g=this.type;this.render=function(w,A,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===tp&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=da);const S=i.getRenderTarget(),N=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Oi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=g!==this.type;D&&A.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=w.length;U<z;U++){const O=w[U],V=O.shadow;if(V===void 0){Wt("WebGLShadowMap:",O,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const et=V.getFrameExtents();s.multiply(et),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,V.mapSize.y=r.y));const K=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===aa){if(O.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new pi(s.x,s.y,{format:Lr,type:zi,minFilter:qe,magFilter:qe,generateMipmaps:!1}),V.map.texture.name=O.name+".shadowMap",V.map.depthTexture=new Aa(s.x,s.y,In),V.map.depthTexture.name=O.name+".shadowMapDepth",V.map.depthTexture.format=Bi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=an,V.map.depthTexture.magFilter=an}else O.isPointLight?(V.map=new nd(s.x),V.map.depthTexture=new Cm(s.x,xi)):(V.map=new pi(s.x,s.y),V.map.depthTexture=new Aa(s.x,s.y,xi)),V.map.depthTexture.name=O.name+".shadowMap",V.map.depthTexture.format=Bi,this.type===da?(V.map.depthTexture.compareFunction=K?Rh:Ch,V.map.depthTexture.minFilter=qe,V.map.depthTexture.magFilter=qe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=an,V.map.depthTexture.magFilter=an);V.camera.updateProjectionMatrix()}const lt=V.map.isWebGLCubeRenderTarget?6:1;for(let ht=0;ht<lt;ht++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(V.map),i.clear());const st=V.getViewport(ht);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),I.viewport(a)}if(O.isPointLight){const st=V.camera,Pt=V.matrix,$t=O.distance||st.far;$t!==st.far&&(st.far=$t,st.updateProjectionMatrix()),Yr.setFromMatrixPosition(O.matrixWorld),st.position.copy(Yr),Qc.copy(st.position),Qc.add(i_[ht]),st.up.copy(s_[ht]),st.lookAt(Qc),st.updateMatrixWorld(),Pt.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Iu.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Iu,st.coordinateSystem,st.reversedDepth)}else V.updateMatrices(O);n=V.getFrustum(),v(A,y,V.camera,O,this.type)}V.isPointLightShadow!==!0&&this.type===aa&&M(V,y),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(S,N,C)};function M(w,A){const y=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new pi(s.x,s.y,{format:Lr,type:zi})),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,y,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,y,d,x,null)}function _(w,A,y,S){let N=null;const C=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)N=C;else if(N=y.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=N.uuid,D=A.uuid;let U=l[I];U===void 0&&(U={},l[I]=U);let z=U[D];z===void 0&&(z=N.clone(),U[D]=z,A.addEventListener("dispose",E)),N=z}if(N.visible=A.visible,N.wireframe=A.wireframe,S===aa?N.side=A.shadowSide!==null?A.shadowSide:A.side:N.side=A.shadowSide!==null?A.shadowSide:f[A.side],N.alphaMap=A.alphaMap,N.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,N.map=A.map,N.clipShadows=A.clipShadows,N.clippingPlanes=A.clippingPlanes,N.clipIntersection=A.clipIntersection,N.displacementMap=A.displacementMap,N.displacementScale=A.displacementScale,N.displacementBias=A.displacementBias,N.wireframeLinewidth=A.wireframeLinewidth,N.linewidth=A.linewidth,y.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const I=i.properties.get(N);I.light=y}return N}function v(w,A,y,S,N){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===aa)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const D=t.update(w),U=w.material;if(Array.isArray(U)){const z=D.groups;for(let O=0,V=z.length;O<V;O++){const et=z[O],K=U[et.materialIndex];if(K&&K.visible){const lt=_(w,K,S,N);w.onBeforeShadow(i,w,A,y,D,lt,et),i.renderBufferDirect(y,null,D,lt,w,et),w.onAfterShadow(i,w,A,y,D,lt,et)}}}else if(U.visible){const z=_(w,U,S,N);w.onBeforeShadow(i,w,A,y,D,z,null),i.renderBufferDirect(y,null,D,z,w,null),w.onAfterShadow(i,w,A,y,D,z,null)}}const I=w.children;for(let D=0,U=I.length;D<U;D++)v(I[D],A,y,S,N)}function E(w){w.target.removeEventListener("dispose",E);for(const y in l){const S=l[y],N=w.target.uuid;N in S&&(S[N].dispose(),delete S[N])}}}function a_(i,t){function e(){let k=!1;const gt=new Se;let dt=null;const Rt=new Se(0,0,0,0);return{setMask:function(ot){dt!==ot&&!k&&(i.colorMask(ot,ot,ot,ot),dt=ot)},setLocked:function(ot){k=ot},setClear:function(ot,Z,Nt,Yt,ye){ye===!0&&(ot*=Yt,Z*=Yt,Nt*=Yt),gt.set(ot,Z,Nt,Yt),Rt.equals(gt)===!1&&(i.clearColor(ot,Z,Nt,Yt),Rt.copy(gt))},reset:function(){k=!1,dt=null,Rt.set(-1,0,0,0)}}}function n(){let k=!1,gt=!1,dt=null,Rt=null,ot=null;return{setReversed:function(Z){if(gt!==Z){const Nt=t.get("EXT_clip_control");Z?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),gt=Z;const Yt=ot;ot=null,this.setClear(Yt)}},getReversed:function(){return gt},setTest:function(Z){Z?$(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(Z){dt!==Z&&!k&&(i.depthMask(Z),dt=Z)},setFunc:function(Z){if(gt&&(Z=Up[Z]),Rt!==Z){switch(Z){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Z}},setLocked:function(Z){k=Z},setClear:function(Z){ot!==Z&&(ot=Z,gt&&(Z=1-Z),i.clearDepth(Z))},reset:function(){k=!1,dt=null,Rt=null,ot=null,gt=!1}}}function s(){let k=!1,gt=null,dt=null,Rt=null,ot=null,Z=null,Nt=null,Yt=null,ye=null;return{setTest:function(fe){k||(fe?$(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(fe){gt!==fe&&!k&&(i.stencilMask(fe),gt=fe)},setFunc:function(fe,bi,Si){(dt!==fe||Rt!==bi||ot!==Si)&&(i.stencilFunc(fe,bi,Si),dt=fe,Rt=bi,ot=Si)},setOp:function(fe,bi,Si){(Z!==fe||Nt!==bi||Yt!==Si)&&(i.stencilOp(fe,bi,Si),Z=fe,Nt=bi,Yt=Si)},setLocked:function(fe){k=fe},setClear:function(fe){ye!==fe&&(i.clearStencil(fe),ye=fe)},reset:function(){k=!1,gt=null,dt=null,Rt=null,ot=null,Z=null,Nt=null,Yt=null,ye=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,d=[],p=null,x=!1,m=null,g=null,M=null,_=null,v=null,E=null,w=null,A=new Vt(0,0,0),y=0,S=!1,N=null,C=null,I=null,D=null,U=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,V=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(et)[1]),O=V>=1):et.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),O=V>=2);let K=null,lt={};const ht=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),Pt=new Se().fromArray(ht),$t=new Se().fromArray(st);function ut(k,gt,dt,Rt){const ot=new Uint8Array(4),Z=i.createTexture();i.bindTexture(k,Z),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<dt;Nt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(gt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return Z}const G={};G[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Rr),J(!1),pt(m0),$(i.CULL_FACE),j(Oi);function $(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function tt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function wt(k,gt){return f[k]!==gt?(i.bindFramebuffer(k,gt),f[k]=gt,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Mt(k,gt){let dt=d,Rt=!1;if(k){dt=u.get(gt),dt===void 0&&(dt=[],u.set(gt,dt));const ot=k.textures;if(dt.length!==ot.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,Nt=ot.length;Z<Nt;Z++)dt[Z]=i.COLOR_ATTACHMENT0+Z;dt.length=ot.length,Rt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(dt)}function mt(k){return p!==k?(i.useProgram(k),p=k,!0):!1}const Ht={[Ps]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};Ht[sp]=i.MIN,Ht[rp]=i.MAX;const St={[ap]:i.ZERO,[op]:i.ONE,[cp]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[pp]:i.SRC_ALPHA_SATURATE,[fp]:i.DST_COLOR,[hp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[pl]:i.ONE_MINUS_SRC_ALPHA,[dp]:i.ONE_MINUS_DST_COLOR,[up]:i.ONE_MINUS_DST_ALPHA,[mp]:i.CONSTANT_COLOR,[gp]:i.ONE_MINUS_CONSTANT_COLOR,[xp]:i.CONSTANT_ALPHA,[vp]:i.ONE_MINUS_CONSTANT_ALPHA};function j(k,gt,dt,Rt,ot,Z,Nt,Yt,ye,fe){if(k===Oi){x===!0&&(tt(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),k!==ep){if(k!==m||fe!==S){if((g!==Ps||v!==Ps)&&(i.blendEquation(i.FUNC_ADD),g=Ps,v=Ps),fe)switch(k){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ya:i.blendFunc(i.ONE,i.ONE);break;case g0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case x0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",k);break}else switch(k){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case g0:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case x0:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",k);break}M=null,_=null,E=null,w=null,A.set(0,0,0),y=0,m=k,S=fe}return}ot=ot||gt,Z=Z||dt,Nt=Nt||Rt,(gt!==g||ot!==v)&&(i.blendEquationSeparate(Ht[gt],Ht[ot]),g=gt,v=ot),(dt!==M||Rt!==_||Z!==E||Nt!==w)&&(i.blendFuncSeparate(St[dt],St[Rt],St[Z],St[Nt]),M=dt,_=Rt,E=Z,w=Nt),(Yt.equals(A)===!1||ye!==y)&&(i.blendColor(Yt.r,Yt.g,Yt.b,ye),A.copy(Yt),y=ye),m=k,S=!1}function nt(k,gt){k.side===We?tt(i.CULL_FACE):$(i.CULL_FACE);let dt=k.side===wn;gt&&(dt=!dt),J(dt),k.blending===Sr&&k.transparent===!1?j(Oi):j(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const Rt=k.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ct(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(k){N!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),N=k)}function pt(k){k!==Jd?($(i.CULL_FACE),k!==C&&(k===m0?i.cullFace(i.BACK):k===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),C=k}function L(k){k!==I&&(O&&i.lineWidth(k),I=k)}function Ct(k,gt,dt){k?($(i.POLYGON_OFFSET_FILL),(D!==gt||U!==dt)&&(D=gt,U=dt,a.getReversed()&&(gt=-gt),i.polygonOffset(gt,dt))):tt(i.POLYGON_OFFSET_FILL)}function ct(k){k?$(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function Lt(k){k===void 0&&(k=i.TEXTURE0+z-1),K!==k&&(i.activeTexture(k),K=k)}function rt(k,gt,dt){dt===void 0&&(K===null?dt=i.TEXTURE0+z-1:dt=K);let Rt=lt[dt];Rt===void 0&&(Rt={type:void 0,texture:void 0},lt[dt]=Rt),(Rt.type!==k||Rt.texture!==gt)&&(K!==dt&&(i.activeTexture(dt),K=dt),i.bindTexture(k,gt||G[k]),Rt.type=k,Rt.texture=gt)}function R(){const k=lt[K];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(k){ae("WebGLState:",k)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(k){ae("WebGLState:",k)}}function X(){try{i.texSubImage2D(...arguments)}catch(k){ae("WebGLState:",k)}}function Q(){try{i.texSubImage3D(...arguments)}catch(k){ae("WebGLState:",k)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ae("WebGLState:",k)}}function _t(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ae("WebGLState:",k)}}function at(){try{i.texStorage2D(...arguments)}catch(k){ae("WebGLState:",k)}}function It(){try{i.texStorage3D(...arguments)}catch(k){ae("WebGLState:",k)}}function Gt(){try{i.texImage2D(...arguments)}catch(k){ae("WebGLState:",k)}}function it(){try{i.texImage3D(...arguments)}catch(k){ae("WebGLState:",k)}}function ft(k){Pt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Pt.copy(k))}function Ut(k){$t.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),$t.copy(k))}function Ft(k,gt){let dt=l.get(gt);dt===void 0&&(dt=new WeakMap,l.set(gt,dt));let Rt=dt.get(k);Rt===void 0&&(Rt=i.getUniformBlockIndex(gt,k.name),dt.set(k,Rt))}function Et(k,gt){const Rt=l.get(gt).get(k);c.get(gt)!==Rt&&(i.uniformBlockBinding(gt,Rt,k.__bindingPointIndex),c.set(gt,Rt))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,lt={},f={},u=new WeakMap,d=[],p=null,x=!1,m=null,g=null,M=null,_=null,v=null,E=null,w=null,A=new Vt(0,0,0),y=0,S=!1,N=null,C=null,I=null,D=null,U=null,Pt.set(0,0,i.canvas.width,i.canvas.height),$t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:tt,bindFramebuffer:wt,drawBuffers:Mt,useProgram:mt,setBlending:j,setMaterial:nt,setFlipSided:J,setCullFace:pt,setLineWidth:L,setPolygonOffset:Ct,setScissorTest:ct,activeTexture:Lt,bindTexture:rt,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:F,texImage2D:Gt,texImage3D:it,updateUBOMapping:Ft,uniformBlockBinding:Et,texStorage2D:at,texStorage3D:It,texSubImage2D:X,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:_t,scissor:ft,viewport:Ut,reset:te}}function o_(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return d?new OffscreenCanvas(R,b):Ea("canvas")}function x(R,b,F){let X=1;const Q=rt(R);if((Q.width>F||Q.height>F)&&(X=F/Math.max(Q.width,Q.height)),X<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(X*Q.width),_t=Math.floor(X*Q.height);f===void 0&&(f=p(Y,_t));const at=b?p(Y,_t):f;return at.width=Y,at.height=_t,at.getContext("2d").drawImage(R,0,0,Y,_t),Wt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+_t+")."),at}else return"data"in R&&Wt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function g(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,b,F,X,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=b;if(b===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),b===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),b===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),b===i.RGBA){const _t=Q?Vo:oe.getTransfer(X);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=_t===de?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(R,b){let F;return R?b===null||b===xi||b===Sa?F=i.DEPTH24_STENCIL8:b===In?F=i.DEPTH32F_STENCIL8:b===ba&&(F=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xi||b===Sa?F=i.DEPTH_COMPONENT24:b===In?F=i.DEPTH_COMPONENT32F:b===ba&&(F=i.DEPTH_COMPONENT16),F}function E(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==qe?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){const b=R.target;b.removeEventListener("dispose",w),y(b),b.isVideoTexture&&h.delete(b)}function A(R){const b=R.target;b.removeEventListener("dispose",A),N(b)}function y(R){const b=n.get(R);if(b.__webglInit===void 0)return;const F=R.source,X=u.get(F);if(X){const Q=X[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(R),Object.keys(X).length===0&&u.delete(F)}n.remove(R)}function S(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const F=R.source,X=u.get(F);delete X[b.__cacheKey],a.memory.textures--}function N(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(b.__webglFramebuffer[X]))for(let Q=0;Q<b.__webglFramebuffer[X].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[X][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[X]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[X])}else{if(Array.isArray(b.__webglFramebuffer))for(let X=0;X<b.__webglFramebuffer.length;X++)i.deleteFramebuffer(b.__webglFramebuffer[X]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let X=0;X<b.__webglColorRenderbuffer.length;X++)b.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[X]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const F=R.textures;for(let X=0,Q=F.length;X<Q;X++){const Y=n.get(F[X]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[X])}n.remove(R)}let C=0;function I(){C=0}function D(){const R=C;return R>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function U(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function z(R,b){const F=n.get(R);if(R.isVideoTexture&&ct(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){const X=R.image;if(X===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{G(F,R,b);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function O(R,b){const F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){G(F,R,b);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function V(R,b){const F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){G(F,R,b);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function et(R,b){const F=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&F.__version!==R.version){$(F,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}const K={[Vs]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},lt={[an]:i.NEAREST,[bp]:i.NEAREST_MIPMAP_NEAREST,[Ga]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[xc]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},ht={[Ep]:i.NEVER,[Pp]:i.ALWAYS,[Tp]:i.LESS,[Ch]:i.LEQUAL,[Ap]:i.EQUAL,[Rh]:i.GEQUAL,[Cp]:i.GREATER,[Rp]:i.NOTEQUAL};function st(R,b){if(b.type===In&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===qe||b.magFilter===xc||b.magFilter===Ga||b.magFilter===Ui||b.minFilter===qe||b.minFilter===xc||b.minFilter===Ga||b.minFilter===Ui)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,K[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,lt[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,lt[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ht[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===an||b.minFilter!==Ga&&b.minFilter!==Ui||b.type===In&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Pt(R,b){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",w));const X=b.source;let Q=u.get(X);Q===void 0&&(Q={},u.set(X,Q));const Y=U(b);if(Y!==R.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[Y].usedTimes++;const _t=Q[R.__cacheKey];_t!==void 0&&(Q[R.__cacheKey].usedTimes--,_t.usedTimes===0&&S(b)),R.__cacheKey=Y,R.__webglTexture=Q[Y].texture}return F}function $t(R,b,F){return Math.floor(Math.floor(R/F)/b)}function ut(R,b,F,X){const Y=R.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,F,X,b.data);else{Y.sort((it,ft)=>it.start-ft.start);let _t=0;for(let it=1;it<Y.length;it++){const ft=Y[_t],Ut=Y[it],Ft=ft.start+ft.count,Et=$t(Ut.start,b.width,4),te=$t(ft.start,b.width,4);Ut.start<=Ft+1&&Et===te&&$t(Ut.start+Ut.count-1,b.width,4)===Et?ft.count=Math.max(ft.count,Ut.start+Ut.count-ft.start):(++_t,Y[_t]=Ut)}Y.length=_t+1;const at=i.getParameter(i.UNPACK_ROW_LENGTH),It=i.getParameter(i.UNPACK_SKIP_PIXELS),Gt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let it=0,ft=Y.length;it<ft;it++){const Ut=Y[it],Ft=Math.floor(Ut.start/4),Et=Math.ceil(Ut.count/4),te=Ft%b.width,k=Math.floor(Ft/b.width),gt=Et,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,te,k,gt,dt,F,X,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,Gt)}}function G(R,b,F){let X=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=i.TEXTURE_3D);const Q=Pt(R,b),Y=b.source;e.bindTexture(X,R.__webglTexture,i.TEXTURE0+F);const _t=n.get(Y);if(Y.version!==_t.__version||Q===!0){e.activeTexture(i.TEXTURE0+F);const at=oe.getPrimaries(oe.workingColorSpace),It=b.colorSpace===rs?null:oe.getPrimaries(b.colorSpace),Gt=b.colorSpace===rs||at===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let it=x(b.image,!1,s.maxTextureSize);it=Lt(b,it);const ft=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type);let Ft=_(b.internalFormat,ft,Ut,b.colorSpace,b.isVideoTexture);st(X,b);let Et;const te=b.mipmaps,k=b.isVideoTexture!==!0,gt=_t.__version===void 0||Q===!0,dt=Y.dataReady,Rt=E(b,it);if(b.isDepthTexture)Ft=v(b.format===Us,b.type),gt&&(k?e.texStorage2D(i.TEXTURE_2D,1,Ft,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Ft,it.width,it.height,0,ft,Ut,null));else if(b.isDataTexture)if(te.length>0){k&&gt&&e.texStorage2D(i.TEXTURE_2D,Rt,Ft,te[0].width,te[0].height);for(let ot=0,Z=te.length;ot<Z;ot++)Et=te[ot],k?dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Et.width,Et.height,ft,Ut,Et.data):e.texImage2D(i.TEXTURE_2D,ot,Ft,Et.width,Et.height,0,ft,Ut,Et.data);b.generateMipmaps=!1}else k?(gt&&e.texStorage2D(i.TEXTURE_2D,Rt,Ft,it.width,it.height),dt&&ut(b,it,ft,Ut)):e.texImage2D(i.TEXTURE_2D,0,Ft,it.width,it.height,0,ft,Ut,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Ft,te[0].width,te[0].height,it.depth);for(let ot=0,Z=te.length;ot<Z;ot++)if(Et=te[ot],b.format!==Un)if(ft!==null)if(k){if(dt)if(b.layerUpdates.size>0){const Nt=hu(Et.width,Et.height,b.format,b.type);for(const Yt of b.layerUpdates){const ye=Et.data.subarray(Yt*Nt/Et.data.BYTES_PER_ELEMENT,(Yt+1)*Nt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Yt,Et.width,Et.height,1,ft,ye)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Et.width,Et.height,it.depth,ft,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Ft,Et.width,Et.height,it.depth,0,Et.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Et.width,Et.height,it.depth,ft,Ut,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Ft,Et.width,Et.height,it.depth,0,ft,Ut,Et.data)}else{k&&gt&&e.texStorage2D(i.TEXTURE_2D,Rt,Ft,te[0].width,te[0].height);for(let ot=0,Z=te.length;ot<Z;ot++)Et=te[ot],b.format!==Un?ft!==null?k?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Et.width,Et.height,ft,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Ft,Et.width,Et.height,0,Et.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Et.width,Et.height,ft,Ut,Et.data):e.texImage2D(i.TEXTURE_2D,ot,Ft,Et.width,Et.height,0,ft,Ut,Et.data)}else if(b.isDataArrayTexture)if(k){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Ft,it.width,it.height,it.depth),dt)if(b.layerUpdates.size>0){const ot=hu(it.width,it.height,b.format,b.type);for(const Z of b.layerUpdates){const Nt=it.data.subarray(Z*ot/it.data.BYTES_PER_ELEMENT,(Z+1)*ot/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,it.width,it.height,1,ft,Ut,Nt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Ut,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,it.width,it.height,it.depth,0,ft,Ut,it.data);else if(b.isData3DTexture)k?(gt&&e.texStorage3D(i.TEXTURE_3D,Rt,Ft,it.width,it.height,it.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Ut,it.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,it.width,it.height,it.depth,0,ft,Ut,it.data);else if(b.isFramebufferTexture){if(gt)if(k)e.texStorage2D(i.TEXTURE_2D,Rt,Ft,it.width,it.height);else{let ot=it.width,Z=it.height;for(let Nt=0;Nt<Rt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,Ft,ot,Z,0,ft,Ut,null),ot>>=1,Z>>=1}}else if(te.length>0){if(k&&gt){const ot=rt(te[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Ft,ot.width,ot.height)}for(let ot=0,Z=te.length;ot<Z;ot++)Et=te[ot],k?dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ft,Ut,Et):e.texImage2D(i.TEXTURE_2D,ot,Ft,ft,Ut,Et);b.generateMipmaps=!1}else if(k){if(gt){const ot=rt(it);e.texStorage2D(i.TEXTURE_2D,Rt,Ft,ot.width,ot.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ut,it)}else e.texImage2D(i.TEXTURE_2D,0,Ft,ft,Ut,it);m(b)&&g(X),_t.__version=Y.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function $(R,b,F){if(b.image.length!==6)return;const X=Pt(R,b),Q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+F);const Y=n.get(Q);if(Q.version!==Y.__version||X===!0){e.activeTexture(i.TEXTURE0+F);const _t=oe.getPrimaries(oe.workingColorSpace),at=b.colorSpace===rs?null:oe.getPrimaries(b.colorSpace),It=b.colorSpace===rs||_t===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Gt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let Z=0;Z<6;Z++)!Gt&&!it?ft[Z]=x(b.image[Z],!0,s.maxCubemapSize):ft[Z]=it?b.image[Z].image:b.image[Z],ft[Z]=Lt(b,ft[Z]);const Ut=ft[0],Ft=r.convert(b.format,b.colorSpace),Et=r.convert(b.type),te=_(b.internalFormat,Ft,Et,b.colorSpace),k=b.isVideoTexture!==!0,gt=Y.__version===void 0||X===!0,dt=Q.dataReady;let Rt=E(b,Ut);st(i.TEXTURE_CUBE_MAP,b);let ot;if(Gt){k&&gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,te,Ut.width,Ut.height);for(let Z=0;Z<6;Z++){ot=ft[Z].mipmaps;for(let Nt=0;Nt<ot.length;Nt++){const Yt=ot[Nt];b.format!==Un?Ft!==null?k?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Nt,0,0,Yt.width,Yt.height,Ft,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Nt,te,Yt.width,Yt.height,0,Yt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Nt,0,0,Yt.width,Yt.height,Ft,Et,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Nt,te,Yt.width,Yt.height,0,Ft,Et,Yt.data)}}}else{if(ot=b.mipmaps,k&&gt){ot.length>0&&Rt++;const Z=rt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,te,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(it){k?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ft[Z].width,ft[Z].height,Ft,Et,ft[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,te,ft[Z].width,ft[Z].height,0,Ft,Et,ft[Z].data);for(let Nt=0;Nt<ot.length;Nt++){const ye=ot[Nt].image[Z].image;k?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Nt+1,0,0,ye.width,ye.height,Ft,Et,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Nt+1,te,ye.width,ye.height,0,Ft,Et,ye.data)}}else{k?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ft,Et,ft[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,te,Ft,Et,ft[Z]);for(let Nt=0;Nt<ot.length;Nt++){const Yt=ot[Nt];k?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Nt+1,0,0,Ft,Et,Yt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Nt+1,te,Ft,Et,Yt.image[Z])}}}m(b)&&g(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function tt(R,b,F,X,Q,Y){const _t=r.convert(F.format,F.colorSpace),at=r.convert(F.type),It=_(F.internalFormat,_t,at,F.colorSpace),Gt=n.get(b),it=n.get(F);if(it.__renderTarget=b,!Gt.__hasExternalTextures){const ft=Math.max(1,b.width>>Y),Ut=Math.max(1,b.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,It,ft,Ut,b.depth,0,_t,at,null):e.texImage2D(Q,Y,It,ft,Ut,0,_t,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Q,it.__webglTexture,0,L(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Q,it.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(R,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const X=b.depthTexture,Q=X&&X.isDepthTexture?X.type:null,Y=v(b.stencilBuffer,Q),_t=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,L(b),Y,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,L(b),Y,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Y,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,R)}else{const X=b.textures;for(let Q=0;Q<X.length;Q++){const Y=X[Q],_t=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),It=_(Y.internalFormat,_t,at,Y.colorSpace);Ct(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,L(b),It,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,L(b),It,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,It,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(R,b,F){const X=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(b.depthTexture);if(Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,b.depthTexture.addEventListener("dispose",w)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),st(i.TEXTURE_CUBE_MAP,b.depthTexture);const Gt=r.convert(b.depthTexture.format),it=r.convert(b.depthTexture.type);let ft;b.depthTexture.format===Bi?ft=i.DEPTH_COMPONENT24:b.depthTexture.format===Us&&(ft=i.DEPTH24_STENCIL8);for(let Ut=0;Ut<6;Ut++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,ft,b.width,b.height,0,Gt,it,null)}}else z(b.depthTexture,0);const Y=Q.__webglTexture,_t=L(b),at=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,It=b.depthTexture.format===Us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Bi)Ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,at,Y,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,It,at,Y,0);else if(b.depthTexture.format===Us)Ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,at,Y,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,It,at,Y,0);else throw new Error("Unknown depthTexture format")}function mt(R){const b=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const X=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",Q)};X.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=X}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(F)for(let X=0;X<6;X++)Mt(b.__webglFramebuffer[X],R,X);else{const X=R.texture.mipmaps;X&&X.length>0?Mt(b.__webglFramebuffer[0],R,0):Mt(b.__webglFramebuffer,R,0)}else if(F){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=i.createRenderbuffer(),wt(b.__webglDepthbuffer[X],R,!1);else{const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else{const X=R.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),wt(b.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(R,b,F){const X=n.get(R);b!==void 0&&tt(X.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&mt(R)}function St(R){const b=R.texture,F=n.get(R),X=n.get(b);R.addEventListener("dispose",A);const Q=R.textures,Y=R.isWebGLCubeRenderTarget===!0,_t=Q.length>1;if(_t||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=b.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[at]=[];for(let It=0;It<b.mipmaps.length;It++)F.__webglFramebuffer[at][It]=i.createFramebuffer()}else F.__webglFramebuffer[at]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)F.__webglFramebuffer[at]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(_t)for(let at=0,It=Q.length;at<It;at++){const Gt=n.get(Q[at]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ct(R)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let at=0;at<Q.length;at++){const It=Q[at];F.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[at]);const Gt=r.convert(It.format,It.colorSpace),it=r.convert(It.type),ft=_(It.internalFormat,Gt,it,It.colorSpace,R.isXRRenderTarget===!0),Ut=L(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,ft,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,F.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(F.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),st(i.TEXTURE_CUBE_MAP,b);for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)tt(F.__webglFramebuffer[at][It],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It);else tt(F.__webglFramebuffer[at],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(b)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let at=0,It=Q.length;at<It;at++){const Gt=Q[at],it=n.get(Gt);let ft=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),st(ft,Gt),tt(F.__webglFramebuffer,R,Gt,i.COLOR_ATTACHMENT0+at,ft,0),m(Gt)&&g(ft)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,X.__webglTexture),st(at,b),b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)tt(F.__webglFramebuffer[It],R,b,i.COLOR_ATTACHMENT0,at,It);else tt(F.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,at,0);m(b)&&g(at),e.unbindTexture()}R.depthBuffer&&mt(R)}function j(R){const b=R.textures;for(let F=0,X=b.length;F<X;F++){const Q=b[F];if(m(Q)){const Y=M(R),_t=n.get(Q).__webglTexture;e.bindTexture(Y,_t),g(Y),e.unbindTexture()}}}const nt=[],J=[];function pt(R){if(R.samples>0){if(Ct(R)===!1){const b=R.textures,F=R.width,X=R.height;let Q=i.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(R),at=b.length>1;if(at)for(let Gt=0;Gt<b.length;Gt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);const It=R.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Gt=0;Gt<b.length;Gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Gt]);const it=n.get(b[Gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,F,X,0,0,F,X,Q,i.NEAREST),c===!0&&(nt.length=0,J.length=0,nt.push(i.COLOR_ATTACHMENT0+Gt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(nt.push(Y),J.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Gt=0;Gt<b.length;Gt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Gt]);const it=n.get(b[Gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function L(R){return Math.min(s.maxSamples,R.samples)}function Ct(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ct(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Lt(R,b){const F=R.colorSpace,X=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Dr&&F!==rs&&(oe.getTransfer(F)===de?(X!==Un||Q!==Pn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",F)),b}function rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=et,this.rebindTextures=Ht,this.setupRenderTarget=St,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Ct,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function c_(i,t){function e(n,s=rs){let r;const a=oe.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===bh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Af)return i.BYTE;if(n===Cf)return i.SHORT;if(n===ba)return i.UNSIGNED_SHORT;if(n===yh)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===Lf)return i.ALPHA;if(n===Df)return i.RGB;if(n===Un)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===wh)return i.RED;if(n===Eh)return i.RED_INTEGER;if(n===Lr)return i.RG;if(n===Th)return i.RG_INTEGER;if(n===Ah)return i.RGBA_INTEGER;if(n===Po||n===Lo||n===Do||n===Io)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Sl||n===wl||n===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return r.COMPRESSED_R11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ll)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Il||n===Ul||n===Nl||n===Fl||n===Ol||n===kl||n===zl||n===Bl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yl||n===jl||n===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yl)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Kl||n===Jl||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`;class u_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Vf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Mn({vertexShader:l_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f_ extends Fr{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new u_,g={},M=e.getContextAttributes();let _=null,v=null;const E=[],w=[],A=new xt;let y=null;const S=new kn;S.viewport=new Se;const N=new kn;N.viewport=new Se;const C=[S,N],I=new w1;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=E[G];return $===void 0&&($=new Sc,E[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=E[G];return $===void 0&&($=new Sc,E[G]=$),$.getGripSpace()},this.getHand=function(G){let $=E[G];return $===void 0&&($=new Sc,E[G]=$),$.getHandSpace()};function z(G){const $=w.indexOf(G.inputSource);if($===-1)return;const tt=E[$];tt!==void 0&&(tt.update(G.inputSource,G.frame,l||a),tt.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let G=0;G<E.length;G++){const $=w[G];$!==null&&(w[G]=null,E[G].disconnect($))}D=null,U=null,m.reset();for(const G in g)delete g[G];t.setRenderTarget(_),d=null,u=null,f=null,s=null,v=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,wt=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=M.stencil?Us:Bi,wt=M.stencil?Sa:xi);const mt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new pi(u.textureWidth,u.textureHeight,{format:Un,type:Pn,depthTexture:new Aa(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const tt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new pi(d.framebufferWidth,d.framebufferHeight,{format:Un,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(G){for(let $=0;$<G.removed.length;$++){const tt=G.removed[$],wt=w.indexOf(tt);wt>=0&&(w[wt]=null,E[wt].disconnect(tt))}for(let $=0;$<G.added.length;$++){const tt=G.added[$];let wt=w.indexOf(tt);if(wt===-1){for(let mt=0;mt<E.length;mt++)if(mt>=w.length){w.push(tt),wt=mt;break}else if(w[mt]===null){w[mt]=tt,wt=mt;break}if(wt===-1)break}const Mt=E[wt];Mt&&Mt.connect(tt)}}const et=new P,K=new P;function lt(G,$,tt){et.setFromMatrixPosition($.matrixWorld),K.setFromMatrixPosition(tt.matrixWorld);const wt=et.distanceTo(K),Mt=$.projectionMatrix.elements,mt=tt.projectionMatrix.elements,Ht=Mt[14]/(Mt[10]-1),St=Mt[14]/(Mt[10]+1),j=(Mt[9]+1)/Mt[5],nt=(Mt[9]-1)/Mt[5],J=(Mt[8]-1)/Mt[0],pt=(mt[8]+1)/mt[0],L=Ht*J,Ct=Ht*pt,ct=wt/(-J+pt),Lt=ct*-J;if($.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Lt),G.translateZ(ct),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Mt[10]===-1)G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const rt=Ht+ct,R=St+ct,b=L-Lt,F=Ct+(wt-Lt),X=j*St/R*rt,Q=nt*St/R*rt;G.projectionMatrix.makePerspective(b,F,X,Q,rt,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ht(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let $=G.near,tt=G.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(tt=m.depthFar)),I.near=N.near=S.near=$,I.far=N.far=S.far=tt,(D!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=G.layers.mask|6,S.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;const wt=G.parent,Mt=I.cameras;ht(I,wt);for(let mt=0;mt<Mt.length;mt++)ht(Mt[mt],wt);Mt.length===2?lt(I,S,N):I.projectionMatrix.copy(S.projectionMatrix),st(G,I,wt)};function st(G,$,tt){tt===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(tt.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ta*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(G){c=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(G){return g[G]};let Pt=null;function $t(G,$){if(h=$.getViewerPose(l||a),p=$,h!==null){const tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let wt=!1;tt.length!==I.cameras.length&&(I.cameras.length=0,wt=!0);for(let St=0;St<tt.length;St++){const j=tt[St];let nt=null;if(d!==null)nt=d.getViewport(j);else{const pt=f.getViewSubImage(u,j);nt=pt.viewport,St===0&&(t.setRenderTargetTextures(v,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(v))}let J=C[St];J===void 0&&(J=new kn,J.layers.enable(St),J.viewport=new Se,C[St]=J),J.matrix.fromArray(j.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(j.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(nt.x,nt.y,nt.width,nt.height),St===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),wt===!0&&I.cameras.push(J)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();const St=f.getDepthInformation(tt[0]);St&&St.isValid&&St.texture&&m.init(St,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let St=0;St<tt.length;St++){const j=tt[St].camera;if(j){let nt=g[j];nt||(nt=new Vf,g[j]=nt);const J=f.getCameraImage(j);nt.sourceTexture=J}}}}for(let tt=0;tt<E.length;tt++){const wt=w[tt],Mt=E[tt];wt!==null&&Mt!==void 0&&Mt.update(wt,$,l||a)}Pt&&Pt(G,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}const ut=new ed;ut.setAnimationLoop($t),this.setAnimationLoop=function(G){Pt=G},this.dispose=function(){}}}const Es=new Yn,d_=new jt;function p_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Kf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,_,v){g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,M,_):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=t.get(g),_=M.envMap,v=M.envMapRotation;_&&(m.envMap.value=_,Es.copy(v),Es.x*=-1,Es.y*=-1,Es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),m.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(Es)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,M,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const v=_.program;n.uniformBlockBinding(M,v)}function l(M,_){let v=s[M.id];v===void 0&&(p(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));const E=_.program;n.updateUBOMapping(M,E);const w=t.render.frame;r[M.id]!==w&&(u(M),r[M.id]=w)}function h(M){const _=f();M.__bindingPointIndex=_;const v=i.createBuffer(),E=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return ae("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const _=s[M.id],v=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=v.length;w<A;w++){const y=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,N=y.length;S<N;S++){const C=y[S];if(d(C,w,S,E)===!0){const I=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let U=0;for(let z=0;z<D.length;z++){const O=D[z],V=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,I+U,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,U),U+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,_,v,E){const w=M.value,A=_+"_"+v;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{const y=E[A];if(typeof w=="number"||typeof w=="boolean"){if(y!==w)return E[A]=w,!0}else if(y.equals(w)===!1)return y.copy(w),!0}return!1}function p(M){const _=M.uniforms;let v=0;const E=16;for(let A=0,y=_.length;A<y;A++){const S=Array.isArray(_[A])?_[A]:[_[A]];for(let N=0,C=S.length;N<C;N++){const I=S[N],D=Array.isArray(I.value)?I.value:[I.value];for(let U=0,z=D.length;U<z;U++){const O=D[U],V=x(O),et=v%E,K=et%V.boundary,lt=et+K;v+=K,lt!==0&&E-lt<V.storage&&(v+=E-lt),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=V.storage}}}const w=v%E;return w>0&&(v+=E-w),M.__size=v,M.__cache={},this}function x(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Wt("WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:g}}const g_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let oi=null;function x_(){return oi===null&&(oi=new Ws(g_,16,16,Lr,zi),oi.name="DFG_LUT",oi.minFilter=qe,oi.magFilter=qe,oi.wrapS=Ii,oi.wrapT=Ii,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}class v_{constructor(t={}){const{canvas:e=Dp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=d,m=new Set([Ah,Th,Eh]),g=new Set([Pn,xi,ba,Sa,bh,Sh]),M=new Uint32Array(4),_=new Int32Array(4);let v=null,E=null;const w=[],A=[];let y=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let N=!1;this._outputColorSpace=_n;let C=0,I=0,D=null,U=-1,z=null;const O=new Se,V=new Se;let et=null;const K=new Vt(0);let lt=0,ht=e.width,st=e.height,Pt=1,$t=null,ut=null;const G=new Se(0,0,ht,st),$=new Se(0,0,ht,st);let tt=!1;const wt=new Nh;let Mt=!1,mt=!1;const Ht=new jt,St=new P,j=new Se,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function pt(){return D===null?Pt:1}let L=n;function Ct(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mh}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",ye,!1),L===null){const B="webgl2";if(L=Ct(B,T),L===null)throw Ct(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw ae("WebGLRenderer: "+T.message),T}let ct,Lt,rt,R,b,F,X,Q,Y,_t,at,It,Gt,it,ft,Ut,Ft,Et,te,k,gt,dt,Rt;function ot(){ct=new vv(L),ct.init(),gt=new c_(L,ct),Lt=new hv(L,ct,t,gt),rt=new a_(L,ct),Lt.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),R=new yv(L),b=new q2,F=new o_(L,ct,rt,b,Lt,gt,R),X=new xv(S),Q=new T1(L),dt=new cv(L,Q),Y=new _v(L,Q,R,dt),_t=new Sv(L,Y,Q,dt,R),Et=new bv(L,Lt,F),ft=new uv(b),at=new X2(S,X,ct,Lt,dt,ft),It=new p_(S,b),Gt=new j2,it=new t_(ct),Ft=new ov(S,X,rt,_t,p,c),Ut=new r_(S,_t,Lt),Rt=new m_(L,R,Lt,rt),te=new lv(L,ct,R),k=new Mv(L,ct,R),R.programs=at.programs,S.capabilities=Lt,S.extensions=ct,S.properties=b,S.renderLists=Gt,S.shadowMap=Ut,S.state=rt,S.info=R}ot(),x!==Pn&&(y=new Ev(x,e.width,e.height,s,r));const Z=new f_(S,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Pt},this.setPixelRatio=function(T){T!==void 0&&(Pt=T,this.setSize(ht,st,!1))},this.getSize=function(T){return T.set(ht,st)},this.setSize=function(T,B,q=!0){if(Z.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=T,st=B,e.width=Math.floor(T*Pt),e.height=Math.floor(B*Pt),q===!0&&(e.style.width=T+"px",e.style.height=B+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(ht*Pt,st*Pt).floor()},this.setDrawingBufferSize=function(T,B,q){ht=T,st=B,Pt=q,e.width=Math.floor(T*q),e.height=Math.floor(B*q),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===Pn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(O)},this.getViewport=function(T){return T.copy(G)},this.setViewport=function(T,B,q,W){T.isVector4?G.set(T.x,T.y,T.z,T.w):G.set(T,B,q,W),rt.viewport(O.copy(G).multiplyScalar(Pt).round())},this.getScissor=function(T){return T.copy($)},this.setScissor=function(T,B,q,W){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,B,q,W),rt.scissor(V.copy($).multiplyScalar(Pt).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(T){rt.setScissorTest(tt=T)},this.setOpaqueSort=function(T){$t=T},this.setTransparentSort=function(T){ut=T},this.getClearColor=function(T){return T.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,q=!0){let W=0;if(T){let H=!1;if(D!==null){const yt=D.texture.format;H=m.has(yt)}if(H){const yt=D.texture.type,Tt=g.has(yt),bt=Ft.getClearColor(),Ot=Ft.getClearAlpha(),zt=bt.r,Zt=bt.g,ee=bt.b;Tt?(M[0]=zt,M[1]=Zt,M[2]=ee,M[3]=Ot,L.clearBufferuiv(L.COLOR,0,M)):(_[0]=zt,_[1]=Zt,_[2]=ee,_[3]=Ot,L.clearBufferiv(L.COLOR,0,_))}else W|=L.COLOR_BUFFER_BIT}B&&(W|=L.DEPTH_BUFFER_BIT),q&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",ye,!1),Ft.dispose(),Gt.dispose(),it.dispose(),b.dispose(),X.dispose(),_t.dispose(),dt.dispose(),Rt.dispose(),at.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Jh),Z.removeEventListener("sessionend",Qh),xs.stop()};function Nt(T){T.preventDefault(),S0("WebGLRenderer: Context Lost."),N=!0}function Yt(){S0("WebGLRenderer: Context Restored."),N=!1;const T=R.autoReset,B=Ut.enabled,q=Ut.autoUpdate,W=Ut.needsUpdate,H=Ut.type;ot(),R.autoReset=T,Ut.enabled=B,Ut.autoUpdate=q,Ut.needsUpdate=W,Ut.type=H}function ye(T){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function fe(T){const B=T.target;B.removeEventListener("dispose",fe),bi(B)}function bi(T){Si(T),b.remove(T)}function Si(T){const B=b.get(T).programs;B!==void 0&&(B.forEach(function(q){at.releaseProgram(q)}),T.isShaderMaterial&&at.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,q,W,H,yt){B===null&&(B=nt);const Tt=H.isMesh&&H.matrixWorld.determinant()<0,bt=Rd(T,B,q,W,H);rt.setMaterial(W,Tt);let Ot=q.index,zt=1;if(W.wireframe===!0){if(Ot=Y.getWireframeAttribute(q),Ot===void 0)return;zt=2}const Zt=q.drawRange,ee=q.attributes.position;let Bt=Zt.start*zt,ge=(Zt.start+Zt.count)*zt;yt!==null&&(Bt=Math.max(Bt,yt.start*zt),ge=Math.min(ge,(yt.start+yt.count)*zt)),Ot!==null?(Bt=Math.max(Bt,0),ge=Math.min(ge,Ot.count)):ee!=null&&(Bt=Math.max(Bt,0),ge=Math.min(ge,ee.count));const Ie=ge-Bt;if(Ie<0||Ie===1/0)return;dt.setup(H,W,bt,q,Ot);let Re,xe=te;if(Ot!==null&&(Re=Q.get(Ot),xe=k,xe.setIndex(Re)),H.isMesh)W.wireframe===!0?(rt.setLineWidth(W.wireframeLinewidth*pt()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(H.isLine){let cn=W.linewidth;cn===void 0&&(cn=1),rt.setLineWidth(cn*pt()),H.isLineSegments?xe.setMode(L.LINES):H.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else H.isPoints?xe.setMode(L.POINTS):H.isSprite&&xe.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Go("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))xe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const cn=H._multiDrawStarts,kt=H._multiDrawCounts,En=H._multiDrawCount,ce=Ot?Q.get(Ot).bytesPerElement:1,Zn=b.get(W).currentProgram.getUniforms();for(let ri=0;ri<En;ri++)Zn.setValue(L,"_gl_DrawID",ri),xe.render(cn[ri]/ce,kt[ri])}else if(H.isInstancedMesh)xe.renderInstances(Bt,Ie,H.count);else if(q.isInstancedBufferGeometry){const cn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,kt=Math.min(q.instanceCount,cn);xe.renderInstances(Bt,Ie,kt)}else xe.render(Bt,Ie)};function Kh(T,B,q){T.transparent===!0&&T.side===We&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,Ba(T,B,q),T.side=fs,T.needsUpdate=!0,Ba(T,B,q),T.side=We):Ba(T,B,q)}this.compile=function(T,B,q=null){q===null&&(q=T),E=it.get(q),E.init(B),A.push(E),q.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),T!==q&&T.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights();const W=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const yt=H.material;if(yt)if(Array.isArray(yt))for(let Tt=0;Tt<yt.length;Tt++){const bt=yt[Tt];Kh(bt,q,H),W.add(bt)}else Kh(yt,q,H),W.add(yt)}),E=A.pop(),W},this.compileAsync=function(T,B,q=null){const W=this.compile(T,B,q);return new Promise(H=>{function yt(){if(W.forEach(function(Tt){b.get(Tt).currentProgram.isReady()&&W.delete(Tt)}),W.size===0){H(T);return}setTimeout(yt,10)}ct.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let rc=null;function Cd(T){rc&&rc(T)}function Jh(){xs.stop()}function Qh(){xs.start()}const xs=new ed;xs.setAnimationLoop(Cd),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(T){rc=T,Z.setAnimationLoop(T),T===null?xs.stop():xs.start()},Z.addEventListener("sessionstart",Jh),Z.addEventListener("sessionend",Qh),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;const q=Z.enabled===!0&&Z.isPresenting===!0,W=y!==null&&(D===null||q)&&y.begin(S,D);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,B,D),E=it.get(T,A.length),E.init(B),A.push(E),Ht.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),wt.setFromProjectionMatrix(Ht,fi,B.reversedDepth),mt=this.localClippingEnabled,Mt=ft.init(this.clippingPlanes,mt),v=Gt.get(T,w.length),v.init(),w.push(v),Z.enabled===!0&&Z.isPresenting===!0){const Tt=S.xr.getDepthSensingMesh();Tt!==null&&ac(Tt,B,-1/0,S.sortObjects)}ac(T,B,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort($t,ut),J=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,J&&Ft.addToRenderList(v,T),this.info.render.frame++,Mt===!0&&ft.beginShadows();const H=E.state.shadowsArray;if(Ut.render(H,T,B),Mt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&y.hasRenderPass())===!1){const Tt=v.opaque,bt=v.transmissive;if(E.setupLights(),B.isArrayCamera){const Ot=B.cameras;if(bt.length>0)for(let zt=0,Zt=Ot.length;zt<Zt;zt++){const ee=Ot[zt];e0(Tt,bt,T,ee)}J&&Ft.render(T);for(let zt=0,Zt=Ot.length;zt<Zt;zt++){const ee=Ot[zt];t0(v,T,ee,ee.viewport)}}else bt.length>0&&e0(Tt,bt,T,B),J&&Ft.render(T),t0(v,T,B)}D!==null&&I===0&&(F.updateMultisampleRenderTarget(D),F.updateRenderTargetMipmap(D)),W&&y.end(S),T.isScene===!0&&T.onAfterRender(S,T,B),dt.resetDefaultState(),U=-1,z=null,A.pop(),A.length>0?(E=A[A.length-1],Mt===!0&&ft.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?v=w[w.length-1]:v=null};function ac(T,B,q,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||wt.intersectsSprite(T)){W&&j.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ht);const Tt=_t.update(T),bt=T.material;bt.visible&&v.push(T,Tt,bt,q,j.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||wt.intersectsObject(T))){const Tt=_t.update(T),bt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),j.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),j.copy(Tt.boundingSphere.center)),j.applyMatrix4(T.matrixWorld).applyMatrix4(Ht)),Array.isArray(bt)){const Ot=Tt.groups;for(let zt=0,Zt=Ot.length;zt<Zt;zt++){const ee=Ot[zt],Bt=bt[ee.materialIndex];Bt&&Bt.visible&&v.push(T,Tt,Bt,q,j.z,ee)}}else bt.visible&&v.push(T,Tt,bt,q,j.z,null)}}const yt=T.children;for(let Tt=0,bt=yt.length;Tt<bt;Tt++)ac(yt[Tt],B,q,W)}function t0(T,B,q,W){const{opaque:H,transmissive:yt,transparent:Tt}=T;E.setupLightsView(q),Mt===!0&&ft.setGlobalState(S.clippingPlanes,q),W&&rt.viewport(O.copy(W)),H.length>0&&za(H,B,q),yt.length>0&&za(yt,B,q),Tt.length>0&&za(Tt,B,q),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function e0(T,B,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){const Bt=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new pi(1,1,{generateMipmaps:!0,type:Bt?zi:Pn,minFilter:Ui,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace})}const yt=E.state.transmissionRenderTarget[W.id],Tt=W.viewport||O;yt.setSize(Tt.z*S.transmissionResolutionScale,Tt.w*S.transmissionResolutionScale);const bt=S.getRenderTarget(),Ot=S.getActiveCubeFace(),zt=S.getActiveMipmapLevel();S.setRenderTarget(yt),S.getClearColor(K),lt=S.getClearAlpha(),lt<1&&S.setClearColor(16777215,.5),S.clear(),J&&Ft.render(q);const Zt=S.toneMapping;S.toneMapping=di;const ee=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Mt===!0&&ft.setGlobalState(S.clippingPlanes,W),za(T,q,W),F.updateMultisampleRenderTarget(yt),F.updateRenderTargetMipmap(yt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ge=0,Ie=B.length;ge<Ie;ge++){const Re=B[ge],{object:xe,geometry:cn,material:kt,group:En}=Re;if(kt.side===We&&xe.layers.test(W.layers)){const ce=kt.side;kt.side=wn,kt.needsUpdate=!0,n0(xe,q,W,cn,kt,En),kt.side=ce,kt.needsUpdate=!0,Bt=!0}}Bt===!0&&(F.updateMultisampleRenderTarget(yt),F.updateRenderTargetMipmap(yt))}S.setRenderTarget(bt,Ot,zt),S.setClearColor(K,lt),ee!==void 0&&(W.viewport=ee),S.toneMapping=Zt}function za(T,B,q){const W=B.isScene===!0?B.overrideMaterial:null;for(let H=0,yt=T.length;H<yt;H++){const Tt=T[H],{object:bt,geometry:Ot,group:zt}=Tt;let Zt=Tt.material;Zt.allowOverride===!0&&W!==null&&(Zt=W),bt.layers.test(q.layers)&&n0(bt,B,q,Ot,Zt,zt)}}function n0(T,B,q,W,H,yt){T.onBeforeRender(S,B,q,W,H,yt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(S,B,q,W,T,yt),H.transparent===!0&&H.side===We&&H.forceSinglePass===!1?(H.side=wn,H.needsUpdate=!0,S.renderBufferDirect(q,B,W,H,T,yt),H.side=fs,H.needsUpdate=!0,S.renderBufferDirect(q,B,W,H,T,yt),H.side=We):S.renderBufferDirect(q,B,W,H,T,yt),T.onAfterRender(S,B,q,W,H,yt)}function Ba(T,B,q){B.isScene!==!0&&(B=nt);const W=b.get(T),H=E.state.lights,yt=E.state.shadowsArray,Tt=H.state.version,bt=at.getParameters(T,H.state,yt,B,q),Ot=at.getProgramCacheKey(bt);let zt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;const Zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=X.get(T.envMap||W.environment,Zt),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",fe),zt=new Map,W.programs=zt);let ee=zt.get(Ot);if(ee!==void 0){if(W.currentProgram===ee&&W.lightsStateVersion===Tt)return s0(T,bt),ee}else bt.uniforms=at.getUniforms(T),T.onBeforeCompile(bt,S),ee=at.acquireProgram(bt,Ot),zt.set(Ot,ee),W.uniforms=bt.uniforms;const Bt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=ft.uniform),s0(T,bt),W.needsLights=Ld(T),W.lightsStateVersion=Tt,W.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=ee,W.uniformsList=null,ee}function i0(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Uo.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function s0(T,B){const q=b.get(T);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Rd(T,B,q,W,H){B.isScene!==!0&&(B=nt),F.resetTextureUnits();const yt=B.fog,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,bt=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Dr,Ot=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,zt=X.get(W.envMap||Tt,Ot),Zt=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ee=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Bt=!!q.morphAttributes.position,ge=!!q.morphAttributes.normal,Ie=!!q.morphAttributes.color;let Re=di;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Re=S.toneMapping);const xe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,cn=xe!==void 0?xe.length:0,kt=b.get(W),En=E.state.lights;if(Mt===!0&&(mt===!0||T!==z)){const Ze=T===z&&W.id===U;ft.setState(W,T,Ze)}let ce=!1;W.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==En.state.version||kt.outputColorSpace!==bt||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==zt||W.fog===!0&&kt.fog!==yt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ft.numPlanes||kt.numIntersection!==ft.numIntersection)||kt.vertexAlphas!==Zt||kt.vertexTangents!==ee||kt.morphTargets!==Bt||kt.morphNormals!==ge||kt.morphColors!==Ie||kt.toneMapping!==Re||kt.morphTargetsCount!==cn)&&(ce=!0):(ce=!0,kt.__version=W.version);let Zn=kt.currentProgram;ce===!0&&(Zn=Ba(W,B,H));let ri=!1,vs=!1,Xs=!1;const _e=Zn.getUniforms(),sn=kt.uniforms;if(rt.useProgram(Zn.program)&&(ri=!0,vs=!0,Xs=!0),W.id!==U&&(U=W.id,vs=!0),ri||z!==T){rt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_e.setValue(L,"projectionMatrix",T.projectionMatrix),_e.setValue(L,"viewMatrix",T.matrixWorldInverse);const qi=_e.map.cameraPosition;qi!==void 0&&qi.setValue(L,St.setFromMatrixPosition(T.matrixWorld)),Lt.logarithmicDepthBuffer&&_e.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_e.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),z!==T&&(z=T,vs=!0,Xs=!0)}if(kt.needsLights&&(En.state.directionalShadowMap.length>0&&_e.setValue(L,"directionalShadowMap",En.state.directionalShadowMap,F),En.state.spotShadowMap.length>0&&_e.setValue(L,"spotShadowMap",En.state.spotShadowMap,F),En.state.pointShadowMap.length>0&&_e.setValue(L,"pointShadowMap",En.state.pointShadowMap,F)),H.isSkinnedMesh){_e.setOptional(L,H,"bindMatrix"),_e.setOptional(L,H,"bindMatrixInverse");const Ze=H.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),_e.setValue(L,"boneTexture",Ze.boneTexture,F))}H.isBatchedMesh&&(_e.setOptional(L,H,"batchingTexture"),_e.setValue(L,"batchingTexture",H._matricesTexture,F),_e.setOptional(L,H,"batchingIdTexture"),_e.setValue(L,"batchingIdTexture",H._indirectTexture,F),_e.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&_e.setValue(L,"batchingColorTexture",H._colorsTexture,F));const Xi=q.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&Et.update(H,q,Zn),(vs||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,_e.setValue(L,"receiveShadow",H.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(sn.envMapIntensity.value=B.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=x_()),vs&&(_e.setValue(L,"toneMappingExposure",S.toneMappingExposure),kt.needsLights&&Pd(sn,Xs),yt&&W.fog===!0&&It.refreshFogUniforms(sn,yt),It.refreshMaterialUniforms(sn,W,Pt,st,E.state.transmissionRenderTarget[T.id]),Uo.upload(L,i0(kt),sn,F)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Uo.upload(L,i0(kt),sn,F),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_e.setValue(L,"center",H.center),_e.setValue(L,"modelViewMatrix",H.modelViewMatrix),_e.setValue(L,"normalMatrix",H.normalMatrix),_e.setValue(L,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ze=W.uniformsGroups;for(let qi=0,qs=Ze.length;qi<qs;qi++){const r0=Ze[qi];Rt.update(r0,Zn),Rt.bind(r0,Zn)}}return Zn}function Pd(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Ld(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,B,q){const W=b.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),b.get(T.texture).__webglTexture=B,b.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const q=b.get(T);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const Dd=L.createFramebuffer();this.setRenderTarget=function(T,B=0,q=0){D=T,C=B,I=q;let W=null,H=!1,yt=!1;if(T){const bt=b.get(T);if(bt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(L.FRAMEBUFFER,bt.__webglFramebuffer),O.copy(T.viewport),V.copy(T.scissor),et=T.scissorTest,rt.viewport(O),rt.scissor(V),rt.setScissorTest(et),U=-1;return}else if(bt.__webglFramebuffer===void 0)F.setupRenderTarget(T);else if(bt.__hasExternalTextures)F.rebindTextures(T,b.get(T.texture).__webglTexture,b.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Zt=T.depthTexture;if(bt.__boundDepthTexture!==Zt){if(Zt!==null&&b.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(T)}}const Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(yt=!0);const zt=b.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[B])?W=zt[B][q]:W=zt[B],H=!0):T.samples>0&&F.useMultisampledRTT(T)===!1?W=b.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?W=zt[q]:W=zt,O.copy(T.viewport),V.copy(T.scissor),et=T.scissorTest}else O.copy(G).multiplyScalar(Pt).floor(),V.copy($).multiplyScalar(Pt).floor(),et=tt;if(q!==0&&(W=Dd),rt.bindFramebuffer(L.FRAMEBUFFER,W)&&rt.drawBuffers(T,W),rt.viewport(O),rt.scissor(V),rt.setScissorTest(et),H){const bt=b.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,q)}else if(yt){const bt=B;for(let Ot=0;Ot<T.textures.length;Ot++){const zt=b.get(T.textures[Ot]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ot,zt.__webglTexture,q,bt)}}else if(T!==null&&q!==0){const bt=b.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bt.__webglTexture,q)}U=-1},this.readRenderTargetPixels=function(T,B,q,W,H,yt,Tt,bt=0){if(!(T&&T.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ot=Ot[Tt]),Ot){rt.bindFramebuffer(L.FRAMEBUFFER,Ot);try{const zt=T.textures[bt],Zt=zt.format,ee=zt.type;if(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+bt),!Lt.textureFormatReadable(Zt)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(ee)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-W&&q>=0&&q<=T.height-H&&L.readPixels(B,q,W,H,gt.convert(Zt),gt.convert(ee),yt)}finally{const zt=D!==null?b.get(D).__webglFramebuffer:null;rt.bindFramebuffer(L.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,B,q,W,H,yt,Tt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ot=Ot[Tt]),Ot)if(B>=0&&B<=T.width-W&&q>=0&&q<=T.height-H){rt.bindFramebuffer(L.FRAMEBUFFER,Ot);const zt=T.textures[bt],Zt=zt.format,ee=zt.type;if(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+bt),!Lt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Bt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Bt),L.bufferData(L.PIXEL_PACK_BUFFER,yt.byteLength,L.STREAM_READ),L.readPixels(B,q,W,H,gt.convert(Zt),gt.convert(ee),0);const ge=D!==null?b.get(D).__webglFramebuffer:null;rt.bindFramebuffer(L.FRAMEBUFFER,ge);const Ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ip(L,Ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Bt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,yt),L.deleteBuffer(Bt),L.deleteSync(Ie),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,q=0){const W=Math.pow(2,-q),H=Math.floor(T.image.width*W),yt=Math.floor(T.image.height*W),Tt=B!==null?B.x:0,bt=B!==null?B.y:0;F.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Tt,bt,H,yt),rt.unbindTexture()};const Id=L.createFramebuffer(),Ud=L.createFramebuffer();this.copyTextureToTexture=function(T,B,q=null,W=null,H=0,yt=0){let Tt,bt,Ot,zt,Zt,ee,Bt,ge,Ie;const Re=T.isCompressedTexture?T.mipmaps[yt]:T.image;if(q!==null)Tt=q.max.x-q.min.x,bt=q.max.y-q.min.y,Ot=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,Zt=q.min.y,ee=q.isBox3?q.min.z:0;else{const sn=Math.pow(2,-H);Tt=Math.floor(Re.width*sn),bt=Math.floor(Re.height*sn),T.isDataArrayTexture?Ot=Re.depth:T.isData3DTexture?Ot=Math.floor(Re.depth*sn):Ot=1,zt=0,Zt=0,ee=0}W!==null?(Bt=W.x,ge=W.y,Ie=W.z):(Bt=0,ge=0,Ie=0);const xe=gt.convert(B.format),cn=gt.convert(B.type);let kt;B.isData3DTexture?(F.setTexture3D(B,0),kt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(F.setTexture2DArray(B,0),kt=L.TEXTURE_2D_ARRAY):(F.setTexture2D(B,0),kt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const En=L.getParameter(L.UNPACK_ROW_LENGTH),ce=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zn=L.getParameter(L.UNPACK_SKIP_PIXELS),ri=L.getParameter(L.UNPACK_SKIP_ROWS),vs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Re.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Re.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,zt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ee);const Xs=T.isDataArrayTexture||T.isData3DTexture,_e=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const sn=b.get(T),Xi=b.get(B),Ze=b.get(sn.__renderTarget),qi=b.get(Xi.__renderTarget);rt.bindFramebuffer(L.READ_FRAMEBUFFER,Ze.__webglFramebuffer),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let qs=0;qs<Ot;qs++)Xs&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,b.get(T).__webglTexture,H,ee+qs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,b.get(B).__webglTexture,yt,Ie+qs)),L.blitFramebuffer(zt,Zt,Tt,bt,Bt,ge,Tt,bt,L.DEPTH_BUFFER_BIT,L.NEAREST);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||b.has(T)){const sn=b.get(T),Xi=b.get(B);rt.bindFramebuffer(L.READ_FRAMEBUFFER,Id),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ud);for(let Ze=0;Ze<Ot;Ze++)Xs?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,sn.__webglTexture,H,ee+Ze):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,sn.__webglTexture,H),_e?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xi.__webglTexture,yt,Ie+Ze):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xi.__webglTexture,yt),H!==0?L.blitFramebuffer(zt,Zt,Tt,bt,Bt,ge,Tt,bt,L.COLOR_BUFFER_BIT,L.NEAREST):_e?L.copyTexSubImage3D(kt,yt,Bt,ge,Ie+Ze,zt,Zt,Tt,bt):L.copyTexSubImage2D(kt,yt,Bt,ge,zt,Zt,Tt,bt);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else _e?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(kt,yt,Bt,ge,Ie,Tt,bt,Ot,xe,cn,Re.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(kt,yt,Bt,ge,Ie,Tt,bt,Ot,xe,Re.data):L.texSubImage3D(kt,yt,Bt,ge,Ie,Tt,bt,Ot,xe,cn,Re):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,yt,Bt,ge,Tt,bt,xe,cn,Re.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,yt,Bt,ge,Re.width,Re.height,xe,Re.data):L.texSubImage2D(L.TEXTURE_2D,yt,Bt,ge,Tt,bt,xe,cn,Re);L.pixelStorei(L.UNPACK_ROW_LENGTH,En),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ce),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ri),L.pixelStorei(L.UNPACK_SKIP_IMAGES,vs),yt===0&&B.generateMipmaps&&L.generateMipmap(kt),rt.unbindTexture()},this.initRenderTarget=function(T){b.get(T).__webglFramebuffer===void 0&&F.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?F.setTextureCube(T,0):T.isData3DTexture?F.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?F.setTexture2DArray(T,0):F.setTexture2D(T,0),rt.unbindTexture()},this.resetState=function(){C=0,I=0,D=null,rt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const od=24,jr=od*5,Zr=26,$r=new P,Uu=new P,Nu=new nn;class __{constructor(t,e,n,...s){this.rider=t,this.traffic=e,this.shadow=n,this.stride=Zr+t.poseSize+e.snapshotSize;for(const r of s)r.traverse(a=>{a instanceof jn&&(this.meshes.push(a),this.stride+=1+a.instanceMatrix.count*15)});this.width=Zr+t.poseSize,this.data=new Float32Array(jr*this.stride)}rider;traffic;shadow;data;cursor=0;length=0;now=0;due=0;width;stride;meshes=[];start=0;impactAt=-1;time=0;sounded=!1;index=0;actions=[];doorStation=0;doorAngle=0;doors(t){for(const e of t)e.doorAngle=Math.abs(e.station-this.doorStation)<.005?this.doorAngle:0}impact;playing=!1;get bytes(){return this.data.byteLength}clear(){this.cursor=this.length=this.now=this.due=this.time=0,this.playing=this.sounded=!1,this.impact=void 0,this.impactAt=-1}capture(t,e,n,s,r,a=!1){const o=r&&!this.impact;if(o&&(this.impact=r,this.impactAt=this.now),this.now+=t,!o&&!a&&this.now<this.due)return;this.due=Math.max(this.now+.001,this.due+1/od);const c=this.cursor*this.stride,l=this.data;l[c]=this.now,l[c+1]=e.distance,l[c+2]=e.speed,l[c+3]=e.vx,n.position.toArray(l,c+4),n.quaternion.toArray(l,c+7),l[c+11]=n.fov,this.shadow.position.toArray(l,c+12),this.shadow.quaternion.toArray(l,c+15),l[c+19]=r?1:0,this.actions[this.cursor]=r?"Crash":this.rider.state,l[c+20]=e.x,l[c+21]=e.height,l[c+22]=e.phase,l[c+23]=e.air;const h=s.find(u=>u.doorAngle);l[c+24]=h?.station??-1,l[c+25]=h?.doorAngle??0,this.rider.capture(l,c+Zr),this.traffic.capture(l,c+this.width);let f=c+this.width+this.traffic.snapshotSize;for(const u of this.meshes){const d=u.visible&&u.parent?.visible?u.count:0;l[f++]=d;const p=u.instanceMatrix.array;for(let x=0;x<4*d;x++)l[f+3*x]=p[x*4],l[f+3*x+1]=p[x*4+1],l[f+3*x+2]=p[x*4+2];d&&u.instanceColor&&l.set(u.instanceColor.array.subarray(0,3*d),f+12*d),f+=15*u.instanceMatrix.count}this.cursor=(this.cursor+1)%jr,this.length=Math.min(jr,this.length+1)}at(t){return(this.cursor+jr-this.length+t)%jr*this.stride}begin(){return!this.impact||this.impact.strength<.82||this.impact.speed<13||this.length<6?!1:(this.start=Math.max(this.data[this.at(0)],this.impactAt-1.2),this.index=0,this.time=this.start,this.playing=!0)}step(t,e,n,s){const r=this.data,a=this.length-1,o=this.time-this.impactAt;for(this.time+=t*(o<-.13?1.08:o<.55?.72:1.24),(e||this.time>=r[this.at(a)])&&(this.time=r[this.at(a)],this.playing=!1),!this.sounded&&this.time>=this.impactAt&&!e&&(s(this.impact),this.sounded=!0);this.index<a&&r[this.at(this.index+1)]<=this.time;)this.index++;const c=this.at(this.index),l=this.at(Math.min(a,this.index+1)),h=c===l?0:(this.time-r[c])/(r[l]-r[c]),f=d=>r[c+d]+(r[l+d]-r[c+d])*h;this.rider.restore(r,c+Zr,l+Zr,h),this.traffic.restore(r,c+this.width,l+this.width,h),this.shadow.position.fromArray(r,c+12).lerp(Uu.fromArray(r,l+12),h),this.shadow.quaternion.fromArray(r,c+15).slerp(Nu.fromArray(r,l+15),h),this.doorStation=r[(h<.5?c:l)+24],this.doorAngle=f(25);let u=(h<.5?c:l)+this.width+this.traffic.snapshotSize;for(const d of this.meshes){const p=d.count=r[u++];if(d.visible=p>0,p){const x=d.instanceMatrix.array;for(let m=0;m<4*p;m++)x[4*m]=r[u+3*m],x[4*m+1]=r[u+3*m+1],x[4*m+2]=r[u+3*m+2],x[4*m+3]=+(m%4===3);d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.array.set(r.subarray(u+12*p,u+15*p)),d.instanceColor.needsUpdate=!0)}u+=15*d.instanceMatrix.count}if(n.position.fromArray(r,c+4).lerp(Uu.fromArray(r,l+4),h),n.quaternion.fromArray(r,c+7).slerp(Nu.fromArray(r,l+7),h),n.fov=f(11),this.playing){const d=this.impact.nx>.1?1:-1;if(r[c+19]){$r.copy(this.rider.focus);const p=Math.min(1,Math.max(0,o/2.4));n.position.y=Math.max(n.position.y+.52,$r.y+2.35),n.position.x+=d*(.32+.86*p),n.position.z+=.5-p*.74,n.fov=47+p*5}else $r.set(f(20),f(21)+.87,0),n.position.set($r.x+d*1.13,2.62,4.1),n.fov=51;n.lookAt($r)}return n.updateProjectionMatrix(),f(1)}}function M_(i){const t={value:new xt(1,1)},e={value:0},n=new Set;return i.traverse(s=>{if(!(s instanceof Ve)||!s.userData.blur||!s.material.map||n.has(s.material))return;const r=s.material,a=r.onBeforeCompile,o=r.customProgramCacheKey();n.add(r),r.customProgramCacheKey=()=>o+"-exposure",r.onBeforeCompile=function(c,l){a.call(this,c,l),c.uniforms.screenPx=t,c.uniforms.exposureLength=e,c.fragmentShader=`uniform vec2 screenPx; uniform float exposureLength;
`+c.fragmentShader.replace("#include <map_fragment>",`
        vec2 focusOffset = gl_FragCoord.xy/screenPx - vec2(.5,.56);
        vec2 derivX=dFdx(vMapUv),derivY=dFdy(vMapUv);
        float smear=smoothstep(.23,.53,length(focusOffset))*exposureLength;
        vec4 albedo=texture2D(map,vMapUv);
        if(smear>.012){
          vec2 stepUV=clamp((derivX*focusOffset.x+derivY*focusOffset.y)*smear,vec2(-.009),vec2(.009));
          albedo=(textureGrad(map,vMapUv-stepUV,derivX,derivY)+albedo*2.+textureGrad(map,vMapUv+stepUV,derivX,derivY))*.25;
        }
        diffuseColor*=albedo;`)}}),(s,r,a)=>{t.value.set(s,r),e.value=a*Math.min(s,1720)*.008}}const ur=new P(0,1,0),y_=new P(0,0,1),Pe=new P,Ri=new P,ci=new Me,Qi=new P,Fu=new P,b_=new jt,S_=new tn({color:6821911,transparent:!0,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:We});class w_{root=new Wn;spots=new jn(new Fh(1,9),S_,56);drops=new jn(new Hs(1,0),new tn({color:9181973}),28);pool=Array.from({length:28},()=>({pos:new P,v:new P,r:0}));marks=Array.from({length:56},()=>({pos:new P,normal:new P,r:0,aspect:1,dx:0,dz:0,level:0,box:void 0,id:void 0}));force=0;bursts=0;gap=.19;age=0;last=new P;count=0;constructor(){this.root.add(this.spots,this.drops),this.spots.frustumCulled=this.drops.frustumCulled=!1,this.clear()}clear(){this.age=this.force=this.bursts=this.count=this.spots.count=this.drops.count=0,this.root.visible=!1;for(const t of this.pool)t.r=0;for(const t of this.marks)t.box=void 0}begin(t,e){this.clear(),!(!e||!t.fatal||t.speed<9||t.strength<.65)&&(this.force=t.strength*Math.min(1,(t.speed-7)/13),this.root.visible=!0,this.last.set(0,10,0))}mark(t,e,n,s,r,a=0,o=1,c=0){if(this.count>=this.marks.length||r?.bystander)return;const l=this.marks[this.count++];l.dx=a,l.dz=o,l.level=c,l.box=r,l.id=r?.id,l.pos.copy(t),l.normal.copy(e),l.r=n,l.aspect=s,r&&(l.pos.x-=r.x,l.pos.z-=r.z,l.pos.applyAxisAngle(ur,-r.yaw),l.normal.applyAxisAngle(ur,-r.yaw),Math.abs(l.normal.y)<.5&&(Math.abs(l.normal.x)>.7?l.pos.x=Math.sign(l.normal.x)*r.halfWidth:l.pos.z=Math.sign(l.normal.z)*r.halfDepth))}step(t,e,n,s,r,a){if(this.force){if(this.age+=t,s&&!s.box?.bystander&&s.speed>2.1&&this.bursts<2&&(this.bursts===0||this.age>.33)){const o=this.force*Math.min(1,s.speed/5),c=Math.ceil((this.bursts?6:15)*o);this.bursts++,s.box&&this.mark(s.point,s.normal,.047*o,1.36,s.box,0,1,r(s.box.z));let l=0;for(const h of this.pool)if(!h.r&&(h.pos.copy(s.point).addScaledVector(s.normal,.025),h.v.set(e.vx*.26+e.nx+Math.random()*1.55-.78,.34+Math.random()*1.2,-e.speed*.145+e.nz+Math.random()-.5).addScaledVector(s.normal,.68).multiplyScalar(.66+.42*o),a&&h.v.lerp(Qi.copy(a.velocity).multiplyScalar(.19),.36),h.v.addScaledVector(s.normal,Math.max(0,.44-h.v.dot(s.normal))),h.r=.006+.011*Math.random()*o,++l===c))break;s.speed=0}for(const o of this.pool){if(!o.r)continue;o.v.y-=9.81*t,o.pos.addScaledVector(o.v,t);const c=r(o.pos.z,o.pos.x);o.pos.y<=c&&(o.pos.y=c,this.mark(o.pos,ur,o.r*1.24,1+Math.random()*.69,void 0,o.v.x,o.v.z),o.r=0)}if(this.bursts&&this.age>.16&&a&&!a.box&&a.normal.y>.7){const{point:o,velocity:c}=a,l=Math.hypot(c.x,c.z);if(l>1.4&&o.distanceToSquared(this.last)>this.gap*this.gap&&Math.abs(o.y-r(o.z,o.x))<.075){this.gap=.14+Math.random()**2*.66,this.last.copy(o),Pe.copy(o),Pe.y=r(Pe.z,Pe.x);const h=this.force*Math.min(1,l/8);this.mark(Pe,ur,.006+h*.014,1.5+Math.random()*3.9,void 0,c.x,c.z)}}}}draw(t){if(this.force){this.spots.count=this.drops.count=0;for(let e=0;e<this.count;e++){const n=this.marks[e],s=n.box;if(Pe.copy(n.pos),Ri.copy(n.normal),s){if(s.id!==n.id)continue;Pe.applyAxisAngle(ur,s.yaw),Pe.x+=s.x,Pe.z+=s.z,Pe.y+=t(s.z)-n.level,Ri.applyAxisAngle(ur,s.yaw),ci.quaternion.setFromUnitVectors(y_,Ri)}else{const r=t(Pe.z,Pe.x),a=n.aspect*n.r,o=t(Pe.z,Pe.x-a)-t(Pe.z,Pe.x+a),c=t(Pe.z-a,Pe.x)-t(Pe.z+a,Pe.x);if(Math.abs(o)+Math.abs(c)>a*1.75)continue;Ri.set(o,2*a,c).normalize(),Pe.y=r,Qi.set(n.dx,0,n.dz),Qi.lengthSq()<.001&&(Qi.z=1),Qi.addScaledVector(Ri,-Ri.dot(Qi)).normalize(),Fu.crossVectors(Qi,Ri),ci.quaternion.setFromRotationMatrix(b_.makeBasis(Fu,Qi,Ri))}ci.position.copy(Pe).addScaledVector(Ri,.0025),ci.scale.set(n.r,n.r*n.aspect,1),ci.updateMatrix(),this.spots.setMatrixAt(this.spots.count++,ci.matrix)}for(const e of this.pool)e.r&&(ci.position.copy(e.pos),ci.scale.setScalar(e.r*.74),ci.updateMatrix(),this.drops.setMatrixAt(this.drops.count++,ci.matrix));this.spots.instanceMatrix.needsUpdate=this.drops.instanceMatrix.needsUpdate=!0}}}function gs(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function _i(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function Hi(i,t=!1){const e=new Am(i.canvas);return e.colorSpace=_n,t&&(e.wrapS=e.wrapT=Vs),e.anisotropy=4,e}function vn(i,t,e,n,s,r,a=1){i.strokeStyle=r,i.lineWidth=a,i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}function cd(i,t){const{width:e,height:n}=i.canvas,s=i.getImageData(0,0,e,n),r=s.data,a=gs(493);for(let o=0;o<r.length;o+=4){const c=(a()+a()-1)*t;r[o]+=c,r[o+1]+=c,r[o+2]+=c}i.putImageData(s,0,0)}function E_(){const i=_i(384,384),t=gs(225);i.fillStyle="#808080",i.fillRect(0,0,384,384);for(let n=0;n<18e3;n++){const s=t()*384,r=t()*384,a=.25+t()**3*2.3;i.fillStyle=t()<.7?"#1212124b":"#eeeeee76",i.fillRect(s,r,a,a*.71),i.fillStyle="#f1f1f152",i.fillRect(s-1,r-1,a,.45)}cd(i,61);const e=Hi(i,!0);return e.colorSpace="",e}function T_(){const i=_i(512,512),t=gs(1853);i.fillStyle="#76736a",i.fillRect(0,0,512,512);for(let n=0;n<16;n++)for(let s=-1;s<8;s++){const r=s*64+n%2*32,a=n*32;i.fillStyle="hsl("+(24+t()*25)+",9%,"+(62+t()*10)+"%)",i.fillRect(r+1,a+1,63,31),vn(i,r+1,a+2,r+63,a+2,"#e2ded5",1.3)}for(const n of[8,95])for(let s=0;s<(n===8?8:16);s++){const r=n===8?64:32,a=n===8?24:21;if(i.fillStyle="#6f716a",i.fillRect(n-1,s*r,a+2,r),i.fillStyle=n===8?"#bcb9af":"#b09967",i.fillRect(n,s*r+1,a,r-2),n===95)for(let o=0;o<4;o++)vn(i,n+3+o*5,s*r+3,n+3+o*5,s*r+r-3,"#817452",2)}for(let n=0;n<8;n++)i.fillStyle=n%3?"#b2aea1":"#a19e93",i.fillRect(0,n*64,8,63);const e=i.createLinearGradient(0,0,512,0);return e.addColorStop(0,"#322c2700"),e.addColorStop(.46,"#37302709"),e.addColorStop(.96,"#17203094"),i.fillStyle=e,i.fillRect(0,0,512,512),cd(i,31),Hi(i,!0)}function A_(){const i=_i(512,512),t=gs(881);i.scale(.5,.5),i.fillStyle="#000",i.fillRect(0,0,1024,1024);for(let e=0;e<3;e++){const n=e===1?5:4,s=e===1?2:3;for(let r=0;r<4;r++)for(let a=0;a<n;a++){const o=e%2*512+a*512/n,c=(e===2?512:0)+r*128,l=[18,23,7][e],h=(512/n-l*2-4)/s,f=t()<.27?"#cde6ff":t()<.5?"#ffd297":"#ffb972";for(let u=0;u<s;u++){const d=o+l+u*h+4,p=i.createLinearGradient(d,c+24,d,c+102);p.addColorStop(0,f),p.addColorStop(.28,f),p.addColorStop(1,"#744124"),i.fillStyle=p,i.globalAlpha=.68+.31*t(),i.fillRect(d,c+24,h-4,21),i.fillRect(d,c+48,h-4,54),i.fillStyle="#fff5d4",i.fillRect(d+1,c+26,h*.18,55),i.fillStyle="#221820";const x=6+t()*26;i.fillRect(d+1,c+102-x,4+t()*10,x)}}}i.globalAlpha=1;for(let e=0;e<4;e++)for(let n=0;n<10;n++){const s=516+51*n+(n%3===0?5:0),r=512+128*e,a=n%3===0?42:n%3===2?46:47,o=i.createLinearGradient(s,r+34,s,r+106);if(o.addColorStop(0,"#ffd08c"),o.addColorStop(.55,e===2?"#91a19e":e===1?"#996e43":"#9c582a"),o.addColorStop(1,"#301b12"),i.fillStyle=o,i.fillRect(s,r+35,a,70),i.fillStyle="#3f281f",n%3!==1){i.fillRect(s+3,r+67,a-9,3),i.fillRect(s+a-8,r+48,3,31);for(let c=0;c<5;c++){const l=6+8*t();i.fillStyle=c%2?"#946043":"#602f20",i.fillRect(s+3+c*6,r+67-l,4,l)}}else i.fillRect(s+19,r+35,1,17),i.beginPath(),i.arc(s+28,r+64,4.8,0,Math.PI*2),i.fill(),i.fillRect(s+23,r+68,11,18);i.fillStyle="#fff3bd",i.fillRect(s+10,r+(n%3===1?50:44),19,4),i.fillStyle="#39281c",i.fillRect(s,r+78,a,4);for(let c=0;c<7;c++)i.fillRect(s+c*5,r+93+t()*6,3,9)}return Hi(i)}function C_(){const i=_i(512,128);for(let t=0;t<16;t++){const e=16+t*32;vn(i,e,3,e,125,"#444b4c",3.5),vn(i,e-1,3,e-1,125,"#858684",1),t%2===0?(vn(i,e,60,e+32,14,"#495250",3),vn(i,e,60,e+32,105,"#404d50",3)):(vn(i,e,14,e+32,60,"#495250",3),vn(i,e,105,e+32,60,"#404d50",3))}return vn(i,0,13,512,13,"#414b4a",4),vn(i,0,106,512,106,"#414b4a",4),Hi(i)}function R_(){const i=_i(512,190);return i.fillStyle="#205184",i.fillRect(0,0,512,190),i.strokeStyle="white",i.lineWidth=5,i.strokeRect(7,7,498,176),i.fillStyle="white",i.font="bold 55px Arial",i.fillText("Beşiktaş",35,79),i.fillText("Ortaköy",35,149),i.fillRect(420,54,11,93),vn(i,396,82,425,47,"white",11),vn(i,454,82,425,47,"white",11),i.fillStyle="#23634d",i.fillRect(289,34,87,52),i.font="bold 32px Arial",i.fillStyle="white",i.fillText("E-5",304,71),Hi(i)}function Hh(){const i=_i(128,128),t=i.createRadialGradient(64,64,0,64,64,63);return t.addColorStop(0,"#070b19d0"),t.addColorStop(.56,"#070b1963"),t.addColorStop(1,"#10172500"),i.fillStyle=t,i.fillRect(0,0,128,128),Hi(i)}const P_={sun:[16769210,14871802,12047345,10862302],rim:[15722713,13950954,16768688,16768697],sky:[14938623,14477556,11323647,11387872],ground:[9799549,8946046,11506561,11837841],fog:[13948625,11714504,3162457,3491416]},L_=Object.fromEntries(Object.entries(P_).map(([i,t])=>[i,t.map(e=>new Vt(e))])),D_=new Vt(16756082),I_=new Vt(11701111),Mo=i=>Math.max(0,Math.min(1,i)),Ou={low:420,medium:1120,high:2048},U_={low:0,medium:1,high:2};function N_(){const t=gs(4053),e=new Uint8Array(16384*4),n=Float32Array.from({length:16384},t);function s(a,o,c){const l=a*c/128,h=o*c/128,f=Math.floor(l),u=Math.floor(h),d=l-f,p=h-u,x=d*d*(3-2*d),m=p*p*(3-2*p),g=(f+1)%c,M=(u+1)%c;return(1-m)*((1-x)*n[u*128+f]+x*n[u*128+g])+m*((1-x)*n[M*128+f]+x*n[M*128+g])}for(let a=0;a<128;a++)for(let o=0;o<128;o++){const c=a*128+o;e[4*c]=n[c]*255,e[4*c+1]=255*(.43*s(o,a,5)+.24*s(o,a,11)+.18*s(o,a,23)+.1*s(o,a,47)+.05*n[c]),e[4*c+2]=255*s(o,a,29),e[4*c+3]=255}const r=new Ws(e,128,128);return r.wrapS=r.wrapT=Vs,r.magFilter=qe,r.minFilter=Ui,r.generateMipmaps=r.needsUpdate=!0,r}class F_{sky=new P;motion=new Se(0,1,0,0);uniforms={weather:{value:this.sky},motion:{value:this.motion},waves:{value:N_()},rainfall:{value:0},station:{value:0},haze:{value:new Vt(13948625)},drift:{value:0}};rain=this.shower();distance=0;lights;overcast=new Vt;bind(t,e,n,s){this.lights={scene:t,sun:e,rim:n,hemi:s}}set(t,e,n,s=e){const r=Mo(t),a=Mo(e),o=Mo(n);this.sky.set(r,a,o);const c=this.uniforms.rainfall.value=Mo(s);if(!this.lights)return;const{scene:l,sun:h,rim:f,hemi:u}=this.lights,d=4*r*(1-r)*(1-.79*o);this.tone(h.color,"sun",r,o).lerp(D_,d*.75),this.tone(f.color,"rim",r,o),this.tone(u.color,"sky",r,o),this.tone(u.groundColor,"ground",r,o),h.intensity=(1-r)*(2.65-1.93*o)+r*(.56-.13*o),f.intensity=(1-r)*(.64-.26*o)+r*.39,u.intensity=(1-r)*(1.45+.49*o-.27*c)+r*.66,h.shadow.intensity=1-.67*Math.max(r,o),l.fog&&(this.tone(l.fog.color,"fog",r,o).multiplyScalar(1-.23*c).lerp(I_,.63*d),this.uniforms.haze.value.copy(l.fog.color),l.background instanceof Vt&&l.background.copy(l.fog.color))}tone(t,e,n,s){const r=L_[e];return t.lerpColors(r[0],r[1],s).lerp(this.overcast.lerpColors(r[2],r[3],s),n)}tick(t,e,n){const s=t>0?(e-this.distance)/t:0;this.distance=e,this.motion.set(this.motion.x+t,U_[n],e%180,Math.max(-10,Math.min(52,s)));const r=this.uniforms.drift;r.value=(r.value+t*(.0016+.0015*this.sky.z))%10,this.uniforms.station.value=Math.min(100,e),this.rain.visible=this.uniforms.rainfall.value>.001,this.rain.geometry.setDrawRange(0,Ou[n]*2)}shower(){const t=gs(8654),e=new Float32Array(Ou.high*6);for(let a=0;a<e.length;a+=6)e[a]=e[a+3]=t()*40-20,e[a+1]=t(),e[a+4]=e[a+1]+1,e[a+2]=e[a+5]=t()*45;const n=new Te;n.setAttribute("position",new Ee(e,3));const s=new Mn({transparent:!0,depthWrite:!1,uniforms:this.uniforms,vertexShader:`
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
      `}),r=new Em(n,s);return r.frustumCulled=r.visible=!1,r.renderOrder=9,r}}const ds=`
  uniform vec3 weather;
  uniform vec4 motion;
  uniform sampler2D waves;
  uniform float station;
`;function O_(i,t,e){Object.assign(i.uniforms,t.uniforms,{panorama:{value:e}}),i.fragmentShader=ds+`uniform sampler2D panorama; uniform float rainfall;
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
  `)}function k_(){const i=_i(1536,320),t=gs(4479);i.scale(.5,.5),i.translate(0,-640);function e(h,f,u,d,p,x=1){i.globalAlpha=x,i.fillStyle=p,i.fillRect(h,f,u,d)}const n=_i(32,32),s=n.createRadialGradient(16,16,1,16,16,16);s.addColorStop(0,"#ffe5a6ad"),s.addColorStop(.33,"#ffc67749"),s.addColorStop(1,"#ffa15d00"),n.fillStyle=s,n.fillRect(0,0,32,32);function r(h,f,u){i.globalAlpha=.88,i.drawImage(n.canvas,h-u,f-u,u*2,u*2)}i.globalCompositeOperation="lighter";const a="#ffb565",o="#fff3c8",c="#f27555";for(let h=0;h<3072;h+=3+t()*6){const f=846+19*Math.sin(h/96)+11*Math.cos(h/63),u=t()<.52?a:t()<.78?o:"#a3c7e3";for(let x=f+t()*32;x<938;x+=6+t()*7)t()<.57||(e(h,x,2+t()*2,2.3,u,.22+.75*t()),e(h+5,x,2,2,u,.24+.67*t()));if(t()>.76)continue;const d=1.7+t()*2;e(h,938-d,d,d,u),r(h+d*.5,938-d*.5,8);const p=14+114*t()**2;for(let x=0;x<p;x+=2+t()*4){const m=2+x*.095;e(h+(t()-.8)*m,944+x,2+t()*m,1+t()*1.8,u,.82*(1-x/p))}}const l=h=>875+(h-2024)*.047;for(let h=1750;h<2726;h+=3){const f=(h-2024)/456,u=f<0?167*(1+(h-2024)/311)**2:f>1?126*(1-(h-2480)/291)**2:167-41*f-524*f*(1-f);e(h,l(h)-u+1,3,2.4,"#ffd7a0",.78)}for(let h=1870;h<2650;h+=17)e(h,l(h)-7,3,2.5,o,1),r(h+1,l(h)-6,11),e(h,l(h)+2,17,2,a,.7);for(const h of[2024,2480]){const f=l(h)-(h===2024?167:126);for(const u of[0,h===2024?25:18]){const d=h+u;e(d-4,f,9,940-f,"#ffa474",.3),e(d-2,f,3,940-f,"#ffcaa0",.87),e(d-2,f-3,5,5,c,1),r(d,f,14);for(let p=0;p<175;p+=3)e(d-6+12*(t()-.5),950+p,7+t()*15,1.2+t(),a,.78*(1-p/175))}}return Hi(i)}const La=245/350,Er=Math.PI*.225;function ld(i,t,e){const n=245/Math.cos(Math.min(Math.abs(i),Er));e.set(n*Math.sin(i),(768-t)*La/3,-n*Math.cos(i))}function z_(i){const t=i-1536,e=Math.tan(Er)*1050;return Math.abs(t)<e?Math.atan(t/1050):Math.sign(t)*(Er+(Math.abs(t)-e)/990)}function B_(i,t){const e=new Xe(1,1,96,3),n=new P,{position:s,uv:r}=e.attributes;for(let c=0;c<s.count;c++){const l=(r.getX(c)-.5)*Math.PI*2,h=Math.floor(c/97),f=Math.abs(l),u=f<Er?Math.tan(f)*1050:Math.tan(Er)*1050+(f-Er)*990;ld(l,h<2?0:1536,n),s.setXYZ(c,n.x,h===0?580*La:h===3?-650*La:n.y,n.z),r.setXY(c,.5+Math.sign(l)*u/3072,h<2?1:0)}const a=new Ve(e,new tn({map:i,fog:!1,depthWrite:!1})),o=k_();return o.wrapS=Vs,a.material.onBeforeCompile=c=>{Object.assign(c.uniforms,t.uniforms,{bank:{value:o}}),c.fragmentShader=ds+`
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
    `)},a.renderOrder=10,a}function V_(){const i=_i(192,128);i.fillStyle="#cc212f",i.fillRect(0,0,192,128);function t(e,n,s){i.beginPath(),i.arc(e,64,n,0,2*Math.PI),i.fillStyle=s,i.fill()}t(64,32,"white"),t(72,25.6,"#cc212f"),i.beginPath();for(let e=0;e<10;e++){const n=e%2?6.1:16;i.lineTo(107-n*Math.cos(e*Math.PI*.2),64-n*Math.sin(e*Math.PI*.2))}return i.fillStyle="white",i.fill(),Hi(i)}class G_{positions=new Ee(new Float32Array(144),3);types=new Ee(new Float32Array(48),1);p=new P;pose=new jt;count=0;flags;points;constructor(t,e){const n=new mi({map:V_(),side:We});n.onBeforeCompile=o=>{Object.assign(o.uniforms,e.uniforms),o.vertexShader=ds+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float phase=motion.x*3.6-uv.x*6.7+uv.y*.48+instanceMatrix[3].x;
        float wave=sin(phase)+.39*sin(phase*1.93-.7);
        transformed.z+=uv.x*wave*(.225+.058*weather.z);
        transformed.y+=uv.x*(.08*wave-.14);
        transformed.x-=uv.x*.083*wave*wave;
      `)},this.flags=new jn(new Xe(1.77,1.18,12,4).translate(.885,0,0),n,10),this.flags.instanceMatrix.setUsage(en);const s=new Te;s.setAttribute("position",this.positions.setUsage(en)),s.setAttribute("kind",this.types.setUsage(en));const r={value:1},a=new Mn({transparent:!0,blending:ya,depthWrite:!1,uniforms:{...e.uniforms,viewportHeight:r},vertexShader:ds+`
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
        }`});this.points=new zf(s,a),this.points.onBeforeRender=o=>{r.value=o.domElement.height},this.flags.frustumCulled=this.points.frustumCulled=!1,this.points.renderOrder=3,t.add(this.flags,this.points)}begin(){this.flags.count=this.count=0}banner(t,e,n,s){this.pose.makeTranslation(t,e,n).premultiply(s),this.flags.setMatrixAt(this.flags.count++,this.pose)}bulb(t,e,n,s,r){const a=this.p.set(t,e,n).applyMatrix4(r);this.positions.setXYZ(this.count,a.x,a.y,a.z),this.types.setX(this.count++,s)}flush(){this.positions.needsUpdate=this.types.needsUpdate=this.flags.instanceMatrix.needsUpdate=!0,this.points.geometry.setDrawRange(0,this.count)}}const ah=[{x:2393,y:961,speed:1.85,scale:.31},{x:2167,y:986,speed:-4.65,scale:.49},{x:1970,y:1025,speed:8.5,scale:.235}];function H_(i,t){const e=ah[i];return 1450+be.euclideanModulo(e.x-1450+e.speed*t,1800)}function W_(){const i=_i(512,512),t=gs(4135),e=(c,l,h,f,u)=>{i.fillStyle=u,i.fillRect(c,l,h,f)},n=(c,...l)=>{i.beginPath(),i.moveTo(l[0],l[1]);for(let h=2;h<l.length;h+=2)i.lineTo(l[h],l[h+1]);i.fillStyle=c,i.fill()},s="#f9f0da",r="#ffdd87",a="#2a3541",o="#ab4a31";for(let c=0;c<3;c++){i.save(),i.translate(0,c*128);for(let l=0;l<180;l++){const h=27+t()*454;e(h,98+t()*6,4+t()*28,1+t()*2,"#f1f4e348"),h<310&&e(h,103+t()*17,2+t()*14,1.6,t()<.6?"#243c5055":"#efd8a748")}if(n(a,18,76,299,77,284,94,259,101,51,100),vn(i,32,90,286,90,o,4),c===0){e(216,47,48,32,s),e(204,44,63,8,a),e(229,23,4,26,a),e(234,31,19,12,o);for(let l=0;l<8;l++)e(34+22*l,62,21,14,l%3?o:"#636974"),l%4&&e(34+22*l,49,21,12,l%2?a:"#978671")}else if(c===1){for(let l=0;l<2;l++){e(30+16*l,59-16*l,246-32*l,17,s),e(24+16*l,55-16*l,258-32*l,3,a);for(let h=0;h<18-2*l;h++)e(35+15*l+h*13,61-16*l,10,9,(h+l)%4?a:r)}e(59,23,49,17,s),e(55,20,56,3,a),e(59,27,49,7,a),e(153,13,23,26,"#cc8727"),e(153,10,23,9,a),e(126,5,2,35,a),e(270,20,2,55,a),e(272,21,24,13,"#c73c32"),vn(i,48,40,126,6,a,1.2),vn(i,126,6,226,39,a,1.2)}else n(s,16,64,105,60,131,31,226,32,239,65,298,69,298,79,33,84),n(a,120,55,135,37,212,37,216,55),e(163,36,4,22,s),e(170,6,3,26,a),e(163,11,20,3,a),e(281,58,12,14,a),e(223,42,5,6,r);i.restore()}return n("#66717a",0,505,93,450,195,409,272,418,357,400,512,388,379,424,282,456,195,446,84,482),n("#dce2e4",0,505,195,430,274,444,443,401,315,458,188,446),Hi(i)}class X_{constructor(t){this.air=t;const e=new Te,n=new Ee(new Float32Array(240),2),s=[];for(let r=0;r<30;r++){const a=4*r,o=1-.25*Math.min(r,3);n.setXY(a,0,o),n.setXY(a+1,1,o),n.setXY(a+2,0,o-.25),n.setXY(a+3,1,o-.25),s.push(a,a+1,a+2,a+2,a+1,a+3)}e.setAttribute("position",this.positions.setUsage(en)),e.setAttribute("uv",n),e.setIndex(s),this.mesh=new Ve(e,new Mn({uniforms:{...t.uniforms,harbour:{value:W_()}},transparent:!0,side:We,depthWrite:!1,vertexShader:`
        varying vec2 tex;
        varying float fade;
        void main(){
          tex=uv;
          float a=atan(position.x,-position.z);
          fade=smoothstep(-.034,.2,a)*(1.-smoothstep(1.278,1.5,a));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:ds+`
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
        }`})),this.mesh.material.forceSinglePass=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-8}air;mesh;point=new P;positions=new Ee(new Float32Array(360),3);count=0;corner(t,e){ld(z_(t),e,this.point),this.positions.setXYZ(this.count++,this.point.x,this.point.y,this.point.z)}update(){const t=this.air.motion.x,e=this.air.motion.y;this.count=0;for(let s=0;s<ah.length;s++){const{scale:r,speed:a,y:o}=ah[s],c=H_(s,t),l=o+.64*Math.sin(2*t+s),h=r*Math.sign(-a),f=c-158*h,u=c+354*h;this.corner(f,l-100*r),this.corner(u,l-100*r),this.corner(f,l+28*r),this.corner(u,l+28*r)}const n=e===0?4:e===1?8:13;for(let s=0;s<n;s++){const r=s<5?0:1,a=t*(.034+.008*r)+.056*s+2.8*r,o=2090+479*Math.sin(a)+29*Math.sin(s*3.71),c=641+18*Math.cos(a*2)+14*Math.sin(s*4.58)+6*Math.sin(t*.79+s),l=5+3*Math.sin(s*.79+1),h=l*(.24+.58*Math.cos(t*6+s*3)*Math.max(.1,Math.sin(t*.9+s)));for(let f=-1;f<=1;f+=2){const u=o+l*f;this.corner(o,c-l*.34),this.corner(u,c-h),this.corner(o,c),this.corner(u,c+.34*l-h)}}this.positions.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,this.count/4*6)}}const tl=[[[-.5,.4,.42],[-.41,.84,.84],[-.22,.95,.95],[.06,1,1],[.29,.96,.96],[.42,.81,.81],[.5,.43,.43]],[[-.5,.84,.87],[-.42,.94,.96],[-.27,.86,.89],[.01,.9,.94],[.24,1,1,.02],[.404,1.06,.91],[.5,.42,.55]],[[-.5,.38,.44,.15],[-.41,.68,.71,.083],[-.23,.86,.83,.046],[.024,1,.99],[.21,.99,.99,-.018],[.39,.83,.85,-.04],[.5,.42,.48,-.05]],[[-.5,.82,.82],[-.45,.94,.9],[-.22,1,1],[.01,1.04,1],[.22,.96,.86,-.02],[.4,.68,.65,-.04],[.5,.28,.29,-.02]],[[-.5,.79,.91],[-.39,.95,1],[-.18,1,.96],[.04,.93,.75,-.09],[.22,.88,.59,-.175],[.4,.81,.47,-.22],[.5,.68,.36,-.26]],[[-.5,.55,.59],[-.43,.78,.8],[-.24,.79,.83],[.01,.89,.9,-.026],[.22,1,1,-.026],[.389,.95,.95],[.5,.66,.65]],[[-.5,.41,.5],[-.413,.58,.65],[-.2,.61,.68],[.06,.81,.89,-.04],[.21,.97,1,-.04],[.381,.87,.88],[.5,.58,.64]],[[-.5,.36,.63],[-.38,.56,.88],[-.19,.75,.96],[.02,.9,1],[.23,.81,.82],[.4,.73,.76],[.5,.65,.69]],[[-.5,.92,.98],[-.38,.98,1],[-.18,.85,.87],[.02,.81,.88],[.23,.94,1,.024],[.39,1,.89],[.5,.41,.52]],[[-.5,.94,.96],[-.42,.97,1],[-.27,.94,.93],[.01,.917,.96],[.24,1,1,.02],[.404,1.06,.91],[.5,.51,.68]]];function q_(i){const n=[];for(let h=0;h<6;h++)for(let f=0;f<8;f++){const u=h*8+f,d=h*8+(f+1)%8;n.push(u,d,u+8,d,d+8,u+8)}for(let h=1;h<7;h++)n.push(0,h+1,h,48,48+h,48+h+1);const s=new Float32Array(448*tl.length);let r;tl.forEach((h,f)=>{const u=[];for(const[p,x,m,g=0]of h)for(let M=0;M<8;M++){const _=M*2*Math.PI/8,v=Math.cos(_),E=f===2?Math.sign(v)*Math.abs(v)**.76:v,w=f===4?.92+.13*v:1;u.push(.5*x*Math.sin(_)*w,p,.5*m*E+g)}const d=new Te;d.setIndex(n),d.setAttribute("position",new se(u,3)),d.computeVertexNormals();for(let p=0;p<56;p++){const x=8*(56*f+p);s.set(u.slice(p*3,p*3+3),x),s.set(d.attributes.normal.array.subarray(p*3,p*3+3),x+4)}f||(r=d)});const a=new Ws(s,112,tl.length,Un,In);a.needsUpdate=!0;const o=new Ir(new Float32Array(i),1).setUsage(en);r.setAttribute("shape",o);const c=new Jf({roughness:.84,metalness:0});c.onBeforeCompile=h=>{h.uniforms.contours={value:a},h.vertexShader=`uniform highp sampler2D contours; attribute float shape; varying float textile; varying vec3 surface;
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
      `)};const l=new jn(r,c,i);return l.frustumCulled=!1,l.instanceMatrix.setUsage(en),l.count=0,l}const _a=92,Wh=i=>(i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),(i^i>>>16)>>>0),ku=[10048324,4153955,16051420,5793607,12747846,7767445,3424084,10455157,5785666],zu=[3553080,3623006,7038555,3686214,4538430,5728377],Bu=[13207136,14261112,10906702,14723453,13012848],Vu=[3418145,6571569,2565664,4403239,8880250],Y_=new P(0,1,0),el=new P,ts=new Me,es=[-1,1],Gu=Math.PI*2;class j_{parts=Array.from({length:_a},()=>new jt);shapes=new Uint8Array(_a);colors=new Uint32Array(_a);shoes=[new P,new P];count=0;id=0;activity="walk";scale=1;width=1;x=0;station=0;yaw=0;lastUpdate=-1/0;visible=!1;detailed=!1;dog=!1;dogMode="walk";dogX=0;dogZ=1.24;dogScale=1;elder=!1;suit=!1;shirt=0;pants=0;skin=0;hair=0;style=0;offset=0;assign(t,e){const n=Wh(t+175);this.id=t,this.activity=e,this.lastUpdate=-1/0,this.style=e==="couple"?t%16===1?5:2:n%8,this.dog=e==="walk"&&(t&15)===4&&Math.abs(Math.floor(t/16))%3===0,this.dogScale=.72+.37*((n>>>10)%4)/3,this.elder=e!=="run"&&!this.dog&&this.style===4,this.suit=e==="walk"&&!this.dog&&(this.style===0||this.style===6),this.offset=n%251*.114,this.shirt=e==="run"?4216938:ku[(n>>>4)%ku.length],this.suit&&(this.shirt=3357770),this.pants=zu[(n>>>9)%zu.length],this.skin=Bu[(n>>>13)%Bu.length],this.hair=Vu[(n>>>17)%Vu.length],this.elder&&(this.hair=11511709),this.suit&&(this.pants=this.shirt),this.scale=.907+.157*((n>>>20)%101)/100,this.elder&&(this.scale*=.96),this.width=(e==="run"?.86:.9)+(n>>>14)%9*.032}store(t){ts.updateMatrix(),this.parts[this.count].copy(ts.matrix),this.shapes[this.count]=0,this.colors[this.count++]=t}solid(t,e,n,s,r,a,o,c=0,l=0,h=0){ts.position.set(t,e,n),ts.scale.set(s,r,a),ts.rotation.set(c,l,h,"YXZ"),this.store(o)}link(t,e,n,s,r,a,o,c,l=o){el.set(s-t,r-e,a-n),ts.position.set((t+s)*.5,(e+r)*.5,(n+a)*.5),ts.scale.set(o,el.length()+o*.23,l),ts.quaternion.setFromUnitVectors(Y_,el.normalize()),this.store(c)}pose(t,e,n,s){this.count=0,this.lastUpdate=t,this.detailed=s;const{activity:r,width:a,style:o,skin:c,shirt:l,pants:h,hair:f,offset:u}=this,d=r==="sit",p=r==="run",x=r==="fish",m=e>0,g=!p&&(o===0||o===4||x),M=!g&&(p||o===1||o===3),_=o===1||o===5||o===6,v=p&&(o&1)===0,E=t*1.92+u,w=Math.sin(E),A=(p?2.04:this.elder?1.14:1.31+.022*o)*this.scale,y=t*e/A+u,S=y%1*Gu,N=m?Math.cos(2*S)*(p?-.043:-.019):.002*w,C=m?.024*Math.sin(S):.012*Math.sin(t+u);let I=d?.555/this.scale:(m?.894:.929)+N;if(m)for(const ut of es){const G=(y+(ut===1?.5:0))%1,$=p?.344:.54;if(G<=$){const tt=(.5*$-G)*A/this.scale;I=Math.min(I,.092-n*Math.cos(this.yaw)*tt+Math.sqrt(.844**2-tt*tt))}}const D=(d?.102:p?.133:x?.072:this.elder?.138:.034)+.006*w,U=I+.493+.005*w,z=(_?.175:.195)*a,O=m?.054*Math.cos(S):.016*Math.sin(E*.65),V=x?.5+.105*Math.sin(.94*t+u)+.16*Math.pow(Math.max(0,Math.sin(.67*t+u)),9):0;for(const ut of es){const G=(y+(ut===1?.5:0))%1,$=p?.344:.54,tt=Math.max(0,(G-$)/(1-$)),wt=Math.sin(tt*Math.PI),Mt=G<=$?(.5*$-G)*A/this.scale:((tt*tt*(3-2*tt)-.5)*$-.035*Math.sin(Gu*tt))*A/this.scale,mt=m?Mt:d?.51+ut*.047:ut*.073,Ht=m?wt*(1.46-tt)*(p?.294:.112):0,St=.092+Ht-n*Math.cos(this.yaw)*mt,j=I-St,nt=mt,J=Math.hypot(j,nt),pt=Math.sqrt(Math.max(4e-4,.423**2-.25*J*J))/J,L=(I+St)*.5+nt*pt,Ct=.5*mt+j*pt,ct=ut*(m?.088:.115);this.link(ct,L,Ct,C+ut*.083*a,I,0,.159*a,h,.177*a),this.shapes[this.count-1]=5,this.link(ct*1.06,St,mt,ct,L,Ct,.113*a,v?c:h,.127*a),this.shapes[this.count-1]=6;const Lt=Math.atan(n*Math.cos(this.yaw))+(m?wt*(p?.84:.43)*(1-tt):0);this.shoes[ut<0?0:1].set(ct*1.06,Ht,mt+.047),this.solid(ct*1.06,St-.034,mt+.042,.11,.108,.256,p?12434352:3420979,Lt,ut*.055),this.shapes[this.count-1]=4,s&&(this.solid(ct*1.06,St-.074,mt+.043,.114,.035,.259,p?14933714:2500394,Lt,ut*.055),v&&this.solid(ct,St+.056,mt,.109,.091,.109,15197657))}this.solid(C,I-.003,0,.351*a,.198,.238,h),g&&!d&&(this.solid(C,I+.012,0,.356*a,.225,.263,l,D*.8),this.shapes[this.count-1]=1);const et=.007*Math.sin(t*(p?9.3:4.8)+u)*(g?1.6:1);if(this.link(C,I-.011,et,C*.6,U+.022,D,(_?.353:.39)*a,l,(g?.289:.247)*a),this.shapes[this.count-1]=g?9:_?8:1,s&&(this.solid(C*.6,U+.034,D+.012,.188,.049,.199,l,D*1.83),p&&(this.solid(C,I+.132,.024,.366*a,.044,.256,10900530),this.solid(C*.6,U-.146,D*.71+.12*a,.149,.089,.023,15000028,.23)),o===5&&!p&&(this.solid(C*.6,U+.043,D,.241,.091,.247,12947022),this.link(C+.034,U-.27,D+.117,C+.025,U+.043,D+.104,.069,12352323,.035)),(g||o===2)&&this.solid(C*.61,U+.038,D,.211,.068,.216,g?4604988:12696747),(o===2||o===5)&&m&&!p&&(this.solid(C,I+.313,D-.198,.286,.367,.161,4341047,.1),this.solid(C,I+.242,D-.273,.227,.151,.07,5852224,.1)),o===3&&!m&&!d&&!x&&this.solid(C+.188,I-.065,.05,.117,.205,.242,6768181,-.11)),s&&this.suit){this.link(0,U+.035,D+.1,0,U-.237,D+.103,.084,15327959,.033),this.link(0,U+.033,D+.124,0,U-.177,D+.126,.043,7684148,.024);for(const ut of es)this.link(.093*ut,U+.03,D+.1,0,U-.21,D+.107,.047,4608096,.034)}s&&this.elder&&(this.solid(C*.6,U+.01,D-.041,.395,.11,.242,6643283),this.solid(C*.6,U-.15,D-.123,.316,.259,.153,l,.23));const K=r==="phone"?.44+.058*w:r==="talk"?.075*w:.055+.026*w,lt=.198*Math.sin(t*.77+u)+(r==="couple"?-.34:0),ht=C*.5,st=U+.232,Pt=D+.03+.115*K;this.link(C*.6,U,D,ht,st-.076,Pt,.115,c),this.solid(ht,st,Pt,_?.164:.176,.232,.203,c,K,lt),this.shapes[this.count-1]=2;const $t=(ut,G,$,tt,wt,Mt,mt,Ht=0)=>{const St=G*Math.cos(K)-$*Math.sin(K),j=G*Math.sin(K)+$*Math.cos(K);this.solid(ht+ut*Math.cos(lt)+j*Math.sin(lt),st+St,Pt+j*Math.cos(lt)-ut*Math.sin(lt),tt,wt,Mt,mt,K,lt,Ht)};if($t(0,.078,-.017,.186,this.elder?.081:.119,.215,f),this.shapes[this.count-1]=3,s){$t(0,.014,-.079,.17,.161,.077,f),$t(0,-.016,.099,.027,.051,.033,c),$t(0,-.052,.098,.048,.007,.009,9065286);for(const ut of es)$t(.085*ut,-.013,-.011,.029,.052,.038,c),$t(.034*ut,.004,.091,.028,.009,.009,5125162),$t(.034*ut,.02,.092,.041,.007,.011,f,-ut*.08),$t(.079*ut,.045,-.003,.026,.069,.116,f),(o===3||o===5)&&$t(.047*ut,.077,.062,.098,.05,.081,f,ut*.38);if(o===6)for(const ut of es)this.solid(ht+ut*.08,st-.047,Pt-.055,.083,.241,.136,f,.14);else _?(this.solid(ht,st+.027,Pt-.129,.112,.13,.095,f),this.solid(ht,st-.068,Pt-.156,.078,.18,.086,f,.28+.14*O)):x||o===7?(this.solid(ht,st+.103,Pt,.215,.104,.23,3424842),this.solid(ht,st+.071,Pt+.1,.204,.021,.184,2700864,.09)):o===0&&this.solid(ht,st-.078,Pt+.032,.165,.071,.142,f,K)}for(const ut of es){const G=C*.6+ut*z,$=ut*Math.cos(S-.095);let tt=G+ut*(.034+.012*w),wt=U-(d?.217:.268)+(m?.039*$*$:0),Mt=D+O*ut+(m?(p?.188:.133)*$:d?.198:x?.072:.024),mt=tt,Ht=wt-.259,St=Mt+.061+.012*w;if(m)St=Mt+(p?.176:.102)+(p?.066:.105)*$,Ht=wt+(p?.219*$:-.216+.062*$),mt-=ut*(p?.073:.036)*Math.max(0,$);else if(x){const at=.32+.085*ut;mt=.038*ut,Ht=1.09+V*.26+.076*ut*Math.sin(V),St=at+D}else d?(mt=ut*.107,Ht=I+.085,St=.362+.044*ut):r==="talk"&&ut===1?(mt+=.086*Math.sin(E*.9),Ht=wt+.025+.124*w,St=Mt+.234):r==="phone"?(mt=ut*.045,Ht=U-.131+ut*.017*w,St=D+.246):r==="view"&&(mt=tt-.028*ut,Ht=1.092/this.scale,St=.408);this.dog&&ut===-1&&(mt=-.229,Ht=I+.113,St=.232);const j=D+O*ut,nt=mt-G,J=Ht-U,pt=St-j,L=Math.hypot(nt,J,pt)||1,Ct=Math.min(.56,Math.max(.086,L)),ct=nt/L,Lt=J/L,rt=pt/L;mt=G+ct*Ct,Ht=U+Lt*Ct,St=j+rt*Ct;const R=(.295**2-.268**2+Ct**2)/(2*Ct),b=Math.sqrt(.295**2-R**2),F=.042*ut,X=wt-U,Q=Mt-j-.062,Y=F*ct+X*Lt+Q*rt,_t=b/Math.max(.001,Math.hypot(F-ct*Y,X-Lt*Y,Q-rt*Y));if(tt=G+ct*R+_t*(F-ct*Y),wt=U+Lt*R+_t*(X-Lt*Y),Mt=j+rt*R+_t*(Q-rt*Y),this.dog&&ut===-1&&this.pet(t,e,n,s,mt,Ht,St),this.suit&&ut===-1&&s&&(this.solid(mt-.045,Ht-.225,St,.115,.298,.389,4338990),this.link(mt,Ht,St,mt-.045,Ht-.125,St,.024,2170395)),this.link(tt,wt,Mt,G,U,D+O*ut,(g?.132:.116)*a,l),this.shapes[this.count-1]=5,this.link(mt,Ht,St,tt,wt,Mt,.098*a,M?c:l),this.shapes[this.count-1]=6,s){const at=p||this.dog&&ut===-1||x,It=at?-1.26:Math.min(-.16,Math.max(-1.08,-Math.atan2(St-Mt,wt-Ht))),Gt=Ht-.041*Math.cos(It),it=St-.041*Math.sin(It);this.solid(mt,Gt,it,.068,at?.103:.141,.085,c,It),this.shapes[this.count-1]=7,this.solid(mt-.025*ut,Gt+.014,it+.034,.032,.061,.029,c,It-.28)}}if(r==="phone"&&s&&this.solid(0,U-.111,D+.243,.089,.148,.024,2369324,-.43),x){const ut=D+.32,G=1.09+V*.26,$=G+2.67*Math.sin(V),tt=ut+2.67*Math.cos(V);this.link(.012,G-.16,ut-.29,0,$,tt,.032,3420459),s&&(this.solid(.018,G-.035,ut,.04,.203,.04,9130801,Math.PI/2-V),this.solid(.016,G-.077,ut,.117,.096,.102,8876616),this.link(0,$,tt,.02,-.28,tt+.42,.009,10399144),this.solid(.467,.162,.065,.294,.322,.294,12434867),this.solid(.467,.31,.065,.306,.047,.306,4477006))}}pet(t,e,n,s,r,a,o){const c=this.dogScale,l=this.dogX,h=this.dogZ,f=this.dogMode==="walk"&&e>0,u=t*10.3+this.offset,d=this.dogMode==="sniff",p=this.style%3===0?4798769:this.style%3===1?10908996:3552050,x=-n*Math.cos(this.yaw)*h,m=x+c*(.364+(f?.019*Math.cos(u*2):0)),g=m+c*(d?-.075:.094),M=g+c*(d?-.123:.081);this.link(l,m,h-.21*c,l,m,h+.176*c,.213*c,p,.226*c),this.link(l,m,h+.116*c,l,g,h+.255*c,.154*c,p),this.link(l,g,h+.248*c,l,M,h+.325*c,.151*c,p),this.solid(l,M,h+.345*c,.161*c,.169*c,.194*c,p),this.solid(l,M-.033*c,h+.447*c,.101*c,.098*c,.132*c,7492929,d?.36:0),this.solid(l,M-.017*c,h+.519*c,.065*c,.049*c,.044*c,2301465);for(const E of es){s&&(this.solid(l+E*.077*c,M-.01*c,h+.319*c,.064*c,.157*c,.083*c,3418144,.31),this.solid(l+E*.055*c,M+.024*c,h+.41*c,.026*c,.026*c,.027*c,1644057));for(const w of es){const A=E*w,y=f?Math.cos(u)*A:0,S=l+E*.065*c,N=h+w*.153*c,C=N+y*.142*c,I=x+c*(.027+(f?Math.max(0,A*Math.sin(u))*.082:0)),D=(C+N)*.5+.043*c*w;this.link(S,m,N,S,x+.177*c,D,.085*c,p),this.link(S,x+.177*c,D,S,I,C,.047*c,p),s&&this.solid(S,I,C+.018*c,.062*c,.05*c,.097*c,10258799)}}this.link(l,m,h-.185*c,l+.082*Math.sin(t*6),m+.142*c,h-.399*c,.051*c,p),this.solid(l,g,h+.247*c,.171*c,.045*c,.169*c,10241576);const _=(r+l)*.5,v=(a+g)*.5-.108;this.link(r,a,o,_,v,h*.55,.014,5254946),this.link(_,v,h*.55,l,g,h+.247*c,.014,5254946)}}const Ln=36,Tr=4.4,Hu=3.28,Z_=i=>Ln*i+(i===0?5.35:3.2+Wh(i+434)%35*.1),ss=(i,t)=>le(i)+t*Fi(i),No=i=>Wh(i)%100/100;function On(i,t=0){let e=Math.imul(i+19+t*733,73244475);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}const oh=2*Ln+1,hd=i=>{const t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)};class $_{index=NaN;count=0;props=Array.from({length:18},()=>({}));path=new Float32Array(4*oh);routed=!1;add(t,e,n,s,r,a,o=0,c=0){const l=this.props[this.count++];l.kind=t,l.side=e,l.station=n,l.offset=s,l.halfWidth=r,l.halfDepth=a,l.index=o,l.yaw=zs(n)+c}place(t){this.index=t,this.count=0,this.routed=!1;const e=t*Ln;for(let c=t*2;c<t*2+2;c++){const l=c*18+6;c%5!==4&&this.add("tree",-1,l+On(c,9)*7-3,1.21+On(c,4)*.63,.54,.67,c),c>=3&&c%2===1&&On(c,5)<.82&&this.add("tree",1,l+On(c,8)*2-1,3.59,.54,.67,c),c%2===0&&this.add("lamp",-1,l+6,.58,.2,.2),c>1&&c%2!==0&&this.add("lamp",1,l+6,.58,.2,.2),c%9===1&&this.add("sign",-1,l,.65,.15,.15)}this.add("rail",1,e+18,Tr,.18,18);const n=Z_(t);this.add("bench",1,n,Hu,.29,1.08),this.add("bin",1,n+1.88,3.38,.27,.27),this.add("light",1,e+28,3.83,.15,.15);const s=t*16;t%5!==3&&this.add("sit",1,n,Hu,.23,.36,s+5,Math.PI/2);const r=t%3!==2,a=e+9.1+No(t+781)*2;this.add(r?"fish":"phone",1,a,3.88,.33,.35,s+6,Math.PI/2),r&&this.add("bucket",1,a+.46,3.94,.18,.18),this.add(t%2===0?"view":"phone",1,e+17+No(t+494)*2,3.91,.32,.36,s+7,Math.PI/2-.12);const o=e+7+No(t+924)*9;t%3!==2?(this.add("talk",-1,o,4.55,.34,.34,s+8,Math.PI-.2),this.add("talk",-1,o+1.12,4.49,.34,.34,s+9,-.24)):this.add("phone",-1,o,4.5,.33,.34,s+8,.86)}avoid(t){const e=this.index*Ln;for(let n=0;n<t.count;n++){const s=t.props[n],r=s.halfDepth+.76,a=s.station-e,o=Math.max(0,Math.floor((a-r-3.6)*2)),c=Math.min(oh-1,Math.ceil((a+r+3.6)*2)),l=s.offset<2,h=s.halfWidth+.425;for(let f=o;f<=c;f++){const u=1-hd((Math.abs(f*.5-a)-r)/3.6),d=f*4+(s.side===1?0:2);if(l){const p=s.side===1?1:1.9;this.path[d]=Math.max(this.path[d],p+(s.offset+h-p)*u)}else{const p=s.side===1?3.29:3.99;this.path[d+1]=Math.min(this.path[d+1],p+(s.offset-h-p)*u)}}}}}class K_{cells=Array.from({length:12},()=>new $_);block(t){const e=this.cells[(t%12+12)%12];return e.index!==t&&e.place(t),e}offset(t,e,n){const s=Math.floor(t/Ln),r=this.block(s);if(!r.routed){for(let d=0;d<r.path.length;d+=4)r.path[d]=1,r.path[d+1]=3.29,r.path[d+2]=1.9,r.path[d+3]=3.99;for(let d=s-1;d<=s+1;d++)r.avoid(this.block(d));r.routed=!0}const a=(t-s*Ln)*2,o=Math.min(oh-2,Math.floor(a)),c=a-o,l=o*4+(e>=3?2:0),h=r.path[l]*(1-c)+r.path[l+4]*c,f=r.path[l+1]*(1-c)+r.path[l+5]*c;if(e<=2){const d=Math.max(0,f-h-1.49);return e===0?h+d*.53*(1-n):h+.745*e+d*(.07+.85*n)}const u=Math.max(0,f-h-.84);return e===3?h+u*(.47-.39*n):f-u*(.48-.39*n)}}const yo=[{lane:0,gap:44,speed:-2.69,start:21},{lane:1,gap:27,speed:1.25,start:12},{lane:3,gap:26,speed:-1.41,start:14},{lane:4,gap:31,speed:1.28,start:23}];function ud(i,t,e){return i.start+i.speed*e+i.gap*t+No(246+16*t+i.lane)*5-2.5}function J_(i,t,e){const n=Math.round((t-i.start-i.speed*e)/i.gap),s=Math.abs(t-ud(i,n,e));return 1-hd((s-1.7)/5.6)}const Q_={low:{end:53,detail:12,hz:20},medium:{end:82,detail:19,hz:30},high:{end:104,detail:27,hz:50}},la=48,tM=new Vt,ke=new Me,Kr=new jt,Pi=new P;function eM(){const i=new si(.48,.39,1,6,1),t=new jn(i,new mi,la*_a);return t.frustumCulled=!1,t.instanceMatrix.setUsage(en),t.count=0,t}function nl(i){i.visible=i.count>0;const t=i.instanceMatrix;t.clearUpdateRanges(),t.addUpdateRange(0,i.count*16),t.needsUpdate=!0;const e=i.instanceColor;e&&(e.clearUpdateRanges(),e.addUpdateRange(0,i.count*3),e.needsUpdate=!0)}class nM{root=new Wn;actors=new Map;paths=new K_;spare=Array.from({length:la},()=>new j_);near=q_(la*_a);far=eM();contacts;time=0;distance=0;end=0;level=0;detail=0;hz=0;incident;stopped=new Set;bystanders=Array.from({length:la},()=>({}));constructor(t){this.contacts=new jn(new Xe().rotateX(-Math.PI/2),new tn({map:t,transparent:!0,depthWrite:!1,opacity:.82}),la*4),this.contacts.frustumCulled=!1,this.contacts.instanceMatrix.setUsage(en),this.root.add(this.near,this.far,this.contacts)}animate(t,e,n,s,r,a){this.incident=a,a||this.stopped.clear();const o=Q_[s];this.time+=t,this.distance=e,this.level=Hn(e),this.end=Math.min(o.end,n-.5,r?72:1/0),this.detail=o.detail,this.hz=r?Math.min(24,o.hz):o.hz,this.near.count=this.far.count=this.contacts.count=0;for(const[l,h]of this.actors)h.station<e-7||h.station>e+this.end+1?(this.actors.delete(l),this.spare.push(h)):h.visible=!1;for(let l=0;l<yo.length;l++)this.flow(yo[l],yo[l^1]);for(let l=Math.floor((e-7)/Ln);l<=(e+this.end)/Ln;l++){const h=this.paths.block(l);for(let f=0;f<h.count;f++){const u=h.props[f];switch(u.kind){case"sit":case"fish":case"view":case"talk":case"phone":this.actor(u.index,u.kind,u.station,ss(u.station,u.side)+u.offset*u.side,u.yaw)}}}for(const[l,h]of this.actors)h.visible||(this.actors.delete(l),this.spare.push(h));const c=this.near.geometry.attributes.shape;c.clearUpdateRanges(),c.addUpdateRange(0,this.near.count),c.needsUpdate=!0,nl(this.near),nl(this.far),nl(this.contacts)}fallBoxes(t,e){let n=0;for(const s of this.actors.values()){const r=this.distance-s.station;if(Math.abs(r-e.z)>6||Math.abs(s.x-e.x)>5)continue;const a=this.bystanders[n++];a.bystander=!0,a.x=s.x,a.z=r,a.yaw=s.yaw,a.height=(s.activity==="sit"?1.36:1.83)*s.scale+.18,a.halfWidth=.34,a.halfDepth=s.activity==="sit"?.57:.35,t.push(a)}}pathX(t,e,n,s){const r=t<3?1:-1;return ss(e,r)+r*this.paths.offset(e,t,J_(s,e,n))}flow(t,e){const{lane:n,gap:s,speed:r,start:a}=t,o=a+r*this.time,c=Math.floor((this.distance-12-o)/s),l=(this.distance+this.end-o+4)/s;for(let h=c;h<=l;h++){const f=h*16+n,u=ud(t,h,this.time),d=n===1&&h%3!==2;for(let p=0;p<=(d?1:0);p++){const x=this.incident&&this.actors.get(f+p);if(x&&this.incident){const v=this.incident.x-x.x,E=this.incident.z+x.station-this.distance;if(this.stopped.has(f+p)||v*v+E*E<2.45**2){this.stopped.add(f+p);const w=Math.atan2(v,E)-x.yaw,A=x.yaw+.12*Math.atan2(Math.sin(w),Math.cos(w));this.actor(f+p,x.activity,x.station,x.x,A);continue}}const m=u+.127*p;if(m<this.distance-5||m>this.distance+this.end)continue;const g=this.pathX(n+p,m,this.time,e),M=this.pathX(n+p,m+.15*r,this.time+.15,e),_=Math.atan2(M-g,-.15*r);this.actor(f+p,d?"couple":n===0?"run":"walk",m,g,_,Math.abs(r))}}}actor(t,e,n,s,r,a=0){const o=n-this.distance;if(o<-5||o>this.end)return;let c=this.actors.get(t);if(!c){if(c=this.spare.pop(),!c)return;c.assign(t,e),this.actors.set(t,c)}const l=Hn(n)-this.level+.18,h=o<this.detail,f=h?1/this.hz:o<55?.113:.214;if(c.station=n,c.x=s,c.yaw=r,c.visible=!0,c.dog){const d=(this.time+Math.abs(t)*.63)%8,x=1.74-1.28*Math.min(.63,d)+.8064*Math.min(1,Math.max(0,(d-.63)/1.2)),m=n+x,g=this.pathX(4,m,this.time,yo[2])-s;c.dogMode=a?d<.19?"wait":d<.63?"sniff":"walk":"wait",c.dogX=(g*Math.cos(r)+x*Math.sin(r)-.24)/c.scale,c.dogZ=(g*Math.sin(r)-x*Math.cos(r))/c.scale}(c.detailed!==h||this.time-c.lastUpdate>=f-1e-5)&&c.pose(this.time,a,He(n),h),ke.position.set(s,l,-o),ke.rotation.set(0,r,0),ke.scale.setScalar(c.scale),ke.updateMatrix();const u=h?this.near:this.far;for(let d=0;d<c.count;d++)Kr.multiplyMatrices(ke.matrix,c.parts[d]),u.setMatrixAt(u.count,Kr),h&&u.geometry.attributes.shape.setX(u.count,c.shapes[d]),u.setColorAt(u.count++,tM.setHex(c.colors[d]));if(o<57&&(Kr.copy(ke.matrix),ke.position.set(s+.093,l+.013,-o-.06),ke.rotation.set(Math.atan(He(n)),0,0),ke.scale.set(1.27,1,.99),ke.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,ke.matrix),c.dog&&(Pi.set(c.dogX,0,c.dogZ).applyMatrix4(Kr),ke.position.set(Pi.x,Hn(this.distance-Pi.z)-this.level+.194,Pi.z),ke.rotation.set(Math.atan(He(this.distance-Pi.z)),r,0),ke.scale.set(.64*c.dogScale,1,1.06*c.dogScale),ke.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,ke.matrix)),h))for(const d of c.shoes){Pi.copy(d).applyMatrix4(Kr);const p=Math.max(.12,1-2.3*d.y);ke.position.set(Pi.x,Hn(this.distance-Pi.z)-this.level+.19,Pi.z),ke.scale.set(.43*p,1,.55*p),ke.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,ke.matrix)}}}const fr=5;class iM{count={value:0};centers=new Float32Array(2*fr);axes=new Float32Array(4*fr);set(t){this.count.value=0;for(const e of t){if(this.count.value===fr)break;if(!(e.halfWidth>0&&e.halfDepth>0))continue;const n=this.count.value++,s=Math.cos(e.yaw),r=Math.sin(e.yaw);this.centers[2*n]=e.x,this.centers[2*n+1]=e.z,this.axes[4*n]=s/e.halfWidth,this.axes[4*n+1]=-r/e.halfWidth,this.axes[4*n+2]=r/e.halfDepth,this.axes[4*n+3]=s/e.halfDepth}}attach(t){t.uniforms.openingCount=this.count,t.uniforms.openingCenters={value:this.centers},t.uniforms.openingAxes={value:this.axes},t.vertexShader=`varying vec2 roadXZ;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadXZ=position.xz;`),t.fragmentShader=`
      varying vec2 roadXZ;
      uniform int openingCount;
      uniform vec2 openingCenters[${fr}];
      uniform vec4 openingAxes[${fr}];
      `+t.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        for(int i=0;i<${fr};i++){
          if(i>=openingCount)break;
          vec2 d=roadXZ-openingCenters[i];
          vec4 axes=openingAxes[i];
          vec2 p=vec2(dot(d,axes.xy),dot(d,axes.zw));
          if(dot(p,p)<1.)discard;
        }
      `)}}const sM=["asphalt","facade","foliage","bosphorus"],Ns={};async function rM(){const i=new _1;await Promise.all(sM.map(async t=>{const e="textures/"+t+".webp",n=await i.loadAsync(window.gameAsset?.(e)??"/"+e);Ns[t]=n,n.colorSpace=_n,n.anisotropy=t==="asphalt"?4:2,t==="asphalt"&&(n.wrapT=Vs),t==="bosphorus"&&(n.wrapS=Bo)}))}class gr extends jn{frame;pose=new Me;tint=new Vt;constructor(t,e,n,s){super(e,n,s),this.frustumCulled=!1,this.instanceMatrix.setUsage(en),this.count=0,t.add(this)}put(t,e,n,s,r,a,o,c=0,l=0,h=0){const f=this.pose;f.position.set(t,e,n),f.scale.set(s,r,a),f.rotation.set(c,l,h),f.updateMatrix(),this.frame&&f.matrix.premultiply(this.frame),this.setMatrixAt(this.count,f.matrix),this.setColorAt(this.count++,this.tint.setHex(o))}flush(){this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.needsUpdate=!0)}}class il extends gr{tiles;constructor(t,e,n,s){super(t,e,n,s),this.tiles=new Ir(new Float32Array(4*s),4),e.setAttribute("tile",this.tiles),n.onBeforeCompile=r=>{r.vertexShader=`attribute vec4 tile;
`+r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * tile.zw + tile.xy;`)}}select(t,e,n,s){this.tiles.setXYZW(this.count,t,e,n,s)}flush(){this.tiles.needsUpdate=!0,super.flush()}}const ch=i=>i<1?4:3+Math.floor(On(i,2)*5),ha=18,xr=120;class aM extends Ve{mask=new iM;constructor(t){const e=new Xe(15,240,16,xr);e.rotateX(-Math.PI/2).translate(0,0,-110);const n=new mi({map:Ns.asphalt,vertexColors:!0}),s=E_();n.onBeforeCompile=a=>{this.mask.attach(a),O_(a,t,Ns.bosphorus),a.uniforms.aggregate={value:s},a.fragmentShader=`uniform sampler2D aggregate;
`+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= 0.37 + texture2D(aggregate,vMapUv*vec2(6.,12.)).r*1.26;`)},super(e,n);const{uv:r}=e.attributes;for(let a=0;a<r.count;a++)r.setY(a,r.getY(a)*8);e.setAttribute("color",new Ee(new Float32Array(3*r.count),3)),this.frustumCulled=!1}update(t,e){const{position:n,color:s}=this.geometry.attributes;for(let r=0;r<n.count;r+=17){const a=n.getZ(r),o=e(a),c=t-a,l=le(c),h=Fi(c),f=(c-6-8)/ha+.5,u=Math.floor(f),d=Math.min(1,Math.max(0,(f-u-.8)*5)),p=-13.8+(ch(u)*(1-d)+ch(u+1)*d+1)*2.47;for(let x=0;x<=16;x++){const m=(x/8-1)*h;n.setXY(r+x,m+l,o);const g=Math.min(1,Math.max(0,.67+(p-m)*.62));s.setXYZ(r+x,1-.49*g,1-.42*g,1-.31*g)}}n.needsUpdate=s.needsUpdate=!0,this.material.map.offset.y=t%30/30}}const Jr=[[0,-.5,0],[0,.14,6],[.035,.18,9],[.29,.18,32],[6.72,.18,512]];class oM extends Ve{constructor(t){const e=new Te,n=(xr+1)*10;e.setAttribute("position",new Ee(new Float32Array(n*3),3));const s=new Ee(new Float32Array(n*2),2),r=new Ee(new Float32Array(n*3),3),a=new Ee(new Float32Array(n),1),o=[];for(let c=0;c<=xr;c++)for(let l=0;l<2;l++)for(let h=0;h<5;h++){const f=c*10+l*5+h,u=Jr[h][2];a.setX(f,l?h===4?Tr+.27:Jr[h][0]:-Jr[h][0]),s.setXY(f,(h===4&&l?361:u)/512,(xr-c)*2/6),r.setXYZ(f,h<2?l?-1:1:0,h<2?.08:1,0),c<xr&&h<4&&(l?o.push(f,f+10,f+1,f+10,f+11,f+1):o.push(f,f+1,f+10,f+10,f+1,f+11))}e.setAttribute("normal",r),e.setAttribute("lateral",a),e.setAttribute("uv",s),e.setIndex(o),super(e,new mi({map:T_(),side:We})),this.material.onBeforeCompile=c=>{Object.assign(c.uniforms,t.uniforms),c.vertexShader=`attribute float lateral; varying vec2 walk;
`+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        walk=vec2(lateral,position.z);
      `),c.fragmentShader=ds+`varying vec2 walk;
`+c.fragmentShader.replace("#include <emissivemap_fragment>",`
        if(weather.x>.001){
          float dz=mod(motion.z-walk.y-(walk.x>0.?28.:12.)+18.,36.)-18.;
          float offset=walk.x>0.?walk.x-3.83:walk.x+.58;
          float nearLamp=max(0.,1.-dz*dz*.024-offset*offset*.037);
          float store=smoothstep(2.,5.8,-walk.x);
          totalEmissiveRadiance+=weather.x*diffuseColor.rgb*vec3(.65,.345,.125)
            *(.76*store+nearLamp*nearLamp);
        }
      `)},this.frustumCulled=!1}update(t,e){const{position:n}=this.geometry.attributes;for(let s=0;s<=xr;s++){const r=s*2-230,a=e(r),o=t-r,c=le(o),l=Fi(o);for(let h=0;h<2;h++){const f=h?1:-1;for(let u=0;u<5;u++){const d=u===4&&h?Tr+.27:Jr[u][0];n.setXYZ(s*10+h*5+u,c+f*(l+d),a+Jr[u][1],r)}}}n.needsUpdate=!0,this.material.map.offset.y=t%6/6}}const Wu=[15784386,14997187,15122346,16775403,14210252,14729368,15130330],Qr=6449514,Ke=4015688;class cM{root=new Wn;air=new F_;road=new aM(this.air);pavement=new oM(this.air);skyline=B_(Ns.bosphorus,this.air);harbour=new X_(this.air);lights=new G_(this.root,this.air);shadow=Hh();people=new nM(this.shadow);box=new gr(this.root,new vi,new mi,1700);poles=new gr(this.root,new si(.73,1,1,8),new mi,140);trees=new il(this.root,new Xe,new tn({map:Ns.foliage,side:We,alphaTest:.38}),90);shade=new il(this.root,new Xe,new tn({map:Ns.foliage,transparent:!0,depthWrite:!1,opacity:.34,side:We}),30);contact=new gr(this.root,new Xe().rotateX(-Math.PI/2),new tn({map:this.shadow,transparent:!0,depthWrite:!1,opacity:.72}),110);fronts=new il(this.root,new vi,new mi({map:Ns.facade,emissive:1053206}),100);rail=new gr(this.root,new Xe().rotateY(-Math.PI/2),new tn({map:C_(),side:We,alphaTest:.44}),64);signs=new gr(this.root,new Xe,new tn({map:R_()}),8);batches=[this.box,this.poles,this.trees,this.shade,this.fronts,this.signs,this.contact,this.rail];frame=new jt;distance=0;range=0;level=0;height=t=>Hn(this.distance-t)-this.level;constructor(){this.skyline.add(this.harbour.mesh),this.root.add(this.road,this.pavement,this.skyline,this.people.root,this.air.rain);for(const a of[this.road,this.pavement,this.box,this.poles,this.trees,this.fronts,this.rail])a.userData.blur=!0;const t=this.trees.material,e=t.onBeforeCompile;t.onBeforeCompile=(a,o)=>{e.call(t,a,o),Object.assign(a.uniforms,this.air.uniforms),a.vertexShader=ds+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float phase=motion.x*1.58+instanceMatrix[3].x*.91;
        transformed.x+=uv.y*uv.y*(.008+.012*weather.z)
          *(sin(phase+uv.y*3.)+.35*sin(phase*2.3+uv.x*5.));
      `)};const n=this.fronts.material,s=n.onBeforeCompile,r=A_();n.onBeforeCompile=(a,o)=>{s.call(n,a,o),Object.assign(a.uniforms,this.air.uniforms,{interiors:{value:r}}),a.vertexShader=`varying float house;
`+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        house=instanceColor.x*53.+instanceColor.z*17.+instanceMatrix[1].y;
      `),a.fragmentShader=ds+`varying float house; uniform sampler2D interiors;
`+a.fragmentShader.replace("#include <emissivemap_fragment>",`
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
        `)}}bindLights(t,e,n,s){this.air.bind(t,e,n,s)}weather(t,e,n,s=e){this.air.set(t,e,n,s),this.trees.material.color.setRGB((1-.82*t)*(1-.16*n),(1-.79*t)*(1-.13*n),(1-.68*t)*(1-.1*n)),this.rail.material.color.setScalar(1-.74*t),this.signs.material.color.setScalar(1-.55*t),this.shade.material.opacity=.34-.27*Math.max(t,n),this.pavement.material.color.setScalar(1-e*.28)}setShadowReceiver(){this.road.receiveShadow=!0}cutouts(t){this.road.mask.set(t)}animate(t,e,n,s){this.air.tick(t,this.distance,e),this.harbour.update(),this.people.animate(t,this.distance,this.range,e,n,s)}bystanders(t,e){this.people.fallBoxes(t,e)}crashFixtures(t,e){for(let n=Math.floor((t-10)/Ln);n<=Math.floor((t+48)/Ln);n++){const s=this.people.paths.block(n);for(let r=0;r<s.count;r++){const a=s.props[r],o=a.kind;if(o==="sit"||o==="view"||o==="fish"||o==="talk"||o==="phone"||o==="rail")continue;const c=o==="tree"||o==="lamp"||o==="light"||o==="sign",l=o==="tree"?.19:c?.095:a.halfWidth;e.push({x:ss(a.station,a.side)+a.offset*a.side,z:t-a.station,halfWidth:l,halfDepth:c?l:a.halfDepth,yaw:a.yaw,height:c?4:o==="bucket"?.48:1.14})}}for(let n=-9;n<49;n+=3){const s=t+n;e.push({x:ss(s,1)+Tr,z:-n,halfWidth:.09,halfDepth:1.56,height:1.3,yaw:zs(s)})}}update(t,e){this.distance=t,this.range=e,this.level=Hn(t),this.road.update(t,this.height),this.pavement.update(t,this.height),this.skyline.position.x=le(t)+Math.sin(t/240)*9*La,this.skyline.position.y=(58-this.level*.75)*La,this.lights.begin();for(const n of this.batches)n.count=0,n.frame=void 0;for(let n=Math.floor((t-8)/4);n<=(t+e+4)/4;n++)this.railing(n);for(const n of this.batches)n.frame=this.frame;for(let n=Math.floor((t-16)/ha);n<(t+e+12)/ha;n++){const s=n*ha+6;this.building(n,s,t-s)}for(let n=Math.floor((t-12)/Ln);n<=(t+e+7)/Ln;n++){const s=this.people.paths.block(n);for(let r=0;r<s.count;r++)this.fixture(s.props[r])}for(const n of this.batches)n.flush();this.lights.flush()}orient(t,e,n){this.frame.makeRotationY(n);const s=this.frame.elements;this.frame.setPosition(t-t*s[0]-e*s[8],0,e-t*s[2]-e*s[10])}fixture(t){const e=t.station,n=this.distance-e;if(n>12||n<-this.range-7||t.kind==="rail"||t.kind==="bucket"||t.kind==="sit"||t.kind==="fish"||t.kind==="view"||t.kind==="talk"||t.kind==="phone")return;const s=ss(e,t.side)+t.side*t.offset;switch(this.orient(s,n,t.yaw),t.kind){case"tree":return this.tree(t.index,t.side,e,s);case"lamp":return this.lamp(t.side,e,s);case"light":return this.promenadeLight(e,s);case"bench":n>-111&&this.bench(e,s);return;case"bin":n>-65&&this.bin(e,s);return;case"sign":{const r=this.height(n);this.poles.put(s,r+3.8,n,.14,7.6,.14,Qr),this.box.put(s+1.62,r+6.9,n,3.5,.13,.15,Qr),this.box.put(s+2.9,r+6.9,n,4.85,1.86,.13,Ke),this.signs.put(s+2.9,r+6.9,n+.072,4.8,1.8,1,16777215)}}}railing(t){const e=t*4,n=this.distance-e,s=ss(e-2,1)+Tr,r=ss(e+2,1)+Tr,a=this.height(n+2),o=this.height(n-2),c=(s+r)*.5,l=(a+o)*.5,h=Math.hypot(4,s-r,o-a)+.015,f=Math.atan((o-a)*.25),u=Math.atan2(s-r,Math.hypot(4,o-a)),d=this.box;d.put(c,l+.25,n,.36,.21,h,11511191,f,u),d.put(c,l+1.24,n,.093,.076,h,Ke,f,u),d.put(c,l+.4,n,.066,.06,h,Ke,f,u),d.put(s,a+.82,n+2,.108,.99,.115,Ke,0,u),n>-82&&(d.put(s,a+1.31,n+2,.142,.041,.148,11178866,0,u),this.rail.put(c,l+.825,n,1,.85,h,15790320,f,u))}bench(t,e){const n=this.distance-t,s=this.height(n),r=Math.atan(He(t));this.contact.put(e,s+.193,n,1.8,1,3.3,3487277,r);for(const a of[-.77,.77])this.box.put(e,s+.39,n+a,.5,.46,.085,Ke,r),this.box.put(e-.2,s+.78,n+a,.06,.68,.07,Ke,r),this.box.put(e,s+.88,n+a,.45,.047,.065,Ke,r),this.box.put(e+.18,s+.74,n+a,.055,.24,.06,Ke,r);for(let a=0;a<3;a++)this.box.put(e-.18+a*.17,s+.635,n,.149,.061,2.13,9855039,r),this.box.put(e-.16,s+.78+a*.115,n,.07,.094,2.13,9657404,r)}bin(t,e){const n=this.distance-t,s=this.height(n);this.contact.put(e,s+.196,n,1.22,1,1.22,3487277,Math.atan(He(t))),this.poles.put(e,s+.593,n,.248,.807,.248,Ke,Math.PI),this.poles.put(e,s+1.006,n,.239,.114,.239,2435367),this.poles.put(e,s+1.084,n,.268,.091,.268,5661028);for(let r=0;r<8;r++){const a=r*Math.PI*.25;this.box.put(e+.218*Math.sin(a),s+.586,n+.218*Math.cos(a),.121,.584,.026,8541244,0,a)}}promenadeLight(t,e){const n=this.distance-t,s=this.height(n);this.lights.bulb(e,s+4.11,n+.25,1,this.frame),this.poles.put(e,s+2.04,n,.079,3.72,.079,Ke),this.poles.put(e,s+.58,n,.14,.8,.14,Ke),this.poles.put(e,s+3.91,n,.22,.11,.22,Ke,Math.PI),this.poles.put(e,s+4.11,n,.205,.34,.205,16116950,Math.PI),this.poles.put(e,s+4.36,n,.286,.173,.286,Ke);for(const r of[-1,1])this.box.put(e+.166*r,s+4.12,n,.023,.39,.025,Ke)}building(t,e,n){const s=this.box,r=this.height(n),a=ch(t),o=Math.floor(On(t,3)*3),c=Math.floor(On(t,10)*4),l=Wu[Math.floor(On(t)*Wu.length)],h=ss(e,-1)-5.68-On(t,1)*.91,f=zs(e);this.orient(h,n,f);const u=ha/Math.cos(f)-.25-(t%6===3?2.65:0),d=3.02,p=r+3.68,x=p+d*a;this.fronts.select(.5,(3-c)*.125,.5,.125),this.fronts.put(h-6.4,r+1.38,n,12.8,4.6,u,15064791);for(let g=0;g<a;g+=4){const M=Math.min(a-g,4);this.fronts.select(o%2*.5,o<2?.5:0,.5,.125*M),this.fronts.put(h-6.5,p+d*(g+.5*M),n,13,d*M,u,l)}if(s.put(h-6.45,x,n,13.53,.3,u+.19,11642007),s.put(h-6.54,x+.38,n,12.97,.63,u-.3,o===2?9473154:9984318),s.put(h-6.8,x+1.08,n+1,5.9,1.32,5.2,10852484),s.put(h-6.4,r-1,n,12.8,1.1,u,9405556),n<-92)return;const m=[8469805,4739146,8468022,5785396][c];s.put(h+.37,p-.12,n,1.36,.19,u+.11,12694949);for(const g of[-1,1]){const M=n+g*u*.242;s.put(h+.62,r+2.55,M,1.37,.112,u*.45,m,0,0,-.19),s.put(h+1.27,r+2.36,M,.09,.17,u*.45,m),s.put(h+.115,r+1.65,n+g*u*.477,.31,3.67,.49,13813949)}if(!(n<-59))for(let g=0;g<a;g++){const M=p+d*g;if(o===1&&g%2===0)continue;const _=n+(t%2?-1:1)*(o===2?3.9:5.2),v=o===2?6.9:4.55;s.put(h+.5,M,_,1.19,.18,v,14341321),s.put(h+1.06,M+.61,_,.056,.9,v-.08,o===2?6780792:5595238),s.put(h+1.06,M+1.1,_,.08,.07,v,Ke);for(const E of[-1,1])s.put(h+.51,M+.58,_+E*(v/2-.05),1.08,.98,.08,10853778);g%3===1&&(s.put(h+.2,M+2,n+.13,.39,.65,.93,13420219),s.put(h+.42,M+2,n+.09,.04,.49,.59,7368038)),o===0&&g===2&&(s.put(h+.94,M+1.23,_+1,.28,.21,1.32,9520434),s.put(h+.95,M+1.45,_+1,.33,.24,1.23,5595460))}}tree(t,e,n,s){const r=this.distance-n,a=this.height(r)+.18,o=Math.atan(He(n)),c=(e<0?6.1:5.3)+On(t,6)*3.25,l=c*(.71+On(t,7)*.42),h=On(t,12)>.52?.5:0,f=e<0&&t%2===0?l*.78:l;if(this.contact.put(s,a+.013,r,2.74,1,3,4539960,o),this.box.put(s,a+.011,r,1.08,.018,1.33,6051400,o),this.trees.select(h,0,.5,1),this.trees.put(s,a+c*.5,r,f,c,1,e<0?14539988:16775397,0,-e*.33),r>-78&&(this.trees.select(h,0,.5,1),this.trees.put(s,a+c*.5,r,f*.89,c,1,13421252,0,e*1.17)),e<0&&r>-56){this.shade.select(h,0,.5,1);const u=r-c*.25;this.shade.put(s+c*.41,this.height(u)+.028,u,l*.88,c*.96,1,2698552,-Math.PI/2+Math.atan(He(this.distance-u)),0,-1.023)}}lamp(t,e,n){const s=this.distance-e,r=this.height(s);if(this.contact.put(n,r+.193,s,1.28,1,1.24,4409685,Math.atan(He(e))),this.poles.put(n,r+4.03,s,.102,7.88,.102,Qr),this.poles.put(n,r+.68,s,.171,1.03,.171,4606027),this.box.put(n,r+.29,s,.38,.22,.38,7499881),this.poles.put(n-t*.3,r+8.32,s,.064,1.06,.064,Qr,0,0,t*.74),this.poles.put(n-t*1.04,r+8.77,s,.055,.99,.055,Qr,0,0,t*1.32),this.box.put(n-t*1.91,r+8.89,s,1.04,.146,.46,5396832),this.box.put(n-t*1.92,r+8.79,s,.83,.071,.35,14473161),this.lights.bulb(n-t*1.92,r+8.71,s+.18,0,this.frame),t<0){const a=Math.floor(e/Ln);if(a%2===0&&(this.box.put(n+.39,r+6.02,s,.8,.052,.06,Ke),this.box.put(n+.75,r+6.02,s,.058,1.33,.058,Ke),this.lights.banner(n+.75,r+6.02,s,this.frame)),a%3===0){this.box.put(n+.61,r+3.57,s,1.26,.077,.088,Ke),this.box.put(n+1.18,r+3.57,s,.41,1.06,.26,2107691);for(let o=0;o<3;o++){const c=r+3.89-o*.32;this.poles.put(n+1.18,c,s+.15,.145,.165,.145,1054747,Math.PI/2),this.lights.bulb(n+1.18,c,s+.244,2+o,this.frame)}}}}}const fn={x:.872,z:-.89,length:1.085,thickness:.108,height:1.395};function lM(i,t){const e=i.doorAngle??0,n=(e<0?-1:1)*fn.x,s=Math.sin(i.yaw),r=Math.cos(i.yaw),a=i.x+n*r+fn.z*s,o=i.z-n*s+fn.z*r;return t.yaw=i.yaw+e,t.halfDepth=fn.length/2,t.halfWidth=fn.thickness/2,t.height=fn.height,t.x=a+t.halfDepth*Math.sin(t.yaw),t.z=o+t.halfDepth*Math.cos(t.yaw),t.speed=t.vx=t.vz=0,t}const Xn=[-1,1],At=2106151,yn=1382169,Fe=10331562,Ae=-1,Ni=-2,ni=-3,cs=-4,ls=-5,ec=-6,Xo=-7,hM=[0,16777215,1055524,10818077,5382179,5382179,15066590,16757552],Le=(i,t,e)=>i+(t-i)*e;let uM=class{constructor(t){this.vehicle=t}vehicle;pos=[];rgb=[];indices=[];surfaces=[];panes=[];hubs=[];hinges=[];doorSide=0;smooth=new Map;axle=0;radius=0;color=new Vt;face(t,...e){const n=this.pos.length/3,s=this.color.setHex(t<0?hM[-t]:t);for(let r=0;r<e.length;++r){const a=e[r];this.pos.push(...a),this.rgb.push(s.r,s.g,s.b),this.surfaces.push(t<0?-t:0),this.panes.push(r===1||r===2?1:0,r>=2?1:0),this.hubs.push(this.radius,this.axle),this.hinges.push(this.doorSide)}for(let r=2;r<e.length;r++)this.indices.push(n,n+r-1,n+r)}curve(t,...e){const n=this.pos.length/3;this.face(t,...e),e.forEach((s,r)=>{let a=this.smooth.get(s);a||this.smooth.set(s,a=[]),a.push(n+r)})}window(t,e,n){const s=e===2?6:3;let r=[];for(let a=0;a<=2;a++){const o=a/2,c=[];for(let l=0;l<=s;l++){const h=l/s,f=t(h,o);f[e]+=(e===2?.036:.017)*n*16*h*(1-h)*o*(1-o),c.push(f),!(!a||!l)&&(this.curve(Ni,r[l-1],r[l],c[l],c[l-1]),this.panes.length-=8,this.panes.push((l-1)/s,o-.5,h,o-.5,h,o,(l-1)/s,o))}r=c}}box(t,e,n,s,r,a,o){const c=t-s/2,l=t+s/2,h=e-r/2,f=e+r/2,u=n-a/2,d=n+a/2;for(const p of[c,l])this.face(o,[p,h,u],[p,f,u],[p,f,d],[p,h,d]);for(const p of[h,f])this.face(o,[c,p,u],[c,p,d],[l,p,d],[l,p,u]);for(const p of[u,d])this.rect(o,c,h,l,f,p)}rect(t,e,n,s,r,a){this.face(t,[e,n,a],[s,n,a],[s,r,a],[e,r,a])}plate(t,e,n){if(this.rect(16119534,-.26,t-.056,.26,t+.056,e),!n)return;this.rect(1919930,-.26,t-.056,-.218,t+.056,e+.003);const s={sedan:"TSK012",suv:"STK210",van:"KTS120",truck:"TKS201",taxi:"TST210",minibus:"KSK020",bus:"SSK320",dolmus:"STS121",cargo:"TKT323",motorcycle:"KST303",delivery:"SKT213",fastback:"STT011",crossover:"KKS233"}[this.vehicle.type],r={3:[21,21,31],4:[28,4,31],T:[16,31,16],S:[29,21,23],K:[31,4,27],0:[31,17,31],1:[9,31,1],2:[23,21,29]},a=Array.from("34"+s,o=>r[o]);for(const[o,c]of a.entries()){const l=-.197+o*.051+(o>=2?.023:0)+(o>=5?.02:0);for(const[h,f]of c.entries())for(let u=0;u<5;u++){if(!(f&1<<u))continue;const d=u;for(;f&1<<u+1;)u++;this.rect(1712678,l+h*.012,t-.035+d*.014,l+(h+1)*.012,t-.035+(u+1)*.014,e+.004)}}}geometry(){const t=new Te;t.setAttribute("position",new se(this.pos,3)),t.setAttribute("color",new se(this.rgb,3)),t.setAttribute("surface",new se(this.surfaces,1)),t.setAttribute("pane",new se(this.panes,2)),t.setAttribute("hub",new se(this.hubs,2)),t.setAttribute("doorSide",new se(this.hinges,1)),t.setIndex(this.indices),t.computeVertexNormals();const e=t.getAttribute("normal"),n=new P,s=new P;for(const r of this.smooth.values())if(!(r.length<2)){n.set(0,0,0);for(const a of r)n.add(s.fromBufferAttribute(e,a));n.normalize();for(const a of r)e.setXYZ(a,n.x,n.y,n.z)}return t}};function fM(i,t,e,n,s){const r=e.type==="motorcycle",a=r?t*.078:(e.width/2+(e.type==="bus"?.027:s?-.012:.012))*t,o=s?20:8,c=e.wheel,h=e.type==="truck"||e.type==="van"||e.height>2,f=(u,d,p=0)=>[a+p*t,c+Math.cos(u)*c*d,n+Math.sin(u)*c*d];for(let u=0;u<o;u++){const d=u*2*Math.PI/o,p=(u+1)*2*Math.PI/o,x=f(d,1),m=f(p,1);if(i.face(yn,x,m,f(p,1,r?-.078:-.235),f(d,1,r?-.078:-.235)),!s){i.face(yn,x,m,[a,c,n]);continue}const g=f(d,.69,.006),M=f(p,.69,.006);i.face(2105896,x,m,M,g),i.radius=c,i.axle=n;const _=f(d,.612,.012),v=f(p,.612,.012);i.face(Fe,g,M,v,_),i.face(h?5461594:3159354,_,v,[a,c,n]);const E=h?.41:.168;if(i.face(h?8225927:4409675,f(d,E,.02),f(p,E,.02),[a+.026*t,c,n]),u%2===0){const w=h?2303014:u%4?8291462:13159630;i.face(w,f(d,E,.02),f(p,E,.02),f(p+.09,h?.553:.625,.016),f(d+.16,h?.553:.625,.016))}i.radius=i.axle=0}}function dM(i,t,e,n,s){const r=t.width/2,a=t.length/2,o=t.type==="sedan"?.155:.215,c=t.height>1.9,l=t.type==="suv"||t.type==="crossover",h=t.wheel+.037,f=M=>r*(1-.139*Math.max(0,1-(a-Math.abs(M))/.39)**2),u=[-a,-a+.39,a-.39,a],d=e&&t.type==="sedan",p=fn.z,x=p+fn.length;if(e){u.push(-a+.13,a-.13,-a+.04,a-.04,0),d&&u.push(p,x);for(const M of s){u.push(M-h-.02,M+h+.02);for(let _=0;_<=8;_++)u.push(M+Math.cos(_*Math.PI/8)*h)}u.sort((M,_)=>M-_)}for(const M of Xn){let _=[];for(const v of u){const E=M*f(v);let w=o;if(e)for(const C of s){const I=h**2-(C-v)**2;I>-1e-6&&(w=t.wheel+Math.sqrt(Math.max(0,I)))}const A=n-.22*Math.max(0,-v/a-.58)-(c?.16:0)*Math.max(0,-v/a-.82),y=[[E*.923,w,v],[E*.979,w+.05,v],[E*.999,A-.11,v],[E*.991,A-.066,v],[E*.97,A-.028,v],[E*.926,A,v],[E*.66,A+.023,v],[0,A+.034,v]];if(e){const C=Math.max(0,1-Math.abs(Math.abs(v)-a*.61)/.68);y.splice(2,0,[E*(.992+.012*C),Le(w+.05,A-.11,.28),v],[E*(.994+.016*C),Le(w+.05,A-.11,.72),v])}else y.splice(6,1),y.splice(3,2),y.splice(1,1);const S=Math.abs(v)===a,N=d&&_.length&&_[0][2]>=p&&v<=x;for(let C=1;C<y.length;C++){if(_.length){if(N&&C>y.length-3)continue;N&&C>1&&(i.doorSide=M),e&&C>1?i.curve(Ae,_[C-1],_[C],y[C],y[C-1]):i.face(C===1&&e?At:Ae,_[C-1],_[C],y[C],y[C-1]),i.doorSide=0}S&&C<y.length-1&&i.face(Ae,[0,y[C-1][1],v],y[C-1],y[C],[0,y[C][1],v])}S&&i.face(Ae,[0,y[y.length-2][1],v],y[y.length-2],y[y.length-1]),e&&_.length&&(w>o||_[0][1]>o)&&i.face(yn,_[0],y[0],[E*.68,w,v],[_[0][0]*.68,_[0][1],_[0][2]]),_=y}if(d){const v=(p+x)/2;i.box(M*.7,o+.056,v,.36,.082,fn.length,At),i.box(M*.43,.45,v,.55,.2,.63,2368809),i.box(M*.43,.715,.045,.53,.68,.158,3158326),i.box(M*.43,1.108,.075,.285,.201,.123,At);for(const E of[p,x])i.box(M*.734,.558,E,.315,.705,.02,yn);i.doorSide=M,i.box(M*.856,.565,v,.082,.7,fn.length,At),i.box(M*.81,.6,v,.05,.088,.51,3421752),i.box(M*.802,.745,v-.185,.024,.025,.143,Fe),i.box(M*.853,.34,x,.056,.085,.014,14954530),i.doorSide=0}}if(d){i.box(0,n-.07,-1.01,1.55,.251,.478,At),i.box(0,n-.047,-.768,1.45,.012,.015,Fe),i.box(0,.571,-.484,.255,.31,.915,3158840),i.box(0,.755,-.704,.281,.367,.168,At),i.rect(3492184,-.099,.764,.099,.892,-.616),i.box(-.43,.86,-.649,.097,.078,.262,yn);const M=(_,v)=>[-.43+v*Math.cos(_),.86+v*Math.sin(_),-.55-.35*v*Math.sin(_)];for(let _=0;_<16;_++){const v=_*Math.PI/8,E=(_+1)*Math.PI/8;i.face(yn,M(v,.144),M(v,.176),M(E,.176),M(E,.144)),(_===0||_===7||_===12)&&i.face(At,M(v,.158),M(E,.158),M(E,0),M(v-1,.04))}}if(i.box(0,o+.14,0,1.39*r,.256,t.length-.23,yn),e)for(const M of s){const _=2*t.wheel+.05-o;i.box(0,o+.01+_/2,M,1.55*r,_,2*h+.08,yn)}i.face(At,[-.702*r,o+.061,-a-.005],[-.602*r,o+.24,-a-.005],[.602*r,o+.24,-a-.005],[.702*r,o+.061,-a-.005]);const m=o+(c?.186:l?.143:.113);i.rect(At,-.832*r,o+.012,.832*r,m,a+.005),i.face(At,[-.43*r,n-.103,-a-.012],[.43*r,n-.103,-a-.012],[.36*r,n-.335,-a-.012],[-.36*r,n-.335,-a-.012]);const g=n-(c?.436:.307);if(e){i.rect(3686471,-.274,g-.07,.274,g+.072,a+.005),i.rect(6448234,-.64*r,m+.115,.64*r,m+.126,a+.005),i.box(0,m+.046,a+.015,1.67*r,.115,.054,c?At:Ae),i.face(c?At:Ae,[-.835*r,m+.1,a+.042],[.835*r,m+.1,a+.042],[.745*r,m+.172,a+.001],[-.745*r,m+.172,a+.001]),c&&i.rect(At,-.007,m+.112,.007,g-.061,a+.006),l&&i.rect(Fe,-.481,o+.028,.481,o+.074,a+.009);for(let M=0;M<4;M++){const _=n-.294+M*.052,v=(.352+.016*M)*r;i.rect(8095629,-v,_,v,_+.009,-a-.02)}i.rect(12435900,-.256,n-.302,.256,n-.194,-a-.026),i.rect(1647145,-.064,n-.195,.064,n-.114,-a-.03),i.face(Fe,[-.053,n-.124,-a-.032],[0,n-.184,-a-.032],[.053,n-.124,-a-.032])}i.plate(g,a+.012,e);for(const M of Xn){const _=M*r,v=a+.012;if(i.face(5397089,[_*.427,n-.145,-a-.008],[_*.82,n-.117,-a-.008],[_*.815,n-.25,-a-.008],[_*.489,n-.239,-a-.008]),i.face(ec,[_*.442,n-.148,-a-.012],[_*.815,n-.127,-a-.012],[_*.815,n-.169,-a-.012],[_*.458,n-.175,-a-.012]),c?(i.rect(ni,_*.704,n-.531,_*.83,n-.056,v),i.rect(15131097,_*.712,n-.357,_*.819,n-.277,v+.004)):l?(i.rect(ni,_*.345,n-.17,_*.827,n-.057,v),i.rect(ni,_*.681,n-.248,_*.827,n-.164,v)):i.face(ni,[_*.347,n-.055,v],[_*.83,n-.074,v],[_*.814,n-.216,v],[_*.405,n-.167,v]),e?i.rect(M<0?cs:ls,_*(c?.708:.63),n-.18,_*.818,n-.11,v+.009):i.rect(M<0?cs:ls,_*(c?.679:.57),n-.205,_*.828,n-.073,v+.032),!e)continue;i.rect(Fe,_*.513,n-.222,_*.585,n-.182,-a-.014),i.rect(Fe,_*.614,n-.222,_*.699,n-.182,-a-.014),i.rect(At,_*.67,o+.197,_*.827,o+.321,-a-.012),i.rect(12499893,_*.7,o+.218,_*.794,o+.235,-a-.015);for(const[w,A]of[[a,a-.13],[a-.13,a-.39]]){const y=M*(f(w)+.009),S=M*(f(A)+.009);i.face(ni,[y,n-.069,w],[S,n-.069,A],[S,n-.181,A],[y,n-.212,w]),i.face(6910070,[y,n-.144,-w],[S,n-.116,-A],[S,n-.18,-A],[y,n-.224,-w])}c||(i.face(14889766,[_*.369,n-.077,v+.008],[_*.812,n-.085,v+.008],[_*.812,n-.111,v+.008],[_*.389,n-.101,v+.008]),i.rect(15195340,_*.436,n-.156,_*.617,n-.125,v+.007),i.rect(6317674,_*.53,o+.028,_*.705,o+.089,v+.002),i.rect(At,_*.56,o+.037,_*.674,o+.08,v+.006),i.face(6448234,[_*.51,m+.157,v-.006],[_*.521,m+.157,v-.006],[_*.576,n-.163,v-.006],[_*.565,n-.163,v-.006])),i.rect(11868441,_*.574,m+.029,_*.787,m+.065,a+.049),i.box(_,o+.057,0,.031,.066,s[1]-s[0]-2*h-.12,At);const E=d?x:(c?-.327:l?-.037:.086)*a;for(const w of[d?p:(c?-.46:-.388)*a,E,.401*a])i.box(_,(n+o)/2,w,.008,n-o-.11,.009,At);d&&(i.doorSide=M),i.box(_,n-.136,E-.16,.033,.039,.189,Fe),i.doorSide=0,i.box(_,n-.136,c?E+.16:.401*a-.16,.033,.039,.189,Fe),i.box(_,n-.156,-a*.478,.018,.027,.088,M<0?cs:ls),d||i.box(_,o+.14,0,.019,.018,a*.775,l?Fe:Ae)}e&&(i.rect(Fe,-.344*r,n-.163,.344*r,n-.14,a+.009),i.rect(3752783,-.067,n-.199,.067,n-.106,a+.016),i.face(Fe,[-.058,n-.13,a+.02],[0,n-.182,a+.02],[.058,n-.13,a+.02]))}function pM(i,t,e,n){const s=t.width/2,r=t.length/2,a=t.height>1.9,o=t.type==="suv"||t.type==="crossover",c=t.type==="fastback",l=t.type==="crossover",h=(a?-.848:c?-.67:-.593)*r,f=(a?.958:o?.925:c?.938:.765)*r,u=(a?t.type==="minibus"?-.68:-.589:c?-.14:-.175)*r,d=(a?.918:l?.58:o?.782:c?.41:.354)*r,p=t.height-(t.type==="taxi"?.188:.065),x=n-.012,m=a?.845:o?.793:c?.692:.75;function g(A,y,S,N){function C(z,O,V,et,K){i.face(K,A(z,V),A(O,V),A(O,et),A(z,et))}const I=S?.044:a?.093:.05,D=.083;C(0,1,0,D,Ae),C(0,1,.922,1,Ae),C(0,I,D,.922,Ae),C(1-I,1,D,.922,Ae);const U=(1-2*I)/y;for(let z=0;z<y;z++){const O=I+z*U,V=O+U,et=e?.012:.008;if(C(O,O+et,D,.922,At),e){const K=O+et,lt=V-et;C(K,lt,D,.108,S?Fe:At),C(K,lt,.89,.922,At),i.window((ht,st)=>A(Le(K,lt,ht),Le(.108,.89,st)),S?0:2,N)}else C(O+et,V-et,D,.922,Ni);C(V-et,V,D,.922,At)}}const M=A=>s*Le(.93,m,A),_=e&&t.type==="sedan";for(const A of Xn){const y=(D,U)=>[A*M(U),Le(x,p,U),Le(Le(h,u,U),Le(f,d,U),D)];if(_){const D=fn.z+fn.length,U=(z,O)=>[A*M(O),Le(x,p,O),Le(Le(fn.z,u+.057,O),D,z)];g((z,O)=>[A*M(O),Le(x,p,O),Le(y(0,O)[2],U(0,O)[2],z)],1,!0,A),i.doorSide=A,g(U,1,!0,A),i.doorSide=0,g((z,O)=>[A*M(O),Le(x,p,O),Le(D,y(1,O)[2],z)],1,!0,A)}else if(t.type==="cargo"||t.type==="delivery"){const D=t.type==="cargo"?.435:.325;if(g((U,z)=>y(U*D,z),1,!0,A),i.face(Ae,y(D,0),y(1,0),y(1,1),y(D,1)),e)for(const U of[D,.94])i.face(At,y(U,0),y(U+.004,0),y(U+.004,.925),y(U,.925))}else g(y,t.type==="minibus"?5:a?4:o&&!l?3:2,!0,A);const S=(D,U)=>[(2*D-1)*M(U),Le(x,p,U),A===1?Le(f,d,U):Le(h,u,U)];if(t.type==="delivery"&&A===1?(i.face(Ae,S(0,0),S(1,0),S(1,1),S(0,1)),i.face(At,S(.497,0),S(.503,0),S(.503,1),S(.497,1))):g(S,A===1&&a?2:1,!1,A),A===1&&e&&(o||a)){const D=(U,z)=>{const O=S(U,z);return O[2]+=.021,O};i.face(At,D(.46,.108),D(.464,.15),D(.85,.128),D(.85,.096))}const N=A*s*m,C=p+.065;if(!e)continue;const I=_?fn.z+.12:Le(h,f,.133);if(_&&(i.doorSide=A),i.box(A*s,n+.085,I,.217,.055,.096,At),i.box(A*(s+.098),n+.154,I,.208,a?.268:.109,.138,At),i.box(A*(s+.099),n+(a?.271:.196),I-.012,.193,.057,.126,Ae),i.rect(7572897,A*(s+.012),n+(a?.043:.114),A*(s+.182),n+(a?.26:.19),I+.074),i.doorSide=0,o){i.box(N*.88,C+.016,(u+d)/2,.044,.037,d-u-.15,At);for(const D of[u+.14,d-.14])i.box(N*.88,C-.025,D,.044,.067,.106,At)}a&&(i.box(A*s*.954,n-.035,f-.159,.049,.075,.29,12856875),i.box(A*s,n-.227,r*.37,.022,.042,r*.8,At))}let v=[];const E=e?[-1,-.925,-.79,-.49,0,.49,.79,.925,1]:[-1,-.79,0,.79,1],w=e?[0,.048,.14,.5,.86,.952,1]:[0,.14,.86,1];for(const A of w){const y=Le(u,d,A),S=Math.min(1,Math.min(A,1-A)*8)**.56,N=E.map(C=>[C*s*m,p+.065*S*(1-C*C)**.37,y]);if(v.length)for(let C=1;C<N.length;C++)i.curve(Ae,v[C-1],N[C-1],N[C],v[C]);v=N}if(e&&!a){const A=Le(u,d,.76);for(const y of Xn)i.face(At,[0,p+.149,A+.067],[y*.041,p+.06,A-.093],[y*.042,p+.061,A+.095])}(o||a)&&i.box(0,p,d+.039,s*1.53,.052,.105,Ae),e&&i.box(0,p-.016,d+.039,.36,.031,.12,ni)}function mM(i,t,e){const n=t.length/2,s=t.width/2,r=t.height,a=-n+2.21;i.box(0,.668,0,1.6,.39,t.length-.18,At),i.box(0,.964,0,2*s-.142,.181,t.length-.124,At),i.box(0,1.912,-n+1,2*s-.18,1.839,2,Ae),i.face(Ae,[-s+.12,2.83,-n+.28],[s-.12,2.83,-n+.28],[s-.12,r-.04,a],[-s+.12,r-.04,a]),i.box(0,(r+1.066)/2,(n+a)/2,2*s,r-1.066,n-a,13290179),i.rect(Ni,-s+.18,1.824,s-.18,2.574,-n-.015),i.rect(At,-.651,1.08,.651,1.588,-n-.015),i.box(0,.544,n-.104,s*1.87,.168,.182,Fe),i.plate(.804,n-.031,e),i.rect(7107450,-.027,1.078,.027,r,n+.005);for(const o of Xn){const c=o*s;if(i.box(c*.88,.815,n-.074,.265,.162,.165,ni),i.box(c*.91,1.21,-n-.009,.184,.159,.043,ec),i.box(c*.95,2.173,-n+.817,.035,.728,1.248,Ni),i.face(Ae,[c*.901,2.83,-n+.28],[c*.901,r-.04,a],[c*.901,2.83,a]),i.rect(7634562,.969*c,1.079,c,r,n+.009),i.rect(13907495,.406*c,1.165,.889*c,1.304,n+.012),i.rect(15975224,.43*c,1.202,.858*c,1.272,n+.016),i.rect(o<0?cs:ls,c*(e?.89:.815),.749,c*.978,.879,n+(e?.018:.043)),!!e){i.rect(13185319,c*.79,r-.093,c*.964,r-.024,n+.008),i.box(c,3.499,(a+n)/2,.036,.063,n-a,10397092),i.box(c,1.271,(a+n)/2,.036,.038,n-a,12944177),i.box(c*.89,.712,-n+1.982,.226,.639,.135,At),i.box(c*.89,.538,n-.75,.238,.735,.073,yn);for(const l of[a+.24,a+2,a+3.8,n-.24])i.box(c,1.12,l,.06,.065,.169,13074474);i.box(c,1.843,-n+.227,.342,.045,.064,At),i.box(c*1.09,2.052,-n+.227,.182,.448,.141,At),i.rect(7176590,c*1.042,1.907,c*1.143,2.243,-n+.305),i.box(c*.909,1.658,-n+1.39,.074,.057,.183,At),i.box(c*.922,1.552,-n+1.598,.043,1.127,.011,At),i.box(c*.67,2.313,n+.024,.053,r-1.17,.062,9542300),i.box(c*.695,1.674,n+.062,.305,.053,.062,At),i.box(c,1.138,(n+a)/2,.022,.095,n-a,Fe),i.box(c*.884,.658,.047,.085,.225,2.14,Fe);for(let l=0;l<7;l++)i.box(c*.97,1.273+l*.335,n+.02,.119,.054,.052,9673372),i.box(c,2.326,a+l*.882,.017,2.287,.025,13619924)}}}function Da(i,t,e,n,s,r){const a={T:[16,31,16],A:[15,20,15],K:[31,4,27],S:[29,21,23],I:[17,31,17],B:[31,21,10],D:[31,17,14],1:[9,31,1],2:[23,21,29],3:[21,21,31],4:[28,4,31]},o=-s*(t.length*4-1)*.5;for(let c=0;c<t.length;c++)for(let l=0;l<3;l++)for(let h=0;h<5;h++){if(!(a[t[c]][l]&1<<h))continue;const f=o+(c*4+l)*s;i.rect(r,f,e+s*(h-2.5),f+s,e+s*(h-1.5),n)}}function gM(i,t,e){const n=t.width*.5,s=t.length*.5,r=[[-s,.92],[-s+.1,.975],[-s+.32,1],[s-.22,1],[s-.055,.964],[s,.913]],a=[[.89,.19],[.99,.25],[1,.47],[1,1.15],[.996,2.66],[.98,2.96],[.923,3.055],[.74,3.11],[0,3.135]];for(const o of Xn){let c=[];for(const[h,f]of r){const u=a.map(([d,p])=>[n*d*o*f,p,h]);for(let d=1;d<u.length;d++){const p=d===1||d===4?At:d>5?14803415:Ae;c.length&&i.curve(p,c[d-1],c[d],u[d],u[d-1]),Math.abs(h)===s&&i.face(p,[0,u[d-1][1],h],u[d-1],u[d],[0,u[d][1],h])}c=u}const l=n*o;for(let h=0;h<8;h++){const f=-s+.38+h*1.24,u=o>0&&(h===0||h===4||h===7),d=l+o*.007;if(i.face(Ni,[d,1.19,f],[d,1.19,f+1.177],[d,2.586,f+1.177],[d,2.586,f]),u){i.box(d,1.373,f+.59,.035,2.33,1.18,At);for(const p of[.3,.87])i.box(d+o*.02,1.54,f+p,.018,1.75,.48,Ni)}else e&&(i.box(d,2.27,f+.59,.022,.032,1.19,At),i.box(d,.86,f+.59,.018,.062,1.25,5066834))}i.rect(ni,l*.73,.565,l*.87,1.13,s+.012),i.rect(o<0?cs:ls,l*.725,.84,l*.878,.974,s+.022),i.rect(ec,l*.49,.59,l*.863,.748,-s-.013),i.rect(o<0?cs:ls,l*.77,.75,l*.86,.835,-s-.013),i.rect(ni,l*.722,2.717,l*.856,2.79,s+.01);for(const h of[-2.98,2.91]){const f=e?18:8;for(let u=0;u<f;u++){const d=(m,g)=>[l+o*.012,.48+g*Math.sin(m),h+g*Math.cos(m)],p=(u/f-.055)*Math.PI*1.13,x=((u+1)/f-.055)*Math.PI*1.13;i.face(yn,d(p,.41),d(x,.41),d(x,.556),d(p,.556))}}e&&(i.box(l,2.48,-s+.11,.338,.073,.142,At),i.box(l*1.11,2.23,-s+.11,.157,.445,.164,At),i.rect(6584455,l*1.065,2.04,l*1.153,2.41,-s+.207))}if(i.rect(Ni,-1.075,1.101,1.075,2.65,-s-.012),i.rect(Ni,-1.06,1.428,1.06,2.594,s+.015),i.rect(At,-.818,.484,.818,1.213,s+.014),i.rect(At,-.989,2.62,.989,2.94,-s-.017),i.rect(At,-.463,2.172,.463,2.536,s+.023),i.box(0,3.149,.89,1.76,.222,3.37,13948373),i.box(0,.325,s-.013,2.22,.204,.115,At),e){for(let o=0;o<8;o++)i.rect(6119778,-.774,.54+.08*o,.774,.564+.08*o,s+.024);for(let o=0;o<7;o++)i.box(0,3.225,-.48+o*.439,1.49,.077,.102,10132122);Da(i,"34B",2.35,s+.03,.051,Xo),Da(i,"34B",2.78,-s-.021,.047,Xo)}i.plate(.39,s+.06,e)}function xM(i,t){const e=t?10:6;function n(s,r,a=!1){let o=[];for(const[c,l,h,f,u]of r){const d=Array.from({length:e},(p,x)=>{const m=u*Math.sin(x*2*Math.PI/e);return[c+f*Math.cos(x*2*Math.PI/e),a?l+m:l,a?h:h+m]});for(let p=0;p<e;p++)if(o.length){const x=(p+1)%e;i.curve(s,o[p],o[x],d[x],d[p])}o=d}i.face(s,...o)}n(At,[[0,.185,.05,.104,.184],[0,.392,.06,.144,.398],[0,.554,.092,.127,.465]]),n(Ae,[[0,.456,-.083,.16,.42],[0,.718,-.164,.217,.41],[0,.853,-.195,.124,.23]]),n(Ae,[[0,.522,.378,.105,.364],[0,.683,.471,.159,.455],[0,.753,.448,.134,.381]]),n(yn,[[0,.736,.386,.145,.396],[0,.799,.296,.13,.354]]);for(const s of Xn){n(2106668,[[s*.166,.25,.247,.045,.072],[s*.175,.572,-.078,.082,.092],[s*.182,.648,-.067,.09,.106],[s*.105,.831,.165,.101,.16]]),n(yn,[[s*.174,.202,.181,.069,.167],[s*.178,.26,.195,.074,.164],[s*.174,.35,.176,.067,.068]]),n(2502974,[[s*.235,.976,-.142,.063,.071],[s*.219,1.074,-.12,.083,.081],[s*.18,1.182,-.119,.09,.111],[s*.147,1.244,-.116,.077,.096]]),n(2502974,[[s*.295,.969,-.467,.048,.051],[s*.259,.988,-.334,.059,.062],[s*.234,1.023,-.165,.074,.074],[s*.229,1.03,-.12,.06,.066]],!0),t&&n(Fe,[[s*.284,.974,-.429,.058,.059],[s*.28,.975,-.406,.06,.062]],!0),n(At,[[s*.286,.911,-.483,.057,.066],[s*.284,1.003,-.46,.065,.071]]);const o=s*.111;i.box(s*.199,.634,.906,.082,.039,.079,s<0?cs:ls),i.box(s*.222,.769,-.664,.069,.037,.087,s<0?cs:ls),t&&(n(Fe,[[o,.279,-.746,.022,.023],[o,.934,-.446,.022,.024]]),i.box(o,.329,.43,.04,.068,.67,4934990),i.box(s*.25,.967,-.46,.26,.045,.043,At),i.box(s*.292,1.034,-.489,.024,.164,.031,At),i.box(s*.306,1.117,-.501,.123,.065,.047,At),i.box(s*.306,1.119,-.474,.101,.04,.01,Fe))}n(2700611,[[0,.774,.164,.158,.138],[0,.927,.102,.178,.139],[0,1.158,-.052,.226,.162]]),n(12040888,[[0,1.158,-.052,.227,.163],[0,1.181,-.067,.226,.162]]),n(2700611,[[0,1.181,-.067,.225,.161],[0,1.246,-.116,.209,.142],[0,1.313,-.159,.106,.093]]),n(13948365,[[0,1.272,-.19,.097,.133],[0,1.336,-.221,.145,.183],[0,1.521,-.228,.157,.183],[0,1.603,-.227,.121,.142],[0,1.657,-.232,.044,.061]]),n(Ni,[[0,1.372,-.308,.133,.107],[0,1.43,-.288,.158,.155],[0,1.529,-.269,.15,.138]]),n(Ae,[[0,.698,-.632,.157,.132],[0,.895,-.589,.193,.177],[0,1.049,-.526,.13,.104]]),i.rect(ec,-.128,.762,.128,.868,-.781),i.rect(ni,-.121,.663,.121,.727,.931),i.rect(15067108,-.101,.467,.101,.585,.87),t&&(n(At,[[0,1.311,-.221,.144,.18],[0,1.334,-.221,.151,.188]]),i.box(0,.594,.86,.057,.146,.056,At),i.box(0,.463,.328,.301,.214,.23,At),i.box(.188,.38,.652,.108,.115,.473,Fe),i.rect(At,.148,.343,.222,.421,.894),Da(i,"34",.536,.88,.014,At))}function vM(i,t,e){const n=t.width/2,s=t.length/2;if(t.type==="taxi"){if(i.box(0,1.492,-.042,.484,.157,.166,Xo),i.box(0,1.426,-.042,.548,.032,.214,At),e){Da(i,"TAKSI",1.506,.045,.021,At);for(const r of Xn)for(let a=0;a<27;a++)i.box(r*n,.667+a%2*.054,-.844+a*.064,.018,.055,.065,2113907)}}else if(t.type==="minibus"||t.type==="dolmus"){const r=t.height,a=t.type==="minibus";i.box(0,r-.174,s*.934,.857,.204,.105,At),e&&Da(i,a?"D12":"D24",r-.174,s*.934+.06,.032,Xo);for(const o of Xn)i.box(o*n,a?.869:.813,.06,.023,a?.211:.078,s*1.57,a?15197912:2312296),e&&i.box(o*n,.552,s*.065,.024,.034,s*1.51,At);a&&i.box(0,r-.028,.138,1.02,.144,1.443,15197912)}else if(t.type==="delivery"||t.type==="cargo"){for(const r of Xn){const a=r*n;if(i.box(a,.647,.37,.029,.096,s*1.25,At),t.type==="delivery")for(let o=0;o<3;o++){const c=.35+o*.51,l=h=>a*(.939-.085*(h-1.23)/1.38);i.face(o===0?2504267:14116133,[l(1.41),1.41,c],[l(1.41),1.41,c+.39],[l(2.18),2.18,c+.094],[l(2.18),2.18,c-.296])}e&&i.box(a*.851,1.01,s*.616,.09,.03,s*.51,Fe)}if(t.type==="cargo")for(const r of[-.536,.687])i.box(0,t.height,r,1.69,.075,.096,At)}else if(t.type==="fastback")i.rect(ni,-.699,.848,.699,.882,s+.038),i.box(0,.974,s-.065,1.49,.054,.164,At),i.box(0,.274,-s,1.48,.084,.089,yn);else if(t.type==="crossover"){i.box(0,t.height-.069,s*.623,1.553,.087,.31,At);for(const r of Xn)i.box(r*n,.344,.03,.052,.155,1.736,yn)}}const fd=i=>i.type==="truck"?2.855:i.type==="bus"?2.98:i.type==="motorcycle"?.746:i.length*.315,dd=i=>i.type==="truck"?2.829:i.type==="bus"?2.91:i.type==="motorcycle"?.749:i.length*.304;function _M(i,t){const e=new uM(i),n=[-fd(i),dd(i)];if(i.type==="truck"&&n.splice(1,0,1.695),i.type==="truck")mM(e,i,t);else if(i.type==="bus")gM(e,i,t);else if(i.type==="motorcycle")xM(e,t);else{const s=i.height>1.9?1.23:i.type==="suv"?1.087:i.type==="crossover"?1.041:.951;dM(e,i,t,s,n),pM(e,i,t,s),vM(e,i,t)}for(const s of n)for(const r of Xn)fM(e,r,i,s,t);return e.geometry()}const bo=64,sl=384,ua=6,So=ua*3,wo=(i,t)=>new Ee(new Float32Array(i*t),t).setUsage(en);class MM{p=wo(bo*So,3);rgb=wo(bo*So,3);d=wo(sl,3);size=wo(sl,2);lamps=0;drops=0;wet=0;night=0;quality=2;pools=new Ve(new Te,new tn({transparent:!0,vertexColors:!0,opacity:.23,depthWrite:!1,side:We,blending:ya,forceSinglePass:!0,fog:!1}));mist=new zf(new Te,new Mn({transparent:!0,depthWrite:!1,uniforms:{shade:{value:1}},vertexShader:`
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
      }`}));constructor(){this.pools.name="Vehicle reflections",this.mist.name="Tyre mist",this.pools.frustumCulled=this.mist.frustumCulled=!1,this.pools.visible=this.mist.visible=!1,this.pools.geometry.setAttribute("position",this.p).setAttribute("color",this.rgb),this.mist.geometry.setAttribute("position",this.d).setAttribute("droplet",this.size);const t=[];for(let e=0;e<bo;e++)for(let n=0;n<ua-1;n++)for(let s=0;s<2;s++){const r=e*So+n*3+s;t.push(r,r+3,r+4,r+4,r+1,r)}this.pools.geometry.setIndex(t)}begin(t,e,n){this.wet=t,this.night=e,this.quality=n,this.drops=this.lamps=0}streak(t,e,n,s,r,a,o,c,l){if(l<.01||this.lamps>=bo)return;let h=this.lamps++*So;const f=c?-1:1;for(let u=0;u<ua;u++){const d=u/(ua-1),p=f*(a-.21+d*(c?10.4:2+3.23*this.wet)),x=c?.46+d*1.43:.53-d*.19,m=l*(1-d)*Math.min(1,5*d);for(let g=-1;g<=1;g++){const M=o+g*x,_=n+p*s-M*r;this.p.setXYZ(h,e+p*r+M*s,t(_)+.045,_);const v=g?0:m;this.rgb.setXYZ(h++,v,c?v*.91:v*.032,c?v*.73:v*.008)}}}car(t,e,n,s,r,a,o,c,l,h,f,u){const d=Math.abs(s),p=28+this.quality*15;if(d>=p)return;const x=Math.min(1,(p-d)/11),m=this.wet*Math.min(1,Math.max(0,(h-2)/9))*x,M=d<p*.62?5+this.quality*5:4+this.quality;for(let _=-1;_<=1;_+=2){if(u&&_===1)continue;const v=u?0:_*c*.32;if(this.streak(t,n,s,r,a,o*.5,v,!0,x*(this.night+.12*this.wet)),this.streak(t,n,s,r,a,o*.5,v,!1,x*(.18*this.night+.77*this.wet)*(.48+.52*this.night+f)),!(m<.01))for(let E=0;E<M&&this.drops<sl;E++){const w=(e*.213+E*.618+_*.171+93)%1,A=Math.sin(E*12.91+_*3.32),y=l+w*(.82+.175*h),S=(u?0:_*c*.409)+(A*.5+_*.24)*w,N=s+y*r-S*a,C=.093+w*(1.08+A*.68)*(1-w*.7),I=E%4===0;this.d.setXYZ(this.drops,n+y*a+S*r,t(N)+C,N),this.size.setXY(this.drops++,I?245+w*460:24+w*94,(I?.174:.51)*m*(1-w))}}}finish(){this.pools.visible=!!this.lamps,this.mist.visible=!!this.drops,this.lamps&&(this.pools.geometry.setDrawRange(0,this.lamps*(ua-1)*12),this.p.needsUpdate=this.rgb.needsUpdate=!0),this.drops&&(this.mist.material.uniforms.shade.value=1-.45*this.night,this.mist.geometry.setDrawRange(0,this.drops),this.d.needsUpdate=this.size.needsUpdate=!0)}}const fa=_h+32,ta=11;function yM(i){const t=new d1({vertexColors:!0,side:We,specular:7830399,shininess:72});return t.onBeforeCompile=e=>{e.uniforms.climate={value:i},e.vertexShader=`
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
        vec2 pivot = vec2(doorSide * ${fn.x}, ${fn.z});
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
      `)},t}function bM(){const t=new Uint8Array(16384);for(let r=0;r<64;r++)for(let a=0;a<64;a++){const o=(a+.5)/64*2-1,c=(r+.5)/64*2-1,l=Math.hypot(Math.max(0,Math.abs(o)-.48),Math.max(0,Math.abs(c)-.68)*1.6),h=Math.hypot(Math.max(0,Math.abs(o-.13)-.49),Math.max(0,Math.abs(c-.05)-.7)*1.6),f=Math.max(0,Math.min(1,(.47-l)*3.9))*.48+Math.max(0,Math.min(1,(.36-h)*10))*.34;t.set([8,14,23,Math.round(f*255)],(r*64+a)*4)}const e=new Ws(t,64,64);e.colorSpace=_n,e.magFilter=e.minFilter=qe,e.needsUpdate=!0;const n=new tn({map:e,transparent:!0,depthWrite:!1}),s=new jn(new Xe(1,1).rotateX(-Math.PI/2),n,fa);return s.instanceMatrix.setUsage(en),s.frustumCulled=!1,s}function SM(){const i=new Xe(1,1,14,12),t=i.getAttribute("uv"),e=[];for(let s=0;s<t.count;s++){const r=t.getY(s),a=Math.abs(t.getX(s)-.5),c=Math.min(1,r*12)*(1-r*r)*Math.exp(-(((a-.19)/(.105+r*.05))**2));e.push(c,c*.93,c*.76)}i.setAttribute("color",new se(e,3));const n=new Ve(i,new tn({blending:ya,vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1}));return n.name="Headlight beams",n.visible=n.frustumCulled=!1,n}class wM extends jd{night=0;quality=2;snapshotSize=4+_h*ta;frame=new Float32Array(this.snapshotSize);playback=!1;root=new Wn;pose=new Me;color=new Vt;cinematic=!1;shadows=bM();beams=SM();climate=new xt;weather=new MM;batches=[];constructor(){super();const t=yM(this.climate);this.root.add(this.shadows);for(const e of Sn)for(const n of[!0,!1]){const s=_M(e,n),r=new Ir(new Float32Array(fa*4),4).setUsage(en),a=new Ir(new Float32Array(fa*4),4).setUsage(en);s.setAttribute("signals",r),s.setAttribute("articulation",a);const o=new jn(s,t,fa);o.setColorAt(0,this.color),o.instanceColor.setUsage(en),o.instanceMatrix.setUsage(en),o.frustumCulled=!1,o.count=0,this.root.add(o),this.batches.push({mesh:o,signals:r,articulation:a})}this.root.add(this.beams,this.weather.pools,this.weather.mist),this.reset()}capture(t,e){t[e++]=this.distance,t[e++]=this.playerX,t[e++]=this.night,t[e++]=this.wet;for(const n of this.cars)t[e]=n.active?n.id:0,n.active&&(t[e+1]=n.x,t[e+2]=n.ahead,t[e+3]=n.yaw,t[e+4]=n.widthScale,t[e+5]=n.brakeLight,t[e+6]=n.speed,t[e+7]=n.kind,t[e+8]=n.color,t[e+9]=n.flashing,t[e+10]=+n.headlights),e+=ta}restore(t,e,n,s){this.playback=!0;const r=this.frame,a=s<.5?e:n;for(let o=0;o<4;o++)r[o]=t[e+o]*(1-s)+t[n+o]*s;for(let o=4;o<this.snapshotSize;o+=ta){if(r[o]=t[a+o],!r[o])continue;const c=t[e+o]===t[n+o];for(let l=o+1;l<o+ta;l++)r[l]=c&&l<o+7?t[e+l]*(1-s)+t[n+l]*s:t[a+l]}}live(){this.playback=!1}reset(){this.live(),super.reset()}update(t,e,n,s,r){return this.live(),super.update(t,e,n,s,r)}get station(){return this.playback?this.frame[0]:this.distance}get climateNight(){return this.playback?this.frame[2]:this.night}get rain(){return this.playback?this.frame[3]:this.wet}shine(t,e,n,s,r){const{uv:a,position:o}=this.beams.geometry.attributes,c=Math.sin(s),l=Math.cos(s);for(let h=0;h<a.count;h++){const f=a.getY(h),u=(a.getX(h)-.5)*(3.25+4*f),d=r+18*f,p=e+u*l-d*c,x=n-u*c-d*l;o.setXYZ(h,p,t(x)+lc(this.station-x,p)+.044,x)}o.needsUpdate=!0,this.beams.visible=!0}place(t,e,n,s,r,a,o,c,l,h,f,u=!1,d=0,p=0){const x=Sn[n],m=x.length/2;if(u&&this.shine(t,r,a,o,m),a<-e-m||a>(this.cinematic?20:6)+m||this.shadows.count>=fa||!this.cinematic&&x.height>2&&a>m+.43&&Math.abs(r-(this.playback?this.frame[1]:this.playerX))<x.width*.5+.38)return;const{mesh:g,signals:M,articulation:_}=this.batches[n*2+(a<-(this.quality===0?19:this.quality===1?29:39)&&!d?1:0)],v=this.pose,E=-Math.atan((t(a+1)-t(a-1))*.5),w=fd(x),A=dd(x),y=this.station-a,S=Math.sin(o),N=Math.cos(o);l>=0&&(this.climate.x>0||this.climate.y>0)&&this.weather.car(t,y,r,a,N,S,x.length,x.width*c,A,p,l,x.type==="motorcycle");const C=lc(y+w*N,r-w*S),I=lc(y-A*N,r+A*S),D=Math.atan((C-I)/(w+A));v.position.set(r,t(a)+(C*A+I*w)/(w+A),a),v.rotation.set(E+D,o,0),v.scale.set(c,1,1),v.updateMatrix();const U=g.count++;g.setMatrixAt(U,v.matrix),g.setColorAt(U,this.color.setHex(s)),M.setXYZW(U,l,h,Math.sin(f),Math.cos(f)),_.setXYZW(U,Math.sign(d),Math.sin(d),Math.cos(d),+u),v.position.y=t(a)+.039,v.rotation.x=E,v.scale.set(x.width*c*1.48,1,x.length*1.17),v.updateMatrix(),this.shadows.setMatrixAt(this.shadows.count++,v.matrix)}render(t,e,n,s=!1){this.cinematic=s,this.climate.set(this.climateNight,this.rain),this.weather.begin(this.rain,this.climateNight,this.quality);for(const{mesh:r}of this.batches)r.count=0;if(this.shadows.count=0,this.beams.visible=!1,this.playback){const r=this.frame;for(let a=4;a<this.snapshotSize;a+=ta)r[a]&&this.place(t,e,r[a+7],r[a+8],r[a+1],-r[a+2],r[a+3],r[a+4],r[a+5],r[a+9],(r[0]+r[a+2])/Sn[r[a+7]].wheel,!!r[a+10],0,r[a+6])}else for(const r of this.cars)r.active&&this.place(t,e,r.kind,r.color,r.x,-r.ahead,r.yaw,r.widthScale,r.brakeLight,r.flashing,(this.distance+r.ahead)/Sn[r.kind].wheel,r.headlights,0,r.speed);if(n)for(const r of n)this.place(t,e,r.kind,r.color,r.x,r.z,r.yaw,1,-1,0,0,!1,r.kind===0?r.doorAngle:0);this.shadows.instanceMatrix.needsUpdate=!0,this.weather.finish();for(const{mesh:r,signals:a,articulation:o}of this.batches)r.visible=r.count>0,r.visible&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0,a.needsUpdate=!0,o.needsUpdate=!0)}}const Xu=new P(0,-1,0),Ts=new P,ea=new P,ns=new P,Eo=["wheels","buckle","knees","stretch","gloves","helmet","look","weight","rest"],{smoothstep:qu}=be;class EM{action="wheels";clock=-2.4;duration=3.6;weight=0;advance(t,e){if(!e){this.weight=Math.max(0,this.weight-t*2.25);return}if(this.clock+=t,this.clock>=this.duration){this.clock=-1.3-Math.random()*2;const s=Eo.indexOf(this.action);this.action=Eo[(s+1+Math.floor(Math.random()*(Eo.length-1)))%Eo.length],this.duration=2.7+Math.random()*1.25}const n=this.clock/this.duration;this.weight=qu(n,0,.33)*(1-qu(n,.64,1))}body(t,e,n,s){const r=this.weight;switch(this.action){case"wheels":t.position.x+=.049*r,t.position.y-=.143*r,t.position.z+=.07*r,e.rotateX(.41*r),e.rotateY(.59*r),n.rotateY(.72*r),n.rotateX(-.6*r);break;case"buckle":t.position.x+=.06*r,t.position.z+=.069*r,t.position.y-=.318*r,e.rotateX(-1.12*r),n.rotateX(-1.18*r);break;case"stretch":case"knees":{const a=this.action==="knees"?.14+.073*Math.sin(s*5):.186;t.position.y-=a*r,e.rotateX(-.34*r),t.position.z+=.08*r;break}case"weight":t.position.x-=.159*r,e.rotateZ(.1*r);break;case"look":n.rotateY(.78*r),e.rotateY(.28*r);break;case"helmet":case"gloves":n.rotateX(-.38*r);break;case"rest":e.rotateX(-.12*r),n.rotateX(-.2*r)}}skate(t,e){const n=this.weight;t===-1&&(this.action==="wheels"?(e.position.lerp(ns.set(-.166,.836,.596),n),e.rotateX(-1.42*n),e.rotateY(-.56*n)):this.action==="buckle"?(e.position.lerp(ns.set(-.25,.24,-.422),n),e.rotateY(-.49*n)):this.action==="stretch"&&(e.position.x-=.43*n))}arm(t,e,n,s,r,a,o){const c=this.weight;if(!c)return;if(this.action==="wheels"&&t<0)ns.set(-.073,.051,.102).applyQuaternion(s.quaternion).add(s.position);else if(this.action==="buckle"&&t<0)ns.set(-.079,.229,.014).applyQuaternion(s.quaternion).add(s.position);else if(this.action==="helmet")ns.set(.185*t,.023,.006).applyQuaternion(r.quaternion).add(r.position);else if(this.action==="gloves")ns.set(t*.061,.344+.032*Math.sin(o*6)*t,-.342).applyQuaternion(a.quaternion).add(a.position);else return;Ts.set(0,-.265,0).applyQuaternion(n.quaternion).add(n.position).lerp(ns,c).sub(e.position);const l=be.clamp(Ts.length(),.092,.559);Ts.normalize();const h=(.295**2-.265**2+l*l)/(2*l);ea.set(t,-.5,.21).lerp(ns.subVectors(n.position,e.position).normalize(),1-c),ea.addScaledVector(Ts,-ea.dot(Ts)).normalize(),n.position.copy(e.position).addScaledVector(Ts,h).addScaledVector(ea,Math.sqrt(.295**2-h**2)),e.quaternion.setFromUnitVectors(Xu,ea.subVectors(n.position,e.position).normalize()),n.quaternion.setFromUnitVectors(Xu,Ts.multiplyScalar(l).add(e.position).sub(n.position).normalize())}}const ue={cloth:0,rubber:1,shell:2,lens:3,metal:4,skin:5},Yu=[[219,0,.48],[179,0,.22],[89,8,.055],[37,69,.012],[97,186,.08],[163,0,.13]],xn=128,rl=xn*3,ju=xn*2;let TM;function AM(){const i=new Uint8Array(rl*ju*4),t=new Uint8Array(i.length),e=new Float32Array(xn*xn);let n=387;const s=()=>((n=Math.imul(n,1664525)+1013904223>>>0)>>>9)/8388608,r=(o,c)=>(o+xn)%xn+(c+xn)%xn*xn;for(let o=0;o<Yu.length;o++){const[c,l,h]=Yu[o],f=o===ue.cloth,u=o===ue.metal,d=(p,x)=>4*(p+xn*(o%3)+(x+xn*Math.floor(o/3))*rl);for(let p=0;p<xn;p++)for(let x=0;x<xn;x++){const m=d(x,p),g=Math.cos(x*1.57)*Math.sin(p*1.57)+.43*Math.sin((2*x+p)*.785),M=(x+(p&8))%16<2&&p%8<2,_=s()-.5,v=f?g*.38+(M?-.65:0)+_*.27:u?Math.sin(p*2.25)*.2+_*.18:_;e[r(x,p)]=v,i[m]=Math.min(255,f?224+52*v:247+v*15),i[m+1]=c+Math.round(v*21),i[m+2]=l;const w=Math.sin((x+.285*p+1.6*Math.sin(p*.028))*.81)>.78&&Math.sin(x*.68+p*.079)>-.36;i[m+3]=w?213+42*s():21+78*s()}for(let p=0;p<xn;p++)for(let x=0;x<xn;x++){const m=d(x,p),g=(e[r(x-1,p)]-e[r(x+1,p)])*h,M=(e[r(x,p-1)]-e[r(x,p+1)])*h,_=127/Math.sqrt(g*g+M*M+1);t[m]=128+g*_,t[m+1]=128+M*_,t[m+2]=128+_,t[m+3]=255}}function a(o){const c=new Ws(o,rl,ju);return c.generateMipmaps=!0,c.magFilter=qe,c.minFilter=Ui,c.needsUpdate=!0,c}return{surface:a(i),normal:a(t)}}function CM(){const{surface:i,normal:t}=TM??=AM(),e=new Jf({vertexColors:!0,roughnessMap:i,metalnessMap:i,normalMap:t,roughness:1,metalness:1});return e.onBeforeCompile=n=>{n.vertexShader=`attribute float abrasion; varying float vWear;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWear = abrasion;`),n.fragmentShader=`varying float vWear;
`+n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      diffuseColor.rgb *= texelRoughness.r;
      float scratches = smoothstep(.35,.9,texelRoughness.a);
      vec3 dust = mix(vec3(.116,.097,.084),vec3(.48,.437,.392),scratches);
      diffuseColor.rgb = mix(diffuseColor.rgb, dust, vWear*(.29 + .70*texelRoughness.a));
      roughnessFactor = mix(roughnessFactor,.93,vWear*.8);`)},e}class RM{data;zones=new Map;abrasion;local;changed=!1;constructor(t){const{skinIndex:e,position:n,uv:s}=t.geometry.attributes;this.local=new Float32Array(n.array),this.abrasion=new Ee(new Float32Array(n.count),1).setUsage(en),t.geometry.setAttribute("abrasion",this.abrasion);for(let r=0;r<n.count;r++){let a=t.skeleton.bones[e.getX(r)];if(a.name==="wheel")continue;a.name==="glove"&&(this.local[3*r+1]-=.265,a=a.parent),s.getX(r)>2/3&&s.getY(r)>.5&&(this.local[3*r]=100);let o=this.zones.get(a);if(!o){const c=a.name==="jacket"?.205:a.name==="elbow"||a.name==="helmet"?.135:.161;o={start:r,end:r,offset:8*this.zones.size,radius:c,dirty:!1},this.zones.set(a,o)}o.end=r+1}this.data=new Float32Array(this.zones.size*8)}rub(t,e,n){const s=this.zones.get(t);if(!s||n<8e-4)return;const r=this.data;let a=1/0,o=s.offset;for(let c=s.offset;c<=s.offset+4;c+=4){const l=r[c+3]?(e.x-r[c])**2+(e.y-r[c+1])**2+(e.z-r[c+2])**2:1/0;l<a&&(a=l,o=c)}if(a>(s.radius*.63)**2){const c=s.offset;if(o=r[c+3]<=r[c+7]?c:c+4,r[o+3]>.08)return;e.toArray(r,o)}r[o+3]!==1&&(r[o+3]=Math.min(1,r[o+3]+n),this.changed=s.dirty=!0)}flush(){if(!this.changed)return;const{data:t,local:e,abrasion:n}=this;for(const s of this.zones.values()){if(!s.dirty)continue;s.dirty=!1;const r=1/(s.radius*s.radius);for(let a=s.start;a<s.end;a++){let o=0;for(let c=s.offset;c<s.offset+8;c+=4){if(!t[c+3])continue;const l=(e[a*3]-t[c])**2+(e[a*3+1]-t[c+1])**2+(e[a*3+2]-t[c+2])**2;o=Math.max(o,t[c+3]*Math.min(1,(1-l*r)*1.55))}n.setX(a,o)}}n.needsUpdate=!0,this.changed=!1}restore(t,e){for(const n of this.zones.values())for(let s=n.offset;s<n.offset+8;s++)this.data[s]!==t[e+s]&&(this.data[s]=t[e+s],this.changed=n.dirty=!0);this.flush()}reset(){this.data.fill(0),this.abrasion.array.fill(0),this.abrasion.needsUpdate=!0,this.changed=!1}}const Qt=1185049,gi=2632752,dn=4475213,lh=11350293,Qe=16079645,pd=16744744,un=15855076,hh=12154962,uh=1316377,zn=9803413,na=Math.PI*2,PM={body:un,cuff:Qe,frame:pd,rim:Qe,tire:un};class LM{positions=[];colors=[];finishUV=[];coating=ue.cloth;joints=[];indices=[];color=new Vt;bones=[];joint(t){const e=new kf;return e.name=t,this.bones.push(e),e}vertex(t,e,n,s=1){const r=this.positions.length/3;this.positions.push(t,e,n),this.colors.push(this.color.r*s,this.color.g*s,this.color.b*s);const a=this.bones[this.bones.length-1].name,o=a==="jacket"?.29:a==="inline skate"?.184:a==="thigh"||a==="shin"?-.22:a==="sleeve"||a==="elbow"?-.13:0,c=a==="jacket"?1.2:a==="wheel"?4:a==="glove"?2.9:1.48,l=.5+c*(t+.64*n),h=.5+c*(e-o-.19*n);return this.finishUV.push((this.coating%3+Math.max(.05,Math.min(.95,l)))/3,(Math.floor(this.coating/3)+Math.max(.05,Math.min(.95,h)))/2),this.joints.push(this.bones.length-1,0,0,0),r}quad(t,e,n,s){this.indices.push(t,e,s,e,n,s)}loft(t,e,n=12,s=0,r=n,a=0){this.color.setHex(t);const o=r===n,c=o?n:r+1;let l=this.positions.length/3;for(let h=0;h<e.length;h++,l+=c){const[f,u,d,p=0,x=0]=e[h];for(let m=0;m<c;m++){const g=na*(s+m)/n,M=this.coating===ue.cloth&&u>.055?Math.sin(6*g+f*21)*Math.cos(4*g-f*37):0;this.vertex(x+Math.sin(g)*(u+a+.0021*M),f+.003*M,p+Math.cos(g)*(d+a+.0021*M),(h===0?.8:1)*(1+.1*M))}if(h)for(let m=0;m<r;m++){const g=l+m,M=l+(m+1)%c;this.quad(g-c,M-c,M,g)}}if(o&&a===0)for(const h of[0,e.length-1]){const[f,u,d,p=0,x=0]=e[h],m=this.vertex(x,f,p,h===0?.7:1);for(let g=0;g<n;g++){const M=na*g/n,_=this.vertex(x+Math.sin(M)*u,f,p+Math.cos(M)*d),v=m+1+(g+1)%n;h?this.indices.push(m,_,v):this.indices.push(m,v,_)}}}oval(t,[e,n,s],[r,a,o],c=8){this.loft(t,[-1,-.74,0,.74,1].map(l=>{const h=Math.sqrt(1-l*l)||.12;return[n+a*l,r*h,o*h,s,e]}),c)}cord(t,e,n,s=n,r=5){this.color.setHex(t);const a=e.map(f=>new P(...f)),o=new P,c=new P,l=new P;let h=this.positions.length/3;for(let f=0;f<a.length;f++,h+=r){const u=a[f];o.subVectors(a[f+1]??u,a[f-1]??u).normalize(),f||(Math.abs(o.x)<.85?c.set(1,0,0):c.set(0,0,1)),l.crossVectors(c,o).normalize(),c.crossVectors(o,l).normalize();for(let d=0;d<r;d++){const p=n*Math.sin(na*d/r),x=s*Math.cos(na*d/r);if(this.vertex(u.x+c.x*p+l.x*x,u.y+c.y*p+l.y*x,u.z+c.z*p+l.z*x),f){const m=h+d,g=h+(d+1)%r;this.quad(m-r,g-r,g,m)}}}}print(t,e,n,s,r){this.color.setHex(t);const a=(o,c)=>(o+=(c-.386)*.2,this.vertex(o,c,.011+.127*Math.sqrt(1-(o/.201)**2)));for(let o=0;o<=4;o++){const c=s+(r-s)*o/4,l=a(c,e);a(c,n),o&&this.quad(l-2,l,l+1,l-1)}}wheel(t){const n=[[-.016,.001,uh],[-.016,.007,zn],[-.013,.009,Qt],[-.014,.011,zn],[-.012,.014,dn],[-.01,.025,dn],[-.013,.03,t.rim],[-.012,.035,uh],[-.011,.043,t.tire],[-.007,.049,11840411],[0,.051,8683380]];let s=this.positions.length/3;const r=n.concat(n.slice(0,-1).reverse().map(([a,o,c])=>[-a,o,c]));for(let a=0;a<r.length;a++,s+=24){const[o,c,l]=r[a];this.coating=c<.031?ue.metal:ue.rubber;for(let h=0;h<24;h++){const f=h*na/24;if(this.color.setHex(c>=.014&&c<.03?h%3?Qt:zn:c===.043&&(h===1||h===2||h===13)?t.rim:l),this.vertex(o,c*Math.sin(f),c*Math.cos(f)),a){const u=s+h,d=s+(h+1)%24;this.quad(u-24,u,d,d-24)}}}}blends=[];pivots=[];blend(t,e,n,s,r,a){const o=this.joint(t.name+" seam");return e.add(o),this.pivots.push({joint:o,at:n}),this.blends.push({a:this.bones.indexOf(t),b:this.bones.indexOf(o),lo:s,hi:r,max:a}),o}finish(){const t=new Te,e=new Float32Array(this.joints.length);for(let s=0;s<e.length;s+=4){e[s]=1;const r=this.positions[s*3/4+1];for(const{a,b:o,lo:c,hi:l,max:h}of this.blends){if(this.joints[s]!==a)continue;const f=Math.max(0,Math.min(1,(r-c)/(l-c))),u=h*f*f*(3-2*f);u&&(this.joints[s+1]=o,e[s]=1-u,e[s+1]=u)}}t.setAttribute("position",new se(this.positions,3)),t.setAttribute("color",new se(this.colors,3)),t.setAttribute("uv",new se(this.finishUV,2)),t.setAttribute("skinIndex",new Ih(this.joints,4)),t.setAttribute("skinWeight",new se(e,4)),t.setIndex(this.indices),t.computeVertexNormals();const n=new xm(t,CM());n.name="Traffic Skater",n.add(...this.bones.filter(s=>!s.parent)),n.bind(new Uh(this.bones));for(const{joint:s,at:r}of this.pivots)s.position.set(...r);return n.frustumCulled=!1,n.castShadow=!0,n}}function DM(i){const t=i.joint("jacket"),e=[[.004,.155,.117],[.043,.169,.129],[.062,.165,.123],[.081,.172,.131],[.156,.16,.121],[.21,.153,.111],[.262,.169,.118],[.311,.187,.124],[.338,.201,.125,.006],[.451,.201,.127,.004],[.49,.224,.115],[.522,.206,.1],[.552,.136,.086],[.568,.07,.068]];i.loft(gi,e,20),i.loft(Qt,e.slice(0,3),20,0,20,.002),i.loft(dn,e.slice(2,4),20,0,20,.003);for(const s of[-1,1])i.loft(Qt,e.slice(2,9),20,5*s-2,4,.004),i.loft(dn,e.slice(5,9),20,5*s-1,2,.006),i.loft(Qe,e.slice(7,9),20,5*s-2,4,.007),i.loft(Qe,e.slice(8,11),20,5*s-2,4,.004),i.loft(Qt,e.slice(3,5),20,s===1?0:-3,3,.006);i.loft(Qe,e.slice(10),20,0,20,.005),i.loft(Qt,[[.526,.109,.106],[.552,.105,.097],[.598,.085,.081]]),i.loft(dn,[[.581,.095,.089],[.589,.093,.087]]),i.coating=ue.skin,i.loft(hh,[[.554,.067,.067],[.666,.063,.067,-.005]]),i.coating=ue.cloth,i.loft(Qe,e.slice(9,11),20,-3,6,.003),i.loft(Qt,[[.447,.202,.127,.006],[.457,.21,.131,.004]],20,-3,6),i.loft(un,[[.461,.212,.131],[.47,.218,.128]],20,-3,6),i.loft(Qt,[[.153,.164,.128],[.169,.162,.127]],20,-3,6),i.loft(zn,[[.157,.169,.132],[.162,.169,.132]],20,-2,4),i.loft(Qe,[[.124,.009,.007,.125,-.046],[.164,.006,.005,.127,-.043]],6);for(let s=-2;s<=2;s++)i.loft(s?zn:Qe,[[.023,.173,.133],[.033,.175,.134]],40,2*s,1);i.coating=ue.rubber,i.print(un,.424,.447,-.11,-.007),i.print(un,.346,.426,-.073,-.044),i.print(un,.424,.447,.008,.102),i.print(un,.385,.426,.008,.034),i.print(un,.385,.407,.032,.102),i.print(un,.365,.386,.076,.102),i.print(un,.346,.367,.008,.102);const n=e.map(([s,,r,a=0])=>[0,s,a-r-.004]);i.cord(Qt,n,.01,.005),i.cord(7500402,n.map(([s,r,a])=>[s,r,a-.005]),.0024),i.coating=ue.metal,i.cord(zn,[[0,.534,-.108],[.003,.516,-.115],[.005,.484,-.129]],.004,.003),i.cord(Qe,[[.005,.502,-.123],[.008,.481,-.135],[.004,.469,-.133]],.0045),i.coating=ue.cloth;for(const s of[-1,1]){const r=e.slice(2,9).map(([a,o,c,l=0])=>[s*o*.811,a,l+c*.588+.006]);i.cord(5593178,r,.0026),i.cord(4343368,[[s*.13,.315,-.096],[s*.112,.262,-.094],[s*.098,.226,-.093],[s*.115,.16,-.091],[s*.132,.082,-.089]],.003),i.cord(Qt,[[s*.024,.443,-.126],[s*.09,.437,-.111],[s*.153,.432,-.081],[s*.19,.437,-.044]],.006),i.cord(13847064,[[s*.026,.443,-.131],[s*.09,.437,-.116],[s*.153,.432,-.085]],.0027)}return i.cord(un,[[.045,.396,-.123],[.092,.402,-.112],[.128,.407,-.096]],.005),i.cord(Qe,[[.045,.38,-.123],[.088,.385,-.112]],.004),t}function IM(i){const t=i.joint("helmet");i.coating=ue.skin;const e=[[-.116,.027,.032,-.061],[-.111,.041,.049,-.048],[-.101,.056,.062,-.036],[-.092,.065,.066,-.028],[-.08,.069,.078,-.019],[-.064,.073,.083,-.014],[-.036,.081,.092,-.004],[-.021,.082,.096],[.054,.081,.102],[.089,.051,.06]];i.loft(hh,e,20),i.loft(9262138,e.slice(0,4),20,0,20,9e-4),i.loft(10708294,e.slice(3,5),20,0,20,.001),i.loft(12944991,[[-.066,.01,.009,-.096],[-.058,.016,.013,-.1],[-.053,.011,.019,-.101],[-.025,.009,.015,-.095]],10),i.cord(6829866,[[-.023,-.079,-.094],[-.011,-.078,-.098],[0,-.079,-.099],[.011,-.078,-.098],[.023,-.079,-.094]],.0019,.0013),i.cord(11627598,[[-.014,-.082,-.097],[.001,-.083,-.1],[.014,-.082,-.097]],.0027);for(const s of[-1,1])i.oval(9918007,[s*.011,-.061,-.106],[.006,.004,.005],6),i.oval(5977127,[s*.01,-.063,-.107],[.003,.002,.003],6),i.oval(hh,[s*.08,-.037,.005],[.012,.023,.016]),i.oval(8868151,[s*.09,-.035,.005],[.004,.015,.01],6);i.coating=ue.rubber,i.loft(2957340,[[-.066,.066,.088],[-.043,.083,.103],[.025,.093,.11]],20,-5,10);for(let s=-6;s<=6;s++){const r=.212*s,a=Math.sin(r),o=Math.cos(r),c=s%2?3219996:2168851;i.loft(c,[[-.075+.009*Math.sin(s*4),.003,.003,o*.086,a*.075+.004],[-.045,.015,.012,o*.097,a*.079],[-.012,.013,.011,o*.105,a*.084]],6)}i.coating=ue.lens,i.loft(4537138,[[-.043,.087,.112],[-.021,.095,.12],[.006,.097,.122]],24,6,12),i.loft(8212788,[[-.019,.095,.122],[-.008,.098,.124],[.003,.098,.123]],24,7,10),i.loft(11239504,[[-.023,.096,.121],[-.02,.097,.123]],24,8,8),i.coating=ue.rubber;for(const s of[-1,1])i.cord(Qt,[[s*.09,.008,-.047],[s*.079,-.046,-.025],[s*.068,-.085,-.024],[s*.053,-.108,-.043],[s*.033,-.118,-.055],[0,-.116,-.06]],.0045,.0084),i.cord(gi,[[s*.088,.01,.048],[s*.083,-.04,.033],[s*.069,-.083,-.021]],.005,.008),i.oval(dn,[s*.072,-.08,-.02],[.007,.012,.013],6);const n=[[-.014,.094,.12,.012],[.005,.105,.136,.017],[.032,.113,.144,.019],[.054,.114,.149,.016],[.095,.096,.128,.014],[.124,.068,.089,.009],[.137,.024,.047]];i.coating=ue.shell,i.loft(un,n,24),i.loft(Qt,n.slice(0,3),24,0,24,.002),i.loft(Qt,n.slice(2,5),24,-1,2,.002),i.loft(Qe,n.slice(2),24,-1,2,.004),i.loft(lh,n.slice(1,3),24,-1,2,.004),i.loft(un,[[.011,.111,.146,.015],[.017,.113,.148,.015]],24,-1,2,.005);for(const s of[-1,1])i.loft(Qt,n.slice(3,6),24,s===1?1:-2,1,.003),i.loft(Qt,n.slice(3,5),24,s===1?3:-4,1,.003),i.loft(Qt,n.slice(3,5),24,s===1?5:-6,1,.003),i.loft(gi,n.slice(4,6),24,s===1?8:-9,1,.002),i.loft(Qt,n.slice(2,4),24,s===1?4:-10,6,.003),i.loft(Qe,n.slice(2,4),24,s===1?7:-8,1,.004),i.cord(10855066,[[s*.044,.021,.158],[s*.046,.054,.159],[s*.041,.094,.132],[s*.031,.123,.092],[s*.021,.133,.04]],.0032);return i.coating=ue.rubber,i.loft(Qt,[[-.05,.041,.014,.102],[-.031,.05,.017,.113],[-.012,.05,.016,.122]],10),i.oval(dn,[0,-.029,.132],[.02,.017,.006]),i.oval(Qt,[0,-.029,.135],[.015,.012,.005]),i.cord(pd,[[0,-.031,.141],[0,-.021,.141]],.0027),i.coating=ue.cloth,t}function UM(i,t){i.coating=ue.cloth;const e=i.joint("sleeve"),n=[[-.324,.046,.047],[-.282,.058,.055],[-.248,.06,.063],[-.204,.061,.071,.004],[-.173,.064,.073,.004],[-.152,.065,.076],[-.092,.071,.077],[-.053,.076,.082],[-.011,.074,.084],[.025,.066,.073],[.053,.048,.053],[.066,.022,.027]];i.loft(Qe,n),i.loft(gi,n.slice(0,6),12,0,12,.001),i.loft(Qt,n.slice(0,3),12,0,12,.002),i.loft(un,n.slice(4,6),12,0,12,.002),i.loft(Qe,n.slice(5),12,0,12,.002),i.loft(lh,n.slice(5,9),12,t*3-1,2,.004),i.loft(Qt,n.slice(6,8),12,t*3-1,2,.006),i.cord(lh,[[t*.067,-.142,.021],[t*.075,-.09,.026],[t*.078,-.045,.029],[t*.069,.011,.033],[t*.051,.042,.026]],.0027);const s=i.joint("elbow"),r=[[-.268,.039,.037],[-.223,.042,.044],[-.173,.045,.047],[-.161,.047,.048],[-.11,.055,.056],[-.053,.057,.058],[.012,.052,.05],[.042,.036,.035]];i.loft(dn,r),i.coating=ue.rubber,i.loft(Qe,r.slice(2,4),12,0,12,.001),i.loft(Qt,r.slice(4,7),12,-3,6,.007),i.coating=ue.shell,i.loft(gi,[[-.107,.024,.01,.058],[-.067,.047,.023,.051],[-.021,.052,.026,.046],[.014,.039,.016,.048],[.026,.023,.009,.039]],10),i.cord(dn,[[t*.028,-.079,.069],[t*.028,-.048,.072],[t*.019,.011,.062]],.004),i.coating=ue.rubber,i.loft(Qt,[[-.284,.042,.044],[-.227,.045,.046]]),i.loft(dn,[[-.258,.044,.046],[-.25,.045,.046]],12),i.loft(un,[[-.25,.045,.045],[-.244,.046,.047]],12,t*3-1,2);const a=i.joint("glove");s.add(a),i.oval(gi,[0,-.04,-.009],[.033,.053,.047]),i.oval(3356731,[t*.025,-.039,-.007],[.014,.033,.04]),i.oval(Qt,[-t*.023,-.036,-.05],[.017,.038,.017]),i.oval(Qt,[-t*.029,-.037,-.009],[.019,.036,.042]);for(let o=0;o<4;o++){const c=[.067,.075,.069,.054][o],l=-.041+o*.021;i.loft(Qt,[[-.062-c,.007,.006,l,-t*.021],[-.056-c,.012,.009,l,-t*.019],[-.06-c*.55,.015,.0105,l,-t*.004],[-.068,.02,.011,l,t*.003],[-.053,.017,.011,l,t*.006]],7),i.oval(o?dn:Qe,[t*.026,-.061,l],[.009,.013,.01],6)}return{upper:e,lower:s,hand:a}}function NM(i,t){i.coating=ue.cloth;const e=i.joint("thigh"),n=[[-.507,.045,.046],[-.474,.06,.064],[-.434,.065,.074],[-.388,.064,.076],[-.301,.074,.089,-.008],[-.219,.083,.098,-.009],[-.134,.09,.104,-.005],[-.086,.092,.11],[-.031,.092,.117,.012],[.012,.083,.113,.018],[.046,.065,.077,.016]];i.loft(gi,n),i.loft(Qt,n.slice(0,4),12,0,12,.002),i.loft(Qt,n.slice(3,9),12,t*3-1,2,.002),i.loft(dn,n.slice(4,8),12,t===1?2:-3,1,.004),i.loft(Qe,[[-.348,.072,.085],[-.337,.075,.088]],12,t*3-1,2,.004),i.loft(zn,[[-.373,.07,.081],[-.361,.073,.084]],12,t*3-1,2,.004);const s=i.joint("shin"),r=[[-.434,.039,.043],[-.329,.04,.045],[-.268,.046,.056,.009],[-.207,.054,.064,.012],[-.153,.059,.069,.013],[-.113,.06,.067,.008],[-.075,.057,.06],[-.005,.06,.059],[.042,.042,.044]];return i.loft(gi,r),i.loft(Qt,r.slice(5),12,0,12,.003),i.loft(dn,r.slice(3,6),12,t*3-2,3,.002),i.loft(Qt,r.slice(1,3),12,0,12,.002),i.loft(un,[[-.277,.047,.056,.009],[-.266,.049,.059,.009]],12),i.coating=ue.shell,i.loft(Qt,[[-.104,.029,.01,-.05],[-.067,.056,.031,-.045],[-.015,.067,.042,-.045],[.039,.06,.031,-.043],[.058,.039,.02,-.041]]),i.loft(dn,[[-.055,.026,.008,-.079],[-.009,.051,.014,-.078],[.023,.044,.012,-.073],[.039,.024,.007,-.071]],10),i.cord(Qt,[[t*.031,.016,-.084],[t*.023,-.013,-.092],[t*.013,-.044,-.087]],.004),i.cord(7501435,[[t*.047,.028,-.065],[t*.055,-.009,-.068],[t*.041,-.051,-.071]],.003),{thigh:e,shin:s}}function FM(i,t,e){const n=i.joint("inline skate"),s=[-.114,-.006,.102];i.coating=ue.metal;for(const c of[-1,1]){const l=c*.02;for(const h of s)i.loft(Qe,[[.04,.003,.009,h,l],[.052,.006,.017,h,l],[.103,.006,.048,h*.88,l]],8),i.oval(zn,[l*1.25,.051,h],[.004,.008,.008],6),i.oval(Qt,[l*1.39,.051,h],[.003,.004,.004],6);i.loft(e.frame,[[.089,.005,.147,-.006,l],[.105,.008,.142,-.006,l]],10);for(const h of[-.06,.048])i.cord(zn,[[l,.061,h-.054],[l,.094,h],[l,.061,h+.054]],.004,.005)}const r=[[.103,.048,.139,-.019],[.113,.059,.152,-.02],[.128,.062,.157,-.02],[.145,.063,.151,-.017],[.16,.062,.123,.008],[.178,.061,.104,.025],[.194,.057,.096,.034],[.223,.055,.08,.046],[.252,.052,.064,.047]];i.coating=ue.rubber,i.loft(uh,r,16),i.loft(dn,r.slice(1,3),16,0,16,.002),i.coating=ue.shell,i.loft(e.body,r.slice(2,6),16,0,16,.003),i.loft(e.body,r.slice(5),16,-5,10,.003),i.loft(Qt,r.slice(2,8),16,-1,2,.005),i.loft(e.cuff,r.slice(3,6),16,t===1?2:-4,2,.005),i.loft(Qt,r.slice(4,7),16,t===1?4:-6,2,.006),i.loft(Qt,r.slice(3,6),16,7,2,.005),i.coating=ue.cloth;const a=[[.022,.151,-.142],[.024,.157,-.12],[.025,.164,-.103],[.026,.171,-.088],[.026,.18,-.073],[.025,.19,-.062]];for(const c of[-1,1]){const l=a.map(([h,f,u])=>[c*h,f,u]);i.cord(3751230,l,.005,.004);for(let h=1;h<l.length;h++){const[f,u,d]=l[h-1],[p,x,m]=l[h];i.cord(h===5?e.cuff:12697784,[[f,u+.003,d],[0,(u+x)*.5+.006,(d+m)*.5-.009],[-p,x+.004,m]],.0023)}}i.coating=ue.rubber,i.loft(Qt,[[.196,.061,.093,.037],[.214,.061,.086,.043]],16),i.loft(Qt,[[.235,.057,.078,.045],[.266,.056,.064,.046],[.289,.048,.055,.042]]),i.loft(e.cuff,[[.239,.061,.079,.045],[.257,.061,.073,.045]],16),i.loft(gi,[[.174,.006,.008,.13],[.248,.01,.011,.117],[.278,.009,.007,.122],[.289,.008,.006,.106]],6),i.coating=ue.metal,i.oval(dn,[t*.057,.248,.025],[.012,.014,.027],6),i.cord(zn,[[t*.065,.248,.048],[t*.072,.248,.012],[t*.06,.248,-.006]],.006,.005),i.cord(Qt,[[t*.062,.205,.046],[t*.066,.205,.014],[t*.05,.205,-.03]],.006,.004),i.oval(zn,[t*.066,.205,.023],[.006,.01,.013],6),i.oval(zn,[t*.063,.194,.05],[.007,.014,.014],8),i.oval(Qt,[t*.068,.194,.05],[.007,.009,.009],6);const o=s.map(c=>{const l=i.joint("wheel");return n.add(l),i.wheel(e),{wheel:l,z:c}});return{foot:n,wheels:o}}function OM(i=PM){const t=new LM,e=t.joint("hips");t.loft(gi,[[-.092,.129,.078,.024],[-.05,.166,.12,.022],[.012,.178,.131,.013],[.064,.154,.112]],16);const n=DM(t),s=IM(t),r=[-1,1].map(l=>({side:l,...UM(t,l),...NM(t,l),...FM(t,l,i)})),a=t.blend(n,n,[0,0,0],.325,.045,.84);for(const{side:l,upper:h,lower:f,thigh:u,shin:d}of r)t.blend(h,n,[l*.207,.475,0],-.094,.053,.52),t.blend(f,h,[0,-.295,0],-.066,.042,.34),t.blend(u,e,[l*.09,0,0],-.137,.035,.42),t.blend(d,u,[0,-.465,0],-.069,.032,.29);const o=t.finish();for(const{wheels:l,hand:h}of r){h.position.y=-.265;for(const{wheel:f,z:u}of l)f.position.set(0,.051,u)}const c=new RM(o);return{pelvis:e,torso:n,head:s,limbs:r,mesh:o,hem:a,wear:c}}const kM={grade:0,tuck:0,prepare:0,air:0,landing:0,crash:0,menu:!1},{damp:ze,smoothstep:ia}=be;class Zu{state="Idle";time=0;drive=0;turn=0;stop=0;tuck=0;uphill=0;sprint=0;menu=0;air=0;compress=0;prepare=0;stumble=0;recoil=0;staggerTime=0;bump=0;ramp=0;launch=0;reach=0;brace=0;aero=0;crash=0;gather=0;advance(t,e,n,s,r,a,o){this.time+=t;const c=Math.min(1,e/23),l=ia(o.grade,.012,.09),h=Math.max(o.tuck,ia(-o.grade,.025,.11)*c),f=this.select(e,n,s,r,a,o,l,h);this.state=f,this.menu=o.menu?1:ze(this.menu,0,8,t),this.crash=o.menu?0:ze(this.crash,o.crash,17,t);const u=o.menu?0:be.clamp(o.stumble??0,0,1);this.staggerTime=u>.01&&this.stumble<.01?0:this.staggerTime+t,this.stumble=ze(this.stumble,u,19,t),this.bump=ze(this.bump,o.menu?0:be.clamp(o.bump??0,0,1),31,t);const d=f==="Bracing"?o.brace?.amount??0:0;this.brace=d>0?ze(this.brace,d,22,t):0,this.recoil=ze(this.recoil,u*(o.stumbleSide||1),13,t);const p=f==="Jump"||f==="Landing"||f==="Jump Preparation";this.gather=ze(this.gather,p?1:0,p?16:8,t),this.ramp=ze(this.ramp,o.approach??0,18,t),this.launch=ze(this.launch,o.takeoff??0,13,t),this.reach=ze(this.reach,o.descending??0,21,t),this.air=ze(this.air,p?o.air:0,o.takeoff?10:30,t),this.prepare=ze(this.prepare,f==="Jump Preparation"?o.prepare:0,22,t),this.compress=ze(this.compress,p?Math.max(o.prepare,o.landing):0,27,t);const x=(1-this.menu)*(1-this.crash),m=x*(1-Math.max(ia(this.gather,0,.88),this.air,this.compress)),g=f==="Braking";this.stop=ze(this.stop,g?r*ia(e,0,2.4):0,15,t);const M=(o.aero??ia(e,12,23))*x*m*(1-.76*Math.abs(n))*(1-u)*(1-this.ramp)*(1-d)*(1-r);return this.aero=ze(this.aero,M,9,t),this.turn=ze(this.turn,o.menu?0:n*(.36+.64*Math.sqrt(c)),12,t),this.drive=ze(this.drive,g||o.menu?0:s,10,t),this.sprint=ze(this.sprint,f==="Sprint"?1:0,7,t),this.uphill=ze(this.uphill,f==="Uphill Skating"?l:0,7,t),this.tuck=ze(this.tuck,(f==="Downhill Tuck"?h:c*.72)*(1-this.drive)*(1-this.stop)*m,8,t),m*(1-.98*this.ramp)}select(t,e,n,s,r,a,o,c){return a.menu?"Idle":a.crash>0?"Crash":a.air>0?"Jump":(a.brace?.amount??0)>.01?"Bracing":a.landing>0?"Landing":a.prepare>0?"Jump Preparation":(a.stumble??0)>.025?"Stumble":s>.025&&t>.02?"Braking":t<.05&&n<.025?"Idle":Math.abs(e)>.24?e>0?"Lean Right":"Lean Left":n>.06?o>.12?"Uphill Skating":t>15&&n>.72?"Sprint":Math.sin(r)>0?"Push Right":"Push Left":c>.28?"Downhill Tuck":"Coasting"}}const Bn=1/120,{clamp:ks}=be,Dn=new P,ii=new P,De=new P,Rn=new P,Ue=new nn,Vn=new nn,Ne=new P,re=new P,dr=new P,zM=new P(1,0,0),li=new P,md={hips:[[-.066,0,.012,.132],[.066,0,.012,.132]],jacket:[[0,.095,0,.171],[-.075,.26,0,.131],[.075,.26,0,.131],[-.093,.437,0,.144],[.093,.437,0,.144],[0,.545,0,.102]],helmet:[[0,.025,.01,.162]],sleeve:[[0,-.022,0,.093],[0,-.147,0,.089],[0,-.257,0,.075]],elbow:[[0,-.03,0,.073],[0,-.13,0,.076],[0,-.232,0,.063],[0,-.322,-.008,.071]],thigh:[[0,-.023,.01,.127],[0,-.167,0,.123],[0,-.304,-.01,.101],[0,-.419,0,.091]],shin:[[0,-.026,-.012,.091],[0,-.142,.012,.084],[0,-.25,.01,.077],[0,-.359,0,.065]],"inline skate":[[0,.06,-.114,.071],[0,.06,-.006,.064],[0,.06,.102,.068],[0,.133,-.106,.087],[0,.164,.032,.105],[0,.237,.051,.085]]};function $u(i,t,e){Vn.copy(i.quaternion).invert().multiply(t.quaternion),Rn.set(0,1,0).applyQuaternion(Vn);const n=Math.acos(ks(Rn.y,-1,1));n<.035||(i.rotateY(Math.atan2(Rn.x*e,Rn.z*e)),t.quaternion.copy(i.quaternion).multiply(Vn.setFromAxisAngle(zM,e*n)))}function qo(i,t,e){const n=t.x*e*.5,s=t.y*e*.5,r=t.z*e*.5;i.set(i.x+n*i.w+s*i.z-r*i.y,i.y+s*i.w+r*i.x-n*i.z,i.z+r*i.w+n*i.y-s*i.x,i.w-n*i.x-s*i.y-r*i.z).normalize()}class BM{constructor(t,e,n,s,r){this.bone=t,this.center=new P(...e),this.invMass=1/n,this.invI=this.invMass/(s*s),t.getWorldQuaternion(this.q),t.getWorldPosition(this.p).add(De.copy(this.center).applyQuaternion(this.q)),this.probes=r.map(([a,o,c,l])=>({local:new P(a,o,c).sub(this.center),world:new P,radius:l})),this.extent=Math.max(...this.probes.map(a=>a.local.length()+a.radius))}bone;p=new P;q=new nn;before=new P;previous=new nn;v=new P;omega=new P;center;probes;extent;invMass;invI;contact=!1;patch=new P;abrasion=0;predict(){this.before.copy(this.p),this.previous.copy(this.q),this.v.y-=9.81*Bn,this.p.addScaledVector(this.v,Bn),qo(this.q,this.omega,Bn),this.contact=!1,this.abrasion=0}weight(t,e){return this.invMass+this.invI*Rn.crossVectors(t,e).lengthSq()}project(t,e,n){this.p.addScaledVector(e,this.invMass*n),qo(this.q,Rn.crossVectors(t,e),this.invI*n)}finish(){const t=this.v.y;this.v.subVectors(this.p,this.before).multiplyScalar(1/Bn),this.contact&&(this.v.y=Math.min(this.v.y,.22+Math.max(t,-.14*t))),Vn.copy(this.previous).invert().premultiply(this.q),this.omega.set(Vn.x,Vn.y,Vn.z).multiplyScalar(Math.sign(Vn.w)*2/Bn),this.omega.clampLength(0,11).multiplyScalar(this.contact?.72:.973)}energy(){return this.v.lengthSq()/this.invMass+this.omega.lengthSq()/this.invI}}class VM{constructor(t,e,n,s,r,a=0){this.a=t,this.b=e,this.limits=r,this.region=a,this.localA=new P(...n).sub(t.center),this.localB=new P(...s).sub(e.center)}a;b;limits;region;guard=0;rest=0;localA;localB;limit(t,e){Ue.copy(t).invert().multiply(e);const n=Math.sqrt(Ue.x**2+Ue.y**2+Ue.z**2);if(n<1e-8)return!1;const s=(Ue.w<0?-2:2)*Math.atan2(n,Math.abs(Ue.w))/n,r=Ue.x*s,a=Ue.y*s,o=Ue.z*s,c=this.limits;let l=ks(r,c[0],c[1]),h=ks(a,c[2],c[3]),f=ks(o,c[4],c[5]);if(this.region&&this.guard){const d=this.region===1,p=this.region===2,x=this.guard,m=this.rest;if(d||p){const g=d?1.39-m*.18:1.26-m*.16,M=d?.88-m*.24:.435-m*.116,_=d?.39:.45,v=Math.hypot((l-_)/g,h/(d?.98:.62),f/M),E=1-x*(1-1/Math.max(1,v));l=_+(l-_)*E,h*=E,f*=E}else this.region===3?l+=x*(Math.max(l,.46-.22*m)-l):this.region===4&&(l+=x*(Math.min(l,-.31+.18*m)-l))}const u=Math.sqrt(l*l+h*h+f*f);return l===r&&h===a&&f===o&&u<=2.68?!1:(Ue.setFromAxisAngle(Rn.set(l,h,f).normalize(),Math.min(2.68,u)).premultiply(t),!0)}solve(){const{a:t,b:e}=this;if(this.limit(t.q,e.q)){Ue.multiply(Vn.copy(e.q).invert()),Rn.set(Ue.x,Ue.y,Ue.z),Rn.clampLength(0,.055);const s=Math.sign(Ue.w)*1.73/(t.invI+e.invI);qo(t.q,Rn,-s*t.invI),qo(e.q,Rn,s*e.invI)}if(Dn.copy(this.localA).applyQuaternion(t.q),ii.copy(this.localB).applyQuaternion(e.q),De.subVectors(e.p,t.p).add(ii).sub(Dn),De.lengthSq()<1e-10)return;re.copy(De).normalize();const n=1/(t.weight(Dn,re)+e.weight(ii,re));t.project(Dn,De,n),e.project(ii,De,-n)}damp(){const{a:t,b:e}=this,n=(t.contact||e.contact?.31:.14)/(t.invI+e.invI);if(De.subVectors(e.omega,t.omega),this.region&&this.guard){Ue.copy(t.q).invert().multiply(e.q);const s=Ue.w<0?-1:1,r=this.region===1?.57:this.region===2?.49:this.region===3?.84:-.74;Rn.set(2*Ue.x*s-r,Ue.y*s,2*Ue.z*s).applyQuaternion(t.q).clampLength(0,1.25),De.addScaledVector(Rn,this.guard*(1-.82*this.rest)*(e.contact?.28:1)*2.75)}t.omega.addScaledVector(De,n*t.invI),e.omega.addScaledVector(De,-n*e.invI)}pose(){const{a:t,b:e}=this,n=t.bone,s=e.bone;s.quaternion.copy(this.limit(n.quaternion,e.q)?Ue:e.q),s.position.copy(n.position).add(Dn.addVectors(this.localA,t.center).applyQuaternion(n.quaternion)).sub(ii.addVectors(this.localB,e.center).applyQuaternion(s.quaternion))}}class GM{constructor(t,e,n=0,s=0){this.a=t,this.b=e,this.startA=n,this.startB=s,this.extentSq=(t.extent+e.extent)**2}a;b;startA;startB;extentSq;solve(){const{a:t,b:e}=this;if(t.p.distanceToSquared(e.p)>this.extentSq)return;let n=0;for(let r=this.startA;r<t.probes.length;++r){const a=t.probes[r];for(let o=this.startB;o<e.probes.length;++o){const c=e.probes[o],l=a.radius+c.radius-.009,h=a.world.distanceToSquared(c.world);if(h>=l*l)continue;const f=l-Math.sqrt(h);f<=n||(n=f,re.subVectors(a.world,c.world),h<1e-10&&re.subVectors(t.p,e.p),re.normalize(),Dn.subVectors(a.world,t.p),ii.subVectors(c.world,e.p))}}if(n<=0)return;const s=1/(t.weight(Dn,re)+e.weight(ii,re));De.copy(re).multiplyScalar(Math.min(.021,.78*n)),t.project(Dn,De,s),e.project(ii,De,-s)}}class HM{c=1;s=0;top=0;box;set(t,e){this.box=t,this.c=Math.cos(t.yaw),this.s=Math.sin(t.yaw),this.top=e(t.z)+t.height}penetration(t,e){const n=this.box,s=this.top+e-t.y;if(s<=0)return 0;const r=t.x-n.x,a=t.z-n.z,o=this.c*r-this.s*a,c=n.halfWidth+e-Math.abs(o);if(c<=0)return 0;const l=this.s*r+this.c*a,h=n.halfDepth+e-Math.abs(l);return h<=0?0:(s<c&&s<h?re.set(0,1,0):c<h?re.set(this.c,0,-this.s).multiplyScalar(o<0?-1:1):re.set(this.s,0,this.c).multiplyScalar(l<0?-1:1),Math.min(c,h,s))}}function Ku(i,t,e,n,s){i.contact=!0,Dn.copy(e).applyQuaternion(i.q).addScaledVector(re,-n),ii.copy(e).applyQuaternion(i.previous).addScaledVector(re,-n),dr.subVectors(i.before,i.p).add(ii).sub(Dn),dr.x+=(s?.vx??0)*Bn,dr.z+=(s?.vz??0)*Bn,dr.addScaledVector(re,-re.dot(dr)).clampLength(0,t*(s?.34:.72)),De.copy(dr).addScaledVector(re,t),i.project(Dn,De,1/i.weight(Dn,re))}class WM{constructor(t,e,n,s,r,a,o){this.severity=a,this.spin=o,this.surface=t.mesh,this.wear=t.wear,this.hem=t.hem;for(const{upper:M,lower:_,thigh:v,shin:E,hand:w}of t.limbs)$u(M,_,1),$u(v,E,-1),w.quaternion.identity();this.surface.updateWorldMatrix(!0,!0);const c=(M,_,v,E)=>{const w=new BM(M,_,v,E,md[M.name]);return this.bodies.push(w),w},l=(M,_,v,E,w=[0,0,0],A=0)=>this.joints.push(new VM(M,_,v,w,E,A));this.hips=c(t.pelvis,[0,0,.01],11,.137),this.torso=c(t.torso,[0,.287,0],26,.198);const h=c(t.head,[0,.017,.01],5,.121);l(this.hips,this.torso,[0,0,0],[-.79,.33,-.56,.56,-.43,.43]),l(this.torso,h,[0,.682,-.035],[-.55,.7,-.89,.89,-.47,.47]);const f=[],u=(M,_,v=0,E=0)=>this.contacts.push(new GM(M,_,v,E));for(const M of t.limbs){const _=M.side,v=c(M.upper,[0,-.147,0],2.3,.111),E=c(M.lower,[0,-.169,0],1.8,.124),w=c(M.thigh,[0,-.201,0],7.9,.154),A=c(M.shin,[0,-.212,0],3.9,.143),y=c(M.foot,[0,.133,0],1.9,.111);l(this.torso,v,[_*.207,.475,0],[-.95,2.38,-.98,.98,_>0?-.25:-2.1,_>0?2.1:.25],void 0,1),l(v,E,[0,-.295,0],[.035,2.39,-.47,.47,-.08,.08],void 0,3),l(this.hips,w,[_*.09,0,0],[-.39,2.14,-.57,.57,_>0?-.15:-.89,_>0?.89:.15],void 0,2),l(w,A,[0,-.465,0],[-2.42,-.018,-.1,.1,-.045,.045],void 0,4),l(A,y,[0,-.44,0],[-.53,.78,-.57,.57,-.32,.32],[0,.184,.044]),f.push({upper:v,lower:E,thigh:w,shin:A,skate:y}),u(this.torso,v,0,2),u(this.torso,w,1,2),u(v,h),u(E,h),u(v,this.hips);for(const S of[E,A,y])u(S,this.torso),u(S,this.hips);u(w,y),u(A,h),u(y,h)}const[d,p]=f;this.pairs.push({a:d.skate,b:p.skate,limit:.86},{a:d.lower,b:p.lower,limit:1.02},{a:d.shin,b:p.shin,limit:.65}),u(d.thigh,p.thigh,1,1),u(d.upper,p.upper),u(d.lower,p.lower),u(d.shin,p.shin),u(d.skate,p.skate);for(const M of f){const _=M===d?p:d;u(M.upper,_.lower),u(M.thigh,_.shin),u(M.thigh,_.skate),u(M.shin,_.skate);for(const v of f)u(M.lower,v.thigh),u(M.lower,v.shin),u(M.lower,v.skate)}const x=ks(a,0,1);re.set(s,0,r).normalize();const g=Math.max(0,n*re.z-e*re.x)*(.32+.17*x)+.92*x;for(const M of this.bodies){const _=ks(M.p.y-this.hips.p.y,-.9,.76);M.v.set(e,.14+.36*x,-n),M.v.addScaledVector(re,g*(1-.41*_)),M.v.z-=_*(1.15+x),M.omega.set(-2.6-x,re.x*2.2+.45,re.x*2.87+.57)}}severity;spin;bodies=[];joints=[];contacts=[];nearby=[];count=0;remaining=0;slope=0;firstStep=!0;elapsed=0;pairs=[];hit={point:new P,normal:new P,speed:0,box:void 0};slide={point:new P,normal:new P,velocity:new P,speed:0,box:void 0,region:""};wear;hem;record(t,e,n){if(n?.bystander)return;const s=ii.subVectors(Ne,t.p).addScaledVector(re,-e);li.crossVectors(t.omega,s).add(t.v),li.x-=n?.vx??0,li.z-=n?.vz??0;const r=li.dot(re);li.addScaledVector(re,-r);const a=li.length(),o=(Bn*a*.51+Math.max(0,-r-1.25)*.079)*this.severity;o>t.abrasion&&(t.patch.copy(s).applyQuaternion(Vn.copy(t.q).invert()).add(t.center),t.abrasion=o),a>this.slide.speed&&t.bone.name!=="inline skate"&&(this.slide.speed=a,this.slide.point.copy(Ne).addScaledVector(re,-e),this.slide.normal.copy(re),this.slide.velocity.copy(li),this.slide.box=n,this.slide.region=t.bone.name),!(-r<=this.hit.speed)&&(this.hit.speed=-r,this.hit.point.copy(Ne).addScaledVector(re,-e),this.hit.normal.copy(re),this.hit.box=n)}hips;torso;surface;collide(t,e){for(const{local:n,radius:s}of t.probes){Ne.copy(n).applyQuaternion(t.q).add(t.p);const r=e(Ne.z,Ne.x)+s-Ne.y;r>0&&(re.set(0,1,-this.slope).normalize(),this.record(t,s),Ku(t,r,n,s));for(let a=0;a<this.count;++a){const o=this.nearby[a],c=o.penetration(Ne,s);c>0&&(this.record(t,s,o.box),Ku(t,c,n,s,o.box))}}}integrate(t){const e=this.hips.p.z;this.slope=(t(e+.15)-t(e-.15))/.3,this.elapsed+=Bn,this.spin(Bn),li.copy(this.torso.v).applyQuaternion(Vn.copy(this.torso.q).invert()).multiplyScalar(-63e-5).clampLength(0,.011),this.hem.position.lerp(li,.105),this.hem.quaternion.slerp(Vn.identity(),.072);const n=be.smoothstep(this.elapsed,.02,.28),s=be.smoothstep(this.elapsed,.3,1.1);for(const o of this.joints)o.guard=n,o.rest=s;let r=0;for(const o of this.bodies)o.predict(),r+=o.energy();for(let o=0;o<7;++o){for(const{a:c,b:l,limit:h}of this.pairs){De.subVectors(c.p,l.p);const f=De.length(),u=f-h-(1-s)*.16;if(u<=0)continue;const d=n*Math.min(.0045,.068*u)/(f*(c.invMass+l.invMass));c.p.addScaledVector(De,-d*c.invMass),l.p.addScaledVector(De,d*l.invMass)}for(const c of this.joints)c.solve();for(const c of this.bodies)for(const l of c.probes)l.world.copy(l.local).applyQuaternion(c.q).add(c.p);for(const c of this.contacts)c.solve();for(const c of this.bodies)this.collide(c,t)}let a=0;for(const o of this.bodies){o.abrasion>0&&this.wear.rub(o.bone,o.patch,o.abrasion);const c=Math.max(3.2,o.v.length()+.55);o.finish(),o.v.clampLength(0,Math.min(32,c)).multiplyScalar(.9987),a+=o.energy()}for(const o of this.joints)o.damp();if(a>r){const o=Math.sqrt(r/a);for(const c of this.bodies)c.v.multiplyScalar(o),c.omega.multiplyScalar(o)}}advance(t,e,n,s,r){this.slide.speed=0,this.remaining+=ks(t,0,.125),this.count=0;for(const a of n){const o=1.55+32*this.remaining,c=Math.cos(a.yaw),l=Math.sin(a.yaw),h=this.hips.p.x-a.x,f=this.hips.p.z-a.z;if(Math.abs(c*h-l*f)>a.halfWidth+o||Math.abs(l*h+c*f)>a.halfDepth+o)continue;(this.nearby[this.count]??=new HM).set(a,e),this.count++}for(this.firstStep&&(this.clearance(e,s,!0),this.firstStep=!1);this.remaining+1e-10>=Bn;)this.integrate(e),this.remaining-=Bn;r?(this.wear.flush(),this.pose(s),this.clearance(e,s,!1)):s.copy(this.torso.p)}clearance(t,e,n){const s=this.surface;s.updateWorldMatrix(!0,!0);const{position:r,skinIndex:a,skinWeight:o}=s.geometry.attributes,c=s.skeleton.bones,l=r.array,h=a.array,f=o.array,u=Dn.set(0,0,0),d=t(e.z),p=(t(e.z+.3)-t(e.z-.3))/.6;for(let x=0;x<4;++x){let m=0,g=0;for(let M=0,_=0;M<l.length;M+=3,_+=4){const v=c[h[_]].matrixWorld.elements,E=l[M],w=l[M+1],A=l[M+2],y=f[_+1];if(Ne.y=v[1]*E+v[5]*w+v[9]*A+v[13],Ne.z=v[2]*E+v[6]*w+v[10]*A+v[14],!(!this.count&&!y&&Ne.y+u.y>d+p*(Ne.z+u.z-e.z)+.25)){Ne.x=v[0]*E+v[4]*w+v[8]*A+v[12],y&&Ne.lerp(li.set(E,w,A).applyMatrix4(c[h[_+1]].matrixWorld),y),Ne.add(u),Ne.y<d+p*(Ne.z-e.z)+.25&&(m=Math.max(m,t(Ne.z,Ne.x)+.004-Ne.y));for(let S=0;S<this.count;S++){const N=this.nearby[S].penetration(Ne,0);N>g&&(g=N,De.copy(re))}}}if(g>0&&u.addScaledVector(De,g+.001),m>0&&(u.y+=m+.001),!g)break}for(const x of this.bodies)x.bone.position.add(u),n&&x.p.add(u);e.add(u)}pose(t){const{hips:e,torso:n}=this;e.bone.quaternion.copy(e.q),e.bone.position.copy(e.p).sub(De.copy(e.center).applyQuaternion(e.q));for(const s of this.joints)s.pose();t.copy(n.center).applyQuaternion(n.bone.quaternion).add(n.bone.position)}}const{clamp:To,smoothstep:Ao,damp:XM}=be,qM=Math.PI*2;class Ju{extension=0;reach=0;lift=0;yaw=0;spin=0;x=0;z=0;rolling=0;tracked=!1;reset(){this.rolling=this.spin=this.yaw=0,this.tracked=!1}coast(t,e=.13){const n=Math.exp(-e*t);this.spin=this.rolling*(1-n)/(.051*e),this.rolling*=n}sample(t,e){const n=t/qM+(e<0?.5:0),s=n-Math.floor(n);this.extension=Ao(s,.065,.505)*(1-Ao(s,.535,.964)),this.reach=Ao(s,.115,.548)*(1-Ao(s,.62,.995)),this.lift=Math.sin(Math.PI*To((s-.535)/.43,0,1))**2}track(t,e,n,s,r,a,o,c,l,h=0){const f=s+n.x*r+n.z*a,u=n.z*r-n.x*a,d=this.tracked&&t>0&&t<=.09&&Math.abs(f-this.x)<.7,p=d?To((f-this.x)/t,-8,8):0,x=e-(d?To((u-this.z)/t,-3,3):0);this.x=f,this.z=u,this.tracked=!0;const m=p*r+x*a,g=x*r-p*a,M=To(-Math.atan2(m,Math.max(1.6,g)),-.53,.53),_=be.lerp(o,M,d?c:0);this.yaw=d?XM(this.yaw,_,28,t):_;const v=Math.max(0,g*Math.cos(this.yaw)-m*Math.sin(this.yaw));if(l){this.coast(t);return}this.rolling=v*(1-.58*h),this.spin=this.rolling*t/.051}}const{clamp:al,smoothstep:Qu}=be,tf=new P(0,-1,0),sa=.295,ol=.265;class YM{normal=new P;tangent=new P;up=new P;rotation=new nn;basis=new jt;wrist=new P;target=new P;line=new P;pole=new P;outward=new P;span=0;offset=0;height=0;side=!1;gap=0;set(t,e){const n=Math.cos(e.yaw),s=Math.sin(e.yaw),r=t.position.x-e.x,a=t.position.z-e.z,o=n*r-s*a,c=s*r+n*a,l=Math.abs(o)-e.halfWidth,h=Math.abs(c)-e.halfDepth;this.side=l>h,this.gap=Math.max(l,h),this.offset=this.side?c:o,this.span=Math.max(0,(this.side?e.halfDepth:e.halfWidth)-.116),this.normal.set(this.side?n:s,0,this.side?-s:n).multiplyScalar((this.side?o:c)<0?-1:1),this.tangent.set(this.side?s:n,0,this.side?n:-s),this.rotation.copy(t.quaternion).invert(),this.normal.applyQuaternion(this.rotation),this.tangent.applyQuaternion(this.rotation),this.up.set(0,1,0).applyQuaternion(this.rotation),this.height=e.height<1.6?.842:e.height<1.92?.978:1.14}protect(t,e){let n=0;for(const s of[-1,0,1])this.target.set(s*.207,s?.475:.682,s?0:-.035).applyQuaternion(e.quaternion).add(e.position),n=Math.max(n,(s?.098:.172)-this.gap-this.normal.dot(this.target));t.position.addScaledVector(this.normal,n),e.position.copy(t.position)}protectSkate(t){const e=this.normal,n=.085+.108*Math.abs(e.dot(this.line.set(0,0,1).applyQuaternion(t.quaternion))),s=this.gap+e.dot(this.target.set(0,.15,0).applyQuaternion(t.quaternion).add(t.position));if(s<n){const r=(n-s)/(1-e.y*e.y);t.position.x+=e.x*r,t.position.z+=e.z*r}}protectKnee(t,e,n,s){const r=this.normal,a=.098-this.gap-r.dot(t);if(s*r.dot(n)>=a)return;this.outward.copy(r).addScaledVector(e,-r.dot(e));const o=s*this.outward.length();if(o<1e-6)return;this.outward.normalize();const c=al(a/o,-1,1);this.line.crossVectors(e,this.outward);const l=Math.sqrt(1-c*c)*(this.line.dot(n)<0?-1:1);n.copy(this.outward).multiplyScalar(c).addScaledVector(this.line,l)}solve(t,e,n,s,r){const{normal:a,tangent:o,up:c,line:l,pole:h,wrist:f,target:u,outward:d}=this,p=e.position,x=this.side&&t*a.x>0,m=o.dot(p)+(this.side?-.235:t*.132),g=al(m+this.offset,-this.span,this.span)-this.offset;u.copy(a).multiplyScalar(.054-this.gap).addScaledVector(o,g),u.addScaledVector(c,(this.height-u.y)/c.y),l.subVectors(u,p);const M=l.dot(a),_=.554**2-M*M;_>0&&l.lengthSq()>.554**2&&Math.abs(g)<this.span&&(l.addScaledVector(a,-M).setLength(Math.sqrt(_)),u.copy(p).addScaledVector(a,M).add(l));const v=x?0:r*(1-Qu(u.distanceTo(p),.58,.94));f.copy(s.position).applyQuaternion(n.quaternion).add(n.position);const E=this.gap+a.dot(f);if(v===0&&E>.155&&this.gap+a.dot(n.position)>.09)return;const w=Math.max(v,1-Qu(E,.06,.17));f.lerp(u,v);const A=.054+.105*(1-w**3);f.addScaledVector(a,Math.max(0,A-this.gap-a.dot(f))),l.subVectors(f,p);const y=al(l.length(),.209,sa+ol-.002);l.normalize(),f.copy(p).addScaledVector(l,y);const S=(sa*sa-ol*ol+y*y)/(2*y),N=Math.sqrt(Math.max(0,sa*sa-S*S));h.set((this.side?.61:1.35)*t,-1,.27).addScaledVector(a,.36),h.lerp(d.subVectors(n.position,p).normalize(),1-w),n.position.copy(p).addScaledVector(l,S),h.addScaledVector(l,-h.dot(l)).normalize(),this.gap+a.dot(n.position)+N*a.dot(h)<.085&&(d.copy(a).addScaledVector(l,-a.dot(l)),d.lengthSq()>1e-6&&h.copy(d).normalize()),n.position.addScaledVector(h,N),e.quaternion.setFromUnitVectors(tf,l.subVectors(n.position,p).normalize()),n.quaternion.setFromUnitVectors(tf,l.subVectors(f,n.position).normalize()),d.copy(a).multiplyScalar(t),h.copy(c).negate(),l.crossVectors(d,h),this.rotation.setFromRotationMatrix(this.basis.makeBasis(d,h,l)),s.quaternion.copy(n.quaternion).invert().multiply(this.rotation),this.rotation.identity(),s.quaternion.slerp(this.rotation,1-w)}}class ef{time=0;velocity=new P;speed=0;air=0;target=new P;update(t,e,n,s,r,a,o){const{clamp:c}=be,l=c(e,0,.05),h=c((n+Math.abs(s)*.42)/24,0,1),f=c((this.speed-n)*1.2,-1,1),u=c((this.air-r)*19,-1,1);this.speed=n,this.air=r,this.time+=l*(8+13*h);const d=Math.sin(this.time)+.48*Math.sin(this.time*1.64),p=Math.cos(this.time*.78);this.target.set(.006*c(s/7,-1,1)+.004*p*h,.0035*h*d+.009*u+.006*o,.008*h+.003*p*h-.008*a-.005*f);const x=Math.ceil(l*120);for(let m=0;m<x;m++){const g=l/x;this.velocity.addScaledVector(this.target,1260*g).addScaledVector(t.position,-1260*g).multiplyScalar(Math.exp(-31*g)),t.position.addScaledVector(this.velocity,g).clampLength(0,.017)}t.rotation.set(-t.position.z*2.05,.028*h*d,-t.position.x*1.4)}}const jM=new P(0,-1,0),cl=.465,nf=.44;function Co(i,t,e){i.quaternion.setFromUnitVectors(jM,t.normalize()),i.rotateY(e)}class ZM{root=new Wn;rig=OM();delta=new P;bendPole=new P;elbowLine=new P;sleevePoint=new P;clearance=new P;visibility(t){const e=this.rig.mesh.material;if(e.opacity===t)return;const n=t>0&&t<1;e.transparent!==n&&(e.transparent=n,e.needsUpdate=!0),e.opacity=t}bend=new P;ankle=new P;brakeFoot=new P;warmup=new EM;motion=new Zu;left=new Ju;right=new Ju;support=new YM;cloth=new ef;ragdoll;focus=new P;get fallHit(){return this.ragdoll?.hit}get slideHit(){return this.ragdoll?.slide.speed?this.ragdoll.slide:void 0}get skeleton(){return this.rig.mesh.skeleton}get falling(){return this.ragdoll!==void 0}get state(){return this.falling?"Crash":this.motion.state}nodes=[this.root,...this.skeleton.bones];key=new nn;poseSize=this.nodes.length*7+4+this.rig.wear.data.length;debugSpheres;probes(){this.root.updateMatrixWorld(!0);const t=this.debugSpheres??=[];let e=0;for(const n of this.skeleton.bones){const s=md[n.name];if(s)for(const[r,a,o,c]of s)(t[e++]??={point:new P,radius:c}).point.set(r,a,o).applyMatrix4(n.matrixWorld)}return t}capture(t,e=0){for(const n of this.nodes)n.position.toArray(t,e),n.quaternion.toArray(t,e+3),e+=7;this.focus.toArray(t,e),t[e+3]=this.rig.mesh.material.roughness,t.set(this.rig.wear.data,e+4)}restore(t,e=0,n=e,s=0){s=be.clamp(s,0,1);for(const r of this.nodes)r.position.fromArray(t,e).lerp(this.delta.fromArray(t,n),s),r.quaternion.fromArray(t,e+3).slerp(this.key.fromArray(t,n+3),s).normalize(),e+=7,n+=7;this.focus.fromArray(t,e).lerp(this.delta.fromArray(t,n),s),this.rig.mesh.material.roughness=be.lerp(t[e+3],t[n+3],s),this.rig.wear.restore(t,e+4)}constructor(){this.root.add(this.rig.mesh),this.update(0,0,0,0,0,0)}bounds(t){return this.root.updateWorldMatrix(!0,!1),this.root.updateMatrixWorld(!0),t.setFromObject(this.rig.mesh,!0)}fall(t,e,n,s,r){this.ragdoll||(this.root.updateMatrixWorld(!0),this.ragdoll=new WM(this.rig,t,e,n,s,r,this.coast),this.root.position.set(0,0,0),this.root.quaternion.identity(),this.ragdoll.pose(this.focus))}coast=t=>{for(const{side:e,wheels:n}of this.rig.limbs){const s=e<0?this.left:this.right;s.coast(t,2.6);for(const{wheel:r}of n)r.rotation.x-=s.spin}};simulateFall(t,e,n,s=!0){this.ragdoll?.advance(t,e,n,this.focus,s)}recover(){this.ragdoll=void 0,this.motion=new Zu,this.cloth=new ef,this.rig.hem.position.set(0,0,0),this.rig.wear.reset(),this.left.reset(),this.right.reset(),this.focus.set(0,0,0);for(const{wheels:t}of this.rig.limbs)for(const{wheel:e}of t)e.rotation.x=0;this.update(0,0,0,0,0,0)}solveLeg(t,e,n,s,r){const{ankle:a,delta:o,bend:c}=this;this.motion.brace&&this.support.protectSkate(n),a.set(0,.184,.044).applyQuaternion(n.quaternion).add(n.position),o.subVectors(a,t.position);const l=cl+nf-.006;if(o.lengthSq()>l*l){const d=Math.sqrt(Math.max(0,l*l-o.y*o.y)/(o.x*o.x+o.z*o.z||1));n.position.x+=o.x*(d-1),n.position.z+=o.z*(d-1),o.x*=d,o.z*=d,a.copy(t.position).add(o)}const h=o.length(),f=(h*h+cl**2-nf**2)/(2*h),u=Math.sqrt(Math.max(0,cl**2-f**2));o.divideScalar(h),c.set(s*.09-Math.sin(r),0,-Math.cos(r)),s===-1&&this.warmup.action==="wheels"&&this.warmup.weight&&c.lerp(this.bendPole.set(-.12,-1,-.25),this.warmup.weight),c.addScaledVector(o,-c.dot(o)).normalize(),e.position.copy(t.position).addScaledVector(o,f),this.motion.brace&&this.support.protectKnee(e.position,o,c,u),e.position.addScaledVector(c,u),Co(t,o.subVectors(e.position,t.position),r*.65),Co(e,o.subVectors(a,e.position),r)}clearArm(t,e,n,s,r){const{elbowLine:a,sleevePoint:o,clearance:c,delta:l}=this;l.normalize();const h=t*l.x;let f=h;for(let p=0;p<3;p++){const x=p===0?this.rig.pelvis.position:p===1?n.position:s.position;p?a.subVectors(p===1?s.position:this.ankle,x):a.set(0,.43,0).applyQuaternion(this.rig.torso.quaternion);const m=1/a.lengthSq(),g=p===0?.226:p===1?.157:.131;for(let M=1;M<=3;M++){const _=.112*M;o.copy(e.position).addScaledVector(l,_).sub(x),c.copy(a).multiplyScalar(be.clamp(o.dot(a)*m,0,1)),o.sub(c);const v=Math.sqrt(o.z*o.z+o.y*o.y);if(v>g+.045||o.x*t>=g)continue;const E=Math.sqrt(Math.max(0,g*g-Math.min(v,g*.92)**2)),w=1-be.smoothstep(v,g*.92,g+.045);f=Math.max(f,h+w*(E-t*o.x)/_)}}if(f<=h)return;const u=be.lerp(h,Math.min(.89,f),r),d=Math.sqrt((1-u*u)/Math.max(1e-8,1-h*h));l.set(t*u,l.y*d,l.z*d)}update(t,e,n,s,r,a,o=kM){if(this.ragdoll)return;const{pelvis:c,torso:l,head:h,limbs:f}=this.rig;this.warmup.advance(t,o.menu);const u=this.motion,d=u.advance(t,e,n,s,r,a,o);this.cloth.update(this.rig.hem,t,o.menu?0:e,o.wind??0,u.air,u.stop,o.landing),this.rig.mesh.material.roughness=1-.29*be.clamp(o.wet??0,0,1);const{menu:p,crash:x,time:m,prepare:g,bump:M}=u,_=Math.max(u.compress,u.ramp*.69,u.reach*.38),v=Math.min(1,u.air*(1-.45*u.reach)),E=be.smoothstep(u.brace,0,.72);E&&o.brace&&this.support.set(this.root,o.brace.box);const w=this.support.normal.x*E,A=u.stumble*(1-E),y=u.recoil*Math.cos(u.staggerTime*13.5)*(1-E),S=Math.cos(this.root.rotation.y),N=Math.sin(this.root.rotation.y),C=be.clamp(e/23,0,1)*(1-p),I=u.turn*(1-p)*(1-x)*(1-.65*v)*(1-E),D=u.stop*d,U=u.drive*(1-D)*(1-Math.abs(I)*.26)*(1-.76*A)*d*(1-E),z=u.aero*(1-E)*(1-u.stop)*d,O=U*(1-.29*C+.09*u.uphill-.08*z),V=u.tuck*d,et=Math.cos(a-.17)*O,K=Math.sin(a+.18)*O,lt=Math.cos(a*2-.32)*O,ht=1-Math.max(U,be.smoothstep(C,0,.16),x),st=Math.sin(m*1.86)*ht,Pt=Math.sin(m*.82)*p,$t=.193+.326*C+.172*U+.077*u.sprint*U+.109*u.uphill*U+.286*V-.255*D+.26*_+.11*v+.51*x-.081*p+.012*st+.103*A+.092*g+.105*M,ut=be.lerp($t+.136*z,be.clamp(this.support.gap*1.16-.073,.28,.67),E);c.position.set(.068*et+.179*I-.074*D+.055*p+.014*Pt-.116*x+.096*y,.998-.073*C-.088*U-.085*V-.143*D-.021*lt-.035*Math.abs(I)-.166*_-.118*v-.301*x+.006*st-.083*A-.044*g-.128*M-.173*E-.028*z,.035+.078*C+.034*D+.074*_+.07*x+(.06-be.clamp(this.support.gap-.53,0,.13)*.67)*E+.047*z),c.rotation.set(-.09,.155*et-.088*I-.235*D+.094*p,-.143*I-.079*K+.055*p-.136*y,"ZXY"),l.position.copy(c.position),l.rotation.set(-ut,-.248*et-.098*K-.114*I+.171*D-.161*p+.032*Pt+.27*x+.3*w,-.348*I-.154*et-.051*K+.063*D-.048*p+.36*x-.348*y+.065*w,"ZYX"),E&&this.support.protect(c,l),h.position.set(0,.682+.003*st,-.035).applyQuaternion(l.quaternion).add(l.position),h.rotation.set(-ut*(.31-.19*z)+o.grade*.5+.016*st-.47*x,-.225*I-.058*et+.265*p+.102*Pt+.47*w,-.159*I-.043*K+.21*x-.184*y,"ZXY"),this.warmup.weight&&(this.warmup.body(c,l,h,m),l.position.copy(c.position),h.position.set(0,.682,-.035).applyQuaternion(l.quaternion).add(l.position));for(const{side:G,foot:$,shin:tt,thigh:wt,upper:Mt,lower:mt,hand:Ht,wheels:St}of f){const j=G===1,nt=j?this.right:this.left;nt.sample(a,G);const{extension:J,reach:pt}=nt,L=nt.lift*U,Ct=-.078*I-G*(.035+.345*J*O+.192*A)+(j?-1.326:-.051)*D+(j?-.12:.65)*p-G*(.218*v+.423*x),ct=-.251*I*(1-u.ramp)+G*(.294*J*O-.061*U*(1-J))+(j?.241:.033)*D-.113*y,Lt=Math.max(0,.007*Math.abs(Math.sin(ct))-.002*Math.cos(ct));if($.position.set(G*(.117-.051*U+.454*J*O-.039*D+.088*x+.096*A)+(j?.024:-.112)*p+.024*G*v,(.143-.043*C)*L+Lt+(j?.168:.101)*v*(.91+.52*u.launch),G*(-.056*(1-U)+.058*I*(1-D)+.268*D-.093*v)+.067*D+U*(-.135+(.438-.118*C)*pt)+(j?-.02:.055)*p+.154*G*y+(j?.31:-.185)*x),nt.track(t,e,$.position,this.root.position.x,S,N,Ct,.91*U*(1-L),L>.02||o.air>0,j?D:0),$.rotation.set(-.372*L+(j?.215:-.216)*v,nt.yaw,ct,"YXZ"),o.deck){const _t=o.deck.forward,at=o.deck.across;$.position.y=Math.max(0,$.position.y*(1-u.ramp))-$.position.z*_t+$.position.x*at,$.rotateX(Math.atan(_t*Math.cos(nt.yaw)-at*Math.sin(nt.yaw)))}this.warmup.weight&&this.warmup.skate(G,$),wt.position.set(G*.09,0,0).applyQuaternion(c.quaternion).add(c.position),this.solveLeg(wt,tt,$,G,Ct+(j?.897:0)*D-.067*I);for(const{wheel:_t}of St)_t.rotation.x=o.menu?0:(_t.rotation.x-nt.spin)%(Math.PI*2);j&&(this.brakeFoot.set(Lt>0?-.007:0,0,-.006).applyQuaternion($.quaternion).add($.position),this.brakeFoot.y=0);const rt=G*Math.cos(a-.37)*O*(1-.29*z),R=G*Math.cos(a-.63)*O*(1-.29*z),b=z*(1-U),F=Math.max(0,R)+V+1.17*g,X=Math.max(0,-R),Q=Math.max(0,G*w),Y=.28*Math.abs(I)+.64*D+(.88+.28*u.launch)*v+.36*(_-g)+1.2*A+.76*Q;Mt.position.set(G*.207,.475+.006*st,0).applyQuaternion(l.quaternion).add(l.position),this.delta.set(G*(.245+.18*F+Y+.26*x)+.12*I,-.879+.45*F+.556*v+.25*x+.55*A+.29*G*y+.14*g+.33*Q,.237+1.25*rt+.804*V+.26*_+.64*g-.34*v-.79*x+G*(.16*p-.24*D)+.048*st),this.delta.lerp(this.bend.set(.23*G,-.74,1.1),b),Co(Mt,this.delta,-.18*G),mt.position.copy(Mt.position).addScaledVector(this.delta,.295),this.delta.set(G*(-.026-.78*X-.366*F+.55*Y+.23*g)+.21*I,-.865+1.22*X+.345*F+.87*v+.46*x+.84*A+.24*g,-.574-.47*X+1.29*F-.61*x+.159*p+.076*Pt),this.delta.lerp(this.bend.set(-.37*G,-.153+.09*G,1),b),this.clearArm(G,mt,wt,tt,(1-this.warmup.weight)*(1-E)),Co(mt,this.delta,-.31*G),Ht.quaternion.identity(),this.warmup.weight&&this.warmup.arm(G,Mt,mt,$,h,l,m),E&&this.support.solve(G,Mt,mt,Ht,E)}}}function gd(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Te;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=sf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);const p=sf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function sf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ee(a,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){const x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}class nc{pieces=[];part(t,e,n=0,s=0,r=0){t.index&&(t=t.toNonIndexed());const a=new Vt(e),o=t.attributes.position.count,c=new Float32Array(3*o);for(let l=0;l<o;l++)a.toArray(c,l*3);t.deleteAttribute("uv"),t.setAttribute("color",new Ee(c,3)),this.pieces.push(t.translate(n,s,r))}box(t,e,n,s,r,a,o,c=0,l=0){this.part(new vi(r,a,o).rotateX(c).rotateY(l),t,e,n,s)}finish(){const t=gd(this.pieces);for(const e of this.pieces)e.dispose();return t}}const fh=Math.PI*2,Fs=i=>.5+.5*Math.sin(i*73.739+Math.cos(2.89*i)*18.8);function $M(i){const t=new nc,e=pe.rampHeights[i],n=pe.rampLengths[i],s=Math.atan2(e,n),r=Math.hypot(n,e),a=2.36,o=i===0,c=i===1,l=o?7491635:c?5593948:3947322,h=o?[10385490,12227172,11962969,9925198]:c?[7435635,7961724]:[5591634,5591637],f=o?20:c?5:8;for(let u=0;u<f;u++){const d=(u+.5)/f;if(t.box(h[u%h.length],0,d*e-.02,(.5-d)*n,a,.05,r/f-(o?.009:.002),s),o)for(const p of[-1.01,-.88,.88,1.01])t.box(4143411,p,d*e+.008,(.5-d)*n,.024,.006,.024,s)}if(c)for(let u=1;u<29;u++)t.box(4607055,0,e*u/29+.008,n*(.5-u/29),2.23,.017,.031,s);if(i===2){const u=new qf;u.moveTo(-n/2,0),u.lineTo(n/2,e),u.lineTo(n/2,0),t.part(new zh(u,{depth:a-.018,bevelEnabled:!1}).translate(0,0,-a/2+.009).rotateY(Math.PI/2),l);for(let d=0;d<145;d++){const p=Fs(d);t.box(d%3?5065806:6710630,(Fs(d+403)-.5)*2.28,e*p+.007,n*(.5-p),.01+Fs(5+d)*.06,.004,.05,s)}}else for(const u of[-1.11,0,1.11]){t.box(l,u,e/2-.052,0,.09,.105,r,s);for(let d=1;d<=5;d++){const p=d/5,x=e*p-.045;t.box(l,u,x/2,n*(.5-p)+.08,.11,x,.12)}t.box(l,u,.055,-.26,.115,.105,n-.4)}for(const u of[-1,1]){t.box(3420982,1.13*u,e/2+.015,0,.096,.036,r,s);for(let d=0;d<8;d++){const p=(d+.5)/8;t.box(14263374,1.13*u,p*e+.035,n*(.5-p),.091,.007,.29,s)}}t.box(3487543,0,e-.007,.07-n/2,a,.037,.146,s);for(let u=-4;u<=4;u++)t.box(13871973,u*.25,e+.013,.07-n/2,.128,.008,.117,s,-.26);return t.finish()}function KM(){const i=new nc,t=34,e=(s,r)=>{const a=s*fh/t,o=Fs(s%t),c=[.001,.49+.2*o,.84+.123*o,1.02+.06*o,1.085+.24*o][r];return[Math.cos(a)*c,[-1,-.86+.19*o,-.28+.24*o,.045+.092*o,.016][r],Math.sin(a)*c]},n=[[2367777,3156778],[3814192,2630694],[5591637,3815479],[6841705,4407876]];for(let s=0;s<t;s++){for(let o=0;o<4;o++){const c=e(s,o),l=e(s+1,o),h=e(s+1,o+1),f=e(s,o+1),u=new Te;u.setAttribute("position",new se([...c,...l,...h,...c,...h,...f],3)),u.computeVertexNormals(),i.part(u,n[o][+(Fs(s+o*10)>.5)])}const r=fh*s/t,a=1.13+Fs(s+8)*.51;if(s%5===0){const o=-r+.19;i.box(2697002,Math.cos(r)*1.37,.037,Math.sin(r)*1.37,.67,.012,.029,0,o),i.box(2697002,Math.cos(r)*1.78,.038,Math.sin(r)*1.78,.33,.012,.018,0,o-.62)}i.part(new Hs(.035+.052*Fs(s+35),0).scale(1,2.6,.84),s%2?7565163:4538430,a*Math.cos(r),.04,a*Math.sin(r))}return i.finish()}function JM(i){const t=new nc;if(i===1){t.box(2630950,0,-.058,0,.713,.033,.68);for(let e=-5;e<=5;e++)t.box(6907235,e*.055,-.037,0,.032,.033,.57);for(const e of[-1,1])t.box(4275772,e*.308,-.022,0,.066,.063,.667),t.box(4933446,0,-.02,e*.29,.69,.06,.11),t.box(5722961,0,-.024,e*.13,.6,.025,.047)}else{const e=i===2?.062:.006;for(const[n,s,r]of[[.354,e-.005,3486259],[.338,e,6841956],[.317,e+.001,1973534],[.302,e+.003,4473927]])t.part(new si(n,n,.025+s,32),r,0,(s-.025)/2,0);for(let n=-6;n<=6;n++){const s=n*.042,r=Math.sqrt(.283**2-s*s)*2;t.box(6315353,0,e+.007,s,r,.009,.013),t.box(5460047,s,e+.007,0,.012,.008,r)}for(let n=0;n<6;n++){const s=fh*n/6;t.part(new si(.014,.014,.01,6),2433826,.328*Math.cos(s),e+.004,.328*Math.sin(s))}}return t.finish()}function rf(i){const t=new nc,e=16,n=i===1,s=n?.65:2.05,r=n?.067:.089,a=n?10:1;for(let o=0;o<e;o++){const c=r*Math.sin(Math.PI*o/e)**2,l=r*Math.sin(Math.PI*(o+1)/e)**2,h=s*(.5-(o+.5)/e),f=Math.atan2(l-c,s/e);for(let u=0;u<a;u++){const d=2.98/a,p=(u+.5)*d-1.49,x=n?u%2?12290349:2565930:5263185;if(t.box(x,p,(c+l)/2-.042,h,d-.002,.1,s/e/Math.cos(f)+.004,f),!n&&o>=2&&o<8)for(const m of[-1,1])t.box(13091503,m*(8-o)*.17,(c+l)/2+.012,h,.31,.009,s/e,f)}}return t.finish()}function QM(){return new Mn({uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`})}class t3{root=new Wn;pose=new Me;cuts=[];wet=QM();batches=new Map;constructor(){const t=new mi({vertexColors:!0,side:We}),e=(n,s,r=t)=>{const a=s.map(o=>{const c=new jn(o,r,10);return c.instanceMatrix.setUsage(en),c.frustumCulled=!1,this.root.add(c),c});this.batches.set(n,a)};e("ramp",[0,1,2].map($M)),e("cover",[0,1,2].map(JM)),e("hole",[KM()]),e("puddle",[new Xe(2.2,2.2).rotateX(-Math.PI/2)],this.wet),e("bump",[rf(0),rf(1)])}render(t,e,n,s){this.wet.uniforms.time.value=(this.wet.uniforms.time.value+s)%300,this.cuts.length=0;for(const r of this.batches.values())for(const a of r)a.count=0;for(const r of us(t)){const a=t-r.station;if(r.type==="debris"||a>9||a<-Math.min(e,r.type==="ramp"?146:99))continue;const o=this.batches.get(r.type),c=o[r.variant]??o[0];(r.type==="hole"||r.type==="cover"&&r.variant===1)&&(r.z=a,this.cuts.push(r));const l=this.pose;l.rotation.set(Math.atan(He(r.station)),r.yaw,0,"XYZ"),l.position.set(r.x,n(a)+.005,a),r.type==="hole"?l.scale.set(r.halfWidth,r.height,r.halfDepth):r.type==="puddle"?l.scale.set(r.halfWidth,1,r.halfDepth):r.type==="bump"&&r.variant===0?l.scale.set(1,r.height/.089,r.halfDepth*2/2.05):l.scale.setScalar(1),l.updateMatrix(),c.setMatrixAt(c.count++,l.matrix)}for(const r of this.batches.values())for(const a of r)a.visible=!!a.count,a.visible&&(a.instanceMatrix.needsUpdate=!0);return this.cuts}}class e3 extends kn{mode="";impulse=0;wait=0;pan=0;get edgeSpeed(){return this.impulse}escape(t){this.wait>0||(this.wait=.94,this.pan=Math.sign(t),this.impulse=Math.abs(t))}horizontal=0;lift=0;incline=0;side=0;response=0;turn=0;subject=new P;cameraLift=0;opening=new P;startAngle=new nn;initialFov=0;startOrbit(){this.opening.copy(this.position),this.startAngle.copy(this.quaternion),this.initialFov=this.fov}orbit(t){const e=t*t*(3-2*t);this.position.lerp(this.opening,1-e),this.position.y+=.24*Math.sin(Math.PI*e),this.position.z+=.69*Math.sin(Math.PI*e),this.quaternion.slerp(this.startAngle,1-e),this.fov+=(this.initialFov-this.fov)*(1-e),this.updateProjectionMatrix()}heading=0;from=new P;startRotation=new nn;fromFov=0;end=new P;endRotation=new nn;offset=new P;corner=new P;extent=new Mi;target=new P;direction=new P;framedAspect=0;reset(){this.wait=this.impulse=0,this.mode="",this.response=this.side=this.cameraLift=0,this.updateProjectionMatrix()}projectBounds(t){this.updateMatrixWorld(),this.extent.makeEmpty();for(let e=0;e<8;e++)this.corner.set(e&1?t.min.x:t.max.x,e&2?t.min.y:t.max.y,e&4?t.min.z:t.max.z),this.extent.expandByPoint(this.corner.project(this));return this.extent}finish(t,e,n,s=0){if(this.mode!=="framed"&&(this.from.copy(this.position),this.startRotation.copy(this.quaternion),this.fromFov=this.fov,this.mode="framed",this.framedAspect=0),this.aspect!==this.framedAspect){this.framedAspect=this.aspect;const a=this.aspect<=1,o=t.getCenter(this.target),c=this.direction.subVectors(this.from,o);c.y=0,c.normalize();for(const f of n){if(f.height<.5)continue;const u=o.x-f.x,d=o.z-f.z,p=Math.cos(f.yaw),x=Math.sin(f.yaw),m=u*p-d*x,g=u*x+d*p;if(Math.abs(m)>f.halfWidth+1.9||Math.abs(g)>f.halfDepth+1.9)continue;const M=m-qt(m,-f.halfWidth,f.halfWidth),_=g-qt(g,-f.halfDepth,f.halfDepth),v=Math.hypot(M,_)||1;c.x+=(p*M+x*_)*1.5/v,c.z+=(p*_-x*M)*1.5/v}c.normalize(),c.y=1.25,c.normalize(),this.fov=46,this.updateProjectionMatrix();let l=1,h=14;for(let f=0;f<14;f++){const u=f===13?h:(l+h)/2;this.position.copy(o).addScaledVector(c,u),this.lookAt(o);const{max:d,min:p}=this.projectBounds(t);d.x-p.x>(a?1.68:.77)||d.y-p.y>(a?.57:1.18)?l=u:h=u}this.extent.getCenter(this.offset),this.offset.x+=a?0:.53,this.offset.y+=a?-.435:.105,this.end.copy(this.position),this.endRotation.copy(this.quaternion)}const r=e*e*(3-2*e);return this.position.lerpVectors(this.from,this.end,r),this.quaternion.slerpQuaternions(this.startRotation,this.endRotation,r),this.translateZ(s*.82),this.fov=this.fromFov+(46-this.fromFov)*r,this.updateProjectionMatrix(),this.projectionMatrix.elements[8]=this.offset.x*r,this.projectionMatrix.elements[9]=this.offset.y*r,this.projectionMatrixInverse.copy(this.projectionMatrix).invert(),this.projectBounds(t)}crash(t,e,n,s,r,a){const o=this.mode!=="crash";this.mode="crash";const c=e.strength,l=(.26+.81*(n*n*(3-2*n)))*c,h=Math.abs(e.nx)>.45?Math.sign(e.nx):t.x>0?-1:1,f=(this.aspect<1?5.7:4.25)-.8*n;o&&this.subject.copy(t),this.subject.lerp(t,1-Math.exp(-s*19));const u=this.subject,d=r.shake?c*Math.exp(-14*n):0,p=h*f*Math.sin(l),x=f*Math.cos(l);let m=1.38+.66*n;for(const g of a){if(g.height<.5||Math.abs(g.z-u.z)>10||Math.abs(g.x-u.x)>7)continue;const M=Math.cos(g.yaw),_=Math.sin(g.yaw);for(let v=1;v<=8;v++){const E=v/8,w=u.x+p*E-g.x,A=u.z+x*E-g.z;if(Math.abs(w*M-A*_)<g.halfWidth+.1&&Math.abs(A*M+w*_)<g.halfDepth+.1){m=Math.max(m,Math.min(5.2,(g.height+.36)/E));break}}}this.cameraLift=o?m:ve(this.cameraLift,m,m>this.cameraLift?18:4,s),this.position.set(u.x+p+.08*d*Math.sin(142*n),u.y+this.cameraLift+.095*d*Math.sin(112*n),u.z+x),this.lookAt(u.x,u.y+.08,u.z),this.rotateZ(d*.022*Math.sin(84*n)),this.fov=52+(r.dynamicFov?6*(1-n):0),this.updateProjectionMatrix()}constructor(){super(56,1,.07,520)}follow(t,e,n,s,r,a){const o=n?"menu":s.camera,c=this.mode!==o;this.mode=o;const l=this.aspect<1.05,h=o==="fps",f=t.speed/25,u=Math.atan(t.tilt),d=s.shake?1:0,p=s.dynamicFov?f:0;this.side=ve(this.side,qt(a,-1,1),4.5,e);let x;if(n){x=l?54:45;const m=l?4.5:3.38,g=(l?.3:.54)+this.side*.105,M=Math.cos(g)*m,v=Math.atan(2*(l?.085:.167)*this.aspect*Math.tan(x*Math.PI/360))-g;this.position.set(t.x-Math.sin(g)*m,r(M)+(l?1.33:1.04),M),this.rotation.set(u-(l?.051:.02),v,0,"YXZ")}else{const m=t.x-le(t.distance)-t.sway*.87,g=zs(t.distance+(h?7:3));this.heading=c?g:ve(this.heading,g,9,e),this.horizontal=c?m:ve(this.horizontal,m,h?23:9.8,e),this.incline=c?u:ve(this.incline,u,5,e),this.turn=c?t.lean:ve(this.turn,t.lean,7,e),this.response=ve(this.response,qt(t.acceleration/8,-1,1),5.5,e);const M=t.height*((h?.78:.55)+.085*t.takeoff)-(t.prepare*.045+t.landing*.078)*d;this.lift=c?M:ve(this.lift,M,14,e);const _=(Math.cos(2*t.phase)*t.drive*(1-t.air)+t.kick*3.2*Math.sin(t.elapsed*82))*d,v=(this.turn*(h?.021:.017)+t.stumble*t.stumbleSide*.027*Math.sin(t.elapsed*19))*d;if(h){const w=1.63-.206*f-.064*t.drive-.082*t.brake;this.position.set(le(t.distance+.24)+this.horizontal+.105*this.turn,w+this.lift-.009*_,-.24),this.rotation.set(this.incline*.88-.076+d*.012*this.response+.0018*_,this.heading-.044*this.turn,v,"YXZ"),x=68+11*p}else{const w=4.04+.63*f+.104*this.response*d;this.position.set(le(t.distance-w)+this.horizontal,r(w)+2.04+.18*f+this.lift+.008*_,w),this.rotation.set(this.incline-.163-.009*f+d*.009*this.response,this.heading-.047*this.turn,v,"YXZ"),x=54+8*p}this.wait=Math.max(0,this.wait-e);const E=this.impulse*Math.sin(Math.PI*qt((.94-this.wait)/.37));this.wait<.57&&(this.impulse=0),s.dynamicFov&&(x+=E*(h?1.4:4.2)),s.shake&&(this.rotateZ(this.pan*E*(h?.0024:.009)),this.translateX(this.pan*E*(h?.011:.043)),this.position.y+=Math.sin(t.elapsed*48)*.004*qt((t.speed-14)/10)*(h?.36:1)),l&&(x+=12)}this.fov=c||n?x:ve(this.fov,x,4.6,e),this.updateProjectionMatrix()}}const n3=new nn,pn=new P,Ro=new P,i3=[[-.15,-.084,-.15],[.15,-.084,-.15],[-.15,-.084,.15],[.15,-.084,.15],[0,.197,0]],af=32;class s3{bodies=Array.from({length:af},()=>({key:NaN,pos:new P,v:new P,spin:new P,rotation:new nn,quiet:0}));index=0;reset(){for(const t of this.bodies)t.key=NaN}find(t){for(const e of this.bodies)if(e.key===t)return e}strike(t,e,n,s){if(this.find(t.station))return;const r=this.bodies[this.index++%af];r.key=t.station,r.quiet=0,r.pos.set(t.x,Hn(t.station)+.092,-t.station);const a=qt(e/.29,-1,1),o=Math.min(6.7,.35*s);r.v.set(.29*n-o*.53*a,Math.min(.84,o*.145),-o*(1-.5*Math.abs(a))),r.spin.set(-Math.min(17,o*4.8),-6*a,a*9-n*.56),r.rotation.setFromAxisAngle(pn.set(1,0,0),Math.atan(He(t.station)))}step(t,e,n,s){for(const r of this.bodies){if(!Number.isFinite(r.key))continue;if(r.key<e-23||r.key>e+260){r.key=NaN;continue}const{pos:a,v:o,spin:c,rotation:l}=r,h=-a.z;for(const x of s){const m=a.z+e-x.z,g=a.x-x.x;if(Math.abs(m)>x.halfDepth+.6)continue;const M=Math.cos(x.yaw),_=Math.sin(x.yaw),v=g*M-m*_,E=g*_+m*M;if(Math.abs(v)>x.halfWidth+.16||Math.abs(E)>x.halfDepth+.16)continue;const w=Math.sign(v)||1;a.x+=w*(x.halfWidth+.17-Math.abs(v)),r.quiet=0,o.x=w*1.55,c.z=-w*7,o.z=Math.min(0,(x.vz??0)*.23)}if(r.quiet>.45)continue;o.y-=9.81*t,a.addScaledVector(o,t);const f=c.length();f>1e-4&&l.premultiply(n3.setFromAxisAngle(pn.copy(c).normalize(),f*t)).normalize();let u=0;for(const x of i3){Ro.fromArray(x).applyQuaternion(l);const m=Hn(-a.z-Ro.z)-a.y-Ro.y+(x[1]>0?.039:.008);m>u&&(u=m,pn.copy(Ro))}if(u>0){a.y+=u;const x=o.y+c.z*pn.x-c.x*pn.z,m=Math.max(0,-1.12*x)/(1+57*(pn.x**2+pn.z**2));o.y+=m,c.x-=pn.z*m*57,c.z+=pn.x*m*57;const g=Math.max(0,1-4.6*t);o.x*=g,o.z*=g,c.multiplyScalar(1-5*t),o.lengthSq()<.054&&c.lengthSq()<1.3?r.quiet+=t:r.quiet=0}const d=Fi(h)-.165,p=a.x-le(h);Math.abs(p)>d&&(a.x=le(h)+Math.sign(p)*d,o.x*=-.23,c.z*=.52);for(const x of n){if(x.type!=="cone"||x.station===r.key)continue;const m=this.find(x.station),g=a.x-(m?.pos.x??x.x),M=a.z-(m?.pos.z??-x.station),_=Math.hypot(g,M);if(_>=.308||_<1e-4)continue;const v=(g*o.x+M*o.z)/_;if(v>=0)continue;m||this.strike(x,0,0,0);const E=m??this.find(x.station);E.quiet=0,pn.set(g/_,0,M/_),E.v.addScaledVector(pn,v*.59),E.spin.x+=pn.z*v*2,E.spin.z-=pn.x*v*2,o.addScaledVector(pn,-v*.59),a.addScaledVector(pn,.309-_)}}}}const ic={branch:[.47,.11,.056],bottle:[.242,.072,.074],can:[.122,.068,.048],rock:[.108,.083,.058],bark:[.32,.111,.067],asphalt:[.46,.29,.049]},of=[8726559,12370621,13155488,5266789,3558243,15592678],r3=Object.keys(ic);class a3{cones=new s3;items=[];parked=[];pool=Array.from({length:80},()=>({type:"cone",x:0,station:0,halfDepth:0,halfWidth:0,height:0,kind:0,color:0,yaw:0,z:0,span:0,depth:0}));section=-1;lastContact=-1;lastCrossing=-1;exit=0;perfect=!1;seed=-1;triggered=-1;opening=0;door={type:"door",kind:0,color:0,id:-1};doors=[];constructor(){this.sync(0)}reset(){this.cones.reset(),this.lastContact=this.lastCrossing=this.triggered=this.section=-1,this.exit=this.opening=0,this.doors.length=0,this.sync(0)}add(t,e,n,s,r,a,o,c=0,l=0){const h=this.pool[this.items.length];h.station=e,h.type=t,h.x=n+le(e),h.halfWidth=s*.5,h.halfDepth=r*.5,h.height=a,h.kind=c,h.openSide=h.doorAngle=0,h.color=l,h.yaw=o;const f=Math.abs(Math.cos(o)),u=Math.abs(Math.sin(o));h.span=(s*f+r*u)/2,h.depth=(s*u+r*f)/2,this.items.push(h)}closure(t){const e=br(t),n=Yo(t);if(pf(t)){for(const s of[8,15,22,27,34,41,48,56,64,71]){const r=e+s;this.add("cone",r,n*(Fi(r)-.3),.32,.32,.32,0),s<42&&this.add("cone",r,n*(Ua(r)+.18),.32,.32,.32,0)}return}for(let s=0;s<5;s++){const r=e+7+2.5*s;this.add("cone",r,n*(Fi(r)-.4-s*.53),.32,.32,.32,0)}for(const s of[25,39,60]){const r=e+s,a=s===39?0:(t+s)%3,o=Sn[a];this.add("parked",r,n*(Fi(r)-1.52),o.width,o.length,o.height,zs(r),a,of[(t+s)%of.length]),s===39&&(t===1||Je(t,50)<pe.doorChance[Li(r).level])&&(this.items[this.items.length-1].openSide=-n)}}sync(t){const e=Math.floor(t/24);if(e===this.section&&ko()===this.seed)return;this.seed=ko(),this.section=e,this.items.length=0;const n=e*24-24,s=e*24+252;for(const r of us(t)){if(r.type!=="debris"||r.station<n||r.station>s)continue;const a=r3[r.variant],[o,c,l]=ic[a];this.add(a,r.station,r.x-le(r.station),o,c,l,r.id?r.yaw+(Je(r.id,31)-.5)*2.55:.29)}for(let r=Math.max(0,Cr(n));r<=Cr(s);r++)Ma(r)&&this.closure(r)}animateDoor(t){this.doors.length=0;for(const e of this.items){if(!e.openSide)continue;const n=e.station-t.distance;if(e.station!==this.triggered&&n>=pe.doorWarning-1&&n<=pe.doorWarning&&(this.triggered=e.station,this.opening=t.elapsed),this.triggered!==e.station||n<-10)continue;const s=Math.min(1,(t.elapsed-this.opening)/pe.doorDuration);e.doorAngle=e.openSide*1.12*s*s*(3-2*s),e.z=-n;const r=lM(e,this.door);r.station=t.distance-r.z,s>.04&&this.doors.push(r)}}encounter(t,e){this.sync(t.distance),this.animateDoor(t);for(const n of this.doors){const s=t.x-n.x,r=Math.cos(n.yaw),a=Math.sin(n.yaw);if(Math.abs(s*r+n.z*a)<n.halfWidth+.25&&Math.abs(s*a-n.z*r)<n.halfDepth+.21)return n}this.exit&&(!t.airborne||t.stumble>0?this.exit=0:t.distance>=this.exit&&(t.clearObstacle(this.perfect),this.exit=0));for(const n of this.items){const s=t.distance-n.station;if(Math.abs(s)>n.depth+.75||this.lastContact===n.station)continue;const r=t.x-n.x;if(Math.abs(r)>n.span+.48)continue;const a=Math.cos(n.yaw),o=Math.sin(n.yaw),c=r*a+s*o,l=r*o-s*a,h=n.type==="parked";if(!(Math.abs(c)>n.halfWidth+(h?.42:.133)||Math.abs(l)>n.halfDepth+(h?.6:.175))&&!(n.type==="cone"&&this.cones.find(n.station))){if(t.height<=n.height+.012||h)return n.type==="cone"&&this.cones.strike(n,r,t.vx,t.speed),this.exit=0,h||(this.lastContact=n.station),n;e<n.station&&s>=0&&this.lastCrossing!==n.station&&t.airborne&&Math.abs(r)<=n.span+.07&&(this.lastCrossing=n.station,this.perfect=Math.abs(r)<=Math.max(.085,n.span*.6)&&t.height>.34&&t.height>n.height+.1,this.exit=n.station+n.depth+.24)}}}position(t,e){this.sync(t),this.parked.length=0;for(const n of this.items)n.z=t-n.station,n.type==="parked"&&n.z<=6+n.halfDepth&&n.z>=-e-n.halfDepth&&this.parked.push(n);return this.parked}}function o3(i){const t=[];function e(h,f,u,d,p,x,m,g,M=0,_=0){const v=h.index?h.toNonIndexed():h,E=new Vt(f),w=v.getAttribute("position").count,A=new Float32Array(w*3);for(let y=0;y<w;y++)E.toArray(A,y*3);v.deleteAttribute("uv"),v.setAttribute("color",new Ee(A,3)),v.scale(x,m,g).rotateZ(_).rotateY(M).translate(u,d,p),t.push(v)}function n(h,f,u,d,p,x,m,g=0){e(new si(x,p,d,10).rotateZ(-Math.PI/2),m,h,f,u,1,1,1,g)}if(i==="branch")n(-.09,.023,0,.28,.023,.018,8606516,.092),n(.136,.021,0,.19,.018,.011,11368520,-.158),n(.108,.026,-.042,.14,.011,.004,7951159,.42),n(-.229,.023,.012,.009,.023,.023,14068341,.092),e(new Bh,12028987,.154,.02,-.075,.058,.012,.02,.22);else if(i==="bottle"){n(-.024,.036,0,.183,.035,.035,11454159),n(.078,.036,0,.04,.035,.014,14016221),n(.11,.036,0,.024,.014,.014,2906773),n(-.025,.036,0,.065,.036,.036,3301779),n(-.005,.036,0,.017,.037,.037,15921119);for(const h of[-.103,-.088,.021,.044])n(h,.036,0,.006,.036,.036,16186363)}else if(i==="can"){const h=new si(1,1,1,10,4).rotateZ(-Math.PI/2),f=h.getAttribute("position");for(let u=0;u<f.count;u++){const d=f.getX(u);f.setY(u,f.getY(u)*(.44+Math.abs(d))+.18*Math.sin(d*9))}h.computeVertexNormals(),e(h,11610129,0,.024,0,.11,.022,.034);for(const u of[-.056,.056])e(new si(1,1,1,12).rotateZ(-Math.PI/2),14605525,u,.024,0,.007,.022,.034,0,.11);e(new vi,15320994,-.009,.024,.029,.018,.022,.003,0,.4)}else if(i==="bark")for(let h=0;h<6;h++)e(new ga(1),h%2?9458487:11962199,Math.sin(h)*.019,.024,(h-2.5)*.015,.13+.009*Math.cos(h),.027,.014,.035*h-.08);else if(i==="rock")e(new ga(.6),11510933,0,.026,0,.1,.056,.08,.23,.15),e(new Hs(.52),8747885,-.056,.011,.031,.046,.024,.035);else{e(new ga,2565926,0,.003,0,.24,.009,.15);for(let h=0;h<15;h++){const f=h*2*Math.PI/15;e(new Hs,h%2?6905685:9208441,Math.cos(f)*.19,.01,Math.sin(f)*.116,.038,.018+.019*Math.sin(h*2)**2,.047,-f)}}const s=gd(t);s.computeBoundingBox();const r=s.boundingBox,a=r.getSize(new P),[o,c,l]=ic[i];s.translate(-(r.min.x+r.max.x)*.5,-r.min.y,-(r.min.z+r.max.z)*.5),s.scale(o/a.x,c/a.y,l/a.z);for(const h of t)h.dispose();return s}class Ds extends jn{tint=new Vt;pose=new Me;constructor(t,e,n,s=new mi){super(e,s,n),this.instanceMatrix.setUsage(en),this.frustumCulled=!1,this.count=0,t.add(this)}addPiece(t,e,n,s,r,a,o,c=0,l=0,h=0){this.pose.position.set(t,e,n),this.pose.rotation.set(c,h,l),this.pose.scale.set(s,r,a),this.pose.updateMatrix(),this.setMatrixAt(this.count,this.pose.matrix),this.setColorAt(this.count++,this.tint.setHex(o))}rotated(t,e,n,s,r,a,o){const c=this.pose;c.position.set(0,n,0).applyQuaternion(e).add(t),c.quaternion.copy(e),c.scale.set(s,r,a),c.updateMatrix(),this.setMatrixAt(this.count,c.matrix),this.setColorAt(this.count++,this.tint.setHex(o))}finish(){this.visible=this.count>0,this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.needsUpdate=!0)}}const cf=14371092,lf=16774104,hf=2302755;class c3{root=new Wn;objects=new a3;coneCenter=new P;solids=new Ds(this.root,new vi,40);cones=new Ds(this.root,new si(.036,.15,.3,10),40);band=new Ds(this.root,new si(.066,.094,.075,10),40);ambient=new Ds(this.root,new Xe().rotateX(-Math.PI/2),50,new tn({map:Hh(),transparent:!0,opacity:.78,depthWrite:!1}));debris=new Map;constructor(){const t=new mi({vertexColors:!0});for(const e of Object.keys(ic))this.debris.set(e,new Ds(this.root,o3(e),12,t))}render(t,e,n){const s=this.objects.position(t,e),{solids:r,cones:a,band:o,ambient:c}=this;r.count=a.count=o.count=c.count=0;for(const l of this.debris.values())l.count=0;for(const l of this.objects.items){const{x:h,z:f,type:u}=l;if(u==="parked"||u==="door"||f>6||f<-e)continue;if(u==="cone"){const x=this.objects.cones.find(l.station);if(x){const m=this.coneCenter.copy(x.pos),g=x.rotation;m.z+=t,m.y-=Hn(t),r.rotated(m,g,-.068,.32,.046,.32,hf),a.rotated(m,g,.098,.95,1,.95,cf),o.rotated(m,g,.131,1,1,1,lf),c.addPiece(m.x,n(m.z)+.01,m.z,.57,1,.57,16777215,Math.atan(He(t-m.z)));continue}}const d=n(f),p=Math.atan(He(l.station));c.addPiece(h,d+.009,f,l.halfWidth*3.1,1,l.halfDepth*4.2,16777215,p,0,l.yaw),u==="cone"?(r.addPiece(h,d+.024,f,.32,.046,.32,hf,p),a.addPiece(h,d+.19,f,.95,1,.95,cf,p),o.addPiece(h,d+.223,f,1,1,1,lf,p)):this.debris.get(u).addPiece(h,d+.003,f,1,1,1,16777215,p,0,l.yaw)}r.finish(),a.finish(),o.finish(),c.finish();for(const l of this.debris.values())l.finish();return s}}class l3{root=new Wn;grit=new Ds(this.root,new Hs(1,0),64,new tn({transparent:!0,opacity:.54,depthWrite:!1}));trails=new Ds(this.root,new Xe().rotateX(-Math.PI/2),54,new tn({transparent:!0,opacity:.27,depthWrite:!1}));dust=Array.from({length:64},()=>({x:0,s:0,vx:0,vy:0,age:1,life:.3,size:0,water:!1}));marks=Array.from({length:54},()=>({x:0,s:0,age:2,size:0}));m=0;p=0;emit=0;last=-1;landing=0;clear(){for(const t of this.dust)t.age=2;for(const t of this.marks)t.age=2;this.last=-1,this.landing=this.emit=0,this.grit.visible=this.trails.visible=!1}update(t,e,n,s,r,a){const o=a??qt((t.brake-.16)*1.2)*qt(t.speed/9)*+!t.airborne,c=s==="high"?1:s==="medium"?.68:.32,l=t.landings>this.landing;this.landing=t.landings;const h=(t.inWater||t.rainGrip>.17&&!t.airborne)&&a===void 0;for(this.emit+=(o*62+(h?qt(t.speed/14)*(t.inWater?165:88*t.rainGrip):0))*e*c+(l?15*c:0);this.emit>=1;){const f=this.dust[this.p++%this.dust.length];f.age=0,f.life=.12+Math.random()*.24,f.x=(l?t.x+(Math.random()-.5)*.46:n.x)+(Math.random()-.5)*(a?.56:.115),f.s=t.distance-(l?.02:n.z),f.vx=(Math.random()-.5)*1.25,f.vy=.35+Math.random()*.78,f.size=.006+Math.random()*(a?.026:.015),f.water=h,h&&(f.x=t.x+(Math.random()-.5)*.59,f.vx=(f.x-t.x)*7,f.vy*=2,f.size*=1.45),this.emit--}if(!h&&a===void 0&&o>.04&&t.distance-this.last>.17){const f=this.marks[this.m++%this.marks.length];f.s=t.distance-n.z,f.x=n.x,f.age=0,f.size=o,this.last=t.distance}this.trails.count=this.grit.count=0;for(const f of this.dust){if(f.age>=f.life)continue;f.age+=e;const u=f.age,d=t.distance-f.s;if(d>5)continue;const p=f.size*qt(1-u/f.life),x=r(d)+.028+Math.max(0,f.vy*u-3.6*u*u);this.grit.addPiece(f.x+f.vx*u,x,d,p,p*(f.water?1.65:.6),p,f.water?14085622:11709860)}for(const f of this.marks){if(f.age>=1.3)continue;f.age+=e;const u=t.distance-f.s;u>6||this.trails.addPiece(f.x,r(u)+.011,u,.135*f.size*(1-f.age/1.4),1,.34,2301466,Math.atan(He(f.s)))}this.trails.finish(),this.grit.finish()}}const h3={low:{ratio:1,range:102,pixels:9e5},medium:{ratio:1.5,range:145,pixels:197e4},high:{ratio:2,range:194,pixels:35e5}};class u3{constructor(t){this.settings=t;const e=new lu(16769210,2.65);e.position.set(-36,44,22);const n=new lu(15722713,.64);n.position.set(14,9,-24),this.scene.background=new Vt(13948625),this.scene.fog=new Dh(13948625,25,160);const s=new M1(14938623,9799549,1.45);this.city.bindLights(this.scene,e,n,s),this.blur=M_(this.city.root),this.scene.add(e,n,s,this.city.root,this.traffic.root,this.rider.root,this.shadow,this.stains.root,this.fx.root,this.roadside.root,this.surfaces.root),e.castShadow=!0,Object.assign(e.shadow.camera,{left:-3,right:3,bottom:-3,top:3,near:55,far:78}),e.shadow.camera.updateProjectionMatrix(),e.shadow.mapSize.set(512,512),e.shadow.bias=-35e-5,this.scene.add(e.target),this.sun=e,this.rider.root.traverse(r=>{r.castShadow=!0}),this.city.setShadowReceiver(),this.renderer.shadowMap.type=da,this.renderer.domElement.id="view",document.getElementById("app").prepend(this.renderer.domElement),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.domElement.addEventListener("webglcontextrestored",()=>location.reload())}settings;renderer=new v_({antialias:!0,alpha:!1,powerPreference:"high-performance"});scene=new hm;camera=new e3;roadside=new c3;fx=new l3;stains=new w_;coneCars=[];stepCones(t,e){const n=this.roadside.objects;if(n.cones.bodies.some(s=>Number.isFinite(s.key))){this.coneCars.length=0;for(const s of this.traffic.writeBoxes(this.moving))this.coneCars.push(s);for(const s of n.items)s.type==="parked"&&(s.z=e-s.station,this.coneCars.push(s));n.cones.step(t,e,n.items,this.coneCars)}}surfaces=new t3;body=new Mi;framing=0;brakeFoot=new P;city=new cM;rider=new ZM;traffic=new wM;shadow=new Ve(new Xe(1.28,1).rotateX(-Math.PI/2),new tn({map:Hh(),transparent:!0,depthWrite:!1}));weather=new Kd;film=new __(this.rider,this.traffic,this.shadow,this.stains.root,this.fx.root,this.roadside.root);blur;escape(t){this.camera.escape(t)}scale=1;ratio=1;range=140;fallbackCount=0;menu;sun;menuTime=0;fall;boxes=[];fixed=[];moving=[];remainder=0;crashSeconds=0;station=0;raised=[];ground=(t,e)=>{const n=this.city.height(t);if(e===void 0)return n;const s=this.station-t;for(const r of this.raised)if(jo(r,s,e))return n+vh(r,_r(r,s,e));return n+.183*qt((Math.abs(e-le(s))-Fi(s)+.105)/.105)};marker=new P;resize(){const{innerWidth:t,innerHeight:e}=window,n=h3[this.settings.quality];this.range=this.menu?Math.min(n.range,124):n.range,this.scene.fog.far=n.range,this.camera.aspect=t/e;const s=this.menu?Math.min(n.pixels,155e4):n.pixels;this.ratio=Math.min(devicePixelRatio,n.ratio,Math.sqrt(s/(t*e)))*(this.menu?1:this.scale),this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1),this.framing&&this.finish(this.framing)}configure(){this.scale=1,this.fallbackCount=0,this.menu=void 0,this.resize()}adapt(t){if(t<this.settings.fps*.82?this.fallbackCount=Math.min(this.fallbackCount-1,-1):t>this.settings.fps*.946?this.fallbackCount=Math.max(this.fallbackCount+1,1):this.fallbackCount=0,this.fallbackCount<=-2||this.fallbackCount>=6){const e=this.scale;this.scale=qt(this.scale+(this.fallbackCount<0?-.12:.06),.62,1),this.fallbackCount=0,e!==this.scale&&this.resize()}}stats(){const{render:t,memory:e}=this.renderer.info,n=performance.memory;return t.calls+" çizim · "+Math.round(t.triangles/1e3)+"k üçgen · "+e.textures+" doku · "+(n?Math.round(n.usedJSHeapSize/1048576)+" MB · ":"")+this.ratio.toFixed(2)+"×"}reset(){this.film.clear(),this.deckSlope=0,this.framing=0,this.camera.reset(),delete this.renderer.domElement.dataset.frame,zd(Math.floor(Math.random()*4294967296)),this.fx.clear(),this.stains.clear(),this.fall=void 0,this.rider.recover(),this.roadside.objects.reset(),this.remainder=this.crashSeconds=this.menuTime=0,this.traffic.reset()}deckSlope=0;plane={forward:0,across:0};place(t,e,n){const s=t.deckUnderfoot,r=He(t.distance),a=s?s.height/(2*s.halfDepth):0;this.deckSlope=ve(this.deckSlope,a,s?20:13,n);const o=Math.atan(r+this.deckSlope);if(this.rider.root.position.set(t.x,t.height,0),this.rider.root.rotation.set(o*(1-t.air*.66),e?.055:zs(t.distance)-.72*Math.atan2(t.vx,Math.max(6,t.speed)),0,"YXZ"),s){const c=this.rider.root.rotation.y;this.plane.forward=a*Math.cos(c-s.yaw)+r*Math.cos(c)-Math.tan(o),this.plane.across=a*Math.sin(c-s.yaw)+r*Math.sin(c)}this.rider.update(n,t.speed,t.lean,t.drive,t.brake,t.phase,{wind:this.weather.wind,wet:this.weather.wet,aero:t.aero,deck:s?this.plane:void 0,grade:Math.tan(o),tuck:t.tuck,prepare:t.prepare,air:t.air,landing:t.landing,crash:0,menu:e,stumble:t.stumble,stumbleSide:t.stumbleSide,brace:t.brace,bump:t.bump,approach:t.approach,takeoff:t.takeoff,descending:t.descending})}beginCrash(t,e){this.fall=e,this.stains.begin(e,this.settings.blood),this.station=t.distance,this.remainder=this.crashSeconds=0,this.fixed.length=0,this.city.crashFixtures(this.station,this.fixed),this.raised.length=0;for(const n of us(this.station))Math.abs(n.station-this.station)<50&&(n.type==="ramp"||n.type==="bump"||n.type==="cover"&&n.height>0)&&this.raised.push({...n});this.place(t,!1,0);for(const n of this.roadside.objects.items){const s=t.distance-n.station;n.type==="parked"&&Math.abs(s)<48&&this.fixed.push({...n,z:s})}for(const n of this.roadside.objects.doors)this.fixed.push({...n});this.rider.fall(e.vx,e.speed,e.nx,e.nz,e.strength)}finish(t,e=0){this.framing||this.rider.bounds(this.body),this.framing=t;const{min:n,max:s}=this.camera.finish(this.body,t,this.boxes,e);this.renderer.render(this.scene,this.camera),this.settings.dev&&(this.renderer.domElement.dataset.frame=JSON.stringify({left:(n.x+1)/2,top:(1-s.y)/2,right:(s.x+1)/2,bottom:(1-n.y)/2,t}))}simulate(t,e,n){const s=.008333333333333333;for(this.remainder+=e*(1-.48*this.fall.strength*Math.sin(n*Math.PI)**2);this.remainder>=s;){this.remainder-=s,this.crashSeconds+=s,this.traffic.update(s,t.distance,t.x,0,t.elapsed+this.crashSeconds),this.stepCones(s,t.distance),this.boxes.length=0;for(const r of this.traffic.writeBoxes(this.moving))Math.abs(r.z-this.rider.focus.z)<15&&this.boxes.push(r);for(const r of this.fixed)Math.abs(r.z-this.rider.focus.z)<10&&Math.abs(r.x-this.rider.focus.x)<6&&this.boxes.push(r);this.city.bystanders(this.boxes,this.rider.focus),this.rider.simulateFall(s,this.ground,this.boxes,this.remainder<s),this.stains.step(s,this.fall,this.rider.focus,this.rider.fallHit,this.ground,this.rider.slideHit)}}warning(t){const e=document.getElementById("hazard");let n=46,s;for(const o of this.roadside.objects.items){const c=o.station-t.distance;o.type==="parked"||o.type==="cone"||c<2||c>=n||Math.abs(o.x-le(o.station)-t.x+le(t.distance))>1.45||(n=c,s=o)}for(const o of us(t.distance)){const c=o.station-t.distance;c<2||c>=n||!(o.type==="hole"||o.type==="ramp"||o.type==="cover"&&o.variant)||Math.abs(o.x-le(o.station)-t.x+le(t.distance))>o.halfWidth+1||(n=c,s=o)}if(!s){e.hidden=!0;return}const r=this.marker.set(s.x,this.city.height(-n)+s.height+.17,-n).project(this.camera);e.hidden=r.z>1||Math.abs(r.x)>1||Math.abs(r.y)>1,e.style.left=50+50*r.x+"%",e.style.top=50-50*r.y+"%";const a=Math.ceil(n)+" m";e.textContent!==a&&(e.textContent=a)}playback(t,e,n){const{city:s,camera:r,traffic:a,film:o,rider:c,sun:l}=this,h=o.step(t,e,r,n);s.update(h,this.range),s.cutouts(this.surfaces.render(h,this.range,s.height,0)),s.animate(0,this.settings.quality,!1,o.playing?void 0:c.focus);const f=this.roadside.objects.position(h,this.range);o.doors(f),a.render(s.height,this.range,f,!0);const u=this.shadow.position;l.target.position.copy(u),l.position.set(u.x-36,u.y+44,u.z+22),this.shadow.material.opacity=o.playing?.84:.78,this.renderer.render(this.scene,r),o.playing||a.live()}startOrbit(){this.camera.startOrbit()}draw(t,e,n,s=0,r=0,a=0,o=1){const{distance:c,x:l,steer:h,brake:f}=t,u=this.fall,d=!n&&!u&&this.settings.camera==="fps"&&o>=.81,{camera:p,city:x,rider:m,shadow:g,sun:M}=this,_=this.menu!==n;_&&(this.menu=n,this.resize()),(!n||_)&&x.update(c,this.range),x.cutouts(this.surfaces.render(c,this.range,x.height,e)),n&&(this.menuTime+=e,this.traffic.update(Math.min(e,.05),0,l,0,this.menuTime));const v=this.weather;v.step(e,this.settings,n),x.weather(v.night,v.wet,v.clouds,v.rain),this.traffic.night=v.night,this.traffic.wet=v.wet,this.traffic.quality=this.settings.quality==="low"?0:this.settings.quality==="medium"?1:2,x.animate(e,this.settings.quality,n,u?m.focus:void 0),u?this.simulate(t,e,r):this.place(t,n,e);const E=n&&!_?this.roadside.objects.parked:this.roadside.render(c,this.range,x.height);this.traffic.render(x.height,this.range,E,!!u),m.visibility(!n&&!u&&this.settings.camera==="fps"?1-be.smoothstep(o,.64,.81):1),m.root.visible=!d,g.visible=!d,this.renderer.shadowMap.enabled=!d&&this.settings.quality!=="low";const w=u?m.focus.x:l,A=u?m.focus.z:0,y=u?this.ground(A,w):x.height(A);if(M.target.position.set(w,y,A),M.position.set(w-36,y+44,A+22),g.position.set(w,y+.015+(u?0:t.lift),A),g.material.opacity=u?.78:1-.65*t.air,g.rotation.x=Math.atan(t.tilt),u){const I=m.focus.y<y+.63?qt((1-r)*1.45)*u.strength:0;this.fx.update(t,e,m.focus,this.settings.quality,x.height,I),this.stains.draw(this.ground),p.crash(m.focus,u,r,e,this.settings,this.boxes)}else n||(this.brakeFoot.copy(m.brakeFoot).applyQuaternion(m.root.quaternion).add(m.root.position),this.fx.update(t,e,this.brakeFoot,this.settings.quality,x.height)),p.follow(t,e,n,this.settings,x.height,s),o<1&&p.orbit(o),a&&(p.translateZ(1.32*a),p.position.y+=.43*a,p.rotateX(-.06*a));const S=this.renderer.domElement,N=this.settings.motionBlur&&this.traffic.quality&&!n&&!u?qt((t.speed-12)/10+.6*p.edgeSpeed)*(this.traffic.quality===1?.64:1)*(d?.57:1):0;this.blur(S.width,S.height,N),this.settings.replay&&!n&&!a&&o===1&&e>0&&this.film.capture(e,t,p,E,u,r>=1),this.renderer.render(this.scene,p),!n&&!u&&this.warning(t);const C=this.renderer.domElement.dataset;this.settings.dev?C.motion=JSON.stringify({x:l,steer:h,brake:f,altitude:t.height,landings:t.landings,stumble:t.stumble,charge:t.power,jumps:t.jumps,score:t.score,pose:u?"Crash":m.state,eye:p.position.x,orbit:o,idle:n?m.warmup.action:void 0,weight:m.warmup.weight,sky:v.rain,night:v.night,aero:t.aero,blur:N,station:c,lean:t.lean,heading:p.rotation.y,wet:t.wet,rampPoints:t.rampPoints,fov:p.fov,mode:u?"crash":n?"menu":this.settings.camera,progress:r,body:u?m.focus:void 0}):C.motion&&delete C.motion}}const f3={settings:'<circle cx="12" cy="12" r="3.2"/><path d="M9.4 4.1 10.1 2h3.8l.7 2.1 2.05 1.16 2.15-.42 1.95 3.3-1.52 1.7v2.5l1.52 1.9-1.95 3.35-2.3-.45-1.9 1.14L13.9 21h-3.8l-.7-2.7-2.06-1.15L5 17.6l-1.88-3.3 1.52-1.91V9.83L3.1 8.14l1.92-3.3 2.28.42Z"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',silent:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',shrink:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',arrow:'<path d="m5 4 7 8-7 8m9-16 7 8-7 8" stroke-width="3.6" stroke-linecap="square" stroke-linejoin="miter"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',trophy:'<path d="M6 3h12v5c0 4-2 7-6 7s-6-3-6-7ZM6 5H2c0 5 2 7 5 7m11-7h4c0 5-2 7-5 7m-5 3v5m-4 1h8"/>',coin:'<path d="M3 7c0-5 18-5 18 0v10c0 5-18 5-18 0ZM3 7c0 5 18 5 18 0M3 12c0 5 18 5 18 0"/>',flag:'<path d="M3 22V3h6c5 0 5 3 12 1v11c-7 2-7-1-12-1H3"/><path d="M6 4h4v4H6zm4 4h4v5h-4zm4-3h4v4h-4z" stroke="none" fill="currentColor"/>',jump:'<path stroke-width="2.6" d="M4 20h16M12 15V3m-6 6 6-6 6 6"/>',road:'<path d="M3 21 8 3m13 18L16 3m-4 0v3m0 4v3m0 4v4"/>',controls:'<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pause:'<path stroke-width="4" stroke-linecap="square" d="M8 5v14m8-14v14"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',left:'<path d="m15 5-7 7 7 7" stroke-width="3.5"/>',right:'<path d="m9 5 7 7-7 7" stroke-width="3.5"/>',throttle:'<path d="m5 12 7-7 7 7M5 20l7-7 7 7" stroke-width="2.7"/>',brake:'<path d="M5 6h14v3H5zM5 14h14v3H5z"/>',home:'<path d="M3 10 12 3l9 7v11h-6v-7H9v7H3z"/>',retry:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',tilt:'<rect x="4" y="7" width="16" height="10" rx="2" transform="rotate(-15 12 12)"/><path d="m3 6 3-3m12 18 3-3"/>'},Gn=i=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${f3[i]}</svg>`,hi=(i,t,e)=>`<button class="tool" id="${i}" aria-label="${e}" title="${e}">${Gn(t)}</button>`,Xt=i=>document.getElementById(i),Be=(i,t)=>{const e=Xt(i);e.textContent!==String(t)&&(e.textContent=String(t))},me=(i,t)=>Xt(i).hidden=!t,Xh=i=>i<1e3?Math.floor(i)+" m":(i/1e3).toFixed(2).replace(".",",")+" km",yr=new Intl.NumberFormat("tr-TR"),uf=i=>`<span class="money">${Gn("coin")}<b id="${i}">0</b></span>`,ff=(i,t)=>`<button class="cta" id="${i}"><span>${t}</span>${Gn("arrow")}</button>`,ra=(i,t)=>`<button id="${i}" data-action="${i}" aria-label="${t}">${Gn(i)}</button>`;function d3(){Xt("app").innerHTML=`
  <div id="home">
    <div class="top">
      <div class="place">${Gn("pin")} <b>İSTANBUL</b><i></i>SAHİL YOLU</div>
      <div class="actions">${uf("wallet")}${hi("sound","sound","Ses")}${hi("full","expand","Tam ekran")}${hi("settings","settings","Ayarlar")}</div>
    </div>
    <div class="intro">
      <h1 aria-label="Traffic Skater"><span>TRAFFIC</span><span>SKATER</span></h1>
      <div class="route">${Gn("road")}<b>SONSUZ SÜRÜŞ</b><i></i>TEK YÖN</div>
      ${ff("start","SÜRÜŞE BAŞLA")}
    </div>
    <div class="bottom">
      <div class="record">${Gn("trophy")} <span>REKOR</span><b id="record">0 m</b></div>
      <div class="about"><span id="release"></span><button class="help" id="hint">${Gn("controls")}Kontroller</button></div>
    </div>
  </div>
  <div id="hud" hidden>
    <div id="wind"></div>
    <div class="top">
      <div class="run">
        <div class="speed"><b id="speed">0</b><span>km/h</span><div><i id="meter"></i></div></div>
        <div class="distance"><b id="distance">0 m</b><span id="score">0 puan</span></div>
      </div>
      <div class="actions">${uf("earned")}${hi("camera","camera","Kamera değiştir (C)")}${hi("pause","pause","Duraklat (Esc)")}</div>
    </div>
    <div class="near" id="near" hidden><strong id="combo"></strong><span id="reward"></span></div>
    <div id="hazard" hidden></div>
    <div id="pads"><div id="arrows">${ra("left","Sol")}${ra("right","Sağ")}</div><div id="pedals">${ra("jump","Zıpla")}${ra("brake","Fren")}${ra("throttle","Hızlan")}</div></div>
    <div id="startTip">Hızlanmak için W veya ↑ tuşuna basılı tut</div>
  </div>
  <div id="cinema" hidden><button id="skip" hidden>TEKRARI ATLA ››</button></div>
  <div id="cut" hidden></div>
  <div id="overlay" hidden>
    <section id="menu" class="panel" hidden>
      <header><h2>AYARLAR</h2>${hi("close","close","Kapat")}</header>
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
      <header><h2>KONTROLLER</h2>${hi("closeHelp","close","Kapat")}</header>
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
        <header><h2 id="result"></h2>${hi("options","settings","Ayarlar")}</header>
        <div id="total"><small>TOPLAM SKOR</small><strong id="totalScore"></strong><b id="newRecord" hidden>${Gn("trophy")} YENİ REKOR</b></div>
      </div>
      <div class="metrics">
        <div id="figures"></div>
        <div class="row">${hi("back","home","Ana menü")}${hi("retry","retry","Yeniden başla")}${ff("resume","DEVAM ET")}</div>
      </div>
    </section>
  </div>
  <div id="stats" hidden></div>`,Be("release",Xt("version").textContent??"v0.06"),document.fullscreenEnabled||me("full",!1)}function qh(i){Be("record",Xh(i.record)),Be("wallet",yr.format(i.coins)),Xt("sound").innerHTML=Gn(i.settings.sound?"sound":"silent"),Xt("sound").setAttribute("aria-pressed",String(i.settings.sound));const t=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;Xt("hud").classList.toggle("touch",t),Be("startTip",t?"Hızlanmak için çift oka basılı tut":"Hızlanmak için W veya ↑ tuşuna basılı tut"),me("stats",i.settings.dev)}function xd(i){Xt("jump").classList.toggle("locked",!i.canJump&&!i.charging),Be("speed",Math.round(i.speed*3.6)),Xt("meter").style.transform="scaleX("+i.speed/25+")",Be("distance",Xh(i.distance)),Be("score",yr.format(i.score)+" puan"),Be("earned",i.coins),me("near",i.noticeUntil>i.elapsed),i.noticeUntil>i.elapsed&&(Be("combo",i.notice),Be("reward",i.detail)),me("startTip",i.distance<1&&i.speed<1&&!i.charging&&!i.airborne),Xt("wind").style.opacity=String(Math.max(0,(i.speed-15)*.015))}let vd=0;function Yh(){cancelAnimationFrame(vd),Xt("overlay").classList.remove("finished"),me("hazard",!1)}function _d(i,t,e=0,n=!1){Yh(),Xt("overlay").classList.toggle("finished",t),Be("result",t?"SÜRÜŞ SONU":"DURAKLATILDI"),Xt("resume").querySelector("span").textContent=t?"TEKRAR OYNA":"DEVAM ET",me("retry",!t),me("options",!t),me("newRecord",t&&n);const s=[["Mesafe",Xh(i.distance)],["En yüksek hız",Math.round(i.maxSpeed*3.6)+" km/sa"],["Yakın geçiş",i.near],["Başarılı zıplama",i.jumps],["En iyi kombo","×"+i.bestCombo],[t?"Kişisel rekor":"Skor",t?yr.format(e):yr.format(i.score)],["Kazanç",Gn("coin")+'<span id="prize">0</span>']];Xt("figures").innerHTML=s.map(([o,c])=>"<div><small>"+o+"</small><b>"+c+"</b></div>").join("");const r=performance.now();function a(o){const c=t?Math.max(0,Math.min(1,(o-r-140)/950)):1,l=1-(1-c)**3;Be("totalScore",yr.format(Math.round(i.score*l))),Be("prize",yr.format(Math.round(i.coins*l))),c<1&&(vd=requestAnimationFrame(a))}a(r)}const p3=new Map([["ArrowUp","throttle"],["KeyW","throttle"],["ArrowDown","brake"],["KeyS","brake"],["ArrowLeft","left"],["KeyA","left"],["ArrowRight","right"],["KeyD","right"],["Space","jump"]]);function m3(i,t,e){const n=e*Math.PI/180,s=i*Math.PI/180,r=t*Math.PI/180,a=Math.cos(n)*Math.sin(r)*Math.cos(s)+Math.sin(n)*Math.sin(s);return Math.asin(qt(a,-1,1))*180/Math.PI}class g3{constructor(t){this.prefs=t,window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(this.cursor=e.clientX/innerWidth*2-1)}),window.addEventListener("keydown",e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement)return;const n=p3.get(e.code);n&&(e.code==="Space"&&!document.getElementById("home").hidden||(e.preventDefault(),!e.repeat&&(n==="jump"&&(this.jump=!0),this.active.set(e.code,n))))}),window.addEventListener("keyup",e=>this.active.delete(e.code)),document.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("pointerdown",s=>{s.preventDefault(),e.setPointerCapture(s.pointerId),e.dataset.action==="jump"&&(this.jump=!0),e.classList.add("pressed"),this.active.set(String(s.pointerId),e.dataset.action)});const n=s=>{this.active.delete(String(s.pointerId)),this.held(e.dataset.action)||e.classList.remove("pressed")};e.addEventListener("lostpointercapture",n),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)}),window.addEventListener("orientationchange",()=>{this.neutral=void 0,this.angle=void 0,this.arrows()})}prefs;active=new Map;angle;jump=!1;listening=!1;menu=!1;cursor=0;neutral;get parallax(){return this.angle===void 0?this.cursor:qt((this.angle-(this.neutral??0))/20,-1,1)}sample=t=>{if(t.beta==null||t.gamma==null||!Number.isFinite(t.beta+t.gamma))return;const e=screen.orientation?.angle??window.orientation??0,n=this.angle;this.angle=m3(t.beta,t.gamma,e),this.neutral??=this.angle,n===void 0&&this.arrows()};listen(t){t!==this.listening&&(this.listening=t,t?window.addEventListener("deviceorientation",this.sample):(window.removeEventListener("deviceorientation",this.sample),this.angle=this.neutral=void 0))}setMenu(t){this.menu=t;const e=window.DeviceOrientationEvent;t&&e&&window.isSecureContext&&this.listen(!0),!t&&this.prefs.control!=="tilt"&&this.listen(!1),this.arrows()}arrows(){me("arrows",this.prefs.control==="touch"||this.angle===void 0)}async sensor(t=!1){if(this.arrows(),this.prefs.control==="touch")return this.menu||this.listen(!1),!1;try{const e=window.DeviceOrientationEvent;if(!e||!window.isSecureContext||this.angle===void 0&&e.requestPermission&&await e.requestPermission()!=="granted"||(this.listen(!0),this.angle===void 0&&await new Promise(n=>setTimeout(n,550)),this.angle===void 0))throw Error();return t&&(this.prefs.calibration=this.angle),Be("sensor",t?"Kalibrasyon tamamlandı.":"Telefonu dengede tutun."),!0}catch{return Be("sensor","Sensör yok veya izin kapalı. Yön tuşları etkin."),this.arrows(),!1}}clear(){this.active.clear(),this.jump=!1;for(const t of document.querySelectorAll("#pads button"))t.classList.remove("pressed")}held(t){for(const e of this.active.values())if(e===t)return!0;return!1}read(){const{control:t,calibration:e,sensitivity:n,deadZone:s}=this.prefs;let r=+this.held("right")-+this.held("left");if(!r&&t==="tilt"&&this.angle!==void 0){const o=this.angle-e;r=Math.sign(o)*qt((Math.abs(o)-s)*n/2200)}const a=this.jump||this.held("jump");return this.jump=!1,{turn:r,push:this.held("throttle"),brake:this.held("brake"),jump:a}}}function Md(i){return 343/(343-Math.max(-36,Math.min(36,i)))}const ll=4,x3=[[.31,.69,.34,.2,.14,.054,.074,.04],[.67,.54,.44,.53,.14,.18,.17,.11,.19,.08,.11,.05],[.16,.36,.85,.44,.12,.18,.31,.14,.13,.09],[.39,.72,.29,.32,.22,.05,.19,.09]];class v3{constructor(t,e,n){this.c=t,this.waves=x3.map(s=>t.createPeriodicWave(new Float32Array(s.length+1),new Float32Array([0,...s])));for(let s=0;s<ll;s++){const r=t.createOscillator(),a=t.createGain(),o=t.createBiquadFilter(),c=t.createBufferSource(),l=t.createBiquadFilter(),h=t.createGain(),f=t.createPanner();f.panningModel="equalpower",f.distanceModel="inverse",f.refDistance=2,f.rolloffFactor=.84,f.connect(e),o.type="lowpass",l.type="bandpass",l.Q.value=.59,a.gain.value=h.gain.value=0,r.connect(o).connect(a).connect(f),c.buffer=n,c.loop=!0,c.connect(l).connect(h).connect(f),r.start(),c.start(0,.48*s),this.pool.push({id:0,kind:-1,cylinder:r,motor:a,filter:o,tyre:h,contact:l,point:f})}}c;waves;pool=[];closest=[];distances=new Float32Array(ll);next=0;mute(t){if(t.id){t.id=0;for(const e of[t.motor,t.tyre])e.gain.setTargetAtTime(0,this.c.currentTime,.046)}}rest(){for(const t of this.pool)this.mute(t)}step(t,e){const n=this.c.currentTime;if(n<this.next)return;this.next=n+.029;const s=Math.min(ll,2+e.quality);this.closest.length=0,this.distances.fill(1225);for(const r of e.cars){if(!r.active||Math.abs(r.ahead)>35)continue;const a=(t.x-r.x)**2+r.ahead**2;if(a>=this.distances[s-1])continue;let o=s-1;for(;o>0&&a<this.distances[o-1];)this.closest[o]=this.closest[o-1],this.distances[o]=this.distances[o-1],o--;this.distances[o]=a,this.closest[o]=r}for(const r of this.pool){let a=!1;for(const o of this.closest)if(o&&o.id===r.id){a=!0;break}a||this.mute(r)}for(const r of this.closest){if(!r)continue;let a;for(const M of this.pool)(M.id===r.id||!a&&!M.id)&&(a=M);if(!a)continue;const o=Sn[r.kind],c=o.type==="motorcycle",l=o.length>6.5;a.kind!==r.kind&&(a.kind=r.kind,a.cylinder.setPeriodicWave(this.waves[c?2:l?1:o.height>1.85?3:0])),a.id=r.id;const h=r.x-t.x,f=r.ahead,u=Math.hypot(h,f,1),d=(f*(t.speed-r.speed)+h*(t.vx-r.vx))/u,p=Md(d),x=r.speed*(c?7.2:l?2.3:3.15),m=Math.min(1,(36-u)*.15),g=Math.max(.28,1-u*.017)*(f<0?.74:1);a.point.positionX.setTargetAtTime(h,n,.026),a.point.positionY.setTargetAtTime(-.95-t.height,n,.026),a.point.positionZ.setTargetAtTime(-f,n,.026),a.cylinder.frequency.setTargetAtTime((o.idle+x)*p*(1+.027*Math.sin(r.id)),n,.047),a.motor.gain.setTargetAtTime(m*(l?.157:c?.118:.093)*(1-.33*r.brakeLight),n,.063),a.filter.frequency.setTargetAtTime((c?2340:l?817:1370)*g,n,.048),a.tyre.gain.setTargetAtTime(m*Math.min(1,r.speed/16)*(.155+.085*r.brakeLight+.17*e.wet),n,.044),a.contact.frequency.setTargetAtTime((652+r.speed*42+1170*e.wet)*p*g,n,.057)}}}const Qn=()=>.91+Math.random()*.18,df=[{low:414,high:508,hold:.17},{low:361,high:433,hold:.23},{low:306,high:388,hold:.27},{low:169,high:222,hold:.38},{low:442,high:538,hold:.142},{low:191,high:239,hold:.425},{low:385,high:482,hold:.185},{low:273,high:334,hold:.285},{low:537,high:646,hold:.117},{low:350,high:457,hold:.206},{low:424,high:514,hold:.192},{low:392,high:478,hold:.226},{low:287,high:370,hold:.244}];class _3{ctx;bus;buffer;diaphragm;air;wheel;scrape;water;rain;fabric;engines;moisture=0;lastWorld=0;previousDeck=-1;nextJoint=0;bird=0;ferry=0;breath=0;edge=0;offBalance=!1;shots=0;enabled=!1;previous=-1;previousPass=-1;source(t,e,n=!1,s=0){const r=this.ctx,a=r.createBufferSource();a.buffer=this.buffer,a.loop=n;const o=r.createBiquadFilter();o.type="bandpass",o.Q.value=e,o.frequency.value=t;const c=r.createGain(),l=r.createStereoPanner();return l.pan.value=s,c.gain.value=0,a.connect(o).connect(c).connect(l).connect(this.bus),a.onended=()=>{a.disconnect(),o.disconnect(),c.disconnect(),l.disconnect(),n||this.shots--},a.start(0,Math.random()*1.6),{tone:o,gain:c,noise:a,pan:l}}ambient(t,e,n,s,r){const a=this.ctx,o=this.source(t,e,!0,s);o.gain.gain.value=n;const c=a.createOscillator(),l=a.createGain();c.frequency.value=r,l.gain.value=n*.65,c.connect(l).connect(o.gain.gain),c.start()}start(t){if(this.enabled=t,!t){this.suspend();return}if(window.AudioContext){if(!this.ctx){const e=this.ctx=new AudioContext;this.diaphragm=e.createPeriodicWave(new Float32Array(9),new Float32Array([0,.97,.78,.42,.28,.31,.12,.08,.05])),this.buffer=e.createBuffer(1,e.sampleRate*4,e.sampleRate);const n=this.buffer.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;this.bus=e.createGain();const s=e.createDynamicsCompressor();s.threshold.value=-15,s.ratio.value=4,this.bus.connect(s).connect(e.destination),this.air=this.source(430,.56,!0),this.wheel=this.source(1350,1.25,!0),this.scrape=this.source(2250,1.6,!0),this.water=this.source(2470,.89,!0),this.rain=this.source(3970,.42,!0,.08),this.fabric=this.source(1540,.98,!0),this.engines=new v3(e,this.bus,this.buffer),this.ambient(655,.68,.067,.76,.16),this.ambient(137,1.25,.088,-.42,.083),this.ambient(425,5,.043,-.63,.44),this.ambient(865,6,.023,.39,.71),this.ambient(237,8,.039,-.31,.29)}this.previous=-1,this.previousDeck=-1,this.ferry=this.ctx.currentTime+12*Qn(),this.bird=this.ctx.currentTime+4*Qn(),this.offBalance=!1,this.edge=0,this.bus.gain.setTargetAtTime(.85,this.ctx.currentTime,.045),this.ctx.resume()}}accent(t,e,n,s,r,a=0,o=1.2){if(!this.ctx||!this.enabled||this.shots>=14)return;this.shots++;const c=this.ctx.currentTime,l=this.source(t*Qn(),o,!1,a);return l.tone.frequency.exponentialRampToValueAtTime(e*Qn(),c+r*.84),l.gain.gain.linearRampToValueAtTime(n*Qn(),c+s),l.gain.gain.exponentialRampToValueAtTime(1e-4,c+r),l.noise.stop(c+r+.04),l}call(t,e,n,s,r,a,o=0){if(!this.ctx||!this.enabled||this.shots>=14)return;this.shots++;const c=this.ctx,l=c.currentTime+o,h=c.createOscillator(),f=c.createGain(),u=c.createStereoPanner();h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(e,l+a*.23),h.frequency.exponentialRampToValueAtTime(n,l+a*.93),u.pan.setValueAtTime(r,l),u.pan.linearRampToValueAtTime(r*.77,l+a),f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(s,l+a*.13),f.gain.linearRampToValueAtTime(s*.73,l+a*.47),f.gain.exponentialRampToValueAtTime(1e-4,l+a),h.connect(f).connect(u).connect(this.bus),h.onended=()=>{h.disconnect(),u.disconnect(),f.disconnect(),this.shots--},h.start(l),h.stop(l+a+.02)}world(t,e){if(!this.enabled||!this.ctx)return;const n=this.ctx.currentTime,s=Math.min(1,t.speed/24);if(this.engines.step(t,e),this.moisture=Math.max(e.wet,t.wet),n>=this.lastWorld&&(this.lastWorld=n+.04,this.rain.gain.gain.setTargetAtTime(.114*e.wet,n,.24),this.water.tone.frequency.setTargetAtTime(1730+1540*s,n,.09),this.water.gain.gain.setTargetAtTime(t.airborne?0:this.moisture*s*(.153+.16*+t.inWater),n,.064),this.fabric.gain.gain.setTargetAtTime(.018*s+.083*(Math.abs(t.steer)+t.prepare+t.stumble),n,.081),this.fabric.pan.pan.setTargetAtTime(t.steer*.45,n,.08)),n>this.bird){this.bird=n+6+12*Math.random();const a=Qn(),o=.022*(1-.62*e.night-.31*e.wet);this.call(912*a,1630*a,684*a,o,.79,.56),this.call(1860*a,3140*a,1380*a,.28*o,.76,.53),Math.random()<.52&&this.call(1035*a,1594*a,871*a,o*.64,.64,.393,.43)}if(n>this.ferry){this.ferry=n+23+29*Math.random();const a=Qn();this.call(131*a,136*a,134*a,.052,.62,2.31),this.call(267*a,271*a,268*a,.018,.67,2.18,.04),this.accent(287,138,.113,.29,2.25,.63,4)}if(n>this.breath&&s>.19){this.breath=n+(2.16-.99*s)*Qn();const a=.016+.067*s*t.drive;this.accent(1170,476,a,.146,.587,-.11,.71),this.accent(627,283,a*.61,.115,.519,-.08,3)}!this.offBalance&&t.stumble>.15&&(this.accent(1993,548,.311,.042,.29,t.stumbleSide*.6,.82),this.accent(553,146,.21,.139,.47,-t.stumbleSide*.46)),this.offBalance=t.stumble>.05,t.rubbing&&n>this.edge&&(this.edge=n+.105*Qn(),this.accent(1609,380,.276*s,.018,.18,t.rubbing*.72,.76));let r=-1;if(!t.airborne){for(const a of us(t.distance))if(a.type==="ramp"&&jo(a,t.distance,t.x)){r=a.variant;break}}if(r>=0&&(r!==this.previousDeck||n>this.nextJoint)&&t.speed>.7){this.nextJoint=n+Math.max(.047,(r===0?.56:1.18)/t.speed);const a=.034+.068*s;r===0?(this.resonance(367,214,a,.119),this.accent(955,488,2.2*a,.005,.087)):r===1?(this.resonance(1137,1129,a*.67,.192),this.accent(3134,1483,2.5*a,.004,.112)):this.accent(534,170,a*3.2,.011,.102)}this.previousDeck=r}ride(t,e,n,s,r){if(!this.enabled||!this.ctx)return;const a=this.ctx.currentTime,o=t/25;this.air.gain.gain.setTargetAtTime(.44*o*o,a,.13),this.air.tone.frequency.setTargetAtTime(246+398*o,a,.153),this.wheel.gain.gain.setTargetAtTime(r?0:(.15+.045*Math.cos(2*e)*n)*o*(1-.62*this.moisture),a,.042),this.wheel.tone.frequency.setTargetAtTime(760+o*900,a,.09),this.scrape.tone.frequency.setTargetAtTime(930+1600*o,a,.062),this.scrape.gain.gain.setTargetAtTime(r?0:.33*Math.sqrt(o)*s,a,.043);const c=Math.floor((e+Math.PI-1.35)/Math.PI)%2;this.previous>=0&&c!==this.previous&&!r&&n>.3&&s<.1&&this.accent(1100+o*520,590,.1*n,.023,.21,c?.58:-.58),this.previous=c}lift(){this.accent(1240,235,.215,.018,.19)}land(t=.63){const e=.39+Math.min(1,Math.max(0,t));this.accent(610,93,.48*e,.006,.2),this.accent(1890,691,.118*e,.014,.11),this.resonance(191,97,.104*e,.217)}escape(t){const e=Math.abs(t),n=Math.sign(t)*.91;this.accent(2100,481,.49*e,.034,.413,n,.65),this.call(227,214,146,.128*e,n,.395),this.accent(386,107,.53*e,.072,.473,n,1.35)}replay(t,e){this.accent(612,81,.62*t,.013,.695,e*.38,.7),this.resonance(146,51,.153*t,.677),this.accent(1370,246,.38*t,.25,1.34,-e*.19,.79)}pass(t){if(!this.ctx||!this.enabled||Math.abs(t)<.01||this.ctx.currentTime-this.previousPass<.14)return;const e=Math.abs(t),n=this.ctx.currentTime,s=Math.sign(t);this.previousPass=n;const r=this.accent(495+520*e,367,.31*e,.17,.78,s*.53,.72);r?.pan.pan.linearRampToValueAtTime(s*.95,n+.32),r?.tone.frequency.setTargetAtTime(245,n+.68,.09),this.accent(218+59*e,107,.47*e,.16,.76,s*.67,2.7)}horn(t){const e=this.ctx;if(!e||!this.enabled||this.shots>12)return;const n=df[t.kind]??df[0],s=e.currentTime,r=Md(t.relative)*(.982+.036*Math.random()),a=.16*t.gain,o=n.hold*Qn(),c=(l,h,f)=>{this.shots++;const u=e.createOscillator(),d=e.createGain(),p=e.createStereoPanner(),x=s+f,m=x+o;u.setPeriodicWave(this.diaphragm),u.frequency.setValueAtTime(l*r*.949,x),u.frequency.linearRampToValueAtTime(l*r,x+.018),u.frequency.linearRampToValueAtTime(l*r*.992,m),u.frequency.exponentialRampToValueAtTime(l*r*.916,m+.072),d.gain.setValueAtTime(0,x),d.gain.linearRampToValueAtTime(h,x+.012),d.gain.linearRampToValueAtTime(h*.79,m),d.gain.exponentialRampToValueAtTime(1e-4,m+.095),p.pan.value=t.pan,u.connect(d).connect(p).connect(this.bus),u.onended=()=>{u.disconnect(),d.disconnect(),p.disconnect(),this.shots--},u.start(x),u.stop(m+.11)};c(n.low,a,0),c(n.high,a*.79,.007),this.accent(1670,680,.105*t.gain,.004,.083,t.pan)}resonance(t,e,n,s){if(!this.ctx||!this.enabled||this.shots>=14)return;this.shots++;const r=this.ctx,a=r.currentTime,o=Qn(),c=r.createOscillator(),l=r.createGain();c.frequency.setValueAtTime(t*o,a),c.frequency.exponentialRampToValueAtTime(e*o,a+s*.65),l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(n,a+.004),l.gain.exponentialRampToValueAtTime(1e-4,a+s),c.connect(l).connect(this.bus),c.onended=()=>{c.disconnect(),l.disconnect(),this.shots--},c.start(a),c.stop(a+s+.01)}surface(t,e){if(!this.ctx||!this.enabled)return;const n=.24+.76*Math.min(1,Math.max(0,e)/25);switch(t){case"splash":this.accent(970,260,.44*n,.046,.48,0,.7);for(const s of[-1,1])this.accent(3850,970,.205*n,.09,.58,s*.61,.94);break;case"metal":this.resonance(714,697,.085*n,.31),this.resonance(1572,1559,.048*n,.255),this.accent(650,204,.61*n,.004,.18),this.accent(3490,3180,.41*n,.008,.23,0,9);break;case"hole":this.resonance(183,68,.14*n,.235),this.accent(2460,560,.27*n,.006,.135),this.accent(440,89,.74*n,.031,.31,0,.7);break;case"bump":this.resonance(125,91,.11*n,.29),this.accent(242,99,.64*n,.014,.265,0,.65),this.accent(693,305,.22*n,.052,.215);break}}plastic(t,e){const n=.11+.29*Math.min(1,t/20);this.accent(850,194,n,.003,.12,e*.45,3),this.accent(1720,470,n*.52,.012,.19,e*.45,5)}hit(t,e,n){this.accent(742,110,.28+.65*t,.007,.23+t*.15,n*.38,.74),this.accent(2820,613,.17*t,.011,.29,n*.25),e&&(this.resonance(162,51,.218*t,.464),this.accent(241,57,.79,.026,.65,0,.58),this.accent(2010,320,.36,.36,2.1,n*.29,.87),this.accent(486,130,.351*t,.21,1.7,-n*.42,1.16))}rest(){if(!this.ctx)return;const t=this.ctx.currentTime;this.engines.rest();for(const e of[this.air,this.wheel,this.scrape,this.rain,this.water,this.fabric])e.gain.gain.setTargetAtTime(0,t,.025)}suspend(){this.rest(),this.ctx?.suspend()}}const Ge=$d(),ne=Ge.settings;d3();await rM();const he=new u3(ne),qn=new g3(ne),rn=new _3,Is=new Od(ne);let Ia=!1;Xt("skip").onclick=()=>{Ia=!0};let Dt=new gf,yd=new xf,bd=Ge.bestScore,we="home",Ar=!1,dh=0,bn=0,Sd=0,Fn=0,ps=0,Os=0,ph=!1,jh=0,Fo=0,Rs=0,is=0,vr=0,hs=0;const Di=1/120;function mh(){Ge.record=Math.max(Ge.record,Dt.distance),Ge.bestScore=Math.max(Ge.bestScore,Dt.score),Ge.topSpeed=Math.max(Ge.topSpeed,Dt.maxSpeed),Ge.coins+=Dt.coins-dh,dh=Dt.coins,Oa(Ge),jh=Dt.elapsed}function Wi(i){Ar=!!i;const t=we==="crash"||we==="paused";me("overlay",t&&!bn||Ar),me("menu",i==="menu"),me("instructions",i==="instructions"),me("summary",t&&!Ar&&!bn),me("cinema",bn>0),me("home",we==="home"),me("hud",we==="play"),qh(Ge),qn.setMenu(we==="home"),qn.arrows(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function Zh(){Dt=new gf,yd=new xf,bd=Ge.bestScore,dh=jh=0,he.reset()}function kr(i=!0){if(!(he.film.playing||bn>0||Fn||ps||Os)){if(qn.clear(),we==="home"&&i){Xt("home").inert=!0,Xt("home").classList.add("depart"),he.startOrbit(),Os=performance.now(),hs=0,rn.start(ne.sound),qn.sensor(),matchMedia("(pointer: coarse)").matches&&document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().then(gh).catch(()=>{});return}if(we==="crash"&&i){ps=performance.now(),ph=!1,Xt("overlay").inert=!0,Xt("overlay").classList.add("leaving"),me("cut",!0);return}Yh(),bn=0,i&&Zh(),we="play",rn.start(ne.sound),qn.sensor(),Fo=Rs=is=vr=hs=0,xd(Dt),Wi(),matchMedia("(pointer: coarse)").matches&&document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().then(()=>gh()).catch(()=>{})}}function M3(i){const t=Math.max(0,(i-ps)/820);if(Xt("cut").style.opacity=String(Math.max(0,Math.min(1,(t-.15)*4.8,(.64-t)*6))),t<.42){he.finish(1,(t/.42)**2);return}ph||(Zh(),me("overlay",!1),ph=!0),he.draw(Dt,0,!1,0,0,Math.max(0,(1-t)/.58)**2),t>=1&&(ps=0,Xt("overlay").classList.remove("leaving"),Xt("overlay").inert=!1,me("cut",!1),kr(!1))}async function gh(){const i=screen.orientation;try{await i?.lock?.("landscape")}catch{}}function sc(i){we==="play"&&(we=i?"crash":"paused",rn.rest(),i?(Sd=bn=2.05+.55*i.strength,he.beginCrash(Dt,i),rn.hit(i.strength,!0,i.nx)):Dt.cancelCharge(),qn.clear(),mh(),i||_d(Dt,!1),Wi())}function wd(){ps||Fn||(Yh(),we="home",bn=0,Zh(),rn.suspend(),Wi(),he.draw(Dt,1/30,!0))}function y3(){if(he.film.playing){Ia=!0;return}bn||Fn||ps||Os||(Ar?Wi():we==="play"?sc():we==="paused"?kr(!1):we==="crash"&&wd())}function Ed(){ne.camera=ne.camera==="fps"?"tps":"fps",Oa(Ge)}function Td(){for(const i of["control","quality","fps","sensitivity","deadZone","sky","time","intensity"])Xt(i).value=String(ne[i]);Xt("audio").checked=ne.sound,Xt("blood").checked=ne.blood,Xt("dev").checked=ne.dev,Xt("shake").checked=ne.shake,Xt("dynamicFov").checked=ne.dynamicFov;for(const i of["haptics","motionBlur","replay"])Xt(i).checked=ne[i];Xt("motionBlur").disabled=ne.quality==="low",me("vibrateRow",typeof navigator.vibrate=="function"),me("strengthRow",typeof navigator.vibrate=="function"&&ne.haptics),Be("intensityValue","%"+ne.intensity),Be("sensValue","%"+ne.sensitivity),Be("deadValue",ne.deadZone+"°"),me("tiltConfig",ne.control==="tilt")}function b3(){Td(),me("refreshRow",we==="home"&&!0),Be("appVersion","Sürüm "+Xt("version").textContent),Wi("menu"),ne.control==="tilt"&&qn.sensor()}Xt("menu").addEventListener("input",i=>{const t=i.target;switch(t.id){case"control":ne.control=t.value,qn.sensor();break;case"quality":ne.quality=t.value,he.configure();break;case"sky":ne.sky=t.value;break;case"time":ne.time=t.value;break;case"intensity":ne.intensity=Number(t.value),Is.pulse("tap");break;case"haptics":ne.haptics=t.checked,Is.pulse("tap");break;case"motionBlur":case"replay":ne[t.id]=t.checked;break;case"fps":ne.fps=Number(t.value);break;case"audio":ne.sound=t.checked;break;case"dev":ne.dev=t.checked;break;case"blood":case"shake":case"dynamicFov":ne[t.id]=t.checked;break;case"sensitivity":case"deadZone":ne[t.id]=Number(t.value);break}Oa(Ge),Td(),qh(Ge)});Xt("calibrate").onclick=async()=>{await qn.sensor(!0)&&Oa(Ge)};me("serverRow",!!window.configureUpdateSource);Xt("source").onclick=()=>{window.configureUpdateSource?.()};Xt("refresh").onclick=()=>{we==="home"&&location.reload()};Xt("settings").onclick=Xt("options").onclick=b3;Xt("close").onclick=Xt("closeHelp").onclick=()=>Wi();Xt("hint").onclick=()=>Wi("instructions");Xt("sound").onclick=()=>{ne.sound=!ne.sound,Oa(Ge),qh(Ge)};Xt("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen().then(gh).catch(()=>{})};document.addEventListener("fullscreenchange",()=>{Xt("full").innerHTML=Gn(document.fullscreenElement?"shrink":"expand")});Xt("start").onclick=Xt("retry").onclick=()=>kr();Xt("resume").onclick=()=>kr(we==="crash");Xt("pause").onclick=()=>sc();Xt("back").onclick=wd;Xt("camera").onclick=Ed;window.addEventListener("keydown",i=>{if(!i.repeat){if(he.film.playing&&["Escape","Space","Enter"].includes(i.code)){Ia=!0;return}i.code==="Escape"||i.code==="KeyP"?y3():i.code==="KeyC"&&we==="play"?Ed():i.code==="Enter"&&!Ar&&document.activeElement===document.body&&we!=="play"&&kr(we!=="paused")}});function $h(){qn.clear(),we==="play"&&sc(),rn.suspend()}window.addEventListener("blur",$h);window.addEventListener("pagehide",$h);document.addEventListener("visibilitychange",()=>{document.hidden&&$h()});function S3(i){hs+=i;const t=qn.read();for(Dt.rainGrip=he.weather.wet,t.brake&&Dt.speed>4&&!Dt.airborne&&Is.pulse("brake",Dt.speed/17);hs>=Di;){const e=Dt.distance,n=Dt.airborne,s=Dt.coins;Dt.step(Di,t),Dt.cue&&(rn.surface(Dt.cue,Dt.speed),Dt.cue!=="splash"&&Is.pulse(Dt.cue,.42+Dt.speed/26)),n!==Dt.airborne&&(Dt.airborne?(rn.lift(),Is.pulse(Dt.rampAir?"ramp":"lift")):(rn.land(Dt.landForce),Is.pulse("land",Dt.landForce)));const r=he.traffic.update(Di,Dt.distance,Dt.x,Dt.speed,Dt.elapsed);r.horn&&rn.horn(r.horn),he.stepCones(Di,Dt.distance);const a=he.roadside.objects.encounter(Dt,e),o=yd.resolve(Dt,r.contact,a);if(o&&Is.pulse(o.fatal?"fall":"tap",o.strength),o?.source==="cone"&&rn.plastic(o.speed,o.nx),o?.fatal){sc(o);break}o&&o.source!=="cone"?rn.hit(o.strength,!1,o.nx):r.escape&&r.near&&!o&&!Dt.stumble?(he.escape(r.escape),rn.escape(r.escape)):r.pass&&rn.pass(r.pass),r.near&&!o&&!Dt.stumble&&Dt.reward(r.near),Dt.coins!==s&&mh(),hs-=Di}we==="play"&&rn.world(Dt,he.traffic),we==="play"&&rn.ride(Dt.speed,Dt.phase,Dt.drive,Dt.brake,Dt.airborne),Dt.elapsed-jh>5&&mh(),xd(Dt)}function Ad(i){requestAnimationFrame(Ad);const t=we==="home";if(document.hidden||!t&&we!=="play"&&!bn&&!Fn&&!ps&&!he.film.playing){vr=is=0;return}const e=t&&!Os?Ar?12:24:ne.fps,n=1e3/e;if(Rs&&i-Rs<n-.8)return;const s=Fo?Math.min(.1,(i-Fo)/1e3):1/e;if(Fo=i,Rs=Rs&&i-Rs<n*2?Rs+n:i,Os){const r=Math.max(0,Math.min(1,(i-Os)/1870));for(hs+=s;hs>=Di;)r>.78&&Dt.step(Di,{push:r<.879,turn:0,brake:!1}),he.traffic.update(Di,Dt.distance,Dt.x,Dt.speed,Dt.elapsed),hs-=Di;he.draw(Dt,s,!1,0,0,0,r),r===1&&(Os=0,Xt("home").classList.remove("depart"),Xt("home").inert=!1,kr(!1));return}if(ps){M3(i);return}if(he.film.playing){he.playback(s,Ia,r=>rn.replay(r.strength,r.nx)),he.film.playing||(me("skip",!1),me("cinema",!1),Fn=1e-4);return}if(Fn){Fn=Math.min(1,Fn+s/.57),he.finish(Fn),Fn===1&&(Fn=0,_d(Dt,!0,Ge.bestScore,Dt.score>bd),Wi());return}if(we==="play"&&S3(s),bn>0){if(bn=Math.max(0,bn-s),he.draw(Dt,s,!1,0,1-bn/Sd),!bn){if(ne.replay&&he.film.begin()){Ia=!1,me("skip",!0);return}Fn=1e-4,me("cinema",!1)}return}if(he.draw(Dt,s,t,qn.parallax),!is||i-is>3e3){is=i,vr=0;return}if(vr++,i-is>=1e3){const r=vr*1e3/(i-is);t||he.adapt(r),ne.dev&&Be("stats",Math.round(r)+" FPS · "+he.stats()),is=i,vr=0}}he.reset();Wi();he.draw(Dt,.3,!0);window.gameReady?.();me("loading",!1);requestAnimationFrame(Ad);
