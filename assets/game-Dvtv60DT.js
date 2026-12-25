const Ni=[{level:0,from:0,debrisGap:98,trafficGap:75,speedSpread:.5,changeChance:.14,decisionTime:6.5},{level:1,from:500,debrisGap:77,trafficGap:56,speedSpread:.74,changeChance:.3,decisionTime:5.1},{level:2,from:1500,debrisGap:60,trafficGap:43,speedSpread:.94,changeChance:.46,decisionTime:3.9},{level:3,from:3e3,debrisGap:52,trafficGap:33,speedSpread:1.05,changeChance:.59,decisionTime:3.4},{level:4,from:5e3,debrisGap:46,trafficGap:30,speedSpread:1.1,changeChance:.74,decisionTime:2.8}],fe={airPerSecond:100,perfectLanding:150,rampClear:200,minEventGap:[64,54,41,35,30],workStart:198,workStep:252,workLength:76,workChance:[1,.65,.73,.86,.94],rampChance:[1,.36,.43,.49,.54],maxShift:24,doorChance:[0,.42,.54,.64,.68],doorWarning:50,doorDuration:1.34,rampLengths:[4.8,4.5,5.1],rampHeights:[.72,.81,.68],minRampSpeed:5.2,waterHold:1.22,wetGrip:.51,wetBrakes:.58,potholeDepth:[.032,.068,.128],curveSlip:[.48,.66,.81,.94,1],bumpSpeed:11};function ui(i){for(let t=Ni.length-1;t>0;--t)if(i>=Ni[t].from)return Ni[t];return Ni[0]}function de(i){if(i<=88)return 0;const t=Math.min(1,(i-88)/142);return t*t*t*(10-15*t+6*t*t)*(6.65*Math.sin((i-120)/57)+1.48*Math.sin((i-92)/27.5))}const Zu=i=>(de(i+1)-de(i-1))*.5,_d=i=>(de(i+2)-2*de(i)+de(i-2))*.25,cs=i=>-Math.atan(Zu(i));function Xr(i){const t=Math.min(1,Math.max(0,(i-Ni[2].from)/115));return 3.5-.32*t*t*(3-2*t)*Math.sin(i/112)**4}function Oi(i){return 2*Xr(i)+.5}const qr=fe.workStart,Yr=fe.workStep;let yl=0;function ja(){return yl}function Md(i){yl=i>>>0}function Ne(i,t=0){let e=Math.imul(i+169^yl,73244475)^Math.imul(t+415,668265261);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}const no=i=>Ne(i,1)<.5?-1:1,Ys=i=>qr+Yr*i+Math.floor(Ne(i,2)*fe.maxShift),Js=i=>Math.floor((i-qr)/Yr);function Ur(i){return i<0?!1:i<=1||Ne(i,3)<fe.workChance[ui(qr+i*Yr).level]}function $u(i){return i===0||i>1&&Ne(i,4)<fe.rampChance[ui(qr+i*Yr).level]}function vc(i){const t=Js(i);if(!Ur(t))return-1;const e=i-Ys(t);return e>=0&&e<=fe.workLength?no(t)===1?3:0:-1}function go(i,t){if(t!==0&&t!==3)return 1/0;const e=Math.max(0,Js(i));for(let n=e;n<=e+1;n++){if(!Ur(n)||(no(n)===1?3:0)!==t)continue;const s=Ys(n)-i;if(s>=-76)return Math.max(0,s)}return 1/0}const xo=["debris","hole","debris","cover","puddle","bump","debris","puddle","hole","cover","debris","bump","cover","hole","debris"],ch=[0,.5,-1,-.5,1,1.5,-1.5],Za=[],yd=[];let Ji=1/0,ks=-1/0,Ku=-1;function Ms(i,t,e,n,s,r,a,o){const c=Za.length,l=yd[c]??={};l.id=t,l.station=e,l.lane=n,l.type=i,l.x=de(e)+n*Xr(e),l.halfWidth=s*.5,l.halfDepth=r*.5,l.height=a,l.variant=o,l.yaw=cs(e),l.z=0,Za.push(l)}function Sd(i){Ji=Math.floor(i/128)*128-384,ks=Ji+1216,Ku=ja(),Za.length=0;for(let t=0;t<Ni.length;t++){const{from:e,debrisGap:n}=Ni[t],s=Ni[t+1]?.from??1/0;if(s<Ji||e>ks)continue;const r=Math.max(0,Math.min(.28,1-fe.minEventGap[t]/n));for(let a=Math.max(0,Math.floor((Ji-e)/n)-1);e+n*a<ks;a++){const o=a+t*33011,c=o===0?62:e+n*(a+.52+(Ne(o,8)-.5)*r);if(c<Ji||c>ks||s-c<n*.36)continue;const l=Js(c+24);if(Ur(l)&&c>=Ys(l)-24&&c<Ys(l)+fe.workLength+22)continue;const h=xo[(o+(t?Math.floor(Ne(t,42)*xo.length):0))%xo.length],u=o===0?0:ch[Math.floor(Ne(o,6)*ch.length)]+(Ne(o,18)-.5)*.105,f=Math.floor(Ne(o,7)*3);switch(h){case"debris":Ms(h,o,c,u,.1,.1,.05,o?Math.floor(Ne(o,9)*6):0);break;case"ramp":break;case"hole":Ms(h,o,c,u,.45+f*.185,.42+f*.17,fe.potholeDepth[f],f);break;case"puddle":Ms(h,o,c,u,1.5+f*.42,3.45+f*.85,.006,0);break;case"cover":Ms(h,o,c,u,.68,.64,[.005,-.038,.062][f],f);break;case"bump":{const d=Ne(o,10)<.5?-1:1,p=f===1;Ms(h,o,c,d*1.5,2.98,p?.65:2.05+f*.32,p?.067:.089+f*.012,+p);break}}}}for(let t=Math.max(0,Js(Ji)-1);qr+t*Yr<ks;t++){if(!Ur(t)||!$u(t))continue;const e=Ys(t)+30+Ne(t,11)*6,n=Math.floor(Ne(t,12)*3);Ms("ramp",-1-t,e,no(t)*(1.46+Ne(t,13)*.09),2.36,fe.rampLengths[n],fe.rampHeights[n],n)}}function ls(i){return(i<Ji+96||i>ks-288||Ku!==ja())&&Sd(i),Za}function Sl(i,t,e,n=0){const s=e-i.x,r=i.station-t;if(Math.abs(r)>i.halfDepth+1+n)return!1;const a=Math.cos(i.yaw),o=Math.sin(i.yaw),c=(s*a-r*o)/(i.halfWidth+n),l=(s*o+r*a)/(i.halfDepth+n);return i.type==="puddle"||i.type==="hole"||i.type==="cover"&&i.variant!==1?c*c+l*l<1:Math.abs(c)<=1&&Math.abs(l)<=1}function Tr(i,t,e){return .5+((t-i.station)*Math.cos(i.yaw)-(e-i.x)*Math.sin(i.yaw))/(2*i.halfDepth)}function bl(i,t){return t<0||t>1?0:i.type==="ramp"?t*i.height:i.type==="bump"?i.height*Math.sin(t*Math.PI)**2:i.type==="cover"?i.height*Math.min(1,10*t,10*(1-t)):0}function lh(i,t){if(t===1||t===2)return 1/0;for(const e of ls(i))if(!(e.type!=="bump"||e.station<i||e.station>i+72)&&(t===0&&e.lane<0||t===3&&e.lane>0))return e.station-i;return 1/0}function vo(i,t){for(const e of ls(i))if(!(Math.abs(i-e.station)>4||e.type!=="bump"||!Sl(e,i,t)))return bl(e,Tr(e,i,t));return 0}const re=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Te=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Bi=i=>5-2.55*Math.sin(i/61)+1.25*Math.cos(i/30)-.6*Math.sin(i/24),rn=i=>-2.55/61*Math.cos(i/61)-1.25/30*Math.sin(i/30)-.025*Math.cos(i/24),bd={id:"bosphorus-01",maxSpeed:25,push:5.1,drag:.0056,grip:1,brake:6.9},_o=9.81,hh=.72,uh=.31;class wl{constructor(t=bd){this.gear=t}gear;speed=0;maxSpeed=0;distance=0;x=1.75;vx=0;steer=0;drive=0;brake=0;phase=0;elapsed=0;combo=0;bestCombo=0;near=0;coins=0;bonus=0;lastPass=-10;height=0;airborne=!1;prepare=0;landing=0;landings=0;tilt=rn(0);tuck=0;sway=0;acceleration=0;edgeHit=!1;edgeVelocity=0;edgeSide=0;rubbing=0;stumble=0;stumbleSide=0;jumps=0;jumpChain=0;jumpPower=0;brace;fallSource;wet=0;inWater=!1;bump=0;kick=0;bend=0;lean=0;lift=0;rampAir=!1;flightTime=0;rampCount=0;rampPoints=0;cue;current;deck={};contactId=NaN;rampId=NaN;slipTime=0;exit=0;precise=!1;takeoffX=0;airTurn=0;notice="";detail="";noticeUntil=0;travelPoints=0;activeLine=0;cleanTime=0;recoverTime=0;recoverDuration=0;strength=0;cleared=0;cooldown=0;worldY=Bi(0);vertical=0;charge=0;impact=0;jumpHeld=!1;moving=!1;get score(){return Math.floor(this.travelPoints)+this.bonus}get air(){return this.airborne?re(this.height/.45):0}get charging(){return this.charge>0}get power(){return this.charge/hh}get canJump(){return!this.airborne&&!this.charging&&!this.cooldown&&this.stumble<.12}cancelCharge(){this.prepare=this.charge=0,this.jumpHeld=!1}notify(t,e,n=1.45){this.notice=t,this.detail=e,this.noticeUntil=this.elapsed+n}stagger(t,e){this.strength=this.stumble=t,this.stumbleSide=e,this.recoverTime=this.recoverDuration=.27+.7*t,this.speed*=1-.61*t,this.drive*=.15,this.vx=e*(.65+1.3*t),this.cancelCharge(),this.cleared=this.combo=this.jumpChain=this.cleanTime=0}clearObstacle(t){this.airborne&&!this.cleared&&(this.cleared=t?100:50)}finishJump(){if(this.rampAir){this.rampAir=!1;const e=this.speed*rn(this.distance)-this.vertical,n=Math.abs(this.x-de(this.distance)-this.takeoffX);if(this.stumble>0||e>7.7||n>1.65||this.airTurn>.72){e>7.8&&this.airTurn>.42||n>3.6?this.fallSource="landing":this.stagger(.65,this.vx>0?-1:1);return}const r=n<.55&&this.airTurn<.22&&e<7.5,a=Math.round(this.flightTime*fe.airPerSecond),o=fe.rampClear+a+(r?fe.perfectLanding:0);this.rampCount++,this.rampPoints+=o,this.jumps++,this.chain(),this.coins+=r?8:5,this.bonus+=o,this.notify((r?"KUSURSUZ İNİŞ":"RAMPA")+" +"+o,"HAVADA "+this.flightTime.toFixed(2).replace(".",",")+" sn  ·  +"+a,1.9),this.cleared=0;return}if(!this.cleared){this.jumpChain=0;return}this.jumps++,this.jumpChain++,this.chain(),this.bestCombo=Math.max(this.bestCombo,this.jumpChain);const t=Math.min(5,this.jumpChain-1)*25;this.bonus+=this.cleared+t,this.coins+=this.cleared/25,this.notify((this.cleared===100?"KUSURSUZ ZIPLAMA":"ZIPLAMA")+" +"+this.cleared,t?"KOMBO ×"+this.jumpChain+"  +"+t:"+"+this.cleared/25+" altın"),this.cleared=0}launch(t,e){this.airborne=!0,this.flightTime=this.airTurn=0,this.takeoffX=this.x-de(this.distance),this.worldY=Bi(this.distance)+this.height,this.vertical=t+this.speed*rn(this.distance),this.rampAir=!!e&&this.rampId!==e.id&&this.speed>=fe.minRampSpeed,this.rampAir&&(this.rampId=e.id),this.current=void 0}jump(t,e,n){this.cooldown=Math.max(0,this.cooldown-t),this.impact=Math.max(0,this.impact-t);const s=1-this.impact/uh;if(this.landing=this.impact>0?Math.sin(Math.PI*Math.sqrt(s)):0,n&&this.charging&&this.cancelCharge(),e&&!n&&(this.charging||!this.jumpHeld&&this.canJump))this.charge=Math.min(hh,this.charge+t),this.prepare=Te(this.prepare,.28+.72*Math.sqrt(this.power),24,t);else if(!e&&this.charging){this.jumpPower=this.power,this.cancelCharge();const r=this.current?.type==="ramp"?this.current:void 0,a=1.78+1.63*Math.sqrt(this.jumpPower);r&&Tr(r,this.distance,this.x)>.76?this.launch(this.speed*r.height/(2*r.halfDepth)+a*.65,r):this.launch(a)}this.jumpHeld=e}step(t,e){const{gear:n}=this;this.cue=void 0,this.bump=Te(this.bump,0,6,t),this.kick=Te(this.kick,0,12,t),this.wet=Math.max(0,this.wet-t/fe.waterHold),this.brace&&(this.brace.amount=Math.max(0,this.brace.amount-t*1.7),this.brace.amount||(this.brace=void 0)),this.elapsed+=t,this.cleanTime+=t,this.recoverTime=Math.max(0,this.recoverTime-t),this.stumble=this.recoverTime?this.strength*Math.sin(Math.PI*.5*this.recoverTime/this.recoverDuration):0,this.jump(t,!!e.jump,e.brake),this.rubbing*e.turn<.28&&(this.rubbing=0);const s=this.speed/n.maxSpeed,r=!this.airborne&&!this.charge&&!this.rubbing,a=re(e.turn,-1,1)*re(this.speed/2)*(1-.81*this.stumble);this.steer=Te(this.steer,a,this.airborne?3:14-5*s,t);const o=+(!this.airborne&&e.brake);this.brake=Te(this.brake,o,o?9:12,t),this.drive=Te(this.drive,+(e.push&&r&&!e.brake)*(1-this.landing*.68)*(1-this.stumble),r?8:17,t),this.tuck=Te(this.tuck,re(-this.tilt*14)*re(this.speed/14)*(1-this.brake),4,t);const c=.61+.7*Math.sqrt(s)+.48*Math.max(0,this.tilt);this.phase=(this.phase+Math.PI*2*c*this.drive*t)%(2*Math.PI),(e.push||this.speed>0)&&(this.moving=!0);const l=1/Math.sqrt(1+this.tilt*this.tilt),h=_o*l,u=1-.33*Math.cos(2*(this.phase-.24)),f=n.push*this.drive*u*re(1-.79*s*s)*(1-.15*Math.abs(this.steer)),d=n.drag*this.speed*this.speed*(1-.17*this.tuck),p=.028*h+.39*this.steer*this.steer,y=n.brake*l*this.brake*(.81+.19*re(this.speed/6))*(1-this.wet*(1-fe.wetBrakes)),g=this.airborne?-d:((this.rubbing?-6.4:f*(1-this.brake))-h*this.tilt-y-p)*l-d,m=this.speed;this.speed=this.moving?re(m+t*g,0,n.maxSpeed):0,this.speed===0&&(e.brake||this.rubbing)&&(this.moving=!1),this.acceleration=Te(this.acceleration,(this.speed-m)/t,8,t);const v=1-this.wet*(1-fe.wetGrip),x=_d(this.distance)*this.speed*this.speed;this.bend=Te(this.bend,x,6,t),this.lean=re(this.steer+this.bend*.24,-1,1);const _=-Math.sign(this.bend)*Math.max(0,Math.abs(this.bend)-.63*v)*fe.curveSlip[ui(this.distance).level],w=this.steer*n.grip*(3.94+s*1.22)*re(this.speed/3)+_,T=this.airborne?.45:(10.8-4.7*s)*v*v,R=(this.airborne?1.1:(23-9*s)*v)*t;this.vx+=re((w-this.vx)*T*t,-R,R),this.speed===0&&!this.airborne&&(this.vx=Te(this.vx,0,14,t));const M=(.153-.096*s)*this.drive*(1-.54*Math.abs(this.steer))*Math.cos(this.phase-.09),b=Te(this.sway,this.airborne?this.sway:M,20,t);this.x+=this.vx*t+b-this.sway,this.sway=b;const N=t*(m+this.speed)*.5,A=this.distance;this.distance+=N,this.x+=de(this.distance)-de(A),this.brace&&(this.brace.box.z+=N+(this.brace.box.vz??0)*t,this.brace.box.x+=(this.brace.box.vx??0)*t),this.activeLine=Te(this.activeLine,re(Math.abs(this.vx)/2.2),1.6,t),this.travelPoints+=N*(.24+.42*this.activeLine+.34*re(this.combo/3))*(1-this.stumble),this.tilt=rn(this.distance),this.terrain(A,t),this.airborne?(this.flightTime+=t,this.airTurn+=Math.abs(e.turn)*t,this.worldY+=this.vertical*t-.5*_o*t*t,this.vertical-=_o*t,this.height=this.worldY-Bi(this.distance),this.height<=this.lift&&(this.height=this.lift,this.airborne=!1,this.impact=uh,this.cooldown=.43,this.landings++,this.finishJump())):this.height=this.lift;const I=de(this.distance),D=Oi(this.distance)-.32;this.edgeHit=Math.abs(this.x-I)>=D,this.edgeHit&&(this.edgeSide=Math.sign(this.x-I),this.edgeVelocity=this.vx,this.x=I+this.edgeSide*D,this.vx=0),this.maxSpeed=Math.max(this.speed,this.maxSpeed),this.elapsed-this.lastPass>4&&(this.combo=0)}terrain(t,e){this.lift=0,this.inWater=!1,this.exit&&(this.airborne?this.distance>=this.exit&&(this.clearObstacle(this.precise),this.exit=0):this.exit=0);const n=this.current;this.current=void 0;for(const s of ls(this.distance)){if(s.type==="debris"||Math.abs(this.distance-s.station)>5||!Sl(s,this.distance,this.x))continue;const r=Tr(s,this.distance,this.x),a=bl(s,r);if(this.airborne){this.lift=a,(s.type==="hole"||s.type==="bump"||s.type==="cover"&&s.variant!==0)&&t<s.station&&this.distance>=s.station&&this.height>Math.max(a,0)+.04&&(this.precise=this.height>.34&&Math.abs(this.x-s.x)<s.halfWidth*.62,this.exit=s.station+s.halfDepth+.08);break}this.lift=a;const o=this.contactId!==s.id;this.contactId=s.id,s.type==="ramp"?(this.current=n?.id===s.id?n:Object.assign(this.deck,s),this.tilt+=s.height/(2*s.halfDepth)):s.type==="puddle"?(this.wet=1,this.inWater=!0,o&&(this.cue="splash"),this.slipTime+=Math.abs(this.steer)*e,this.speed>16&&this.slipTime>.11&&!this.stumble&&(this.stagger(.43,Math.sign(this.vx)||1),this.slipTime=0)):s.type==="bump"?(o&&(this.cue="bump",this.kick=re(this.speed/24)),this.bump=re(a/s.height)*.77,this.speed>fe.bumpSpeed&&r>.32&&r<.75&&(this.height=a,this.cancelCharge(),this.launch(.55+.085*(this.speed-fe.bumpSpeed)),Math.abs(this.steer)>.65&&this.speed>16&&this.stagger(.47,Math.sign(this.steer)))):s.type==="cover"&&o?(this.cue="metal",this.kick=s.variant?.62:.22,this.bump=s.variant?.46:.18,s.variant&&this.speed>9&&this.stagger(.22+.12*s.variant,Math.sign(this.steer)||1)):s.type==="hole"&&(this.lift=-s.height*.68*Math.sin(Math.PI*r),o&&(this.cue="hole",this.kick=.33+.33*s.variant,this.bump=this.kick,s.variant===2&&this.speed>=15.5?this.fallSource="hole":s.variant>0?this.stagger(.26+.17*s.variant,this.x>s.x?1:-1):this.speed*=.94));break}if(this.inWater||(this.slipTime=0),!this.airborne&&n?.type==="ramp"&&this.current!==n){const s=Tr(n,this.distance,this.x)>.97,r=s?this.speed*n.height/(2*n.halfDepth):0;this.height>.025&&(this.cancelCharge(),this.launch(r,s?n:void 0))}}chain(){this.combo++,this.lastPass=this.elapsed,this.bestCombo=Math.max(this.bestCombo,this.combo)}reward(t){let e=0;const n=this.cleanTime>2&&Math.abs(this.vx)>1.25&&this.speed>11;for(let s=0;s<t;++s){this.near++,this.chain();const r=Math.min(10,this.combo)*(this.speed>15?5:3);e+=r,this.bonus+=r*10}return n&&(this.bonus+=35),this.notify("YAKIN GEÇİŞ ×"+this.combo+(n?" +35":""),"+"+e+" altın"),this.coins+=e,e}}const fh=(i,t)=>de(i)+(t-1.5)*Xr(i),gi=[{type:"sedan",width:1.84,length:4.58,height:1.46,wheel:.32,pace:1},{type:"suv",width:1.96,length:4.78,height:1.76,wheel:.37,pace:.96},{type:"van",width:2.08,length:5.72,height:2.45,wheel:.38,pace:.87},{type:"truck",width:2.42,length:8.38,height:3.58,wheel:.47,pace:.77}],wd={side:.42,end:.6},Ed={side:.33,end:.43},_c=i=>Math.abs(i)<5?wd:Ed,Xi={calm:{pace:.94,headway:1.2,decision:1.35,changes:.52,signal:1.52,turn:3.7,horn:.23,flash:.26,patience:4.2},normal:{pace:1,headway:1,decision:1,changes:1,signal:1.26,turn:3.2,horn:.5,flash:.57,patience:3.1},fast:{pace:1.21,headway:.92,decision:.86,changes:1.12,signal:1.08,turn:2.8,horn:.87,flash:.89,patience:1.9},weaver:{pace:1.09,headway:.96,decision:.67,changes:1.65,signal:1.05,turn:2.9,horn:.73,flash:.74,patience:2.3},slow:{pace:.79,headway:1.14,decision:1.53,changes:.38,signal:1.61,turn:3.9,horn:.18,flash:.12,patience:5.6}},Mo=[15001059,3293784,11120818,4348780,14606300,8134693,4211783,14209477,8421239,1975598,4280652,12482612],yo=[13.4,11.7,10.6,9.5],ys=252,So=-45,Ju=44;function dh(i){const t=vc(i);return t<0?0:1<<t}function ea(i){return dh(i-6)|dh(i+34)}class Td{id=0;driver="normal";active=!1;kind=0;color=0;lane=0;target=0;turn=0;turnLength=0;indicator=0;signalTime=0;advance=0;decision=0;impeded=!1;phase=0;widthScale=1;bias=0;wander=0;frequency=0;headway=1;x=0;vx=0;ahead=0;yaw=0;speed=0;cruise=0;nextSpeed=0;brakeLight=0;bumpUntil=-1/0;inPath=!1;wait=0;cooldown=0;highBeam=0;clearance=1/0;passState="behind";soundDelay=0;box={id:0,x:0,z:0,halfWidth:0,halfDepth:0,height:0,yaw:0,speed:0,vx:0,vz:0};writeBox(){const t=this.box;return t.id=this.id,t.x=this.x,t.z=-this.ahead,t.halfWidth=this.width/2,t.halfDepth=this.halfLength,t.height=gi[this.kind].height,t.yaw=this.yaw,t.speed=this.speed,t.vx=this.vx,t.vz=-this.speed,t}get halfLength(){return gi[this.kind].length*.5}get width(){return gi[this.kind].width*this.widthScale}get mask(){return 1<<this.lane|1<<this.target}get braking(){return this.brakeLight>0}get headlights(){return this.highBeam>.34||this.highBeam>0&&this.highBeam<.18}get flashing(){return this.indicator&&this.signalTime%.7<.39?this.indicator:0}occupies(t){return this.lane===t||this.target===t}position(t){const e=this.turn*this.turn*(3-2*this.turn),n=Xr(t),s=this.bias+this.wander*(.76*Math.sin(this.phase)+.24*Math.sin(this.phase*1.91)),r=s+.43*li((t-110)/210,0,1)*s*(1-s*s),a=(n-this.width)*.5-.2;return de(t)+n*(this.lane-1.5+e*(this.target-this.lane))+a*r}}const li=(i,t,e)=>Math.min(e,Math.max(t,i)),ph=i=>3.2+1.12*i;class Ad{cars=Array.from({length:Ju},()=>new Td);distance=0;playerX=1.75;seed=1;lastId=0;refill=0;hornLock=0;flashLock=0;gaps=[0,0,0,0];writeBoxes(t){let e=0;for(const n of this.cars)n.active&&(t[e++]=n.writeBox());return t.length=e,t}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}spacing(t){const e=ui(t),n=e.level===4?1+.16*Math.sin(t/109):1;return Math.max(25,e.trafficGap*n*(.79+.42*this.random()))}spawn(t,e,n,s){const r=this.distance+e;if(go(r,t)<58||vc(r-6)===t)return;let a=ea(r)|1<<t;for(const p of this.cars)if(!(!p.active||Math.abs(p.ahead-e)>16)&&(a|=p.mask,a===15||Math.abs(p.ahead-e)<3))return;const o=this.cars.find(p=>!p.active);if(!o)return;const c=this.random();o.kind=n??(c<.48?0:c<.78||t===0?1:c<.94||t===1?2:3),o.color=s??(o.kind===2&&this.random()<.7?Mo[0]:Mo[Math.floor(this.random()*Mo.length)]),o.active=!0,o.id=++this.lastId,o.lane=o.target=t,o.ahead=e;const l=ui(r),h=this.random();o.driver=h<.21?"calm":h<.6?"normal":h<.78&&o.kind<2?"fast":h<.91&&o.kind<2?"weaver":"slow";const u=Xi[o.driver],f=(yo[t]+this.random()*2.7-1.35)*gi[o.kind].pace*u.pace;o.cruise=li(11.5+(f-11.5)*l.speedSpread,6.2,18),o.speed=o.nextSpeed=o.cruise,o.decision=(.6+this.random())*u.decision*l.decisionTime,o.phase=this.random()*Math.PI*2,o.widthScale=.95+this.random()*.1;const d=this.random()*2-1;o.bias=Math.sign(d)*(.12+Math.abs(d)*.44),o.wander=.31+this.random()*.13,o.frequency=.038+this.random()*.046,o.headway=u.headway*(.96+this.random()*.08),o.turn=o.indicator=o.signalTime=o.advance=o.soundDelay=0,o.x=o.position(r),o.yaw=-Math.atan(o.position(r+1)-o.x),o.vx=-Math.tan(o.yaw)*o.speed,o.passState=e>o.halfLength+.5?"ahead":"behind",o.impeded=o.inPath=!1,o.brakeLight=o.wait=o.cooldown=o.highBeam=0,o.bumpUntil=-1/0,o.clearance=1/0}reset(){for(const t of this.cars)t.active=!1;this.seed=1794,this.distance=this.refill=this.hornLock=this.flashLock=0,this.playerX=1.75,this.spawn(1,12,0,14934749),this.spawn(3,18,1,3953516),this.spawn(0,27,0,14128678),this.spawn(3,68,2,15133419),this.spawn(1,95,1,4475216),this.spawn(2,81,0,11611445),this.spawn(0,118,0,2507860),this.spawn(3,144,3,14343385);for(let t=0;t<4;t++){let e=[118,95,81,144][t];for(;(e+=this.spacing(e))<ys;)this.spawn(t,e);this.gaps[t]=this.spacing(ys),this.spawn(t,[-40,-33,-26,-45][t])}}canMerge(t,e,n,s,r){if(e<0||e>3||go(n,e)<112||vc(n-6)===e)return!1;const o=t.lane!==t.target?0:Xi[t.driver].signal+.25,c=t.ahead>0?s-t.speed:t.speed-s,l=Math.abs(t.ahead)-t.halfLength;if(l<10||Math.abs(this.playerX-fh(this.distance,e))<2.33&&l<9+(o+1.35)*Math.max(0,c))return!1;const h=o+Xi[t.driver].turn*.5;let u=t.mask|1<<e|ea(n),f=t.mask|1<<e|ea(n+t.speed*h);const d=r?.64:.87-ui(this.distance).level*.055;for(const p of this.cars){if(!p.active||p===t)continue;const y=p.ahead-t.ahead;if(Math.abs(y)<11&&(u|=p.mask),Math.abs(y+(p.speed-t.speed)*h)<11&&(f|=p.mask),u===15||f===15)return!1;if(!p.occupies(e))continue;const g=Math.abs(p.ahead-t.ahead)-p.halfLength-t.halfLength,m=p.ahead>t.ahead?t.speed-p.speed:p.speed-t.speed;if(g<Math.max(6.5,d*ph(Math.max(t.speed,p.speed)))+Math.max(0,m)*(o+1.65))return!1}return!0}chooseLane(t,e,n,s,r,a){const o=s<95;if(t.target!==t.lane||Math.abs(t.ahead)<16||t.decision>0)return;const c=Xi[t.driver];if(t.decision=o?.35:(.68+this.random()*.64)*a.decisionTime*c.decision,!o&&(t.speed<3||!r&&this.random()>a.changeChance*c.changes))return;let l=o?t.lane===0?1:-1:r||this.random()<.36?-1:1;if(!this.canMerge(t,t.lane+l,e,n,o)){if(o||!this.canMerge(t,t.lane-l,e,n,!1))return;l=-l}t.target+=l,t.advance=c.signal+this.random()*.25,t.signalTime=0,t.indicator=l;const h=c.turn+(t.kind>=2?.57:0)+this.random()*.35,u=s-t.halfLength-4-t.advance*(t.speed+1.5);t.turnLength=li(t.speed*h,20,Math.max(20,u))}respond(t,e,n,s,r,a){const o=Xi[t.driver],c=Math.abs(r)<t.width*.5+.31;if(c&&!t.inPath&&s<5.5&&n>2&&t.cooldown<=0&&this.hornLock<=0&&Ne(t.id,31)<o.horn&&(a.horn={kind:t.kind,pan:li(-r/(1.2+s*.3),-1,1),gain:li(1-s/10,.4,1),relative:t.speed-n},this.hornLock=3,t.cooldown=10),t.inPath=c,!c||n>t.cruise-2.2||this.distance<3){t.wait=0;return}const l=t.wait;t.wait+=e,l<o.patience&&t.wait>=o.patience&&t.cooldown<=0&&this.flashLock<=0&&Ne(t.id,32)<o.flash&&(t.highBeam=.52,t.cooldown=13,this.flashLock=5,a.flash=!0)}plan(t,e,n,s,r){const a=this.distance+t.ahead,o=go(a,t.lane);t.highBeam=Math.max(0,t.highBeam-e),t.cooldown=Math.max(0,t.cooldown-e),t.advance>0&&t.advance<=e&&!this.canMerge(t,t.target,a,n,o<95)&&(t.target=t.lane,t.advance=t.indicator=t.signalTime=0,t.decision=1);let c=1/0,l=t.cruise,h=t.mask|ea(a),u=1/0;for(const b of this.cars){if(!b.active||b.ahead<=t.ahead)continue;const N=b.ahead-t.ahead-t.halfLength-b.halfLength;N<10+Math.max(0,t.speed-b.speed)*2&&(h|=b.mask,u=Math.min(u,b.speed+(N-5.5)*.64)),b.mask&t.mask&&N<c&&(c=N,l=b.speed)}const f=_c(t.speed-n),d=-t.ahead-t.halfLength-f.end;if(d>=0&&d<Math.min(c,36)){const b=this.playerX-t.position(this.distance);(Math.abs(b)<t.width*.5+.84||Math.abs(this.playerX-fh(this.distance,t.target))<t.width*.5+.86)&&(c=d,l=n),d<19?this.respond(t,e,n,d,b,r):(t.inPath=!1,t.wait=0)}else t.inPath=!1,t.wait=0;t.decision-=e,o<95&&t.lane===t.target&&(t.indicator===0&&(t.decision=0),t.indicator=t.lane===0?1:-1);const p=ph(t.speed)*t.headway,y=t.cruise*(1+.036*Math.sin(t.phase*.61)),g=c<p+9&&l<y-.7;g&&!t.impeded&&s.level>=1&&(t.decision=0),t.impeded=g,this.chooseLane(t,a,n,o,g,s);const m=o-24-t.halfLength;t.lane===t.target&&m<c&&(c=m,l=0);const v=h===15?Math.max(0,u):1/0;let x=lh(a,t.lane);t.target!==t.lane&&(x=Math.min(x,lh(a,t.target))),x<5&&(t.bumpUntil=a+x+t.halfLength+1.5);const _=5.8+3*(Xi[t.driver].pace-1),w=a<=t.bumpUntil?_:Math.sqrt(_*_+5.5*Math.max(0,x-t.halfLength-4)),T=Math.min(y,v,w,Math.max(0,l+(c-p)*.64)),R=li((T-t.speed)*1.6,-5.4,gi[t.kind].pace*2.1);t.nextSpeed=Math.min(t.speed+e*R,l+Math.max(0,c-.35)/e);const M=(t.speed-t.nextSpeed)/e;t.brakeLight=t.nextSpeed<.2&&c<7?.73:li((M-.28)/2.4,0,1)}replenish(t){const e=Math.min(36,ui(this.distance).trafficGap*.83);for(let n=0;n<4;n++){let s=0,r=0;for(const a of this.cars)!a.active||!a.occupies(n)||(s=Math.max(a.ahead,s),r=Math.min(a.ahead,r));t>yo[n]*.68&&ys-s>this.gaps[n]&&(this.spawn(n,ys),this.gaps[n]=this.spacing(this.distance+ys)),t<yo[n]+1&&r-So>e&&this.spawn(n,So)}}update(t,e,n,s,r){const a={crash:!1,near:0,pass:0};if(t<=0)return a;this.hornLock=Math.max(0,this.hornLock-t),this.flashLock=Math.max(0,this.flashLock-t);const o=e-this.distance,c=ui(e);this.playerX=n;for(const l of this.cars)l.active&&this.plan(l,t,s,c,a);this.distance=e;for(const l of this.cars){if(!l.active)continue;const h=l.ahead;if(l.speed=l.nextSpeed,l.ahead+=l.speed*t-o,l.ahead>ys+6||l.ahead<So-1){l.active=!1;continue}l.advance>0?l.advance-=t:l.target!==l.lane&&(l.turn=Math.min(1,l.turn+l.speed*t/l.turnLength),l.turn>=1&&(l.lane=l.target,l.turn=l.indicator=l.signalTime=0,l.decision=Math.max(l.decision,1.6*Xi[l.driver].decision)));const u=l.x;if(l.phase+=l.speed*t*l.frequency,l.x=l.position(e+l.ahead),l.vx=(l.x-u)/t,l.speed>.03&&(l.yaw=-Math.atan2(l.x-u,l.speed*t)),l.indicator!==0&&(l.signalTime+=t),l.soundDelay-=t,Math.abs(l.ahead)>l.halfLength+2)continue;const f=n-l.x,d=Math.cos(l.yaw),p=Math.sin(l.yaw),y=_c(s-l.speed),g=Math.abs(f*d-l.ahead*p)-l.width/2-y.side;if(Math.abs(f*p+l.ahead*d)<l.halfLength+y.end&&(g<0&&!a.contact&&(a.crash=!0,a.contact={...l.writeBox()}),l.clearance=Math.min(l.clearance,g)),h>0!=l.ahead>0&&l.soundDelay<=0){const v=li(1-g/4.2,0,1)*li(Math.abs(l.speed-s)/10,0,1);v>Math.abs(a.pass)&&(a.pass=f>0?-v:v),l.soundDelay=3}const m=l.halfLength+.67;l.ahead>m?(l.passState==="behind"&&(l.passState="ahead"),l.clearance=1/0):l.passState==="ahead"&&h>=-m&&l.ahead<-m&&(s>7&&s>l.speed+1.2&&l.clearance>0&&l.clearance<.52&&a.near++,l.passState="completed")}return this.refill-=t,this.refill<=0&&(this.refill=.32,this.replenish(s)),a}}const Cd={cone:.056,branch:.045,bottle:.038,can:.03,rock:.043,bark:.048,asphalt:.037};function bo(i,t,e,n,s=0,r=0){const a=(t==="curb"?i.edgeVelocity:i.vx)+Qu(i),o=i.speed,c=o-r,l=Math.max(0,n*c-e*(a-s)),h=l/Math.max(.01,Math.hypot(c,a-s));let u;t==="curb"?u=.019*o+(.057+.0042*o)*Math.abs(i.edgeVelocity):t==="vehicle"||t==="parked"||t==="door"?(u=.016*o+.008*Math.abs(c)+l*(.067+.018*h),(o<7.8||Math.abs(c)<3.2&&l<3.2)&&(u=Math.min(.49,u)),i.distance<120&&o<13&&(u*=.81),n<-.7&&(u*=.73)):u=.04+o*(Cd[t]??.038)+Math.abs(a)*.021;const f=.86-.09*h+.047*Math.cos(i.phase*2)-.11*i.stumble;return{source:t,nx:e,nz:n,strength:re(u,.19,1),fatal:u>=f,vx:a,speed:o}}const Qu=i=>Zu(i.distance)*i.speed;class tf{key="";until=0;curbUntil=0;resolve(t,e,n){let s;if(t.fallSource)return{source:t.fallSource,nx:-Math.sign(t.vx)*.24,nz:.97,strength:.9,fatal:!0,vx:t.vx+Qu(t),speed:t.speed};if(e||n?.type==="parked"||n?.type==="door"){const a=e??n,o=n?.type==="door"&&!e,c=Math.cos(a.yaw),l=Math.sin(a.yaw),h=t.x-a.x,u=e?-e.z:n.station-t.distance,f=h*c-u*l,d=h*l+u*c,p=_c(t.speed-(e?.speed??0)),y=a.halfWidth+(e?p.side:o?.25:.42)-Math.abs(f),g=a.halfDepth+(e?p.end:o?.21:.6)-Math.abs(d),m=y<g,v=m?Math.sign(f)*c:Math.sign(d)*l,x=m?-Math.sign(f)*l:Math.sign(d)*c;s=bo(t,e?"vehicle":o?"door":"parked",v,x,e?.vx,e?.speed);const _=e?"car"+e.id:o?"door":"parked"+n.station,w=_!==this.key||t.elapsed>=this.until;if(w&&s.fatal)return s;if(m&&Math.abs(v)>.58?(t.x+=v*(Math.max(0,y)+.042),t.vx*v<0&&(t.vx=0)):x>0&&(t.speed=Math.min(t.speed,Math.max(0,(e?.speed??0)-.35)),t.distance=Math.max(0,t.distance-Math.min(.15,Math.max(0,m?y:g)))),!w)return;this.key=_,this.until=t.elapsed+.68,m||(t.x+=(h<0?-1:1)*.052),!o&&x>-.52&&!t.airborne&&(t.brace={amount:1,box:{x:a.x,z:e?e.z:t.distance-n.station,yaw:a.yaw,halfDepth:a.halfDepth,halfWidth:a.halfWidth,height:a.height,vx:e?.vx??0,vz:-(e?.speed??0)}})}else if(t.edgeHit){if(t.rubbing||t.elapsed<this.curbUntil){t.speed*=.992;return}if(s=bo(t,"curb",-t.edgeSide,0),s.fatal)return s;t.x-=t.edgeSide*.135,t.rubbing=t.edgeSide,this.curbUntil=t.elapsed+.53}else if(n){const a=re((t.x-n.x)*2,-.62,.62);if(s=bo(t,n.type,a,Math.sqrt(1-a*a)),s.fatal)return s}else return;const r=Math.abs(s.nx)>.3?Math.sign(s.nx):t.x<(e?.x??n?.x??t.x)?-1:1;return t.stagger(s.strength,r),s}}const ef="traffic-skater.profile.v1";function Rd(){const i={settings:{control:"touch",sensitivity:100,deadZone:3,calibration:0,quality:"medium",fps:60,sound:!0,camera:"tps",dev:!1,shake:!0,dynamicFov:!0},coins:0,record:0,topSpeed:0,bestScore:0,inventory:{equipped:"bosphorus-01",skates:{"bosphorus-01":{}},outfit:"sunset",character:"01"}};try{const t=JSON.parse(localStorage.getItem(ef)||"{}");return{...i,...t,settings:{...i.settings,...t.settings}}}catch{return i}}function jr(i){try{localStorage.setItem(ef,JSON.stringify(i))}catch{console.warn("Kayıt için depolama alanı kullanılamıyor.")}}const El="183",Pd=0,mh=1,Ld=2,Ar=1,Id=2,yr=3,zi=0,fn=1,on=2,xi=0,js=1,Mc=2,gh=3,xh=4,Dd=5,es=100,Ud=101,Nd=102,Fd=103,Od=104,Bd=200,zd=201,kd=202,Vd=203,yc=204,Sc=205,Gd=206,Hd=207,Wd=208,Xd=209,qd=210,Yd=211,jd=212,Zd=213,$d=214,bc=0,wc=1,Ec=2,Qs=3,Tc=4,Ac=5,Cc=6,Rc=7,io=0,Kd=1,Jd=2,$n=0,nf=1,sf=2,rf=3,af=4,of=5,cf=6,lf=7,vh="attached",Qd="detached",hf=300,hs=301,tr=302,wo=303,Eo=304,so=306,us=1e3,pi=1001,$a=1002,Ve=1003,t0=1004,na=1005,Pe=1006,To=1007,mi=1008,xn=1009,uf=1010,ff=1011,Nr=1012,Tl=1013,Jn=1014,Tn=1015,Mi=1016,Al=1017,Cl=1018,Fr=1020,df=35902,pf=35899,mf=1021,gf=1022,An=1023,yi=1026,rs=1027,ro=1028,Rl=1029,er=1030,Pl=1031,Ll=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Pc=35840,Lc=35841,Ic=35842,Dc=35843,Uc=36196,Nc=37492,Fc=37496,Oc=37488,Bc=37489,zc=37490,kc=37491,Vc=37808,Gc=37809,Hc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,jc=37815,Zc=37816,$c=37817,Kc=37818,Jc=37819,Qc=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,al=36285,ol=36286,e0=3200,ao=0,n0=1,Ui="",sn="srgb",nr="srgb-linear",Ka="linear",ce="srgb",Ss=7680,_h=519,i0=512,s0=513,r0=514,Il=515,a0=516,o0=517,Dl=518,c0=519,Mh=35044,jn=35048,yh="300 es",Zn=2e3,Or=2001;function l0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h0(){const i=Br("canvas");return i.style.display="block",i}const Sh={};function bh(...i){const t="THREE."+i.shift();console.log(t,...i)}function xf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=xf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=xf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ja(...i){const t=i.join(" ");t in Sh||(Sh[t]=!0,kt(...i))}function u0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const f0={[bc]:wc,[Ec]:Cc,[Tc]:Rc,[Qs]:Ac,[wc]:bc,[Cc]:Ec,[Rc]:Tc,[Ac]:Qs};class or{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wh=1234567;const Cr=Math.PI/180,zr=180/Math.PI;function Gi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Ul(i,t){return(i%t+t)%t}function d0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function p0(i,t,e){return i!==t?(e-i)/(t-i):0}function Rr(i,t,e){return(1-e)*i+e*t}function m0(i,t,e,n){return Rr(i,t,1-Math.exp(-e*n))}function g0(i,t=1){return t-Math.abs(Ul(i,t*2)-t)}function x0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function v0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function M0(i,t){return i+Math.random()*(t-i)}function y0(i){return i*(.5-Math.random())}function S0(i){i!==void 0&&(wh=i);let t=wh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function b0(i){return i*Cr}function w0(i){return i*zr}function E0(i){return(i&i-1)===0&&i!==0}function T0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function A0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function C0(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*h,o*l);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hn={DEG2RAD:Cr,RAD2DEG:zr,generateUUID:Gi,clamp:Jt,euclideanModulo:Ul,mapLinear:d0,inverseLerp:p0,lerp:Rr,damp:m0,pingpong:g0,smoothstep:x0,smootherstep:v0,randInt:_0,randFloat:M0,randFloatSpread:y0,seededRandom:S0,degToRad:b0,radToDeg:w0,isPowerOfTwo:E0,ceilPowerOfTwo:T0,floorPowerOfTwo:A0,setQuaternionFromProperEuler:C0,normalize:tn,denormalize:Vs};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _n{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||c!==f||l!==d||h!==p){let g=c*f+l*d+h*p+u*y;g<0&&(f=-f,d=-d,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),x=Math.sin(v);m=Math.sin(m*v)/x,o=Math.sin(o*v)/x,c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+y*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+y*o;const v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ao.copy(this).projectOnVector(t),this.sub(Ao)}reflect(t){return this.sub(Ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ao=new L,Eh=new _n;class Yt{constructor(t,e,n,s,r,a,o,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],y=s[0],g=s[3],m=s[6],v=s[1],x=s[4],_=s[7],w=s[2],T=s[5],R=s[8];return r[0]=a*y+o*v+c*w,r[3]=a*g+o*x+c*T,r[6]=a*m+o*_+c*R,r[1]=l*y+h*v+u*w,r[4]=l*g+h*x+u*T,r[7]=l*m+h*_+u*R,r[2]=f*y+d*v+p*w,r[5]=f*g+d*x+p*T,r[8]=f*m+d*_+p*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/p;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Co.makeScale(t,e)),this}rotate(t){return this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Co=new Yt,Th=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){const i={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ja("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ja("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nr]:{primaries:t,whitePoint:n,transfer:Ka,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}const ie=R0();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bs;class P0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=Br("canvas")),bs.width=t.width,bs.height=t.height;const s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let L0=0;class Nl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?P0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}let I0=0;const Po=new L;class Ge extends or{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=pi,s=pi,r=Pe,a=mi,o=An,c=xn,l=Ge.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Gi(),this.name="",this.source=new Nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=hf;Ge.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,s=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],y=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(d+1)/2,w=(m+1)/2,T=(h+f)/4,R=(u+y)/4,M=(p+g)/4;return x>_&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=R/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-y)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class D0 extends or{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},r=new Ge(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Nl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends D0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vf extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class U0 extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kt{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,p,y,g){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,y,g)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,y,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,p=o*h,y=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-y*l,e[9]=-o*c,e[2]=y-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,y=l*u;e[0]=f+y*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=y+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,y=l*u;e[0]=f-y*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,p=o*h,y=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,p=o*c,y=o*l;e[0]=c*h,e[4]=y-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-y*u}else if(t.order==="XZY"){const f=a*c,d=a*l,p=o*c,y=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N0,t,F0)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ei.crossVectors(n,pn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ei.crossVectors(n,pn)),Ei.normalize(),ia.crossVectors(pn,Ei),s[0]=Ei.x,s[4]=ia.x,s[8]=pn.x,s[1]=Ei.y,s[5]=ia.y,s[9]=pn.y,s[2]=Ei.z,s[6]=ia.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],y=n[6],g=n[10],m=n[14],v=n[3],x=n[7],_=n[11],w=n[15],T=s[0],R=s[4],M=s[8],b=s[12],N=s[1],A=s[5],I=s[9],D=s[13],U=s[2],B=s[6],k=s[10],V=s[14],Q=s[3],$=s[7],ot=s[11],st=s[15];return r[0]=a*T+o*N+c*U+l*Q,r[4]=a*R+o*A+c*B+l*$,r[8]=a*M+o*I+c*k+l*ot,r[12]=a*b+o*D+c*V+l*st,r[1]=h*T+u*N+f*U+d*Q,r[5]=h*R+u*A+f*B+d*$,r[9]=h*M+u*I+f*k+d*ot,r[13]=h*b+u*D+f*V+d*st,r[2]=p*T+y*N+g*U+m*Q,r[6]=p*R+y*A+g*B+m*$,r[10]=p*M+y*I+g*k+m*ot,r[14]=p*b+y*D+g*V+m*st,r[3]=v*T+x*N+_*U+w*Q,r[7]=v*R+x*A+_*B+w*$,r[11]=v*M+x*I+_*k+w*ot,r[15]=v*b+x*D+_*V+w*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],y=t[7],g=t[11],m=t[15],v=c*d-l*f,x=o*d-l*u,_=o*f-c*u,w=a*d-l*h,T=a*f-c*h,R=a*u-o*h;return e*(y*v-g*x+m*_)-n*(p*v-g*w+m*T)+s*(p*x-y*w+m*R)-r*(p*_-y*T+g*R)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],y=t[13],g=t[14],m=t[15],v=e*o-n*a,x=e*c-s*a,_=e*l-r*a,w=n*c-s*o,T=n*l-r*o,R=s*l-r*c,M=h*y-u*p,b=h*g-f*p,N=h*m-d*p,A=u*g-f*y,I=u*m-d*y,D=f*m-d*g,U=v*D-x*I+_*A+w*N-T*b+R*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/U;return t[0]=(o*D-c*I+l*A)*B,t[1]=(s*I-n*D-r*A)*B,t[2]=(y*R-g*T+m*w)*B,t[3]=(f*T-u*R-d*w)*B,t[4]=(c*N-a*D-l*b)*B,t[5]=(e*D-s*N+r*b)*B,t[6]=(g*_-p*R-m*x)*B,t[7]=(h*R-f*_+d*x)*B,t[8]=(a*I-o*N+l*M)*B,t[9]=(n*N-e*I-r*M)*B,t[10]=(p*T-y*_+m*v)*B,t[11]=(u*_-h*T-d*v)*B,t[12]=(o*b-a*A-c*M)*B,t[13]=(e*A-n*b+s*M)*B,t[14]=(y*x-p*w-g*v)*B,t[15]=(h*w-u*x+f*v)*B,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,y=a*h,g=a*u,m=o*u,v=c*l,x=c*h,_=c*u,w=n.x,T=n.y,R=n.z;return s[0]=(1-(y+m))*w,s[1]=(d+_)*w,s[2]=(p-x)*w,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+m))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(p+x)*R,s[9]=(g-v)*R,s[10]=(1-(f+y))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ws.set(s[0],s[1],s[2]).length();const o=ws.set(s[4],s[5],s[6]).length(),c=ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);const l=1/a,h=1/o,u=1/c;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Zn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,y;if(c)p=r/(a-r),y=a*r/(a-r);else if(o===Zn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Or)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,y;if(c)p=1/(a-r),y=a/(a-r);else if(o===Zn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Or)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ws=new L,Ln=new Kt,N0=new L(0,0,0),F0=new L(1,1,1),Ei=new L,ia=new L,pn=new L,Ch=new Kt,Rh=new _n;class Rn{constructor(t=0,e=0,n=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class _f{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let O0=0;const Ph=new L,Es=new _n,si=new Kt,sa=new L,lr=new L,B0=new L,z0=new _n,Lh=new L(1,0,0),Ih=new L(0,1,0),Dh=new L(0,0,1),Uh={type:"added"},k0={type:"removed"},Ts={type:"childadded",child:null},Lo={type:"childremoved",child:null};class Me extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new L,e=new Rn,n=new _n,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Yt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _f,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Ih,t)}rotateZ(t){return this.rotateOnAxis(Dh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Ih,t)}translateZ(t){return this.translateOnAxis(Dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sa.copy(t):sa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(lr,sa,this.up):si.lookAt(sa,lr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(si),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k0),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,B0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Me.DEFAULT_UP=new L(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class On extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const V0={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const y of t.hand.values()){const g=e.getJointPose(y,n),m=this._getHandJoint(l,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Do(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Ul(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=Mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ie.workingToColorSpace(Ye.copy(this),t),Math.round(Jt(Ye.r*255,0,255))*65536+Math.round(Jt(Ye.g*255,0,255))*256+Math.round(Jt(Ye.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ye.copy(this),e);const n=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=sn){ie.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,n=Ye.g,s=Ye.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(ra);const n=Rr(Ti.h,ra.h,e),s=Rr(Ti.s,ra.s,e),r=Rr(Ti.l,ra.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Vt;Vt.NAMES=Mf;class Fl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new Fl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class G0 extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const In=new L,ri=new L,Uo=new L,ai=new L,As=new L,Cs=new L,Nh=new L,No=new L,Fo=new L,Oo=new L,Bo=new xe,zo=new xe,ko=new xe;class Nn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ri.subVectors(n,e),Uo.subVectors(t,e);const a=In.dot(In),o=In.dot(ri),c=In.dot(Uo),l=ri.dot(ri),h=ri.dot(Uo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(a,ai.y),c.addScaledVector(o,ai.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bo.setScalar(0),zo.setScalar(0),ko.setScalar(0),Bo.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bo,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ri.subVectors(t,e),In.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),In.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;As.subVectors(s,n),Cs.subVectors(r,n),No.subVectors(t,n);const c=As.dot(No),l=Cs.dot(No);if(c<=0&&l<=0)return e.copy(n);Fo.subVectors(t,s);const h=As.dot(Fo),u=Cs.dot(Fo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(As,a);Oo.subVectors(t,r);const d=As.dot(Oo),p=Cs.dot(Oo);if(p>=0&&d<=p)return e.copy(r);const y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Cs,o);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Nh.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Nh,o);const m=1/(g+y+f);return a=y*m,o=f*m,e.copy(n).addScaledVector(As,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ti{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),oa.subVectors(this.max,hr),Rs.subVectors(t.a,hr),Ps.subVectors(t.b,hr),Ls.subVectors(t.c,hr),Ai.subVectors(Ps,Rs),Ci.subVectors(Ls,Ps),qi.subVectors(Rs,Ls);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-qi.z,qi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,qi.z,0,-qi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-qi.y,qi.x,0];return!Vo(e,Rs,Ps,Ls,oa)||(e=[1,0,0,0,1,0,0,0,1],!Vo(e,Rs,Ps,Ls,oa))?!1:(ca.crossVectors(Ai,Ci),e=[ca.x,ca.y,ca.z],Vo(e,Rs,Ps,Ls,oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const oi=[new L,new L,new L,new L,new L,new L,new L,new L],Dn=new L,aa=new ti,Rs=new L,Ps=new L,Ls=new L,Ai=new L,Ci=new L,qi=new L,hr=new L,oa=new L,ca=new L,Yi=new L;function Vo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yi.fromArray(i,r);const o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=t.dot(Yi),l=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ae=new L,la=new mt;let H0=0;class Oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mh&&(t.usage=this.usage),t}}class Ol extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yf extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}const W0=new ti,ur=new L,Go=new L;class ms{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):W0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);const e=ur.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Go)),this.expandByPoint(ur.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let X0=0;const Mn=new Kt,Ho=new Me,Is=new L,mn=new ti,fr=new ti,Ue=new L;class We extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?yf:Ol)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Ho.lookAt(t),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(mn.min,fr.min),mn.expandByPoint(Ue),Ue.addVectors(mn.max,fr.max),mn.expandByPoint(Ue)):(mn.expandByPoint(fr.min),mn.expandByPoint(fr.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ue.fromBufferAttribute(o,l),c&&(Is.fromBufferAttribute(t,l),Ue.add(Is)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let M=0;M<n.count;M++)o[M]=new L,c[M]=new L;const l=new L,h=new L,u=new L,f=new mt,d=new mt,p=new mt,y=new L,g=new L;function m(M,b,N){l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,M),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,N),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),o[M].add(y),o[b].add(y),o[N].add(y),c[M].add(g),c[b].add(g),c[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,b=v.length;M<b;++M){const N=v[M],A=N.start,I=N.count;for(let D=A,U=A+I;D<U;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const x=new L,_=new L,w=new L,T=new L;function R(M){w.fromBufferAttribute(s,M),T.copy(w);const b=o[M];x.copy(b),x.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(T,b);const A=_.dot(c[M])<0?-1:1;a.setXYZW(M,x.x,x.y,x.z,A)}for(let M=0,b=v.length;M<b;++M){const N=v[M],A=N.start,I=N.count;for(let D=A,U=A+I;D<U;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let y=0,g=c.length;y<g;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Oe(f,h,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new We,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let q0=0;class gs extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=js,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Sc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yc&&(n.blendSrc=this.blendSrc),this.blendDst!==Sc&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ci=new L,Wo=new L,ha=new L,Ri=new L,Xo=new L,ua=new L,qo=new L;class Sf{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wo.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(Wo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=Ri.dot(this.direction),c=-Ri.dot(ha),l=Ri.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wo).addScaledVector(ha,f),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);const n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){Xo.subVectors(e,t),ua.subVectors(n,t),qo.crossVectors(Xo,ua);let a=this.direction.dot(qo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,t);const c=o*this.direction.dot(ua.crossVectors(Ri,ua));if(c<0)return null;const l=o*this.direction.dot(Xo.cross(Ri));if(l<0||c+l>a)return null;const h=-o*Ri.dot(qo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cn extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fh=new Kt,ji=new Sf,fa=new ms,Oh=new L,da=new L,pa=new L,ma=new L,Yo=new L,ga=new L,Bh=new L,xa=new L;class He extends Me{constructor(t=new We,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ga.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Yo.fromBufferAttribute(u,t),a?ga.addScaledVector(Yo,h):ga.addScaledVector(Yo.sub(e),h))}e.add(ga)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(fa.containsPoint(ji.origin)===!1&&(ji.intersectSphere(fa,Oh)===null||ji.origin.distanceToSquared(Oh)>(t.far-t.near)**2))&&(Fh.copy(r).invert(),ji.copy(t.ray).applyMatrix4(Fh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){const g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=x;_<w;_+=3){const T=o.getX(_),R=o.getX(_+1),M=o.getX(_+2);s=va(this,m,t,n,l,h,u,T,R,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){const v=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);s=va(this,a,t,n,l,h,u,v,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){const g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=x;_<w;_+=3){const T=_,R=_+1,M=_+2;s=va(this,m,t,n,l,h,u,T,R,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){const v=g,x=g+1,_=g+2;s=va(this,a,t,n,l,h,u,v,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Y0(i,t,e,n,s,r,a,o){let c;if(t.side===fn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===zi,o),c===null)return null;xa.copy(o),xa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(xa);return l<e.near||l>e.far?null:{distance:l,point:xa.clone(),object:i}}function va(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,da),i.getVertexPosition(c,pa),i.getVertexPosition(l,ma);const h=Y0(i,t,e,n,da,pa,ma,Bh);if(h){const u=new L;Nn.getBarycoord(Bh,da,pa,ma,u),s&&(h.uv=Nn.getInterpolatedAttribute(s,o,c,l,u,new mt)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,o,c,l,u,new mt)),a&&(h.normal=Nn.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new L,materialIndex:0};Nn.getNormal(da,pa,ma,f.normal),h.face=f,h.barycoord=u}return h}const zh=new L,kh=new xe,Vh=new xe,j0=new L,Gh=new Kt,_a=new L,jo=new ms,Hh=new Kt,Zo=new Sf;class Z0 extends He{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ms),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_a),this.boundingSphere.expandByPoint(_a)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(s),t.ray.intersectsSphere(jo)!==!1&&(Hh.copy(s).invert(),Zo.copy(t.ray).applyMatrix4(Hh),!(this.boundingBox!==null&&Zo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Zo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new xe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qd?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;kh.fromBufferAttribute(s.attributes.skinIndex,t),Vh.fromBufferAttribute(s.attributes.skinWeight,t),zh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=Vh.getComponent(r);if(a!==0){const o=kh.getComponent(r);Gh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(j0.copy(zh).applyMatrix4(Gh),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class bf extends Me{constructor(){super(),this.isBone=!0,this.type="Bone"}}class fs extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ve,h=Ve,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wh=new Kt,$0=new Kt;class Bl{constructor(t=[],e=[]){this.uuid=Gi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:$0;Wh.multiplyMatrices(o,e[r]),Wh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Bl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new fs(e,t,t,An,Tn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(kt("Skeleton: No bone found with UUID:",r),a=new bf),this.bones.push(a),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class kr extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ds=new Kt,Xh=new Kt,Ma=[],qh=new ti,K0=new Kt,dr=new He,pr=new ms;class xs extends He{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,K0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),qh.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(qh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),pr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Xh.multiplyMatrices(n,Ds),dr.matrixWorld=Xh,dr.raycast(t,Ma);for(let a=0,o=Ma.length;a<o;a++){const c=Ma[a];c.instanceId=r,c.object=this,e.push(c)}Ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,ro,Tn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $o=new L,J0=new L,Q0=new Yt;class Qi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=$o.subVectors(n,e).cross(J0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Q0.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new ms,tp=new mt(.5,.5),ya=new L;class zl{constructor(t=new Qi,e=new Qi,n=new Qi,s=new Qi,r=new Qi,a=new Qi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],g=r[10],m=r[11],v=r[12],x=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-a,d-h,m-p,w-v).normalize(),s[1].setComponents(l+a,d+h,m+p,w+v).normalize(),s[2].setComponents(l+o,d+u,m+y,w+x).normalize(),s[3].setComponents(l-o,d-u,m-y,w-x).normalize(),n)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,d-f,m-g,w-_).normalize();else if(s[4].setComponents(l-c,d-f,m-g,w-_).normalize(),e===Zn)s[5].setComponents(l+c,d+f,m+g,w+_).normalize();else if(e===Or)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);const e=tp.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wf extends Ge{constructor(t=[],e=hs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ep extends Ge{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vr extends Ge{constructor(t,e,n=Jn,s,r,a,o=Ve,c=Ve,l,h=yi,u=1){if(h!==yi&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class np extends Vr{constructor(t,e=Jn,n=hs,s,r,a=Ve,o=Ve,c,l=yi){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ef extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Qn extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function p(y,g,m,v,x,_,w,T,R,M,b){const N=_/R,A=w/M,I=_/2,D=w/2,U=T/2,B=R+1,k=M+1;let V=0,Q=0;const $=new L;for(let ot=0;ot<k;ot++){const st=ot*A-D;for(let at=0;at<B;at++){const ut=at*N-I;$[y]=ut*v,$[g]=st*x,$[m]=U,l.push($.x,$.y,$.z),$[y]=0,$[g]=0,$[m]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(at/R),u.push(1-ot/M),V+=1}}for(let ot=0;ot<M;ot++)for(let st=0;st<R;st++){const at=f+st+B*ot,ut=f+st+B*(ot+1),Gt=f+(st+1)+B*(ot+1),bt=f+(st+1)+B*ot;c.push(at,ut,bt),c.push(ut,Gt,bt),Q+=6}o.addGroup(d,Q,b),d+=Q,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Bn extends We{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const y=[],g=n/2;let m=0;v(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function v(){const _=new L,w=new L;let T=0;const R=(e-t)/n;for(let M=0;M<=r;M++){const b=[],N=M/r,A=N*(e-t)+t;for(let I=0;I<=s;I++){const D=I/s,U=D*c+o,B=Math.sin(U),k=Math.cos(U);w.x=A*B,w.y=-N*n+g,w.z=A*k,u.push(w.x,w.y,w.z),_.set(B,R,k).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-N),b.push(p++)}y.push(b)}for(let M=0;M<s;M++)for(let b=0;b<r;b++){const N=y[b][M],A=y[b+1][M],I=y[b+1][M+1],D=y[b][M+1];(t>0||b!==0)&&(h.push(N,A,D),T+=3),(e>0||b!==r-1)&&(h.push(A,I,D),T+=3)}l.addGroup(m,T,0),m+=T}function x(_){const w=p,T=new mt,R=new L;let M=0;const b=_===!0?t:e,N=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*N,0),f.push(0,N,0),d.push(.5,.5),p++;const A=p;for(let I=0;I<=s;I++){const U=I/s*c+o,B=Math.cos(U),k=Math.sin(U);R.x=b*k,R.y=g*N,R.z=b*B,u.push(R.x,R.y,R.z),f.push(0,N,0),T.x=B*.5+.5,T.y=k*.5*N+.5,d.push(T.x,T.y),p++}for(let I=0;I<s;I++){const D=w+I,U=A+I;_===!0?h.push(U,U+1,D):h.push(U+1,U,D),M+=3}l.addGroup(m,M,_===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zr extends We{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const x=new L,_=new L,w=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],x),d(e[T+1],_),d(e[T+2],w),c(x,_,w,v)}function c(v,x,_,w){const T=w+1,R=[];for(let M=0;M<=T;M++){R[M]=[];const b=v.clone().lerp(_,M/T),N=x.clone().lerp(_,M/T),A=T-M;for(let I=0;I<=A;I++)I===0&&M===T?R[M][I]=b:R[M][I]=b.clone().lerp(N,I/A)}for(let M=0;M<T;M++)for(let b=0;b<2*(T-M)-1;b++){const N=Math.floor(b/2);b%2===0?(f(R[M][N+1]),f(R[M+1][N]),f(R[M][N])):(f(R[M][N+1]),f(R[M+1][N+1]),f(R[M+1][N]))}}function l(v){const x=new L;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(v),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const v=new L;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const _=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(_,1-w)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){const x=a[v+0],_=a[v+2],w=a[v+4],T=Math.max(x,_,w),R=Math.min(x,_,w);T>.9&&R<.1&&(x<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,x){const _=v*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function p(){const v=new L,x=new L,_=new L,w=new L,T=new mt,R=new mt,M=new mt;for(let b=0,N=0;b<r.length;b+=9,N+=6){v.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(a[N+0],a[N+1]),R.set(a[N+2],a[N+3]),M.set(a[N+4],a[N+5]),w.copy(v).add(x).add(_).divideScalar(3);const A=g(w);y(T,N+0,v,A),y(R,N+2,x,A),y(M,N+4,_,A)}}function y(v,x,_,w){w<0&&v.x===1&&(a[x]=v.x-1),_.x===0&&_.z===0&&(a[x]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.vertices,t.indices,t.radius,t.detail)}}class Pr extends Zr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pr(t.radius,t.detail)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new mt:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],a=[],o=new L,c=new Kt;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class kl extends ei{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new mt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ip extends kl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Sa=new L,Ko=new Vl,Jo=new Vl,Qo=new Vl;class sp extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),l=Sa);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Ko.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,y,g),Jo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,y,g),Qo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Ko.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Jo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Qo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ko.calc(c),Jo.calc(c),Qo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function rp(i,t){const e=1-i;return e*e*t}function ap(i,t){return 2*(1-i)*i*t}function op(i,t){return i*i*t}function Lr(i,t,e,n){return rp(i,t)+ap(i,e)+op(i,n)}function cp(i,t){const e=1-i;return e*e*e*t}function lp(i,t){const e=1-i;return 3*e*e*i*t}function hp(i,t){return 3*(1-i)*i*i*t}function up(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return cp(i,t)+lp(i,e)+hp(i,n)+up(i,s)}class Tf extends ei{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fp extends ei{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y),Ir(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Af extends ei{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dp extends ei{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cf extends ei{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,s.x,r.x,a.x),Lr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pp extends ei{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,s.x,r.x,a.x),Lr(t,s.y,r.y,a.y),Lr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rf extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Yh(o,c.x,l.x,h.x,u.x),Yh(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var cl=Object.freeze({__proto__:null,ArcCurve:ip,CatmullRomCurve3:sp,CubicBezierCurve:Tf,CubicBezierCurve3:fp,EllipseCurve:kl,LineCurve:Af,LineCurve3:dp,QuadraticBezierCurve:Cf,QuadraticBezierCurve3:pp,SplineCurve:Rf});class mp extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new cl[s.type]().fromJSON(s))}return this}}class jh extends mp{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Af(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Cf(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Tf(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Rf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new kl(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Pf extends jh{constructor(t){super(t),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new jh().fromJSON(s))}return this}}function gp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Lf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=yp(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let f=e;f<s;f+=e){const d=i[f],p=i[f+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Gr(r,a,e,o,c,l,0),a}function Lf(i,t,e,n,s){let r;if(s===Ip(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Zh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Zh(a/n|0,i[a],i[a+1],r);return r&&ir(r,r.next)&&(Wr(r),r=r.next),r}function ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ir(e,e.next)||Se(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Tp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?vp(i,n,s,r):xp(i)){t.push(c.i,i.i,l.i),Wr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=_p(ds(i),t),Gr(i,t,e,n,s,r,2)):a===2&&Mp(i,t,e,n,s,r):Gr(ds(i),t,e,n,s,r,1);break}}}function xp(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Sr(s,o,r,c,a,l,p.x,p.y)&&Se(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vp(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Se(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),p=Math.min(h,u,f),y=Math.max(o,c,l),g=Math.max(h,u,f),m=ll(d,p,t,e,n),v=ll(y,g,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=m&&_&&_.z<=v;){if(x.x>=d&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Sr(o,h,c,u,l,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Sr(o,h,c,u,l,f,_.x,_.y)&&Se(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Sr(o,h,c,u,l,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Sr(o,h,c,u,l,f,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function _p(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ir(n,s)&&Df(n,e,e.next,s)&&Hr(n,s)&&Hr(s,n)&&(t.push(n.i,e.i,s.i),Wr(e),Wr(e.next),e=i=s),e=e.next}while(e!==i);return ds(e)}function Mp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rp(a,o)){let c=Uf(a,o);a=ds(a,a.next),c=ds(c,c.next),Gr(a,t,e,n,s,r,0),Gr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yp(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Lf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Cp(l))}s.sort(Sp);for(let r=0;r<s.length;r++)e=bp(s[r],e);return e}function Sp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function bp(i,t){const e=wp(i,t);if(!e)return t;const n=Uf(e,i);return ds(n,n.next),ds(e,e.next)}function wp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(ir(i,e))return e;do{if(ir(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&If(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Hr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Ep(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Ep(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function Tp(i,t,e,n){let s=i;do s.z===0&&(s.z=ll(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ap(s)}function Ap(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ll(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function If(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Sr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&If(i,t,e,n,s,r,a,o)}function Rp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pp(i,t)&&(Hr(i,t)&&Hr(t,i)&&Lp(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||ir(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ir(i,t){return i.x===t.x&&i.y===t.y}function Df(i,t,e,n){const s=wa(Se(i,t,e)),r=wa(Se(i,t,n)),a=wa(Se(e,n,i)),o=wa(Se(e,n,t));return!!(s!==r&&a!==o||s===0&&ba(i,e,t)||r===0&&ba(i,n,t)||a===0&&ba(e,i,n)||o===0&&ba(e,t,n))}function ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wa(i){return i>0?1:i<0?-1:0}function Pp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Lp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uf(i,t){const e=hl(i.i,i.x,i.y),n=hl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zh(i,t,e,n){const s=hl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ip(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Dp{static triangulate(t,e,n=2){return gp(t,e,n)}}class Xs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Xs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];$h(t),Kh(n,t);let a=t.length;e.forEach($h);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Kh(n,e[c]);const o=Dp.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function $h(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Gl extends We{constructor(t=new Pf([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Up;let x,_=!1,w,T,R,M;if(m){x=m.getSpacedPoints(h),_=!0,f=!1;const Z=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,Z),T=new L,R=new L,M=new L}f||(g=0,d=0,p=0,y=0);const b=o.extractPoints(l);let N=b.shape;const A=b.holes;if(!Xs.isClockWise(N)){N=N.reverse();for(let Z=0,tt=A.length;Z<tt;Z++){const J=A[Z];Xs.isClockWise(J)&&(A[Z]=J.reverse())}}function D(Z){const J=10000000000000001e-36;let ft=Z[0];for(let P=1;P<=Z.length;P++){const Pt=P%Z.length,vt=Z[Pt],Bt=vt.x-ft.x,ct=vt.y-ft.y,C=Bt*Bt+ct*ct,S=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(ft.x),Math.abs(ft.y)),F=J*S*S;if(C<=F){Z.splice(Pt,1),P--;continue}ft=vt}}D(N),A.forEach(D);const U=A.length,B=N;for(let Z=0;Z<U;Z++){const tt=A[Z];N=N.concat(tt)}function k(Z,tt,J){return tt||ne("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(tt,J)}const V=N.length;function Q(Z,tt,J){let ft,P,Pt;const vt=Z.x-tt.x,Bt=Z.y-tt.y,ct=J.x-Z.x,C=J.y-Z.y,S=vt*vt+Bt*Bt,F=vt*C-Bt*ct;if(Math.abs(F)>Number.EPSILON){const q=Math.sqrt(S),K=Math.sqrt(ct*ct+C*C),Y=tt.x-Bt/q,At=tt.y+vt/q,dt=J.x-C/K,Ft=J.y+ct/K,zt=((dt-Y)*C-(Ft-At)*ct)/(vt*C-Bt*ct);ft=Y+vt*zt-Z.x,P=At+Bt*zt-Z.y;const nt=ft*ft+P*P;if(nt<=2)return new mt(ft,P);Pt=Math.sqrt(nt/2)}else{let q=!1;vt>Number.EPSILON?ct>Number.EPSILON&&(q=!0):vt<-Number.EPSILON?ct<-Number.EPSILON&&(q=!0):Math.sign(Bt)===Math.sign(C)&&(q=!0),q?(ft=-Bt,P=vt,Pt=Math.sqrt(S)):(ft=vt,P=Bt,Pt=Math.sqrt(S/2))}return new mt(ft/Pt,P/Pt)}const $=[];for(let Z=0,tt=B.length,J=tt-1,ft=Z+1;Z<tt;Z++,J++,ft++)J===tt&&(J=0),ft===tt&&(ft=0),$[Z]=Q(B[Z],B[J],B[ft]);const ot=[];let st,at=$.concat();for(let Z=0,tt=U;Z<tt;Z++){const J=A[Z];st=[];for(let ft=0,P=J.length,Pt=P-1,vt=ft+1;ft<P;ft++,Pt++,vt++)Pt===P&&(Pt=0),vt===P&&(vt=0),st[ft]=Q(J[ft],J[Pt],J[vt]);ot.push(st),at=at.concat(st)}let ut;if(g===0)ut=Xs.triangulateShape(B,A);else{const Z=[],tt=[];for(let J=0;J<g;J++){const ft=J/g,P=d*Math.cos(ft*Math.PI/2),Pt=p*Math.sin(ft*Math.PI/2)+y;for(let vt=0,Bt=B.length;vt<Bt;vt++){const ct=k(B[vt],$[vt],Pt);xt(ct.x,ct.y,-P),ft===0&&Z.push(ct)}for(let vt=0,Bt=U;vt<Bt;vt++){const ct=A[vt];st=ot[vt];const C=[];for(let S=0,F=ct.length;S<F;S++){const q=k(ct[S],st[S],Pt);xt(q.x,q.y,-P),ft===0&&C.push(q)}ft===0&&tt.push(C)}}ut=Xs.triangulateShape(Z,tt)}const Gt=ut.length,bt=p+y;for(let Z=0;Z<V;Z++){const tt=f?k(N[Z],at[Z],bt):N[Z];_?(R.copy(w.normals[0]).multiplyScalar(tt.x),T.copy(w.binormals[0]).multiplyScalar(tt.y),M.copy(x[0]).add(R).add(T),xt(M.x,M.y,M.z)):xt(tt.x,tt.y,0)}for(let Z=1;Z<=h;Z++)for(let tt=0;tt<V;tt++){const J=f?k(N[tt],at[tt],bt):N[tt];_?(R.copy(w.normals[Z]).multiplyScalar(J.x),T.copy(w.binormals[Z]).multiplyScalar(J.y),M.copy(x[Z]).add(R).add(T),xt(M.x,M.y,M.z)):xt(J.x,J.y,u/h*Z)}for(let Z=g-1;Z>=0;Z--){const tt=Z/g,J=d*Math.cos(tt*Math.PI/2),ft=p*Math.sin(tt*Math.PI/2)+y;for(let P=0,Pt=B.length;P<Pt;P++){const vt=k(B[P],$[P],ft);xt(vt.x,vt.y,u+J)}for(let P=0,Pt=A.length;P<Pt;P++){const vt=A[P];st=ot[P];for(let Bt=0,ct=vt.length;Bt<ct;Bt++){const C=k(vt[Bt],st[Bt],ft);_?xt(C.x,C.y+x[h-1].y,x[h-1].x+J):xt(C.x,C.y,u+J)}}}W(),et();function W(){const Z=s.length/3;if(f){let tt=0,J=V*tt;for(let ft=0;ft<Gt;ft++){const P=ut[ft];yt(P[2]+J,P[1]+J,P[0]+J)}tt=h+g*2,J=V*tt;for(let ft=0;ft<Gt;ft++){const P=ut[ft];yt(P[0]+J,P[1]+J,P[2]+J)}}else{for(let tt=0;tt<Gt;tt++){const J=ut[tt];yt(J[2],J[1],J[0])}for(let tt=0;tt<Gt;tt++){const J=ut[tt];yt(J[0]+V*h,J[1]+V*h,J[2]+V*h)}}n.addGroup(Z,s.length/3-Z,0)}function et(){const Z=s.length/3;let tt=0;it(B,tt),tt+=B.length;for(let J=0,ft=A.length;J<ft;J++){const P=A[J];it(P,tt),tt+=P.length}n.addGroup(Z,s.length/3-Z,1)}function it(Z,tt){let J=Z.length;for(;--J>=0;){const ft=J;let P=J-1;P<0&&(P=Z.length-1);for(let Pt=0,vt=h+g*2;Pt<vt;Pt++){const Bt=V*Pt,ct=V*(Pt+1),C=tt+ft+Bt,S=tt+P+Bt,F=tt+P+ct,q=tt+ft+ct;wt(C,S,F,q)}}}function xt(Z,tt,J){c.push(Z),c.push(tt),c.push(J)}function yt(Z,tt,J){te(Z),te(tt),te(J);const ft=s.length/3,P=v.generateTopUV(n,s,ft-3,ft-2,ft-1);Ut(P[0]),Ut(P[1]),Ut(P[2])}function wt(Z,tt,J,ft){te(Z),te(tt),te(ft),te(tt),te(J),te(ft);const P=s.length/3,Pt=v.generateSideWallUV(n,s,P-6,P-3,P-2,P-1);Ut(Pt[0]),Ut(Pt[1]),Ut(Pt[3]),Ut(Pt[1]),Ut(Pt[2]),Ut(Pt[3])}function te(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Ut(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Np(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new cl[s.type]().fromJSON(s)),new Gl(n,t.options)}}const Up={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new mt(r,a),new mt(o,c),new mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new mt(a,1-c),new mt(l,1-u),new mt(f,1-p),new mt(y,1-m)]:[new mt(o,1-c),new mt(h,1-u),new mt(d,1-p),new mt(g,1-m)]}};function Np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class sr extends Zr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sr(t.radius,t.detail)}}class Hl extends Zr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hl(t.radius,t.detail)}}class Fe extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],y=[],g=[];for(let m=0;m<h;m++){const v=m*f-a;for(let x=0;x<l;x++){const _=x*u-r;p.push(_,-v,0),y.push(0,0,1),g.push(x/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){const x=v+l*m,_=v+l*(m+1),w=v+1+l*(m+1),T=v+1+l*m;d.push(x,_,T),d.push(_,w,T)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(y,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.widthSegments,t.heightSegments)}}function rr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=rr(i[e]);for(const s in n)t[s]=n[s]}return t}function Fp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Op={clone:rr,merge:en};var Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kp extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vp extends gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gp extends gs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=io,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _i extends gs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=io,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hp extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wp extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Jh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Jh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Jh(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Xp{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const qp=new Xp;class Wl{constructor(t){this.manager=t!==void 0?t:qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Wl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Us=new WeakMap;class Yp extends Wl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=tc.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Us.get(a);u===void 0&&(u=[],Us.set(a,u)),u.push({onLoad:e,onError:s})}return a}const o=Br("img");function c(){h(),e&&e(this);const u=Us.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Us.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),tc.remove(`image:${t}`);const f=Us.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Us.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),tc.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class jp extends Wl{constructor(t){super(t)}load(t,e,n,s){const r=new Ge,a=new Yp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Ff extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Zp extends Ff{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ec=new Kt,Qh=new L,tu=new L;class $p{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zl,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qh),tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tu),e.updateMatrixWorld(),ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Or||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ea=new L,Ta=new _n,Hn=new L;class Of extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,Ta,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Ea,Ta,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new L,eu=new mt,nu=new mt;class wn extends Of{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,eu,nu),e.subVectors(nu,eu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Xl extends Of{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kp extends $p{constructor(){super(new Xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class iu extends Ff{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Kp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ns=-90,Fs=1;class Jp extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wn(Ns,Fs,t,e);s.layers=this.layers,this.add(s);const r=new wn(Ns,Fs,t,e);r.layers=this.layers,this.add(r);const a=new wn(Ns,Fs,t,e);a.layers=this.layers,this.add(a);const o=new wn(Ns,Fs,t,e);o.layers=this.layers,this.add(o);const c=new wn(Ns,Fs,t,e);c.layers=this.layers,this.add(c);const l=new wn(Ns,Fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Qp extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function su(i,t,e,n){const s=tm(n);switch(e){case mf:return i*t;case ro:return i*t/s.components*s.byteLength;case Rl:return i*t/s.components*s.byteLength;case er:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case gf:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case Ll:return i*t*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Dc:return Math.max(i,16)*Math.max(t,8)/4;case Pc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Uc:case Nc:case Oc:case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fc:case zc:case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case al:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tm(i){switch(i){case xn:case uf:return{byteLength:1,components:1};case Nr:case ff:case Mi:return{byteLength:2,components:1};case Al:case Cl:return{byteLength:2,components:4};case Jn:case Tl:case Tn:return{byteLength:4,components:1};case df:case pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);function Bf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function em(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const y=u[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Em=`#define PI 3.141592653589793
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
} // validated`,Tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,fg=`float metalnessFactor = metalness;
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
#endif`,mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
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
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,c1=`#if DEPTH_PACKING == 3200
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
}`,l1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,_1=`#define MATCAP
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
}`,M1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,S1=`#define NORMAL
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
}`,b1=`#define PHONG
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
}`,w1=`#define PHONG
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
}`,E1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,A1=`#define TOON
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
}`,C1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,U1=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:am,alphatest_pars_fragment:om,aomap_fragment:cm,aomap_pars_fragment:lm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:fm,beginnormal_vertex:dm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:Mm,color_fragment:ym,color_pars_fragment:Sm,color_pars_vertex:bm,color_vertex:wm,common:Em,cube_uv_reflection_fragment:Tm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Cm,displacementmap_vertex:Rm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Lm,colorspace_fragment:Im,colorspace_pars_fragment:Dm,envmap_fragment:Um,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:jm,envmap_vertex:Bm,fog_vertex:zm,fog_pars_vertex:km,fog_fragment:Vm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:Zm,lights_toon_pars_fragment:$m,lights_phong_fragment:Km,lights_phong_pars_fragment:Jm,lights_physical_fragment:Qm,lights_physical_pars_fragment:tg,lights_fragment_begin:eg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:og,map_fragment:cg,map_pars_fragment:lg,map_particle_fragment:hg,map_particle_pars_fragment:ug,metalnessmap_fragment:fg,metalnessmap_pars_fragment:dg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:xg,morphtarget_vertex:vg,normal_fragment_begin:_g,normal_fragment_maps:Mg,normal_pars_fragment:yg,normal_pars_vertex:Sg,normal_vertex:bg,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Cg,opaque_fragment:Rg,packing:Pg,premultiplied_alpha_fragment:Lg,project_vertex:Ig,dithering_fragment:Dg,dithering_pars_fragment:Ug,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:Bg,shadowmap_vertex:zg,shadowmask_pars_fragment:kg,skinbase_vertex:Vg,skinning_pars_vertex:Gg,skinning_vertex:Hg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:Yg,tonemapping_pars_fragment:jg,transmission_fragment:Zg,transmission_pars_fragment:$g,uv_pars_fragment:Kg,uv_pars_vertex:Jg,uv_vertex:Qg,worldpos_vertex:t1,background_vert:e1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:a1,depth_vert:o1,depth_frag:c1,distance_vert:l1,distance_frag:h1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:d1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:x1,meshlambert_frag:v1,meshmatcap_vert:_1,meshmatcap_frag:M1,meshnormal_vert:y1,meshnormal_frag:S1,meshphong_vert:b1,meshphong_frag:w1,meshphysical_vert:E1,meshphysical_frag:T1,meshtoon_vert:A1,meshtoon_frag:C1,points_vert:R1,points_frag:P1,shadow_vert:L1,shadow_frag:I1,sprite_vert:D1,sprite_frag:U1},gt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},qn={basic:{uniforms:en([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:en([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:en([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:en([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:en([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:en([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:en([gt.points,gt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:en([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:en([gt.common,gt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:en([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:en([gt.sprite,gt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:en([gt.common,gt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:en([gt.lights,gt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};qn.physical={uniforms:en([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Aa={r:0,b:0,g:0},$i=new Rn,N1=new Kt;function F1(i,t,e,n,s,r){const a=new Vt(0);let o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){const _=v.backgroundBlurriness>0;x=t.get(x,_)}return x}function p(v){let x=!1;const _=d(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,x){const _=d(x);_&&(_.isCubeTexture||_.mapping===so)?(l===void 0&&(l=new He(new Qn(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:rr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),$i.copy(x.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler($i)),l.material.toneMapped=ie.getTransfer(_.colorSpace)!==ce,(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new He(new Fe(2,2),new kn({name:"BackgroundMaterial",uniforms:rr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ie.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,x){v.getRGB(Aa,Nf(i)),e.buffers.color.setClear(Aa.r,Aa.g,Aa.b,x,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),o=x,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:y,dispose:m}}function O1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(A,I,D,U,B){let k=!1;const V=u(A,U,D,I);r!==V&&(r=V,l(r.object)),k=d(A,U,D,B),k&&p(A,U,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(A,I,D,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,I,D,U){const B=U.wireframe===!0;let k=n[I.id];k===void 0&&(k={},n[I.id]=k);const V=A.isInstancedMesh===!0?A.id:0;let Q=k[V];Q===void 0&&(Q={},k[V]=Q);let $=Q[D.id];$===void 0&&($={},Q[D.id]=$);let ot=$[B];return ot===void 0&&(ot=f(c()),$[B]=ot),ot}function f(A){const I=[],D=[],U=[];for(let B=0;B<e;B++)I[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:U,object:A,attributes:{},index:null}}function d(A,I,D,U){const B=r.attributes,k=I.attributes;let V=0;const Q=D.getAttributes();for(const $ in Q)if(Q[$].location>=0){const st=B[$];let at=k[$];if(at===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(at=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(at=A.instanceColor)),st===void 0||st.attribute!==at||at&&st.data!==at.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function p(A,I,D,U){const B={},k=I.attributes;let V=0;const Q=D.getAttributes();for(const $ in Q)if(Q[$].location>=0){let st=k[$];st===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(st=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(st=A.instanceColor));const at={};at.attribute=st,st&&st.data&&(at.data=st.data),B[$]=at,V++}r.attributes=B,r.attributesNum=V,r.index=U}function y(){const A=r.newAttributes;for(let I=0,D=A.length;I<D;I++)A[I]=0}function g(A){m(A,0)}function m(A,I){const D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[A]=1,U[A]===0&&(i.enableVertexAttribArray(A),U[A]=1),B[A]!==I&&(i.vertexAttribDivisor(A,I),B[A]=I)}function v(){const A=r.newAttributes,I=r.enabledAttributes;for(let D=0,U=I.length;D<U;D++)I[D]!==A[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function x(A,I,D,U,B,k,V){V===!0?i.vertexAttribIPointer(A,I,D,B,k):i.vertexAttribPointer(A,I,D,U,B,k)}function _(A,I,D,U){y();const B=U.attributes,k=D.getAttributes(),V=I.defaultAttributeValues;for(const Q in k){const $=k[Q];if($.location>=0){let ot=B[Q];if(ot===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(ot=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(ot=A.instanceColor)),ot!==void 0){const st=ot.normalized,at=ot.itemSize,ut=t.get(ot);if(ut===void 0)continue;const Gt=ut.buffer,bt=ut.type,W=ut.bytesPerElement,et=bt===i.INT||bt===i.UNSIGNED_INT||ot.gpuType===Tl;if(ot.isInterleavedBufferAttribute){const it=ot.data,xt=it.stride,yt=ot.offset;if(it.isInstancedInterleavedBuffer){for(let wt=0;wt<$.locationSize;wt++)m($.location+wt,it.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let wt=0;wt<$.locationSize;wt++)g($.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let wt=0;wt<$.locationSize;wt++)x($.location+wt,at/$.locationSize,bt,st,xt*W,(yt+at/$.locationSize*wt)*W,et)}else{if(ot.isInstancedBufferAttribute){for(let it=0;it<$.locationSize;it++)m($.location+it,ot.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let it=0;it<$.locationSize;it++)g($.location+it);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let it=0;it<$.locationSize;it++)x($.location+it,at/$.locationSize,bt,st,at*W,at/$.locationSize*it*W,et)}}else if(V!==void 0){const st=V[Q];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv($.location,st);break;case 3:i.vertexAttrib3fv($.location,st);break;case 4:i.vertexAttrib4fv($.location,st);break;default:i.vertexAttrib1fv($.location,st)}}}}v()}function w(){b();for(const A in n){const I=n[A];for(const D in I){const U=I[D];for(const B in U){const k=U[B];for(const V in k)h(k[V].object),delete k[V];delete U[B]}}delete n[A]}}function T(A){if(n[A.id]===void 0)return;const I=n[A.id];for(const D in I){const U=I[D];for(const B in U){const k=U[B];for(const V in k)h(k[V].object),delete k[V];delete U[B]}}delete n[A.id]}function R(A){for(const I in n){const D=n[I];for(const U in D){const B=D[U];if(B[A.id]===void 0)continue;const k=B[A.id];for(const V in k)h(k[V].object),delete k[V];delete B[A.id]}}}function M(A){for(const I in n){const D=n[I],U=A.isInstancedMesh===!0?A.id:0,B=D[U];if(B!==void 0){for(const k in B){const V=B[k];for(const Q in V)h(V[Q].object),delete V[Q];delete B[k]}delete D[U],Object.keys(D).length===0&&delete n[I]}}}function b(){N(),a=!0,r!==s&&(r=s,l(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function B1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let y=0;y<u;y++)p+=h[y]*f[y];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function z1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==An&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const M=R===Mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==xn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Tn&&!M)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,maxSamples:w,samples:T}}function k1(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Qi,o=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{const v=r?0:n,x=v*4;let _=m.clippingState||null;c.value=_,_=h(p,f,x,d);for(let w=0;w!==x;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const y=u!==null?u.length:0;let g=null;if(y!==0){if(g=c.value,p!==!0||g===null){const m=d+y*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=d;x!==y;++x,_+=4)a.copy(u[x]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}const Fi=4,ru=[.125,.215,.35,.446,.526,.582],ns=20,V1=256,mr=new Xl,au=new Vt;let nc=null,ic=0,sc=0,rc=!1;const G1=new L;class ou{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=G1}=r;nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,t.scissorTest=!1,Os(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hs||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:Mi,format:An,colorSpace:nr,depthBuffer:!1},s=cu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=H1(r)),this._blurMaterial=X1(r,t,e),this._ggxMaterial=W1(r,t,e)}return s}_compileMaterial(t){const e=new He(new We,t);this._renderer.compile(e,mr)}_sceneToCubeUV(t,e,n,s,r){const c=new wn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(au),u.toneMapping=$n,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new He(new Qn,new cn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,g=y.material;let m=!1;const v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,m=!0):(g.color.copy(au),m=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const w=this._cubeSize;Os(s,_*w,x>2?w:0,w,w),u.setRenderTarget(s),m&&u.render(y,c),u.render(t,c)}u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===hs||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Os(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,mr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=0+l*1.25,d=u*f,{_lodMax:p}=this,y=this._sizeLods[n],g=3*y*(n>p-Fi?n-p+Fi:0),m=4*(this._cubeSize-y);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=p-e,Os(r,g,m,3*y,2*y),s.setRenderTarget(r),s.render(o,mr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,Os(t,g,m,3*y,2*y),s.setRenderTarget(t),s.render(o,mr)}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ne("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[s];u.material=l;const f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ns-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):ns;g>ns&&kt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ns}`);const m=[];let v=0;for(let R=0;R<ns;++R){const M=R/y,b=Math.exp(-M*M/2);m.push(b),R===0?v+=b:R<g&&(v+=2*b)}for(let R=0;R<m.length;R++)m[R]=m[R]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-n;const _=this._sizeLods[s],w=3*_*(s>x-Fi?s-x+Fi:0),T=4*(this._cubeSize-_);Os(e,w,T,3*_,2*_),c.setRenderTarget(e),c.render(u,mr)}}function H1(i){const t=[],e=[],n=[];let s=i;const r=i-Fi+1+ru.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Fi?c=ru[a-i+Fi-1]:a===0&&(c=0),e.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,y=3,g=2,m=1,v=new Float32Array(y*p*d),x=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let T=0;T<d;T++){const R=T%3*2/3-1,M=T>2?0:-1,b=[R,M,0,R+2/3,M,0,R+2/3,M+1,0,R,M,0,R+2/3,M+1,0,R,M+1,0];v.set(b,y*p*T),x.set(f,g*p*T);const N=[T,T,T,T,T,T];_.set(N,m*p*T)}const w=new We;w.setAttribute("position",new Oe(v,y)),w.setAttribute("uv",new Oe(x,g)),w.setAttribute("faceIndex",new Oe(_,m)),n.push(new He(w,null)),s>Fi&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function cu(i,t,e){const n=new Kn(i,t,e);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Os(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function W1(i,t,e){return new kn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:V1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:oo(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function X1(i,t,e){const n=new Float32Array(ns),s=new L(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oo(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function lu(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oo(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function hu(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function oo(){return`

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
	`}class zf extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:xi});r.uniforms.tEquirect.value=e;const a=new He(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=Pe),new Jp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}function q1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===wo||d===Eo)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const y=new zf(p.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){const d=f.mapping,p=d===wo||d===Eo,y=d===hs||d===tr;if(p||y){let g=e.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ou(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return p&&v&&v.height>0||y&&v&&c(v)?(n===null&&(n=new ou(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===wo?f.mapping=hs:d===Eo&&(f.mapping=tr),f}function c(f){let d=0;const p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function l(f){const d=f.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Y1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ja("WebGLRenderer: "+n+" extension not supported."),s}}}function j1(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,p=u.attributes.position;let y=0;if(p===void 0)return;if(d!==null){const v=d.array;y=d.version;for(let x=0,_=v.length;x<_;x+=3){const w=v[x+0],T=v[x+1],R=v[x+2];f.push(w,T,T,R,R,w)}}else{const v=p.array;y=p.version;for(let x=0,_=v.length/3-1;x<_;x+=3){const w=x+0,T=x+1,R=x+2;f.push(w,T,T,R,R,w)}}const g=new(p.count>=65535?yf:Ol)(f,1);g.version=y;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Z1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,y){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/a,d[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*y[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function K1(i,t,e){const n=new WeakMap,s=new xe;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),p===!0&&(x=2),y===!0&&(x=3);let _=o.attributes.position.count*x,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const T=new Float32Array(_*w*4*u),R=new vf(T,_,w,u);R.type=Tn,R.needsUpdate=!0;const M=x*4;for(let N=0;N<u;N++){const A=g[N],I=m[N],D=v[N],U=_*w*4*N;for(let B=0;B<A.count;B++){const k=B*M;d===!0&&(s.fromBufferAttribute(A,B),T[U+k+0]=s.x,T[U+k+1]=s.y,T[U+k+2]=s.z,T[U+k+3]=0),p===!0&&(s.fromBufferAttribute(I,B),T[U+k+4]=s.x,T[U+k+5]=s.y,T[U+k+6]=s.z,T[U+k+7]=0),y===!0&&(s.fromBufferAttribute(D,B),T[U+k+8]=s.x,T[U+k+9]=s.y,T[U+k+10]=s.z,T[U+k+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new mt(_,w)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];const p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function J1(i,t,e,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Q1={[nf]:"LINEAR_TONE_MAPPING",[sf]:"REINHARD_TONE_MAPPING",[rf]:"CINEON_TONE_MAPPING",[af]:"ACES_FILMIC_TONE_MAPPING",[cf]:"AGX_TONE_MAPPING",[lf]:"NEUTRAL_TONE_MAPPING",[of]:"CUSTOM_TONE_MAPPING"};function tx(i,t,e,n,s){const r=new Kn(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Kn(t,e,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),o=new We;o.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ae([0,2,0,0,2,0],2));const c=new kp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new He(o,c),h=new Xl(-1,1,1,-1,0,1);let u=null,f=null,d=!1,p,y=null,g=[],m=!1;this.setSize=function(v,x){r.setSize(v,x),a.setSize(v,x);for(let _=0;_<g.length;_++){const w=g[_];w.setSize&&w.setSize(v,x)}},this.setEffects=function(v){g=v,m=g.length>0&&g[0].isRenderPass===!0;const x=r.width,_=r.height;for(let w=0;w<g.length;w++){const T=g[w];T.setSize&&T.setSize(x,_)}},this.begin=function(v,x){if(d||v.toneMapping===$n&&g.length===0)return!1;if(y=x,x!==null){const _=x.width,w=x.height;(r.width!==_||r.height!==w)&&this.setSize(_,w)}return m===!1&&v.setRenderTarget(r),p=v.toneMapping,v.toneMapping=$n,!0},this.hasRenderPass=function(){return m},this.end=function(v,x){v.toneMapping=p,d=!0;let _=r,w=a;for(let T=0;T<g.length;T++){const R=g[T];if(R.enabled!==!1&&(R.render(v,w,_,x),R.needsSwap!==!1)){const M=_;_=w,w=M}}if(u!==v.outputColorSpace||f!==v.toneMapping){u=v.outputColorSpace,f=v.toneMapping,c.defines={},ie.getTransfer(u)===ce&&(c.defines.SRGB_TRANSFER="");const T=Q1[f];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(y),v.render(l,h),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),c.dispose()}}const kf=new Ge,ul=new Vr(1,1),Vf=new vf,Gf=new U0,Hf=new wf,uu=[],fu=[],du=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function cr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=uu[s];if(r===void 0&&(r=new Float32Array(s),uu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function co(i,t){let e=fu[t];e===void 0&&(e=new Int32Array(t),fu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ex(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function ix(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function rx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),Ie(e,n)}}function ax(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),Ie(e,n)}}function ox(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;du.set(n),i.uniformMatrix4fv(this.addr,!1,du),Ie(e,n)}}function cx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function hx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function ux(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function fx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function px(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function gx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ul.compareFunction=e.isReversedDepthBuffer()?Dl:Il,r=ul):r=kf,e.setTexture2D(t||r,s)}function xx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gf,s)}function vx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hf,s)}function _x(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vf,s)}function Mx(i){switch(i){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return cx;case 35667:case 35671:return lx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return _x}}function yx(i,t){i.uniform1fv(this.addr,t)}function Sx(i,t){const e=cr(t,this.size,2);i.uniform2fv(this.addr,e)}function bx(i,t){const e=cr(t,this.size,3);i.uniform3fv(this.addr,e)}function wx(i,t){const e=cr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ex(i,t){const e=cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tx(i,t){const e=cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ax(i,t){const e=cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cx(i,t){i.uniform1iv(this.addr,t)}function Rx(i,t){i.uniform2iv(this.addr,t)}function Px(i,t){i.uniform3iv(this.addr,t)}function Lx(i,t){i.uniform4iv(this.addr,t)}function Ix(i,t){i.uniform1uiv(this.addr,t)}function Dx(i,t){i.uniform2uiv(this.addr,t)}function Ux(i,t){i.uniform3uiv(this.addr,t)}function Nx(i,t){i.uniform4uiv(this.addr,t)}function Fx(i,t,e){const n=this.cache,s=t.length,r=co(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ul:a=kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ox(i,t,e){const n=this.cache,s=t.length,r=co(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gf,r[a])}function Bx(i,t,e){const n=this.cache,s=t.length,r=co(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hf,r[a])}function zx(i,t,e){const n=this.cache,s=t.length,r=co(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vf,r[a])}function kx(i){switch(i){case 5126:return yx;case 35664:return Sx;case 35665:return bx;case 35666:return wx;case 35674:return Ex;case 35675:return Tx;case 35676:return Ax;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Ix;case 36294:return Dx;case 36295:return Ux;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}class Vx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mx(e.type)}}class Gx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kx(e.type)}}class Hx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ac=/(\w+)(\])?(\[|\.)?/g;function gu(i,t){i.seq.push(t),i.map[t.id]=t}function Wx(i,t,e){const n=i.name,s=n.length;for(ac.lastIndex=0;;){const r=ac.exec(n),a=ac.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gu(e,l===void 0?new Vx(o,i,t):new Gx(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Hx(o),gu(e,u)),e=u}}}class ka{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Wx(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function xu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Xx=37297;let qx=0;function Yx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const vu=new Yt;function jx(i){ie._getMatrix(vu,ie.workingColorSpace,i);const t=`mat3( ${vu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Ka:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _u(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Yx(i.getShaderSource(t),o)}else return r}function Zx(i,t){const e=jx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const $x={[nf]:"Linear",[sf]:"Reinhard",[rf]:"Cineon",[af]:"ACESFilmic",[cf]:"AgX",[lf]:"Neutral",[of]:"Custom"};function Kx(i,t){const e=$x[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ca=new L;function Jx(){ie.getLuminanceCoefficients(Ca);const i=Ca.x.toFixed(4),t=Ca.y.toFixed(4),e=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function tv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ev(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function br(i){return i!==""}function Mu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(i){return i.replace(nv,sv)}const iv=new Map;function sv(i,t){let e=jt[t];if(e===void 0){const n=iv.get(t);if(n!==void 0)e=jt[n],kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fl(e)}const rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(rv,av)}function av(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const ov={[Ar]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function cv(i){return ov[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lv={[hs]:"ENVMAP_TYPE_CUBE",[tr]:"ENVMAP_TYPE_CUBE",[so]:"ENVMAP_TYPE_CUBE_UV"};function hv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":lv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const uv={[tr]:"ENVMAP_MODE_REFRACTION"};function fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const dv={[io]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[Jd]:"ENVMAP_BLENDING_ADD"};function pv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dv[i.combine]||"ENVMAP_BLENDING_NONE"}function mv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function gv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=cv(e),l=hv(e),h=fv(e),u=pv(e),f=mv(e),d=Qx(e),p=tv(r),y=s.createProgram();let g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(br).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(br).join(`
`),m.length>0&&(m+=`
`)):(g=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),m=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?jt.tonemapping_pars_fragment:"",e.toneMapping!==$n?Kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Zx("linearToOutputTexel",e.outputColorSpace),Jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),a=fl(a),a=Mu(a,e),a=yu(a,e),o=fl(o),o=Mu(o,e),o=yu(o,e),a=Su(a),o=Su(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=v+g+a,_=v+m+o,w=xu(s,s.VERTEX_SHADER,x),T=xu(s,s.FRAGMENT_SHADER,_);s.attachShader(y,w),s.attachShader(y,T),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(A){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(y)||"",D=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(T)||"",B=I.trim(),k=D.trim(),V=U.trim();let Q=!0,$=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,w,T);else{const ot=_u(s,w,"vertex"),st=_u(s,T,"fragment");ne("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+ot+`
`+st)}else B!==""?kt("WebGLProgram: Program Info Log:",B):(k===""||V==="")&&($=!1);$&&(A.diagnostics={runnable:Q,programLog:B,vertexShader:{log:k,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(w),s.deleteShader(T),M=new ka(s,y),b=ev(s,y)}let M;this.getUniforms=function(){return M===void 0&&R(this),M};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(y,Xx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=T,this}let xv=0;class vv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new _v(t),e.set(t,n)),n}}class _v{constructor(t){this.id=xv++,this.code=t,this.usedTimes=0}}function Mv(i,t,e,n,s,r){const a=new _f,o=new vv,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer;let f=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function y(M,b,N,A,I){const D=A.fog,U=I.geometry,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=t.get(M.envMap||B,k),Q=V&&V.mapping===so?V.image.height:null,$=d[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&kt("WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ot=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,st=ot!==void 0?ot.length:0;let at=0;U.morphAttributes.position!==void 0&&(at=1),U.morphAttributes.normal!==void 0&&(at=2),U.morphAttributes.color!==void 0&&(at=3);let ut,Gt,bt,W;if($){const oe=qn[$];ut=oe.vertexShader,Gt=oe.fragmentShader}else ut=M.vertexShader,Gt=M.fragmentShader,o.update(M),bt=o.getVertexShaderID(M),W=o.getFragmentShaderID(M);const et=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),xt=I.isInstancedMesh===!0,yt=I.isBatchedMesh===!0,wt=!!M.map,te=!!M.matcap,Ut=!!V,Z=!!M.aoMap,tt=!!M.lightMap,J=!!M.bumpMap,ft=!!M.normalMap,P=!!M.displacementMap,Pt=!!M.emissiveMap,vt=!!M.metalnessMap,Bt=!!M.roughnessMap,ct=M.anisotropy>0,C=M.clearcoat>0,S=M.dispersion>0,F=M.iridescence>0,q=M.sheen>0,K=M.transmission>0,Y=ct&&!!M.anisotropyMap,At=C&&!!M.clearcoatMap,dt=C&&!!M.clearcoatNormalMap,Ft=C&&!!M.clearcoatRoughnessMap,zt=F&&!!M.iridescenceMap,nt=F&&!!M.iridescenceThicknessMap,lt=q&&!!M.sheenColorMap,Ct=q&&!!M.sheenRoughnessMap,Lt=!!M.specularMap,St=!!M.specularColorMap,Zt=!!M.specularIntensityMap,O=K&&!!M.transmissionMap,pt=K&&!!M.thicknessMap,ht=!!M.gradientMap,Tt=!!M.alphaMap,rt=M.alphaTest>0,j=!!M.alphaHash,Rt=!!M.extensions;let Ht=$n;M.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ht=i.toneMapping);const pe={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:ut,fragmentShader:Gt,defines:M.defines,customVertexShaderID:bt,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:yt,batchingColor:yt&&I._colorsTexture!==null,instancing:xt,instancingColor:xt&&I.instanceColor!==null,instancingMorph:xt&&I.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:nr,alphaToCoverage:!!M.alphaToCoverage,map:wt,matcap:te,envMap:Ut,envMapMode:Ut&&V.mapping,envMapCubeUVHeight:Q,aoMap:Z,lightMap:tt,bumpMap:J,normalMap:ft,displacementMap:P,emissiveMap:Pt,normalMapObjectSpace:ft&&M.normalMapType===n0,normalMapTangentSpace:ft&&M.normalMapType===ao,metalnessMap:vt,roughnessMap:Bt,anisotropy:ct,anisotropyMap:Y,clearcoat:C,clearcoatMap:At,clearcoatNormalMap:dt,clearcoatRoughnessMap:Ft,dispersion:S,iridescence:F,iridescenceMap:zt,iridescenceThicknessMap:nt,sheen:q,sheenColorMap:lt,sheenRoughnessMap:Ct,specularMap:Lt,specularColorMap:St,specularIntensityMap:Zt,transmission:K,transmissionMap:O,thicknessMap:pt,gradientMap:ht,opaque:M.transparent===!1&&M.blending===js&&M.alphaToCoverage===!1,alphaMap:Tt,alphaTest:rt,alphaHash:j,combine:M.combine,mapUv:wt&&p(M.map.channel),aoMapUv:Z&&p(M.aoMap.channel),lightMapUv:tt&&p(M.lightMap.channel),bumpMapUv:J&&p(M.bumpMap.channel),normalMapUv:ft&&p(M.normalMap.channel),displacementMapUv:P&&p(M.displacementMap.channel),emissiveMapUv:Pt&&p(M.emissiveMap.channel),metalnessMapUv:vt&&p(M.metalnessMap.channel),roughnessMapUv:Bt&&p(M.roughnessMap.channel),anisotropyMapUv:Y&&p(M.anisotropyMap.channel),clearcoatMapUv:At&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:dt&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&p(M.sheenRoughnessMap.channel),specularMapUv:Lt&&p(M.specularMap.channel),specularColorMapUv:St&&p(M.specularColorMap.channel),specularIntensityMapUv:Zt&&p(M.specularIntensityMap.channel),transmissionMapUv:O&&p(M.transmissionMap.channel),thicknessMapUv:pt&&p(M.thicknessMap.channel),alphaMapUv:Tt&&p(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ft||ct),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(wt||Tt),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||U.attributes.normal===void 0&&ft===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:it,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:at,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:wt&&M.map.isVideoTexture===!0&&ie.getTransfer(M.map.colorSpace)===ce,decodeVideoTextureEmissive:Pt&&M.emissiveMap.isVideoTexture===!0&&ie.getTransfer(M.emissiveMap.colorSpace)===ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===on,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Rt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&M.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function g(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const N in M.defines)b.push(N),b.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(m(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const b=d[M.type];let N;if(b){const A=qn[b];N=Op.clone(A.uniforms)}else N=M.uniforms;return N}function _(M,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new gv(i,b,M,s),l.push(N),h.set(b,N)),N}function w(M){if(--M.usedTimes===0){const b=l.indexOf(M);l[b]=l[l.length-1],l.pop(),h.delete(M.cacheKey),M.destroy()}}function T(M){o.remove(M)}function R(){o.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:x,acquireProgram:_,releaseProgram:w,releaseShaderCache:T,programs:l,dispose:R}}function yv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Eu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,y,g,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function c(f,d,p,y,g,m){const v=o(f,d,p,y,g,m);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function l(f,d,p,y,g,m){const v=o(f,d,p,y,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||Sv),n.length>1&&n.sort(d||wu),s.length>1&&s.sort(d||wu)}function u(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function bv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Eu,i.set(n,[a])):s>=r.length?(a=new Eu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Vt};break;case"SpotLight":e={position:new L,direction:new L,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Ev(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Tv=0;function Av(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cv(i){const t=new wv,e=Ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new Kt,a=new Kt;function o(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,v=0,x=0,_=0,w=0,T=0,R=0;l.sort(Av);for(let b=0,N=l.length;b<N;b++){const A=l[b],I=A.color,D=A.intensity,U=A.distance;let B=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===er?B=A.shadow.map.texture:B=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=I.r*D,u+=I.g*D,f+=I.b*D;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],D);R++}else if(A.isDirectionalLight){const k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const V=A.shadow,Q=e.get(A);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=A.shadow.matrix,v++}n.directional[d]=k,d++}else if(A.isSpotLight){const k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(I).multiplyScalar(D),k.distance=U,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[y]=k;const V=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,V.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[y]=V.matrix,A.castShadow){const Q=e.get(A);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=B,_++}y++}else if(A.isRectAreaLight){const k=t.get(A);k.color.copy(I).multiplyScalar(D),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=k,g++}else if(A.isPointLight){const k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){const V=A.shadow,Q=e.get(A);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=A.shadow.matrix,x++}n.point[p]=k,p++}else if(A.isHemisphereLight){const k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(D),k.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[m]=k,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const M=n.hash;(M.directionalLength!==d||M.pointLength!==p||M.spotLength!==y||M.rectAreaLength!==g||M.hemiLength!==m||M.numDirectionalShadows!==v||M.numPointShadows!==x||M.numSpotShadows!==_||M.numSpotMaps!==w||M.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,M.directionalLength=d,M.pointLength=p,M.spotLength=y,M.rectAreaLength=g,M.hemiLength=m,M.numDirectionalShadows=v,M.numPointShadows=x,M.numSpotShadows=_,M.numSpotMaps=w,M.numLightProbes=R,n.version=Tv++)}function c(l,h){let u=0,f=0,d=0,p=0,y=0;const g=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const x=l[m];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(x.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const _=n.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:o,setupView:c,state:n}}function Tu(i){const t=new Cv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Rv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Tu(i),t.set(s,[o])):r>=a.length?(o=new Tu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`,Iv=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Dv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Au=new Kt,gr=new L,oc=new L;function Uv(i,t,e){let n=new zl;const s=new mt,r=new mt,a=new xe,o=new Hp,c=new Wp,l={},h=e.maxTextureSize,u={[zi]:fn,[fn]:zi,[on]:on},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Pv,fragmentShader:Lv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new We;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new He(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ar;let m=this.type;this.render=function(T,R,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Id&&(kt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ar);const b=i.getRenderTarget(),N=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(xi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=m!==this.type;D&&R.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=T.length;U<B;U++){const k=T[U],V=k.shadow;if(V===void 0){kt("WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=$,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===yr){if(k.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Kn(s.x,s.y,{format:er,type:Mi,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),V.map.texture.name=k.name+".shadowMap",V.map.depthTexture=new Vr(s.x,s.y,Tn),V.map.depthTexture.name=k.name+".shadowMapDepth",V.map.depthTexture.format=yi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ve,V.map.depthTexture.magFilter=Ve}else k.isPointLight?(V.map=new zf(s.x),V.map.depthTexture=new np(s.x,Jn)):(V.map=new Kn(s.x,s.y),V.map.depthTexture=new Vr(s.x,s.y,Jn)),V.map.depthTexture.name=k.name+".shadowMap",V.map.depthTexture.format=yi,this.type===Ar?(V.map.depthTexture.compareFunction=$?Dl:Il,V.map.depthTexture.minFilter=Pe,V.map.depthTexture.magFilter=Pe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ve,V.map.depthTexture.magFilter=Ve);V.camera.updateProjectionMatrix()}const ot=V.map.isWebGLCubeRenderTarget?6:1;for(let st=0;st<ot;st++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,st),i.clear();else{st===0&&(i.setRenderTarget(V.map),i.clear());const at=V.getViewport(st);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),I.viewport(a)}if(k.isPointLight){const at=V.camera,ut=V.matrix,Gt=k.distance||at.far;Gt!==at.far&&(at.far=Gt,at.updateProjectionMatrix()),gr.setFromMatrixPosition(k.matrixWorld),at.position.copy(gr),oc.copy(at.position),oc.add(Iv[st]),at.up.copy(Dv[st]),at.lookAt(oc),at.updateMatrixWorld(),ut.makeTranslation(-gr.x,-gr.y,-gr.z),Au.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Au,at.coordinateSystem,at.reversedDepth)}else V.updateMatrices(k);n=V.getFrustum(),_(R,M,V.camera,k,this.type)}V.isPointLightShadow!==!0&&this.type===yr&&v(V,M),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,N,A)};function v(T,R){const M=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Kn(s.x,s.y,{format:er,type:Mi})),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,M,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,M,d,y,null)}function x(T,R,M,b){let N=null;const A=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)N=A;else if(N=M.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const I=N.uuid,D=R.uuid;let U=l[I];U===void 0&&(U={},l[I]=U);let B=U[D];B===void 0&&(B=N.clone(),U[D]=B,R.addEventListener("dispose",w)),N=B}if(N.visible=R.visible,N.wireframe=R.wireframe,b===yr?N.side=R.shadowSide!==null?R.shadowSide:R.side:N.side=R.shadowSide!==null?R.shadowSide:u[R.side],N.alphaMap=R.alphaMap,N.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,N.map=R.map,N.clipShadows=R.clipShadows,N.clippingPlanes=R.clippingPlanes,N.clipIntersection=R.clipIntersection,N.displacementMap=R.displacementMap,N.displacementScale=R.displacementScale,N.displacementBias=R.displacementBias,N.wireframeLinewidth=R.wireframeLinewidth,N.linewidth=R.linewidth,M.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const I=i.properties.get(N);I.light=M}return N}function _(T,R,M,b,N){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===yr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const D=t.update(T),U=T.material;if(Array.isArray(U)){const B=D.groups;for(let k=0,V=B.length;k<V;k++){const Q=B[k],$=U[Q.materialIndex];if($&&$.visible){const ot=x(T,$,b,N);T.onBeforeShadow(i,T,R,M,D,ot,Q),i.renderBufferDirect(M,null,D,ot,T,Q),T.onAfterShadow(i,T,R,M,D,ot,Q)}}}else if(U.visible){const B=x(T,U,b,N);T.onBeforeShadow(i,T,R,M,D,B,null),i.renderBufferDirect(M,null,D,B,T,null),T.onAfterShadow(i,T,R,M,D,B,null)}}const I=T.children;for(let D=0,U=I.length;D<U;D++)_(I[D],R,M,b,N)}function w(T){T.target.removeEventListener("dispose",w);for(const M in l){const b=l[M],N=T.target.uuid;N in b&&(b[N].dispose(),delete b[N])}}}function Nv(i,t){function e(){let O=!1;const pt=new xe;let ht=null;const Tt=new xe(0,0,0,0);return{setMask:function(rt){ht!==rt&&!O&&(i.colorMask(rt,rt,rt,rt),ht=rt)},setLocked:function(rt){O=rt},setClear:function(rt,j,Rt,Ht,pe){pe===!0&&(rt*=Ht,j*=Ht,Rt*=Ht),pt.set(rt,j,Rt,Ht),Tt.equals(pt)===!1&&(i.clearColor(rt,j,Rt,Ht),Tt.copy(pt))},reset:function(){O=!1,ht=null,Tt.set(-1,0,0,0)}}}function n(){let O=!1,pt=!1,ht=null,Tt=null,rt=null;return{setReversed:function(j){if(pt!==j){const Rt=t.get("EXT_clip_control");j?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),pt=j;const Ht=rt;rt=null,this.setClear(Ht)}},getReversed:function(){return pt},setTest:function(j){j?et(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(j){ht!==j&&!O&&(i.depthMask(j),ht=j)},setFunc:function(j){if(pt&&(j=f0[j]),Tt!==j){switch(j){case bc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Ec:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=j}},setLocked:function(j){O=j},setClear:function(j){rt!==j&&(rt=j,pt&&(j=1-j),i.clearDepth(j))},reset:function(){O=!1,ht=null,Tt=null,rt=null,pt=!1}}}function s(){let O=!1,pt=null,ht=null,Tt=null,rt=null,j=null,Rt=null,Ht=null,pe=null;return{setTest:function(oe){O||(oe?et(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(oe){pt!==oe&&!O&&(i.stencilMask(oe),pt=oe)},setFunc:function(oe,ni,ii){(ht!==oe||Tt!==ni||rt!==ii)&&(i.stencilFunc(oe,ni,ii),ht=oe,Tt=ni,rt=ii)},setOp:function(oe,ni,ii){(j!==oe||Rt!==ni||Ht!==ii)&&(i.stencilOp(oe,ni,ii),j=oe,Rt=ni,Ht=ii)},setLocked:function(oe){O=oe},setClear:function(oe){pe!==oe&&(i.clearStencil(oe),pe=oe)},reset:function(){O=!1,pt=null,ht=null,Tt=null,rt=null,j=null,Rt=null,Ht=null,pe=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,y=!1,g=null,m=null,v=null,x=null,_=null,w=null,T=null,R=new Vt(0,0,0),M=0,b=!1,N=null,A=null,I=null,D=null,U=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,V=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Q)[1]),k=V>=1):Q.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),k=V>=2);let $=null,ot={};const st=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),ut=new xe().fromArray(st),Gt=new xe().fromArray(at);function bt(O,pt,ht,Tt){const rt=new Uint8Array(4),j=i.createTexture();i.bindTexture(O,j),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<ht;Rt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(pt+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return j}const W={};W[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(Qs),J(!1),ft(mh),et(i.CULL_FACE),Z(xi);function et(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function it(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function xt(O,pt){return u[O]!==pt?(i.bindFramebuffer(O,pt),u[O]=pt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function yt(O,pt){let ht=d,Tt=!1;if(O){ht=f.get(pt),ht===void 0&&(ht=[],f.set(pt,ht));const rt=O.textures;if(ht.length!==rt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Rt=rt.length;j<Rt;j++)ht[j]=i.COLOR_ATTACHMENT0+j;ht.length=rt.length,Tt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(ht)}function wt(O){return p!==O?(i.useProgram(O),p=O,!0):!1}const te={[es]:i.FUNC_ADD,[Ud]:i.FUNC_SUBTRACT,[Nd]:i.FUNC_REVERSE_SUBTRACT};te[Fd]=i.MIN,te[Od]=i.MAX;const Ut={[Bd]:i.ZERO,[zd]:i.ONE,[kd]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[qd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Gd]:i.DST_ALPHA,[Vd]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[Xd]:i.ONE_MINUS_DST_COLOR,[Hd]:i.ONE_MINUS_DST_ALPHA,[Yd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Zd]:i.CONSTANT_ALPHA,[$d]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(O,pt,ht,Tt,rt,j,Rt,Ht,pe,oe){if(O===xi){y===!0&&(it(i.BLEND),y=!1);return}if(y===!1&&(et(i.BLEND),y=!0),O!==Dd){if(O!==g||oe!==b){if((m!==es||_!==es)&&(i.blendEquation(i.FUNC_ADD),m=es,_=es),oe)switch(O){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFunc(i.ONE,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",O);break}else switch(O){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",O);break}v=null,x=null,w=null,T=null,R.set(0,0,0),M=0,g=O,b=oe}return}rt=rt||pt,j=j||ht,Rt=Rt||Tt,(pt!==m||rt!==_)&&(i.blendEquationSeparate(te[pt],te[rt]),m=pt,_=rt),(ht!==v||Tt!==x||j!==w||Rt!==T)&&(i.blendFuncSeparate(Ut[ht],Ut[Tt],Ut[j],Ut[Rt]),v=ht,x=Tt,w=j,T=Rt),(Ht.equals(R)===!1||pe!==M)&&(i.blendColor(Ht.r,Ht.g,Ht.b,pe),R.copy(Ht),M=pe),g=O,b=!1}function tt(O,pt){O.side===on?it(i.CULL_FACE):et(i.CULL_FACE);let ht=O.side===fn;pt&&(ht=!ht),J(ht),O.blending===js&&O.transparent===!1?Z(xi):Z(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Tt=O.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Pt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(O){N!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),N=O)}function ft(O){O!==Pd?(et(i.CULL_FACE),O!==A&&(O===mh?i.cullFace(i.BACK):O===Ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),A=O}function P(O){O!==I&&(k&&i.lineWidth(O),I=O)}function Pt(O,pt,ht){O?(et(i.POLYGON_OFFSET_FILL),(D!==pt||U!==ht)&&(D=pt,U=ht,a.getReversed()&&(pt=-pt),i.polygonOffset(pt,ht))):it(i.POLYGON_OFFSET_FILL)}function vt(O){O?et(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function Bt(O){O===void 0&&(O=i.TEXTURE0+B-1),$!==O&&(i.activeTexture(O),$=O)}function ct(O,pt,ht){ht===void 0&&($===null?ht=i.TEXTURE0+B-1:ht=$);let Tt=ot[ht];Tt===void 0&&(Tt={type:void 0,texture:void 0},ot[ht]=Tt),(Tt.type!==O||Tt.texture!==pt)&&($!==ht&&(i.activeTexture(ht),$=ht),i.bindTexture(O,pt||W[O]),Tt.type=O,Tt.texture=pt)}function C(){const O=ot[$];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function q(){try{i.texSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function K(){try{i.texSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function dt(){try{i.texStorage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function Ft(){try{i.texStorage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function zt(){try{i.texImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function nt(){try{i.texImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function lt(O){ut.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ut.copy(O))}function Ct(O){Gt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Gt.copy(O))}function Lt(O,pt){let ht=l.get(pt);ht===void 0&&(ht=new WeakMap,l.set(pt,ht));let Tt=ht.get(O);Tt===void 0&&(Tt=i.getUniformBlockIndex(pt,O.name),ht.set(O,Tt))}function St(O,pt){const Tt=l.get(pt).get(O);c.get(pt)!==Tt&&(i.uniformBlockBinding(pt,Tt,O.__bindingPointIndex),c.set(pt,Tt))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,ot={},u={},f=new WeakMap,d=[],p=null,y=!1,g=null,m=null,v=null,x=null,_=null,w=null,T=null,R=new Vt(0,0,0),M=0,b=!1,N=null,A=null,I=null,D=null,U=null,ut.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:it,bindFramebuffer:xt,drawBuffers:yt,useProgram:wt,setBlending:Z,setMaterial:tt,setFlipSided:J,setCullFace:ft,setLineWidth:P,setPolygonOffset:Pt,setScissorTest:vt,activeTexture:Bt,bindTexture:ct,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:F,texImage2D:zt,texImage3D:nt,updateUBOMapping:Lt,uniformBlockBinding:St,texStorage2D:dt,texStorage3D:Ft,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:Y,compressedTexSubImage3D:At,scissor:lt,viewport:Ct,reset:Zt}}function Fv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return d?new OffscreenCanvas(C,S):Br("canvas")}function y(C,S,F){let q=1;const K=ct(C);if((K.width>F||K.height>F)&&(q=F/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor(q*K.width),At=Math.floor(q*K.height);u===void 0&&(u=p(Y,At));const dt=S?p(Y,At):u;return dt.width=Y,dt.height=At,dt.getContext("2d").drawImage(C,0,0,Y,At),kt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+At+")."),dt}else return"data"in C&&kt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,S,F,q,K=!1){if(C!==null){if(i[C]!==void 0)return i[C];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=S;if(S===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),S===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),S===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),S===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),S===i.RGBA){const At=K?Ka:ie.getTransfer(q);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=At===ce?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(C,S){let F;return C?S===null||S===Jn||S===Fr?F=i.DEPTH24_STENCIL8:S===Tn?F=i.DEPTH32F_STENCIL8:S===Nr&&(F=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Jn||S===Fr?F=i.DEPTH_COMPONENT24:S===Tn?F=i.DEPTH_COMPONENT32F:S===Nr&&(F=i.DEPTH_COMPONENT16),F}function w(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ve&&C.minFilter!==Pe?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){const S=C.target;S.removeEventListener("dispose",T),M(S),S.isVideoTexture&&h.delete(S)}function R(C){const S=C.target;S.removeEventListener("dispose",R),N(S)}function M(C){const S=n.get(C);if(S.__webglInit===void 0)return;const F=C.source,q=f.get(F);if(q){const K=q[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(C),Object.keys(q).length===0&&f.delete(F)}n.remove(C)}function b(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const F=C.source,q=f.get(F);delete q[S.__cacheKey],a.memory.textures--}function N(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let K=0;K<S.__webglFramebuffer[q].length;K++)i.deleteFramebuffer(S.__webglFramebuffer[q][K]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const F=C.textures;for(let q=0,K=F.length;q<K;q++){const Y=n.get(F[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[q])}n.remove(C)}let A=0;function I(){A=0}function D(){const C=A;return C>=s.maxTextures&&kt("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),A+=1,C}function U(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function B(C,S){const F=n.get(C);if(C.isVideoTexture&&vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){const q=C.image;if(q===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{W(F,C,S);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+S)}function k(C,S){const F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){W(F,C,S);return}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+S)}function V(C,S){const F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){W(F,C,S);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+S)}function Q(C,S){const F=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&F.__version!==C.version){et(F,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+S)}const $={[us]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},ot={[Ve]:i.NEAREST,[t0]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[Pe]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},st={[i0]:i.NEVER,[c0]:i.ALWAYS,[s0]:i.LESS,[Il]:i.LEQUAL,[r0]:i.EQUAL,[Dl]:i.GEQUAL,[a0]:i.GREATER,[o0]:i.NOTEQUAL};function at(C,S){if(S.type===Tn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Pe||S.magFilter===To||S.magFilter===na||S.magFilter===mi||S.minFilter===Pe||S.minFilter===To||S.minFilter===na||S.minFilter===mi)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,$[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ot[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,st[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ve||S.minFilter!==na&&S.minFilter!==mi||S.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ut(C,S){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));const q=S.source;let K=f.get(q);K===void 0&&(K={},f.set(q,K));const Y=U(S);if(Y!==C.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[Y].usedTimes++;const At=K[C.__cacheKey];At!==void 0&&(K[C.__cacheKey].usedTimes--,At.usedTimes===0&&b(S)),C.__cacheKey=Y,C.__webglTexture=K[Y].texture}return F}function Gt(C,S,F){return Math.floor(Math.floor(C/F)/S)}function bt(C,S,F,q){const Y=C.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,F,q,S.data);else{Y.sort((nt,lt)=>nt.start-lt.start);let At=0;for(let nt=1;nt<Y.length;nt++){const lt=Y[At],Ct=Y[nt],Lt=lt.start+lt.count,St=Gt(Ct.start,S.width,4),Zt=Gt(lt.start,S.width,4);Ct.start<=Lt+1&&St===Zt&&Gt(Ct.start+Ct.count-1,S.width,4)===St?lt.count=Math.max(lt.count,Ct.start+Ct.count-lt.start):(++At,Y[At]=Ct)}Y.length=At+1;const dt=i.getParameter(i.UNPACK_ROW_LENGTH),Ft=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let nt=0,lt=Y.length;nt<lt;nt++){const Ct=Y[nt],Lt=Math.floor(Ct.start/4),St=Math.ceil(Ct.count/4),Zt=Lt%S.width,O=Math.floor(Lt/S.width),pt=St,ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Zt,O,pt,ht,F,q,S.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function W(C,S,F){let q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=i.TEXTURE_3D);const K=ut(C,S),Y=S.source;e.bindTexture(q,C.__webglTexture,i.TEXTURE0+F);const At=n.get(Y);if(Y.version!==At.__version||K===!0){e.activeTexture(i.TEXTURE0+F);const dt=ie.getPrimaries(ie.workingColorSpace),Ft=S.colorSpace===Ui?null:ie.getPrimaries(S.colorSpace),zt=S.colorSpace===Ui||dt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let nt=y(S.image,!1,s.maxTextureSize);nt=Bt(S,nt);const lt=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type);let Lt=x(S.internalFormat,lt,Ct,S.colorSpace,S.isVideoTexture);at(q,S);let St;const Zt=S.mipmaps,O=S.isVideoTexture!==!0,pt=At.__version===void 0||K===!0,ht=Y.dataReady,Tt=w(S,nt);if(S.isDepthTexture)Lt=_(S.format===rs,S.type),pt&&(O?e.texStorage2D(i.TEXTURE_2D,1,Lt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Lt,nt.width,nt.height,0,lt,Ct,null));else if(S.isDataTexture)if(Zt.length>0){O&&pt&&e.texStorage2D(i.TEXTURE_2D,Tt,Lt,Zt[0].width,Zt[0].height);for(let rt=0,j=Zt.length;rt<j;rt++)St=Zt[rt],O?ht&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,St.width,St.height,lt,Ct,St.data):e.texImage2D(i.TEXTURE_2D,rt,Lt,St.width,St.height,0,lt,Ct,St.data);S.generateMipmaps=!1}else O?(pt&&e.texStorage2D(i.TEXTURE_2D,Tt,Lt,nt.width,nt.height),ht&&bt(S,nt,lt,Ct)):e.texImage2D(i.TEXTURE_2D,0,Lt,nt.width,nt.height,0,lt,Ct,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){O&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Lt,Zt[0].width,Zt[0].height,nt.depth);for(let rt=0,j=Zt.length;rt<j;rt++)if(St=Zt[rt],S.format!==An)if(lt!==null)if(O){if(ht)if(S.layerUpdates.size>0){const Rt=su(St.width,St.height,S.format,S.type);for(const Ht of S.layerUpdates){const pe=St.data.subarray(Ht*Rt/St.data.BYTES_PER_ELEMENT,(Ht+1)*Rt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Ht,St.width,St.height,1,lt,pe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,St.width,St.height,nt.depth,lt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Lt,St.width,St.height,nt.depth,0,St.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,St.width,St.height,nt.depth,lt,Ct,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Lt,St.width,St.height,nt.depth,0,lt,Ct,St.data)}else{O&&pt&&e.texStorage2D(i.TEXTURE_2D,Tt,Lt,Zt[0].width,Zt[0].height);for(let rt=0,j=Zt.length;rt<j;rt++)St=Zt[rt],S.format!==An?lt!==null?O?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,St.width,St.height,lt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Lt,St.width,St.height,0,St.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ht&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,St.width,St.height,lt,Ct,St.data):e.texImage2D(i.TEXTURE_2D,rt,Lt,St.width,St.height,0,lt,Ct,St.data)}else if(S.isDataArrayTexture)if(O){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Lt,nt.width,nt.height,nt.depth),ht)if(S.layerUpdates.size>0){const rt=su(nt.width,nt.height,S.format,S.type);for(const j of S.layerUpdates){const Rt=nt.data.subarray(j*rt/nt.data.BYTES_PER_ELEMENT,(j+1)*rt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,lt,Ct,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,lt,Ct,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,nt.width,nt.height,nt.depth,0,lt,Ct,nt.data);else if(S.isData3DTexture)O?(pt&&e.texStorage3D(i.TEXTURE_3D,Tt,Lt,nt.width,nt.height,nt.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,lt,Ct,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,nt.width,nt.height,nt.depth,0,lt,Ct,nt.data);else if(S.isFramebufferTexture){if(pt)if(O)e.texStorage2D(i.TEXTURE_2D,Tt,Lt,nt.width,nt.height);else{let rt=nt.width,j=nt.height;for(let Rt=0;Rt<Tt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Lt,rt,j,0,lt,Ct,null),rt>>=1,j>>=1}}else if(Zt.length>0){if(O&&pt){const rt=ct(Zt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Lt,rt.width,rt.height)}for(let rt=0,j=Zt.length;rt<j;rt++)St=Zt[rt],O?ht&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,lt,Ct,St):e.texImage2D(i.TEXTURE_2D,rt,Lt,lt,Ct,St);S.generateMipmaps=!1}else if(O){if(pt){const rt=ct(nt);e.texStorage2D(i.TEXTURE_2D,Tt,Lt,rt.width,rt.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Ct,nt)}else e.texImage2D(i.TEXTURE_2D,0,Lt,lt,Ct,nt);g(S)&&m(q),At.__version=Y.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function et(C,S,F){if(S.image.length!==6)return;const q=ut(C,S),K=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+F);const Y=n.get(K);if(K.version!==Y.__version||q===!0){e.activeTexture(i.TEXTURE0+F);const At=ie.getPrimaries(ie.workingColorSpace),dt=S.colorSpace===Ui?null:ie.getPrimaries(S.colorSpace),Ft=S.colorSpace===Ui||At===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const zt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,lt=[];for(let j=0;j<6;j++)!zt&&!nt?lt[j]=y(S.image[j],!0,s.maxCubemapSize):lt[j]=nt?S.image[j].image:S.image[j],lt[j]=Bt(S,lt[j]);const Ct=lt[0],Lt=r.convert(S.format,S.colorSpace),St=r.convert(S.type),Zt=x(S.internalFormat,Lt,St,S.colorSpace),O=S.isVideoTexture!==!0,pt=Y.__version===void 0||q===!0,ht=K.dataReady;let Tt=w(S,Ct);at(i.TEXTURE_CUBE_MAP,S);let rt;if(zt){O&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Zt,Ct.width,Ct.height);for(let j=0;j<6;j++){rt=lt[j].mipmaps;for(let Rt=0;Rt<rt.length;Rt++){const Ht=rt[Rt];S.format!==An?Lt!==null?O?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt,0,0,Ht.width,Ht.height,Lt,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt,Zt,Ht.width,Ht.height,0,Ht.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt,0,0,Ht.width,Ht.height,Lt,St,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt,Zt,Ht.width,Ht.height,0,Lt,St,Ht.data)}}}else{if(rt=S.mipmaps,O&&pt){rt.length>0&&Tt++;const j=ct(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Zt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){O?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,lt[j].width,lt[j].height,Lt,St,lt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Zt,lt[j].width,lt[j].height,0,Lt,St,lt[j].data);for(let Rt=0;Rt<rt.length;Rt++){const pe=rt[Rt].image[j].image;O?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt+1,0,0,pe.width,pe.height,Lt,St,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt+1,Zt,pe.width,pe.height,0,Lt,St,pe.data)}}else{O?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Lt,St,lt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Zt,Lt,St,lt[j]);for(let Rt=0;Rt<rt.length;Rt++){const Ht=rt[Rt];O?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt+1,0,0,Lt,St,Ht.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt+1,Zt,Lt,St,Ht.image[j])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),Y.__version=K.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function it(C,S,F,q,K,Y){const At=r.convert(F.format,F.colorSpace),dt=r.convert(F.type),Ft=x(F.internalFormat,At,dt,F.colorSpace),zt=n.get(S),nt=n.get(F);if(nt.__renderTarget=S,!zt.__hasExternalTextures){const lt=Math.max(1,S.width>>Y),Ct=Math.max(1,S.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Y,Ft,lt,Ct,S.depth,0,At,dt,null):e.texImage2D(K,Y,Ft,lt,Ct,0,At,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,K,nt.__webglTexture,0,P(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,K,nt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(C,S,F){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const q=S.depthTexture,K=q&&q.isDepthTexture?q.type:null,Y=_(S.stencilBuffer,K),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(S),Y,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(S),Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,C)}else{const q=S.textures;for(let K=0;K<q.length;K++){const Y=q[K],At=r.convert(Y.format,Y.colorSpace),dt=r.convert(Y.type),Ft=x(Y.internalFormat,At,dt,Y.colorSpace);Pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(S),Ft,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(S),Ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(C,S,F){const q=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(S.depthTexture);if(K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q){if(K.__webglInit===void 0&&(K.__webglInit=!0,S.depthTexture.addEventListener("dispose",T)),K.__webglTexture===void 0){K.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),at(i.TEXTURE_CUBE_MAP,S.depthTexture);const zt=r.convert(S.depthTexture.format),nt=r.convert(S.depthTexture.type);let lt;S.depthTexture.format===yi?lt=i.DEPTH_COMPONENT24:S.depthTexture.format===rs&&(lt=i.DEPTH24_STENCIL8);for(let Ct=0;Ct<6;Ct++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,lt,S.width,S.height,0,zt,nt,null)}}else B(S.depthTexture,0);const Y=K.__webglTexture,At=P(S),dt=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Ft=S.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===yi)Pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,dt,Y,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,dt,Y,0);else if(S.depthTexture.format===rs)Pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,dt,Y,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,dt,Y,0);else throw new Error("Unknown depthTexture format")}function wt(C){const S=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=q}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(F)for(let q=0;q<6;q++)yt(S.__webglFramebuffer[q],C,q);else{const q=C.texture.mipmaps;q&&q.length>0?yt(S.__webglFramebuffer[0],C,0):yt(S.__webglFramebuffer,C,0)}else if(F){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=i.createRenderbuffer(),xt(S.__webglDepthbuffer[q],C,!1);else{const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else{const q=C.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),xt(S.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(C,S,F){const q=n.get(C);S!==void 0&&it(q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&wt(C)}function Ut(C){const S=C.texture,F=n.get(C),q=n.get(S);C.addEventListener("dispose",R);const K=C.textures,Y=C.isWebGLCubeRenderTarget===!0,At=K.length>1;if(At||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=S.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[dt]=[];for(let Ft=0;Ft<S.mipmaps.length;Ft++)F.__webglFramebuffer[dt][Ft]=i.createFramebuffer()}else F.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)F.__webglFramebuffer[dt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(At)for(let dt=0,Ft=K.length;dt<Ft;dt++){const zt=n.get(K[dt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Pt(C)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let dt=0;dt<K.length;dt++){const Ft=K[dt];F.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[dt]);const zt=r.convert(Ft.format,Ft.colorSpace),nt=r.convert(Ft.type),lt=x(Ft.internalFormat,zt,nt,Ft.colorSpace,C.isXRRenderTarget===!0),Ct=P(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,lt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,F.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(F.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),at(i.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ft=0;Ft<S.mipmaps.length;Ft++)it(F.__webglFramebuffer[dt][Ft],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft);else it(F.__webglFramebuffer[dt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let dt=0,Ft=K.length;dt<Ft;dt++){const zt=K[dt],nt=n.get(zt);let lt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,nt.__webglTexture),at(lt,zt),it(F.__webglFramebuffer,C,zt,i.COLOR_ATTACHMENT0+dt,lt,0),g(zt)&&m(lt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),at(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ft=0;Ft<S.mipmaps.length;Ft++)it(F.__webglFramebuffer[Ft],C,S,i.COLOR_ATTACHMENT0,dt,Ft);else it(F.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,dt,0);g(S)&&m(dt),e.unbindTexture()}C.depthBuffer&&wt(C)}function Z(C){const S=C.textures;for(let F=0,q=S.length;F<q;F++){const K=S[F];if(g(K)){const Y=v(C),At=n.get(K).__webglTexture;e.bindTexture(Y,At),m(Y),e.unbindTexture()}}}const tt=[],J=[];function ft(C){if(C.samples>0){if(Pt(C)===!1){const S=C.textures,F=C.width,q=C.height;let K=i.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(C),dt=S.length>1;if(dt)for(let zt=0;zt<S.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const Ft=C.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let zt=0;zt<S.length;zt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[zt]);const nt=n.get(S[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,F,q,0,0,F,q,K,i.NEAREST),c===!0&&(tt.length=0,J.length=0,tt.push(i.COLOR_ATTACHMENT0+zt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(tt.push(Y),J.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let zt=0;zt<S.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,At.__webglColorRenderbuffer[zt]);const nt=n.get(S[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function P(C){return Math.min(s.maxSamples,C.samples)}function Pt(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(C){const S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Bt(C,S){const F=C.colorSpace,q=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==nr&&F!==Ui&&(ie.getTransfer(F)===ce?(q!==An||K!==xn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",F)),S}function ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=Q,this.rebindTextures=te,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Pt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Ov(i,t){function e(n,s=Ui){let r;const a=ie.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===df)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uf)return i.BYTE;if(n===ff)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Mi)return i.HALF_FLOAT;if(n===mf)return i.ALPHA;if(n===gf)return i.RGB;if(n===An)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===ro)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===er)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===Ba||n===za)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Lc||n===Ic||n===Dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uc||n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uc||n===Nc)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oc)return r.COMPRESSED_R11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zc)return r.COMPRESSED_RG11_EAC;if(n===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===jc||n===Zc||n===$c||n===Kc||n===Jc||n===Qc||n===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$c)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`;class kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ef(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new kn({vertexShader:Bv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vv extends or{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const y=typeof XRWebGLBinding<"u",g=new kv,m={},v=e.getContextAttributes();let x=null,_=null;const w=[],T=[],R=new mt;let M=null;const b=new wn;b.viewport=new xe;const N=new wn;N.viewport=new xe;const A=[b,N],I=new Qp;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=w[W];return et===void 0&&(et=new Io,w[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=w[W];return et===void 0&&(et=new Io,w[W]=et),et.getGripSpace()},this.getHand=function(W){let et=w[W];return et===void 0&&(et=new Io,w[W]=et),et.getHandSpace()};function B(W){const et=T.indexOf(W.inputSource);if(et===-1)return;const it=w[et];it!==void 0&&(it.update(W.inputSource,W.frame,l||a),it.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let W=0;W<w.length;W++){const et=T[W];et!==null&&(T[W]=null,w[W].disconnect(et))}D=null,U=null,g.reset();for(const W in m)delete m[W];t.setRenderTarget(x),d=null,f=null,u=null,s=null,_=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,xt=null,yt=null;v.depth&&(yt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=v.stencil?rs:yi,xt=v.stencil?Fr:Jn);const wt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Kn(f.textureWidth,f.textureHeight,{format:An,type:xn,depthTexture:new Vr(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const it={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Kn(d.framebufferWidth,d.framebufferHeight,{format:An,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(W){for(let et=0;et<W.removed.length;et++){const it=W.removed[et],xt=T.indexOf(it);xt>=0&&(T[xt]=null,w[xt].disconnect(it))}for(let et=0;et<W.added.length;et++){const it=W.added[et];let xt=T.indexOf(it);if(xt===-1){for(let wt=0;wt<w.length;wt++)if(wt>=T.length){T.push(it),xt=wt;break}else if(T[wt]===null){T[wt]=it,xt=wt;break}if(xt===-1)break}const yt=w[xt];yt&&yt.connect(it)}}const Q=new L,$=new L;function ot(W,et,it){Q.setFromMatrixPosition(et.matrixWorld),$.setFromMatrixPosition(it.matrixWorld);const xt=Q.distanceTo($),yt=et.projectionMatrix.elements,wt=it.projectionMatrix.elements,te=yt[14]/(yt[10]-1),Ut=yt[14]/(yt[10]+1),Z=(yt[9]+1)/yt[5],tt=(yt[9]-1)/yt[5],J=(yt[8]-1)/yt[0],ft=(wt[8]+1)/wt[0],P=te*J,Pt=te*ft,vt=xt/(-J+ft),Bt=vt*-J;if(et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Bt),W.translateZ(vt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),yt[10]===-1)W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const ct=te+vt,C=Ut+vt,S=P-Bt,F=Pt+(xt-Bt),q=Z*Ut/C*ct,K=tt*Ut/C*ct;W.projectionMatrix.makePerspective(S,F,q,K,ct,C),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function st(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let et=W.near,it=W.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(it=g.depthFar)),I.near=N.near=b.near=et,I.far=N.far=b.far=it,(D!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=W.layers.mask|6,b.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;const xt=W.parent,yt=I.cameras;st(I,xt);for(let wt=0;wt<yt.length;wt++)st(yt[wt],xt);yt.length===2?ot(I,b,N):I.projectionMatrix.copy(b.projectionMatrix),at(W,I,xt)};function at(W,et,it){it===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(it.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=zr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(W){return m[W]};let ut=null;function Gt(W,et){if(h=et.getViewerPose(l||a),p=et,h!==null){const it=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let xt=!1;it.length!==I.cameras.length&&(I.cameras.length=0,xt=!0);for(let Ut=0;Ut<it.length;Ut++){const Z=it[Ut];let tt=null;if(d!==null)tt=d.getViewport(Z);else{const ft=u.getViewSubImage(f,Z);tt=ft.viewport,Ut===0&&(t.setRenderTargetTextures(_,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(_))}let J=A[Ut];J===void 0&&(J=new wn,J.layers.enable(Ut),J.viewport=new xe,A[Ut]=J),J.matrix.fromArray(Z.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Z.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(tt.x,tt.y,tt.width,tt.height),Ut===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),xt===!0&&I.cameras.push(J)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();const Ut=u.getDepthInformation(it[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<it.length;Ut++){const Z=it[Ut].camera;if(Z){let tt=m[Z];tt||(tt=new Ef,m[Z]=tt);const J=u.getCameraImage(Z);tt.sourceTexture=J}}}}for(let it=0;it<w.length;it++){const xt=T[it],yt=w[it];xt!==null&&yt!==void 0&&yt.update(xt,et,l||a)}ut&&ut(W,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}const bt=new Bf;bt.setAnimationLoop(Gt),this.setAnimationLoop=function(W){ut=W},this.dispose=function(){}}}const Ki=new Rn,Gv=new Kt;function Hv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Nf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,x,_){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,v,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=t.get(m),x=v.envMap,_=v.envMapRotation;x&&(g.envMap.value=x,Ki.copy(_),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),g.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(Ki)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){const v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const _=x.program;n.uniformBlockBinding(v,_)}function l(v,x){let _=s[v.id];_===void 0&&(p(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));const w=x.program;n.updateUBOMapping(v,w);const T=t.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function h(v){const x=u();v.__bindingPointIndex=x;const _=i.createBuffer(),w=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,R=_.length;T<R;T++){const M=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,N=M.length;b<N;b++){const A=M[b];if(d(A,T,b,w)===!0){const I=A.__offset,D=Array.isArray(A.value)?A.value:[A.value];let U=0;for(let B=0;B<D.length;B++){const k=D[B],V=y(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,I+U,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,U),U+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,_,w){const T=v.value,R=x+"_"+_;if(w[R]===void 0)return typeof T=="number"||typeof T=="boolean"?w[R]=T:w[R]=T.clone(),!0;{const M=w[R];if(typeof T=="number"||typeof T=="boolean"){if(M!==T)return w[R]=T,!0}else if(M.equals(T)===!1)return M.copy(T),!0}return!1}function p(v){const x=v.uniforms;let _=0;const w=16;for(let R=0,M=x.length;R<M;R++){const b=Array.isArray(x[R])?x[R]:[x[R]];for(let N=0,A=b.length;N<A;N++){const I=b[N],D=Array.isArray(I.value)?I.value:[I.value];for(let U=0,B=D.length;U<B;U++){const k=D[U],V=y(k),Q=_%w,$=Q%V.boundary,ot=Q+$;_+=$,ot!==0&&w-ot<V.storage&&(_+=w-ot),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=V.storage}}}const T=_%w;return T>0&&(_+=w-T),v.__size=_,v.__cache={},this}function y(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):kt("WebGLRenderer: Unsupported uniform value type.",v),x}function g(v){const x=v.target;x.removeEventListener("dispose",g);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}const Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wn=null;function qv(){return Wn===null&&(Wn=new fs(Xv,16,16,er,Mi),Wn.name="DFG_LUT",Wn.minFilter=Pe,Wn.magFilter=Pe,Wn.wrapS=pi,Wn.wrapT=pi,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}class Yv{constructor(t={}){const{canvas:e=h0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const y=d,g=new Set([Ll,Pl,Rl]),m=new Set([xn,Jn,Nr,Fr,Al,Cl]),v=new Uint32Array(4),x=new Int32Array(4);let _=null,w=null;const T=[],R=[];let M=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let N=!1;this._outputColorSpace=sn;let A=0,I=0,D=null,U=-1,B=null;const k=new xe,V=new xe;let Q=null;const $=new Vt(0);let ot=0,st=e.width,at=e.height,ut=1,Gt=null,bt=null;const W=new xe(0,0,st,at),et=new xe(0,0,st,at);let it=!1;const xt=new zl;let yt=!1,wt=!1;const te=new Kt,Ut=new L,Z=new xe,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function ft(){return D===null?ut:1}let P=n;function Pt(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${El}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",pe,!1),P===null){const z="webgl2";if(P=Pt(z,E),P===null)throw Pt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw ne("WebGLRenderer: "+E.message),E}let vt,Bt,ct,C,S,F,q,K,Y,At,dt,Ft,zt,nt,lt,Ct,Lt,St,Zt,O,pt,ht,Tt;function rt(){vt=new Y1(P),vt.init(),pt=new Ov(P,vt),Bt=new z1(P,vt,t,pt),ct=new Nv(P,vt),Bt.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),C=new $1(P),S=new yv,F=new Fv(P,vt,ct,S,Bt,pt,C),q=new q1(b),K=new em(P),ht=new O1(P,K),Y=new j1(P,K,C,ht),At=new J1(P,Y,K,ht,C),St=new K1(P,Bt,F),lt=new k1(S),dt=new Mv(b,q,vt,Bt,ht,lt),Ft=new Hv(b,S),zt=new bv,nt=new Rv(vt),Lt=new F1(b,q,ct,At,p,c),Ct=new Uv(b,At,Bt),Tt=new Wv(P,C,Bt,ct),Zt=new B1(P,vt,C),O=new Z1(P,vt,C),C.programs=dt.programs,b.capabilities=Bt,b.extensions=vt,b.properties=S,b.renderLists=zt,b.shadowMap=Ct,b.state=ct,b.info=C}rt(),y!==xn&&(M=new tx(y,e.width,e.height,s,r));const j=new Vv(b,P);this.xr=j,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(E){E!==void 0&&(ut=E,this.setSize(st,at,!1))},this.getSize=function(E){return E.set(st,at)},this.setSize=function(E,z,X=!0){if(j.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}st=E,at=z,e.width=Math.floor(E*ut),e.height=Math.floor(z*ut),X===!0&&(e.style.width=E+"px",e.style.height=z+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(st*ut,at*ut).floor()},this.setDrawingBufferSize=function(E,z,X){st=E,at=z,ut=X,e.width=Math.floor(E*X),e.height=Math.floor(z*X),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(y===xn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(W)},this.setViewport=function(E,z,X,H){E.isVector4?W.set(E.x,E.y,E.z,E.w):W.set(E,z,X,H),ct.viewport(k.copy(W).multiplyScalar(ut).round())},this.getScissor=function(E){return E.copy(et)},this.setScissor=function(E,z,X,H){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,z,X,H),ct.scissor(V.copy(et).multiplyScalar(ut).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(E){ct.setScissorTest(it=E)},this.setOpaqueSort=function(E){Gt=E},this.setTransparentSort=function(E){bt=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,X=!0){let H=0;if(E){let G=!1;if(D!==null){const _t=D.texture.format;G=g.has(_t)}if(G){const _t=D.texture.type,Et=m.has(_t),Mt=Lt.getClearColor(),It=Lt.getClearAlpha(),Nt=Mt.r,qt=Mt.g,$t=Mt.b;Et?(v[0]=Nt,v[1]=qt,v[2]=$t,v[3]=It,P.clearBufferuiv(P.COLOR,0,v)):(x[0]=Nt,x[1]=qt,x[2]=$t,x[3]=It,P.clearBufferiv(P.COLOR,0,x))}else H|=P.COLOR_BUFFER_BIT}z&&(H|=P.DEPTH_BUFFER_BIT),X&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",pe,!1),Lt.dispose(),zt.dispose(),nt.dispose(),S.dispose(),q.dispose(),At.dispose(),ht.dispose(),Tt.dispose(),dt.dispose(),j.dispose(),j.removeEventListener("sessionstart",th),j.removeEventListener("sessionend",eh),Hi.stop()};function Rt(E){E.preventDefault(),bh("WebGLRenderer: Context Lost."),N=!0}function Ht(){bh("WebGLRenderer: Context Restored."),N=!1;const E=C.autoReset,z=Ct.enabled,X=Ct.autoUpdate,H=Ct.needsUpdate,G=Ct.type;rt(),C.autoReset=E,Ct.enabled=z,Ct.autoUpdate=X,Ct.needsUpdate=H,Ct.type=G}function pe(E){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function oe(E){const z=E.target;z.removeEventListener("dispose",oe),ni(z)}function ni(E){ii(E),S.remove(E)}function ii(E){const z=S.get(E).programs;z!==void 0&&(z.forEach(function(X){dt.releaseProgram(X)}),E.isShaderMaterial&&dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,X,H,G,_t){z===null&&(z=tt);const Et=G.isMesh&&G.matrixWorld.determinant()<0,Mt=dd(E,z,X,H,G);ct.setMaterial(H,Et);let It=X.index,Nt=1;if(H.wireframe===!0){if(It=Y.getWireframeAttribute(X),It===void 0)return;Nt=2}const qt=X.drawRange,$t=X.attributes.position;let Ot=qt.start*Nt,le=(qt.start+qt.count)*Nt;_t!==null&&(Ot=Math.max(Ot,_t.start*Nt),le=Math.min(le,(_t.start+_t.count)*Nt)),It!==null?(Ot=Math.max(Ot,0),le=Math.min(le,It.count)):$t!=null&&(Ot=Math.max(Ot,0),le=Math.min(le,$t.count));const Ee=le-Ot;if(Ee<0||Ee===1/0)return;ht.setup(G,H,Mt,X,It);let be,he=Zt;if(It!==null&&(be=K.get(It),he=O,he.setIndex(be)),G.isMesh)H.wireframe===!0?(ct.setLineWidth(H.wireframeLinewidth*ft()),he.setMode(P.LINES)):he.setMode(P.TRIANGLES);else if(G.isLine){let Xe=H.linewidth;Xe===void 0&&(Xe=1),ct.setLineWidth(Xe*ft()),G.isLineSegments?he.setMode(P.LINES):G.isLineLoop?he.setMode(P.LINE_LOOP):he.setMode(P.LINE_STRIP)}else G.isPoints?he.setMode(P.POINTS):G.isSprite&&he.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ja("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))he.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Xe=G._multiDrawStarts,Dt=G._multiDrawCounts,dn=G._multiDrawCount,se=It?K.get(It).bytesPerElement:1,Pn=S.get(H).currentProgram.getUniforms();for(let Gn=0;Gn<dn;Gn++)Pn.setValue(P,"_gl_DrawID",Gn),he.render(Xe[Gn]/se,Dt[Gn])}else if(G.isInstancedMesh)he.renderInstances(Ot,Ee,G.count);else if(X.isInstancedBufferGeometry){const Xe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Dt=Math.min(X.instanceCount,Xe);he.renderInstances(Ot,Ee,Dt)}else he.render(Ot,Ee)};function Ql(E,z,X){E.transparent===!0&&E.side===on&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,ta(E,z,X),E.side=zi,E.needsUpdate=!0,ta(E,z,X),E.side=on):ta(E,z,X)}this.compile=function(E,z,X=null){X===null&&(X=E),w=nt.get(X),w.init(z),R.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),E!==X&&E.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights();const H=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const _t=G.material;if(_t)if(Array.isArray(_t))for(let Et=0;Et<_t.length;Et++){const Mt=_t[Et];Ql(Mt,X,G),H.add(Mt)}else Ql(_t,X,G),H.add(_t)}),w=R.pop(),H},this.compileAsync=function(E,z,X=null){const H=this.compile(E,z,X);return new Promise(G=>{function _t(){if(H.forEach(function(Et){S.get(Et).currentProgram.isReady()&&H.delete(Et)}),H.size===0){G(E);return}setTimeout(_t,10)}vt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let po=null;function fd(E){po&&po(E)}function th(){Hi.stop()}function eh(){Hi.start()}const Hi=new Bf;Hi.setAnimationLoop(fd),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(E){po=E,j.setAnimationLoop(E),E===null?Hi.stop():Hi.start()},j.addEventListener("sessionstart",th),j.addEventListener("sessionend",eh),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;const X=j.enabled===!0&&j.isPresenting===!0,H=M!==null&&(D===null||X)&&M.begin(b,D);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,z,D),w=nt.get(E,R.length),w.init(z),R.push(w),te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),xt.setFromProjectionMatrix(te,Zn,z.reversedDepth),wt=this.localClippingEnabled,yt=lt.init(this.clippingPlanes,wt),_=zt.get(E,T.length),_.init(),T.push(_),j.enabled===!0&&j.isPresenting===!0){const Et=b.xr.getDepthSensingMesh();Et!==null&&mo(Et,z,-1/0,b.sortObjects)}mo(E,z,0,b.sortObjects),_.finish(),b.sortObjects===!0&&_.sort(Gt,bt),J=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,J&&Lt.addToRenderList(_,E),this.info.render.frame++,yt===!0&&lt.beginShadows();const G=w.state.shadowsArray;if(Ct.render(G,E,z),yt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&M.hasRenderPass())===!1){const Et=_.opaque,Mt=_.transmissive;if(w.setupLights(),z.isArrayCamera){const It=z.cameras;if(Mt.length>0)for(let Nt=0,qt=It.length;Nt<qt;Nt++){const $t=It[Nt];ih(Et,Mt,E,$t)}J&&Lt.render(E);for(let Nt=0,qt=It.length;Nt<qt;Nt++){const $t=It[Nt];nh(_,E,$t,$t.viewport)}}else Mt.length>0&&ih(Et,Mt,E,z),J&&Lt.render(E),nh(_,E,z)}D!==null&&I===0&&(F.updateMultisampleRenderTarget(D),F.updateRenderTargetMipmap(D)),H&&M.end(b),E.isScene===!0&&E.onAfterRender(b,E,z),ht.resetDefaultState(),U=-1,B=null,R.pop(),R.length>0?(w=R[R.length-1],yt===!0&&lt.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?_=T[T.length-1]:_=null};function mo(E,z,X,H){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||xt.intersectsSprite(E)){H&&Z.setFromMatrixPosition(E.matrixWorld).applyMatrix4(te);const Et=At.update(E),Mt=E.material;Mt.visible&&_.push(E,Et,Mt,X,Z.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||xt.intersectsObject(E))){const Et=At.update(E),Mt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Z.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Z.copy(Et.boundingSphere.center)),Z.applyMatrix4(E.matrixWorld).applyMatrix4(te)),Array.isArray(Mt)){const It=Et.groups;for(let Nt=0,qt=It.length;Nt<qt;Nt++){const $t=It[Nt],Ot=Mt[$t.materialIndex];Ot&&Ot.visible&&_.push(E,Et,Ot,X,Z.z,$t)}}else Mt.visible&&_.push(E,Et,Mt,X,Z.z,null)}}const _t=E.children;for(let Et=0,Mt=_t.length;Et<Mt;Et++)mo(_t[Et],z,X,H)}function nh(E,z,X,H){const{opaque:G,transmissive:_t,transparent:Et}=E;w.setupLightsView(X),yt===!0&&lt.setGlobalState(b.clippingPlanes,X),H&&ct.viewport(k.copy(H)),G.length>0&&Qr(G,z,X),_t.length>0&&Qr(_t,z,X),Et.length>0&&Qr(Et,z,X),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ih(E,z,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){const Ot=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new Kn(1,1,{generateMipmaps:!0,type:Ot?Mi:xn,minFilter:mi,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace})}const _t=w.state.transmissionRenderTarget[H.id],Et=H.viewport||k;_t.setSize(Et.z*b.transmissionResolutionScale,Et.w*b.transmissionResolutionScale);const Mt=b.getRenderTarget(),It=b.getActiveCubeFace(),Nt=b.getActiveMipmapLevel();b.setRenderTarget(_t),b.getClearColor($),ot=b.getClearAlpha(),ot<1&&b.setClearColor(16777215,.5),b.clear(),J&&Lt.render(X);const qt=b.toneMapping;b.toneMapping=$n;const $t=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),yt===!0&&lt.setGlobalState(b.clippingPlanes,H),Qr(E,X,H),F.updateMultisampleRenderTarget(_t),F.updateRenderTargetMipmap(_t),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let le=0,Ee=z.length;le<Ee;le++){const be=z[le],{object:he,geometry:Xe,material:Dt,group:dn}=be;if(Dt.side===on&&he.layers.test(H.layers)){const se=Dt.side;Dt.side=fn,Dt.needsUpdate=!0,sh(he,X,H,Xe,Dt,dn),Dt.side=se,Dt.needsUpdate=!0,Ot=!0}}Ot===!0&&(F.updateMultisampleRenderTarget(_t),F.updateRenderTargetMipmap(_t))}b.setRenderTarget(Mt,It,Nt),b.setClearColor($,ot),$t!==void 0&&(H.viewport=$t),b.toneMapping=qt}function Qr(E,z,X){const H=z.isScene===!0?z.overrideMaterial:null;for(let G=0,_t=E.length;G<_t;G++){const Et=E[G],{object:Mt,geometry:It,group:Nt}=Et;let qt=Et.material;qt.allowOverride===!0&&H!==null&&(qt=H),Mt.layers.test(X.layers)&&sh(Mt,z,X,It,qt,Nt)}}function sh(E,z,X,H,G,_t){E.onBeforeRender(b,z,X,H,G,_t),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(b,z,X,H,E,_t),G.transparent===!0&&G.side===on&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,b.renderBufferDirect(X,z,H,G,E,_t),G.side=zi,G.needsUpdate=!0,b.renderBufferDirect(X,z,H,G,E,_t),G.side=on):b.renderBufferDirect(X,z,H,G,E,_t),E.onAfterRender(b,z,X,H,G,_t)}function ta(E,z,X){z.isScene!==!0&&(z=tt);const H=S.get(E),G=w.state.lights,_t=w.state.shadowsArray,Et=G.state.version,Mt=dt.getParameters(E,G.state,_t,z,X),It=dt.getProgramCacheKey(Mt);let Nt=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,H.fog=z.fog;const qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=q.get(E.envMap||H.environment,qt),H.envMapRotation=H.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",oe),Nt=new Map,H.programs=Nt);let $t=Nt.get(It);if($t!==void 0){if(H.currentProgram===$t&&H.lightsStateVersion===Et)return ah(E,Mt),$t}else Mt.uniforms=dt.getUniforms(E),E.onBeforeCompile(Mt,b),$t=dt.acquireProgram(Mt,It),Nt.set(It,$t),H.uniforms=Mt.uniforms;const Ot=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ot.clippingPlanes=lt.uniform),ah(E,Mt),H.needsLights=md(E),H.lightsStateVersion=Et,H.needsLights&&(Ot.ambientLightColor.value=G.state.ambient,Ot.lightProbe.value=G.state.probe,Ot.directionalLights.value=G.state.directional,Ot.directionalLightShadows.value=G.state.directionalShadow,Ot.spotLights.value=G.state.spot,Ot.spotLightShadows.value=G.state.spotShadow,Ot.rectAreaLights.value=G.state.rectArea,Ot.ltc_1.value=G.state.rectAreaLTC1,Ot.ltc_2.value=G.state.rectAreaLTC2,Ot.pointLights.value=G.state.point,Ot.pointLightShadows.value=G.state.pointShadow,Ot.hemisphereLights.value=G.state.hemi,Ot.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ot.spotLightMatrix.value=G.state.spotLightMatrix,Ot.spotLightMap.value=G.state.spotLightMap,Ot.pointShadowMatrix.value=G.state.pointShadowMatrix),H.currentProgram=$t,H.uniformsList=null,$t}function rh(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=ka.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function ah(E,z){const X=S.get(E);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function dd(E,z,X,H,G){z.isScene!==!0&&(z=tt),F.resetTextureUnits();const _t=z.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?z.environment:null,Mt=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:nr,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Nt=q.get(H.envMap||Et,It),qt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$t=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ot=!!X.morphAttributes.position,le=!!X.morphAttributes.normal,Ee=!!X.morphAttributes.color;let be=$n;H.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(be=b.toneMapping);const he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Xe=he!==void 0?he.length:0,Dt=S.get(H),dn=w.state.lights;if(yt===!0&&(wt===!0||E!==B)){const De=E===B&&H.id===U;lt.setState(H,E,De)}let se=!1;H.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==dn.state.version||Dt.outputColorSpace!==Mt||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Nt||H.fog===!0&&Dt.fog!==_t||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==lt.numPlanes||Dt.numIntersection!==lt.numIntersection)||Dt.vertexAlphas!==qt||Dt.vertexTangents!==$t||Dt.morphTargets!==Ot||Dt.morphNormals!==le||Dt.morphColors!==Ee||Dt.toneMapping!==be||Dt.morphTargetsCount!==Xe)&&(se=!0):(se=!0,Dt.__version=H.version);let Pn=Dt.currentProgram;se===!0&&(Pn=ta(H,z,G));let Gn=!1,Wi=!1,vs=!1;const ue=Pn.getUniforms(),Be=Dt.uniforms;if(ct.useProgram(Pn.program)&&(Gn=!0,Wi=!0,vs=!0),H.id!==U&&(U=H.id,Wi=!0),Gn||B!==E){ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ue.setValue(P,"projectionMatrix",E.projectionMatrix),ue.setValue(P,"viewMatrix",E.matrixWorldInverse);const wi=ue.map.cameraPosition;wi!==void 0&&wi.setValue(P,Ut.setFromMatrixPosition(E.matrixWorld)),Bt.logarithmicDepthBuffer&&ue.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ue.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),B!==E&&(B=E,Wi=!0,vs=!0)}if(Dt.needsLights&&(dn.state.directionalShadowMap.length>0&&ue.setValue(P,"directionalShadowMap",dn.state.directionalShadowMap,F),dn.state.spotShadowMap.length>0&&ue.setValue(P,"spotShadowMap",dn.state.spotShadowMap,F),dn.state.pointShadowMap.length>0&&ue.setValue(P,"pointShadowMap",dn.state.pointShadowMap,F)),G.isSkinnedMesh){ue.setOptional(P,G,"bindMatrix"),ue.setOptional(P,G,"bindMatrixInverse");const De=G.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ue.setValue(P,"boneTexture",De.boneTexture,F))}G.isBatchedMesh&&(ue.setOptional(P,G,"batchingTexture"),ue.setValue(P,"batchingTexture",G._matricesTexture,F),ue.setOptional(P,G,"batchingIdTexture"),ue.setValue(P,"batchingIdTexture",G._indirectTexture,F),ue.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&ue.setValue(P,"batchingColorTexture",G._colorsTexture,F));const bi=X.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&St.update(G,X,Pn),(Wi||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,ue.setValue(P,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&z.environment!==null&&(Be.envMapIntensity.value=z.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=qv()),Wi&&(ue.setValue(P,"toneMappingExposure",b.toneMappingExposure),Dt.needsLights&&pd(Be,vs),_t&&H.fog===!0&&Ft.refreshFogUniforms(Be,_t),Ft.refreshMaterialUniforms(Be,H,ut,at,w.state.transmissionRenderTarget[E.id]),ka.upload(P,rh(Dt),Be,F)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ka.upload(P,rh(Dt),Be,F),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ue.setValue(P,"center",G.center),ue.setValue(P,"modelViewMatrix",G.modelViewMatrix),ue.setValue(P,"normalMatrix",G.normalMatrix),ue.setValue(P,"modelMatrix",G.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const De=H.uniformsGroups;for(let wi=0,_s=De.length;wi<_s;wi++){const oh=De[wi];Tt.update(oh,Pn),Tt.bind(oh,Pn)}}return Pn}function pd(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function md(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,z,X){const H=S.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),S.get(E.texture).__webglTexture=z,S.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const X=S.get(E);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};const gd=P.createFramebuffer();this.setRenderTarget=function(E,z=0,X=0){D=E,A=z,I=X;let H=null,G=!1,_t=!1;if(E){const Mt=S.get(E);if(Mt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(P.FRAMEBUFFER,Mt.__webglFramebuffer),k.copy(E.viewport),V.copy(E.scissor),Q=E.scissorTest,ct.viewport(k),ct.scissor(V),ct.setScissorTest(Q),U=-1;return}else if(Mt.__webglFramebuffer===void 0)F.setupRenderTarget(E);else if(Mt.__hasExternalTextures)F.rebindTextures(E,S.get(E.texture).__webglTexture,S.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const qt=E.depthTexture;if(Mt.__boundDepthTexture!==qt){if(qt!==null&&S.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(E)}}const It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(_t=!0);const Nt=S.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[z])?H=Nt[z][X]:H=Nt[z],G=!0):E.samples>0&&F.useMultisampledRTT(E)===!1?H=S.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?H=Nt[X]:H=Nt,k.copy(E.viewport),V.copy(E.scissor),Q=E.scissorTest}else k.copy(W).multiplyScalar(ut).floor(),V.copy(et).multiplyScalar(ut).floor(),Q=it;if(X!==0&&(H=gd),ct.bindFramebuffer(P.FRAMEBUFFER,H)&&ct.drawBuffers(E,H),ct.viewport(k),ct.scissor(V),ct.setScissorTest(Q),G){const Mt=S.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,Mt.__webglTexture,X)}else if(_t){const Mt=z;for(let It=0;It<E.textures.length;It++){const Nt=S.get(E.textures[It]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+It,Nt.__webglTexture,X,Mt)}}else if(E!==null&&X!==0){const Mt=S.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mt.__webglTexture,X)}U=-1},this.readRenderTargetPixels=function(E,z,X,H,G,_t,Et,Mt=0){if(!(E&&E.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=S.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(It=It[Et]),It){ct.bindFramebuffer(P.FRAMEBUFFER,It);try{const Nt=E.textures[Mt],qt=Nt.format,$t=Nt.type;if(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt),!Bt.textureFormatReadable(qt)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable($t)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-H&&X>=0&&X<=E.height-G&&P.readPixels(z,X,H,G,pt.convert(qt),pt.convert($t),_t)}finally{const Nt=D!==null?S.get(D).__webglFramebuffer:null;ct.bindFramebuffer(P.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,z,X,H,G,_t,Et,Mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=S.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(It=It[Et]),It)if(z>=0&&z<=E.width-H&&X>=0&&X<=E.height-G){ct.bindFramebuffer(P.FRAMEBUFFER,It);const Nt=E.textures[Mt],qt=Nt.format,$t=Nt.type;if(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt),!Bt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ot=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ot),P.bufferData(P.PIXEL_PACK_BUFFER,_t.byteLength,P.STREAM_READ),P.readPixels(z,X,H,G,pt.convert(qt),pt.convert($t),0);const le=D!==null?S.get(D).__webglFramebuffer:null;ct.bindFramebuffer(P.FRAMEBUFFER,le);const Ee=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await u0(P,Ee,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ot),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,_t),P.deleteBuffer(Ot),P.deleteSync(Ee),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,X=0){const H=Math.pow(2,-X),G=Math.floor(E.image.width*H),_t=Math.floor(E.image.height*H),Et=z!==null?z.x:0,Mt=z!==null?z.y:0;F.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Et,Mt,G,_t),ct.unbindTexture()};const xd=P.createFramebuffer(),vd=P.createFramebuffer();this.copyTextureToTexture=function(E,z,X=null,H=null,G=0,_t=0){let Et,Mt,It,Nt,qt,$t,Ot,le,Ee;const be=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(X!==null)Et=X.max.x-X.min.x,Mt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Nt=X.min.x,qt=X.min.y,$t=X.isBox3?X.min.z:0;else{const Be=Math.pow(2,-G);Et=Math.floor(be.width*Be),Mt=Math.floor(be.height*Be),E.isDataArrayTexture?It=be.depth:E.isData3DTexture?It=Math.floor(be.depth*Be):It=1,Nt=0,qt=0,$t=0}H!==null?(Ot=H.x,le=H.y,Ee=H.z):(Ot=0,le=0,Ee=0);const he=pt.convert(z.format),Xe=pt.convert(z.type);let Dt;z.isData3DTexture?(F.setTexture3D(z,0),Dt=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(F.setTexture2DArray(z,0),Dt=P.TEXTURE_2D_ARRAY):(F.setTexture2D(z,0),Dt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);const dn=P.getParameter(P.UNPACK_ROW_LENGTH),se=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Pn=P.getParameter(P.UNPACK_SKIP_PIXELS),Gn=P.getParameter(P.UNPACK_SKIP_ROWS),Wi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),P.pixelStorei(P.UNPACK_SKIP_ROWS,qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$t);const vs=E.isDataArrayTexture||E.isData3DTexture,ue=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const Be=S.get(E),bi=S.get(z),De=S.get(Be.__renderTarget),wi=S.get(bi.__renderTarget);ct.bindFramebuffer(P.READ_FRAMEBUFFER,De.__webglFramebuffer),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let _s=0;_s<It;_s++)vs&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S.get(E).__webglTexture,G,$t+_s),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S.get(z).__webglTexture,_t,Ee+_s)),P.blitFramebuffer(Nt,qt,Et,Mt,Ot,le,Et,Mt,P.DEPTH_BUFFER_BIT,P.NEAREST);ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||S.has(E)){const Be=S.get(E),bi=S.get(z);ct.bindFramebuffer(P.READ_FRAMEBUFFER,xd),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,vd);for(let De=0;De<It;De++)vs?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.__webglTexture,G,$t+De):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Be.__webglTexture,G),ue?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bi.__webglTexture,_t,Ee+De):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bi.__webglTexture,_t),G!==0?P.blitFramebuffer(Nt,qt,Et,Mt,Ot,le,Et,Mt,P.COLOR_BUFFER_BIT,P.NEAREST):ue?P.copyTexSubImage3D(Dt,_t,Ot,le,Ee+De,Nt,qt,Et,Mt):P.copyTexSubImage2D(Dt,_t,Ot,le,Nt,qt,Et,Mt);ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ue?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Dt,_t,Ot,le,Ee,Et,Mt,It,he,Xe,be.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(Dt,_t,Ot,le,Ee,Et,Mt,It,he,be.data):P.texSubImage3D(Dt,_t,Ot,le,Ee,Et,Mt,It,he,Xe,be):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,_t,Ot,le,Et,Mt,he,Xe,be.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,_t,Ot,le,be.width,be.height,he,be.data):P.texSubImage2D(P.TEXTURE_2D,_t,Ot,le,Et,Mt,he,Xe,be);P.pixelStorei(P.UNPACK_ROW_LENGTH,dn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,se),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Wi),_t===0&&z.generateMipmaps&&P.generateMipmap(Dt),ct.unbindTexture()},this.initRenderTarget=function(E){S.get(E).__webglFramebuffer===void 0&&F.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?F.setTextureCube(E,0):E.isData3DTexture?F.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?F.setTexture2DArray(E,0):F.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){A=0,I=0,D=null,ct.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}function ql(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function $r(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function Kr(i,t=!1){const e=new ep(i.canvas);return e.colorSpace=sn,t&&(e.wrapS=e.wrapT=us),e.anisotropy=4,e}function Sn(i,t,e,n,s,r,a=1){i.strokeStyle=r,i.lineWidth=a,i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}function Wf(i,t){const{width:e,height:n}=i.canvas,s=i.getImageData(0,0,e,n),r=s.data,a=ql(493);for(let o=0;o<r.length;o+=4){const c=(a()+a()-1)*t;r[o]+=c,r[o+1]+=c,r[o+2]+=c}i.putImageData(s,0,0)}function jv(){const i=$r(384,384),t=ql(225);i.fillStyle="#808080",i.fillRect(0,0,384,384);for(let n=0;n<18e3;n++){const s=t()*384,r=t()*384,a=.25+t()**3*2.3;i.fillStyle=t()<.7?"#1212124b":"#eeeeee76",i.fillRect(s,r,a,a*.71),i.fillStyle="#f1f1f152",i.fillRect(s-1,r-1,a,.45)}Wf(i,61);const e=Kr(i,!0);return e.colorSpace="",e}function Zv(){const i=$r(512,512),t=ql(1853);i.fillStyle="#76736a",i.fillRect(0,0,512,512);for(let n=0;n<16;n++)for(let s=-1;s<8;s++){const r=s*64+n%2*32,a=n*32;i.fillStyle="hsl("+(24+t()*25)+",9%,"+(62+t()*10)+"%)",i.fillRect(r+1,a+1,63,31),Sn(i,r+1,a+2,r+63,a+2,"#e2ded5",1.3)}for(const n of[8,95])for(let s=0;s<(n===8?8:16);s++){const r=n===8?64:32,a=n===8?24:21;if(i.fillStyle="#6f716a",i.fillRect(n-1,s*r,a+2,r),i.fillStyle=n===8?"#bcb9af":"#b09967",i.fillRect(n,s*r+1,a,r-2),n===95)for(let o=0;o<4;o++)Sn(i,n+3+o*5,s*r+3,n+3+o*5,s*r+r-3,"#817452",2)}for(let n=0;n<8;n++)i.fillStyle=n%3?"#b2aea1":"#a19e93",i.fillRect(0,n*64,8,63);const e=i.createLinearGradient(0,0,512,0);return e.addColorStop(0,"#322c2700"),e.addColorStop(.46,"#37302709"),e.addColorStop(.96,"#17203094"),i.fillStyle=e,i.fillRect(0,0,512,512),Wf(i,31),Kr(i,!0)}function $v(){const i=$r(512,128);for(let t=0;t<16;t++){const e=16+t*32;Sn(i,e,3,e,125,"#444b4c",3.5),Sn(i,e-1,3,e-1,125,"#858684",1),t%2===0?(Sn(i,e,60,e+32,14,"#495250",3),Sn(i,e,60,e+32,105,"#404d50",3)):(Sn(i,e,14,e+32,60,"#495250",3),Sn(i,e,105,e+32,60,"#404d50",3))}return Sn(i,0,13,512,13,"#414b4a",4),Sn(i,0,106,512,106,"#414b4a",4),Kr(i)}function Kv(){const i=$r(512,190);return i.fillStyle="#205184",i.fillRect(0,0,512,190),i.strokeStyle="white",i.lineWidth=5,i.strokeRect(7,7,498,176),i.fillStyle="white",i.font="bold 55px Arial",i.fillText("Beşiktaş",35,79),i.fillText("Ortaköy",35,149),i.fillRect(420,54,11,93),Sn(i,396,82,425,47,"white",11),Sn(i,454,82,425,47,"white",11),i.fillStyle="#23634d",i.fillRect(289,34,87,52),i.font="bold 32px Arial",i.fillStyle="white",i.fillText("E-5",304,71),Kr(i)}function Yl(){const i=$r(128,128),t=i.createRadialGradient(64,64,0,64,64,63);return t.addColorStop(0,"#070b19d0"),t.addColorStop(.56,"#070b1963"),t.addColorStop(1,"#10172500"),i.fillStyle=t,i.fillRect(0,0,128,128),Kr(i)}const dl=44,jl=i=>(i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),(i^i>>>16)>>>0),Cu=[10048324,4153955,16051420,5793607,12747846,7767445,3424084,10455157,5785666],Ru=[3553080,3623006,7038555,3686214,4538430,5728377],Pu=[13207136,14261112,10906702,14723453,13012848],Lu=[3418145,6571569,2565664,4403239,8880250],Jv=new L(0,1,0),cc=new L,Li=new Me,lc=[-1,1],Iu=Math.PI*2;class Qv{parts=Array.from({length:dl},()=>new Kt);colors=new Uint32Array(dl);shoes=[new L,new L];count=0;id=0;activity="walk";scale=1;width=1;x=0;station=0;yaw=0;lastUpdate=-1/0;visible=!1;detailed=!1;shirt=0;pants=0;skin=0;hair=0;style=0;offset=0;assign(t,e){const n=jl(t+175);this.id=t,this.activity=e,this.lastUpdate=-1/0,this.style=e==="couple"?t%16===1?5:2:n%8,this.offset=n%251*.114,this.shirt=e==="run"?4216938:Cu[(n>>>4)%Cu.length],this.pants=Ru[(n>>>9)%Ru.length],this.skin=Pu[(n>>>13)%Pu.length],this.hair=Lu[(n>>>17)%Lu.length],this.scale=.907+.157*((n>>>20)%101)/100,this.width=(e==="run"?.86:.9)+(n>>>14)%9*.032}store(t){Li.updateMatrix(),this.parts[this.count].copy(Li.matrix),this.colors[this.count++]=t}solid(t,e,n,s,r,a,o,c=0,l=0,h=0){Li.position.set(t,e,n),Li.scale.set(s,r,a),Li.rotation.set(c,l,h,"YXZ"),this.store(o)}link(t,e,n,s,r,a,o,c,l=o){cc.set(s-t,r-e,a-n),Li.position.set((t+s)*.5,(e+r)*.5,(n+a)*.5),Li.scale.set(o,cc.length()+o*.23,l),Li.quaternion.setFromUnitVectors(Jv,cc.normalize()),this.store(c)}pose(t,e,n,s){this.count=0,this.lastUpdate=t,this.detailed=s;const{activity:r,width:a,style:o,skin:c,shirt:l,pants:h,hair:u,offset:f}=this,d=r==="sit",p=r==="run",y=r==="fish",g=e>0,m=!p&&(o===0||o===4||y),v=!m&&(p||o===1||o===3),x=o===1||o===5||o===6,_=p&&(o&1)===0,w=t*1.92+f,T=Math.sin(w),R=(p?2.04:1.38)*this.scale,M=t*e/R+f,b=M%1*Iu,N=g?Math.cos(2*b)*(p?-.043:-.019):.002*T,A=g?.024*Math.sin(b):.012*Math.sin(t+f),I=d?.555/this.scale:(g?.894:.929)+N,D=(d?.102:p?.133:y?.072:.034)+.006*T,U=I+.493+.005*T,B=(x?.175:.195)*a,k=g?.054*Math.cos(b):.016*Math.sin(w*.65),V=y?.5+.105*Math.sin(.94*t+f)+.16*Math.pow(Math.max(0,Math.sin(.67*t+f)),9):0;for(const ut of lc){const Gt=(M+(ut===1?.5:0))%1,bt=p?.344:.54,W=Math.max(0,(Gt-bt)/(1-bt)),et=Math.sin(W*Math.PI),it=Gt<=bt?(.5*bt-Gt)*R/this.scale:((W*W*(3-2*W)-.5)*bt-.035*Math.sin(Iu*W))*R/this.scale,xt=g?it:d?.51+ut*.047:ut*.073,yt=g?et*(1.46-W)*(p?.294:.112):0,wt=.092+yt-n*Math.cos(this.yaw)*xt,te=I-wt,Ut=xt,Z=Math.hypot(te,Ut),tt=Math.sqrt(Math.max(4e-4,.423**2-.25*Z*Z))/Z,J=(I+wt)*.5+Ut*tt,ft=.5*xt+te*tt,P=ut*(g?.088:.115);this.link(P,J,ft,A+ut*.083*a,I,0,.159*a,h,.177*a),this.link(P*1.06,wt,xt,P,J,ft,.113*a,_?c:h,.127*a);const Pt=g?et*(p?.84:.43)*(1-W):0;this.shoes[ut<0?0:1].set(P*1.06,yt,xt+.047),this.solid(P*1.06,wt-.034,xt+.042,.11,.108,.256,p?12434352:3420979,Pt,ut*.055),s&&(this.solid(P*1.06,wt-.073,xt+.051,.116,.033,.26,12367272,Pt),_&&this.solid(P,wt+.056,xt,.109,.091,.109,15197657))}this.solid(A,I-.003,0,.351*a,.198,.238,h),m&&!d&&this.solid(A,I-.032,0,.384*a,.281,.298,l),this.link(A,I-.011,0,A*.6,U+.022,D,(x?.335:.382)*a,l,(m?.289:.247)*a),s&&(this.solid(A*.61,U-.028,D,B*2+.038,.154,.227,l),p&&(this.solid(A,I+.132,.024,.366*a,.044,.256,10900530),this.solid(A*.6,U-.152,D+.115,.157,.084,.019,15000028,.23)),o===5&&!p&&(this.solid(A*.6,U+.043,D,.241,.091,.247,12947022),this.link(A+.034,U-.27,D+.117,A+.025,U+.043,D+.104,.069,12352323,.035)),(m||o===2)&&(this.link(A,I+.013,.133*a,A*.6,U,D+.134*a,.018,3159607),this.solid(A*.61,U+.038,D,.211,.068,.216,m?4604988:12696747)),(o===2||o===5)&&g&&!p&&(this.solid(A,I+.313,D-.198,.286,.367,.161,4341047,.1),this.solid(A,I+.242,D-.273,.227,.151,.07,5852224,.1)),o===3&&!g&&!d&&this.solid(A+.188,I-.065,.05,.117,.205,.242,6768181,-.11));const Q=r==="phone"?.44+.058*T:r==="talk"?.075*T:.055+.026*T,$=.198*Math.sin(t*.77+f)+(r==="couple"?-.34:0),ot=A*.5,st=U+.232,at=D+.03+.115*Q;if(this.link(A*.6,U,D,ot,st-.076,at,.115,c),this.solid(ot,st,at,.179,.223,.197,c,Q,$),this.solid(ot,st+.076,at-.024,.192,.118,.211,u,Q,$),s){this.solid(ot,st+.019,at-.084,.172,.157,.079,u,Q,$),this.solid(ot+.096*$,st-.019,at+.095,.035,.051,.043,c,Q,$);for(const ut of lc)this.solid(ot+.085*ut,st-.013,at-.01,.032,.056,.04,c),this.solid(ot+.035*ut+$*.088,st+.012-Q*.083,at+.086-ut*$*.035,.046,.009,.021,5258291,Q,$);x?(this.solid(ot,st+.027,at-.129,.112,.13,.095,u),this.solid(ot,st-.068,at-.156,.078,.18,.086,u,.28+.14*k)):y||o===7?(this.solid(ot,st+.103,at,.215,.104,.23,3424842),this.solid(ot,st+.071,at+.1,.204,.021,.184,2700864,.09)):o===0&&this.solid(ot,st-.078,at+.032,.165,.071,.142,u,Q)}for(const ut of lc){const Gt=A*.6+ut*B,bt=ut*Math.cos(b-.095),W=Gt+ut*(.034+.012*T),et=U-(d?.217:.268)+(g?.039*bt*bt:0),it=D+k*ut+(g?(p?.188:.133)*bt:d?.198:y?.072:.024);let xt=W,yt=et-.259,wt=it+.061+.012*T;if(g)wt=it+(p?.224:.102)+.105*bt,yt=et+(p?.132*bt:-.216+.062*bt),xt-=ut*.068;else if(y){const te=.32+.085*ut;xt=.038*ut,yt=1.09+V*.26+.076*ut*Math.sin(V),wt=te+D}else d?(xt=ut*.107,yt=I+.085,wt=.362+.044*ut):r==="talk"&&ut===1?(xt+=.086*Math.sin(w*.9),yt=et+.025+.124*T,wt=it+.234):r==="phone"?(xt=ut*.045,yt=U-.131+ut*.017*T,wt=D+.246):r==="view"&&(xt=W-.028*ut,yt=1.092/this.scale,wt=.408);this.link(W,et,it,Gt,U,D+k*ut,(m?.132:.116)*a,l),this.link(xt,yt,wt,W,et,it,.098*a,v?c:l),s&&this.solid(xt,yt-.018,wt,.075,.119,.088,c,g?-.31:-.63)}if(r==="phone"&&s&&this.solid(0,U-.111,D+.243,.089,.148,.024,2369324,-.43),y){const ut=D+.32,Gt=1.09+V*.26,bt=Gt+2.67*Math.sin(V),W=ut+2.67*Math.cos(V);this.link(.012,Gt-.16,ut-.29,0,bt,W,.032,3420459),s&&(this.solid(.018,Gt-.035,ut,.04,.203,.04,9130801,Math.PI/2-V),this.solid(.016,Gt-.077,ut,.117,.096,.102,8876616),this.link(0,bt,W,.02,-.28,W+.42,.009,10399144),this.solid(.467,.162,.065,.294,.322,.294,12434867),this.solid(.467,.31,.065,.306,.047,.306,4477006))}}}const Cn=36,Dr=4.4,Du=3.28,t_=i=>Cn*i+(i===0?5.35:3.2+jl(i+434)%35*.1),Di=(i,t)=>de(i)+t*Oi(i),Va=i=>jl(i)%100/100;function gn(i,t=0){let e=Math.imul(i+19+t*733,73244475);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}const pl=2*Cn+1,Xf=i=>{const t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)};class e_{index=NaN;count=0;props=Array.from({length:18},()=>({}));path=new Float32Array(4*pl);routed=!1;add(t,e,n,s,r,a,o=0,c=0){const l=this.props[this.count++];l.kind=t,l.side=e,l.station=n,l.offset=s,l.halfWidth=r,l.halfDepth=a,l.index=o,l.yaw=cs(n)+c}place(t){this.index=t,this.count=0,this.routed=!1;const e=t*Cn;for(let c=t*2;c<t*2+2;c++){const l=c*18+6;c%5!==4&&this.add("tree",-1,l+gn(c,9)*7-3,1.21+gn(c,4)*.63,.54,.67,c),c>=3&&c%2===1&&gn(c,5)<.82&&this.add("tree",1,l+gn(c,8)*2-1,3.59,.54,.67,c),c%2===0&&this.add("lamp",-1,l+6,.58,.2,.2),c>1&&c%2!==0&&this.add("lamp",1,l+6,.58,.2,.2),c%9===1&&this.add("sign",-1,l,.65,.15,.15)}this.add("rail",1,e+18,Dr,.18,18);const n=t_(t);this.add("bench",1,n,Du,.29,1.08),this.add("bin",1,n+1.88,3.38,.27,.27),this.add("light",1,e+28,3.83,.15,.15);const s=t*16;t%5!==3&&this.add("sit",1,n,Du,.23,.36,s+5,Math.PI/2);const r=t%3!==2,a=e+9.1+Va(t+781)*2;this.add(r?"fish":"phone",1,a,3.88,.33,.35,s+6,Math.PI/2),r&&this.add("bucket",1,a+.46,3.94,.18,.18),this.add(t%2===0?"view":"phone",1,e+17+Va(t+494)*2,3.91,.32,.36,s+7,Math.PI/2-.12);const o=e+7+Va(t+924)*9;t%3!==2?(this.add("talk",-1,o,4.55,.34,.34,s+8,Math.PI-.2),this.add("talk",-1,o+1.12,4.49,.34,.34,s+9,-.24)):this.add("phone",-1,o,4.5,.33,.34,s+8,.86)}avoid(t){const e=this.index*Cn;for(let n=0;n<t.count;n++){const s=t.props[n],r=s.halfDepth+.76,a=s.station-e,o=Math.max(0,Math.floor((a-r-3.6)*2)),c=Math.min(pl-1,Math.ceil((a+r+3.6)*2)),l=s.offset<2,h=s.halfWidth+.425;for(let u=o;u<=c;u++){const f=1-Xf((Math.abs(u*.5-a)-r)/3.6),d=u*4+(s.side===1?0:2);if(l){const p=s.side===1?1:1.9;this.path[d]=Math.max(this.path[d],p+(s.offset+h-p)*f)}else{const p=s.side===1?3.29:3.99;this.path[d+1]=Math.min(this.path[d+1],p+(s.offset-h-p)*f)}}}}}class n_{cells=Array.from({length:12},()=>new e_);block(t){const e=this.cells[(t%12+12)%12];return e.index!==t&&e.place(t),e}offset(t,e,n){const s=Math.floor(t/Cn),r=this.block(s);if(!r.routed){for(let d=0;d<r.path.length;d+=4)r.path[d]=1,r.path[d+1]=3.29,r.path[d+2]=1.9,r.path[d+3]=3.99;for(let d=s-1;d<=s+1;d++)r.avoid(this.block(d));r.routed=!0}const a=(t-s*Cn)*2,o=Math.min(pl-2,Math.floor(a)),c=a-o,l=o*4+(e>=3?2:0),h=r.path[l]*(1-c)+r.path[l+4]*c,u=r.path[l+1]*(1-c)+r.path[l+5]*c;if(e<=2){const d=Math.max(0,u-h-1.49);return e===0?h+d*.53*(1-n):h+.745*e+d*(.07+.85*n)}const f=Math.max(0,u-h-.84);return e===3?h+f*(.47-.39*n):u-f*(.48-.39*n)}}const hc=[{lane:0,gap:44,speed:-2.69,start:21},{lane:1,gap:27,speed:1.25,start:12},{lane:3,gap:26,speed:-1.41,start:14},{lane:4,gap:31,speed:1.28,start:23}];function qf(i,t,e){return i.start+i.speed*e+i.gap*t+Va(246+16*t+i.lane)*5-2.5}function i_(i,t,e){const n=Math.round((t-i.start-i.speed*e)/i.gap),s=Math.abs(t-qf(i,n,e));return 1-Xf((s-1.7)/5.6)}const s_={low:{end:53,detail:21,hz:20},medium:{end:82,detail:34,hz:30},high:{end:104,detail:44,hz:50}},Ga=48,r_=new Vt,Ke=new Me,Ra=new Kt,Pa=new L;function Uu(i){const t=new Bn(.49,.4,1,i?8:5,i?3:1);if(i){const n=t.getAttribute("position");for(let s=0;s<n.count;s++){const r=n.getY(s),a=Math.abs(r)>.45,o=a?.75:1.07;n.setXYZ(s,n.getX(s)*o,a?r:r*2.11,n.getZ(s)*o)}t.computeVertexNormals()}const e=new xs(t,new _i,Ga*dl);return e.frustumCulled=!1,e.instanceMatrix.setUsage(jn),e.count=0,e}function uc(i){i.visible=i.count>0;const t=i.instanceMatrix;t.clearUpdateRanges(),t.addUpdateRange(0,i.count*16),t.needsUpdate=!0;const e=i.instanceColor;e&&(e.clearUpdateRanges(),e.addUpdateRange(0,i.count*3),e.needsUpdate=!0)}class a_{root=new On;actors=new Map;paths=new n_;spare=Array.from({length:Ga},()=>new Qv);near=Uu(!0);far=Uu(!1);contacts;time=0;distance=0;end=0;level=0;detail=0;hz=0;incident;stopped=new Set;bystanders=Array.from({length:Ga},()=>({}));constructor(t){this.contacts=new xs(new Fe().rotateX(-Math.PI/2),new cn({map:t,transparent:!0,depthWrite:!1,opacity:.82}),Ga*3),this.contacts.frustumCulled=!1,this.contacts.instanceMatrix.setUsage(jn),this.root.add(this.near,this.far,this.contacts)}animate(t,e,n,s,r,a){this.incident=a,a||this.stopped.clear();const o=s_[s];this.time+=t,this.distance=e,this.level=Bi(e),this.end=Math.min(o.end,n-.5,r?72:1/0),this.detail=o.detail,this.hz=r?Math.min(24,o.hz):o.hz,this.near.count=this.far.count=this.contacts.count=0;for(const[c,l]of this.actors)l.station<e-7||l.station>e+this.end+1?(this.actors.delete(c),this.spare.push(l)):l.visible=!1;for(let c=0;c<hc.length;c++)this.flow(hc[c],hc[c^1]);for(let c=Math.floor((e-7)/Cn);c<=(e+this.end)/Cn;c++){const l=this.paths.block(c);for(let h=0;h<l.count;h++){const u=l.props[h];switch(u.kind){case"sit":case"fish":case"view":case"talk":case"phone":this.actor(u.index,u.kind,u.station,Di(u.station,u.side)+u.offset*u.side,u.yaw)}}}for(const[c,l]of this.actors)l.visible||(this.actors.delete(c),this.spare.push(l));uc(this.near),uc(this.far),uc(this.contacts)}fallBoxes(t,e){let n=0;for(const s of this.actors.values()){const r=this.distance-s.station;if(Math.abs(r-e.z)>6||Math.abs(s.x-e.x)>5)continue;const a=this.bystanders[n++];a.x=s.x,a.z=r,a.yaw=s.yaw,a.height=(s.activity==="sit"?1.36:1.83)*s.scale+.18,a.halfWidth=.34,a.halfDepth=s.activity==="sit"?.57:.35,t.push(a)}}pathX(t,e,n,s){const r=t<3?1:-1;return Di(e,r)+r*this.paths.offset(e,t,i_(s,e,n))}flow(t,e){const{lane:n,gap:s,speed:r,start:a}=t,o=a+r*this.time,c=Math.floor((this.distance-12-o)/s),l=(this.distance+this.end-o+4)/s;for(let h=c;h<=l;h++){const u=h*16+n,f=qf(t,h,this.time),d=n===1&&h%3!==2;for(let p=0;p<=(d?1:0);p++){const y=this.incident&&this.actors.get(u+p);if(y&&this.incident){const _=this.incident.x-y.x,w=this.incident.z+y.station-this.distance;if(this.stopped.has(u+p)||_*_+w*w<2.45**2){this.stopped.add(u+p);const T=Math.atan2(_,w)-y.yaw,R=y.yaw+.12*Math.atan2(Math.sin(T),Math.cos(T));this.actor(u+p,y.activity,y.station,y.x,R);continue}}const g=f+.127*p;if(g<this.distance-5||g>this.distance+this.end)continue;const m=this.pathX(n+p,g,this.time,e),v=this.pathX(n+p,g+.15*r,this.time+.15,e),x=Math.atan2(v-m,-.15*r);this.actor(u+p,d?"couple":n===0?"run":"walk",g,m,x,Math.abs(r))}}}actor(t,e,n,s,r,a=0){const o=n-this.distance;if(o<-5||o>this.end)return;let c=this.actors.get(t);if(!c){if(c=this.spare.pop(),!c)return;c.assign(t,e),this.actors.set(t,c)}const l=Bi(n)-this.level+.18,h=o<this.detail,u=h?1/this.hz:o<55?.113:.214;c.station=n,c.x=s,c.yaw=r,c.visible=!0,(c.detailed!==h||this.time-c.lastUpdate>=u-1e-5)&&c.pose(this.time,a,rn(n),h),Ke.position.set(s,l,-o),Ke.rotation.set(0,r,0),Ke.scale.setScalar(c.scale),Ke.updateMatrix();const f=h?this.near:this.far;for(let d=0;d<c.count;d++)Ra.multiplyMatrices(Ke.matrix,c.parts[d]),f.setMatrixAt(f.count,Ra),f.setColorAt(f.count++,r_.setHex(c.colors[d]));if(o<57&&(Ra.copy(Ke.matrix),Ke.position.set(s+.093,l+.013,-o-.06),Ke.rotation.set(Math.atan(rn(n)),0,0),Ke.scale.set(1.27,1,.99),Ke.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,Ke.matrix),h))for(const d of c.shoes){Pa.copy(d).applyMatrix4(Ra);const p=Math.max(.12,1-2.3*d.y);Ke.position.set(Pa.x,Bi(this.distance-Pa.z)-this.level+.19,Pa.z),Ke.scale.set(.43*p,1,.55*p),Ke.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,Ke.matrix)}}}const Bs=5;class o_{count={value:0};centers=new Float32Array(2*Bs);axes=new Float32Array(4*Bs);set(t){this.count.value=0;for(const e of t){if(this.count.value===Bs)break;if(!(e.halfWidth>0&&e.halfDepth>0))continue;const n=this.count.value++,s=Math.cos(e.yaw),r=Math.sin(e.yaw);this.centers[2*n]=e.x,this.centers[2*n+1]=e.z,this.axes[4*n]=s/e.halfWidth,this.axes[4*n+1]=-r/e.halfWidth,this.axes[4*n+2]=r/e.halfDepth,this.axes[4*n+3]=s/e.halfDepth}}attach(t){t.uniforms.openingCount=this.count,t.uniforms.openingCenters={value:this.centers},t.uniforms.openingAxes={value:this.axes},t.vertexShader=`varying vec2 roadXZ;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadXZ=position.xz;`),t.fragmentShader=`
      varying vec2 roadXZ;
      uniform int openingCount;
      uniform vec2 openingCenters[${Bs}];
      uniform vec4 openingAxes[${Bs}];
      `+t.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        for(int i=0;i<${Bs};i++){
          if(i>=openingCount)break;
          vec2 d=roadXZ-openingCenters[i];
          vec4 axes=openingAxes[i];
          vec2 p=vec2(dot(d,axes.xy),dot(d,axes.zw));
          if(dot(p,p)<1.)discard;
        }
      `)}}const c_=["asphalt","facade","foliage","bosphorus"],$s={};async function l_(){const i=new jp;await Promise.all(c_.map(async t=>{const e="textures/"+t+".webp",n=await i.loadAsync(window.gameAsset?.(e)??"/"+e);$s[t]=n,n.colorSpace=sn,n.anisotropy=t==="asphalt"?4:2,t==="asphalt"&&(n.wrapT=us),t==="bosphorus"&&(n.wrapS=$a)}))}const ml=245/350;function h_(i){const t=new Fe(1,1,96,3),{position:e,uv:n}=t.attributes,s=Math.PI*.225;for(let c=0;c<e.count;c++){const l=(n.getX(c)-.5)*Math.PI*2,h=Math.floor(c/97),u=Math.abs(l),f=245/Math.cos(Math.min(u,s)),d=u<s?Math.tan(u)*1050:Math.tan(s)*1050+(u-s)*990,p=h===0?580:h===3?-650:h===1?256:-256;e.setXYZ(c,f*Math.sin(l),p*ml,-f*Math.cos(l)),n.setXY(c,.5+Math.sign(l)*d/3072,h<2?1:0)}const r=new He(t,new cn({map:$s.bosphorus,fog:!1,depthWrite:!1})),a=new Uint8Array(4096);for(let c=0;c<a.length;c++)a[c]=gn(c,27)*255;const o=new fs(a,64,64,ro);return o.wrapS=o.wrapT=us,o.magFilter=Pe,o.minFilter=mi,o.generateMipmaps=o.needsUpdate=!0,r.material.onBeforeCompile=c=>{c.uniforms.wind={value:i},c.uniforms.waves={value:o},c.fragmentShader=`uniform vec2 wind; uniform sampler2D waves;
`+c.fragmentShader.replace("#include <map_fragment>",`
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
      vec4 photo=texture2D(map,waterUV);
      // The outer side view uses the opposite stretch of the bank. Blend
      // across the seam instead of mirroring a second bridge in a crash shot.
      if(waterUV.x>.95){
        photo=mix(photo,texture2D(map,waterUV-vec2(.95,0.)),smoothstep(.95,1.,waterUV.x));
      }
      diffuseColor *= photo;
      diffuseColor.rgb*=light;
      `)},r.renderOrder=-10,r}class Gs extends xs{frame;pose=new Me;tint=new Vt;constructor(t,e,n,s){super(e,n,s),this.frustumCulled=!1,this.instanceMatrix.setUsage(jn),this.count=0,t.add(this)}put(t,e,n,s,r,a,o,c=0,l=0,h=0){const u=this.pose;u.position.set(t,e,n),u.scale.set(s,r,a),u.rotation.set(c,l,h),u.updateMatrix(),this.frame&&u.matrix.premultiply(this.frame),this.setMatrixAt(this.count,u.matrix),this.setColorAt(this.count++,this.tint.setHex(o))}flush(){this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.needsUpdate=!0)}}class fc extends Gs{tiles;constructor(t,e,n,s){super(t,e,n,s),this.tiles=new kr(new Float32Array(4*s),4),e.setAttribute("tile",this.tiles),n.onBeforeCompile=r=>{r.vertexShader=`attribute vec4 tile;
`+r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * tile.zw + tile.xy;`)}}select(t,e,n,s){this.tiles.setXYZW(this.count,t,e,n,s)}flush(){this.tiles.needsUpdate=!0,super.flush()}}const gl=i=>i<1?4:3+Math.floor(gn(i,2)*5),wr=18,Hs=120;class u_ extends He{mask=new o_;constructor(){const t=new Fe(15,240,16,Hs);t.rotateX(-Math.PI/2).translate(0,0,-110);const e=new _i({map:$s.asphalt,vertexColors:!0}),n=jv();e.onBeforeCompile=r=>{this.mask.attach(r),r.uniforms.aggregate={value:n},r.fragmentShader=`uniform sampler2D aggregate;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= 0.37 + texture2D(aggregate,vMapUv*vec2(6.,12.)).r*1.26;`)},super(t,e);const{uv:s}=t.attributes;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)*8);t.setAttribute("color",new Oe(new Float32Array(3*s.count),3)),this.frustumCulled=!1}update(t,e){const{position:n,color:s}=this.geometry.attributes;for(let r=0;r<n.count;r+=17){const a=n.getZ(r),o=e(a),c=t-a,l=de(c),h=Oi(c),u=(c-6-8)/wr+.5,f=Math.floor(u),d=Math.min(1,Math.max(0,(u-f-.8)*5)),p=-13.8+(gl(f)*(1-d)+gl(f+1)*d+1)*2.47;for(let y=0;y<=16;y++){const g=(y/8-1)*h;n.setXY(r+y,g+l,o);const m=Math.min(1,Math.max(0,.67+(p-g)*.62));s.setXYZ(r+y,1-.49*m,1-.42*m,1-.31*m)}}n.needsUpdate=s.needsUpdate=!0,this.material.map.offset.y=t%30/30}}const dc=[[0,-.5,0],[0,.14,6],[.035,.18,9],[.29,.18,32],[6.72,.18,512]];class f_ extends He{constructor(){const t=new We,e=(Hs+1)*10;t.setAttribute("position",new Oe(new Float32Array(e*3),3));const n=new Oe(new Float32Array(e*2),2),s=new Oe(new Float32Array(e*3),3),r=[];for(let a=0;a<=Hs;a++)for(let o=0;o<2;o++)for(let c=0;c<5;c++){const l=a*10+o*5+c,h=dc[c][2];n.setXY(l,(c===4&&o?361:h)/512,(Hs-a)*2/6),s.setXYZ(l,c<2?o?-1:1:0,c<2?.08:1,0),a<Hs&&c<4&&(o?r.push(l,l+10,l+1,l+10,l+11,l+1):r.push(l,l+1,l+10,l+10,l+1,l+11))}t.setAttribute("normal",s),t.setAttribute("uv",n),t.setIndex(r),super(t,new _i({map:Zv(),side:on})),this.frustumCulled=!1}update(t,e){const{position:n}=this.geometry.attributes;for(let s=0;s<=Hs;s++){const r=s*2-230,a=e(r),o=t-r,c=de(o),l=Oi(o);for(let h=0;h<2;h++){const u=h?1:-1;for(let f=0;f<5;f++){const d=f===4&&h?Dr+.27:dc[f][0];n.setXYZ(s*10+h*5+f,c+u*(l+d),a+dc[f][1],r)}}}n.needsUpdate=!0,this.material.map.offset.y=t%6/6}}const Nu=[15784386,14997187,15122346,16775403,14210252,14729368,15130330],xr=6449514,Je=4015688;class d_{root=new On;road=new u_;pavement=new f_;wind=new mt;skyline=h_(this.wind);shadow=Yl();people=new a_(this.shadow);box=new Gs(this.root,new Qn,new _i,1700);poles=new Gs(this.root,new Bn(.73,1,1,8),new _i,140);trees=new fc(this.root,new Fe,new cn({map:$s.foliage,side:on,alphaTest:.38}),90);shade=new fc(this.root,new Fe,new cn({map:$s.foliage,transparent:!0,depthWrite:!1,opacity:.34,side:on}),30);contact=new Gs(this.root,new Fe().rotateX(-Math.PI/2),new cn({map:this.shadow,transparent:!0,depthWrite:!1,opacity:.72}),110);fronts=new fc(this.root,new Qn,new _i({map:$s.facade,emissive:1053206}),100);rail=new Gs(this.root,new Fe().rotateY(-Math.PI/2),new cn({map:$v(),side:on,alphaTest:.44}),64);signs=new Gs(this.root,new Fe,new cn({map:Kv()}),8);batches=[this.box,this.poles,this.trees,this.shade,this.fronts,this.signs,this.contact,this.rail];frame=new Kt;distance=0;range=0;level=0;height=t=>Bi(this.distance-t)-this.level;constructor(){this.root.add(this.road,this.pavement,this.skyline,this.people.root)}setShadowReceiver(){this.road.receiveShadow=!0}cutouts(t){this.road.mask.set(t)}animate(t,e,n,s){this.wind.x=(this.wind.x+t)%500,this.wind.y=e==="low"?0:1,this.people.animate(t,this.distance,this.range,e,n,s)}bystanders(t,e){this.people.fallBoxes(t,e)}crashFixtures(t,e){for(let n=Math.floor((t-10)/Cn);n<=Math.floor((t+48)/Cn);n++){const s=this.people.paths.block(n);for(let r=0;r<s.count;r++){const a=s.props[r],o=a.kind;if(o==="sit"||o==="view"||o==="fish"||o==="talk"||o==="phone"||o==="rail")continue;const c=o==="tree"||o==="lamp"||o==="light"||o==="sign",l=o==="tree"?.19:c?.095:a.halfWidth;e.push({x:Di(a.station,a.side)+a.offset*a.side,z:t-a.station,halfWidth:l,halfDepth:c?l:a.halfDepth,yaw:a.yaw,height:c?4:o==="bucket"?.48:1.14})}}for(let n=-9;n<49;n+=3){const s=t+n;e.push({x:Di(s,1)+Dr,z:-n,halfWidth:.09,halfDepth:1.56,height:1.3,yaw:cs(s)})}}update(t,e){this.distance=t,this.range=e,this.level=Bi(t),this.road.update(t,this.height),this.pavement.update(t,this.height),this.skyline.position.x=de(t)+Math.sin(t/240)*9*ml,this.skyline.position.y=(58-this.level*.75)*ml;for(const n of this.batches)n.count=0,n.frame=void 0;for(let n=Math.floor((t-8)/4);n<=(t+e+4)/4;n++)this.railing(n);for(const n of this.batches)n.frame=this.frame;for(let n=Math.floor((t-16)/wr);n<(t+e+12)/wr;n++){const s=n*wr+6;this.building(n,s,t-s)}for(let n=Math.floor((t-12)/Cn);n<=(t+e+7)/Cn;n++){const s=this.people.paths.block(n);for(let r=0;r<s.count;r++)this.fixture(s.props[r])}for(const n of this.batches)n.flush()}orient(t,e,n){this.frame.makeRotationY(n);const s=this.frame.elements;this.frame.setPosition(t-t*s[0]-e*s[8],0,e-t*s[2]-e*s[10])}fixture(t){const e=t.station,n=this.distance-e;if(n>12||n<-this.range-7||t.kind==="rail"||t.kind==="bucket"||t.kind==="sit"||t.kind==="fish"||t.kind==="view"||t.kind==="talk"||t.kind==="phone")return;const s=Di(e,t.side)+t.side*t.offset;switch(this.orient(s,n,t.yaw),t.kind){case"tree":return this.tree(t.index,t.side,e,s);case"lamp":return this.lamp(t.side,e,s);case"light":return this.promenadeLight(e,s);case"bench":n>-111&&this.bench(e,s);return;case"bin":n>-65&&this.bin(e,s);return;case"sign":{const r=this.height(n);this.poles.put(s,r+3.8,n,.14,7.6,.14,xr),this.box.put(s+1.62,r+6.9,n,3.5,.13,.15,xr),this.box.put(s+2.9,r+6.9,n,4.85,1.86,.13,Je),this.signs.put(s+2.9,r+6.9,n+.072,4.8,1.8,1,16777215)}}}railing(t){const e=t*4,n=this.distance-e,s=Di(e-2,1)+Dr,r=Di(e+2,1)+Dr,a=this.height(n+2),o=this.height(n-2),c=(s+r)*.5,l=(a+o)*.5,h=Math.hypot(4,s-r,o-a)+.015,u=Math.atan((o-a)*.25),f=Math.atan2(s-r,Math.hypot(4,o-a)),d=this.box;d.put(c,l+.25,n,.36,.21,h,11511191,u,f),d.put(c,l+1.24,n,.093,.076,h,Je,u,f),d.put(c,l+.4,n,.066,.06,h,Je,u,f),d.put(s,a+.82,n+2,.108,.99,.115,Je,0,f),n>-82&&(d.put(s,a+1.31,n+2,.142,.041,.148,11178866,0,f),this.rail.put(c,l+.825,n,1,.85,h,15790320,u,f))}bench(t,e){const n=this.distance-t,s=this.height(n),r=Math.atan(rn(t));this.contact.put(e,s+.193,n,1.8,1,3.3,3487277,r);for(const a of[-.77,.77])this.box.put(e,s+.39,n+a,.5,.46,.085,Je,r),this.box.put(e-.2,s+.78,n+a,.06,.68,.07,Je,r),this.box.put(e,s+.88,n+a,.45,.047,.065,Je,r),this.box.put(e+.18,s+.74,n+a,.055,.24,.06,Je,r);for(let a=0;a<3;a++)this.box.put(e-.18+a*.17,s+.635,n,.149,.061,2.13,9855039,r),this.box.put(e-.16,s+.78+a*.115,n,.07,.094,2.13,9657404,r)}bin(t,e){const n=this.distance-t,s=this.height(n);this.contact.put(e,s+.196,n,1.22,1,1.22,3487277,Math.atan(rn(t))),this.poles.put(e,s+.593,n,.248,.807,.248,Je,Math.PI),this.poles.put(e,s+1.006,n,.239,.114,.239,2435367),this.poles.put(e,s+1.084,n,.268,.091,.268,5661028);for(let r=0;r<8;r++){const a=r*Math.PI*.25;this.box.put(e+.218*Math.sin(a),s+.586,n+.218*Math.cos(a),.121,.584,.026,8541244,0,a)}}promenadeLight(t,e){const n=this.distance-t,s=this.height(n);this.poles.put(e,s+2.04,n,.079,3.72,.079,Je),this.poles.put(e,s+.58,n,.14,.8,.14,Je),this.poles.put(e,s+3.91,n,.22,.11,.22,Je,Math.PI),this.poles.put(e,s+4.11,n,.205,.34,.205,16116950,Math.PI),this.poles.put(e,s+4.36,n,.286,.173,.286,Je);for(const r of[-1,1])this.box.put(e+.166*r,s+4.12,n,.023,.39,.025,Je)}building(t,e,n){const s=this.box,r=this.height(n),a=gl(t),o=Math.floor(gn(t,3)*3),c=Math.floor(gn(t,10)*4),l=Nu[Math.floor(gn(t)*Nu.length)],h=Di(e,-1)-5.68-gn(t,1)*.91,u=cs(e);this.orient(h,n,u);const f=wr/Math.cos(u)-.25-(t%6===3?2.65:0),d=3.02,p=r+3.68,y=p+d*a;this.fronts.select(.5,(3-c)*.125,.5,.125),this.fronts.put(h-6.4,r+1.38,n,12.8,4.6,f,15064791);for(let m=0;m<a;m+=4){const v=Math.min(a-m,4);this.fronts.select(o%2*.5,o<2?.5:0,.5,.125*v),this.fronts.put(h-6.5,p+d*(m+.5*v),n,13,d*v,f,l)}if(s.put(h-6.45,y,n,13.53,.3,f+.19,11642007),s.put(h-6.54,y+.38,n,12.97,.63,f-.3,o===2?9473154:9984318),s.put(h-6.8,y+1.08,n+1,5.9,1.32,5.2,10852484),s.put(h-6.4,r-1,n,12.8,1.1,f,9405556),n<-92)return;const g=[8469805,4739146,8468022,5785396][c];s.put(h+.37,p-.12,n,1.36,.19,f+.11,12694949);for(const m of[-1,1]){const v=n+m*f*.242;s.put(h+.62,r+2.55,v,1.37,.112,f*.45,g,0,0,-.19),s.put(h+1.27,r+2.36,v,.09,.17,f*.45,g),s.put(h+.115,r+1.65,n+m*f*.477,.31,3.67,.49,13813949)}if(!(n<-59))for(let m=0;m<a;m++){const v=p+d*m;if(o===1&&m%2===0)continue;const x=n+(t%2?-1:1)*(o===2?3.9:5.2),_=o===2?6.9:4.55;s.put(h+.5,v,x,1.19,.18,_,14341321),s.put(h+1.06,v+.61,x,.056,.9,_-.08,o===2?6780792:5595238),s.put(h+1.06,v+1.1,x,.08,.07,_,Je);for(const w of[-1,1])s.put(h+.51,v+.58,x+w*(_/2-.05),1.08,.98,.08,10853778);m%3===1&&(s.put(h+.2,v+2,n+.13,.39,.65,.93,13420219),s.put(h+.42,v+2,n+.09,.04,.49,.59,7368038)),o===0&&m===2&&(s.put(h+.94,v+1.23,x+1,.28,.21,1.32,9520434),s.put(h+.95,v+1.45,x+1,.33,.24,1.23,5595460))}}tree(t,e,n,s){const r=this.distance-n,a=this.height(r)+.18,o=Math.atan(rn(n)),c=(e<0?6.1:5.3)+gn(t,6)*3.25,l=c*(.71+gn(t,7)*.42),h=gn(t,12)>.52?.5:0;if(this.contact.put(s,a+.013,r,2.74,1,3,4539960,o),this.box.put(s,a+.011,r,1.08,.018,1.33,6051400,o),this.trees.select(h,0,.5,1),this.trees.put(s,a+c*.5,r,l,c,1,e<0?14539988:16775397,0,-e*.33),r>-78&&(this.trees.select(h,0,.5,1),this.trees.put(s,a+c*.5,r,l*.89,c,1,13421252,0,e*1.17)),e<0&&r>-56){this.shade.select(h,0,.5,1);const u=r-c*.25;this.shade.put(s+c*.41,this.height(u)+.028,u,l*.88,c*.96,1,2698552,-Math.PI/2+Math.atan(rn(this.distance-u)),0,-1.023)}}lamp(t,e,n){const s=this.distance-e,r=this.height(s);this.contact.put(n,r+.193,s,1.28,1,1.24,4409685,Math.atan(rn(e))),this.poles.put(n,r+4.03,s,.102,7.88,.102,xr),this.poles.put(n,r+.68,s,.171,1.03,.171,4606027),this.box.put(n,r+.29,s,.38,.22,.38,7499881),this.poles.put(n-t*.3,r+8.32,s,.064,1.06,.064,xr,0,0,t*.74),this.poles.put(n-t*1.04,r+8.77,s,.055,.99,.055,xr,0,0,t*1.32),this.box.put(n-t*1.91,r+8.89,s,1.04,.146,.46,5396832),this.box.put(n-t*1.92,r+8.79,s,.83,.071,.35,14473161),t<0&&s>-58&&this.box.put(n+3.4,this.height(s-2.05)+.016,s-2.05,7.92,.008,.078,4277834,Math.atan(rn(e+2)),.543)}}const $e={x:.872,z:-.89,length:1.085,thickness:.108,height:1.395};function p_(i,t){const e=i.doorAngle??0,n=(e<0?-1:1)*$e.x,s=Math.sin(i.yaw),r=Math.cos(i.yaw),a=i.x+n*r+$e.z*s,o=i.z-n*s+$e.z*r;return t.yaw=i.yaw+e,t.halfDepth=$e.length/2,t.halfWidth=$e.thickness/2,t.height=$e.height,t.x=a+t.halfDepth*Math.sin(t.yaw),t.z=o+t.halfDepth*Math.cos(t.yaw),t.speed=t.vx=t.vz=0,t}const ar=[-1,1],Qt=2106151,hi=1382169,Ze=10331562,ke=-1,Qa=-2,is=-3,Ha=-4,Wa=-5,Yf=-6,m_=[0,16777215,1055524,10818077,5382179,5382179,15066590],we=(i,t,e)=>i+(t-i)*e;let g_=class{constructor(t){this.vehicle=t}vehicle;pos=[];rgb=[];indices=[];surfaces=[];panes=[];hubs=[];hinges=[];doorSide=0;smooth=new Map;axle=0;radius=0;color=new Vt;face(t,...e){const n=this.pos.length/3,s=this.color.setHex(t<0?m_[-t]:t);for(let r=0;r<e.length;++r){const a=e[r];this.pos.push(...a),this.rgb.push(s.r,s.g,s.b),this.surfaces.push(t<0?-t:0),this.panes.push(r===1||r===2?1:0,r>=2?1:0),this.hubs.push(this.radius,this.axle),this.hinges.push(this.doorSide)}for(let r=2;r<e.length;r++)this.indices.push(n,n+r-1,n+r)}curve(t,...e){const n=this.pos.length/3;this.face(t,...e),e.forEach((s,r)=>{let a=this.smooth.get(s);a||this.smooth.set(s,a=[]),a.push(n+r)})}window(t,e,n){const s=e===2?6:3;let r=[];for(let a=0;a<=2;a++){const o=a/2,c=[];for(let l=0;l<=s;l++){const h=l/s,u=t(h,o);u[e]+=(e===2?.036:.017)*n*16*h*(1-h)*o*(1-o),c.push(u),!(!a||!l)&&(this.curve(Qa,r[l-1],r[l],c[l],c[l-1]),this.panes.length-=8,this.panes.push((l-1)/s,o-.5,h,o-.5,h,o,(l-1)/s,o))}r=c}}box(t,e,n,s,r,a,o){const c=t-s/2,l=t+s/2,h=e-r/2,u=e+r/2,f=n-a/2,d=n+a/2;for(const p of[c,l])this.face(o,[p,h,f],[p,u,f],[p,u,d],[p,h,d]);for(const p of[h,u])this.face(o,[c,p,f],[c,p,d],[l,p,d],[l,p,f]);for(const p of[f,d])this.rect(o,c,h,l,u,p)}rect(t,e,n,s,r,a){this.face(t,[e,n,a],[s,n,a],[s,r,a],[e,r,a])}plate(t,e,n){if(this.rect(16119534,-.26,t-.056,.26,t+.056,e),!n)return;this.rect(1919930,-.26,t-.056,-.218,t+.056,e+.003);const s={sedan:"TSK012",suv:"STK210",van:"KTS120",truck:"TKS201"}[this.vehicle.type],r={3:[21,21,31],4:[28,4,31],T:[16,31,16],S:[29,21,23],K:[31,4,27],0:[31,17,31],1:[9,31,1],2:[23,21,29]},a=Array.from("34"+s,o=>r[o]);for(const[o,c]of a.entries()){const l=-.197+o*.051+(o>=2?.023:0)+(o>=5?.02:0);for(const[h,u]of c.entries())for(let f=0;f<5;f++){if(!(u&1<<f))continue;const d=f;for(;u&1<<f+1;)f++;this.rect(1712678,l+h*.012,t-.035+d*.014,l+(h+1)*.012,t-.035+(f+1)*.014,e+.004)}}}geometry(){const t=new We;t.setAttribute("position",new ae(this.pos,3)),t.setAttribute("color",new ae(this.rgb,3)),t.setAttribute("surface",new ae(this.surfaces,1)),t.setAttribute("pane",new ae(this.panes,2)),t.setAttribute("hub",new ae(this.hubs,2)),t.setAttribute("doorSide",new ae(this.hinges,1)),t.setIndex(this.indices),t.computeVertexNormals();const e=t.getAttribute("normal"),n=new L,s=new L;for(const r of this.smooth.values())if(!(r.length<2)){n.set(0,0,0);for(const a of r)n.add(s.fromBufferAttribute(e,a));n.normalize();for(const a of r)e.setXYZ(a,n.x,n.y,n.z)}return t}};function x_(i,t,e,n,s){const r=(e.width/2+(s?-.012:.012))*t,a=s?e.type==="suv"?24:20:8,o=e.wheel,l=e.type==="truck"||e.type==="van",h=(u,f,d=0)=>[r+d*t,o+Math.cos(u)*o*f,n+Math.sin(u)*o*f];for(let u=0;u<a;u++){const f=u*2*Math.PI/a,d=(u+1)*2*Math.PI/a,p=h(f,1),y=h(d,1);if(i.face(hi,p,y,h(d,1,-.235),h(f,1,-.235)),!s){i.face(hi,p,y,[r,o,n]);continue}const g=h(f,.69,.006),m=h(d,.69,.006);i.face(2105896,p,y,m,g),i.radius=o,i.axle=n;const v=h(f,.612,.012),x=h(d,.612,.012);i.face(Ze,g,m,x,v),i.face(l?5461594:3159354,v,x,[r,o,n]);const _=l?.41:.168;if(i.face(l?8225927:4409675,h(f,_,.02),h(d,_,.02),[r+.026*t,o,n]),u%2===0){const w=l?2303014:u%4?8291462:13159630;i.face(w,h(f,_,.02),h(d,_,.02),h(d+.09,l?.553:.625,.016),h(f+.16,l?.553:.625,.016))}i.radius=i.axle=0}}function v_(i,t,e,n,s){const r=t.width/2,a=t.length/2,o=t.type==="sedan"?.155:.215,c=t.type==="van",l=t.type==="suv",h=t.wheel+.037,u=v=>r*(1-.139*Math.max(0,1-(a-Math.abs(v))/.39)**2),f=[-a,-a+.39,a-.39,a],d=e&&t.type==="sedan",p=$e.z,y=p+$e.length;if(e){f.push(-a+.13,a-.13,-a+.04,a-.04,0),d&&f.push(p,y);for(const v of s){f.push(v-h-.02,v+h+.02);for(let x=0;x<=8;x++)f.push(v+Math.cos(x*Math.PI/8)*h)}f.sort((v,x)=>v-x)}for(const v of ar){let x=[];for(const _ of f){const w=v*u(_);let T=o;if(e)for(const A of s){const I=h**2-(A-_)**2;I>-1e-6&&(T=t.wheel+Math.sqrt(Math.max(0,I)))}const R=n-.22*Math.max(0,-_/a-.58)-(c?.16:0)*Math.max(0,-_/a-.82),M=[[w*.923,T,_],[w*.979,T+.05,_],[w*.999,R-.11,_],[w*.991,R-.066,_],[w*.97,R-.028,_],[w*.926,R,_],[w*.66,R+.023,_],[0,R+.034,_]];if(e){const A=Math.max(0,1-Math.abs(Math.abs(_)-a*.61)/.68);M.splice(2,0,[w*(.992+.012*A),we(T+.05,R-.11,.28),_],[w*(.994+.016*A),we(T+.05,R-.11,.72),_])}else M.splice(6,1),M.splice(3,2),M.splice(1,1);const b=Math.abs(_)===a,N=d&&x.length&&x[0][2]>=p&&_<=y;for(let A=1;A<M.length;A++){if(x.length){if(N&&A>M.length-3)continue;N&&A>1&&(i.doorSide=v),e&&A>1?i.curve(ke,x[A-1],x[A],M[A],M[A-1]):i.face(A===1&&e?Qt:ke,x[A-1],x[A],M[A],M[A-1]),i.doorSide=0}b&&A<M.length-1&&i.face(ke,[0,M[A-1][1],_],M[A-1],M[A],[0,M[A][1],_])}b&&i.face(ke,[0,M[M.length-2][1],_],M[M.length-2],M[M.length-1]),e&&x.length&&(T>o||x[0][1]>o)&&i.face(hi,x[0],M[0],[w*.68,T,_],[x[0][0]*.68,x[0][1],x[0][2]]),x=M}if(d){const _=(p+y)/2;i.box(v*.7,o+.056,_,.36,.082,$e.length,Qt),i.box(v*.43,.45,_,.55,.2,.63,2368809),i.box(v*.43,.715,.045,.53,.68,.158,3158326),i.box(v*.43,1.108,.075,.285,.201,.123,Qt);for(const w of[p,y])i.box(v*.734,.558,w,.315,.705,.02,hi);i.doorSide=v,i.box(v*.856,.565,_,.082,.7,$e.length,Qt),i.box(v*.81,.6,_,.05,.088,.51,3421752),i.box(v*.802,.745,_-.185,.024,.025,.143,Ze),i.box(v*.853,.34,y,.056,.085,.014,14954530),i.doorSide=0}}if(d){i.box(0,n-.07,-1.01,1.55,.251,.478,Qt),i.box(0,n-.047,-.768,1.45,.012,.015,Ze),i.box(0,.571,-.484,.255,.31,.915,3158840),i.box(0,.755,-.704,.281,.367,.168,Qt),i.rect(3492184,-.099,.764,.099,.892,-.616),i.box(-.43,.86,-.649,.097,.078,.262,hi);const v=(x,_)=>[-.43+_*Math.cos(x),.86+_*Math.sin(x),-.55-.35*_*Math.sin(x)];for(let x=0;x<16;x++){const _=x*Math.PI/8,w=(x+1)*Math.PI/8;i.face(hi,v(_,.144),v(_,.176),v(w,.176),v(w,.144)),(x===0||x===7||x===12)&&i.face(Qt,v(_,.158),v(w,.158),v(w,0),v(_-1,.04))}}if(i.box(0,o+.14,0,1.39*r,.256,t.length-.23,hi),e)for(const v of s){const x=2*t.wheel+.05-o;i.box(0,o+.01+x/2,v,1.55*r,x,2*h+.08,hi)}i.face(Qt,[-.702*r,o+.061,-a-.005],[-.602*r,o+.24,-a-.005],[.602*r,o+.24,-a-.005],[.702*r,o+.061,-a-.005]);const g=o+(c?.186:l?.143:.113);i.rect(Qt,-.832*r,o+.012,.832*r,g,a+.005),i.face(Qt,[-.43*r,n-.103,-a-.012],[.43*r,n-.103,-a-.012],[.36*r,n-.335,-a-.012],[-.36*r,n-.335,-a-.012]);const m=n-(c?.436:.307);if(e){i.rect(3686471,-.274,m-.07,.274,m+.072,a+.005),i.rect(6448234,-.64*r,g+.115,.64*r,g+.126,a+.005),i.box(0,g+.046,a+.015,1.67*r,.115,.054,c?Qt:ke),i.face(c?Qt:ke,[-.835*r,g+.1,a+.042],[.835*r,g+.1,a+.042],[.745*r,g+.172,a+.001],[-.745*r,g+.172,a+.001]),c&&i.rect(Qt,-.007,g+.112,.007,m-.061,a+.006),l&&i.rect(Ze,-.481,o+.028,.481,o+.074,a+.009);for(let v=0;v<4;v++){const x=n-.294+v*.052,_=(.352+.016*v)*r;i.rect(8095629,-_,x,_,x+.009,-a-.02)}i.rect(12435900,-.256,n-.302,.256,n-.194,-a-.026),i.rect(1647145,-.064,n-.195,.064,n-.114,-a-.03),i.face(Ze,[-.053,n-.124,-a-.032],[0,n-.184,-a-.032],[.053,n-.124,-a-.032])}i.plate(m,a+.012,e);for(const v of ar){const x=v*r,_=a+.012;if(i.face(5397089,[x*.427,n-.145,-a-.008],[x*.82,n-.117,-a-.008],[x*.815,n-.25,-a-.008],[x*.489,n-.239,-a-.008]),i.face(Yf,[x*.442,n-.148,-a-.012],[x*.815,n-.127,-a-.012],[x*.815,n-.169,-a-.012],[x*.458,n-.175,-a-.012]),c?(i.rect(is,x*.704,n-.531,x*.83,n-.056,_),i.rect(15131097,x*.712,n-.357,x*.819,n-.277,_+.004)):l?(i.rect(is,x*.345,n-.17,x*.827,n-.057,_),i.rect(is,x*.681,n-.248,x*.827,n-.164,_)):i.face(is,[x*.347,n-.055,_],[x*.83,n-.074,_],[x*.814,n-.216,_],[x*.405,n-.167,_]),e?i.rect(v<0?Ha:Wa,x*(c?.708:.63),n-.18,x*.818,n-.11,_+.009):i.rect(v<0?Ha:Wa,x*(c?.679:.57),n-.205,x*.828,n-.073,_+.032),!e)continue;i.rect(Ze,x*.513,n-.222,x*.585,n-.182,-a-.014),i.rect(Ze,x*.614,n-.222,x*.699,n-.182,-a-.014),i.rect(Qt,x*.67,o+.197,x*.827,o+.321,-a-.012),i.rect(12499893,x*.7,o+.218,x*.794,o+.235,-a-.015);for(const[T,R]of[[a,a-.13],[a-.13,a-.39]]){const M=v*(u(T)+.009),b=v*(u(R)+.009);i.face(is,[M,n-.069,T],[b,n-.069,R],[b,n-.181,R],[M,n-.212,T]),i.face(6910070,[M,n-.144,-T],[b,n-.116,-R],[b,n-.18,-R],[M,n-.224,-T])}c||(i.face(14889766,[x*.369,n-.077,_+.008],[x*.812,n-.085,_+.008],[x*.812,n-.111,_+.008],[x*.389,n-.101,_+.008]),i.rect(15195340,x*.436,n-.156,x*.617,n-.125,_+.007),i.rect(6317674,x*.53,o+.028,x*.705,o+.089,_+.002),i.rect(Qt,x*.56,o+.037,x*.674,o+.08,_+.006),i.face(6448234,[x*.51,g+.157,_-.006],[x*.521,g+.157,_-.006],[x*.576,n-.163,_-.006],[x*.565,n-.163,_-.006])),i.rect(11868441,x*.574,g+.029,x*.787,g+.065,a+.049),i.box(x,o+.057,0,.031,.066,s[1]-s[0]-2*h-.12,Qt);const w=d?y:(c?-.327:l?-.037:.086)*a;for(const T of[d?p:(c?-.46:-.388)*a,w,.401*a])i.box(x,(n+o)/2,T,.008,n-o-.11,.009,Qt);d&&(i.doorSide=v),i.box(x,n-.136,w-.16,.033,.039,.189,Ze),i.doorSide=0,i.box(x,n-.136,c?w+.16:.401*a-.16,.033,.039,.189,Ze),i.box(x,n-.156,-a*.478,.018,.027,.088,v<0?Ha:Wa),d||i.box(x,o+.14,0,.019,.018,a*.775,l?Ze:ke)}e&&(i.rect(Ze,-.344*r,n-.163,.344*r,n-.14,a+.009),i.rect(3752783,-.067,n-.199,.067,n-.106,a+.016),i.face(Ze,[-.058,n-.13,a+.02],[0,n-.182,a+.02],[.058,n-.13,a+.02]))}function __(i,t,e,n){const s=t.width/2,r=t.length/2,a=t.type==="van",o=t.type==="suv",c=(a?-.848:-.593)*r,l=(a?.958:o?.925:.765)*r,h=(a?-.589:-.175)*r,u=(a?.918:o?.782:.354)*r,f=t.height-.065,d=n-.012,p=a?.845:o?.793:.75;function y(w,T,R,M){function b(D,U,B,k,V){i.face(V,w(D,B),w(U,B),w(U,k),w(D,k))}const N=R?.044:a?.093:.05,A=.083;b(0,1,0,A,ke),b(0,1,.922,1,ke),b(0,N,A,.922,ke),b(1-N,1,A,.922,ke);const I=(1-2*N)/T;for(let D=0;D<T;D++){const U=N+D*I,B=U+I,k=e?.012:.008;if(b(U,U+k,A,.922,Qt),e){const V=U+k,Q=B-k;b(V,Q,A,.108,R?Ze:Qt),b(V,Q,.89,.922,Qt),i.window(($,ot)=>w(we(V,Q,$),we(.108,.89,ot)),R?0:2,M)}else b(U+k,B-k,A,.922,Qa);b(B-k,B,A,.922,Qt)}}const g=w=>s*we(.93,p,w),m=e&&t.type==="sedan";for(const w of ar){const T=(A,I)=>[w*g(I),we(d,f,I),we(we(c,h,I),we(l,u,I),A)];if(m){const A=$e.z+$e.length,I=(D,U)=>[w*g(U),we(d,f,U),we(we($e.z,h+.057,U),A,D)];y((D,U)=>[w*g(U),we(d,f,U),we(T(0,U)[2],I(0,U)[2],D)],1,!0,w),i.doorSide=w,y(I,1,!0,w),i.doorSide=0,y((D,U)=>[w*g(U),we(d,f,U),we(A,T(1,U)[2],D)],1,!0,w)}else y(T,a?4:o?3:2,!0,w);const R=(A,I)=>[(2*A-1)*g(I),we(d,f,I),w===1?we(l,u,I):we(c,h,I)];if(y(R,w===1&&a?2:1,!1,w),w===1&&e&&(o||a)){const A=(I,D)=>{const U=R(I,D);return U[2]+=.021,U};i.face(Qt,A(.46,.108),A(.464,.15),A(.85,.128),A(.85,.096))}const M=w*s*p,b=t.height;if(!e)continue;const N=m?$e.z+.12:we(c,l,.133);if(m&&(i.doorSide=w),i.box(w*s,n+.085,N,.217,.055,.096,Qt),i.box(w*(s+.098),n+.154,N,.208,a?.268:.109,.138,Qt),i.box(w*(s+.099),n+(a?.271:.196),N-.012,.193,.057,.126,ke),i.rect(7572897,w*(s+.012),n+(a?.043:.114),w*(s+.182),n+(a?.26:.19),N+.074),i.doorSide=0,o){i.box(M*.88,b+.016,(h+u)/2,.044,.037,u-h-.15,Qt);for(const A of[h+.14,u-.14])i.box(M*.88,b-.025,A,.044,.067,.106,Qt)}a&&(i.box(w*s*.954,n-.035,l-.159,.049,.075,.29,12856875),i.box(w*s,n-.227,r*.37,.022,.042,r*.8,Qt))}let v=[];const x=e?[-1,-.925,-.79,-.49,0,.49,.79,.925,1]:[-1,-.79,0,.79,1],_=e?[0,.048,.14,.5,.86,.952,1]:[0,.14,.86,1];for(const w of _){const T=we(h,u,w),R=Math.min(1,Math.min(w,1-w)*8)**.56,M=x.map(b=>[b*s*p,f+.065*R*(1-b*b)**.37,T]);if(v.length)for(let b=1;b<M.length;b++)i.curve(ke,v[b-1],M[b-1],M[b],v[b]);v=M}if(e&&!a){const w=we(h,u,.76);for(const T of ar)i.face(Qt,[0,t.height+.084,w+.067],[T*.041,t.height-.005,w-.093],[T*.042,t.height-.004,w+.095])}(o||a)&&i.box(0,f,u+.039,s*1.53,.052,.105,ke),e&&i.box(0,f-.016,u+.039,.36,.031,.12,is)}function M_(i,t,e){const n=t.length/2,s=t.width/2,r=t.height,a=-n+2.21;i.box(0,.668,0,1.6,.39,t.length-.18,Qt),i.box(0,.964,0,2*s-.142,.181,t.length-.124,Qt),i.box(0,1.912,-n+1,2*s-.18,1.839,2,ke),i.face(ke,[-s+.12,2.83,-n+.28],[s-.12,2.83,-n+.28],[s-.12,r-.04,a],[-s+.12,r-.04,a]),i.box(0,(r+1.066)/2,(n+a)/2,2*s,r-1.066,n-a,13290179),i.rect(Qa,-s+.18,1.824,s-.18,2.574,-n-.015),i.rect(Qt,-.651,1.08,.651,1.588,-n-.015),i.box(0,.544,n-.104,s*1.87,.168,.182,Ze),i.plate(.804,n-.031,e),i.rect(7107450,-.027,1.078,.027,r,n+.005);for(const o of ar){const c=o*s;if(i.box(c*.88,.815,n-.074,.265,.162,.165,is),i.box(c*.91,1.21,-n-.009,.184,.159,.043,Yf),i.box(c*.95,2.173,-n+.817,.035,.728,1.248,Qa),i.face(ke,[c*.901,2.83,-n+.28],[c*.901,r-.04,a],[c*.901,2.83,a]),i.rect(7634562,.969*c,1.079,c,r,n+.009),i.rect(13907495,.406*c,1.165,.889*c,1.304,n+.012),i.rect(15975224,.43*c,1.202,.858*c,1.272,n+.016),i.rect(o<0?Ha:Wa,c*(e?.89:.815),.749,c*.978,.879,n+(e?.018:.043)),!!e){i.rect(13185319,c*.79,r-.093,c*.964,r-.024,n+.008),i.box(c,3.499,(a+n)/2,.036,.063,n-a,10397092),i.box(c,1.271,(a+n)/2,.036,.038,n-a,12944177),i.box(c*.89,.712,-n+1.982,.226,.639,.135,Qt),i.box(c*.89,.538,n-.75,.238,.735,.073,hi);for(const l of[a+.24,a+2,a+3.8,n-.24])i.box(c,1.12,l,.06,.065,.169,13074474);i.box(c,1.843,-n+.227,.342,.045,.064,Qt),i.box(c*1.09,2.052,-n+.227,.182,.448,.141,Qt),i.rect(7176590,c*1.042,1.907,c*1.143,2.243,-n+.305),i.box(c*.909,1.658,-n+1.39,.074,.057,.183,Qt),i.box(c*.922,1.552,-n+1.598,.043,1.127,.011,Qt),i.box(c*.67,2.313,n+.024,.053,r-1.17,.062,9542300),i.box(c*.695,1.674,n+.062,.305,.053,.062,Qt),i.box(c,1.138,(n+a)/2,.022,.095,n-a,Ze),i.box(c*.884,.658,.047,.085,.225,2.14,Ze);for(let l=0;l<7;l++)i.box(c*.97,1.273+l*.335,n+.02,.119,.054,.052,9673372),i.box(c,2.326,a+l*.882,.017,2.287,.025,13619924)}}}const jf=i=>i.type==="truck"?2.855:i.length*.315,Zf=i=>i.type==="truck"?2.829:i.length*.304;function y_(i,t){const e=new g_(i),n=[-jf(i),Zf(i)];if(i.type==="truck"&&n.splice(1,0,1.695),i.type==="truck")M_(e,i,t);else{const s=i.type==="van"?1.23:i.type==="suv"?1.087:.951;v_(e,i,t,s,n),__(e,i,t,s)}for(const s of n)for(const r of ar)x_(e,r,i,s,t);return e.geometry()}const Er=Ju+32;function S_(){const i=new Gp({vertexColors:!0,side:on,specular:7830399,shininess:72});return i.onBeforeCompile=t=>{t.vertexShader=`
      attribute float surface;
      attribute vec2 hub;
      attribute vec4 signals;
      attribute float doorSide;
      attribute vec4 articulation;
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
      if (surface == 6.0 && signals.x >= 0.0)
        lampLight = vec3(0.46,0.45,0.39) * (1.0 + 5.0 * articulation.w);
    `).replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      mat2 swivel = mat2(articulation.z,-articulation.y,articulation.y,articulation.z);
      bool opening = doorSide * articulation.x > 0.5;
      if (opening) objectNormal.xz = swivel * objectNormal.xz;
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      if (opening) {
        vec2 pivot = vec2(doorSide * ${$e.x}, ${$e.z});
        transformed.xz = pivot + swivel * (position.xz - pivot);
      }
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
      `)},i}function b_(){const t=new Uint8Array(16384);for(let r=0;r<64;r++)for(let a=0;a<64;a++){const o=(a+.5)/64*2-1,c=(r+.5)/64*2-1,l=Math.hypot(Math.max(0,Math.abs(o)-.48),Math.max(0,Math.abs(c)-.68)*1.6),h=Math.hypot(Math.max(0,Math.abs(o-.13)-.49),Math.max(0,Math.abs(c-.05)-.7)*1.6),u=Math.max(0,Math.min(1,(.47-l)*3.9))*.48+Math.max(0,Math.min(1,(.36-h)*10))*.34;t.set([8,14,23,Math.round(u*255)],(r*64+a)*4)}const e=new fs(t,64,64);e.colorSpace=sn,e.magFilter=e.minFilter=Pe,e.needsUpdate=!0;const n=new cn({map:e,transparent:!0,depthWrite:!1}),s=new xs(new Fe(1,1).rotateX(-Math.PI/2),n,Er);return s.instanceMatrix.setUsage(jn),s.frustumCulled=!1,s}function w_(){const i=new Fe(1,1,14,12),t=i.getAttribute("uv"),e=[];for(let s=0;s<t.count;s++){const r=t.getY(s),a=Math.abs(t.getX(s)-.5),c=Math.min(1,r*12)*(1-r*r)*Math.exp(-(((a-.19)/(.105+r*.05))**2));e.push(c,c*.93,c*.76)}i.setAttribute("color",new ae(e,3));const n=new He(i,new cn({blending:Mc,vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1}));return n.name="Headlight beams",n.visible=n.frustumCulled=!1,n}class E_ extends Ad{root=new On;pose=new Me;color=new Vt;cinematic=!1;shadows=b_();beams=w_();batches=[];constructor(){super();const t=S_();this.root.add(this.shadows);for(const e of gi)for(const n of[!0,!1]){const s=y_(e,n),r=new kr(new Float32Array(Er*4),4).setUsage(jn),a=new kr(new Float32Array(Er*4),4).setUsage(jn);s.setAttribute("signals",r),s.setAttribute("articulation",a);const o=new xs(s,t,Er);o.setColorAt(0,this.color),o.instanceColor.setUsage(jn),o.instanceMatrix.setUsage(jn),o.frustumCulled=!1,o.count=0,this.root.add(o),this.batches.push({mesh:o,signals:r,articulation:a})}this.root.add(this.beams),this.reset()}shine(t,e,n,s,r){const{uv:a,position:o}=this.beams.geometry.attributes,c=Math.sin(s),l=Math.cos(s);for(let h=0;h<a.count;h++){const u=a.getY(h),f=(a.getX(h)-.5)*(3.25+4*u),d=r+18*u,p=e+f*l-d*c,y=n-f*c-d*l;o.setXYZ(h,p,t(y)+vo(this.distance-y,p)+.044,y)}o.needsUpdate=!0,this.beams.visible=!0}place(t,e,n,s,r,a,o,c,l,h,u,f=!1,d=0){const p=gi[n],y=p.length/2;if(f&&this.shine(t,r,a,o,y),a<-e-y||a>(this.cinematic?20:6)+y||this.shadows.count>=Er||!this.cinematic&&p.height>2&&a>y+.43&&Math.abs(r-this.playerX)<p.width*.5+.38)return;const{mesh:g,signals:m,articulation:v}=this.batches[n*2+(a<-39&&!d?1:0)],x=this.pose,_=-Math.atan((t(a+1)-t(a-1))*.5),w=jf(p),T=Zf(p),R=this.distance-a,M=Math.sin(o),b=Math.cos(o),N=vo(R+w*b,r-w*M),A=vo(R-T*b,r+T*M),I=Math.atan((N-A)/(w+T));x.position.set(r,t(a)+(N*T+A*w)/(w+T),a),x.rotation.set(_+I,o,0),x.scale.set(c,1,1),x.updateMatrix();const D=g.count++;g.setMatrixAt(D,x.matrix),g.setColorAt(D,this.color.setHex(s)),m.setXYZW(D,l,h,Math.sin(u),Math.cos(u)),v.setXYZW(D,Math.sign(d),Math.sin(d),Math.cos(d),+f),x.position.y=t(a)+.039,x.rotation.x=_,x.scale.set(p.width*c*1.48,1,p.length*1.17),x.updateMatrix(),this.shadows.setMatrixAt(this.shadows.count++,x.matrix)}render(t,e,n,s=!1){this.cinematic=s;for(const{mesh:r}of this.batches)r.count=0;this.shadows.count=0,this.beams.visible=!1;for(const r of this.cars)r.active&&this.place(t,e,r.kind,r.color,r.x,-r.ahead,r.yaw,r.widthScale,r.brakeLight,r.flashing,(this.distance+r.ahead)/gi[r.kind].wheel,r.headlights);if(n)for(const r of n)this.place(t,e,r.kind,r.color,r.x,r.z,r.yaw,1,-1,0,0,!1,r.kind===0?r.doorAngle:0);this.shadows.instanceMatrix.needsUpdate=!0;for(const{mesh:r,signals:a,articulation:o}of this.batches)r.visible=r.count>0,r.visible&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0,a.needsUpdate=!0,o.needsUpdate=!0)}}const ye={cloth:0,rubber:1,shell:2,lens:3,metal:4,skin:5},$f=[[231,0],[184,0],[101,12],[47,48],[90,143],[178,0]],Kf=$f.length;function T_(){const i=new fs(new Uint8Array($f.flatMap(([n,s])=>[255,n,s,255])),Kf,1);i.channel=1,i.needsUpdate=!0;const t=new Uint8Array(4096*4);for(let n=0;n<64;++n)for(let s=0;s<64;++s){const r=(s+2*n&7)>4,o=(s+(n&8)&15)<3&&(n&7)<3?108:r?214:251;t.set([o,o,o,255],4*(s+64*n))}const e=new fs(t,64,64);return e.wrapS=e.wrapT=us,e.generateMipmaps=!0,e.magFilter=Pe,e.minFilter=mi,e.needsUpdate=!0,new Vp({vertexColors:!0,map:e,roughnessMap:i,metalnessMap:i,roughness:1,metalness:1})}const ee=1185049,ki=2632752,zn=4475213,Jf=11350293,an=16079645,A_=16744744,nn=15855076,Xa=12154962,xl=1316377,ps=9803413,pc=Math.PI*2;class C_{positions=[];colors=[];clothUV=[];finishUV=[];coating=ye.cloth;joints=[];indices=[];color=new Vt;bones=[];joint(t){const e=new bf;return e.name=t,this.bones.push(e),e}vertex(t,e,n,s=1){const r=this.positions.length/3;return this.positions.push(t,e,n),this.colors.push(this.color.r*s,this.color.g*s,this.color.b*s),this.coating===ye.cloth?this.clothUV.push(7*t+4*n,7*e):this.clothUV.push(.08,.105),this.finishUV.push((this.coating+.5)/Kf,.5),this.joints.push(this.bones.length-1,0,0,0),r}quad(t,e,n,s){this.indices.push(t,e,s,e,n,s)}loft(t,e,n=12,s=0,r=n,a=0){this.color.setHex(t);const o=r===n,c=o?n:r+1;let l=this.positions.length/3;for(let h=0;h<e.length;h++,l+=c){const[u,f,d,p=0,y=0]=e[h];for(let g=0;g<c;g++){const m=pc*(s+g)/n,v=this.coating===ye.cloth&&f>.055?Math.sin(6*m+u*21)*Math.cos(4*m-u*37):0;this.vertex(y+Math.sin(m)*(f+a+.0021*v),u+.003*v,p+Math.cos(m)*(d+a+.0021*v),(h===0?.8:1)*(1+.1*v))}if(h)for(let g=0;g<r;g++){const m=l+g,v=l+(g+1)%c;this.quad(m-c,v-c,v,m)}}if(o&&a===0)for(const h of[0,e.length-1]){const[u,f,d,p=0,y=0]=e[h],g=this.vertex(y,u,p,h===0?.7:1);for(let m=0;m<n;m++){const v=pc*m/n,x=this.vertex(y+Math.sin(v)*f,u,p+Math.cos(v)*d),_=g+1+(m+1)%n;h?this.indices.push(g,x,_):this.indices.push(g,_,x)}}}oval(t,[e,n,s],[r,a,o],c=8){this.loft(t,[-1,-.74,0,.74,1].map(l=>{const h=Math.sqrt(1-l*l)||.12;return[n+a*l,r*h,o*h,s,e]}),c)}print(t,e,n,s,r){this.color.setHex(t);const a=(o,c)=>(o+=(c-.386)*.2,this.vertex(o,c,.011+.127*Math.sqrt(1-(o/.201)**2)));for(let o=0;o<=4;o++){const c=s+(r-s)*o/4,l=a(c,e);a(c,n),o&&this.quad(l-2,l,l+1,l-1)}}wheel(){const e=[[-.016,.001,xl],[-.016,.009,ps],[-.012,.015,zn],[-.012,.026,zn],[-.012,.03,an],[-.012,.035,xl],[-.011,.043,nn],[-.007,.049,11840411],[0,.051,8683380]];let n=this.positions.length/3;const s=e.concat(e.slice(0,-1).reverse().map(([r,a,o])=>[-r,a,o]));for(let r=0;r<s.length;r++,n+=24){const[a,o,c]=s[r];this.coating=o<.031?ye.metal:ye.rubber;for(let l=0;l<24;l++){const h=l*pc/24;if(this.color.setHex(o>=.015&&o<.03?l%3?ee:ps:c),this.vertex(a,o*Math.sin(h),o*Math.cos(h)),r){const u=n+l,f=n+(l+1)%24;this.quad(u-24,u,f,f-24)}}}}finish(){const t=new We,e=new Float32Array(this.joints.length);for(let s=0;s<e.length;s+=4)e[s]=1;t.setAttribute("position",new ae(this.positions,3)),t.setAttribute("color",new ae(this.colors,3)),t.setAttribute("uv",new ae(this.clothUV,2)),t.setAttribute("uv1",new ae(this.finishUV,2)),t.setAttribute("skinIndex",new Ol(this.joints,4)),t.setAttribute("skinWeight",new ae(e,4)),t.setIndex(this.indices),t.computeVertexNormals();const n=new Z0(t,T_());return n.name="Traffic Skater",n.add(...this.bones.filter(s=>!s.parent)),n.bind(new Bl(this.bones)),n.frustumCulled=!1,n.castShadow=!0,n}}function R_(i){const t=i.joint("jacket"),e=[[.004,.155,.117],[.043,.169,.129],[.062,.165,.123],[.081,.172,.131],[.156,.16,.121],[.21,.153,.111],[.262,.169,.118],[.311,.187,.124],[.338,.201,.125,.006],[.451,.201,.125,.006],[.49,.225,.115],[.522,.206,.1],[.552,.136,.085],[.568,.07,.068]];i.loft(ki,e,20),i.loft(ee,e.slice(0,3),20,0,20,.002),i.loft(zn,e.slice(2,4),20,0,20,.003);for(const n of[-1,1])i.loft(ee,e.slice(2,9),20,5*n-2,4,.004),i.loft(zn,e.slice(5,9),20,5*n-1,2,.006),i.loft(an,e.slice(7,9),20,5*n-2,4,.007),i.loft(an,e.slice(8,11),20,5*n-2,4,.004),i.loft(ee,e.slice(3,5),20,n===1?0:-3,3,.006);i.loft(an,e.slice(10),20,0,20,.005),i.loft(ee,[[.526,.109,.106],[.552,.105,.097],[.598,.085,.081]]),i.loft(zn,[[.581,.095,.089],[.589,.093,.087]]),i.coating=ye.skin,i.loft(Xa,[[.554,.067,.067],[.666,.063,.067,-.005]]),i.coating=ye.cloth,i.loft(an,e.slice(9,11),20,-3,6,.003),i.loft(ee,[[.447,.202,.127,.006],[.457,.21,.131,.004]],20,-3,6),i.loft(nn,[[.461,.212,.131],[.47,.218,.128]],20,-3,6),i.loft(ee,[[.153,.164,.128],[.169,.162,.127]],20,-3,6),i.loft(ps,[[.157,.169,.132],[.162,.169,.132]],20,-2,4),i.loft(an,[[.124,.009,.007,.125,-.046],[.164,.006,.005,.127,-.043]],6);for(let n=-2;n<=2;n++)i.loft(n?ps:an,[[.023,.173,.133],[.033,.175,.134]],40,2*n,1);return i.coating=ye.rubber,i.print(nn,.424,.447,-.11,-.007),i.print(nn,.346,.426,-.073,-.044),i.print(nn,.424,.447,.008,.102),i.print(nn,.385,.426,.008,.034),i.print(nn,.385,.407,.032,.102),i.print(nn,.365,.386,.076,.102),i.print(nn,.346,.367,.008,.102),t}function P_(i){const t=i.joint("helmet");i.coating=ye.skin,i.loft(Xa,[[-.114,.036,.038,-.056],[-.099,.056,.062,-.036],[-.078,.071,.077,-.015],[-.021,.082,.096],[.054,.081,.102],[.089,.051,.06]]),i.oval(Xa,[0,-.045,-.096],[.015,.023,.015]),i.coating=ye.rubber,i.loft(ee,[[-.073,.066,.089],[-.043,.087,.104],[.025,.096,.113]],16,-5,10),i.coating=ye.lens,i.loft(3815735,[[-.042,.088,.112],[-.021,.095,.12],[.006,.097,.122]],16,4,8),i.coating=ye.rubber;for(const n of[-1,1])i.oval(Xa,[n*.08,-.042,.004],[.014,.024,.017]),i.oval(ee,[n*.078,-.052,-.03],[.01,.062,.012]);const e=[[-.014,.094,.12,.012],[.005,.105,.136,.017],[.032,.113,.144,.019],[.054,.114,.149,.016],[.095,.096,.128,.014],[.124,.068,.089,.009],[.137,.024,.047]];i.coating=ye.shell,i.loft(nn,e,24),i.loft(ee,e.slice(0,3),24,0,24,.002),i.loft(ee,e.slice(2,5),24,-1,2,.002),i.loft(an,e.slice(2),24,-1,2,.004),i.loft(Jf,e.slice(1,3),24,-1,2,.004),i.loft(nn,[[.011,.111,.146,.015],[.017,.113,.148,.015]],24,-1,2,.005);for(const n of[-1,1])i.loft(ee,e.slice(3,6),24,n===1?1:-2,1,.003),i.loft(ee,e.slice(3,5),24,n===1?3:-4,1,.003),i.loft(ee,e.slice(3,5),24,n===1?5:-6,1,.003),i.loft(ki,e.slice(4,6),24,n===1?8:-9,1,.002),i.loft(ee,e.slice(2,4),24,n===1?4:-10,6,.003),i.loft(an,e.slice(2,4),24,n===1?7:-8,1,.004);return i.coating=ye.cloth,t}function L_(i,t){i.coating=ye.cloth;const e=i.joint("sleeve"),n=[[-.324,.046,.047],[-.282,.058,.055],[-.248,.06,.063],[-.204,.061,.071,.004],[-.173,.064,.073,.004],[-.152,.065,.076],[-.092,.071,.077],[-.053,.076,.082],[-.011,.074,.084],[.025,.066,.073],[.053,.048,.053],[.066,.022,.027]];i.loft(ki,n),i.loft(ee,n.slice(0,3),12,0,12,.002),i.loft(nn,n.slice(4,6),12,0,12,.002),i.loft(an,n.slice(5),12,0,12,.002),i.loft(Jf,n.slice(5,9),12,t*3-1,2,.004),i.loft(ee,n.slice(6,8),12,t*3-1,2,.006);const s=i.joint("elbow"),r=[[-.268,.039,.037],[-.223,.042,.044],[-.173,.045,.047],[-.161,.047,.048],[-.11,.055,.056],[-.053,.057,.058],[.012,.052,.05],[.042,.036,.035]];i.loft(zn,r),i.coating=ye.rubber,i.loft(an,r.slice(2,4),12,0,12,.001),i.loft(ee,r.slice(4,7),12,-3,6,.007),i.loft(ee,[[-.284,.042,.044],[-.227,.045,.046]]);const a=i.joint("glove");s.add(a),i.oval(ki,[0,-.04,-.009],[.033,.053,.047]),i.oval(ee,[t*.025,-.039,-.007],[.014,.033,.04]),i.oval(ee,[-t*.023,-.036,-.05],[.017,.038,.017]),i.oval(ee,[-t*.029,-.037,-.009],[.019,.036,.042]);for(let o=0;o<4;o++){const c=[.035,.042,.039,.03][o];i.oval(ee,[-t*.008,-.07-c*.36,-.04+o*.021],[.022,c,.0115],6)}return{upper:e,lower:s,hand:a}}function I_(i,t){i.coating=ye.cloth;const e=i.joint("thigh"),n=[[-.507,.045,.046],[-.474,.06,.064],[-.434,.065,.074],[-.388,.064,.076],[-.301,.074,.089,-.008],[-.219,.083,.098,-.009],[-.134,.09,.104,-.005],[-.086,.092,.11],[-.031,.092,.117,.012],[.012,.083,.113,.018],[.046,.065,.077,.016]];i.loft(ki,n),i.loft(ee,n.slice(0,4),12,0,12,.002),i.loft(ee,n.slice(3,9),12,t*3-1,2,.002),i.loft(zn,n.slice(4,8),12,t===1?2:-3,1,.004),i.loft(an,[[-.348,.072,.085],[-.337,.075,.088]],12,t*3-1,2,.004),i.loft(ps,[[-.373,.07,.081],[-.361,.073,.084]],12,t*3-1,2,.004);const s=i.joint("shin"),r=[[-.434,.039,.043],[-.329,.04,.045],[-.268,.046,.056,.009],[-.207,.054,.064,.012],[-.153,.059,.069,.013],[-.113,.06,.067,.008],[-.075,.057,.06],[-.005,.06,.059],[.042,.042,.044]];return i.loft(ki,r),i.loft(ee,r.slice(5),12,0,12,.003),i.loft(zn,r.slice(3,6),12,t*3-2,3,.002),i.loft(ee,r.slice(1,3),12,0,12,.002),i.loft(nn,[[-.277,.047,.056,.009],[-.266,.049,.059,.009]],12),i.coating=ye.shell,i.oval(ee,[0,-.018,-.045],[.067,.091,.042]),i.oval(zn,[0,-.008,-.077],[.05,.05,.014]),{thigh:e,shin:s}}function D_(i,t){const e=i.joint("inline skate"),n=[-.114,-.006,.102];i.coating=ye.metal;for(const a of[-1,1]){const o=a*.02;for(const c of n)i.loft(an,[[.04,.003,.009,c,o],[.052,.006,.017,c,o],[.103,.006,.048,c*.88,o]],8),i.oval(ps,[o*1.25,.051,c],[.004,.008,.008],6),i.oval(ee,[o*1.39,.051,c],[.003,.004,.004],6);i.loft(A_,[[.089,.005,.147,-.006,o],[.105,.008,.142,-.006,o]],10)}const s=[[.103,.048,.139,-.019],[.113,.059,.152,-.02],[.128,.062,.157,-.02],[.145,.063,.151,-.017],[.16,.062,.123,.008],[.178,.061,.104,.025],[.194,.057,.096,.034],[.223,.055,.08,.046],[.252,.052,.064,.047]];i.coating=ye.rubber,i.loft(xl,s,16),i.loft(zn,s.slice(1,3),16,0,16,.002),i.coating=ye.shell,i.loft(nn,s.slice(2,6),16,0,16,.003),i.loft(nn,s.slice(5),16,-5,10,.003),i.loft(ee,s.slice(2,8),16,-1,2,.005),i.loft(an,s.slice(3,6),16,t===1?2:-4,2,.005),i.loft(ee,s.slice(4,7),16,t===1?4:-6,2,.006),i.loft(ee,s.slice(3,6),16,7,2,.005),i.coating=ye.rubber,i.loft(ee,[[.196,.061,.093,.037],[.214,.061,.086,.043]],16),i.loft(ee,[[.235,.057,.078,.045],[.266,.056,.064,.046],[.289,.048,.055,.042]]),i.loft(an,[[.239,.061,.079,.045],[.257,.061,.073,.045]],16),i.loft(ki,[[.174,.006,.008,.13],[.248,.01,.011,.117],[.278,.009,.007,.122],[.289,.008,.006,.106]],6),i.coating=ye.metal,i.oval(zn,[t*.057,.248,.025],[.012,.014,.027],6),i.oval(ps,[t*.063,.194,.05],[.007,.014,.014],8),i.oval(ee,[t*.068,.194,.05],[.007,.009,.009],6);const r=n.map(a=>{const o=i.joint("wheel");return e.add(o),i.wheel(),{wheel:o,z:a}});return{foot:e,wheels:r}}function U_(){const i=new C_,t=i.joint("hips");i.loft(ki,[[-.092,.129,.078,.024],[-.05,.166,.12,.022],[.012,.178,.131,.013],[.064,.154,.112]],16);const e=R_(i),n=P_(i),s=[-1,1].map(a=>({side:a,...L_(i,a),...I_(i,a),...D_(i,a)})),r=i.finish();for(const{wheels:a,hand:o}of s){o.position.y=-.265;for(const{wheel:c,z:l}of a)c.position.set(0,.051,l)}return{pelvis:t,torso:e,head:n,limbs:s,mesh:r}}const N_={grade:0,tuck:0,prepare:0,air:0,landing:0,crash:0,menu:!1},{damp:Qe,smoothstep:La}=hn;class Fu{state="Idle";time=0;drive=0;turn=0;stop=0;tuck=0;uphill=0;sprint=0;menu=0;air=0;compress=0;prepare=0;stumble=0;recoil=0;staggerTime=0;bump=0;brace=0;crash=0;gather=0;advance(t,e,n,s,r,a,o){this.time+=t;const c=Math.min(1,e/23),l=La(o.grade,.012,.09),h=Math.max(o.tuck,La(-o.grade,.025,.11)*c),u=this.select(e,n,s,r,a,o,l,h);this.state=u,this.menu=o.menu?1:Qe(this.menu,0,8,t),this.crash=o.menu?0:Qe(this.crash,o.crash,17,t);const f=o.menu?0:hn.clamp(o.stumble??0,0,1);this.staggerTime=f>.01&&this.stumble<.01?0:this.staggerTime+t,this.stumble=Qe(this.stumble,f,19,t),this.bump=Qe(this.bump,o.menu?0:hn.clamp(o.bump??0,0,1),31,t);const d=u==="Bracing"?o.brace?.amount??0:0;this.brace=d>0?Qe(this.brace,d,22,t):0,this.recoil=Qe(this.recoil,f*(o.stumbleSide||1),13,t);const p=u==="Jump"||u==="Landing"||u==="Jump Preparation";this.gather=Qe(this.gather,p?1:0,p?16:8,t),this.air=p?o.air:0,this.prepare=Qe(this.prepare,u==="Jump Preparation"?o.prepare:0,22,t),this.compress=Qe(this.compress,p?Math.max(o.prepare,o.landing):0,27,t);const g=(1-this.menu)*(1-this.crash)*(1-Math.max(La(this.gather,0,.88),this.air,this.compress)),m=u==="Braking";return this.stop=Qe(this.stop,m?r*La(e,0,2.4):0,15,t),this.turn=Qe(this.turn,o.menu?0:n*(.36+.64*Math.sqrt(c)),12,t),this.drive=Qe(this.drive,m||o.menu?0:s,10,t),this.sprint=Qe(this.sprint,u==="Sprint"?1:0,7,t),this.uphill=Qe(this.uphill,u==="Uphill Skating"?l:0,7,t),this.tuck=Qe(this.tuck,(u==="Downhill Tuck"?h:c*.72)*(1-this.drive)*(1-this.stop)*g,8,t),g}select(t,e,n,s,r,a,o,c){return a.menu?"Idle":a.crash>0?"Crash":a.air>0?"Jump":(a.brace?.amount??0)>.01?"Bracing":a.landing>0?"Landing":a.prepare>0?"Jump Preparation":(a.stumble??0)>.025?"Stumble":s>.025&&t>.02?"Braking":t<.05&&n<.025?"Idle":Math.abs(e)>.24?e>0?"Lean Right":"Lean Left":n>.06?o>.12?"Uphill Skating":t>15&&n>.72?"Sprint":Math.sin(r)>0?"Push Right":"Push Left":c>.28?"Downhill Tuck":"Coasting"}}const fi=1/120,{clamp:os}=hn,vn=new L,Yn=new L,ze=new L,Fn=new L,je=new _n,di=new _n,yn=new L,me=new L,zs=new L,F_=new L(1,0,0);function Ou(i,t,e){di.copy(i.quaternion).invert().multiply(t.quaternion),Fn.set(0,1,0).applyQuaternion(di);const n=Math.acos(os(Fn.y,-1,1));n<.035||(i.rotateY(Math.atan2(Fn.x*e,Fn.z*e)),t.quaternion.copy(i.quaternion).multiply(di.setFromAxisAngle(F_,e*n)))}function to(i,t,e){const n=t.x*e*.5,s=t.y*e*.5,r=t.z*e*.5;i.set(i.x+n*i.w+s*i.z-r*i.y,i.y+s*i.w+r*i.x-n*i.z,i.z+r*i.w+n*i.y-s*i.x,i.w-n*i.x-s*i.y-r*i.z).normalize()}class O_{constructor(t,e,n,s,r){this.bone=t,this.center=new L(...e),this.invMass=1/n,this.invI=this.invMass/(s*s),t.getWorldQuaternion(this.q),t.getWorldPosition(this.p).add(ze.copy(this.center).applyQuaternion(this.q)),this.probes=r.map(([a,o,c,l])=>({local:new L(a,o,c).sub(this.center),world:new L,radius:l})),this.extent=Math.max(...this.probes.map(a=>a.local.length()+a.radius))}bone;p=new L;q=new _n;before=new L;previous=new _n;v=new L;omega=new L;center;probes;extent;invMass;invI;contact=!1;predict(){this.before.copy(this.p),this.previous.copy(this.q),this.v.y-=9.81*fi,this.p.addScaledVector(this.v,fi),to(this.q,this.omega,fi),this.contact=!1}weight(t,e){return this.invMass+this.invI*Fn.crossVectors(t,e).lengthSq()}project(t,e,n){this.p.addScaledVector(e,this.invMass*n),to(this.q,Fn.crossVectors(t,e),this.invI*n)}finish(){const t=this.v.y;this.v.subVectors(this.p,this.before).multiplyScalar(1/fi),this.contact&&(this.v.y=Math.min(this.v.y,.22+Math.max(t,-.14*t))),di.copy(this.previous).invert().premultiply(this.q),this.omega.set(di.x,di.y,di.z).multiplyScalar(Math.sign(di.w)*2/fi),this.omega.clampLength(0,11).multiplyScalar(this.contact?.72:.973)}energy(){return this.v.lengthSq()/this.invMass+this.omega.lengthSq()/this.invI}}class B_{constructor(t,e,n,s,r){this.a=t,this.b=e,this.limits=r,this.localA=new L(...n).sub(t.center),this.localB=new L(...s).sub(e.center)}a;b;limits;localA;localB;limit(t,e){je.copy(t).invert().multiply(e);const n=Math.sqrt(je.x**2+je.y**2+je.z**2);if(n<1e-8)return!1;const s=(je.w<0?-2:2)*Math.atan2(n,Math.abs(je.w))/n,r=je.x*s,a=je.y*s,o=je.z*s,c=this.limits,l=os(r,c[0],c[1]),h=os(a,c[2],c[3]),u=os(o,c[4],c[5]),f=Math.sqrt(l*l+h*h+u*u);return l===r&&h===a&&u===o&&f<=2.68?!1:(je.setFromAxisAngle(Fn.set(l,h,u).normalize(),Math.min(2.68,f)).premultiply(t),!0)}solve(){const{a:t,b:e}=this;if(this.limit(t.q,e.q)){je.multiply(di.copy(e.q).invert()),Fn.set(je.x,je.y,je.z),Fn.clampLength(0,.055);const s=Math.sign(je.w)*1.73/(t.invI+e.invI);to(t.q,Fn,-s*t.invI),to(e.q,Fn,s*e.invI)}if(vn.copy(this.localA).applyQuaternion(t.q),Yn.copy(this.localB).applyQuaternion(e.q),ze.subVectors(e.p,t.p).add(Yn).sub(vn),ze.lengthSq()<1e-10)return;me.copy(ze).normalize();const n=1/(t.weight(vn,me)+e.weight(Yn,me));t.project(vn,ze,n),e.project(Yn,ze,-n)}damp(){const{a:t,b:e}=this,n=(t.contact||e.contact?.2:.085)/(t.invI+e.invI);ze.subVectors(e.omega,t.omega),t.omega.addScaledVector(ze,n*t.invI),e.omega.addScaledVector(ze,-n*e.invI)}pose(){const{a:t,b:e}=this,n=t.bone,s=e.bone;s.quaternion.copy(this.limit(n.quaternion,e.q)?je:e.q),s.position.copy(n.position).add(vn.addVectors(this.localA,t.center).applyQuaternion(n.quaternion)).sub(Yn.addVectors(this.localB,e.center).applyQuaternion(s.quaternion))}}class z_{constructor(t,e,n=0,s=0){this.a=t,this.b=e,this.startA=n,this.startB=s,this.extentSq=(t.extent+e.extent)**2}a;b;startA;startB;extentSq;solve(){const{a:t,b:e}=this;if(t.p.distanceToSquared(e.p)>this.extentSq)return;let n=0;for(let r=this.startA;r<t.probes.length;++r){const a=t.probes[r];for(let o=this.startB;o<e.probes.length;++o){const c=e.probes[o],l=a.radius+c.radius-.009,h=a.world.distanceToSquared(c.world);if(h>=l*l)continue;const u=l-Math.sqrt(h);u<=n||(n=u,me.subVectors(a.world,c.world),h<1e-10&&me.subVectors(t.p,e.p),me.normalize(),vn.subVectors(a.world,t.p),Yn.subVectors(c.world,e.p))}}if(n<=0)return;const s=1/(t.weight(vn,me)+e.weight(Yn,me));ze.copy(me).multiplyScalar(Math.min(.021,.78*n)),t.project(vn,ze,s),e.project(Yn,ze,-s)}}class k_{c=1;s=0;top=0;box;set(t,e){this.box=t,this.c=Math.cos(t.yaw),this.s=Math.sin(t.yaw),this.top=e(t.z)+t.height}penetration(t,e){const n=this.box,s=this.top+e-t.y;if(s<=0)return 0;const r=t.x-n.x,a=t.z-n.z,o=this.c*r-this.s*a,c=n.halfWidth+e-Math.abs(o);if(c<=0)return 0;const l=this.s*r+this.c*a,h=n.halfDepth+e-Math.abs(l);return h<=0?0:(s<c&&s<h?me.set(0,1,0):c<h?me.set(this.c,0,-this.s).multiplyScalar(o<0?-1:1):me.set(this.s,0,this.c).multiplyScalar(l<0?-1:1),Math.min(c,h,s))}}function Bu(i,t,e,n,s){i.contact=!0,vn.copy(e).applyQuaternion(i.q).addScaledVector(me,-n),Yn.copy(e).applyQuaternion(i.previous).addScaledVector(me,-n),zs.subVectors(i.before,i.p).add(Yn).sub(vn),zs.x+=(s?.vx??0)*fi,zs.z+=(s?.vz??0)*fi,zs.addScaledVector(me,-me.dot(zs)).clampLength(0,t*(s?.34:.72)),ze.copy(zs).addScaledVector(me,t),i.project(vn,ze,1/i.weight(vn,me))}class V_{bodies=[];joints=[];contacts=[];nearby=[];count=0;remaining=0;slope=0;firstStep=!0;hips;torso;surface;constructor(t,e,n,s,r,a){this.surface=t.mesh;for(const{upper:m,lower:v,thigh:x,shin:_,hand:w}of t.limbs)Ou(m,v,1),Ou(x,_,-1),w.quaternion.identity();this.surface.updateWorldMatrix(!0,!0);const o=(m,v,x,_,w)=>{const T=new O_(m,v,x,_,w);return this.bodies.push(T),T},c=(m,v,x,_,w=[0,0,0])=>this.joints.push(new B_(m,v,x,w,_));this.hips=o(t.pelvis,[0,0,.01],11,.137,[[-.066,0,.012,.132],[.066,0,.012,.132]]),this.torso=o(t.torso,[0,.287,0],26,.198,[[0,.095,0,.171],[-.075,.26,0,.131],[.075,.26,0,.131],[-.093,.437,0,.144],[.093,.437,0,.144],[0,.545,0,.102]]);const l=o(t.head,[0,.017,.01],5,.121,[[0,.025,.01,.162]]);c(this.hips,this.torso,[0,0,0],[-.79,.33,-.56,.56,-.43,.43]),c(this.torso,l,[0,.682,-.035],[-.55,.7,-.89,.89,-.47,.47]);const h=[],u=(m,v,x=0,_=0)=>this.contacts.push(new z_(m,v,x,_));for(const m of t.limbs){const v=m.side,x=o(m.upper,[0,-.147,0],2.3,.111,[[0,-.022,0,.093],[0,-.147,0,.089],[0,-.257,0,.075]]),_=o(m.lower,[0,-.169,0],1.8,.124,[[0,-.03,0,.073],[0,-.13,0,.076],[0,-.232,0,.063],[0,-.322,-.008,.071]]),w=o(m.thigh,[0,-.201,0],7.9,.154,[[0,-.023,.01,.127],[0,-.167,0,.123],[0,-.304,-.01,.101],[0,-.419,0,.091]]),T=o(m.shin,[0,-.212,0],3.9,.143,[[0,-.026,-.012,.091],[0,-.142,.012,.084],[0,-.25,.01,.077],[0,-.359,0,.065]]),R=o(m.foot,[0,.133,0],1.9,.111,[[0,.06,-.113,.067],[0,.06,0,.064],[0,.06,.102,.067],[0,.133,-.106,.087],[0,.164,.032,.105],[0,.237,.051,.085]]);c(this.torso,x,[v*.207,.475,0],[-.95,2.38,-.98,.98,v>0?-.25:-2.1,v>0?2.1:.25]),c(x,_,[0,-.295,0],[.035,2.39,-.47,.47,-.08,.08]),c(this.hips,w,[v*.09,0,0],[-.39,2.14,-.57,.57,v>0?-.15:-.89,v>0?.89:.15]),c(w,T,[0,-.465,0],[-2.42,-.018,-.1,.1,-.045,.045]),c(T,R,[0,-.44,0],[-.53,.78,-.57,.57,-.32,.32],[0,.184,.044]),h.push({upper:x,lower:_,thigh:w,shin:T,skate:R}),u(this.torso,x,0,2),u(this.torso,w,1,2),u(x,l),u(_,l),u(x,this.hips);for(const M of[_,T,R])u(M,this.torso),u(M,this.hips);u(w,R),u(T,l),u(R,l)}const[f,d]=h;u(f.thigh,d.thigh,1,1),u(f.upper,d.upper),u(f.lower,d.lower),u(f.shin,d.shin),u(f.skate,d.skate);for(const m of h){const v=m===f?d:f;u(m.upper,v.lower),u(m.thigh,v.shin),u(m.thigh,v.skate),u(m.shin,v.skate);for(const x of h)u(m.lower,x.thigh),u(m.lower,x.shin),u(m.lower,x.skate)}const p=os(a,0,1);me.set(s,0,r).normalize();const g=Math.max(0,n*me.z-e*me.x)*(.32+.17*p)+.92*p;for(const m of this.bodies){const v=os(m.p.y-this.hips.p.y,-.9,.76);m.v.set(e,.14+.36*p,-n),m.v.addScaledVector(me,g*(1-.41*v)),m.v.z-=v*(1.15+p),m.omega.set(-2.6-p,me.x*2.2+.45,me.x*2.87+.57)}}collide(t,e){for(const{local:n,radius:s}of t.probes){yn.copy(n).applyQuaternion(t.q).add(t.p);const r=e(yn.z,yn.x)+s-yn.y;r>0&&(me.set(0,1,-this.slope).normalize(),Bu(t,r,n,s));for(let a=0;a<this.count;++a){const o=this.nearby[a],c=o.penetration(yn,s);c>0&&Bu(t,c,n,s,o.box)}}}integrate(t){const e=this.hips.p.z;this.slope=(t(e+.15)-t(e-.15))/.3;let n=0;for(const r of this.bodies)r.predict(),n+=r.energy();for(let r=0;r<7;++r){for(const a of this.joints)a.solve();for(const a of this.bodies)for(const o of a.probes)o.world.copy(o.local).applyQuaternion(a.q).add(a.p);for(const a of this.contacts)a.solve();for(const a of this.bodies)this.collide(a,t)}let s=0;for(const r of this.bodies){const a=Math.max(3.2,r.v.length()+.55);r.finish(),r.v.clampLength(0,Math.min(32,a)).multiplyScalar(.9987),s+=r.energy()}for(const r of this.joints)r.damp();if(s>n){const r=Math.sqrt(n/s);for(const a of this.bodies)a.v.multiplyScalar(r),a.omega.multiplyScalar(r)}}advance(t,e,n,s,r){this.remaining+=os(t,0,.125),this.count=0;for(const a of n){const o=1.55+32*this.remaining,c=Math.cos(a.yaw),l=Math.sin(a.yaw),h=this.hips.p.x-a.x,u=this.hips.p.z-a.z;if(Math.abs(c*h-l*u)>a.halfWidth+o||Math.abs(l*h+c*u)>a.halfDepth+o)continue;(this.nearby[this.count]??=new k_).set(a,e),this.count++}for(this.firstStep&&(this.clearance(e,s,!0),this.firstStep=!1);this.remaining+1e-10>=fi;)this.integrate(e),this.remaining-=fi;r?(this.pose(s),this.clearance(e,s,!1)):s.copy(this.torso.p)}clearance(t,e,n){const s=this.surface;s.updateWorldMatrix(!0,!0);const{position:r,skinIndex:a}=s.geometry.attributes,o=s.skeleton.bones,c=vn.set(0,0,0),l=t(e.z),h=(t(e.z+.3)-t(e.z-.3))/.6;for(let u=0;u<4;++u){let f=0,d=0;for(let p=0;p<r.count;p++){yn.fromBufferAttribute(r,p).applyMatrix4(o[a.getX(p)].matrixWorld).add(c),yn.y<l+h*(yn.z-e.z)+.25&&(f=Math.max(f,t(yn.z,yn.x)-yn.y));for(let y=0;y<this.count;y++){const g=this.nearby[y].penetration(yn,0);g>d&&(d=g,ze.copy(me))}}if(d>0&&c.addScaledVector(ze,d+.001),f>0&&(c.y+=f+.001),!d)break}for(const u of this.bodies)u.bone.position.add(c),n&&u.p.add(c);e.add(c)}pose(t){const{hips:e,torso:n}=this;e.bone.quaternion.copy(e.q),e.bone.position.copy(e.p).sub(ze.copy(e.center).applyQuaternion(e.q));for(const s of this.joints)s.pose();t.copy(n.center).applyQuaternion(n.bone.quaternion).add(n.bone.position)}}const{clamp:Ia,smoothstep:Da,damp:G_}=hn,H_=Math.PI*2;class zu{extension=0;reach=0;lift=0;yaw=0;spin=0;x=0;z=0;rolling=0;tracked=!1;sample(t,e){const n=t/H_+(e<0?.5:0),s=n-Math.floor(n);this.extension=Da(s,.065,.505)*(1-Da(s,.535,.964)),this.reach=Da(s,.115,.548)*(1-Da(s,.62,.995)),this.lift=Math.sin(Math.PI*Ia((s-.535)/.43,0,1))**2}track(t,e,n,s,r,a,o,c,l){const h=s+n.x*r+n.z*a,u=n.z*r-n.x*a,f=this.tracked&&t>0&&t<=.09&&Math.abs(h-this.x)<.7,d=f?Ia((h-this.x)/t,-8,8):0,p=e-(f?Ia((u-this.z)/t,-3,3):0);this.x=h,this.z=u,this.tracked=!0;const y=d*r+p*a,g=p*r-d*a,m=Ia(-Math.atan2(y,Math.max(1.6,g)),-.53,.53),v=hn.lerp(o,m,f?c:0);this.yaw=f?G_(this.yaw,v,28,t):v;const x=Math.max(0,g*Math.cos(this.yaw)-y*Math.sin(this.yaw));this.rolling=hn.lerp(x,this.rolling*Math.exp(-.13*t),l),this.spin=this.rolling*t/.051}}const{clamp:mc,smoothstep:ku}=hn,Vu=new L(0,-1,0),vr=.295,gc=.265;class W_{normal=new L;tangent=new L;up=new L;rotation=new _n;basis=new Kt;wrist=new L;target=new L;line=new L;pole=new L;outward=new L;span=0;offset=0;height=0;side=!1;gap=0;set(t,e){const n=Math.cos(e.yaw),s=Math.sin(e.yaw),r=t.position.x-e.x,a=t.position.z-e.z,o=n*r-s*a,c=s*r+n*a,l=Math.abs(o)-e.halfWidth,h=Math.abs(c)-e.halfDepth;this.side=l>h,this.gap=Math.max(l,h),this.offset=this.side?c:o,this.span=Math.max(0,(this.side?e.halfDepth:e.halfWidth)-.116),this.normal.set(this.side?n:s,0,this.side?-s:n).multiplyScalar((this.side?o:c)<0?-1:1),this.tangent.set(this.side?s:n,0,this.side?n:-s),this.rotation.copy(t.quaternion).invert(),this.normal.applyQuaternion(this.rotation),this.tangent.applyQuaternion(this.rotation),this.up.set(0,1,0).applyQuaternion(this.rotation),this.height=e.height<1.6?.842:e.height<1.92?.978:1.14}protect(t,e){let n=0;for(const s of[-1,0,1])this.target.set(s*.207,s?.475:.682,s?0:-.035).applyQuaternion(e.quaternion).add(e.position),n=Math.max(n,(s?.098:.172)-this.gap-this.normal.dot(this.target));t.position.addScaledVector(this.normal,n),e.position.copy(t.position)}protectSkate(t){const e=this.normal,n=.085+.108*Math.abs(e.dot(this.line.set(0,0,1).applyQuaternion(t.quaternion))),s=this.gap+e.dot(this.target.set(0,.15,0).applyQuaternion(t.quaternion).add(t.position));if(s<n){const r=(n-s)/(1-e.y*e.y);t.position.x+=e.x*r,t.position.z+=e.z*r}}protectKnee(t,e,n,s){const r=this.normal,a=.098-this.gap-r.dot(t);if(s*r.dot(n)>=a)return;this.outward.copy(r).addScaledVector(e,-r.dot(e));const o=s*this.outward.length();if(o<1e-6)return;this.outward.normalize();const c=mc(a/o,-1,1);this.line.crossVectors(e,this.outward);const l=Math.sqrt(1-c*c)*(this.line.dot(n)<0?-1:1);n.copy(this.outward).multiplyScalar(c).addScaledVector(this.line,l)}solve(t,e,n,s,r){const{normal:a,tangent:o,up:c,line:l,pole:h,wrist:u,target:f,outward:d}=this,p=e.position,y=this.side&&t*a.x>0,g=o.dot(p)+(this.side?-.235:t*.132),m=mc(g+this.offset,-this.span,this.span)-this.offset;f.copy(a).multiplyScalar(.054-this.gap).addScaledVector(o,m),f.addScaledVector(c,(this.height-f.y)/c.y),l.subVectors(f,p);const v=l.dot(a),x=.554**2-v*v;x>0&&l.lengthSq()>.554**2&&Math.abs(m)<this.span&&(l.addScaledVector(a,-v).setLength(Math.sqrt(x)),f.copy(p).addScaledVector(a,v).add(l));const _=y?0:r*(1-ku(f.distanceTo(p),.58,.94));u.copy(s.position).applyQuaternion(n.quaternion).add(n.position);const w=this.gap+a.dot(u);if(_===0&&w>.155&&this.gap+a.dot(n.position)>.09)return;const T=Math.max(_,1-ku(w,.06,.17));u.lerp(f,_);const R=.054+.105*(1-T**3);u.addScaledVector(a,Math.max(0,R-this.gap-a.dot(u))),l.subVectors(u,p);const M=mc(l.length(),.209,vr+gc-.002);l.normalize(),u.copy(p).addScaledVector(l,M);const b=(vr*vr-gc*gc+M*M)/(2*M),N=Math.sqrt(Math.max(0,vr*vr-b*b));h.set((this.side?.61:1.35)*t,-1,.27).addScaledVector(a,.36),h.lerp(d.subVectors(n.position,p).normalize(),1-T),n.position.copy(p).addScaledVector(l,b),h.addScaledVector(l,-h.dot(l)).normalize(),this.gap+a.dot(n.position)+N*a.dot(h)<.085&&(d.copy(a).addScaledVector(l,-a.dot(l)),d.lengthSq()>1e-6&&h.copy(d).normalize()),n.position.addScaledVector(h,N),e.quaternion.setFromUnitVectors(Vu,l.subVectors(n.position,p).normalize()),n.quaternion.setFromUnitVectors(Vu,l.subVectors(u,n.position).normalize()),d.copy(a).multiplyScalar(t),h.copy(c).negate(),l.crossVectors(d,h),this.rotation.setFromRotationMatrix(this.basis.makeBasis(d,h,l)),s.quaternion.copy(n.quaternion).invert().multiply(this.rotation),this.rotation.identity(),s.quaternion.slerp(this.rotation,1-T)}}const X_=new L(0,-1,0),xc=.465,Gu=.44;function Ua(i,t,e){i.quaternion.setFromUnitVectors(X_,t.normalize()),i.rotateY(e)}class q_{root=new On;rig=U_();delta=new L;bend=new L;ankle=new L;brakeFoot=new L;motion=new Fu;left=new zu;right=new zu;support=new W_;ragdoll;focus=new L;get falling(){return this.ragdoll!==void 0}get state(){return this.falling?"Crash":this.motion.state}constructor(){this.root.add(this.rig.mesh),this.update(0,0,0,0,0,0)}bounds(t){return this.root.updateWorldMatrix(!0,!1),this.root.updateMatrixWorld(!0),t.setFromObject(this.rig.mesh,!0)}fall(t,e,n,s,r){this.ragdoll||(this.root.updateMatrixWorld(!0),this.ragdoll=new V_(this.rig,t,e,n,s,r),this.root.position.set(0,0,0),this.root.quaternion.identity(),this.ragdoll.pose(this.focus))}simulateFall(t,e,n,s=!0){this.ragdoll?.advance(t,e,n,this.focus,s)}recover(){this.ragdoll=void 0,this.motion=new Fu,this.focus.set(0,0,0);for(const{wheels:t}of this.rig.limbs)for(const{wheel:e}of t)e.rotation.x=0;this.update(0,0,0,0,0,0)}solveLeg(t,e,n,s,r){const{ankle:a,delta:o,bend:c}=this;this.motion.brace&&this.support.protectSkate(n),a.set(0,.184,.044).applyQuaternion(n.quaternion).add(n.position),o.subVectors(a,t.position);const l=xc+Gu-.006;if(o.lengthSq()>l*l){const d=Math.sqrt(Math.max(0,l*l-o.y*o.y)/(o.x*o.x+o.z*o.z||1));n.position.x+=o.x*(d-1),n.position.z+=o.z*(d-1),o.x*=d,o.z*=d,a.copy(t.position).add(o)}const h=o.length(),u=(h*h+xc**2-Gu**2)/(2*h),f=Math.sqrt(Math.max(0,xc**2-u**2));o.divideScalar(h),c.set(s*.09-Math.sin(r),0,-Math.cos(r)),c.addScaledVector(o,-c.dot(o)).normalize(),e.position.copy(t.position).addScaledVector(o,u),this.motion.brace&&this.support.protectKnee(e.position,o,c,f),e.position.addScaledVector(c,f),Ua(t,o.subVectors(e.position,t.position),r*.65),Ua(e,o.subVectors(a,e.position),r)}update(t,e,n,s,r,a,o=N_){if(this.ragdoll)return;const{pelvis:c,torso:l,head:h,limbs:u}=this.rig,f=this.motion,d=f.advance(t,e,n,s,r,a,o),{menu:p,crash:y,compress:g,air:m,time:v,prepare:x,bump:_}=f,w=hn.smoothstep(f.brace,0,.72);w&&o.brace&&this.support.set(this.root,o.brace.box);const T=this.support.normal.x*w,R=f.stumble*(1-w),M=f.recoil*Math.cos(f.staggerTime*13.5)*(1-w),b=Math.cos(this.root.rotation.y),N=Math.sin(this.root.rotation.y),A=hn.clamp(e/23,0,1)*(1-p),I=f.turn*(1-p)*(1-y)*(1-.65*m)*(1-w),D=f.stop*d,U=f.drive*(1-D)*(1-Math.abs(I)*.26)*(1-.76*R)*d*(1-w),B=U*(1-.29*A+.09*f.uphill),k=f.tuck*d,V=Math.cos(a-.17)*B,Q=Math.sin(a+.18)*B,$=Math.cos(a*2-.32)*B,ot=1-Math.max(U,hn.smoothstep(A,0,.16),y),st=Math.sin(v*1.86)*ot,at=Math.sin(v*.82)*p,ut=.193+.326*A+.172*U+.077*f.sprint*U+.109*f.uphill*U+.286*k-.255*D+.26*g+.11*m+.51*y-.081*p+.012*st+.103*R+.092*x+.105*_,Gt=hn.lerp(ut,hn.clamp(this.support.gap*1.16-.073,.28,.67),w);c.position.set(.068*V+.179*I-.074*D+.055*p+.014*at-.116*y+.096*M,.998-.073*A-.088*U-.085*k-.123*D-.021*$-.035*Math.abs(I)-.166*g-.118*m-.301*y+.006*st-.083*R-.044*x-.128*_-.173*w,.035+.078*A+.034*D+.074*g+.07*y+(.06-hn.clamp(this.support.gap-.53,0,.13)*.67)*w),c.rotation.set(-.09,.155*V-.088*I-.235*D+.094*p,-.143*I-.079*Q+.055*p-.136*M,"ZXY"),l.position.copy(c.position),l.rotation.set(-Gt,-.248*V-.098*Q-.114*I+.171*D-.161*p+.032*at+.27*y+.3*T,-.348*I-.154*V-.051*Q+.063*D-.048*p+.36*y-.348*M+.065*T,"ZYX"),w&&this.support.protect(c,l),h.position.set(0,.682+.003*st,-.035).applyQuaternion(l.quaternion).add(l.position),h.rotation.set(-Gt*.31+o.grade*.5+.016*st-.47*y,-.225*I-.058*V+.265*p+.102*at+.47*T,-.159*I-.043*Q+.21*y-.184*M,"ZXY");for(const{side:bt,foot:W,shin:et,thigh:it,upper:xt,lower:yt,hand:wt,wheels:te}of u){const Ut=bt===1,Z=Ut?this.right:this.left;Z.sample(a,bt);const{extension:tt,reach:J}=Z,ft=Z.lift*U,P=-.078*I-bt*(.035+.345*tt*B+.192*R)+(Ut?-1.326:-.051)*D+(Ut?-.12:.65)*p-bt*(.218*m+.423*y),Pt=-.251*I+bt*(.294*tt*B-.061*U*(1-tt))+(Ut?.241:.033)*D-.113*M,vt=Math.max(0,.007*Math.abs(Math.sin(Pt))-.002*Math.cos(Pt));W.position.set(bt*(.117-.051*U+.454*tt*B-.039*D+.088*y+.096*R)+(Ut?.024:-.112)*p+.024*bt*m,(.143-.043*A)*ft+vt+(Ut?.168:.101)*m,bt*(-.056*(1-U)+.058*I*(1-D)+.268*D-.093*m)+.067*D+U*(-.135+(.438-.118*A)*J)+(Ut?-.02:.055)*p+.154*bt*M+(Ut?.31:-.185)*y),Z.track(t,e,W.position,this.root.position.x,b,N,P,.91*U*(1-ft),Math.max(ft,m)),W.rotation.set(-.372*ft+(Ut?.215:-.216)*m,Z.yaw,Pt,"YXZ"),it.position.set(bt*.09,0,0).applyQuaternion(c.quaternion).add(c.position),this.solveLeg(it,et,W,bt,P+(Ut?.897:0)*D-.067*I);for(const{wheel:K}of te)K.rotation.x=o.menu?0:(K.rotation.x-Z.spin)%(Math.PI*2);Ut&&(this.brakeFoot.set(vt>0?-.007:0,0,-.006).applyQuaternion(W.quaternion).add(W.position),this.brakeFoot.y=0);const Bt=bt*Math.cos(a-.37)*B,ct=bt*Math.cos(a-.63)*B,C=Math.max(0,ct)+k+1.17*x,S=Math.max(0,-ct),F=Math.max(0,bt*T),q=.28*Math.abs(I)+.64*D+1.12*m+.36*(g-x)+1.2*R+.76*F;xt.position.set(bt*.207,.475+.006*st,0).applyQuaternion(l.quaternion).add(l.position),this.delta.set(bt*(.245+.18*C+q+.26*y)+.12*I,-.879+.45*C+.556*m+.25*y+.55*R+.29*bt*M+.14*x+.33*F,.237+1.25*Bt+.804*k+.26*g+.64*x-.34*m-.79*y+bt*(.16*p-.24*D)+.048*st),Ua(xt,this.delta,-.18*bt),yt.position.copy(xt.position).addScaledVector(this.delta,.295),this.delta.set(bt*(-.026-.78*S-.366*C+.55*q+.23*x)+.21*I,-.865+1.22*S+.345*C+.87*m+.46*y+.84*R+.24*x,-.574-.47*S+1.29*C-.61*y+.159*p+.076*at),Ua(yt,this.delta,-.31*bt),wt.quaternion.identity(),w&&this.support.solve(bt,xt,yt,wt,w)}}}function Qf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new We;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Hu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][f]);const p=Hu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Hu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Oe(a,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const y=h.getComponent(f,p);o.setComponent(f+u,p,y)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}class lo{pieces=[];part(t,e,n=0,s=0,r=0){t.index&&(t=t.toNonIndexed());const a=new Vt(e),o=t.attributes.position.count,c=new Float32Array(3*o);for(let l=0;l<o;l++)a.toArray(c,l*3);t.deleteAttribute("uv"),t.setAttribute("color",new Oe(c,3)),this.pieces.push(t.translate(n,s,r))}box(t,e,n,s,r,a,o,c=0,l=0){this.part(new Qn(r,a,o).rotateX(c).rotateY(l),t,e,n,s)}finish(){const t=Qf(this.pieces);for(const e of this.pieces)e.dispose();return t}}const vl=Math.PI*2,as=i=>.5+.5*Math.sin(i*73.739+Math.cos(2.89*i)*18.8);function Y_(i){const t=new lo,e=fe.rampHeights[i],n=fe.rampLengths[i],s=Math.atan2(e,n),r=Math.hypot(n,e),a=2.36,o=i===0,c=i===1,l=o?7491635:c?5593948:3947322,h=o?[10385490,12227172,11962969,9925198]:c?[7435635,7961724]:[5591634,5591637],u=o?20:c?5:8;for(let f=0;f<u;f++){const d=(f+.5)/u;if(t.box(h[f%h.length],0,d*e-.02,(.5-d)*n,a,.05,r/u-(o?.009:.002),s),o)for(const p of[-1.01,-.88,.88,1.01])t.box(4143411,p,d*e+.008,(.5-d)*n,.024,.006,.024,s)}if(c)for(let f=1;f<29;f++)t.box(4607055,0,e*f/29+.008,n*(.5-f/29),2.23,.017,.031,s);if(i===2){const f=new Pf;f.moveTo(-n/2,0),f.lineTo(n/2,e),f.lineTo(n/2,0),t.part(new Gl(f,{depth:a-.018,bevelEnabled:!1}).translate(0,0,-a/2+.009).rotateY(Math.PI/2),l);for(let d=0;d<145;d++){const p=as(d);t.box(d%3?5065806:6710630,(as(d+403)-.5)*2.28,e*p+.007,n*(.5-p),.01+as(5+d)*.06,.004,.05,s)}}else for(const f of[-1.11,0,1.11]){t.box(l,f,e/2-.052,0,.09,.105,r,s);for(let d=1;d<=5;d++){const p=d/5,y=e*p-.045;t.box(l,f,y/2,n*(.5-p)+.08,.11,y,.12)}t.box(l,f,.055,-.26,.115,.105,n-.4)}for(const f of[-1,1]){t.box(3420982,1.13*f,e/2+.015,0,.096,.036,r,s);for(let d=0;d<8;d++){const p=(d+.5)/8;t.box(14263374,1.13*f,p*e+.035,n*(.5-p),.091,.007,.29,s)}}t.box(3487543,0,e-.007,.07-n/2,a,.037,.146,s);for(let f=-4;f<=4;f++)t.box(13871973,f*.25,e+.013,.07-n/2,.128,.008,.117,s,-.26);return t.finish()}function j_(){const i=new lo,t=34,e=(s,r)=>{const a=s*vl/t,o=as(s%t),c=[.001,.49+.2*o,.84+.123*o,1.02+.06*o,1.085+.24*o][r];return[Math.cos(a)*c,[-1,-.86+.19*o,-.28+.24*o,.045+.092*o,.016][r],Math.sin(a)*c]},n=[[2367777,3156778],[3814192,2630694],[5591637,3815479],[6841705,4407876]];for(let s=0;s<t;s++){for(let o=0;o<4;o++){const c=e(s,o),l=e(s+1,o),h=e(s+1,o+1),u=e(s,o+1),f=new We;f.setAttribute("position",new ae([...c,...l,...h,...c,...h,...u],3)),f.computeVertexNormals(),i.part(f,n[o][+(as(s+o*10)>.5)])}const r=vl*s/t,a=1.13+as(s+8)*.51;if(s%5===0){const o=-r+.19;i.box(2697002,Math.cos(r)*1.37,.037,Math.sin(r)*1.37,.67,.012,.029,0,o),i.box(2697002,Math.cos(r)*1.78,.038,Math.sin(r)*1.78,.33,.012,.018,0,o-.62)}i.part(new sr(.035+.052*as(s+35),0).scale(1,2.6,.84),s%2?7565163:4538430,a*Math.cos(r),.04,a*Math.sin(r))}return i.finish()}function Z_(i){const t=new lo;if(i===1){t.box(2630950,0,-.058,0,.713,.033,.68);for(let e=-5;e<=5;e++)t.box(6907235,e*.055,-.037,0,.032,.033,.57);for(const e of[-1,1])t.box(4275772,e*.308,-.022,0,.066,.063,.667),t.box(4933446,0,-.02,e*.29,.69,.06,.11),t.box(5722961,0,-.024,e*.13,.6,.025,.047)}else{const e=i===2?.062:.006;for(const[n,s,r]of[[.354,e-.005,3486259],[.338,e,6841956],[.317,e+.001,1973534],[.302,e+.003,4473927]])t.part(new Bn(n,n,.025+s,32),r,0,(s-.025)/2,0);for(let n=-6;n<=6;n++){const s=n*.042,r=Math.sqrt(.283**2-s*s)*2;t.box(6315353,0,e+.007,s,r,.009,.013),t.box(5460047,s,e+.007,0,.012,.008,r)}for(let n=0;n<6;n++){const s=vl*n/6;t.part(new Bn(.014,.014,.01,6),2433826,.328*Math.cos(s),e+.004,.328*Math.sin(s))}}return t.finish()}function Wu(i){const t=new lo,e=16,n=i===1,s=n?.65:2.05,r=n?.067:.089,a=n?10:1;for(let o=0;o<e;o++){const c=r*Math.sin(Math.PI*o/e)**2,l=r*Math.sin(Math.PI*(o+1)/e)**2,h=s*(.5-(o+.5)/e),u=Math.atan2(l-c,s/e);for(let f=0;f<a;f++){const d=2.98/a,p=(f+.5)*d-1.49,y=n?f%2?12290349:2565930:5263185;if(t.box(y,p,(c+l)/2-.042,h,d-.002,.1,s/e/Math.cos(u)+.004,u),!n&&o>=2&&o<8)for(const g of[-1,1])t.box(13091503,g*(8-o)*.17,(c+l)/2+.012,h,.31,.009,s/e,u)}}return t.finish()}function $_(){return new kn({uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`})}class K_{root=new On;pose=new Me;cuts=[];wet=$_();batches=new Map;constructor(){const t=new _i({vertexColors:!0,side:on}),e=(n,s,r=t)=>{const a=s.map(o=>{const c=new xs(o,r,10);return c.instanceMatrix.setUsage(jn),c.frustumCulled=!1,this.root.add(c),c});this.batches.set(n,a)};e("ramp",[0,1,2].map(Y_)),e("cover",[0,1,2].map(Z_)),e("hole",[j_()]),e("puddle",[new Fe(2.2,2.2).rotateX(-Math.PI/2)],this.wet),e("bump",[Wu(0),Wu(1)])}render(t,e,n,s){this.wet.uniforms.time.value=(this.wet.uniforms.time.value+s)%300,this.cuts.length=0;for(const r of this.batches.values())for(const a of r)a.count=0;for(const r of ls(t)){const a=t-r.station;if(r.type==="debris"||a>9||a<-Math.min(e,r.type==="ramp"?146:99))continue;const o=this.batches.get(r.type),c=o[r.variant]??o[0];(r.type==="hole"||r.type==="cover"&&r.variant===1)&&(r.z=a,this.cuts.push(r));const l=this.pose;l.rotation.set(Math.atan(rn(r.station)),r.yaw,0,"XYZ"),l.position.set(r.x,n(a)+.005,a),r.type==="hole"?l.scale.set(r.halfWidth,r.height,r.halfDepth):r.type==="puddle"?l.scale.set(r.halfWidth,1,r.halfDepth):r.type==="bump"&&r.variant===0?l.scale.set(1,r.height/.089,r.halfDepth*2/2.05):l.scale.setScalar(1),l.updateMatrix(),c.setMatrixAt(c.count++,l.matrix)}for(const r of this.batches.values())for(const a of r)a.visible=!!a.count,a.visible&&(a.instanceMatrix.needsUpdate=!0);return this.cuts}}class J_ extends wn{mode="";horizontal=0;lift=0;incline=0;side=0;response=0;turn=0;subject=new L;cameraLift=0;heading=0;from=new L;startRotation=new _n;fromFov=0;end=new L;endRotation=new _n;offset=new L;corner=new L;extent=new ti;target=new L;direction=new L;framedAspect=0;reset(){this.mode="",this.response=this.side=this.cameraLift=0,this.updateProjectionMatrix()}projectBounds(t){this.updateMatrixWorld(),this.extent.makeEmpty();for(let e=0;e<8;e++)this.corner.set(e&1?t.min.x:t.max.x,e&2?t.min.y:t.max.y,e&4?t.min.z:t.max.z),this.extent.expandByPoint(this.corner.project(this));return this.extent}finish(t,e,n,s=0){if(this.mode!=="framed"&&(this.from.copy(this.position),this.startRotation.copy(this.quaternion),this.fromFov=this.fov,this.mode="framed",this.framedAspect=0),this.aspect!==this.framedAspect){this.framedAspect=this.aspect;const a=this.aspect<=1,o=t.getCenter(this.target),c=this.direction.subVectors(this.from,o);c.y=0,c.normalize();for(const u of n){if(u.height<.5)continue;const f=o.x-u.x,d=o.z-u.z,p=Math.cos(u.yaw),y=Math.sin(u.yaw),g=f*p-d*y,m=f*y+d*p;if(Math.abs(g)>u.halfWidth+1.9||Math.abs(m)>u.halfDepth+1.9)continue;const v=g-re(g,-u.halfWidth,u.halfWidth),x=m-re(m,-u.halfDepth,u.halfDepth),_=Math.hypot(v,x)||1;c.x+=(p*v+y*x)*1.5/_,c.z+=(p*x-y*v)*1.5/_}c.normalize(),c.y=1.25,c.normalize(),this.fov=46,this.updateProjectionMatrix();let l=1,h=14;for(let u=0;u<14;u++){const f=u===13?h:(l+h)/2;this.position.copy(o).addScaledVector(c,f),this.lookAt(o);const{max:d,min:p}=this.projectBounds(t);d.x-p.x>(a?1.68:.77)||d.y-p.y>(a?.57:1.18)?l=f:h=f}this.extent.getCenter(this.offset),this.offset.x+=a?0:.53,this.offset.y+=a?-.435:.105,this.end.copy(this.position),this.endRotation.copy(this.quaternion)}const r=e*e*(3-2*e);return this.position.lerpVectors(this.from,this.end,r),this.quaternion.slerpQuaternions(this.startRotation,this.endRotation,r),this.translateZ(s*.82),this.fov=this.fromFov+(46-this.fromFov)*r,this.updateProjectionMatrix(),this.projectionMatrix.elements[8]=this.offset.x*r,this.projectionMatrix.elements[9]=this.offset.y*r,this.projectionMatrixInverse.copy(this.projectionMatrix).invert(),this.projectBounds(t)}crash(t,e,n,s,r,a){const o=this.mode!=="crash";this.mode="crash";const c=e.strength,l=(.26+.81*(n*n*(3-2*n)))*c,h=Math.abs(e.nx)>.45?Math.sign(e.nx):t.x>0?-1:1,u=(this.aspect<1?5.7:4.25)-.8*n;o&&this.subject.copy(t),this.subject.lerp(t,1-Math.exp(-s*19));const f=this.subject,d=r.shake?c*Math.exp(-14*n):0,p=h*u*Math.sin(l),y=u*Math.cos(l);let g=1.38+.66*n;for(const m of a){if(m.height<.5||Math.abs(m.z-f.z)>10||Math.abs(m.x-f.x)>7)continue;const v=Math.cos(m.yaw),x=Math.sin(m.yaw);for(let _=1;_<=8;_++){const w=_/8,T=f.x+p*w-m.x,R=f.z+y*w-m.z;if(Math.abs(T*v-R*x)<m.halfWidth+.1&&Math.abs(R*v+T*x)<m.halfDepth+.1){g=Math.max(g,Math.min(5.2,(m.height+.36)/w));break}}}this.cameraLift=o?g:Te(this.cameraLift,g,g>this.cameraLift?18:4,s),this.position.set(f.x+p+.08*d*Math.sin(142*n),f.y+this.cameraLift+.095*d*Math.sin(112*n),f.z+y),this.lookAt(f.x,f.y+.08,f.z),this.rotateZ(d*.022*Math.sin(84*n)),this.fov=52+(r.dynamicFov?6*(1-n):0),this.updateProjectionMatrix()}constructor(){super(56,1,.07,520)}follow(t,e,n,s,r,a){const o=n?"menu":s.camera,c=this.mode!==o;this.mode=o;const l=this.aspect<1.05,h=o==="fps",u=t.speed/25,f=Math.atan(t.tilt),d=s.shake?1:0,p=s.dynamicFov?u:0;this.side=Te(this.side,re(a,-1,1),4.5,e);let y;if(n){y=l?54:45;const g=l?4.5:3.38,m=(l?.3:.54)+this.side*.105,v=Math.cos(m)*g,_=Math.atan(2*(l?.085:.167)*this.aspect*Math.tan(y*Math.PI/360))-m;this.position.set(t.x-Math.sin(m)*g,r(v)+(l?1.33:1.04),v),this.rotation.set(f-(l?.051:.02),_,0,"YXZ")}else{const g=t.x-de(t.distance)-t.sway*.87,m=cs(t.distance+(h?7:3));this.heading=c?m:Te(this.heading,m,9,e),this.horizontal=c?g:Te(this.horizontal,g,h?23:9.8,e),this.incline=c?f:Te(this.incline,f,5,e),this.turn=c?t.lean:Te(this.turn,t.lean,7,e),this.response=Te(this.response,re(t.acceleration/8,-1,1),5.5,e);const v=t.height*(h?.78:.55)-(t.prepare*.045+t.landing*.078)*d;this.lift=c?v:Te(this.lift,v,14,e);const x=(Math.cos(2*t.phase)*t.drive*(1-t.air)+t.kick*3.2*Math.sin(t.elapsed*82))*d,_=(this.turn*(h?.021:.017)+t.stumble*t.stumbleSide*.027*Math.sin(t.elapsed*19))*d;if(h){const w=1.63-.206*u-.064*t.drive-.082*t.brake;this.position.set(de(t.distance+.24)+this.horizontal+.105*this.turn,w+this.lift-.009*x,-.24),this.rotation.set(this.incline*.88-.076+d*.012*this.response+.0018*x,this.heading-.044*this.turn,_,"YXZ"),y=68+11*p}else{const w=4.04+.63*u+.104*this.response*d;this.position.set(de(t.distance-w)+this.horizontal,r(w)+2.04+.18*u+this.lift+.008*x,w),this.rotation.set(this.incline-.163-.009*u+d*.009*this.response,this.heading-.047*this.turn,_,"YXZ"),y=54+8*p}l&&(y+=12)}this.fov=c||n?y:Te(this.fov,y,4.6,e),this.updateProjectionMatrix()}}const ho={branch:[.47,.11,.056],bottle:[.242,.072,.074],can:[.122,.068,.048],rock:[.108,.083,.058],bark:[.32,.111,.067],asphalt:[.46,.29,.049]},Xu=[8726559,12370621,13155488,5266789,3558243,15592678],Q_=Object.keys(ho);class tM{items=[];parked=[];pool=Array.from({length:80},()=>({type:"cone",x:0,station:0,halfDepth:0,halfWidth:0,height:0,kind:0,color:0,yaw:0,z:0,span:0,depth:0}));section=-1;lastContact=-1;lastCrossing=-1;exit=0;perfect=!1;seed=-1;triggered=-1;opening=0;door={type:"door",kind:0,color:0,id:-1};doors=[];constructor(){this.sync(0)}reset(){this.lastContact=this.lastCrossing=this.triggered=this.section=-1,this.exit=this.opening=0,this.doors.length=0,this.sync(0)}add(t,e,n,s,r,a,o,c=0,l=0){const h=this.pool[this.items.length];h.station=e,h.type=t,h.x=n+de(e),h.halfWidth=s*.5,h.halfDepth=r*.5,h.height=a,h.kind=c,h.openSide=h.doorAngle=0,h.color=l,h.yaw=o;const u=Math.abs(Math.cos(o)),f=Math.abs(Math.sin(o));h.span=(s*u+r*f)/2,h.depth=(s*f+r*u)/2,this.items.push(h)}closure(t){const e=Ys(t),n=no(t);if($u(t)){for(const s of[8,15,22,27,34,41,48,56,64,71]){const r=e+s;this.add("cone",r,n*(Oi(r)-.3),.32,.32,.32,0),s<42&&this.add("cone",r,n*(Xr(r)+.18),.32,.32,.32,0)}return}for(let s=0;s<5;s++){const r=e+7+2.5*s;this.add("cone",r,n*(Oi(r)-.4-s*.53),.32,.32,.32,0)}for(const s of[25,39,60]){const r=e+s,a=s===39?0:(t+s)%3,o=gi[a];this.add("parked",r,n*(Oi(r)-1.52),o.width,o.length,o.height,cs(r),a,Xu[(t+s)%Xu.length]),s===39&&(t===1||Ne(t,50)<fe.doorChance[ui(r).level])&&(this.items[this.items.length-1].openSide=-n)}}sync(t){const e=Math.floor(t/24);if(e===this.section&&ja()===this.seed)return;this.seed=ja(),this.section=e,this.items.length=0;const n=e*24-24,s=e*24+252;for(const r of ls(t)){if(r.type!=="debris"||r.station<n||r.station>s)continue;const a=Q_[r.variant],[o,c,l]=ho[a];this.add(a,r.station,r.x-de(r.station),o,c,l,r.id?r.yaw+(Ne(r.id,31)-.5)*2.55:.29)}for(let r=Math.max(0,Js(n));r<=Js(s);r++)Ur(r)&&this.closure(r)}animateDoor(t){this.doors.length=0;for(const e of this.items){if(!e.openSide)continue;const n=e.station-t.distance;if(e.station!==this.triggered&&n>=fe.doorWarning-1&&n<=fe.doorWarning&&(this.triggered=e.station,this.opening=t.elapsed),this.triggered!==e.station||n<-10)continue;const s=Math.min(1,(t.elapsed-this.opening)/fe.doorDuration);e.doorAngle=e.openSide*1.12*s*s*(3-2*s),e.z=-n;const r=p_(e,this.door);r.station=t.distance-r.z,s>.04&&this.doors.push(r)}}encounter(t,e){this.sync(t.distance),this.animateDoor(t);for(const n of this.doors){const s=t.x-n.x,r=Math.cos(n.yaw),a=Math.sin(n.yaw);if(Math.abs(s*r+n.z*a)<n.halfWidth+.25&&Math.abs(s*a-n.z*r)<n.halfDepth+.21)return n}this.exit&&(!t.airborne||t.stumble>0?this.exit=0:t.distance>=this.exit&&(t.clearObstacle(this.perfect),this.exit=0));for(const n of this.items){const s=t.distance-n.station;if(Math.abs(s)>n.depth+.75||this.lastContact===n.station)continue;const r=t.x-n.x;if(Math.abs(r)>n.span+.48)continue;const a=Math.cos(n.yaw),o=Math.sin(n.yaw),c=r*a+s*o,l=r*o-s*a,h=n.type==="parked";if(!(Math.abs(c)>n.halfWidth+(h?.42:.133)||Math.abs(l)>n.halfDepth+(h?.6:.175))){if(t.height<=n.height+.012||h)return this.exit=0,h||(this.lastContact=n.station),n;e<n.station&&s>=0&&this.lastCrossing!==n.station&&t.airborne&&Math.abs(r)<=n.span+.07&&(this.lastCrossing=n.station,this.perfect=Math.abs(r)<=Math.max(.085,n.span*.6)&&t.height>.34&&t.height>n.height+.1,this.exit=n.station+n.depth+.24)}}}position(t,e){this.sync(t),this.parked.length=0;for(const n of this.items)n.z=t-n.station,n.type==="parked"&&n.z<=6+n.halfDepth&&n.z>=-e-n.halfDepth&&this.parked.push(n);return this.parked}}function eM(i){const t=[];function e(h,u,f,d,p,y,g,m,v=0,x=0){const _=h.index?h.toNonIndexed():h,w=new Vt(u),T=_.getAttribute("position").count,R=new Float32Array(T*3);for(let M=0;M<T;M++)w.toArray(R,M*3);_.deleteAttribute("uv"),_.setAttribute("color",new Oe(R,3)),_.scale(y,g,m).rotateZ(x).rotateY(v).translate(f,d,p),t.push(_)}function n(h,u,f,d,p,y,g,m=0){e(new Bn(y,p,d,10).rotateZ(-Math.PI/2),g,h,u,f,1,1,1,m)}if(i==="branch")n(-.09,.023,0,.28,.023,.018,8606516,.092),n(.136,.021,0,.19,.018,.011,11368520,-.158),n(.108,.026,-.042,.14,.011,.004,7951159,.42),n(-.229,.023,.012,.009,.023,.023,14068341,.092),e(new Hl,12028987,.154,.02,-.075,.058,.012,.02,.22);else if(i==="bottle"){n(-.024,.036,0,.183,.035,.035,11454159),n(.078,.036,0,.04,.035,.014,14016221),n(.11,.036,0,.024,.014,.014,2906773),n(-.025,.036,0,.065,.036,.036,3301779),n(-.005,.036,0,.017,.037,.037,15921119);for(const h of[-.103,-.088,.021,.044])n(h,.036,0,.006,.036,.036,16186363)}else if(i==="can"){const h=new Bn(1,1,1,10,4).rotateZ(-Math.PI/2),u=h.getAttribute("position");for(let f=0;f<u.count;f++){const d=u.getX(f);u.setY(f,u.getY(f)*(.44+Math.abs(d))+.18*Math.sin(d*9))}h.computeVertexNormals(),e(h,11610129,0,.024,0,.11,.022,.034);for(const f of[-.056,.056])e(new Bn(1,1,1,12).rotateZ(-Math.PI/2),14605525,f,.024,0,.007,.022,.034,0,.11);e(new Qn,15320994,-.009,.024,.029,.018,.022,.003,0,.4)}else if(i==="bark")for(let h=0;h<6;h++)e(new Pr(1),h%2?9458487:11962199,Math.sin(h)*.019,.024,(h-2.5)*.015,.13+.009*Math.cos(h),.027,.014,.035*h-.08);else if(i==="rock")e(new Pr(.6),11510933,0,.026,0,.1,.056,.08,.23,.15),e(new sr(.52),8747885,-.056,.011,.031,.046,.024,.035);else{e(new Pr,2565926,0,.003,0,.24,.009,.15);for(let h=0;h<15;h++){const u=h*2*Math.PI/15;e(new sr,h%2?6905685:9208441,Math.cos(u)*.19,.01,Math.sin(u)*.116,.038,.018+.019*Math.sin(h*2)**2,.047,-u)}}const s=Qf(t);s.computeBoundingBox();const r=s.boundingBox,a=r.getSize(new L),[o,c,l]=ho[i];s.translate(-(r.min.x+r.max.x)*.5,-r.min.y,-(r.min.z+r.max.z)*.5),s.scale(o/a.x,c/a.y,l/a.z);for(const h of t)h.dispose();return s}class ss extends xs{tint=new Vt;pose=new Me;constructor(t,e,n,s=new _i){super(e,s,n),this.instanceMatrix.setUsage(jn),this.frustumCulled=!1,this.count=0,t.add(this)}addPiece(t,e,n,s,r,a,o,c=0,l=0,h=0){this.pose.position.set(t,e,n),this.pose.rotation.set(c,h,l),this.pose.scale.set(s,r,a),this.pose.updateMatrix(),this.setMatrixAt(this.count,this.pose.matrix),this.setColorAt(this.count++,this.tint.setHex(o))}finish(){this.visible=this.count>0,this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.needsUpdate=!0)}}const nM=14371092,iM=16774104,sM=2302755;class rM{root=new On;objects=new tM;solids=new ss(this.root,new Qn,200);cones=new ss(this.root,new Bn(.036,.15,.3,10),40);band=new ss(this.root,new Bn(.066,.094,.075,10),40);ambient=new ss(this.root,new Fe().rotateX(-Math.PI/2),50,new cn({map:Yl(),transparent:!0,opacity:.78,depthWrite:!1}));debris=new Map;constructor(){const t=new _i({vertexColors:!0});for(const e of Object.keys(ho))this.debris.set(e,new ss(this.root,eM(e),12,t))}render(t,e,n){const s=this.objects.position(t,e),{solids:r,cones:a,band:o,ambient:c}=this;r.count=a.count=o.count=c.count=0;for(const l of this.debris.values())l.count=0;for(const l of this.objects.items){const{x:h,z:u,type:f}=l;if(f==="parked"||f==="door"||u>6||u<-e)continue;const d=n(u),p=Math.atan(rn(l.station));c.addPiece(h,d+.009,u,l.halfWidth*3.1,1,l.halfDepth*4.2,16777215,p,0,l.yaw),f==="cone"?(r.addPiece(h,d+.024,u,.32,.046,.32,sM,p),a.addPiece(h,d+.19,u,.95,1,.95,nM,p),o.addPiece(h,d+.223,u,1,1,1,iM,p)):this.debris.get(f).addPiece(h,d+.003,u,1,1,1,16777215,p,0,l.yaw)}r.finish(),a.finish(),o.finish(),c.finish();for(const l of this.debris.values())l.finish();return s}}class aM{root=new On;grit=new ss(this.root,new sr(1,0),64,new cn({transparent:!0,opacity:.54,depthWrite:!1}));trails=new ss(this.root,new Fe().rotateX(-Math.PI/2),54,new cn({transparent:!0,opacity:.27,depthWrite:!1}));dust=Array.from({length:64},()=>({x:0,s:0,vx:0,vy:0,age:1,life:.3,size:0,water:!1}));marks=Array.from({length:54},()=>({x:0,s:0,age:2,size:0}));m=0;p=0;emit=0;last=-1;landing=0;clear(){for(const t of this.dust)t.age=2;for(const t of this.marks)t.age=2;this.last=-1,this.landing=this.emit=0,this.grit.visible=this.trails.visible=!1}update(t,e,n,s,r,a){const o=a??re((t.brake-.16)*1.2)*re(t.speed/9)*+!t.airborne,c=s==="high"?1:s==="medium"?.68:.32,l=t.landings>this.landing;this.landing=t.landings;const h=t.inWater&&a===void 0;for(this.emit+=(o*62+(h?re(t.speed/14)*165:0))*e*c+(l?15*c:0);this.emit>=1;){const u=this.dust[this.p++%this.dust.length];u.age=0,u.life=.12+Math.random()*.24,u.x=(l?t.x+(Math.random()-.5)*.46:n.x)+(Math.random()-.5)*(a?.56:.115),u.s=t.distance-(l?.02:n.z),u.vx=(Math.random()-.5)*1.25,u.vy=.35+Math.random()*.78,u.size=.006+Math.random()*(a?.026:.015),u.water=h,h&&(u.x=t.x+(Math.random()-.5)*.59,u.vx=(u.x-t.x)*7,u.vy*=2,u.size*=1.45),this.emit--}if(!h&&a===void 0&&o>.04&&t.distance-this.last>.17){const u=this.marks[this.m++%this.marks.length];u.s=t.distance-n.z,u.x=n.x,u.age=0,u.size=o,this.last=t.distance}this.trails.count=this.grit.count=0;for(const u of this.dust){if(u.age>=u.life)continue;u.age+=e;const f=u.age,d=t.distance-u.s;if(d>5)continue;const p=u.size*re(1-f/u.life),y=r(d)+.028+Math.max(0,u.vy*f-3.6*f*f);this.grit.addPiece(u.x+u.vx*f,y,d,p,p*(u.water?1.65:.6),p,u.water?14085622:11709860)}for(const u of this.marks){if(u.age>=1.3)continue;u.age+=e;const f=t.distance-u.s;f>6||this.trails.addPiece(u.x,r(f)+.011,f,.135*u.size*(1-u.age/1.4),1,.34,2301466,Math.atan(rn(u.s)))}this.trails.finish(),this.grit.finish()}}const oM={low:{ratio:1,range:102,pixels:9e5},medium:{ratio:1.5,range:145,pixels:197e4},high:{ratio:2,range:194,pixels:35e5}};class cM{constructor(t){this.settings=t;const e=new iu(16769210,2.65);e.position.set(-36,44,22);const n=new iu(15722713,.64);n.position.set(14,9,-24),this.scene.background=new Vt(13948625),this.scene.fog=new Fl(13948625,25,160),this.scene.add(e,n,new Zp(14938623,9799549,1.45),this.city.root,this.traffic.root,this.rider.root,this.shadow,this.fx.root,this.roadside.root,this.surfaces.root),e.castShadow=!0,Object.assign(e.shadow.camera,{left:-3,right:3,bottom:-3,top:3,near:55,far:78}),e.shadow.camera.updateProjectionMatrix(),e.shadow.mapSize.set(512,512),e.shadow.bias=-35e-5,this.scene.add(e.target),this.sun=e,this.rider.root.traverse(s=>{s.castShadow=!0}),this.city.setShadowReceiver(),this.renderer.shadowMap.type=Ar,this.renderer.domElement.id="view",document.getElementById("app").prepend(this.renderer.domElement),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.domElement.addEventListener("webglcontextrestored",()=>location.reload())}settings;renderer=new Yv({antialias:!0,alpha:!1,powerPreference:"high-performance"});scene=new G0;camera=new J_;roadside=new rM;fx=new aM;surfaces=new K_;body=new ti;framing=0;brakeFoot=new L;city=new d_;rider=new q_;traffic=new E_;shadow=new He(new Fe(1.28,1).rotateX(-Math.PI/2),new cn({map:Yl(),transparent:!0,depthWrite:!1}));scale=1;ratio=1;range=140;fallbackCount=0;menu;sun;menuTime=0;fall;boxes=[];fixed=[];moving=[];remainder=0;crashSeconds=0;station=0;raised=[];ground=(t,e)=>{const n=this.city.height(t);if(e===void 0)return n;const s=this.station-t;for(const r of this.raised)if(Sl(r,s,e))return n+bl(r,Tr(r,s,e));return n+.183*re((Math.abs(e-de(s))-Oi(s)+.105)/.105)};marker=new L;resize(){const{innerWidth:t,innerHeight:e}=window,n=oM[this.settings.quality];this.range=this.menu?Math.min(n.range,124):n.range,this.scene.fog.far=n.range,this.camera.aspect=t/e;const s=this.menu?Math.min(n.pixels,155e4):n.pixels;this.ratio=Math.min(devicePixelRatio,n.ratio,Math.sqrt(s/(t*e)))*(this.menu?1:this.scale),this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1),this.framing&&this.finish(this.framing)}configure(){this.scale=1,this.fallbackCount=0,this.menu=void 0,this.resize()}adapt(t){if(t<this.settings.fps*.82?this.fallbackCount=Math.min(this.fallbackCount-1,-1):t>this.settings.fps*.946?this.fallbackCount=Math.max(this.fallbackCount+1,1):this.fallbackCount=0,this.fallbackCount<=-2||this.fallbackCount>=6){const e=this.scale;this.scale=re(this.scale+(this.fallbackCount<0?-.12:.06),.62,1),this.fallbackCount=0,e!==this.scale&&this.resize()}}stats(){const{render:t,memory:e}=this.renderer.info,n=performance.memory;return t.calls+" çizim · "+Math.round(t.triangles/1e3)+"k üçgen · "+e.textures+" doku · "+(n?Math.round(n.usedJSHeapSize/1048576)+" MB · ":"")+this.ratio.toFixed(2)+"×"}reset(){this.framing=0,this.camera.reset(),delete this.renderer.domElement.dataset.frame,Md(Math.floor(Math.random()*4294967296)),this.fx.clear(),this.fall=void 0,this.rider.recover(),this.roadside.objects.reset(),this.remainder=this.crashSeconds=this.menuTime=0,this.traffic.reset()}place(t,e,n){const s=Math.atan(t.tilt);this.rider.root.position.set(t.x,t.height,0),this.rider.root.rotation.set(s*(1-t.air*.66),e?.055:cs(t.distance)-.72*Math.atan2(t.vx,Math.max(6,t.speed)),0,"YXZ"),this.rider.update(n,t.speed,t.lean,t.drive,t.brake,t.phase,{grade:t.tilt,tuck:t.tuck,prepare:t.prepare,air:t.air,landing:t.landing,crash:0,menu:e,stumble:t.stumble,stumbleSide:t.stumbleSide,brace:t.brace,bump:t.bump})}beginCrash(t,e){this.fall=e,this.station=t.distance,this.remainder=this.crashSeconds=0,this.fixed.length=0,this.city.crashFixtures(this.station,this.fixed),this.raised.length=0;for(const n of ls(this.station))Math.abs(n.station-this.station)<50&&(n.type==="ramp"||n.type==="bump"||n.type==="cover"&&n.height>0)&&this.raised.push({...n});this.place(t,!1,0);for(const n of this.roadside.objects.items){const s=t.distance-n.station;n.type==="parked"&&Math.abs(s)<48&&this.fixed.push({...n,z:s})}for(const n of this.roadside.objects.doors)this.fixed.push({...n});this.rider.fall(e.vx,e.speed,e.nx,e.nz,e.strength)}finish(t,e=0){this.framing||this.rider.bounds(this.body),this.framing=t;const{min:n,max:s}=this.camera.finish(this.body,t,this.boxes,e);this.renderer.render(this.scene,this.camera),this.settings.dev&&(this.renderer.domElement.dataset.frame=JSON.stringify({left:(n.x+1)/2,top:(1-s.y)/2,right:(s.x+1)/2,bottom:(1-n.y)/2,t}))}simulate(t,e,n){const s=.008333333333333333;for(this.remainder+=e*(1-.48*this.fall.strength*Math.sin(n*Math.PI)**2);this.remainder>=s;){this.remainder-=s,this.crashSeconds+=s,this.traffic.update(s,t.distance,t.x,0,t.elapsed+this.crashSeconds),this.boxes.length=0;for(const r of this.traffic.writeBoxes(this.moving))Math.abs(r.z-this.rider.focus.z)<15&&this.boxes.push(r);for(const r of this.fixed)Math.abs(r.z-this.rider.focus.z)<10&&Math.abs(r.x-this.rider.focus.x)<6&&this.boxes.push(r);this.city.bystanders(this.boxes,this.rider.focus),this.rider.simulateFall(s,this.ground,this.boxes,this.remainder<s)}}warning(t){const e=document.getElementById("hazard");let n=46,s;for(const o of this.roadside.objects.items){const c=o.station-t.distance;o.type==="parked"||o.type==="cone"||c<2||c>=n||Math.abs(o.x-de(o.station)-t.x+de(t.distance))>1.45||(n=c,s=o)}for(const o of ls(t.distance)){const c=o.station-t.distance;c<2||c>=n||!(o.type==="hole"||o.type==="ramp"||o.type==="cover"&&o.variant)||Math.abs(o.x-de(o.station)-t.x+de(t.distance))>o.halfWidth+1||(n=c,s=o)}if(!s){e.hidden=!0;return}const r=this.marker.set(s.x,this.city.height(-n)+s.height+.17,-n).project(this.camera);e.hidden=r.z>1||Math.abs(r.x)>1||Math.abs(r.y)>1,e.style.left=50+50*r.x+"%",e.style.top=50-50*r.y+"%";const a=Math.ceil(n)+" m";e.textContent!==a&&(e.textContent=a)}draw(t,e,n,s=0,r=0,a=0){const{distance:o,x:c,steer:l,brake:h}=t,u=this.fall,f=!n&&!u&&this.settings.camera==="fps",{camera:d,city:p,rider:y,shadow:g,sun:m}=this,v=this.menu!==n;v&&(this.menu=n,this.resize()),(!n||v)&&p.update(o,this.range),p.cutouts(this.surfaces.render(o,this.range,p.height,e)),n&&(this.menuTime+=e,this.traffic.update(Math.min(e,.05),0,c,0,this.menuTime)),p.animate(e,this.settings.quality,n,u?y.focus:void 0),u?this.simulate(t,e,r):this.place(t,n,e);const x=n&&!v?this.roadside.objects.parked:this.roadside.render(o,this.range,p.height);this.traffic.render(p.height,this.range,x,!!u),y.root.visible=!f,g.visible=!f,this.renderer.shadowMap.enabled=!f&&this.settings.quality!=="low";const _=u?y.focus.x:c,w=u?y.focus.z:0,T=u?this.ground(w,_):p.height(w);if(m.target.position.set(_,T,w),m.position.set(_-36,T+44,w+22),g.position.set(_,T+.015+(u?0:t.lift),w),g.material.opacity=u?.78:1-.65*t.air,g.rotation.x=Math.atan(t.tilt),u){const M=y.focus.y<T+.63?re((1-r)*1.45)*u.strength:0;this.fx.update(t,e,y.focus,this.settings.quality,p.height,M),d.crash(y.focus,u,r,e,this.settings,this.boxes)}else n||(this.brakeFoot.copy(y.brakeFoot).applyQuaternion(y.root.quaternion).add(y.root.position),this.fx.update(t,e,this.brakeFoot,this.settings.quality,p.height)),d.follow(t,e,n,this.settings,p.height,s),a&&(d.translateZ(1.32*a),d.position.y+=.43*a,d.rotateX(-.06*a));this.renderer.render(this.scene,d),!n&&!u&&this.warning(t);const R=this.renderer.domElement.dataset;this.settings.dev?R.motion=JSON.stringify({x:c,steer:l,brake:h,altitude:t.height,landings:t.landings,stumble:t.stumble,charge:t.power,jumps:t.jumps,score:t.score,pose:u?"Crash":y.state,eye:d.position.x,station:o,lean:t.lean,heading:d.rotation.y,wet:t.wet,rampPoints:t.rampPoints,fov:d.fov,mode:u?"crash":n?"menu":this.settings.camera,progress:r,body:u?y.focus:void 0}):R.motion&&delete R.motion}}const lM={settings:'<circle cx="12" cy="12" r="3.2"/><path d="M9.4 4.1 10.1 2h3.8l.7 2.1 2.05 1.16 2.15-.42 1.95 3.3-1.52 1.7v2.5l1.52 1.9-1.95 3.35-2.3-.45-1.9 1.14L13.9 21h-3.8l-.7-2.7-2.06-1.15L5 17.6l-1.88-3.3 1.52-1.91V9.83L3.1 8.14l1.92-3.3 2.28.42Z"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',silent:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',shrink:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',arrow:'<path d="m5 4 7 8-7 8m9-16 7 8-7 8" stroke-width="3.6" stroke-linecap="square" stroke-linejoin="miter"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',trophy:'<path d="M6 3h12v5c0 4-2 7-6 7s-6-3-6-7ZM6 5H2c0 5 2 7 5 7m11-7h4c0 5-2 7-5 7m-5 3v5m-4 1h8"/>',coin:'<path d="M3 7c0-5 18-5 18 0v10c0 5-18 5-18 0ZM3 7c0 5 18 5 18 0M3 12c0 5 18 5 18 0"/>',flag:'<path d="M3 22V3h6c5 0 5 3 12 1v11c-7 2-7-1-12-1H3"/><path d="M6 4h4v4H6zm4 4h4v5h-4zm4-3h4v4h-4z" stroke="none" fill="currentColor"/>',jump:'<path stroke-width="2.6" d="M4 20h16M12 15V3m-6 6 6-6 6 6"/>',road:'<path d="M3 21 8 3m13 18L16 3m-4 0v3m0 4v3m0 4v4"/>',controls:'<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pause:'<path stroke-width="4" stroke-linecap="square" d="M8 5v14m8-14v14"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',left:'<path d="m15 5-7 7 7 7" stroke-width="3.5"/>',right:'<path d="m9 5 7 7-7 7" stroke-width="3.5"/>',throttle:'<path d="m5 12 7-7 7 7M5 20l7-7 7 7" stroke-width="2.7"/>',brake:'<path d="M5 6h14v3H5zM5 14h14v3H5z"/>',home:'<path d="M3 10 12 3l9 7v11h-6v-7H9v7H3z"/>',retry:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',tilt:'<rect x="4" y="7" width="16" height="10" rx="2" transform="rotate(-15 12 12)"/><path d="m3 6 3-3m12 18 3-3"/>'},En=i=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${lM[i]}</svg>`,Xn=(i,t,e)=>`<button class="tool" id="${i}" aria-label="${e}" title="${e}">${En(t)}</button>`,Xt=i=>document.getElementById(i),Re=(i,t)=>{const e=Xt(i);e.textContent!==String(t)&&(e.textContent=String(t))},ve=(i,t)=>Xt(i).hidden=!t,Zl=i=>i<1e3?Math.floor(i)+" m":(i/1e3).toFixed(2).replace(".",",")+" km",qs=new Intl.NumberFormat("tr-TR"),qu=i=>`<span class="money">${En("coin")}<b id="${i}">0</b></span>`,Yu=(i,t)=>`<button class="cta" id="${i}"><span>${t}</span>${En("arrow")}</button>`,_r=(i,t)=>`<button id="${i}" data-action="${i}" aria-label="${t}">${En(i)}</button>`;function hM(){Xt("app").innerHTML=`
  <div id="home">
    <div class="top">
      <div class="place">${En("pin")} <b>İSTANBUL</b><i></i>SAHİL YOLU</div>
      <div class="actions">${qu("wallet")}${Xn("sound","sound","Ses")}${Xn("full","expand","Tam ekran")}${Xn("settings","settings","Ayarlar")}</div>
    </div>
    <div class="intro">
      <h1 aria-label="Traffic Skater"><span>TRAFFIC</span><span>SKATER</span></h1>
      <div class="route">${En("road")}<b>SONSUZ SÜRÜŞ</b><i></i>TEK YÖN</div>
      ${Yu("start","SÜRÜŞE BAŞLA")}
    </div>
    <div class="bottom">
      <div class="record">${En("trophy")} <span>REKOR</span><b id="record">0 m</b></div>
      <div class="about"><span id="release"></span><button class="help" id="hint">${En("controls")}Kontroller</button></div>
    </div>
  </div>
  <div id="hud" hidden>
    <div id="wind"></div>
    <div class="top">
      <div class="run">
        <div class="speed"><b id="speed">0</b><span>km/h</span><div><i id="meter"></i></div></div>
        <div class="distance"><b id="distance">0 m</b><span id="score">0 puan</span></div>
      </div>
      <div class="actions">${qu("earned")}${Xn("camera","camera","Kamera değiştir (C)")}${Xn("pause","pause","Duraklat (Esc)")}</div>
    </div>
    <div class="near" id="near" hidden><strong id="combo"></strong><span id="reward"></span></div>
    <div id="hazard" hidden></div>
    <div id="pads"><div id="arrows">${_r("left","Sol")}${_r("right","Sağ")}</div><div id="pedals">${_r("jump","Zıpla")}${_r("brake","Fren")}${_r("throttle","Hızlan")}</div></div>
    <div id="startTip">Hızlanmak için W veya ↑ tuşuna basılı tut</div>
  </div>
  <div id="cinema" hidden></div>
  <div id="cut" hidden></div>
  <div id="overlay" hidden>
    <section id="menu" class="panel" hidden>
      <header><h2>AYARLAR</h2>${Xn("close","close","Kapat")}</header>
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
      <header><h2>KONTROLLER</h2>${Xn("closeHelp","close","Kapat")}</header>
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
        <header><h2 id="result"></h2>${Xn("options","settings","Ayarlar")}</header>
        <div id="total"><small>TOPLAM SKOR</small><strong id="totalScore"></strong><b id="newRecord" hidden>${En("trophy")} YENİ REKOR</b></div>
      </div>
      <div class="metrics">
        <div id="figures"></div>
        <div class="row">${Xn("back","home","Ana menü")}${Xn("retry","retry","Yeniden başla")}${Yu("resume","DEVAM ET")}</div>
      </div>
    </section>
  </div>
  <div id="stats" hidden></div>`,Re("release",Xt("version").textContent??"v0.04"),document.fullscreenEnabled||ve("full",!1)}function $l(i){Re("record",Zl(i.record)),Re("wallet",qs.format(i.coins)),Xt("sound").innerHTML=En(i.settings.sound?"sound":"silent"),Xt("sound").setAttribute("aria-pressed",String(i.settings.sound));const t=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;Xt("hud").classList.toggle("touch",t),Re("startTip",t?"Hızlanmak için çift oka basılı tut":"Hızlanmak için W veya ↑ tuşuna basılı tut"),ve("stats",i.settings.dev)}function td(i){Xt("jump").classList.toggle("locked",!i.canJump&&!i.charging),Re("speed",Math.round(i.speed*3.6)),Xt("meter").style.transform="scaleX("+i.speed/25+")",Re("distance",Zl(i.distance)),Re("score",qs.format(i.score)+" puan"),Re("earned",i.coins),ve("near",i.noticeUntil>i.elapsed),i.noticeUntil>i.elapsed&&(Re("combo",i.notice),Re("reward",i.detail)),ve("startTip",i.distance<1&&i.speed<1&&!i.charging&&!i.airborne),Xt("wind").style.opacity=String(Math.max(0,(i.speed-15)*.015))}let ed=0;function Kl(){cancelAnimationFrame(ed),Xt("overlay").classList.remove("finished"),ve("hazard",!1)}function nd(i,t,e=0,n=!1){Kl(),Xt("overlay").classList.toggle("finished",t),Re("result",t?"SÜRÜŞ SONU":"DURAKLATILDI"),Xt("resume").querySelector("span").textContent=t?"TEKRAR OYNA":"DEVAM ET",ve("retry",!t),ve("options",!t),ve("newRecord",t&&n);const s=[["Mesafe",Zl(i.distance)],["En yüksek hız",Math.round(i.maxSpeed*3.6)+" km/sa"],["Yakın geçiş",i.near],["Başarılı zıplama",i.jumps],["En iyi kombo","×"+i.bestCombo],[t?"Kişisel rekor":"Skor",t?qs.format(e):qs.format(i.score)],["Kazanç",En("coin")+'<span id="prize">0</span>']];Xt("figures").innerHTML=s.map(([o,c])=>"<div><small>"+o+"</small><b>"+c+"</b></div>").join("");const r=performance.now();function a(o){const c=t?Math.max(0,Math.min(1,(o-r-140)/950)):1,l=1-(1-c)**3;Re("totalScore",qs.format(Math.round(i.score*l))),Re("prize",qs.format(Math.round(i.coins*l))),c<1&&(ed=requestAnimationFrame(a))}a(r)}const uM=new Map([["ArrowUp","throttle"],["KeyW","throttle"],["ArrowDown","brake"],["KeyS","brake"],["ArrowLeft","left"],["KeyA","left"],["ArrowRight","right"],["KeyD","right"],["Space","jump"]]);function fM(i,t,e){const n=e*Math.PI/180,s=i*Math.PI/180,r=t*Math.PI/180,a=Math.cos(n)*Math.sin(r)*Math.cos(s)+Math.sin(n)*Math.sin(s);return Math.asin(re(a,-1,1))*180/Math.PI}class dM{constructor(t){this.prefs=t,window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(this.cursor=e.clientX/innerWidth*2-1)}),window.addEventListener("keydown",e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement)return;const n=uM.get(e.code);n&&(e.code==="Space"&&!document.getElementById("home").hidden||(e.preventDefault(),!e.repeat&&(n==="jump"&&(this.jump=!0),this.active.set(e.code,n))))}),window.addEventListener("keyup",e=>this.active.delete(e.code)),document.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("pointerdown",s=>{s.preventDefault(),e.setPointerCapture(s.pointerId),e.dataset.action==="jump"&&(this.jump=!0),e.classList.add("pressed"),this.active.set(String(s.pointerId),e.dataset.action)});const n=s=>{this.active.delete(String(s.pointerId)),this.held(e.dataset.action)||e.classList.remove("pressed")};e.addEventListener("lostpointercapture",n),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)}),window.addEventListener("orientationchange",()=>{this.neutral=void 0,this.angle=void 0,this.arrows()})}prefs;active=new Map;angle;jump=!1;listening=!1;menu=!1;cursor=0;neutral;get parallax(){return this.angle===void 0?this.cursor:re((this.angle-(this.neutral??0))/20,-1,1)}sample=t=>{if(t.beta==null||t.gamma==null||!Number.isFinite(t.beta+t.gamma))return;const e=screen.orientation?.angle??window.orientation??0,n=this.angle;this.angle=fM(t.beta,t.gamma,e),this.neutral??=this.angle,n===void 0&&this.arrows()};listen(t){t!==this.listening&&(this.listening=t,t?window.addEventListener("deviceorientation",this.sample):(window.removeEventListener("deviceorientation",this.sample),this.angle=this.neutral=void 0))}setMenu(t){this.menu=t;const e=window.DeviceOrientationEvent;t&&e&&window.isSecureContext&&this.listen(!0),!t&&this.prefs.control!=="tilt"&&this.listen(!1),this.arrows()}arrows(){ve("arrows",this.prefs.control==="touch"||this.angle===void 0)}async sensor(t=!1){if(this.arrows(),this.prefs.control==="touch")return this.menu||this.listen(!1),!1;try{const e=window.DeviceOrientationEvent;if(!e||!window.isSecureContext||this.angle===void 0&&e.requestPermission&&await e.requestPermission()!=="granted"||(this.listen(!0),this.angle===void 0&&await new Promise(n=>setTimeout(n,550)),this.angle===void 0))throw Error();return t&&(this.prefs.calibration=this.angle),Re("sensor",t?"Kalibrasyon tamamlandı.":"Telefonu dengede tutun."),!0}catch{return Re("sensor","Sensör yok veya izin kapalı. Yön tuşları etkin."),this.arrows(),!1}}clear(){this.active.clear(),this.jump=!1;for(const t of document.querySelectorAll("#pads button"))t.classList.remove("pressed")}held(t){for(const e of this.active.values())if(e===t)return!0;return!1}read(){const{control:t,calibration:e,sensitivity:n,deadZone:s}=this.prefs;let r=+this.held("right")-+this.held("left");if(!r&&t==="tilt"&&this.angle!==void 0){const o=this.angle-e;r=Math.sign(o)*re((Math.abs(o)-s)*n/2200)}const a=this.jump||this.held("jump");return this.jump=!1,{turn:r,push:this.held("throttle"),brake:this.held("brake"),jump:a}}}const Mr=()=>.91+Math.random()*.18,ju=[{low:414,high:508,hold:.17},{low:361,high:433,hold:.23},{low:306,high:388,hold:.27},{low:169,high:222,hold:.38}];class pM{ctx;bus;buffer;diaphragm;air;wheel;scrape;enabled=!1;previous=-1;previousPass=-1;source(t,e,n=!1,s=0){const r=this.ctx,a=r.createBufferSource();a.buffer=this.buffer,a.loop=n;const o=r.createBiquadFilter();o.type="bandpass",o.Q.value=e,o.frequency.value=t;const c=r.createGain(),l=r.createStereoPanner();return l.pan.value=s,c.gain.value=0,a.connect(o).connect(c).connect(l).connect(this.bus),a.onended=()=>{a.disconnect(),o.disconnect(),c.disconnect(),l.disconnect()},a.start(0,Math.random()*1.6),{tone:o,gain:c,noise:a,pan:l}}ambient(t,e,n,s,r){const a=this.ctx,o=this.source(t,e,!0,s);o.gain.gain.value=n;const c=a.createOscillator(),l=a.createGain();c.frequency.value=r,l.gain.value=n*.65,c.connect(l).connect(o.gain.gain),c.start()}start(t){if(this.enabled=t,!t){this.suspend();return}if(window.AudioContext){if(!this.ctx){const e=this.ctx=new AudioContext;this.diaphragm=e.createPeriodicWave(new Float32Array(9),new Float32Array([0,.97,.78,.42,.28,.31,.12,.08,.05])),this.buffer=e.createBuffer(1,e.sampleRate*4,e.sampleRate);const n=this.buffer.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;this.bus=e.createGain();const s=e.createDynamicsCompressor();s.threshold.value=-15,s.ratio.value=4,this.bus.connect(s).connect(e.destination),this.air=this.source(430,.56,!0),this.wheel=this.source(1350,1.25,!0),this.scrape=this.source(2250,1.6,!0),this.ambient(655,.68,.062,.76,.16),this.ambient(137,1.25,.083,-.42,.083),this.ambient(425,5,.043,-.63,.44),this.ambient(865,6,.023,.39,.71),this.ambient(237,8,.039,-.31,.29)}this.previous=-1,this.bus.gain.setTargetAtTime(.85,this.ctx.currentTime,.045),this.ctx.resume()}}accent(t,e,n,s,r,a=0,o=1.2){if(!this.ctx||!this.enabled)return;const c=this.ctx.currentTime,l=this.source(t*Mr(),o,!1,a);return l.tone.frequency.exponentialRampToValueAtTime(e*Mr(),c+r*.84),l.gain.gain.linearRampToValueAtTime(n*Mr(),c+s),l.gain.gain.exponentialRampToValueAtTime(1e-4,c+r),l.noise.stop(c+r+.04),l}ride(t,e,n,s,r){if(!this.enabled||!this.ctx)return;const a=this.ctx.currentTime,o=t/25;this.air.gain.gain.setTargetAtTime(.44*o*o,a,.13),this.wheel.gain.gain.setTargetAtTime(r?0:(.15+.045*Math.cos(2*e)*n)*o,a,.042),this.wheel.tone.frequency.setTargetAtTime(760+o*900,a,.09),this.scrape.tone.frequency.setTargetAtTime(930+1600*o,a,.062),this.scrape.gain.gain.setTargetAtTime(r?0:.33*Math.sqrt(o)*s,a,.043);const c=Math.floor((e+Math.PI-1.35)/Math.PI)%2;this.previous>=0&&c!==this.previous&&!r&&n>.3&&s<.1&&this.accent(1100+o*520,590,.1*n,.023,.21,c?.58:-.58),this.previous=c}lift(){this.accent(1240,235,.215,.018,.19)}land(){this.accent(610,93,.48,.006,.2),this.accent(1890,691,.085,.014,.11)}pass(t){if(!this.ctx||!this.enabled||Math.abs(t)<.01||this.ctx.currentTime-this.previousPass<.14)return;const e=Math.abs(t),n=this.ctx.currentTime,s=Math.sign(t);this.previousPass=n;const r=this.accent(495+520*e,367,.31*e,.17,.78,s*.53,.72);r?.pan.pan.linearRampToValueAtTime(s*.95,n+.32),r?.tone.frequency.setTargetAtTime(245,n+.68,.09),this.accent(218+59*e,107,.47*e,.16,.76,s*.67,2.7)}horn(t){const e=this.ctx;if(!e||!this.enabled)return;const n=ju[t.kind]??ju[0],s=e.currentTime,a=343/(343-Math.max(-30,Math.min(30,t.relative)))*(.982+.036*Math.random()),o=.16*t.gain,c=n.hold*Mr(),l=(h,u,f)=>{const d=e.createOscillator(),p=e.createGain(),y=e.createStereoPanner(),g=s+f,m=g+c;d.setPeriodicWave(this.diaphragm),d.frequency.setValueAtTime(h*a*.949,g),d.frequency.linearRampToValueAtTime(h*a,g+.018),d.frequency.linearRampToValueAtTime(h*a*.992,m),d.frequency.exponentialRampToValueAtTime(h*a*.916,m+.072),p.gain.setValueAtTime(0,g),p.gain.linearRampToValueAtTime(u,g+.012),p.gain.linearRampToValueAtTime(u*.79,m),p.gain.exponentialRampToValueAtTime(1e-4,m+.095),y.pan.value=t.pan,d.connect(p).connect(y).connect(this.bus),d.onended=()=>{d.disconnect(),p.disconnect(),y.disconnect()},d.start(g),d.stop(m+.11)};l(n.low,o,0),l(n.high,o*.79,.007),this.accent(1670,680,.105*t.gain,.004,.083,t.pan)}resonance(t,e,n,s){const r=this.ctx,a=r.currentTime,o=Mr(),c=r.createOscillator(),l=r.createGain();c.frequency.setValueAtTime(t*o,a),c.frequency.exponentialRampToValueAtTime(e*o,a+s*.65),l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(n,a+.004),l.gain.exponentialRampToValueAtTime(1e-4,a+s),c.connect(l).connect(this.bus),c.onended=()=>{c.disconnect(),l.disconnect()},c.start(a),c.stop(a+s+.01)}surface(t,e){if(!this.ctx||!this.enabled)return;const n=.24+.76*Math.min(1,Math.max(0,e)/25);switch(t){case"splash":this.accent(970,260,.44*n,.046,.48,0,.7);for(const s of[-1,1])this.accent(3850,970,.205*n,.09,.58,s*.61,.94);break;case"metal":this.resonance(714,697,.085*n,.31),this.resonance(1572,1559,.048*n,.255),this.accent(650,204,.61*n,.004,.18),this.accent(3490,3180,.41*n,.008,.23,0,9);break;case"hole":this.resonance(183,68,.14*n,.235),this.accent(2460,560,.27*n,.006,.135),this.accent(440,89,.74*n,.031,.31,0,.7);break;case"bump":this.resonance(125,91,.11*n,.29),this.accent(242,99,.64*n,.014,.265,0,.65),this.accent(693,305,.22*n,.052,.215);break}}hit(t,e,n){this.accent(742,110,.28+.65*t,.007,.23+t*.15,n*.38,.74),this.accent(2820,613,.17*t,.011,.29,n*.25),e&&(this.accent(241,57,.79,.026,.65,0,.58),this.accent(2010,320,.36,.36,2.1,n*.29,.87))}rest(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const e of[this.air,this.wheel,this.scrape])e.gain.gain.setTargetAtTime(0,t,.025)}suspend(){this.rest(),this.ctx?.suspend()}}const Ce=Rd(),ge=Ce.settings;hM();await l_();const ln=new cM(ge),Vn=new dM(ge),bn=new pM;let Wt=new wl,id=new tf,sd=Ce.bestScore,_e="home",Ks=!1,eo=0,un=0,rd=0,Un=0,Vi=0,_l=!1,uo=0,qa=0,ts=0,Ii=0,Ws=0,Ya=0;const Na=1/120;function Ml(){Ce.record=Math.max(Ce.record,Wt.distance),Ce.bestScore=Math.max(Ce.bestScore,Wt.score),Ce.topSpeed=Math.max(Ce.topSpeed,Wt.maxSpeed),Ce.coins+=Wt.coins-eo,eo=Wt.coins,jr(Ce),uo=Wt.elapsed}function Si(i){Ks=!!i;const t=_e==="crash"||_e==="paused";ve("overlay",t&&!un||Ks),ve("menu",i==="menu"),ve("instructions",i==="instructions"),ve("summary",t&&!Ks&&!un),ve("cinema",un>0),ve("home",_e==="home"),ve("hud",_e==="play"),$l(Ce),Vn.setMenu(_e==="home"),Vn.arrows(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function ad(){Wt=new wl,id=new tf,sd=Ce.bestScore,eo=uo=0,ln.reset()}function Jr(i=!0){if(!(un>0||Un||Vi)){if(Vn.clear(),_e==="crash"&&i){Vi=performance.now(),_l=!1,Xt("overlay").inert=!0,Xt("overlay").classList.add("leaving"),ve("cut",!0);return}Kl(),un=0,i&&ad(),_e="play",bn.start(ge.sound),Vn.sensor(),qa=ts=Ii=Ws=Ya=0,td(Wt),Si(),matchMedia("(pointer: coarse)").matches&&document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().then(()=>od()).catch(()=>{})}}function mM(i){const t=Math.max(0,(i-Vi)/820);if(Xt("cut").style.opacity=String(Math.max(0,Math.min(1,(t-.15)*4.8,(.64-t)*6))),t<.42){ln.finish(1,(t/.42)**2);return}_l||(ad(),ve("overlay",!1),_l=!0),ln.draw(Wt,0,!1,0,0,Math.max(0,(1-t)/.58)**2),t>=1&&(Vi=0,Xt("overlay").classList.remove("leaving"),Xt("overlay").inert=!1,ve("cut",!1),Jr(!1))}async function od(){const i=screen.orientation;try{await i?.lock?.("landscape")}catch{}}function fo(i){_e==="play"&&(_e=i?"crash":"paused",bn.rest(),i?(rd=un=2.05+.55*i.strength,ln.beginCrash(Wt,i),bn.hit(i.strength,!0,i.nx)):Wt.cancelCharge(),Vn.clear(),Ml(),i||nd(Wt,!1),Si())}function cd(){Vi||Un||(Kl(),_e="home",un=0,Wt=new wl,eo=uo=0,bn.suspend(),ln.reset(),Si(),ln.draw(Wt,1/30,!0))}function gM(){un||Un||Vi||(Ks?Si():_e==="play"?fo():_e==="paused"?Jr(!1):_e==="crash"&&cd())}function ld(){ge.camera=ge.camera==="fps"?"tps":"fps",jr(Ce)}function hd(){for(const i of["control","quality","fps","sensitivity","deadZone"])Xt(i).value=String(ge[i]);Xt("audio").checked=ge.sound,Xt("dev").checked=ge.dev,Xt("shake").checked=ge.shake,Xt("dynamicFov").checked=ge.dynamicFov,Re("sensValue","%"+ge.sensitivity),Re("deadValue",ge.deadZone+"°"),ve("tiltConfig",ge.control==="tilt")}function xM(){hd(),ve("refreshRow",_e==="home"&&!0),Re("appVersion","Sürüm "+Xt("version").textContent),Si("menu"),ge.control==="tilt"&&Vn.sensor()}Xt("menu").addEventListener("input",i=>{const t=i.target;switch(t.id){case"control":ge.control=t.value,Vn.sensor();break;case"quality":ge.quality=t.value,ln.configure();break;case"fps":ge.fps=Number(t.value);break;case"audio":ge.sound=t.checked;break;case"dev":ge.dev=t.checked;break;case"shake":case"dynamicFov":ge[t.id]=t.checked;break;case"sensitivity":case"deadZone":ge[t.id]=Number(t.value);break}jr(Ce),hd(),$l(Ce)});Xt("calibrate").onclick=async()=>{await Vn.sensor(!0)&&jr(Ce)};ve("serverRow",!!window.configureUpdateSource);Xt("source").onclick=()=>{window.configureUpdateSource?.()};Xt("refresh").onclick=()=>{_e==="home"&&location.reload()};Xt("settings").onclick=Xt("options").onclick=xM;Xt("close").onclick=Xt("closeHelp").onclick=()=>Si();Xt("hint").onclick=()=>Si("instructions");Xt("sound").onclick=()=>{ge.sound=!ge.sound,jr(Ce),$l(Ce)};Xt("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen().then(od).catch(()=>{})};document.addEventListener("fullscreenchange",()=>{Xt("full").innerHTML=En(document.fullscreenElement?"shrink":"expand")});Xt("start").onclick=Xt("retry").onclick=()=>Jr();Xt("resume").onclick=()=>Jr(_e==="crash");Xt("pause").onclick=()=>fo();Xt("back").onclick=cd;Xt("camera").onclick=ld;window.addEventListener("keydown",i=>{i.repeat||(i.code==="Escape"||i.code==="KeyP"?gM():i.code==="KeyC"&&_e==="play"?ld():i.code==="Enter"&&!Ks&&document.activeElement===document.body&&_e!=="play"&&Jr(_e!=="paused"))});function Jl(){Vn.clear(),_e==="play"&&fo(),bn.suspend()}window.addEventListener("blur",Jl);window.addEventListener("pagehide",Jl);document.addEventListener("visibilitychange",()=>{document.hidden&&Jl()});function vM(i){Ya+=i;const t=Vn.read();for(;Ya>=Na;){const e=Wt.distance,n=Wt.airborne,s=Wt.coins;Wt.step(Na,t),Wt.cue&&bn.surface(Wt.cue,Wt.speed),n!==Wt.airborne&&(Wt.airborne?bn.lift():bn.land());const r=ln.traffic.update(Na,Wt.distance,Wt.x,Wt.speed,Wt.elapsed);r.horn&&bn.horn(r.horn);const a=ln.roadside.objects.encounter(Wt,e),o=id.resolve(Wt,r.contact,a);if(o?.fatal){fo(o);break}o?bn.hit(o.strength,!1,o.nx):r.pass&&bn.pass(r.pass),r.near&&!o&&!Wt.stumble&&Wt.reward(r.near),Wt.coins!==s&&Ml(),Ya-=Na}_e==="play"&&bn.ride(Wt.speed,Wt.phase,Wt.drive,Wt.brake,Wt.airborne),Wt.elapsed-uo>5&&Ml(),td(Wt)}function ud(i){requestAnimationFrame(ud);const t=_e==="home";if(document.hidden||!t&&_e!=="play"&&!un&&!Un&&!Vi){Ws=Ii=0;return}const e=t?Ks?12:24:ge.fps,n=1e3/e;if(ts&&i-ts<n-.8)return;const s=qa?Math.min(.1,(i-qa)/1e3):1/e;if(qa=i,ts=ts&&i-ts<n*2?ts+n:i,Vi){mM(i);return}if(Un){Un=Math.min(1,Un+s/.57),ln.finish(Un),Un===1&&(Un=0,nd(Wt,!0,Ce.bestScore,Wt.score>sd),Si());return}if(_e==="play"&&vM(s),un>0){un=Math.max(0,un-s),ln.draw(Wt,s,!1,0,1-un/rd),un||(Un=1e-4,ve("cinema",!1));return}if(ln.draw(Wt,s,t,Vn.parallax),!Ii||i-Ii>3e3){Ii=i,Ws=0;return}if(Ws++,i-Ii>=1e3){const r=Ws*1e3/(i-Ii);t||ln.adapt(r),ge.dev&&Re("stats",Math.round(r)+" FPS · "+ln.stats()),Ii=i,Ws=0}}Si();ln.draw(Wt,.3,!0);window.gameReady?.();ve("loading",!1);requestAnimationFrame(ud);
