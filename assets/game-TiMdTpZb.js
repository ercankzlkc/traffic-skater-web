const Wi=[{level:0,from:0,debrisGap:98,trafficGap:75,speedSpread:.5,changeChance:.14,decisionTime:6.5},{level:1,from:250,debrisGap:78,trafficGap:43,speedSpread:.78,changeChance:.36,decisionTime:4.6},{level:2,from:500,debrisGap:60,trafficGap:31,speedSpread:1.02,changeChance:.58,decisionTime:3.4},{level:3,from:1e3,debrisGap:52,trafficGap:27,speedSpread:1.16,changeChance:.76,decisionTime:2.7},{level:4,from:2e3,debrisGap:46,trafficGap:19,speedSpread:1.27,changeChance:.86,decisionTime:2.2}],ue={airPerSecond:100,perfectLanding:150,rampClear:200,minEventGap:[64,54,41,35,30],workStart:198,workStep:252,workLength:76,workChance:[1,.65,.73,.86,.94],rampChance:[1,.36,.43,.49,.54],maxShift:24,doorChance:[0,.42,.54,.64,.68],doorWarning:50,doorDuration:1.34,rampLengths:[4.8,4.5,5.1],rampHeights:[.72,.81,.68],maxLaunch:6.15,minRampSpeed:5.2,waterHold:1.22,wetGrip:.51,wetBrakes:.58,potholeDepth:[.032,.068,.128],curveSlip:[.48,.66,.81,.94,1],bumpSpeed:11};function xi(i){for(let t=Wi.length-1;t>0;--t)if(i>=Wi[t].from)return Wi[t];return Wi[0]}function ce(i){if(i<=88)return 0;const t=Math.min(1,(i-88)/142);return t*t*t*(10-15*t+6*t*t)*(6.65*Math.sin((i-120)/57)+1.48*Math.sin((i-92)/27.5))}const oo=i=>(ce(i+1)-ce(i-1))*.5,Od=i=>(ce(i+2)-2*ce(i)+ce(i-2))*.25,_s=i=>-Math.atan(oo(i));function aa(i){const t=Math.min(1,Math.max(0,(i-Wi[2].from)/115));return 3.5-.32*t*t*(3-2*t)*Math.sin(i/112)**4}function Si(i){return 2*aa(i)+.5}const oa=ue.workStart,ca=ue.workStep;let Ul=0;function co(){return Ul}function Bd(i){Ul=i>>>0}function Ge(i,t=0){let e=Math.imul(i+169^Ul,73244475)^Math.imul(t+415,668265261);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}const go=i=>Ge(i,1)<.5?-1:1,ar=i=>oa+ca*i+Math.floor(Ge(i,2)*ue.maxShift),ur=i=>Math.floor((i-oa)/ca);function Zr(i){return i<0?!1:i<=1||Ge(i,3)<ue.workChance[xi(oa+i*ca).level]}function xf(i){return i===0||i>1&&Ge(i,4)<ue.rampChance[xi(oa+i*ca).level]}function Cc(i){const t=ur(i);if(!Zr(t))return-1;const e=i-ar(t);return e>=0&&e<=ue.workLength?go(t)===1?3:0:-1}function Co(i,t){if(t!==0&&t!==3)return 1/0;const e=Math.max(0,ur(i));for(let n=e;n<=e+1;n++){if(!Zr(n)||(go(n)===1?3:0)!==t)continue;const s=ar(n)-i;if(s>=-76)return Math.max(0,s)}return 1/0}const Ro=["debris","hole","debris","cover","puddle","bump","debris","puddle","hole","cover","debris","bump","cover","hole","debris"],bh=[0,.5,-1,-.5,1,1.5,-1.5],lo=[],kd=[];let cs=1/0,Js=-1/0,vf=-1;function Ls(i,t,e,n,s,r,a,o){const c=lo.length,l=kd[c]??={};l.id=t,l.station=e,l.lane=n,l.type=i,l.x=ce(e)+n*aa(e),l.halfWidth=s*.5,l.halfDepth=r*.5,l.height=a,l.variant=o,l.yaw=_s(e),l.z=0,lo.push(l)}function zd(i){cs=Math.floor(i/128)*128-384,Js=cs+1216,vf=co(),lo.length=0;for(let t=0;t<Wi.length;t++){const{from:e,debrisGap:n}=Wi[t],s=Wi[t+1]?.from??1/0;if(s<cs||e>Js)continue;const r=Math.max(0,Math.min(.28,1-ue.minEventGap[t]/n));for(let a=Math.max(0,Math.floor((cs-e)/n)-1);e+n*a<Js;a++){const o=a+t*33011,c=o===0?62:e+n*(a+.52+(Ge(o,8)-.5)*r);if(c<cs||c>Js||s-c<n*.36)continue;const l=ur(c+24);if(Zr(l)&&c>=ar(l)-24&&c<ar(l)+ue.workLength+22)continue;const h=Ro[(o+(t?Math.floor(Ge(t,42)*Ro.length):0))%Ro.length],f=o===0?0:bh[Math.floor(Ge(o,6)*bh.length)]+(Ge(o,18)-.5)*.105,u=Math.floor(Ge(o,7)*3);switch(h){case"debris":Ls(h,o,c,f,.1,.1,.05,o?Math.floor(Ge(o,9)*6):0);break;case"ramp":break;case"hole":Ls(h,o,c,f,.45+u*.185,.42+u*.17,ue.potholeDepth[u],u);break;case"puddle":Ls(h,o,c,f,1.5+u*.42,3.45+u*.85,.006,0);break;case"cover":Ls(h,o,c,f,.68,.64,[.005,-.038,.062][u],u);break;case"bump":{const d=Ge(o,10)<.5?-1:1,p=u===1;Ls(h,o,c,d*1.5,2.98,p?.65:2.05+u*.32,p?.067:.089+u*.012,+p);break}}}}for(let t=Math.max(0,ur(cs)-1);oa+t*ca<Js;t++){if(!Zr(t)||!xf(t))continue;const e=ar(t)+30+Ge(t,11)*6,n=Math.floor(Ge(t,12)*3);Ls("ramp",-1-t,e,go(t)*(1.46+Ge(t,13)*.09),2.36,ue.rampLengths[n],ue.rampHeights[n],n)}}function Ms(i){return(i<cs+96||i>Js-288||vf!==co())&&zd(i),lo}function Nl(i,t,e,n=0){const s=e-i.x,r=i.station-t;if(Math.abs(r)>i.halfDepth+1+n)return!1;const a=Math.cos(i.yaw),o=Math.sin(i.yaw),c=(s*a-r*o)/(i.halfWidth+n),l=(s*o+r*a)/(i.halfDepth+n);return i.type==="puddle"||i.type==="hole"||i.type==="cover"&&i.variant!==1?c*c+l*l<1:Math.abs(c)<=1&&Math.abs(l)<=1}function ir(i,t,e){return .5+((t-i.station)*Math.cos(i.yaw)-(e-i.x)*Math.sin(i.yaw))/(2*i.halfDepth)}function Fl(i,t){return t<0||t>1?0:i.type==="ramp"?t*i.height:i.type==="bump"?i.height*Math.sin(t*Math.PI)**2:i.type==="cover"?i.height*Math.min(1,10*t,10*(1-t)):0}function wh(i,t){if(t===1||t===2)return 1/0;for(const e of Ms(i))if(!(e.type!=="bump"||e.station<i||e.station>i+72)&&(t===0&&e.lane<0||t===3&&e.lane>0))return e.station-i;return 1/0}function Po(i,t){for(const e of Ms(i))if(!(Math.abs(i-e.station)>4||e.type!=="bump"||!Nl(e,i,t)))return Fl(e,ir(e,i,t));return 0}const Jt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ee=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Rn=i=>5-2.55*Math.sin(i/61)+1.25*Math.cos(i/30)-.6*Math.sin(i/24),Le=i=>-2.55/61*Math.cos(i/61)-1.25/30*Math.sin(i/30)-.025*Math.cos(i/24),Vd={id:"bosphorus-01",maxSpeed:25,push:5.1,drag:.0056,grip:1,brake:6.9},Lo=9.81,Eh=.72,Th=.31;class _f{constructor(t=Vd){this.gear=t}gear;speed=0;maxSpeed=0;distance=0;x=1.75;vx=0;steer=0;drive=0;brake=0;phase=0;elapsed=0;combo=0;bestCombo=0;near=0;coins=0;bonus=0;lastPass=-10;height=0;airborne=!1;prepare=0;landing=0;landings=0;tilt=Le(0);tuck=0;sway=0;acceleration=0;edgeHit=!1;edgeVelocity=0;edgeSide=0;rubbing=0;stumble=0;stumbleSide=0;jumps=0;jumpChain=0;jumpPower=0;brace;approach=0;takeoff=0;descending=0;departure=0;flightSlope=0;deckSpeed(t){const e=this.vx+oo(this.distance)*this.speed;return Math.max(0,this.speed*Math.cos(t.yaw)-e*Math.sin(t.yaw))*t.height/(2*t.halfDepth)}fallSource;wet=0;inWater=!1;bump=0;kick=0;bend=0;lean=0;lift=0;rampAir=!1;flightTime=0;rampCount=0;rampPoints=0;cue;get deckUnderfoot(){return this.current}current;deck={};contactId=NaN;rampId=NaN;slipTime=0;exit=0;precise=!1;takeoffX=0;airTurn=0;notice="";detail="";noticeUntil=0;travelPoints=0;activeLine=0;cleanTime=0;recoverTime=0;recoverDuration=0;strength=0;cleared=0;cooldown=0;worldY=Rn(0);vertical=0;charge=0;impact=0;jumpHeld=!1;moving=!1;get score(){return Math.floor(this.travelPoints)+this.bonus}get air(){return this.airborne?Jt(this.height/.45):0}get charging(){return this.charge>0}get power(){return this.charge/Eh}get canJump(){return!this.airborne&&!this.charging&&!this.cooldown&&this.stumble<.12}cancelCharge(){this.prepare=this.charge=0,this.jumpHeld=!1}notify(t,e,n=1.45){this.notice=t,this.detail=e,this.noticeUntil=this.elapsed+n}stagger(t,e){this.strength=this.stumble=t,this.stumbleSide=e,this.recoverTime=this.recoverDuration=.27+.7*t,this.speed*=1-.61*t,this.drive*=.15,this.vx=e*(.65+1.3*t),this.cancelCharge(),this.cleared=this.combo=this.jumpChain=this.cleanTime=0}clearObstacle(t){this.airborne&&!this.cleared&&(this.cleared=t?100:50)}finishJump(){if(this.rampAir){this.rampAir=!1;const e=this.speed*Le(this.distance)-this.vertical,n=Math.abs(this.x-ce(this.distance)-this.takeoffX-this.departure*this.flightTime);if(this.stumble>0||e>7.7||n>1.65||this.airTurn>.72&&Math.abs(this.departure)<.8){e>7.8&&this.airTurn>.42||n>3.6?this.fallSource="landing":this.stagger(.65,this.vx>0?-1:1);return}const r=n<.55&&this.airTurn<.22&&e<7.5,a=Math.round(this.flightTime*ue.airPerSecond),o=ue.rampClear+a+(r?ue.perfectLanding:0);this.rampCount++,this.rampPoints+=o,this.jumps++,this.chain(),this.coins+=r?8:5,this.bonus+=o,this.notify((r?"KUSURSUZ İNİŞ":"RAMPA")+" +"+o,"HAVADA "+this.flightTime.toFixed(2).replace(".",",")+" sn  ·  +"+a,1.9),this.cleared=0;return}if(!this.cleared){this.jumpChain=0;return}this.jumps++,this.jumpChain++,this.chain(),this.bestCombo=Math.max(this.bestCombo,this.jumpChain);const t=Math.min(5,this.jumpChain-1)*25;this.bonus+=this.cleared+t,this.coins+=this.cleared/25,this.notify((this.cleared===100?"KUSURSUZ ZIPLAMA":"ZIPLAMA")+" +"+this.cleared,t?"KOMBO ×"+this.jumpChain+"  +"+t:"+"+this.cleared/25+" altın"),this.cleared=0}launch(t,e){this.airborne=!0,this.flightTime=this.airTurn=0,this.takeoffX=this.x-ce(this.distance),this.worldY=Rn(this.distance)+this.height,this.departure=this.vx,this.flightSlope=oo(this.distance),e&&(t=Math.min(ue.maxLaunch,t),this.takeoff=Jt(t/ue.maxLaunch)),this.vertical=t+this.speed*Le(this.distance),this.rampAir=!!e&&this.rampId!==e.id&&this.speed>=ue.minRampSpeed,this.rampAir&&(this.rampId=e.id),this.current=void 0}jump(t,e,n){this.cooldown=Math.max(0,this.cooldown-t),this.impact=Math.max(0,this.impact-t);const s=1-this.impact/Th;if(this.landing=this.impact>0?Math.sin(Math.PI*Math.sqrt(s)):0,n&&this.charging&&this.cancelCharge(),e&&!n&&(this.charging||!this.jumpHeld&&this.canJump))this.charge=Math.min(Eh,this.charge+t),this.prepare=Ee(this.prepare,.28+.72*Math.sqrt(this.power),24,t);else if(!e&&this.charging){this.jumpPower=this.power,this.cancelCharge();const r=this.current?.type==="ramp"?this.current:void 0,a=1.78+1.63*Math.sqrt(this.jumpPower);if(r&&ir(r,this.distance,this.x)>.76){const o=Jt((ir(r,this.distance,this.x)-.76)/.18);this.launch(this.deckSpeed(r)+a*(.48+.29*o),r)}else this.launch(a)}this.jumpHeld=e}step(t,e){const{gear:n}=this;this.cue=void 0,this.bump=Ee(this.bump,0,6,t),this.kick=Ee(this.kick,0,12,t),this.wet=Math.max(0,this.wet-t/ue.waterHold),this.brace&&(this.brace.hold?this.brace.hold=Math.max(0,this.brace.hold-t):this.brace.amount=Math.max(0,this.brace.amount-t*1.7),this.brace.amount||(this.brace=void 0)),this.elapsed+=t,this.cleanTime+=t,this.recoverTime=Math.max(0,this.recoverTime-t),this.stumble=this.recoverTime?this.strength*Math.sin(Math.PI*.5*this.recoverTime/this.recoverDuration):0,this.jump(t,!!e.jump,e.brake),this.rubbing*e.turn<.28&&(this.rubbing=0);const s=this.speed/n.maxSpeed,r=!this.airborne&&!this.charge&&!this.rubbing,a=Jt(e.turn,-1,1)*Jt(this.speed/2)*(1-.81*this.stumble);this.steer=Ee(this.steer,a,this.airborne?3:14-5*s,t);const o=+(!this.airborne&&e.brake);this.brake=Ee(this.brake,o,o?9:12,t),this.drive=Ee(this.drive,+(e.push&&r&&!e.brake)*(1-this.landing*.68)*(1-this.stumble),r?8:17,t),this.tuck=Ee(this.tuck,Jt(-this.tilt*14)*Jt(this.speed/14)*(1-this.brake),4,t);const c=.61+.7*Math.sqrt(s)+.48*Math.max(0,this.tilt);this.phase=(this.phase+Math.PI*2*c*this.drive*t)%(2*Math.PI),(e.push||this.speed>0)&&(this.moving=!0);const l=1/Math.sqrt(1+this.tilt*this.tilt),h=Lo*l,f=1-.33*Math.cos(2*(this.phase-.24)),u=n.push*this.drive*f*Jt(1-.79*s*s)*(1-.15*Math.abs(this.steer)),d=n.drag*this.speed*this.speed*(1-.17*this.tuck),p=.028*h+.39*this.steer*this.steer,M=n.brake*l*this.brake*(.81+.19*Jt(this.speed/6))*(1-this.wet*(1-ue.wetBrakes)),g=this.airborne?-d:((this.rubbing?-6.4:u*(1-this.brake))-h*this.tilt-M-p)*l-d,m=this.speed;this.speed=this.moving?Jt(m+t*g,0,n.maxSpeed):0,this.speed===0&&(e.brake||this.rubbing)&&(this.moving=!1),this.acceleration=Ee(this.acceleration,(this.speed-m)/t,8,t);const v=this.airborne&&this.rampAir,x=1-this.wet*(1-ue.wetGrip),_=Od(this.distance)*this.speed*this.speed;this.bend=Ee(this.bend,_,6,t),this.lean=Jt(this.steer+this.bend*.24,-1,1);const w=-Math.sign(this.bend)*Math.max(0,Math.abs(this.bend)-.63*x)*ue.curveSlip[xi(this.distance).level],E=this.steer*n.grip*(3.94+s*1.22)*Jt(this.speed/3)+w,R=this.airborne?.45:(10.8-4.7*s)*x*x,y=(this.airborne?1.1:(23-9*s)*x)*t;this.vx+=v?Jt(e.turn,-1,1)*y:Jt((E-this.vx)*R*t,-y,y),this.speed===0&&!this.airborne&&(this.vx=Ee(this.vx,0,14,t));const b=(.153-.096*s)*this.drive*(1-.54*Math.abs(this.steer))*Math.cos(this.phase-.09),N=Ee(this.sway,this.airborne?this.sway:b,20,t);this.x+=this.vx*t+N-this.sway,this.sway=N;const A=t*(m+this.speed)*.5,I=this.distance;this.distance+=A,this.x+=v?A*this.flightSlope:ce(this.distance)-ce(I),this.brace&&(this.brace.box.z+=A+(this.brace.box.vz??0)*t,this.brace.box.x+=(this.brace.box.vx??0)*t),this.activeLine=Ee(this.activeLine,Jt(Math.abs(this.vx)/2.2),1.6,t),this.travelPoints+=A*(.24+.42*this.activeLine+.34*Jt(this.combo/3))*(1-this.stumble),this.tilt=Le(this.distance),this.terrain(I,t),this.airborne?(this.flightTime+=t,this.airTurn+=Math.abs(e.turn)*t,this.worldY+=this.vertical*t-.5*Lo*t*t,this.vertical-=Lo*t,this.height=this.worldY-Rn(this.distance),this.descending=this.vertical<Le(this.distance)*this.speed?Jt(1-this.height/.85):0,this.height<=this.lift&&(this.height=this.lift,this.airborne=!1,this.takeoff=this.descending=0,this.impact=Th,this.cooldown=.43,this.landings++,this.finishJump())):this.height=this.lift;const D=ce(this.distance),U=Si(this.distance)-.32;this.edgeHit=Math.abs(this.x-D)>=U,this.edgeHit&&(this.edgeSide=Math.sign(this.x-D),this.edgeVelocity=this.vx,this.x=D+this.edgeSide*U,this.vx=0),this.maxSpeed=Math.max(this.speed,this.maxSpeed),this.elapsed-this.lastPass>4&&(this.combo=0)}terrain(t,e){this.lift=0,this.approach=0,this.inWater=!1,this.exit&&(this.airborne?this.distance>=this.exit&&(this.clearObstacle(this.precise),this.exit=0):this.exit=0);const n=this.current;this.current=void 0;for(const s of Ms(this.distance)){if(s.type==="ramp"&&!this.airborne&&this.speed>1){const c=s.station-this.distance-s.halfDepth;c>0&&c<10&&Math.abs(this.x-ce(this.distance)-s.x+ce(s.station))<s.halfWidth+.24&&(this.approach=.72*Jt(1-c/Math.max(3,this.speed*.51)))}if(s.type==="debris"||Math.abs(this.distance-s.station)>5||!Nl(s,this.distance,this.x))continue;const r=ir(s,this.distance,this.x),a=Fl(s,r);if(this.airborne){this.lift=a,(s.type==="hole"||s.type==="bump"||s.type==="cover"&&s.variant!==0)&&t<s.station&&this.distance>=s.station&&this.height>Math.max(a,0)+.04&&(this.precise=this.height>.34&&Math.abs(this.x-s.x)<s.halfWidth*.62,this.exit=s.station+s.halfDepth+.08);break}this.lift=a;const o=this.contactId!==s.id;this.contactId=s.id,s.type==="ramp"?(this.current=n?.id===s.id?n:Object.assign(this.deck,s),this.approach=.74+.26*Math.sin(r*Math.PI),this.tilt+=this.deckSpeed(s)/Math.max(.1,this.speed)):s.type==="puddle"?(this.wet=1,this.inWater=!0,o&&(this.cue="splash"),this.slipTime+=Math.abs(this.steer)*e,this.speed>16&&this.slipTime>.11&&!this.stumble&&(this.stagger(.43,Math.sign(this.vx)||1),this.slipTime=0)):s.type==="bump"?(o&&(this.cue="bump",this.kick=Jt(this.speed/24)),this.bump=Jt(a/s.height)*.77,this.speed>ue.bumpSpeed&&r>.32&&r<.75&&(this.height=a,this.cancelCharge(),this.launch(.55+.085*(this.speed-ue.bumpSpeed)),Math.abs(this.steer)>.65&&this.speed>16&&this.stagger(.47,Math.sign(this.steer)))):s.type==="cover"&&o?(this.cue="metal",this.kick=s.variant?.62:.22,this.bump=s.variant?.46:.18,s.variant&&this.speed>9&&this.stagger(.22+.12*s.variant,Math.sign(this.steer)||1)):s.type==="hole"&&(this.lift=-s.height*.68*Math.sin(Math.PI*r),o&&(this.cue="hole",this.kick=.33+.33*s.variant,this.bump=this.kick,s.variant===2&&this.speed>=15.5?this.fallSource="hole":s.variant>0?this.stagger(.26+.17*s.variant,this.x>s.x?1:-1):this.speed*=.94));break}if(this.inWater||(this.slipTime=0),!this.airborne&&n?.type==="ramp"&&this.current!==n){const s=ir(n,this.distance,this.x)>.97,r=s?this.deckSpeed(n):0;this.height>.025&&(this.cancelCharge(),this.launch(r,s?n:void 0))}}chain(){this.combo++,this.lastPass=this.elapsed,this.bestCombo=Math.max(this.bestCombo,this.combo)}reward(t){let e=0;const n=this.cleanTime>2&&Math.abs(this.vx)>1.25&&this.speed>11;for(let s=0;s<t;++s){this.near++,this.chain();const r=Math.min(10,this.combo)*(this.speed>15?5:3);e+=r,this.bonus+=r*10}return n&&(this.bonus+=35),this.notify("YAKIN GEÇİŞ ×"+this.combo+(n?" +35":""),"+"+e+" altın"),this.coins+=e,e}}const Ah=(i,t)=>ce(i)+(t-1.5)*aa(i),bi=[{type:"sedan",width:1.84,length:4.58,height:1.46,wheel:.32,pace:1},{type:"suv",width:1.96,length:4.78,height:1.76,wheel:.37,pace:.96},{type:"van",width:2.08,length:5.72,height:2.45,wheel:.38,pace:.87},{type:"truck",width:2.42,length:8.38,height:3.58,wheel:.47,pace:.77}],Gd={side:.42,end:.6},Hd={side:.33,end:.43},Rc=i=>Math.abs(i)<5?Gd:Hd,Qi={calm:{pace:.94,headway:1.2,decision:1.35,changes:.52,signal:1.52,turn:3.7,horn:.23,flash:.26,patience:4.2},normal:{pace:1,headway:1,decision:1,changes:1,signal:1.26,turn:3.2,horn:.5,flash:.57,patience:3.1},fast:{pace:1.21,headway:.92,decision:.86,changes:1.12,signal:1.08,turn:2.8,horn:.87,flash:.89,patience:1.9},weaver:{pace:1.09,headway:.96,decision:.67,changes:1.65,signal:1.05,turn:2.9,horn:.73,flash:.74,patience:2.3},slow:{pace:.79,headway:1.14,decision:1.53,changes:.38,signal:1.61,turn:3.9,horn:.18,flash:.12,patience:5.6}},Io=[15001059,3293784,11120818,4348780,14606300,8134693,4211783,14209477,8421239,1975598,4280652,12482612],Do=[13.4,11.7,10.6,9.5],Is=252,Uo=-45,Mf=52;function Ch(i){const t=Cc(i);return t<0?0:1<<t}function ma(i){return Ch(i-6)|Ch(i+34)}class Wd{id=0;driver="normal";active=!1;kind=0;color=0;lane=0;target=0;turn=0;turnLength=0;indicator=0;signalTime=0;advance=0;decision=0;impeded=!1;phase=0;widthScale=1;bias=0;wander=0;frequency=0;headway=1;x=0;vx=0;ahead=0;yaw=0;speed=0;cruise=0;nextSpeed=0;brakeLight=0;bumpUntil=-1/0;inPath=!1;wait=0;cooldown=0;highBeam=0;clearance=1/0;passState="behind";soundDelay=0;box={id:0,x:0,z:0,halfWidth:0,halfDepth:0,height:0,yaw:0,speed:0,vx:0,vz:0};writeBox(){const t=this.box;return t.id=this.id,t.x=this.x,t.z=-this.ahead,t.halfWidth=this.width/2,t.halfDepth=this.halfLength,t.height=bi[this.kind].height,t.yaw=this.yaw,t.speed=this.speed,t.vx=this.vx,t.vz=-this.speed,t}get halfLength(){return bi[this.kind].length*.5}get width(){return bi[this.kind].width*this.widthScale}get mask(){return 1<<this.lane|1<<this.target}get braking(){return this.brakeLight>0}get headlights(){return this.highBeam>.34||this.highBeam>0&&this.highBeam<.18}get flashing(){return this.indicator&&this.signalTime%.7<.39?this.indicator:0}occupies(t){return this.lane===t||this.target===t}position(t){const e=this.turn*this.turn*(3-2*this.turn),n=aa(t),s=this.bias+this.wander*(.76*Math.sin(this.phase)+.24*Math.sin(this.phase*1.91)),r=s+.43*Zn((t-110)/210,0,1)*s*(1-s*s),a=(n-this.width)*.5-.2;return ce(t)+n*(this.lane-1.5+e*(this.target-this.lane))+a*r}}const Zn=(i,t,e)=>Math.min(e,Math.max(t,i)),Rh=i=>3.2+1.12*i;class Xd{cars=Array.from({length:Mf},()=>new Wd);distance=0;playerX=1.75;seed=1;lastId=0;refill=0;hornLock=0;flashLock=0;gaps=[0,0,0,0];writeBoxes(t){let e=0;for(const n of this.cars)n.active&&(t[e++]=n.writeBox());return t.length=e,t}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}spacing(t,e=14){const n=xi(t),s=n.level>=3?1+.24*Math.sin(t/109):1,r=n.level?Zn(1.1-.009*e,.87,1.12):1;return Math.max(16,n.trafficGap*r*s*(.79+.42*this.random()))}spawn(t,e,n,s){const r=this.distance+e;if(Co(r,t)<58||Cc(r-6)===t)return;let a=ma(r)|1<<t;for(const p of this.cars)if(!(!p.active||Math.abs(p.ahead-e)>16)&&(a|=p.mask,a===15||Math.abs(p.ahead-e)<(r<250?3:1.4)))return;const o=this.cars.find(p=>!p.active);if(!o)return;const c=this.random();o.kind=n??(c<.48?0:c<.78||t===0?1:c<.94||t===1?2:3),o.color=s??(o.kind===2&&this.random()<.7?Io[0]:Io[Math.floor(this.random()*Io.length)]),o.active=!0,o.id=++this.lastId,o.lane=o.target=t,o.ahead=e;const l=xi(r),h=this.random();o.driver=h<.21?"calm":h<.6?"normal":h<.78&&o.kind<2?"fast":h<.91&&o.kind<2?"weaver":"slow";const f=Qi[o.driver],u=(Do[t]+this.random()*2.7-1.35)*bi[o.kind].pace*f.pace;o.cruise=Zn(11.5+(u-11.5)*l.speedSpread,6.2,18),o.speed=o.nextSpeed=o.cruise,o.decision=(.6+this.random())*f.decision*l.decisionTime,o.phase=this.random()*Math.PI*2,o.widthScale=.95+this.random()*.1;const d=this.random()*2-1;o.bias=Math.sign(d)*(.12+Math.abs(d)*.44),o.wander=.31+this.random()*.13,o.frequency=.038+this.random()*.046,o.headway=f.headway*(.96+this.random()*.08),o.turn=o.indicator=o.signalTime=o.advance=o.soundDelay=0,o.x=o.position(r),o.yaw=-Math.atan(o.position(r+1)-o.x),o.vx=-Math.tan(o.yaw)*o.speed,o.passState=e>o.halfLength+.5?"ahead":"behind",o.impeded=o.inPath=!1,o.brakeLight=o.wait=o.cooldown=o.highBeam=0,o.bumpUntil=-1/0,o.clearance=1/0}reset(){for(const t of this.cars)t.active=!1;this.seed=1794,this.distance=this.refill=this.hornLock=this.flashLock=0,this.playerX=1.75,this.spawn(1,12,0,14934749),this.spawn(3,18,1,3953516),this.spawn(0,27,0,14128678),this.spawn(3,68,2,15133419),this.spawn(1,95,1,4475216),this.spawn(2,81,0,11611445),this.spawn(0,118,0,2507860),this.spawn(3,144,3,14343385);for(let t=0;t<4;t++){let e=[118,95,81,144][t];for(;(e+=this.spacing(e))<Is;)this.spawn(t,e);this.gaps[t]=this.spacing(Is),this.spawn(t,[-40,-33,-26,-45][t])}}canMerge(t,e,n,s,r){if(e<0||e>3||Co(n,e)<112||Cc(n-6)===e)return!1;const o=t.lane!==t.target?0:Qi[t.driver].signal+.25,c=t.ahead>0?s-t.speed:t.speed-s,l=Math.abs(t.ahead)-t.halfLength;if(l<10||Math.abs(this.playerX-Ah(this.distance,e))<2.33&&l<9+(o+1.35)*Math.max(0,c))return!1;const h=o+Qi[t.driver].turn*.5;let f=t.mask|1<<e|ma(n),u=t.mask|1<<e|ma(n+t.speed*h);const d=r?.64:.87-xi(this.distance).level*.055;for(const p of this.cars){if(!p.active||p===t)continue;const M=p.ahead-t.ahead;if(Math.abs(M)<11&&(f|=p.mask),Math.abs(M+(p.speed-t.speed)*h)<11&&(u|=p.mask),f===15||u===15)return!1;if(!p.occupies(e))continue;const g=Math.abs(p.ahead-t.ahead)-p.halfLength-t.halfLength,m=p.ahead>t.ahead?t.speed-p.speed:p.speed-t.speed;if(g<Math.max(6.5,d*Rh(Math.max(t.speed,p.speed)))+Math.max(0,m)*(o+1.65))return!1}return!0}chooseLane(t,e,n,s,r,a){const o=s<95;if(t.target!==t.lane||Math.abs(t.ahead)<16||t.decision>0)return;const c=Qi[t.driver];if(t.decision=o?.35:(.68+this.random()*.64)*a.decisionTime*c.decision,!o&&(t.speed<3||!r&&this.random()>a.changeChance*c.changes))return;let l=o?t.lane===0?1:-1:r||this.random()<.36?-1:1;if(!this.canMerge(t,t.lane+l,e,n,o)){if(o||!this.canMerge(t,t.lane-l,e,n,!1))return;l=-l}t.target+=l,t.advance=c.signal+this.random()*.25,t.signalTime=0,t.indicator=l;const h=c.turn+(t.kind>=2?.57:0)+this.random()*.35,f=s-t.halfLength-4-t.advance*(t.speed+1.5);t.turnLength=Zn(t.speed*h,20,Math.max(20,f))}respond(t,e,n,s,r,a){const o=Qi[t.driver],c=Math.abs(r)<t.width*.5+.31;if(c&&!t.inPath&&s<5.5&&n>2&&t.cooldown<=0&&this.hornLock<=0&&Ge(t.id,31)<o.horn&&(a.horn={kind:t.kind,pan:Zn(-r/(1.2+s*.3),-1,1),gain:Zn(1-s/10,.4,1),relative:t.speed-n},this.hornLock=3,t.cooldown=10),t.inPath=c,!c||n>t.cruise-2.2||this.distance<3){t.wait=0;return}const l=t.wait;t.wait+=e,l<o.patience&&t.wait>=o.patience&&t.cooldown<=0&&this.flashLock<=0&&Ge(t.id,32)<o.flash&&(t.highBeam=.52,t.cooldown=13,this.flashLock=5,a.flash=!0)}plan(t,e,n,s,r){const a=this.distance+t.ahead,o=Co(a,t.lane);t.highBeam=Math.max(0,t.highBeam-e),t.cooldown=Math.max(0,t.cooldown-e),t.advance>0&&t.advance<=e&&!this.canMerge(t,t.target,a,n,o<95)&&(t.target=t.lane,t.advance=t.indicator=t.signalTime=0,t.decision=1);let c=1/0,l=t.cruise,h=t.mask|ma(a),f=1/0;for(const b of this.cars){if(!b.active||b.ahead<=t.ahead)continue;const N=b.ahead-t.ahead-t.halfLength-b.halfLength;N<10+Math.max(0,t.speed-b.speed)*2&&(h|=b.mask,f=Math.min(f,b.speed+(N-5.5)*.64)),b.mask&t.mask&&N<c&&(c=N,l=b.speed)}const u=Rc(t.speed-n),d=-t.ahead-t.halfLength-u.end;if(d>=0&&d<Math.min(c,36)){const b=this.playerX-t.position(this.distance);(Math.abs(b)<t.width*.5+.84||Math.abs(this.playerX-Ah(this.distance,t.target))<t.width*.5+.86)&&(c=d,l=n),d<19?this.respond(t,e,n,d,b,r):(t.inPath=!1,t.wait=0)}else t.inPath=!1,t.wait=0;t.decision-=e,o<95&&t.lane===t.target&&(t.indicator===0&&(t.decision=0),t.indicator=t.lane===0?1:-1);const p=Math.max(5.5,Rh(t.speed)*t.headway*(1-s.level*.086)),M=t.cruise*(1+.036*Math.sin(t.phase*.61)),g=c<p+9&&l<M-.7;g&&!t.impeded&&s.level>=1&&(t.decision=0),t.impeded=g,this.chooseLane(t,a,n,o,g,s);const m=o-24-t.halfLength;t.lane===t.target&&m<c&&(c=m,l=0);const v=h===15?Math.max(0,f):1/0;let x=wh(a,t.lane);t.target!==t.lane&&(x=Math.min(x,wh(a,t.target))),x<5&&(t.bumpUntil=a+x+t.halfLength+1.5);const _=5.8+3*(Qi[t.driver].pace-1),w=a<=t.bumpUntil?_:Math.sqrt(_*_+5.5*Math.max(0,x-t.halfLength-4)),E=Math.min(M,v,w,Math.max(0,l+(c-p)*.64)),R=Zn((E-t.speed)*1.6,-5.4,bi[t.kind].pace*2.1);t.nextSpeed=Math.min(t.speed+e*R,l+Math.max(0,c-.35)/e);const y=(t.speed-t.nextSpeed)/e;t.brakeLight=t.nextSpeed<.2&&c<7?.73:Zn((y-.28)/2.4,0,1)}replenish(t){const e=Math.min(36,xi(this.distance).trafficGap*.83);for(let n=0;n<4;n++){let s=0,r=0;for(const a of this.cars)!a.active||!a.occupies(n)||(s=Math.max(a.ahead,s),r=Math.min(a.ahead,r));t>Do[n]*.68&&Is-s>this.gaps[n]*(1-.008*Math.max(0,t-16))&&(this.spawn(n,Is),this.gaps[n]=this.spacing(this.distance+Is,t)),t<Do[n]+1&&r-Uo>e&&this.spawn(n,Uo)}}update(t,e,n,s,r){const a={crash:!1,near:0,pass:0};if(t<=0)return a;this.hornLock=Math.max(0,this.hornLock-t),this.flashLock=Math.max(0,this.flashLock-t);const o=e-this.distance,c=xi(e);this.playerX=n;for(const l of this.cars)l.active&&this.plan(l,t,s,c,a);this.distance=e;for(const l of this.cars){if(!l.active)continue;const h=l.ahead;if(l.speed=l.nextSpeed,l.ahead+=l.speed*t-o,l.ahead>Is+6||l.ahead<Uo-1){l.active=!1;continue}l.advance>0?l.advance-=t:l.target!==l.lane&&(l.turn=Math.min(1,l.turn+l.speed*t/l.turnLength),l.turn>=1&&(l.lane=l.target,l.turn=l.indicator=l.signalTime=0,l.decision=Math.max(l.decision,1.6*Qi[l.driver].decision)));const f=l.x;if(l.phase+=l.speed*t*l.frequency,l.x=l.position(e+l.ahead),l.vx=(l.x-f)/t,l.speed>.03&&(l.yaw=-Math.atan2(l.x-f,l.speed*t)),l.indicator!==0&&(l.signalTime+=t),l.soundDelay-=t,Math.abs(l.ahead)>l.halfLength+2)continue;const u=n-l.x,d=Math.cos(l.yaw),p=Math.sin(l.yaw),M=Rc(s-l.speed),g=Math.abs(u*d-l.ahead*p)-l.width/2-M.side;if(Math.abs(u*p+l.ahead*d)<l.halfLength+M.end&&(g<0&&!a.contact&&(a.crash=!0,a.contact={...l.writeBox()}),l.clearance=Math.min(l.clearance,g)),h>0!=l.ahead>0&&l.soundDelay<=0){const v=Zn(1-g/4.2,0,1)*Zn(Math.abs(l.speed-s)/10,0,1);v>Math.abs(a.pass)&&(a.pass=u>0?-v:v),l.soundDelay=3}const m=l.halfLength+.67;l.ahead>m?(l.passState==="behind"&&(l.passState="ahead"),l.clearance=1/0):l.passState==="ahead"&&h>=-m&&l.ahead<-m&&(s>7&&s>l.speed+1.2&&l.clearance>0&&l.clearance<.52&&a.near++,l.passState="completed")}return this.refill-=t,this.refill<=0&&(this.refill=Math.max(.125,.32-c.level*.034-s*.002),this.replenish(s)),a}}const qd={cone:.056,branch:.045,bottle:.038,can:.03,rock:.043,bark:.048,asphalt:.037};function No(i,t,e,n,s=0,r=0){const a=(t==="curb"?i.edgeVelocity:i.vx)+Pc(i),o=i.speed,c=o-r,l=Math.max(0,n*c-e*(a-s)),h=l/Math.max(.01,Math.hypot(c,a-s));let f;if(t==="curb")f=.019*o+(.057+.0042*o)*Math.abs(i.edgeVelocity);else if(t==="vehicle"||t==="parked"||t==="door"){if(f=.016*o+.008*Math.abs(c)+l*(.067+.018*h),Math.abs(n)<.48){const d=Math.max(0,l-1.25);f+=d*(.026+.0032*o)+Math.max(0,Math.abs(c)-6)*.022}(o<7.8||Math.abs(c)<3.2&&l<3.2)&&(f=Math.min(.49,f)),i.distance<120&&o<13&&(f*=.81),n<-.7&&(f*=.73)}else if(t==="cone"){const d=Math.abs(n);f=.02+o*(.013+.042*d**3)+.022*Math.abs(a)}else f=.04+o*(qd[t]??.038)+Math.abs(a)*.021;const u=.86-.09*h+.047*Math.cos(i.phase*2)-.11*i.stumble;return{source:t,nx:e,nz:n,strength:Jt(f,.19,1),fatal:f>=u,vx:a,speed:o}}const Pc=i=>oo(i.distance)*i.speed;class yf{key="";until=0;curbUntil=0;guidedUntil=0;resolve(t,e,n){let s;if(t.fallSource)return{source:t.fallSource,nx:-Math.sign(t.vx)*.24,nz:.97,strength:.9,fatal:!0,vx:t.vx+Pc(t),speed:t.speed};if(e||n?.type==="parked"||n?.type==="door"){const a=e??n,o=n?.type==="door"&&!e,c=Math.cos(a.yaw),l=Math.sin(a.yaw),h=t.x-a.x,f=e?-e.z:n.station-t.distance,u=h*c-f*l,d=h*l+f*c,p=Rc(t.speed-(e?.speed??0)),M=a.halfWidth+(e?p.side:o?.25:.42)-Math.abs(u),g=a.halfDepth+(e?p.end:o?.21:.6)-Math.abs(d),m=M<g,v=m?Math.sign(u)*c:Math.sign(d)*l,x=m?-Math.sign(u)*l:Math.sign(d)*c;s=No(t,e?"vehicle":o?"door":"parked",v,x,e?.vx,e?.speed);const _=e?"car"+e.id:o?"door":"parked"+n.station,w=!!e&&m&&Math.abs(t.speed-e.speed)<2.2&&Math.abs(t.vx+Pc(t)-e.vx)<1.85&&!t.airborne&&!t.stumble,E=_!==this.key||t.elapsed>=this.until;if(w&&(!E&&t.elapsed<this.guidedUntil||E&&(!this.guidedUntil||t.elapsed>this.guidedUntil+1)&&t.speed>7)){E&&(this.key=_,this.guidedUntil=t.elapsed+.66,this.until=t.elapsed+.69,t.brace={box:{...e},amount:1,hold:.36},t.speed*=.983),t.brace&&Object.assign(t.brace.box,e),t.x+=v*(Math.max(0,M)+.003),t.vx*v<0&&(t.vx=0);return}if(s.fatal&&(E||s.strength>.94))return s;if(m&&Math.abs(v)>.58?(t.x+=v*(Math.max(0,M)+.042),t.vx*v<0&&(t.vx=0)):x>0&&(t.speed=Math.min(t.speed,Math.max(0,(e?.speed??0)-.35)),t.distance=Math.max(0,t.distance-Math.min(.15,Math.max(0,m?M:g)))),!E)return;this.key=_,this.until=t.elapsed+.68,m||(t.x+=(h<0?-1:1)*.052),!o&&x>-.52&&!t.airborne&&Math.abs(t.speed-(e?.speed??0))<8&&Math.abs(s.speed-(e?.speed??0))<8&&(t.brace={amount:1,box:{x:a.x,z:e?e.z:t.distance-n.station,yaw:a.yaw,halfDepth:a.halfDepth,halfWidth:a.halfWidth,height:a.height,vx:e?.vx??0,vz:-(e?.speed??0)}})}else if(t.edgeHit){if(t.rubbing||t.elapsed<this.curbUntil){t.speed*=.992;return}if(s=No(t,"curb",-t.edgeSide,0),s.fatal)return s;t.x-=t.edgeSide*.135,t.rubbing=t.edgeSide,this.curbUntil=t.elapsed+.53}else if(n){const a=n.type==="cone",o=a?Jt((t.x-n.x)/.28,-.98,.98):Jt((t.x-n.x)*2,-.62,.62);if(s=No(t,n.type,o,Math.sqrt(1-o*o)),s.fatal)return s;if(a&&s.strength<.37)return t.speed*=.956,t.bump=.24,s}else return;const r=Math.abs(s.nx)>.3?Math.sign(s.nx):t.x<(e?.x??n?.x??t.x)?-1:1;return t.stagger(s.strength,r),s}}const Sf="traffic-skater.profile.v1";function Yd(){const i={settings:{control:"touch",sensitivity:100,deadZone:3,calibration:0,quality:"medium",fps:60,sound:!0,blood:!0,camera:"tps",dev:!1,shake:!0,dynamicFov:!0},coins:0,record:0,topSpeed:0,bestScore:0,inventory:{equipped:"bosphorus-01",skates:{"bosphorus-01":{}},outfit:"sunset",character:"01"}};try{const t=JSON.parse(localStorage.getItem(Sf)||"{}");return{...i,...t,settings:{...i.settings,...t.settings}}}catch{return i}}function la(i){try{localStorage.setItem(Sf,JSON.stringify(i))}catch{console.warn("Kayıt için depolama alanı kullanılamıyor.")}}const Ol="183",jd=0,Ph=1,Zd=2,Gr=1,$d=2,Or=3,Yi=0,mn=1,sn=2,wi=0,or=1,Lc=2,Lh=3,Ih=4,Kd=5,us=100,Jd=101,Qd=102,t0=103,e0=104,n0=200,i0=201,s0=202,r0=203,Ic=204,Dc=205,a0=206,o0=207,c0=208,l0=209,h0=210,u0=211,f0=212,d0=213,p0=214,Uc=0,Nc=1,Fc=2,fr=3,Oc=4,Bc=5,kc=6,zc=7,xo=0,m0=1,g0=2,ei=0,bf=1,wf=2,Ef=3,Tf=4,Af=5,Cf=6,Rf=7,Dh="attached",x0="detached",Pf=300,ys=301,dr=302,Fo=303,Oo=304,vo=306,Ss=1e3,Mi=1001,ho=1002,Ze=1003,v0=1004,ga=1005,Oe=1006,Bo=1007,yi=1008,bn=1009,Lf=1010,If=1011,$r=1012,Bl=1013,ii=1014,Pn=1015,Ai=1016,kl=1017,zl=1018,Kr=1020,Df=35902,Uf=35899,Nf=1021,Ff=1022,Ln=1023,Ci=1026,ms=1027,_o=1028,Vl=1029,pr=1030,Gl=1031,Hl=1033,$a=33776,Ka=33777,Ja=33778,Qa=33779,Vc=35840,Gc=35841,Hc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,jc=37488,Zc=37489,$c=37490,Kc=37491,Jc=37808,Qc=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,cl=37818,ll=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,xl=36285,vl=36286,_0=3200,Mo=0,M0=1,Hi="",un="srgb",mr="srgb-linear",uo="linear",he="srgb",Ds=7680,Uh=519,y0=512,S0=513,b0=514,Wl=515,w0=516,E0=517,Xl=518,T0=519,Nh=35044,Qn=35048,Fh="300 es",ti=2e3,Jr=2001;function A0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function C0(){const i=Qr("canvas");return i.style.display="block",i}const Oh={};function Bh(...i){const t="THREE."+i.shift();console.log(t,...i)}function Of(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Of(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=Of(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fo(...i){const t=i.join(" ");t in Oh||(Oh[t]=!0,Vt(...i))}function R0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const P0={[Uc]:Nc,[Fc]:kc,[Oc]:zc,[fr]:Bc,[Nc]:Uc,[kc]:Fc,[zc]:Oc,[Bc]:fr};class _r{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kh=1234567;const Hr=Math.PI/180,ta=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function ql(i,t){return(i%t+t)%t}function L0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function I0(i,t,e){return i!==t?(e-i)/(t-i):0}function Wr(i,t,e){return(1-e)*i+e*t}function D0(i,t,e,n){return Wr(i,t,1-Math.exp(-e*n))}function U0(i,t=1){return t-Math.abs(ql(i,t*2)-t)}function N0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function F0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function O0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function B0(i,t){return i+Math.random()*(t-i)}function k0(i){return i*(.5-Math.random())}function z0(i){i!==void 0&&(kh=i);let t=kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function V0(i){return i*Hr}function G0(i){return i*ta}function H0(i){return(i&i-1)===0&&i!==0}function W0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function X0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function q0(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*h,o*l);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ne={DEG2RAD:Hr,RAD2DEG:ta,generateUUID:$i,clamp:Qt,euclideanModulo:ql,mapLinear:L0,inverseLerp:I0,lerp:Wr,damp:D0,pingpong:U0,smoothstep:N0,smootherstep:F0,randInt:O0,randFloat:B0,randFloatSpread:k0,seededRandom:z0,degToRad:V0,radToDeg:G0,isPowerOfTwo:H0,ceilPowerOfTwo:W0,floorPowerOfTwo:X0,setQuaternionFromProperEuler:q0,normalize:cn,denormalize:Qs};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],M=r[a+3];if(f!==M||c!==u||l!==d||h!==p){let g=c*u+l*d+h*p+f*M;g<0&&(u=-u,d=-d,p=-p,M=-M,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),x=Math.sin(v);m=Math.sin(m*v)/x,o=Math.sin(o*v)/x,c=c*m+u*o,l=l*m+d*o,h=h*m+p*o,f=f*m+M*o}else{c=c*m+u*o,l=l*m+d*o,h=h*m+p*o,f=f*m+M*o;const v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+c*d-l*u,t[e+1]=c*p+h*u+l*f-o*d,t[e+2]=l*p+h*d+o*u-c*f,t[e+3]=h*p-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ko=new L,zh=new rn;class Yt{constructor(t,e,n,s,r,a,o,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],M=s[0],g=s[3],m=s[6],v=s[1],x=s[4],_=s[7],w=s[2],E=s[5],R=s[8];return r[0]=a*M+o*v+c*w,r[3]=a*g+o*x+c*E,r[6]=a*m+o*_+c*R,r[1]=l*M+h*v+f*w,r[4]=l*g+h*x+f*E,r[7]=l*m+h*_+f*R,r[2]=u*M+d*v+p*w,r[5]=u*g+d*x+p*E,r[8]=u*m+d*_+p*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/p;return t[0]=f*M,t[1]=(s*l-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=d*M,t[7]=(n*c-l*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(zo.makeScale(t,e)),this}rotate(t){return this.premultiply(zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zo=new Yt,Vh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y0(){const i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:uo,toXYZ:Vh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Vh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}const se=Y0();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Us;class j0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Qr("canvas")),Us.width=t.width,Us.height=t.height;const s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Z0=0;class Yl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vo(s[a].image)):r.push(Vo(s[a]))}else r=Vo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?j0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}let $0=0;const Go=new L;class $e extends _r{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Mi,s=Mi,r=Oe,a=yi,o=Ln,c=bn,l=$e.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=$i(),this.name="",this.source=new Yl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Pf;$e.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,s=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],M=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(d+1)/2,w=(m+1)/2,E=(h+u)/4,R=(f+M)/4,y=(p+g)/4;return x>_&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=R/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-M)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class K0 extends _r{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},r=new $e(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends K0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bf extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class J0 extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kt{constructor(t,e,n,s,r,a,o,c,l,h,f,u,d,p,M,g){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,d,p,M,g)}set(t,e,n,s,r,a,o,c,l,h,f,u,d,p,M,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),a=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,p=o*h,M=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=u-M*l,e[9]=-o*c,e[2]=M-u*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,d=c*f,p=l*h,M=l*f;e[0]=u+M*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=M+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,d=c*f,p=l*h,M=l*f;e[0]=u-M*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,d=a*f,p=o*h,M=o*f;e[0]=c*h,e[4]=p*l-d,e[8]=u*l+M,e[1]=c*f,e[5]=M*l+u,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,d=a*l,p=o*c,M=o*l;e[0]=c*h,e[4]=M-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-M*f}else if(t.order==="XZY"){const u=a*c,d=a*l,p=o*c,M=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+M,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Q0,t,tp)}lookAt(t,e,n){const s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Di.crossVectors(n,xn),Di.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Di.crossVectors(n,xn)),Di.normalize(),xa.crossVectors(xn,Di),s[0]=Di.x,s[4]=xa.x,s[8]=xn.x,s[1]=Di.y,s[5]=xa.y,s[9]=xn.y,s[2]=Di.z,s[6]=xa.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],M=n[6],g=n[10],m=n[14],v=n[3],x=n[7],_=n[11],w=n[15],E=s[0],R=s[4],y=s[8],b=s[12],N=s[1],A=s[5],I=s[9],D=s[13],U=s[2],B=s[6],z=s[10],V=s[14],Q=s[3],K=s[7],ot=s[11],st=s[15];return r[0]=a*E+o*N+c*U+l*Q,r[4]=a*R+o*A+c*B+l*K,r[8]=a*y+o*I+c*z+l*ot,r[12]=a*b+o*D+c*V+l*st,r[1]=h*E+f*N+u*U+d*Q,r[5]=h*R+f*A+u*B+d*K,r[9]=h*y+f*I+u*z+d*ot,r[13]=h*b+f*D+u*V+d*st,r[2]=p*E+M*N+g*U+m*Q,r[6]=p*R+M*A+g*B+m*K,r[10]=p*y+M*I+g*z+m*ot,r[14]=p*b+M*D+g*V+m*st,r[3]=v*E+x*N+_*U+w*Q,r[7]=v*R+x*A+_*B+w*K,r[11]=v*y+x*I+_*z+w*ot,r[15]=v*b+x*D+_*V+w*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],M=t[7],g=t[11],m=t[15],v=c*d-l*u,x=o*d-l*f,_=o*u-c*f,w=a*d-l*h,E=a*u-c*h,R=a*f-o*h;return e*(M*v-g*x+m*_)-n*(p*v-g*w+m*E)+s*(p*x-M*w+m*R)-r*(p*_-M*E+g*R)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],M=t[13],g=t[14],m=t[15],v=e*o-n*a,x=e*c-s*a,_=e*l-r*a,w=n*c-s*o,E=n*l-r*o,R=s*l-r*c,y=h*M-f*p,b=h*g-u*p,N=h*m-d*p,A=f*g-u*M,I=f*m-d*M,D=u*m-d*g,U=v*D-x*I+_*A+w*N-E*b+R*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/U;return t[0]=(o*D-c*I+l*A)*B,t[1]=(s*I-n*D-r*A)*B,t[2]=(M*R-g*E+m*w)*B,t[3]=(u*E-f*R-d*w)*B,t[4]=(c*N-a*D-l*b)*B,t[5]=(e*D-s*N+r*b)*B,t[6]=(g*_-p*R-m*x)*B,t[7]=(h*R-u*_+d*x)*B,t[8]=(a*I-o*N+l*y)*B,t[9]=(n*N-e*I-r*y)*B,t[10]=(p*E-M*_+m*v)*B,t[11]=(f*_-h*E-d*v)*B,t[12]=(o*b-a*A-c*y)*B,t[13]=(e*A-n*b+s*y)*B,t[14]=(M*x-p*w-g*v)*B,t[15]=(h*w-f*x+u*v)*B,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,p=r*f,M=a*h,g=a*f,m=o*f,v=c*l,x=c*h,_=c*f,w=n.x,E=n.y,R=n.z;return s[0]=(1-(M+m))*w,s[1]=(d+_)*w,s[2]=(p-x)*w,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(u+m))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(p+x)*R,s[9]=(g-v)*R,s[10]=(1-(u+M))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length();const o=Ns.set(s[4],s[5],s[6]).length(),c=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);const l=1/a,h=1/o,f=1/c;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=ti,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,M;if(c)p=r/(a-r),M=a*r/(a-r);else if(o===ti)p=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Jr)p=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ti,c=!1){const l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,M;if(c)p=1/(a-r),M=a/(a-r);else if(o===ti)p=-2/(a-r),M=-(a+r)/(a-r);else if(o===Jr)p=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ns=new L,On=new Kt,Q0=new L(0,0,0),tp=new L(1,1,1),Di=new L,xa=new L,xn=new L,Hh=new Kt,Wh=new rn;class Nn{constructor(t=0,e=0,n=0,s=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class kf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ep=0;const Xh=new L,Fs=new rn,li=new Kt,va=new L,Sr=new L,np=new L,ip=new rn,qh=new L(1,0,0),Yh=new L(0,1,0),jh=new L(0,0,1),Zh={type:"added"},sp={type:"removed"},Os={type:"childadded",child:null},Ho={type:"childremoved",child:null};class _e extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new L,e=new Nn,n=new rn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Yt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?va.copy(t):va.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Sr,va,this.up):li.lookAt(va,Sr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(li),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),Os.child=t,this.dispatchEvent(Os),Os.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sp),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new L(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class In extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rp={type:"move"};class Wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const M of t.hand.values()){const g=e.getJointPose(M,n),m=this._getHandJoint(l,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=ql(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xo(a,r,t+1/3),this.g=Xo(a,r,t),this.b=Xo(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){const n=zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return se.workingToColorSpace(tn.copy(this),t),Math.round(Qt(tn.r*255,0,255))*65536+Math.round(Qt(tn.g*255,0,255))*256+Math.round(Qt(tn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(tn.copy(this),e);const n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=un){se.workingToColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,s=tn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(_a);const n=Wr(Ui.h,_a.h,e),s=Wr(Ui.s,_a.s,e),r=Wr(Ui.l,_a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Ht;Ht.NAMES=zf;class jl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new jl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ap extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Bn=new L,hi=new L,qo=new L,ui=new L,Bs=new L,ks=new L,$h=new L,Yo=new L,jo=new L,Zo=new L,$o=new xe,Ko=new xe,Jo=new xe;class Vn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),hi.subVectors(n,e),qo.subVectors(t,e);const a=Bn.dot(Bn),o=Bn.dot(hi),c=Bn.dot(qo),l=hi.dot(hi),h=hi.dot(qo),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(a,ui.y),c.addScaledVector(o,ui.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return $o.setScalar(0),Ko.setScalar(0),Jo.setScalar(0),$o.fromBufferAttribute(t,e),Ko.fromBufferAttribute(t,n),Jo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($o,r.x),a.addScaledVector(Ko,r.y),a.addScaledVector(Jo,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),hi.subVectors(t,e),Bn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Vn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Bs.subVectors(s,n),ks.subVectors(r,n),Yo.subVectors(t,n);const c=Bs.dot(Yo),l=ks.dot(Yo);if(c<=0&&l<=0)return e.copy(n);jo.subVectors(t,s);const h=Bs.dot(jo),f=ks.dot(jo);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Bs,a);Zo.subVectors(t,r);const d=Bs.dot(Zo),p=ks.dot(Zo);if(p>=0&&d<=p)return e.copy(r);const M=d*l-c*p;if(M<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(ks,o);const g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return $h.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector($h,o);const m=1/(g+M+u);return a=M*m,o=u*m,e.copy(n).addScaledVector(Bs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ri{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),ya.subVectors(this.max,br),zs.subVectors(t.a,br),Vs.subVectors(t.b,br),Gs.subVectors(t.c,br),Ni.subVectors(Vs,zs),Fi.subVectors(Gs,Vs),ts.subVectors(zs,Gs);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-ts.z,ts.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,ts.z,0,-ts.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-ts.y,ts.x,0];return!Qo(e,zs,Vs,Gs,ya)||(e=[1,0,0,0,1,0,0,0,1],!Qo(e,zs,Vs,Gs,ya))?!1:(Sa.crossVectors(Ni,Fi),e=[Sa.x,Sa.y,Sa.z],Qo(e,zs,Vs,Gs,ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fi=[new L,new L,new L,new L,new L,new L,new L,new L],kn=new L,Ma=new ri,zs=new L,Vs=new L,Gs=new L,Ni=new L,Fi=new L,ts=new L,br=new L,ya=new L,Sa=new L,es=new L;function Qo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);const o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),c=t.dot(es),l=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Re=new L,ba=new gt;let op=0;class We{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:op++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=cn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nh&&(t.usage=this.usage),t}}class Zl extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vf extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}}const cp=new ri,wr=new L,tc=new L;class As{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);const e=wr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(tc)),this.expandByPoint(wr.copy(t.center).sub(tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let lp=0;const En=new Kt,ec=new _e,Hs=new L,vn=new ri,Er=new ri,Ve=new L;class Xe extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(A0(t)?Vf:Zl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(vn.min,Er.min),vn.expandByPoint(Ve),Ve.addVectors(vn.max,Er.max),vn.expandByPoint(Ve)):(vn.expandByPoint(Er.min),vn.expandByPoint(Er.max))}vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ve.fromBufferAttribute(o,l),c&&(Hs.fromBufferAttribute(t,l),Ve.add(Hs)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let y=0;y<n.count;y++)o[y]=new L,c[y]=new L;const l=new L,h=new L,f=new L,u=new gt,d=new gt,p=new gt,M=new L,g=new L;function m(y,b,N){l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,N),u.fromBufferAttribute(r,y),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,N),h.sub(l),f.sub(l),d.sub(u),p.sub(u);const A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(M.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(A),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),o[y].add(M),o[b].add(M),o[N].add(M),c[y].add(g),c[b].add(g),c[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let y=0,b=v.length;y<b;++y){const N=v[y],A=N.start,I=N.count;for(let D=A,U=A+I;D<U;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const x=new L,_=new L,w=new L,E=new L;function R(y){w.fromBufferAttribute(s,y),E.copy(w);const b=o[y];x.copy(b),x.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(E,b);const A=_.dot(c[y])<0?-1:1;a.setXYZW(y,x.x,x.y,x.z,A)}for(let y=0,b=v.length;y<b;++y){const N=v[y],A=N.start,I=N.count;for(let D=A,U=A+I;D<U;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h);let d=0,p=0;for(let M=0,g=c.length;M<g;M++){o.isInterleavedBufferAttribute?d=c[M]*o.data.stride+o.offset:d=c[M]*h;for(let m=0;m<h;m++)u[p++]=l[d++]}return new We(u,h,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let hp=0;class Cs extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=or,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Dc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(n.blending=this.blending),this.side!==Yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ic&&(n.blendSrc=this.blendSrc),this.blendDst!==Dc&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const di=new L,nc=new L,wa=new L,Oi=new L,ic=new L,Ea=new L,sc=new L;class Gf{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nc.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(nc);const r=t.distanceTo(e)*.5,a=-this.direction.dot(wa),o=Oi.dot(this.direction),c=-Oi.dot(wa),l=Oi.lengthSq(),h=Math.abs(1-a*a);let f,u,d,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){const M=1/h;f*=M,u*=M,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nc).addScaledVector(wa,u),d}intersectSphere(t,e){di.subVectors(t.center,this.origin);const n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){ic.subVectors(e,t),Ea.subVectors(n,t),sc.crossVectors(ic,Ea);let a=this.direction.dot(sc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oi.subVectors(this.origin,t);const c=o*this.direction.dot(Ea.crossVectors(Oi,Ea));if(c<0)return null;const l=o*this.direction.dot(ic.cross(Oi));if(l<0||c+l>a)return null;const h=-o*Oi.dot(sc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je extends Cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Kh=new Kt,ns=new Gf,Ta=new As,Jh=new L,Aa=new L,Ca=new L,Ra=new L,rc=new L,Pa=new L,Qh=new L,La=new L;class Ke extends _e{constructor(t=new Xe,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Pa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],f=r[c];h!==0&&(rc.fromBufferAttribute(f,t),a?Pa.addScaledVector(rc,h):Pa.addScaledVector(rc.sub(e),h))}e.add(Pa)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Ta.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Ta,Jh)===null||ns.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,M=u.length;p<M;p++){const g=u[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=x;_<w;_+=3){const E=o.getX(_),R=o.getX(_+1),y=o.getX(_+2);s=Ia(this,m,t,n,l,h,f,E,R,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=p,m=M;g<m;g+=3){const v=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);s=Ia(this,a,t,n,l,h,f,v,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,M=u.length;p<M;p++){const g=u[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=x;_<w;_+=3){const E=_,R=_+1,y=_+2;s=Ia(this,m,t,n,l,h,f,E,R,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let g=p,m=M;g<m;g+=3){const v=g,x=g+1,_=g+2;s=Ia(this,a,t,n,l,h,f,v,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function up(i,t,e,n,s,r,a,o){let c;if(t.side===mn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Yi,o),c===null)return null;La.copy(o),La.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(La);return l<e.near||l>e.far?null:{distance:l,point:La.clone(),object:i}}function Ia(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Aa),i.getVertexPosition(c,Ca),i.getVertexPosition(l,Ra);const h=up(i,t,e,n,Aa,Ca,Ra,Qh);if(h){const f=new L;Vn.getBarycoord(Qh,Aa,Ca,Ra,f),s&&(h.uv=Vn.getInterpolatedAttribute(s,o,c,l,f,new gt)),r&&(h.uv1=Vn.getInterpolatedAttribute(r,o,c,l,f,new gt)),a&&(h.normal=Vn.getInterpolatedAttribute(a,o,c,l,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new L,materialIndex:0};Vn.getNormal(Aa,Ca,Ra,u.normal),h.face=u,h.barycoord=f}return h}const tu=new L,eu=new xe,nu=new xe,fp=new L,iu=new Kt,Da=new L,ac=new As,su=new Kt,oc=new Gf;class dp extends Ke{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dh,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Da),this.boundingBox.expandByPoint(Da)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new As),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Da),this.boundingSphere.expandByPoint(Da)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ac.copy(this.boundingSphere),ac.applyMatrix4(s),t.ray.intersectsSphere(ac)!==!1&&(su.copy(s).invert(),oc.copy(t.ray).applyMatrix4(su),!(this.boundingBox!==null&&oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,oc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new xe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===x0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;eu.fromBufferAttribute(s.attributes.skinIndex,t),nu.fromBufferAttribute(s.attributes.skinWeight,t),tu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=nu.getComponent(r);if(a!==0){const o=eu.getComponent(r);iu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(fp.copy(tu).applyMatrix4(iu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Hf extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}}class bs extends $e{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ze,h=Ze,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ru=new Kt,pp=new Kt;class $l{constructor(t=[],e=[]){this.uuid=$i(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:pp;ru.multiplyMatrices(o,e[r]),ru.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new $l(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new bs(e,t,t,Ln,Pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(Vt("Skeleton: No bone found with UUID:",r),a=new Hf),this.bones.push(a),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class ea extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ws=new Kt,au=new Kt,Ua=[],ou=new ri,mp=new Kt,Tr=new Ke,Ar=new As;class Ri extends Ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),ou.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(ou)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Ar.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),t.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),au.multiplyMatrices(n,Ws),Tr.matrixWorld=au,Tr.raycast(t,Ua);for(let a=0,o=Ua.length;a<o;a++){const c=Ua[a];c.instanceId=r,c.object=this,e.push(c)}Ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bs(new Float32Array(s*this.count),s,this.count,_o,Pn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const cc=new L,gp=new L,xp=new Yt;class ls{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=cc.subVectors(n,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xp.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const is=new As,vp=new gt(.5,.5),Na=new L;class Kl{constructor(t=new ls,e=new ls,n=new ls,s=new ls,r=new ls,a=new ls){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],M=r[9],g=r[10],m=r[11],v=r[12],x=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-a,d-h,m-p,w-v).normalize(),s[1].setComponents(l+a,d+h,m+p,w+v).normalize(),s[2].setComponents(l+o,d+f,m+M,w+x).normalize(),s[3].setComponents(l-o,d-f,m-M,w-x).normalize(),n)s[4].setComponents(c,u,g,_).normalize(),s[5].setComponents(l-c,d-u,m-g,w-_).normalize();else if(s[4].setComponents(l-c,d-u,m-g,w-_).normalize(),e===ti)s[5].setComponents(l+c,d+u,m+g,w+_).normalize();else if(e===Jr)s[5].setComponents(c,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);const e=vp.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wf extends $e{constructor(t=[],e=ys,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _p extends $e{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class na extends $e{constructor(t,e,n=ii,s,r,a,o=Ze,c=Ze,l,h=Ci,f=1){if(h!==Ci&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mp extends na{constructor(t,e=ii,n=ys,s,r,a=Ze,o=Ze,c,l=Ci){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Xf extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class si extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function p(M,g,m,v,x,_,w,E,R,y,b){const N=_/R,A=w/y,I=_/2,D=w/2,U=E/2,B=R+1,z=y+1;let V=0,Q=0;const K=new L;for(let ot=0;ot<z;ot++){const st=ot*A-D;for(let rt=0;rt<B;rt++){const ct=rt*N-I;K[M]=ct*v,K[g]=st*x,K[m]=U,l.push(K.x,K.y,K.z),K[M]=0,K[g]=0,K[m]=E>0?1:-1,h.push(K.x,K.y,K.z),f.push(rt/R),f.push(1-ot/y),V+=1}}for(let ot=0;ot<y;ot++)for(let st=0;st<R;st++){const rt=u+st+B*ot,ct=u+st+B*(ot+1),Wt=u+(st+1)+B*(ot+1),bt=u+(st+1)+B*ot;c.push(rt,ct,bt),c.push(ct,Wt,bt),Q+=6}o.addGroup(d,Q,b),d+=Q,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Jl extends Xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new L,h=new gt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gn extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let p=0;const M=[],g=n/2;let m=0;v(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function v(){const _=new L,w=new L;let E=0;const R=(e-t)/n;for(let y=0;y<=r;y++){const b=[],N=y/r,A=N*(e-t)+t;for(let I=0;I<=s;I++){const D=I/s,U=D*c+o,B=Math.sin(U),z=Math.cos(U);w.x=A*B,w.y=-N*n+g,w.z=A*z,f.push(w.x,w.y,w.z),_.set(B,R,z).normalize(),u.push(_.x,_.y,_.z),d.push(D,1-N),b.push(p++)}M.push(b)}for(let y=0;y<s;y++)for(let b=0;b<r;b++){const N=M[b][y],A=M[b+1][y],I=M[b+1][y+1],D=M[b][y+1];(t>0||b!==0)&&(h.push(N,A,D),E+=3),(e>0||b!==r-1)&&(h.push(A,I,D),E+=3)}l.addGroup(m,E,0),m+=E}function x(_){const w=p,E=new gt,R=new L;let y=0;const b=_===!0?t:e,N=_===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*N,0),u.push(0,N,0),d.push(.5,.5),p++;const A=p;for(let I=0;I<=s;I++){const U=I/s*c+o,B=Math.cos(U),z=Math.sin(U);R.x=b*z,R.y=g*N,R.z=b*B,f.push(R.x,R.y,R.z),u.push(0,N,0),E.x=B*.5+.5,E.y=z*.5*N+.5,d.push(E.x,E.y),p++}for(let I=0;I<s;I++){const D=w+I,U=A+I;_===!0?h.push(U,U+1,D):h.push(U+1,U,D),y+=3}l.addGroup(m,y,_===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ha extends Xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const x=new L,_=new L,w=new L;for(let E=0;E<e.length;E+=3)d(e[E+0],x),d(e[E+1],_),d(e[E+2],w),c(x,_,w,v)}function c(v,x,_,w){const E=w+1,R=[];for(let y=0;y<=E;y++){R[y]=[];const b=v.clone().lerp(_,y/E),N=x.clone().lerp(_,y/E),A=E-y;for(let I=0;I<=A;I++)I===0&&y===E?R[y][I]=b:R[y][I]=b.clone().lerp(N,I/A)}for(let y=0;y<E;y++)for(let b=0;b<2*(E-y)-1;b++){const N=Math.floor(b/2);b%2===0?(u(R[y][N+1]),u(R[y+1][N]),u(R[y][N])):(u(R[y][N+1]),u(R[y+1][N+1]),u(R[y+1][N]))}}function l(v){const x=new L;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(v),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const v=new L;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const _=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(_,1-w)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){const x=a[v+0],_=a[v+2],w=a[v+4],E=Math.max(x,_,w),R=Math.min(x,_,w);E>.9&&R<.1&&(x<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,x){const _=v*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function p(){const v=new L,x=new L,_=new L,w=new L,E=new gt,R=new gt,y=new gt;for(let b=0,N=0;b<r.length;b+=9,N+=6){v.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),E.set(a[N+0],a[N+1]),R.set(a[N+2],a[N+3]),y.set(a[N+4],a[N+5]),w.copy(v).add(x).add(_).divideScalar(3);const A=g(w);M(E,N+0,v,A),M(R,N+2,x,A),M(y,N+4,_,A)}}function M(v,x,_,w){w<0&&v.x===1&&(a[x]=v.x-1),_.x===0&&_.z===0&&(a[x]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ha(t.vertices,t.indices,t.radius,t.detail)}}class Xr extends ha{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xr(t.radius,t.detail)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new gt:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],a=[],o=new L,c=new Kt;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ql extends ai{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yp extends Ql{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function th(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Fa=new L,lc=new th,hc=new th,uc=new th;class Sp extends ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Fa.subVectors(s[0],s[1]).add(s[0]),l=Fa);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);M<1e-4&&(M=1),p<1e-4&&(p=M),g<1e-4&&(g=M),lc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,M,g),hc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,M,g),uc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,M,g)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),hc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),uc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(lc.calc(c),hc.calc(c),uc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cu(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function bp(i,t){const e=1-i;return e*e*t}function wp(i,t){return 2*(1-i)*i*t}function Ep(i,t){return i*i*t}function qr(i,t,e,n){return bp(i,t)+wp(i,e)+Ep(i,n)}function Tp(i,t){const e=1-i;return e*e*e*t}function Ap(i,t){const e=1-i;return 3*e*e*i*t}function Cp(i,t){return 3*(1-i)*i*i*t}function Rp(i,t){return i*i*i*t}function Yr(i,t,e,n,s){return Tp(i,t)+Ap(i,e)+Cp(i,n)+Rp(i,s)}class qf extends ai{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pp extends ai{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y),Yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yf extends ai{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lp extends ai{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jf extends ai{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qr(t,s.x,r.x,a.x),qr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ip extends ai{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qr(t,s.x,r.x,a.x),qr(t,s.y,r.y,a.y),qr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zf extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(cu(o,c.x,l.x,h.x,f.x),cu(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var _l=Object.freeze({__proto__:null,ArcCurve:yp,CatmullRomCurve3:Sp,CubicBezierCurve:qf,CubicBezierCurve3:Pp,EllipseCurve:Ql,LineCurve:Yf,LineCurve3:Lp,QuadraticBezierCurve:jf,QuadraticBezierCurve3:Ip,SplineCurve:Zf});class Dp extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new _l[s.type]().fromJSON(s))}return this}}class lu extends Dp{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yf(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new jf(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new qf(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new Ql(t,e,n,s,r,a,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class $f extends lu{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new lu().fromJSON(s))}return this}}function Up(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Kf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=kp(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,f=c;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return ia(r,a,e,o,c,l,0),a}function Kf(i,t,e,n,s){let r;if(s===$p(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hu(a/n|0,i[a],i[a+1],r);return r&&gr(r,r.next)&&(ra(r),r=r.next),r}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||Se(e.prev,e,e.next)===0)){if(ra(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ia(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Wp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Fp(i,n,s,r):Np(i)){t.push(c.i,i.i,l.i),ra(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Op(ws(i),t),ia(i,t,e,n,s,r,2)):a===2&&Bp(i,t,e,n,s,r):ia(ws(i),t,e,n,s,r,1);break}}}function Np(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Br(s,o,r,c,a,l,p.x,p.y)&&Se(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Fp(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Se(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,c,l),p=Math.min(h,f,u),M=Math.max(o,c,l),g=Math.max(h,f,u),m=Ml(d,p,t,e,n),v=Ml(M,g,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=m&&_&&_.z<=v;){if(x.x>=d&&x.x<=M&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Br(o,h,c,f,l,u,x.x,x.y)&&Se(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=M&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Br(o,h,c,f,l,u,_.x,_.y)&&Se(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=M&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Br(o,h,c,f,l,u,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=M&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Br(o,h,c,f,l,u,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Op(i,t){let e=i;do{const n=e.prev,s=e.next.next;!gr(n,s)&&Qf(n,e,e.next,s)&&sa(n,s)&&sa(s,n)&&(t.push(n.i,e.i,s.i),ra(e),ra(e.next),e=i=s),e=e.next}while(e!==i);return ws(e)}function Bp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yp(a,o)){let c=td(a,o);a=ws(a,a.next),c=ws(c,c.next),ia(a,t,e,n,s,r,0),ia(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function kp(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Kf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(qp(l))}s.sort(zp);for(let r=0;r<s.length;r++)e=Vp(s[r],e);return e}function zp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vp(i,t){const e=Gp(i,t);if(!e)return t;const n=td(e,i);return ws(n,n.next),ws(e,e.next)}function Gp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(gr(i,e))return e;do{if(gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Jf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);sa(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Hp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Hp(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function Wp(i,t,e,n){let s=i;do s.z===0&&(s.z=Ml(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xp(s)}function Xp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ml(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Jf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Br(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Jf(i,t,e,n,s,r,a,o)}function Yp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jp(i,t)&&(sa(i,t)&&sa(t,i)&&Zp(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||gr(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function Qf(i,t,e,n){const s=Ba(Se(i,t,e)),r=Ba(Se(i,t,n)),a=Ba(Se(e,n,i)),o=Ba(Se(e,n,t));return!!(s!==r&&a!==o||s===0&&Oa(i,e,t)||r===0&&Oa(i,n,t)||a===0&&Oa(e,i,n)||o===0&&Oa(e,t,n))}function Oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ba(i){return i>0?1:i<0?-1:0}function jp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sa(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Zp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function td(i,t){const e=yl(i.i,i.x,i.y),n=yl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hu(i,t,e,n){const s=yl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $p(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Kp{static triangulate(t,e,n=2){return Up(t,e,n)}}class sr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return sr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];uu(t),fu(n,t);let a=t.length;e.forEach(uu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,fu(n,e[c]);const o=Kp.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function uu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class eh extends Xe{constructor(t=new $f([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Jp;let x,_=!1,w,E,R,y;if(m){x=m.getSpacedPoints(h),_=!0,u=!1;const Z=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,Z),E=new L,R=new L,y=new L}u||(g=0,d=0,p=0,M=0);const b=o.extractPoints(l);let N=b.shape;const A=b.holes;if(!sr.isClockWise(N)){N=N.reverse();for(let Z=0,tt=A.length;Z<tt;Z++){const J=A[Z];sr.isClockWise(J)&&(A[Z]=J.reverse())}}function D(Z){const J=10000000000000001e-36;let ft=Z[0];for(let P=1;P<=Z.length;P++){const Pt=P%Z.length,_t=Z[Pt],Bt=_t.x-ft.x,lt=_t.y-ft.y,C=Bt*Bt+lt*lt,S=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(ft.x),Math.abs(ft.y)),F=J*S*S;if(C<=F){Z.splice(Pt,1),P--;continue}ft=_t}}D(N),A.forEach(D);const U=A.length,B=N;for(let Z=0;Z<U;Z++){const tt=A[Z];N=N.concat(tt)}function z(Z,tt,J){return tt||ie("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(tt,J)}const V=N.length;function Q(Z,tt,J){let ft,P,Pt;const _t=Z.x-tt.x,Bt=Z.y-tt.y,lt=J.x-Z.x,C=J.y-Z.y,S=_t*_t+Bt*Bt,F=_t*C-Bt*lt;if(Math.abs(F)>Number.EPSILON){const q=Math.sqrt(S),$=Math.sqrt(lt*lt+C*C),Y=tt.x-Bt/q,At=tt.y+_t/q,dt=J.x-C/$,Ft=J.y+lt/$,kt=((dt-Y)*C-(Ft-At)*lt)/(_t*C-Bt*lt);ft=Y+_t*kt-Z.x,P=At+Bt*kt-Z.y;const nt=ft*ft+P*P;if(nt<=2)return new gt(ft,P);Pt=Math.sqrt(nt/2)}else{let q=!1;_t>Number.EPSILON?lt>Number.EPSILON&&(q=!0):_t<-Number.EPSILON?lt<-Number.EPSILON&&(q=!0):Math.sign(Bt)===Math.sign(C)&&(q=!0),q?(ft=-Bt,P=_t,Pt=Math.sqrt(S)):(ft=_t,P=Bt,Pt=Math.sqrt(S/2))}return new gt(ft/Pt,P/Pt)}const K=[];for(let Z=0,tt=B.length,J=tt-1,ft=Z+1;Z<tt;Z++,J++,ft++)J===tt&&(J=0),ft===tt&&(ft=0),K[Z]=Q(B[Z],B[J],B[ft]);const ot=[];let st,rt=K.concat();for(let Z=0,tt=U;Z<tt;Z++){const J=A[Z];st=[];for(let ft=0,P=J.length,Pt=P-1,_t=ft+1;ft<P;ft++,Pt++,_t++)Pt===P&&(Pt=0),_t===P&&(_t=0),st[ft]=Q(J[ft],J[Pt],J[_t]);ot.push(st),rt=rt.concat(st)}let ct;if(g===0)ct=sr.triangulateShape(B,A);else{const Z=[],tt=[];for(let J=0;J<g;J++){const ft=J/g,P=d*Math.cos(ft*Math.PI/2),Pt=p*Math.sin(ft*Math.PI/2)+M;for(let _t=0,Bt=B.length;_t<Bt;_t++){const lt=z(B[_t],K[_t],Pt);mt(lt.x,lt.y,-P),ft===0&&Z.push(lt)}for(let _t=0,Bt=U;_t<Bt;_t++){const lt=A[_t];st=ot[_t];const C=[];for(let S=0,F=lt.length;S<F;S++){const q=z(lt[S],st[S],Pt);mt(q.x,q.y,-P),ft===0&&C.push(q)}ft===0&&tt.push(C)}}ct=sr.triangulateShape(Z,tt)}const Wt=ct.length,bt=p+M;for(let Z=0;Z<V;Z++){const tt=u?z(N[Z],rt[Z],bt):N[Z];_?(R.copy(w.normals[0]).multiplyScalar(tt.x),E.copy(w.binormals[0]).multiplyScalar(tt.y),y.copy(x[0]).add(R).add(E),mt(y.x,y.y,y.z)):mt(tt.x,tt.y,0)}for(let Z=1;Z<=h;Z++)for(let tt=0;tt<V;tt++){const J=u?z(N[tt],rt[tt],bt):N[tt];_?(R.copy(w.normals[Z]).multiplyScalar(J.x),E.copy(w.binormals[Z]).multiplyScalar(J.y),y.copy(x[Z]).add(R).add(E),mt(y.x,y.y,y.z)):mt(J.x,J.y,f/h*Z)}for(let Z=g-1;Z>=0;Z--){const tt=Z/g,J=d*Math.cos(tt*Math.PI/2),ft=p*Math.sin(tt*Math.PI/2)+M;for(let P=0,Pt=B.length;P<Pt;P++){const _t=z(B[P],K[P],ft);mt(_t.x,_t.y,f+J)}for(let P=0,Pt=A.length;P<Pt;P++){const _t=A[P];st=ot[P];for(let Bt=0,lt=_t.length;Bt<lt;Bt++){const C=z(_t[Bt],st[Bt],ft);_?mt(C.x,C.y+x[h-1].y,x[h-1].x+J):mt(C.x,C.y,f+J)}}}W(),et();function W(){const Z=s.length/3;if(u){let tt=0,J=V*tt;for(let ft=0;ft<Wt;ft++){const P=ct[ft];xt(P[2]+J,P[1]+J,P[0]+J)}tt=h+g*2,J=V*tt;for(let ft=0;ft<Wt;ft++){const P=ct[ft];xt(P[0]+J,P[1]+J,P[2]+J)}}else{for(let tt=0;tt<Wt;tt++){const J=ct[tt];xt(J[2],J[1],J[0])}for(let tt=0;tt<Wt;tt++){const J=ct[tt];xt(J[0]+V*h,J[1]+V*h,J[2]+V*h)}}n.addGroup(Z,s.length/3-Z,0)}function et(){const Z=s.length/3;let tt=0;it(B,tt),tt+=B.length;for(let J=0,ft=A.length;J<ft;J++){const P=A[J];it(P,tt),tt+=P.length}n.addGroup(Z,s.length/3-Z,1)}function it(Z,tt){let J=Z.length;for(;--J>=0;){const ft=J;let P=J-1;P<0&&(P=Z.length-1);for(let Pt=0,_t=h+g*2;Pt<_t;Pt++){const Bt=V*Pt,lt=V*(Pt+1),C=tt+ft+Bt,S=tt+P+Bt,F=tt+P+lt,q=tt+ft+lt;St(C,S,F,q)}}}function mt(Z,tt,J){c.push(Z),c.push(tt),c.push(J)}function xt(Z,tt,J){ee(Z),ee(tt),ee(J);const ft=s.length/3,P=v.generateTopUV(n,s,ft-3,ft-2,ft-1);Ut(P[0]),Ut(P[1]),Ut(P[2])}function St(Z,tt,J,ft){ee(Z),ee(tt),ee(ft),ee(tt),ee(J),ee(ft);const P=s.length/3,Pt=v.generateSideWallUV(n,s,P-6,P-3,P-2,P-1);Ut(Pt[0]),Ut(Pt[1]),Ut(Pt[3]),Ut(Pt[1]),Ut(Pt[2]),Ut(Pt[3])}function ee(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Ut(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _l[s.type]().fromJSON(s)),new eh(n,t.options)}}const Jp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,c),new gt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],M=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new gt(a,1-c),new gt(l,1-f),new gt(u,1-p),new gt(M,1-m)]:[new gt(o,1-c),new gt(h,1-f),new gt(d,1-p),new gt(g,1-m)]}};function Qp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Es extends ha{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Es(t.radius,t.detail)}}class nh extends ha{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nh(t.radius,t.detail)}}class He extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],p=[],M=[],g=[];for(let m=0;m<h;m++){const v=m*u-a;for(let x=0;x<l;x++){const _=x*f-r;p.push(_,-v,0),M.push(0,0,1),g.push(x/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){const x=v+l*m,_=v+l*(m+1),w=v+1+l*(m+1),E=v+1+l*m;d.push(x,_,E),d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(M,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.widthSegments,t.heightSegments)}}function xr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){const t={};for(let e=0;e<i.length;e++){const n=xr(i[e]);for(const s in n)t[s]=n[s]}return t}function tm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ed(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const em={clone:xr,merge:ln};var nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends Cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class sm extends Wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class rm extends Cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class am extends Cs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ht(16777215),this.specular=new Ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=xo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ti extends Cs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=xo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class om extends Cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cm extends Cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const fc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(du(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!du(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function du(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class lm{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){const d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const hm=new lm;class ih{constructor(t){this.manager=t!==void 0?t:hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}ih.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xs=new WeakMap;class um extends ih{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=fc.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Xs.get(a);f===void 0&&(f=[],Xs.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=Qr("img");function c(){h(),e&&e(this);const f=Xs.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}Xs.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),fc.remove(`image:${t}`);const u=Xs.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onError&&p.onError(f)}Xs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fc.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class fm extends ih{constructor(t){super(t)}load(t,e,n,s){const r=new $e,a=new um(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class nd extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class dm extends nd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const dc=new Kt,pu=new L,mu=new L;class pm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kl,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(pu),mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mu),e.updateMatrixWorld(),dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Jr||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ka=new L,za=new rn,qn=new L;class id extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ka,za,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,za,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(ka,za,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,za,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new L,gu=new gt,xu=new gt;class An extends id{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,gu,xu),e.subVectors(xu,gu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class sh extends id{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mm extends pm{constructor(){super(new sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vu extends nd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new mm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const qs=-90,Ys=1;class gm extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(qs,Ys,t,e);s.layers=this.layers,this.add(s);const r=new An(qs,Ys,t,e);r.layers=this.layers,this.add(r);const a=new An(qs,Ys,t,e);a.layers=this.layers,this.add(a);const o=new An(qs,Ys,t,e);o.layers=this.layers,this.add(o);const c=new An(qs,Ys,t,e);c.layers=this.layers,this.add(c);const l=new An(qs,Ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class xm extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function _u(i,t,e,n){const s=vm(n);switch(e){case Nf:return i*t;case _o:return i*t/s.components*s.byteLength;case Vl:return i*t/s.components*s.byteLength;case pr:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case Ff:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Hl:return i*t*4/s.components*s.byteLength;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Vc:case Hc:return Math.max(i,8)*Math.max(t,8)/2;case Xc:case qc:case jc:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yc:case $c:case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fl:case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vm(i){switch(i){case bn:case Lf:return{byteLength:1,components:1};case $r:case If:case Ai:return{byteLength:2,components:1};case kl:case zl:return{byteLength:2,components:4};case ii:case Bl:case Pn:return{byteLength:4,components:1};case Df:case Uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ol}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ol);function sd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _m(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){const p=f[u],M=f[d];M.start<=p.start+p.count+1?p.count=Math.max(p.count,M.start+M.count-p.start):(++u,f[u]=M)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){const M=f[d];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tm=`#ifdef USE_AOMAP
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
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cm=`#ifdef USE_BATCHING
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
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dm=`#ifdef USE_IRIDESCENCE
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
#endif`,Um=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,Wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xm=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,og=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ug=`uniform bool receiveShadow;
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
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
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
#endif`,vg=`uniform sampler2D dfgLUT;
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
}`,_g=`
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rg=`#if defined( USE_POINTS_UV )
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
#endif`,Pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s1=`float getShadowMask() {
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
}`,r1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M1=`uniform sampler2D t2D;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,T1=`#if DEPTH_PACKING == 3200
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
}`,A1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,I1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,U1=`uniform vec3 diffuse;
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
}`,N1=`#define LAMBERT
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
}`,F1=`#define LAMBERT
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
}`,O1=`#define MATCAP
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
}`,B1=`#define MATCAP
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
}`,k1=`#define NORMAL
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
}`,z1=`#define NORMAL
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
}`,V1=`#define PHONG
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
}`,G1=`#define PHONG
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
}`,H1=`#define STANDARD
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
}`,W1=`#define STANDARD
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
}`,X1=`#define TOON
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
}`,q1=`#define TOON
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
}`,Y1=`uniform float size;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,$1=`uniform vec3 color;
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
}`,K1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Mm,alphahash_pars_fragment:ym,alphamap_fragment:Sm,alphamap_pars_fragment:bm,alphatest_fragment:wm,alphatest_pars_fragment:Em,aomap_fragment:Tm,aomap_pars_fragment:Am,batching_pars_vertex:Cm,batching_vertex:Rm,begin_vertex:Pm,beginnormal_vertex:Lm,bsdfs:Im,iridescence_fragment:Dm,bumpmap_pars_fragment:Um,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Om,clipping_planes_vertex:Bm,color_fragment:km,color_pars_fragment:zm,color_pars_vertex:Vm,color_vertex:Gm,common:Hm,cube_uv_reflection_fragment:Wm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:qm,displacementmap_vertex:Ym,emissivemap_fragment:jm,emissivemap_pars_fragment:Zm,colorspace_fragment:$m,colorspace_pars_fragment:Km,envmap_fragment:Jm,envmap_common_pars_fragment:Qm,envmap_pars_fragment:tg,envmap_pars_vertex:eg,envmap_physical_pars_fragment:fg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:ag,gradientmap_pars_fragment:og,lightmap_pars_fragment:cg,lights_lambert_fragment:lg,lights_lambert_pars_fragment:hg,lights_pars_begin:ug,lights_toon_fragment:dg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:xg,lights_physical_pars_fragment:vg,lights_fragment_begin:_g,lights_fragment_maps:Mg,lights_fragment_end:yg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Eg,map_fragment:Tg,map_pars_fragment:Ag,map_particle_fragment:Cg,map_particle_pars_fragment:Rg,metalnessmap_fragment:Pg,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Ig,morphcolor_vertex:Dg,morphnormal_vertex:Ug,morphtarget_pars_vertex:Ng,morphtarget_vertex:Fg,normal_fragment_begin:Og,normal_fragment_maps:Bg,normal_pars_fragment:kg,normal_pars_vertex:zg,normal_vertex:Vg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:qg,opaque_fragment:Yg,packing:jg,premultiplied_alpha_fragment:Zg,project_vertex:$g,dithering_fragment:Kg,dithering_pars_fragment:Jg,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:t1,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:n1,shadowmap_vertex:i1,shadowmask_pars_fragment:s1,skinbase_vertex:r1,skinning_pars_vertex:a1,skinning_vertex:o1,skinnormal_vertex:c1,specularmap_fragment:l1,specularmap_pars_fragment:h1,tonemapping_fragment:u1,tonemapping_pars_fragment:f1,transmission_fragment:d1,transmission_pars_fragment:p1,uv_pars_fragment:m1,uv_pars_vertex:g1,uv_vertex:x1,worldpos_vertex:v1,background_vert:_1,background_frag:M1,backgroundCube_vert:y1,backgroundCube_frag:S1,cube_vert:b1,cube_frag:w1,depth_vert:E1,depth_frag:T1,distance_vert:A1,distance_frag:C1,equirect_vert:R1,equirect_frag:P1,linedashed_vert:L1,linedashed_frag:I1,meshbasic_vert:D1,meshbasic_frag:U1,meshlambert_vert:N1,meshlambert_frag:F1,meshmatcap_vert:O1,meshmatcap_frag:B1,meshnormal_vert:k1,meshnormal_frag:z1,meshphong_vert:V1,meshphong_frag:G1,meshphysical_vert:H1,meshphysical_frag:W1,meshtoon_vert:X1,meshtoon_frag:q1,points_vert:Y1,points_frag:j1,shadow_vert:Z1,shadow_frag:$1,sprite_vert:K1,sprite_frag:J1},vt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},$n={basic:{uniforms:ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:ln([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:ln([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:ln([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:ln([vt.points,vt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:ln([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:ln([vt.common,vt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:ln([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:ln([vt.sprite,vt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:ln([vt.common,vt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:ln([vt.lights,vt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};$n.physical={uniforms:ln([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Va={r:0,b:0,g:0},ss=new Nn,Q1=new Kt;function tx(i,t,e,n,s,r){const a=new Ht(0);let o=s===!0?0:1,c,l,h=null,f=0,u=null;function d(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){const _=v.backgroundBlurriness>0;x=t.get(x,_)}return x}function p(v){let x=!1;const _=d(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(v,x){const _=d(x);_&&(_.isCubeTexture||_.mapping===vo)?(l===void 0&&(l=new Ke(new si(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:xr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),ss.copy(x.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(ss)),l.material.toneMapped=se.getTransfer(_.colorSpace)!==he,(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ke(new He(2,2),new Wn({name:"BackgroundMaterial",uniforms:xr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=se.getTransfer(_.colorSpace)!==he,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,x){v.getRGB(Va,ed(i)),e.buffers.color.setClear(Va.r,Va.g,Va.b,x,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),o=x,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:M,dispose:m}}function ex(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(A,I,D,U,B){let z=!1;const V=f(A,U,D,I);r!==V&&(r=V,l(r.object)),z=d(A,U,D,B),z&&p(A,U,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(A,I,D,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,I,D,U){const B=U.wireframe===!0;let z=n[I.id];z===void 0&&(z={},n[I.id]=z);const V=A.isInstancedMesh===!0?A.id:0;let Q=z[V];Q===void 0&&(Q={},z[V]=Q);let K=Q[D.id];K===void 0&&(K={},Q[D.id]=K);let ot=K[B];return ot===void 0&&(ot=u(c()),K[B]=ot),ot}function u(A){const I=[],D=[],U=[];for(let B=0;B<e;B++)I[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:U,object:A,attributes:{},index:null}}function d(A,I,D,U){const B=r.attributes,z=I.attributes;let V=0;const Q=D.getAttributes();for(const K in Q)if(Q[K].location>=0){const st=B[K];let rt=z[K];if(rt===void 0&&(K==="instanceMatrix"&&A.instanceMatrix&&(rt=A.instanceMatrix),K==="instanceColor"&&A.instanceColor&&(rt=A.instanceColor)),st===void 0||st.attribute!==rt||rt&&st.data!==rt.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function p(A,I,D,U){const B={},z=I.attributes;let V=0;const Q=D.getAttributes();for(const K in Q)if(Q[K].location>=0){let st=z[K];st===void 0&&(K==="instanceMatrix"&&A.instanceMatrix&&(st=A.instanceMatrix),K==="instanceColor"&&A.instanceColor&&(st=A.instanceColor));const rt={};rt.attribute=st,st&&st.data&&(rt.data=st.data),B[K]=rt,V++}r.attributes=B,r.attributesNum=V,r.index=U}function M(){const A=r.newAttributes;for(let I=0,D=A.length;I<D;I++)A[I]=0}function g(A){m(A,0)}function m(A,I){const D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[A]=1,U[A]===0&&(i.enableVertexAttribArray(A),U[A]=1),B[A]!==I&&(i.vertexAttribDivisor(A,I),B[A]=I)}function v(){const A=r.newAttributes,I=r.enabledAttributes;for(let D=0,U=I.length;D<U;D++)I[D]!==A[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function x(A,I,D,U,B,z,V){V===!0?i.vertexAttribIPointer(A,I,D,B,z):i.vertexAttribPointer(A,I,D,U,B,z)}function _(A,I,D,U){M();const B=U.attributes,z=D.getAttributes(),V=I.defaultAttributeValues;for(const Q in z){const K=z[Q];if(K.location>=0){let ot=B[Q];if(ot===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(ot=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(ot=A.instanceColor)),ot!==void 0){const st=ot.normalized,rt=ot.itemSize,ct=t.get(ot);if(ct===void 0)continue;const Wt=ct.buffer,bt=ct.type,W=ct.bytesPerElement,et=bt===i.INT||bt===i.UNSIGNED_INT||ot.gpuType===Bl;if(ot.isInterleavedBufferAttribute){const it=ot.data,mt=it.stride,xt=ot.offset;if(it.isInstancedInterleavedBuffer){for(let St=0;St<K.locationSize;St++)m(K.location+St,it.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let St=0;St<K.locationSize;St++)g(K.location+St);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let St=0;St<K.locationSize;St++)x(K.location+St,rt/K.locationSize,bt,st,mt*W,(xt+rt/K.locationSize*St)*W,et)}else{if(ot.isInstancedBufferAttribute){for(let it=0;it<K.locationSize;it++)m(K.location+it,ot.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let it=0;it<K.locationSize;it++)g(K.location+it);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let it=0;it<K.locationSize;it++)x(K.location+it,rt/K.locationSize,bt,st,rt*W,rt/K.locationSize*it*W,et)}}else if(V!==void 0){const st=V[Q];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(K.location,st);break;case 3:i.vertexAttrib3fv(K.location,st);break;case 4:i.vertexAttrib4fv(K.location,st);break;default:i.vertexAttrib1fv(K.location,st)}}}}v()}function w(){b();for(const A in n){const I=n[A];for(const D in I){const U=I[D];for(const B in U){const z=U[B];for(const V in z)h(z[V].object),delete z[V];delete U[B]}}delete n[A]}}function E(A){if(n[A.id]===void 0)return;const I=n[A.id];for(const D in I){const U=I[D];for(const B in U){const z=U[B];for(const V in z)h(z[V].object),delete z[V];delete U[B]}}delete n[A.id]}function R(A){for(const I in n){const D=n[I];for(const U in D){const B=D[U];if(B[A.id]===void 0)continue;const z=B[A.id];for(const V in z)h(z[V].object),delete z[V];delete B[A.id]}}}function y(A){for(const I in n){const D=n[I],U=A.isInstancedMesh===!0?A.id:0,B=D[U];if(B!==void 0){for(const z in B){const V=B[z];for(const Q in V)h(V[Q].object),delete V[Q];delete B[z]}delete D[U],Object.keys(D).length===0&&delete n[I]}}}function b(){N(),a=!0,r!==s&&(r=s,l(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:g,disableUnusedAttributes:v}}function nx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let p=0;for(let M=0;M<f;M++)p+=h[M]*u[M];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ix(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const y=R===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Pn&&!y)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Vt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,maxSamples:w,samples:E}}function sx(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ls,o=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{const v=r?0:n,x=v*4;let _=m.clippingState||null;c.value=_,_=h(p,u,x,d);for(let w=0;w!==x;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){const M=f!==null?f.length:0;let g=null;if(M!==0){if(g=c.value,p!==!0||g===null){const m=d+M*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=d;x!==M;++x,_+=4)a.copy(f[x]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}const Xi=4,Mu=[.125,.215,.35,.446,.526,.582],fs=20,rx=256,Cr=new sh,yu=new Ht;let pc=null,mc=0,gc=0,xc=!1;const ax=new L;class Su{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=ax}=r;pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=xc,t.scissorTest=!1,js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:Ai,format:Ln,colorSpace:mr,depthBuffer:!1},s=bu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ox(r)),this._blurMaterial=lx(r,t,e),this._ggxMaterial=cx(r,t,e)}return s}_compileMaterial(t){const e=new Ke(new Xe,t);this._renderer.compile(e,Cr)}_sceneToCubeUV(t,e,n,s,r){const c=new An(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(yu),f.toneMapping=ei,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ke(new si,new je({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,g=M.material;let m=!1;const v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,m=!0):(g.color.copy(yu),m=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const w=this._cubeSize;js(s,_*w,x>2?w:0,w,w),f.setRenderTarget(s),m&&f.render(M,c),f.render(t,c)}f.toneMapping=d,f.autoClear=u,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ys||t.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;js(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Cr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=0+l*1.25,d=f*u,{_lodMax:p}=this,M=this._sizeLods[n],g=3*M*(n>p-Xi?n-p+Xi:0),m=4*(this._cubeSize-M);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=p-e,js(r,g,m,3*M,2*M),s.setRenderTarget(r),s.render(o,Cr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,js(t,g,m,3*M,2*M),s.setRenderTarget(t),s.render(o,Cr)}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ie("blur direction must be either latitudinal or longitudinal!");const h=3,f=this._lodMeshes[s];f.material=l;const u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*fs-1),M=r/p,g=isFinite(r)?1+Math.floor(h*M):fs;g>fs&&Vt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fs}`);const m=[];let v=0;for(let R=0;R<fs;++R){const y=R/M,b=Math.exp(-y*y/2);m.push(b),R===0?v+=b:R<g&&(v+=2*b)}for(let R=0;R<m.length;R++)m[R]=m[R]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;const _=this._sizeLods[s],w=3*_*(s>x-Xi?s-x+Xi:0),E=4*(this._cubeSize-_);js(e,w,E,3*_,2*_),c.setRenderTarget(e),c.render(f,Cr)}}function ox(i){const t=[],e=[],n=[];let s=i;const r=i-Xi+1+Mu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Xi?c=Mu[a-i+Xi-1]:a===0&&(c=0),e.push(c);const l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,M=3,g=2,m=1,v=new Float32Array(M*p*d),x=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let E=0;E<d;E++){const R=E%3*2/3-1,y=E>2?0:-1,b=[R,y,0,R+2/3,y,0,R+2/3,y+1,0,R,y,0,R+2/3,y+1,0,R,y+1,0];v.set(b,M*p*E),x.set(u,g*p*E);const N=[E,E,E,E,E,E];_.set(N,m*p*E)}const w=new Xe;w.setAttribute("position",new We(v,M)),w.setAttribute("uv",new We(x,g)),w.setAttribute("faceIndex",new We(_,m)),n.push(new Ke(w,null)),s>Xi&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function bu(i,t,e){const n=new ni(i,t,e);return n.texture.mapping=vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function js(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cx(i,t,e){return new Wn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:yo(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function lx(i,t,e){const n=new Float32Array(fs),s=new L(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yo(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function wu(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yo(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Eu(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function yo(){return`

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
	`}class rd extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:wi});r.uniforms.tEquirect.value=e;const a=new Ke(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=Oe),new gm(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}function hx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Fo||d===Oo)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const M=new rd(p.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",l),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const d=u.mapping,p=d===Fo||d===Oo,M=d===ys||d===dr;if(p||M){let g=e.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Su(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const v=u.image;return p&&v&&v.height>0||M&&v&&c(v)?(n===null&&(n=new Su(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Fo?u.mapping=ys:d===Oo&&(u.mapping=dr),u}function c(u){let d=0;const p=6;for(let M=0;M<p;M++)u[M]!==void 0&&d++;return d===p}function l(u){const d=u.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ux(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&fo("WebGLRenderer: "+n+" extension not supported."),s}}}function fx(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function l(f){const u=[],d=f.index,p=f.attributes.position;let M=0;if(p===void 0)return;if(d!==null){const v=d.array;M=d.version;for(let x=0,_=v.length;x<_;x+=3){const w=v[x+0],E=v[x+1],R=v[x+2];u.push(w,E,E,R,R,w)}}else{const v=p.array;M=p.version;for(let x=0,_=v.length/3-1;x<_;x+=3){const w=x+0,E=x+1,R=x+2;u.push(w,E,E,R,R,w)}}const g=new(p.count>=65535?Vf:Zl)(u,1);g.version=M;const m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function dx(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function f(u,d,p,M){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/a,d[m],M[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,M,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*M[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function px(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mx(i,t,e){const n=new WeakMap,s=new xe;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),p===!0&&(x=2),M===!0&&(x=3);let _=o.attributes.position.count*x,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const E=new Float32Array(_*w*4*f),R=new Bf(E,_,w,f);R.type=Pn,R.needsUpdate=!0;const y=x*4;for(let N=0;N<f;N++){const A=g[N],I=m[N],D=v[N],U=_*w*4*N;for(let B=0;B<A.count;B++){const z=B*y;d===!0&&(s.fromBufferAttribute(A,B),E[U+z+0]=s.x,E[U+z+1]=s.y,E[U+z+2]=s.z,E[U+z+3]=0),p===!0&&(s.fromBufferAttribute(I,B),E[U+z+4]=s.x,E[U+z+5]=s.y,E[U+z+6]=s.z,E[U+z+7]=0),M===!0&&(s.fromBufferAttribute(D,B),E[U+z+8]=s.x,E[U+z+9]=s.y,E[U+z+10]=s.z,E[U+z+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new gt(_,w)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];const p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function gx(i,t,e,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const xx={[bf]:"LINEAR_TONE_MAPPING",[wf]:"REINHARD_TONE_MAPPING",[Ef]:"CINEON_TONE_MAPPING",[Tf]:"ACES_FILMIC_TONE_MAPPING",[Cf]:"AGX_TONE_MAPPING",[Rf]:"NEUTRAL_TONE_MAPPING",[Af]:"CUSTOM_TONE_MAPPING"};function vx(i,t,e,n,s){const r=new ni(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),a=new ni(t,e,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),o=new Xe;o.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new re([0,2,0,0,2,0],2));const c=new sm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Ke(o,c),h=new sh(-1,1,1,-1,0,1);let f=null,u=null,d=!1,p,M=null,g=[],m=!1;this.setSize=function(v,x){r.setSize(v,x),a.setSize(v,x);for(let _=0;_<g.length;_++){const w=g[_];w.setSize&&w.setSize(v,x)}},this.setEffects=function(v){g=v,m=g.length>0&&g[0].isRenderPass===!0;const x=r.width,_=r.height;for(let w=0;w<g.length;w++){const E=g[w];E.setSize&&E.setSize(x,_)}},this.begin=function(v,x){if(d||v.toneMapping===ei&&g.length===0)return!1;if(M=x,x!==null){const _=x.width,w=x.height;(r.width!==_||r.height!==w)&&this.setSize(_,w)}return m===!1&&v.setRenderTarget(r),p=v.toneMapping,v.toneMapping=ei,!0},this.hasRenderPass=function(){return m},this.end=function(v,x){v.toneMapping=p,d=!0;let _=r,w=a;for(let E=0;E<g.length;E++){const R=g[E];if(R.enabled!==!1&&(R.render(v,w,_,x),R.needsSwap!==!1)){const y=_;_=w,w=y}}if(f!==v.outputColorSpace||u!==v.toneMapping){f=v.outputColorSpace,u=v.toneMapping,c.defines={},se.getTransfer(f)===he&&(c.defines.SRGB_TRANSFER="");const E=xx[u];E&&(c.defines[E]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(M),v.render(l,h),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),c.dispose()}}const ad=new $e,Sl=new na(1,1),od=new Bf,cd=new J0,ld=new Wf,Tu=[],Au=[],Cu=new Float32Array(16),Ru=new Float32Array(9),Pu=new Float32Array(4);function Mr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function So(i,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _x(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function Sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function bx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;Pu.set(n),i.uniformMatrix2fv(this.addr,!1,Pu),ke(e,n)}}function wx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;Ru.set(n),i.uniformMatrix3fv(this.addr,!1,Ru),ke(e,n)}}function Ex(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;Cu.set(n),i.uniformMatrix4fv(this.addr,!1,Cu),ke(e,n)}}function Tx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ax(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function Cx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Rx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Px(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function Ix(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Dx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function Ux(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sl.compareFunction=e.isReversedDepthBuffer()?Xl:Wl,r=Sl):r=ad,e.setTexture2D(t||r,s)}function Nx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cd,s)}function Fx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ld,s)}function Ox(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||od,s)}function Bx(i){switch(i){case 5126:return _x;case 35664:return Mx;case 35665:return yx;case 35666:return Sx;case 35674:return bx;case 35675:return wx;case 35676:return Ex;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Cx;case 35669:case 35673:return Rx;case 5125:return Px;case 36294:return Lx;case 36295:return Ix;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}function kx(i,t){i.uniform1fv(this.addr,t)}function zx(i,t){const e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function Vx(i,t){const e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function Gx(i,t){const e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function Hx(i,t){const e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wx(i,t){const e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xx(i,t){const e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qx(i,t){i.uniform1iv(this.addr,t)}function Yx(i,t){i.uniform2iv(this.addr,t)}function jx(i,t){i.uniform3iv(this.addr,t)}function Zx(i,t){i.uniform4iv(this.addr,t)}function $x(i,t){i.uniform1uiv(this.addr,t)}function Kx(i,t){i.uniform2uiv(this.addr,t)}function Jx(i,t){i.uniform3uiv(this.addr,t)}function Qx(i,t){i.uniform4uiv(this.addr,t)}function tv(i,t,e){const n=this.cache,s=t.length,r=So(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sl:a=ad;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ev(i,t,e){const n=this.cache,s=t.length,r=So(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cd,r[a])}function nv(i,t,e){const n=this.cache,s=t.length,r=So(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ld,r[a])}function iv(i,t,e){const n=this.cache,s=t.length,r=So(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||od,r[a])}function sv(i){switch(i){case 5126:return kx;case 35664:return zx;case 35665:return Vx;case 35666:return Gx;case 35674:return Hx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return jx;case 35669:case 35673:return Zx;case 5125:return $x;case 36294:return Kx;case 36295:return Jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}class rv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}}class av{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}}class ov{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const vc=/(\w+)(\])?(\[|\.)?/g;function Lu(i,t){i.seq.push(t),i.map[t.id]=t}function cv(i,t,e){const n=i.name,s=n.length;for(vc.lastIndex=0;;){const r=vc.exec(n),a=vc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Lu(e,l===void 0?new rv(o,i,t):new av(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ov(o),Lu(e,f)),e=f}}}class to{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);cv(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Iu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const lv=37297;let hv=0;function uv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Du=new Yt;function fv(i){se._getMatrix(Du,se.workingColorSpace,i);const t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case uo:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+uv(i.getShaderSource(t),o)}else return r}function dv(i,t){const e=fv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const pv={[bf]:"Linear",[wf]:"Reinhard",[Ef]:"Cineon",[Tf]:"ACESFilmic",[Cf]:"AgX",[Rf]:"Neutral",[Af]:"Custom"};function mv(i,t){const e=pv[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ga=new L;function gv(){se.getLuminanceCoefficients(Ga);const i=Ga.x.toFixed(4),t=Ga.y.toFixed(4),e=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function vv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _v(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function kr(i){return i!==""}function Nu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(Mv,Sv)}const yv=new Map;function Sv(i,t){let e=jt[t];if(e===void 0){const n=yv.get(t);if(n!==void 0)e=jt[n],Vt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bl(e)}const bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(i){return i.replace(bv,wv)}function wv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Ev={[Gr]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function Tv(i){return Ev[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Av={[ys]:"ENVMAP_TYPE_CUBE",[dr]:"ENVMAP_TYPE_CUBE",[vo]:"ENVMAP_TYPE_CUBE_UV"};function Cv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Av[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Rv={[dr]:"ENVMAP_MODE_REFRACTION"};function Pv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Lv={[xo]:"ENVMAP_BLENDING_MULTIPLY",[m0]:"ENVMAP_BLENDING_MIX",[g0]:"ENVMAP_BLENDING_ADD"};function Iv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lv[i.combine]||"ENVMAP_BLENDING_NONE"}function Dv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Uv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Tv(e),l=Cv(e),h=Pv(e),f=Iv(e),u=Dv(e),d=xv(e),p=vv(r),M=s.createProgram();let g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(kr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(g=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?jt.tonemapping_pars_fragment:"",e.toneMapping!==ei?mv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,dv("linearToOutputTexel",e.outputColorSpace),gv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),a=bl(a),a=Nu(a,e),a=Fu(a,e),o=bl(o),o=Nu(o,e),o=Fu(o,e),a=Ou(a),o=Ou(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=v+g+a,_=v+m+o,w=Iu(s,s.VERTEX_SHADER,x),E=Iu(s,s.FRAGMENT_SHADER,_);s.attachShader(M,w),s.attachShader(M,E),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function R(A){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(M)||"",D=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(E)||"",B=I.trim(),z=D.trim(),V=U.trim();let Q=!0,K=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,w,E);else{const ot=Uu(s,w,"vertex"),st=Uu(s,E,"fragment");ie("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+ot+`
`+st)}else B!==""?Vt("WebGLProgram: Program Info Log:",B):(z===""||V==="")&&(K=!1);K&&(A.diagnostics={runnable:Q,programLog:B,vertexShader:{log:z,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(w),s.deleteShader(E),y=new to(s,M),b=_v(s,M)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(M,lv)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hv++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=w,this.fragmentShader=E,this}let Nv=0;class Fv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ov(t),e.set(t,n)),n}}class Ov{constructor(t){this.id=Nv++,this.code=t,this.usedTimes=0}}function Bv(i,t,e,n,s,r){const a=new kf,o=new Fv,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer;let u=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function M(y,b,N,A,I){const D=A.fog,U=I.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=t.get(y.envMap||B,z),Q=V&&V.mapping===vo?V.image.height:null,K=d[y.type];y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&Vt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const ot=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,st=ot!==void 0?ot.length:0;let rt=0;U.morphAttributes.position!==void 0&&(rt=1),U.morphAttributes.normal!==void 0&&(rt=2),U.morphAttributes.color!==void 0&&(rt=3);let ct,Wt,bt,W;if(K){const le=$n[K];ct=le.vertexShader,Wt=le.fragmentShader}else ct=y.vertexShader,Wt=y.fragmentShader,o.update(y),bt=o.getVertexShaderID(y),W=o.getFragmentShaderID(y);const et=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),mt=I.isInstancedMesh===!0,xt=I.isBatchedMesh===!0,St=!!y.map,ee=!!y.matcap,Ut=!!V,Z=!!y.aoMap,tt=!!y.lightMap,J=!!y.bumpMap,ft=!!y.normalMap,P=!!y.displacementMap,Pt=!!y.emissiveMap,_t=!!y.metalnessMap,Bt=!!y.roughnessMap,lt=y.anisotropy>0,C=y.clearcoat>0,S=y.dispersion>0,F=y.iridescence>0,q=y.sheen>0,$=y.transmission>0,Y=lt&&!!y.anisotropyMap,At=C&&!!y.clearcoatMap,dt=C&&!!y.clearcoatNormalMap,Ft=C&&!!y.clearcoatRoughnessMap,kt=F&&!!y.iridescenceMap,nt=F&&!!y.iridescenceThicknessMap,ht=q&&!!y.sheenColorMap,Ct=q&&!!y.sheenRoughnessMap,Lt=!!y.specularMap,wt=!!y.specularColorMap,Zt=!!y.specularIntensityMap,O=$&&!!y.transmissionMap,pt=$&&!!y.thicknessMap,ut=!!y.gradientMap,Tt=!!y.alphaMap,at=y.alphaTest>0,j=!!y.alphaHash,Rt=!!y.extensions;let Xt=ei;y.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const ge={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:ct,fragmentShader:Wt,defines:y.defines,customVertexShaderID:bt,customFragmentShaderID:W,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:xt,batchingColor:xt&&I._colorsTexture!==null,instancing:mt,instancingColor:mt&&I.instanceColor!==null,instancingMorph:mt&&I.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:mr,alphaToCoverage:!!y.alphaToCoverage,map:St,matcap:ee,envMap:Ut,envMapMode:Ut&&V.mapping,envMapCubeUVHeight:Q,aoMap:Z,lightMap:tt,bumpMap:J,normalMap:ft,displacementMap:P,emissiveMap:Pt,normalMapObjectSpace:ft&&y.normalMapType===M0,normalMapTangentSpace:ft&&y.normalMapType===Mo,metalnessMap:_t,roughnessMap:Bt,anisotropy:lt,anisotropyMap:Y,clearcoat:C,clearcoatMap:At,clearcoatNormalMap:dt,clearcoatRoughnessMap:Ft,dispersion:S,iridescence:F,iridescenceMap:kt,iridescenceThicknessMap:nt,sheen:q,sheenColorMap:ht,sheenRoughnessMap:Ct,specularMap:Lt,specularColorMap:wt,specularIntensityMap:Zt,transmission:$,transmissionMap:O,thicknessMap:pt,gradientMap:ut,opaque:y.transparent===!1&&y.blending===or&&y.alphaToCoverage===!1,alphaMap:Tt,alphaTest:at,alphaHash:j,combine:y.combine,mapUv:St&&p(y.map.channel),aoMapUv:Z&&p(y.aoMap.channel),lightMapUv:tt&&p(y.lightMap.channel),bumpMapUv:J&&p(y.bumpMap.channel),normalMapUv:ft&&p(y.normalMap.channel),displacementMapUv:P&&p(y.displacementMap.channel),emissiveMapUv:Pt&&p(y.emissiveMap.channel),metalnessMapUv:_t&&p(y.metalnessMap.channel),roughnessMapUv:Bt&&p(y.roughnessMap.channel),anisotropyMapUv:Y&&p(y.anisotropyMap.channel),clearcoatMapUv:At&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:dt&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&p(y.sheenRoughnessMap.channel),specularMapUv:Lt&&p(y.specularMap.channel),specularColorMapUv:wt&&p(y.specularColorMap.channel),specularIntensityMapUv:Zt&&p(y.specularIntensityMap.channel),transmissionMapUv:O&&p(y.transmissionMap.channel),thicknessMapUv:pt&&p(y.thicknessMap.channel),alphaMapUv:Tt&&p(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ft||lt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(St||Tt),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&ft===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:it,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:rt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:St&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:Pt&&y.emissiveMap.isVideoTexture===!0&&se.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Rt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&y.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function g(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const N in y.defines)b.push(N),b.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(m(b,y),v(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const b=d[y.type];let N;if(b){const A=$n[b];N=em.clone(A.uniforms)}else N=y.uniforms;return N}function _(y,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new Uv(i,b,y,s),l.push(N),h.set(b,N)),N}function w(y){if(--y.usedTimes===0){const b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function R(){o.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:x,acquireProgram:_,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:R}}function kv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,M,g,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=M,v.renderOrder=u.renderOrder,v.z=g,v.group=m),t++,v}function c(u,d,p,M,g,m){const v=o(u,d,p,M,g,m);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function l(u,d,p,M,g,m){const v=o(u,d,p,M,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||zv),n.length>1&&n.sort(d||ku),s.length>1&&s.sort(d||ku)}function f(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Vv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new zu,i.set(n,[a])):s>=r.length?(a=new zu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ht};break;case"SpotLight":e={position:new L,direction:new L,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Hv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Wv=0;function Xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qv(i){const t=new Gv,e=Hv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new Kt,a=new Kt;function o(l){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,M=0,g=0,m=0,v=0,x=0,_=0,w=0,E=0,R=0;l.sort(Xv);for(let b=0,N=l.length;b<N;b++){const A=l[b],I=A.color,D=A.intensity,U=A.distance;let B=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===pr?B=A.shadow.map.texture:B=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=I.r*D,f+=I.g*D,u+=I.b*D;else if(A.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(A.sh.coefficients[z],D);R++}else if(A.isDirectionalLight){const z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const V=A.shadow,Q=e.get(A);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=A.shadow.matrix,v++}n.directional[d]=z,d++}else if(A.isSpotLight){const z=t.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(I).multiplyScalar(D),z.distance=U,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,n.spot[M]=z;const V=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,V.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[M]=V.matrix,A.castShadow){const Q=e.get(A);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=B,_++}M++}else if(A.isRectAreaLight){const z=t.get(A);z.color.copy(I).multiplyScalar(D),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=z,g++}else if(A.isPointLight){const z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){const V=A.shadow,Q=e.get(A);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=A.shadow.matrix,x++}n.point[p]=z,p++}else if(A.isHemisphereLight){const z=t.get(A);z.skyColor.copy(A.color).multiplyScalar(D),z.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[m]=z,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const y=n.hash;(y.directionalLength!==d||y.pointLength!==p||y.spotLength!==M||y.rectAreaLength!==g||y.hemiLength!==m||y.numDirectionalShadows!==v||y.numPointShadows!==x||y.numSpotShadows!==_||y.numSpotMaps!==w||y.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,y.directionalLength=d,y.pointLength=p,y.spotLength=M,y.rectAreaLength=g,y.hemiLength=m,y.numDirectionalShadows=v,y.numPointShadows=x,y.numSpotShadows=_,y.numSpotMaps=w,y.numLightProbes=R,n.version=Wv++)}function c(l,h){let f=0,u=0,d=0,p=0,M=0;const g=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const x=l[m];if(x.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(x.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const _=n.hemi[M];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),M++}}}return{setup:o,setupView:c,state:n}}function Vu(i){const t=new qv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Yv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Vu(i),t.set(s,[o])):r>=a.length?(o=new Vu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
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
}`,$v=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Kv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Gu=new Kt,Rr=new L,_c=new L;function Jv(i,t,e){let n=new Kl;const s=new gt,r=new gt,a=new xe,o=new om,c=new cm,l={},h=e.maxTextureSize,f={[Yi]:mn,[mn]:Yi,[sn]:sn},u=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:jv,fragmentShader:Zv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Xe;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ke(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let m=this.type;this.render=function(E,R,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===$d&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Gr);const b=i.getRenderTarget(),N=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(wi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=m!==this.type;D&&R.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=E.length;U<B;U++){const z=E[U],V=z.shadow;if(V===void 0){Vt("WebGLShadowMap:",z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));const K=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Or){if(z.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ni(s.x,s.y,{format:pr,type:Ai,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),V.map.texture.name=z.name+".shadowMap",V.map.depthTexture=new na(s.x,s.y,Pn),V.map.depthTexture.name=z.name+".shadowMapDepth",V.map.depthTexture.format=Ci,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ze,V.map.depthTexture.magFilter=Ze}else z.isPointLight?(V.map=new rd(s.x),V.map.depthTexture=new Mp(s.x,ii)):(V.map=new ni(s.x,s.y),V.map.depthTexture=new na(s.x,s.y,ii)),V.map.depthTexture.name=z.name+".shadowMap",V.map.depthTexture.format=Ci,this.type===Gr?(V.map.depthTexture.compareFunction=K?Xl:Wl,V.map.depthTexture.minFilter=Oe,V.map.depthTexture.magFilter=Oe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ze,V.map.depthTexture.magFilter=Ze);V.camera.updateProjectionMatrix()}const ot=V.map.isWebGLCubeRenderTarget?6:1;for(let st=0;st<ot;st++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,st),i.clear();else{st===0&&(i.setRenderTarget(V.map),i.clear());const rt=V.getViewport(st);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),I.viewport(a)}if(z.isPointLight){const rt=V.camera,ct=V.matrix,Wt=z.distance||rt.far;Wt!==rt.far&&(rt.far=Wt,rt.updateProjectionMatrix()),Rr.setFromMatrixPosition(z.matrixWorld),rt.position.copy(Rr),_c.copy(rt.position),_c.add($v[st]),rt.up.copy(Kv[st]),rt.lookAt(_c),rt.updateMatrixWorld(),ct.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Gu.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Gu,rt.coordinateSystem,rt.reversedDepth)}else V.updateMatrices(z);n=V.getFrustum(),_(R,y,V.camera,z,this.type)}V.isPointLightShadow!==!0&&this.type===Or&&v(V,y),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,N,A)};function v(E,R){const y=t.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ni(s.x,s.y,{format:pr,type:Ai})),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,y,u,M,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,y,d,M,null)}function x(E,R,y,b){let N=null;const A=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)N=A;else if(N=y.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const I=N.uuid,D=R.uuid;let U=l[I];U===void 0&&(U={},l[I]=U);let B=U[D];B===void 0&&(B=N.clone(),U[D]=B,R.addEventListener("dispose",w)),N=B}if(N.visible=R.visible,N.wireframe=R.wireframe,b===Or?N.side=R.shadowSide!==null?R.shadowSide:R.side:N.side=R.shadowSide!==null?R.shadowSide:f[R.side],N.alphaMap=R.alphaMap,N.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,N.map=R.map,N.clipShadows=R.clipShadows,N.clippingPlanes=R.clippingPlanes,N.clipIntersection=R.clipIntersection,N.displacementMap=R.displacementMap,N.displacementScale=R.displacementScale,N.displacementBias=R.displacementBias,N.wireframeLinewidth=R.wireframeLinewidth,N.linewidth=R.linewidth,y.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const I=i.properties.get(N);I.light=y}return N}function _(E,R,y,b,N){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Or)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const D=t.update(E),U=E.material;if(Array.isArray(U)){const B=D.groups;for(let z=0,V=B.length;z<V;z++){const Q=B[z],K=U[Q.materialIndex];if(K&&K.visible){const ot=x(E,K,b,N);E.onBeforeShadow(i,E,R,y,D,ot,Q),i.renderBufferDirect(y,null,D,ot,E,Q),E.onAfterShadow(i,E,R,y,D,ot,Q)}}}else if(U.visible){const B=x(E,U,b,N);E.onBeforeShadow(i,E,R,y,D,B,null),i.renderBufferDirect(y,null,D,B,E,null),E.onAfterShadow(i,E,R,y,D,B,null)}}const I=E.children;for(let D=0,U=I.length;D<U;D++)_(I[D],R,y,b,N)}function w(E){E.target.removeEventListener("dispose",w);for(const y in l){const b=l[y],N=E.target.uuid;N in b&&(b[N].dispose(),delete b[N])}}}function Qv(i,t){function e(){let O=!1;const pt=new xe;let ut=null;const Tt=new xe(0,0,0,0);return{setMask:function(at){ut!==at&&!O&&(i.colorMask(at,at,at,at),ut=at)},setLocked:function(at){O=at},setClear:function(at,j,Rt,Xt,ge){ge===!0&&(at*=Xt,j*=Xt,Rt*=Xt),pt.set(at,j,Rt,Xt),Tt.equals(pt)===!1&&(i.clearColor(at,j,Rt,Xt),Tt.copy(pt))},reset:function(){O=!1,ut=null,Tt.set(-1,0,0,0)}}}function n(){let O=!1,pt=!1,ut=null,Tt=null,at=null;return{setReversed:function(j){if(pt!==j){const Rt=t.get("EXT_clip_control");j?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),pt=j;const Xt=at;at=null,this.setClear(Xt)}},getReversed:function(){return pt},setTest:function(j){j?et(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(j){ut!==j&&!O&&(i.depthMask(j),ut=j)},setFunc:function(j){if(pt&&(j=P0[j]),Tt!==j){switch(j){case Uc:i.depthFunc(i.NEVER);break;case Nc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Oc:i.depthFunc(i.EQUAL);break;case Bc:i.depthFunc(i.GEQUAL);break;case kc:i.depthFunc(i.GREATER);break;case zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=j}},setLocked:function(j){O=j},setClear:function(j){at!==j&&(at=j,pt&&(j=1-j),i.clearDepth(j))},reset:function(){O=!1,ut=null,Tt=null,at=null,pt=!1}}}function s(){let O=!1,pt=null,ut=null,Tt=null,at=null,j=null,Rt=null,Xt=null,ge=null;return{setTest:function(le){O||(le?et(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(le){pt!==le&&!O&&(i.stencilMask(le),pt=le)},setFunc:function(le,oi,ci){(ut!==le||Tt!==oi||at!==ci)&&(i.stencilFunc(le,oi,ci),ut=le,Tt=oi,at=ci)},setOp:function(le,oi,ci){(j!==le||Rt!==oi||Xt!==ci)&&(i.stencilOp(le,oi,ci),j=le,Rt=oi,Xt=ci)},setLocked:function(le){O=le},setClear:function(le){ge!==le&&(i.clearStencil(le),ge=le)},reset:function(){O=!1,pt=null,ut=null,Tt=null,at=null,j=null,Rt=null,Xt=null,ge=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,d=[],p=null,M=!1,g=null,m=null,v=null,x=null,_=null,w=null,E=null,R=new Ht(0,0,0),y=0,b=!1,N=null,A=null,I=null,D=null,U=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,V=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Q)[1]),z=V>=1):Q.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),z=V>=2);let K=null,ot={};const st=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),ct=new xe().fromArray(st),Wt=new xe().fromArray(rt);function bt(O,pt,ut,Tt){const at=new Uint8Array(4),j=i.createTexture();i.bindTexture(O,j),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<ut;Rt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(pt+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return j}const W={};W[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(fr),J(!1),ft(Ph),et(i.CULL_FACE),Z(wi);function et(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function it(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function mt(O,pt){return f[O]!==pt?(i.bindFramebuffer(O,pt),f[O]=pt,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pt),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function xt(O,pt){let ut=d,Tt=!1;if(O){ut=u.get(pt),ut===void 0&&(ut=[],u.set(pt,ut));const at=O.textures;if(ut.length!==at.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Rt=at.length;j<Rt;j++)ut[j]=i.COLOR_ATTACHMENT0+j;ut.length=at.length,Tt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(ut)}function St(O){return p!==O?(i.useProgram(O),p=O,!0):!1}const ee={[us]:i.FUNC_ADD,[Jd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};ee[t0]=i.MIN,ee[e0]=i.MAX;const Ut={[n0]:i.ZERO,[i0]:i.ONE,[s0]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[h0]:i.SRC_ALPHA_SATURATE,[c0]:i.DST_COLOR,[a0]:i.DST_ALPHA,[r0]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[l0]:i.ONE_MINUS_DST_COLOR,[o0]:i.ONE_MINUS_DST_ALPHA,[u0]:i.CONSTANT_COLOR,[f0]:i.ONE_MINUS_CONSTANT_COLOR,[d0]:i.CONSTANT_ALPHA,[p0]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(O,pt,ut,Tt,at,j,Rt,Xt,ge,le){if(O===wi){M===!0&&(it(i.BLEND),M=!1);return}if(M===!1&&(et(i.BLEND),M=!0),O!==Kd){if(O!==g||le!==b){if((m!==us||_!==us)&&(i.blendEquation(i.FUNC_ADD),m=us,_=us),le)switch(O){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",O);break}else switch(O){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lh:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",O);break}v=null,x=null,w=null,E=null,R.set(0,0,0),y=0,g=O,b=le}return}at=at||pt,j=j||ut,Rt=Rt||Tt,(pt!==m||at!==_)&&(i.blendEquationSeparate(ee[pt],ee[at]),m=pt,_=at),(ut!==v||Tt!==x||j!==w||Rt!==E)&&(i.blendFuncSeparate(Ut[ut],Ut[Tt],Ut[j],Ut[Rt]),v=ut,x=Tt,w=j,E=Rt),(Xt.equals(R)===!1||ge!==y)&&(i.blendColor(Xt.r,Xt.g,Xt.b,ge),R.copy(Xt),y=ge),g=O,b=!1}function tt(O,pt){O.side===sn?it(i.CULL_FACE):et(i.CULL_FACE);let ut=O.side===mn;pt&&(ut=!ut),J(ut),O.blending===or&&O.transparent===!1?Z(wi):Z(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Tt=O.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Pt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(O){N!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),N=O)}function ft(O){O!==jd?(et(i.CULL_FACE),O!==A&&(O===Ph?i.cullFace(i.BACK):O===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),A=O}function P(O){O!==I&&(z&&i.lineWidth(O),I=O)}function Pt(O,pt,ut){O?(et(i.POLYGON_OFFSET_FILL),(D!==pt||U!==ut)&&(D=pt,U=ut,a.getReversed()&&(pt=-pt),i.polygonOffset(pt,ut))):it(i.POLYGON_OFFSET_FILL)}function _t(O){O?et(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function Bt(O){O===void 0&&(O=i.TEXTURE0+B-1),K!==O&&(i.activeTexture(O),K=O)}function lt(O,pt,ut){ut===void 0&&(K===null?ut=i.TEXTURE0+B-1:ut=K);let Tt=ot[ut];Tt===void 0&&(Tt={type:void 0,texture:void 0},ot[ut]=Tt),(Tt.type!==O||Tt.texture!==pt)&&(K!==ut&&(i.activeTexture(ut),K=ut),i.bindTexture(O,pt||W[O]),Tt.type=O,Tt.texture=pt)}function C(){const O=ot[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(O){ie("WebGLState:",O)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(O){ie("WebGLState:",O)}}function q(){try{i.texSubImage2D(...arguments)}catch(O){ie("WebGLState:",O)}}function $(){try{i.texSubImage3D(...arguments)}catch(O){ie("WebGLState:",O)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ie("WebGLState:",O)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ie("WebGLState:",O)}}function dt(){try{i.texStorage2D(...arguments)}catch(O){ie("WebGLState:",O)}}function Ft(){try{i.texStorage3D(...arguments)}catch(O){ie("WebGLState:",O)}}function kt(){try{i.texImage2D(...arguments)}catch(O){ie("WebGLState:",O)}}function nt(){try{i.texImage3D(...arguments)}catch(O){ie("WebGLState:",O)}}function ht(O){ct.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ct.copy(O))}function Ct(O){Wt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Wt.copy(O))}function Lt(O,pt){let ut=l.get(pt);ut===void 0&&(ut=new WeakMap,l.set(pt,ut));let Tt=ut.get(O);Tt===void 0&&(Tt=i.getUniformBlockIndex(pt,O.name),ut.set(O,Tt))}function wt(O,pt){const Tt=l.get(pt).get(O);c.get(pt)!==Tt&&(i.uniformBlockBinding(pt,Tt,O.__bindingPointIndex),c.set(pt,Tt))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,ot={},f={},u=new WeakMap,d=[],p=null,M=!1,g=null,m=null,v=null,x=null,_=null,w=null,E=null,R=new Ht(0,0,0),y=0,b=!1,N=null,A=null,I=null,D=null,U=null,ct.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:it,bindFramebuffer:mt,drawBuffers:xt,useProgram:St,setBlending:Z,setMaterial:tt,setFlipSided:J,setCullFace:ft,setLineWidth:P,setPolygonOffset:Pt,setScissorTest:_t,activeTexture:Bt,bindTexture:lt,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:F,texImage2D:kt,texImage3D:nt,updateUBOMapping:Lt,uniformBlockBinding:wt,texStorage2D:dt,texStorage3D:Ft,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:Y,compressedTexSubImage3D:At,scissor:ht,viewport:Ct,reset:Zt}}function t_(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return d?new OffscreenCanvas(C,S):Qr("canvas")}function M(C,S,F){let q=1;const $=lt(C);if(($.width>F||$.height>F)&&(q=F/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor(q*$.width),At=Math.floor(q*$.height);f===void 0&&(f=p(Y,At));const dt=S?p(Y,At):f;return dt.width=Y,dt.height=At,dt.getContext("2d").drawImage(C,0,0,Y,At),Vt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Y+"x"+At+")."),dt}else return"data"in C&&Vt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,S,F,q,$=!1){if(C!==null){if(i[C]!==void 0)return i[C];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=S;if(S===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),S===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),S===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),S===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),S===i.RGBA){const At=$?uo:se.getTransfer(q);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=At===he?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(C,S){let F;return C?S===null||S===ii||S===Kr?F=i.DEPTH24_STENCIL8:S===Pn?F=i.DEPTH32F_STENCIL8:S===$r&&(F=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ii||S===Kr?F=i.DEPTH_COMPONENT24:S===Pn?F=i.DEPTH_COMPONENT32F:S===$r&&(F=i.DEPTH_COMPONENT16),F}function w(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ze&&C.minFilter!==Oe?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){const S=C.target;S.removeEventListener("dispose",E),y(S),S.isVideoTexture&&h.delete(S)}function R(C){const S=C.target;S.removeEventListener("dispose",R),N(S)}function y(C){const S=n.get(C);if(S.__webglInit===void 0)return;const F=C.source,q=u.get(F);if(q){const $=q[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(C),Object.keys(q).length===0&&u.delete(F)}n.remove(C)}function b(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const F=C.source,q=u.get(F);delete q[S.__cacheKey],a.memory.textures--}function N(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let $=0;$<S.__webglFramebuffer[q].length;$++)i.deleteFramebuffer(S.__webglFramebuffer[q][$]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const F=C.textures;for(let q=0,$=F.length;q<$;q++){const Y=n.get(F[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[q])}n.remove(C)}let A=0;function I(){A=0}function D(){const C=A;return C>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),A+=1,C}function U(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function B(C,S){const F=n.get(C);if(C.isVideoTexture&&_t(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){const q=C.image;if(q===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{W(F,C,S);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+S)}function z(C,S){const F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){W(F,C,S);return}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+S)}function V(C,S){const F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){W(F,C,S);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+S)}function Q(C,S){const F=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&F.__version!==C.version){et(F,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+S)}const K={[Ss]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},ot={[Ze]:i.NEAREST,[v0]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[Bo]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},st={[y0]:i.NEVER,[T0]:i.ALWAYS,[S0]:i.LESS,[Wl]:i.LEQUAL,[b0]:i.EQUAL,[Xl]:i.GEQUAL,[w0]:i.GREATER,[E0]:i.NOTEQUAL};function rt(C,S){if(S.type===Pn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Oe||S.magFilter===Bo||S.magFilter===ga||S.magFilter===yi||S.minFilter===Oe||S.minFilter===Bo||S.minFilter===ga||S.minFilter===yi)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ot[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,st[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ze||S.minFilter!==ga&&S.minFilter!==yi||S.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ct(C,S){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));const q=S.source;let $=u.get(q);$===void 0&&($={},u.set(q,$));const Y=U(S);if(Y!==C.__cacheKey){$[Y]===void 0&&($[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),$[Y].usedTimes++;const At=$[C.__cacheKey];At!==void 0&&($[C.__cacheKey].usedTimes--,At.usedTimes===0&&b(S)),C.__cacheKey=Y,C.__webglTexture=$[Y].texture}return F}function Wt(C,S,F){return Math.floor(Math.floor(C/F)/S)}function bt(C,S,F,q){const Y=C.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,F,q,S.data);else{Y.sort((nt,ht)=>nt.start-ht.start);let At=0;for(let nt=1;nt<Y.length;nt++){const ht=Y[At],Ct=Y[nt],Lt=ht.start+ht.count,wt=Wt(Ct.start,S.width,4),Zt=Wt(ht.start,S.width,4);Ct.start<=Lt+1&&wt===Zt&&Wt(Ct.start+Ct.count-1,S.width,4)===wt?ht.count=Math.max(ht.count,Ct.start+Ct.count-ht.start):(++At,Y[At]=Ct)}Y.length=At+1;const dt=i.getParameter(i.UNPACK_ROW_LENGTH),Ft=i.getParameter(i.UNPACK_SKIP_PIXELS),kt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let nt=0,ht=Y.length;nt<ht;nt++){const Ct=Y[nt],Lt=Math.floor(Ct.start/4),wt=Math.ceil(Ct.count/4),Zt=Lt%S.width,O=Math.floor(Lt/S.width),pt=wt,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Zt,O,pt,ut,F,q,S.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function W(C,S,F){let q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=i.TEXTURE_3D);const $=ct(C,S),Y=S.source;e.bindTexture(q,C.__webglTexture,i.TEXTURE0+F);const At=n.get(Y);if(Y.version!==At.__version||$===!0){e.activeTexture(i.TEXTURE0+F);const dt=se.getPrimaries(se.workingColorSpace),Ft=S.colorSpace===Hi?null:se.getPrimaries(S.colorSpace),kt=S.colorSpace===Hi||dt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let nt=M(S.image,!1,s.maxTextureSize);nt=Bt(S,nt);const ht=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type);let Lt=x(S.internalFormat,ht,Ct,S.colorSpace,S.isVideoTexture);rt(q,S);let wt;const Zt=S.mipmaps,O=S.isVideoTexture!==!0,pt=At.__version===void 0||$===!0,ut=Y.dataReady,Tt=w(S,nt);if(S.isDepthTexture)Lt=_(S.format===ms,S.type),pt&&(O?e.texStorage2D(i.TEXTURE_2D,1,Lt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Lt,nt.width,nt.height,0,ht,Ct,null));else if(S.isDataTexture)if(Zt.length>0){O&&pt&&e.texStorage2D(i.TEXTURE_2D,Tt,Lt,Zt[0].width,Zt[0].height);for(let at=0,j=Zt.length;at<j;at++)wt=Zt[at],O?ut&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,wt.width,wt.height,ht,Ct,wt.data):e.texImage2D(i.TEXTURE_2D,at,Lt,wt.width,wt.height,0,ht,Ct,wt.data);S.generateMipmaps=!1}else O?(pt&&e.texStorage2D(i.TEXTURE_2D,Tt,Lt,nt.width,nt.height),ut&&bt(S,nt,ht,Ct)):e.texImage2D(i.TEXTURE_2D,0,Lt,nt.width,nt.height,0,ht,Ct,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){O&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Lt,Zt[0].width,Zt[0].height,nt.depth);for(let at=0,j=Zt.length;at<j;at++)if(wt=Zt[at],S.format!==Ln)if(ht!==null)if(O){if(ut)if(S.layerUpdates.size>0){const Rt=_u(wt.width,wt.height,S.format,S.type);for(const Xt of S.layerUpdates){const ge=wt.data.subarray(Xt*Rt/wt.data.BYTES_PER_ELEMENT,(Xt+1)*Rt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Xt,wt.width,wt.height,1,ht,ge)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,wt.width,wt.height,nt.depth,ht,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Lt,wt.width,wt.height,nt.depth,0,wt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,wt.width,wt.height,nt.depth,ht,Ct,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Lt,wt.width,wt.height,nt.depth,0,ht,Ct,wt.data)}else{O&&pt&&e.texStorage2D(i.TEXTURE_2D,Tt,Lt,Zt[0].width,Zt[0].height);for(let at=0,j=Zt.length;at<j;at++)wt=Zt[at],S.format!==Ln?ht!==null?O?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,wt.width,wt.height,ht,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Lt,wt.width,wt.height,0,wt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ut&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,wt.width,wt.height,ht,Ct,wt.data):e.texImage2D(i.TEXTURE_2D,at,Lt,wt.width,wt.height,0,ht,Ct,wt.data)}else if(S.isDataArrayTexture)if(O){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Lt,nt.width,nt.height,nt.depth),ut)if(S.layerUpdates.size>0){const at=_u(nt.width,nt.height,S.format,S.type);for(const j of S.layerUpdates){const Rt=nt.data.subarray(j*at/nt.data.BYTES_PER_ELEMENT,(j+1)*at/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,ht,Ct,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ht,Ct,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,nt.width,nt.height,nt.depth,0,ht,Ct,nt.data);else if(S.isData3DTexture)O?(pt&&e.texStorage3D(i.TEXTURE_3D,Tt,Lt,nt.width,nt.height,nt.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ht,Ct,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,nt.width,nt.height,nt.depth,0,ht,Ct,nt.data);else if(S.isFramebufferTexture){if(pt)if(O)e.texStorage2D(i.TEXTURE_2D,Tt,Lt,nt.width,nt.height);else{let at=nt.width,j=nt.height;for(let Rt=0;Rt<Tt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Lt,at,j,0,ht,Ct,null),at>>=1,j>>=1}}else if(Zt.length>0){if(O&&pt){const at=lt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Lt,at.width,at.height)}for(let at=0,j=Zt.length;at<j;at++)wt=Zt[at],O?ut&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ht,Ct,wt):e.texImage2D(i.TEXTURE_2D,at,Lt,ht,Ct,wt);S.generateMipmaps=!1}else if(O){if(pt){const at=lt(nt);e.texStorage2D(i.TEXTURE_2D,Tt,Lt,at.width,at.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Ct,nt)}else e.texImage2D(i.TEXTURE_2D,0,Lt,ht,Ct,nt);g(S)&&m(q),At.__version=Y.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function et(C,S,F){if(S.image.length!==6)return;const q=ct(C,S),$=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+F);const Y=n.get($);if($.version!==Y.__version||q===!0){e.activeTexture(i.TEXTURE0+F);const At=se.getPrimaries(se.workingColorSpace),dt=S.colorSpace===Hi?null:se.getPrimaries(S.colorSpace),Ft=S.colorSpace===Hi||At===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const kt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,ht=[];for(let j=0;j<6;j++)!kt&&!nt?ht[j]=M(S.image[j],!0,s.maxCubemapSize):ht[j]=nt?S.image[j].image:S.image[j],ht[j]=Bt(S,ht[j]);const Ct=ht[0],Lt=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),Zt=x(S.internalFormat,Lt,wt,S.colorSpace),O=S.isVideoTexture!==!0,pt=Y.__version===void 0||q===!0,ut=$.dataReady;let Tt=w(S,Ct);rt(i.TEXTURE_CUBE_MAP,S);let at;if(kt){O&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Zt,Ct.width,Ct.height);for(let j=0;j<6;j++){at=ht[j].mipmaps;for(let Rt=0;Rt<at.length;Rt++){const Xt=at[Rt];S.format!==Ln?Lt!==null?O?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt,0,0,Xt.width,Xt.height,Lt,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt,Zt,Xt.width,Xt.height,0,Xt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt,0,0,Xt.width,Xt.height,Lt,wt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt,Zt,Xt.width,Xt.height,0,Lt,wt,Xt.data)}}}else{if(at=S.mipmaps,O&&pt){at.length>0&&Tt++;const j=lt(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Zt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){O?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ht[j].width,ht[j].height,Lt,wt,ht[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Zt,ht[j].width,ht[j].height,0,Lt,wt,ht[j].data);for(let Rt=0;Rt<at.length;Rt++){const ge=at[Rt].image[j].image;O?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt+1,0,0,ge.width,ge.height,Lt,wt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt+1,Zt,ge.width,ge.height,0,Lt,wt,ge.data)}}else{O?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Lt,wt,ht[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Zt,Lt,wt,ht[j]);for(let Rt=0;Rt<at.length;Rt++){const Xt=at[Rt];O?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt+1,0,0,Lt,wt,Xt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt+1,Zt,Lt,wt,Xt.image[j])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),Y.__version=$.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function it(C,S,F,q,$,Y){const At=r.convert(F.format,F.colorSpace),dt=r.convert(F.type),Ft=x(F.internalFormat,At,dt,F.colorSpace),kt=n.get(S),nt=n.get(F);if(nt.__renderTarget=S,!kt.__hasExternalTextures){const ht=Math.max(1,S.width>>Y),Ct=Math.max(1,S.height>>Y);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,Y,Ft,ht,Ct,S.depth,0,At,dt,null):e.texImage2D($,Y,Ft,ht,Ct,0,At,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,$,nt.__webglTexture,0,P(S)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,$,nt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(C,S,F){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const q=S.depthTexture,$=q&&q.isDepthTexture?q.type:null,Y=_(S.stencilBuffer,$),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(S),Y,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(S),Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,C)}else{const q=S.textures;for(let $=0;$<q.length;$++){const Y=q[$],At=r.convert(Y.format,Y.colorSpace),dt=r.convert(Y.type),Ft=x(Y.internalFormat,At,dt,Y.colorSpace);Pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(S),Ft,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(S),Ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(C,S,F){const q=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(S.depthTexture);if($.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q){if($.__webglInit===void 0&&($.__webglInit=!0,S.depthTexture.addEventListener("dispose",E)),$.__webglTexture===void 0){$.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),rt(i.TEXTURE_CUBE_MAP,S.depthTexture);const kt=r.convert(S.depthTexture.format),nt=r.convert(S.depthTexture.type);let ht;S.depthTexture.format===Ci?ht=i.DEPTH_COMPONENT24:S.depthTexture.format===ms&&(ht=i.DEPTH24_STENCIL8);for(let Ct=0;Ct<6;Ct++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,ht,S.width,S.height,0,kt,nt,null)}}else B(S.depthTexture,0);const Y=$.__webglTexture,At=P(S),dt=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Ft=S.depthTexture.format===ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ci)Pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,dt,Y,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,dt,Y,0);else if(S.depthTexture.format===ms)Pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,dt,Y,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,dt,Y,0);else throw new Error("Unknown depthTexture format")}function St(C){const S=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=q}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(F)for(let q=0;q<6;q++)xt(S.__webglFramebuffer[q],C,q);else{const q=C.texture.mipmaps;q&&q.length>0?xt(S.__webglFramebuffer[0],C,0):xt(S.__webglFramebuffer,C,0)}else if(F){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=i.createRenderbuffer(),mt(S.__webglDepthbuffer[q],C,!1);else{const $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}else{const q=C.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),mt(S.__webglDepthbuffer,C,!1);else{const $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(C,S,F){const q=n.get(C);S!==void 0&&it(q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&St(C)}function Ut(C){const S=C.texture,F=n.get(C),q=n.get(S);C.addEventListener("dispose",R);const $=C.textures,Y=C.isWebGLCubeRenderTarget===!0,At=$.length>1;if(At||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=S.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[dt]=[];for(let Ft=0;Ft<S.mipmaps.length;Ft++)F.__webglFramebuffer[dt][Ft]=i.createFramebuffer()}else F.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)F.__webglFramebuffer[dt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(At)for(let dt=0,Ft=$.length;dt<Ft;dt++){const kt=n.get($[dt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Pt(C)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let dt=0;dt<$.length;dt++){const Ft=$[dt];F.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[dt]);const kt=r.convert(Ft.format,Ft.colorSpace),nt=r.convert(Ft.type),ht=x(Ft.internalFormat,kt,nt,Ft.colorSpace,C.isXRRenderTarget===!0),Ct=P(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,ht,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,F.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(F.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),rt(i.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ft=0;Ft<S.mipmaps.length;Ft++)it(F.__webglFramebuffer[dt][Ft],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft);else it(F.__webglFramebuffer[dt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let dt=0,Ft=$.length;dt<Ft;dt++){const kt=$[dt],nt=n.get(kt);let ht=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,nt.__webglTexture),rt(ht,kt),it(F.__webglFramebuffer,C,kt,i.COLOR_ATTACHMENT0+dt,ht,0),g(kt)&&m(ht)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),rt(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ft=0;Ft<S.mipmaps.length;Ft++)it(F.__webglFramebuffer[Ft],C,S,i.COLOR_ATTACHMENT0,dt,Ft);else it(F.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,dt,0);g(S)&&m(dt),e.unbindTexture()}C.depthBuffer&&St(C)}function Z(C){const S=C.textures;for(let F=0,q=S.length;F<q;F++){const $=S[F];if(g($)){const Y=v(C),At=n.get($).__webglTexture;e.bindTexture(Y,At),m(Y),e.unbindTexture()}}}const tt=[],J=[];function ft(C){if(C.samples>0){if(Pt(C)===!1){const S=C.textures,F=C.width,q=C.height;let $=i.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(C),dt=S.length>1;if(dt)for(let kt=0;kt<S.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const Ft=C.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let kt=0;kt<S.length;kt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[kt]);const nt=n.get(S[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,F,q,0,0,F,q,$,i.NEAREST),c===!0&&(tt.length=0,J.length=0,tt.push(i.COLOR_ATTACHMENT0+kt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(tt.push(Y),J.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let kt=0;kt<S.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,At.__webglColorRenderbuffer[kt]);const nt=n.get(S[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function P(C){return Math.min(s.maxSamples,C.samples)}function Pt(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _t(C){const S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Bt(C,S){const F=C.colorSpace,q=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==mr&&F!==Hi&&(se.getTransfer(F)===he?(q!==Ln||$!==bn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",F)),S}function lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=V,this.setTextureCube=Q,this.rebindTextures=ee,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Pt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function e_(i,t){function e(n,s=Hi){let r;const a=se.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Df)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lf)return i.BYTE;if(n===If)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===Nf)return i.ALPHA;if(n===Ff)return i.RGB;if(n===Ln)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===_o)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===pr)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===$a||n===Ka||n===Ja||n===Qa)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc||n===jc||n===Zc||n===$c||n===Kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jc)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$c)return r.COMPRESSED_RG11_EAC;if(n===Kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===dl||n===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===xl||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`;class s_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Xf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Wn({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class r_ extends _r{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null;const M=typeof XRWebGLBinding<"u",g=new s_,m={},v=e.getContextAttributes();let x=null,_=null;const w=[],E=[],R=new gt;let y=null;const b=new An;b.viewport=new xe;const N=new An;N.viewport=new xe;const A=[b,N],I=new xm;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=w[W];return et===void 0&&(et=new Wo,w[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=w[W];return et===void 0&&(et=new Wo,w[W]=et),et.getGripSpace()},this.getHand=function(W){let et=w[W];return et===void 0&&(et=new Wo,w[W]=et),et.getHandSpace()};function B(W){const et=E.indexOf(W.inputSource);if(et===-1)return;const it=w[et];it!==void 0&&(it.update(W.inputSource,W.frame,l||a),it.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let W=0;W<w.length;W++){const et=E[W];et!==null&&(E[W]=null,w[W].disconnect(et))}D=null,U=null,g.reset();for(const W in m)delete m[W];t.setRenderTarget(x),d=null,u=null,f=null,s=null,_=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(R),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,mt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=v.stencil?ms:Ci,mt=v.stencil?Kr:ii);const St={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new ni(u.textureWidth,u.textureHeight,{format:Ln,type:bn,depthTexture:new na(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const it={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ni(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(W){for(let et=0;et<W.removed.length;et++){const it=W.removed[et],mt=E.indexOf(it);mt>=0&&(E[mt]=null,w[mt].disconnect(it))}for(let et=0;et<W.added.length;et++){const it=W.added[et];let mt=E.indexOf(it);if(mt===-1){for(let St=0;St<w.length;St++)if(St>=E.length){E.push(it),mt=St;break}else if(E[St]===null){E[St]=it,mt=St;break}if(mt===-1)break}const xt=w[mt];xt&&xt.connect(it)}}const Q=new L,K=new L;function ot(W,et,it){Q.setFromMatrixPosition(et.matrixWorld),K.setFromMatrixPosition(it.matrixWorld);const mt=Q.distanceTo(K),xt=et.projectionMatrix.elements,St=it.projectionMatrix.elements,ee=xt[14]/(xt[10]-1),Ut=xt[14]/(xt[10]+1),Z=(xt[9]+1)/xt[5],tt=(xt[9]-1)/xt[5],J=(xt[8]-1)/xt[0],ft=(St[8]+1)/St[0],P=ee*J,Pt=ee*ft,_t=mt/(-J+ft),Bt=_t*-J;if(et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Bt),W.translateZ(_t),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),xt[10]===-1)W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const lt=ee+_t,C=Ut+_t,S=P-Bt,F=Pt+(mt-Bt),q=Z*Ut/C*lt,$=tt*Ut/C*lt;W.projectionMatrix.makePerspective(S,F,q,$,lt,C),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function st(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let et=W.near,it=W.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(it=g.depthFar)),I.near=N.near=b.near=et,I.far=N.far=b.far=it,(D!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=W.layers.mask|6,b.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;const mt=W.parent,xt=I.cameras;st(I,mt);for(let St=0;St<xt.length;St++)st(xt[St],mt);xt.length===2?ot(I,b,N):I.projectionMatrix.copy(b.projectionMatrix),rt(W,I,mt)};function rt(W,et,it){it===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(it.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ta*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(W){return m[W]};let ct=null;function Wt(W,et){if(h=et.getViewerPose(l||a),p=et,h!==null){const it=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let mt=!1;it.length!==I.cameras.length&&(I.cameras.length=0,mt=!0);for(let Ut=0;Ut<it.length;Ut++){const Z=it[Ut];let tt=null;if(d!==null)tt=d.getViewport(Z);else{const ft=f.getViewSubImage(u,Z);tt=ft.viewport,Ut===0&&(t.setRenderTargetTextures(_,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(_))}let J=A[Ut];J===void 0&&(J=new An,J.layers.enable(Ut),J.viewport=new xe,A[Ut]=J),J.matrix.fromArray(Z.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Z.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(tt.x,tt.y,tt.width,tt.height),Ut===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),mt===!0&&I.cameras.push(J)}const xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();const Ut=f.getDepthInformation(it[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(xt&&xt.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Ut=0;Ut<it.length;Ut++){const Z=it[Ut].camera;if(Z){let tt=m[Z];tt||(tt=new Xf,m[Z]=tt);const J=f.getCameraImage(Z);tt.sourceTexture=J}}}}for(let it=0;it<w.length;it++){const mt=E[it],xt=w[it];mt!==null&&xt!==void 0&&xt.update(mt,et,l||a)}ct&&ct(W,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}const bt=new sd;bt.setAnimationLoop(Wt),this.setAnimationLoop=function(W){ct=W},this.dispose=function(){}}}const rs=new Nn,a_=new Kt;function o_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ed(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,x,_){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,v,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=t.get(m),x=v.envMap,_=v.envMapRotation;x&&(g.envMap.value=x,rs.copy(_),rs.x*=-1,rs.y*=-1,rs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),g.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(rs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){const v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const _=x.program;n.uniformBlockBinding(v,_)}function l(v,x){let _=s[v.id];_===void 0&&(p(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));const w=x.program;n.updateUBOMapping(v,w);const E=t.render.frame;r[v.id]!==E&&(u(v),r[v.id]=E)}function h(v){const x=f();v.__bindingPointIndex=x;const _=i.createBuffer(),w=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const x=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,R=_.length;E<R;E++){const y=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,N=y.length;b<N;b++){const A=y[b];if(d(A,E,b,w)===!0){const I=A.__offset,D=Array.isArray(A.value)?A.value:[A.value];let U=0;for(let B=0;B<D.length;B++){const z=D[B],V=M(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,I+U,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,U),U+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,_,w){const E=v.value,R=x+"_"+_;if(w[R]===void 0)return typeof E=="number"||typeof E=="boolean"?w[R]=E:w[R]=E.clone(),!0;{const y=w[R];if(typeof E=="number"||typeof E=="boolean"){if(y!==E)return w[R]=E,!0}else if(y.equals(E)===!1)return y.copy(E),!0}return!1}function p(v){const x=v.uniforms;let _=0;const w=16;for(let R=0,y=x.length;R<y;R++){const b=Array.isArray(x[R])?x[R]:[x[R]];for(let N=0,A=b.length;N<A;N++){const I=b[N],D=Array.isArray(I.value)?I.value:[I.value];for(let U=0,B=D.length;U<B;U++){const z=D[U],V=M(z),Q=_%w,K=Q%V.boundary,ot=Q+K;_+=K,ot!==0&&w-ot<V.storage&&(_+=w-ot),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=V.storage}}}const E=_%w;return E>0&&(_+=w-E),v.__size=_,v.__cache={},this}function M(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Vt("WebGLRenderer: Unsupported uniform value type.",v),x}function g(v){const x=v.target;x.removeEventListener("dispose",g);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}const l_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Yn=null;function h_(){return Yn===null&&(Yn=new bs(l_,16,16,pr,Ai),Yn.name="DFG_LUT",Yn.minFilter=Oe,Yn.magFilter=Oe,Yn.wrapS=Mi,Yn.wrapT=Mi,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}class u_{constructor(t={}){const{canvas:e=C0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const M=d,g=new Set([Hl,Gl,Vl]),m=new Set([bn,ii,$r,Kr,kl,zl]),v=new Uint32Array(4),x=new Int32Array(4);let _=null,w=null;const E=[],R=[];let y=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let N=!1;this._outputColorSpace=un;let A=0,I=0,D=null,U=-1,B=null;const z=new xe,V=new xe;let Q=null;const K=new Ht(0);let ot=0,st=e.width,rt=e.height,ct=1,Wt=null,bt=null;const W=new xe(0,0,st,rt),et=new xe(0,0,st,rt);let it=!1;const mt=new Kl;let xt=!1,St=!1;const ee=new Kt,Ut=new L,Z=new xe,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function ft(){return D===null?ct:1}let P=n;function Pt(T,k){return e.getContext(T,k)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ol}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",ge,!1),P===null){const k="webgl2";if(P=Pt(k,T),P===null)throw Pt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw ie("WebGLRenderer: "+T.message),T}let _t,Bt,lt,C,S,F,q,$,Y,At,dt,Ft,kt,nt,ht,Ct,Lt,wt,Zt,O,pt,ut,Tt;function at(){_t=new ux(P),_t.init(),pt=new e_(P,_t),Bt=new ix(P,_t,t,pt),lt=new Qv(P,_t),Bt.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),C=new px(P),S=new kv,F=new t_(P,_t,lt,S,Bt,pt,C),q=new hx(b),$=new _m(P),ut=new ex(P,$),Y=new fx(P,$,C,ut),At=new gx(P,Y,$,ut,C),wt=new mx(P,Bt,F),ht=new sx(S),dt=new Bv(b,q,_t,Bt,ut,ht),Ft=new o_(b,S),kt=new Vv,nt=new Yv(_t),Lt=new tx(b,q,lt,At,p,c),Ct=new Jv(b,At,Bt),Tt=new c_(P,C,Bt,lt),Zt=new nx(P,_t,C),O=new dx(P,_t,C),C.programs=dt.programs,b.capabilities=Bt,b.extensions=_t,b.properties=S,b.renderLists=kt,b.shadowMap=Ct,b.state=lt,b.info=C}at(),M!==bn&&(y=new vx(M,e.width,e.height,s,r));const j=new r_(b,P);this.xr=j,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=_t.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=_t.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(T){T!==void 0&&(ct=T,this.setSize(st,rt,!1))},this.getSize=function(T){return T.set(st,rt)},this.setSize=function(T,k,X=!0){if(j.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}st=T,rt=k,e.width=Math.floor(T*ct),e.height=Math.floor(k*ct),X===!0&&(e.style.width=T+"px",e.style.height=k+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(st*ct,rt*ct).floor()},this.setDrawingBufferSize=function(T,k,X){st=T,rt=k,ct=X,e.width=Math.floor(T*X),e.height=Math.floor(k*X),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(M===bn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(z)},this.getViewport=function(T){return T.copy(W)},this.setViewport=function(T,k,X,H){T.isVector4?W.set(T.x,T.y,T.z,T.w):W.set(T,k,X,H),lt.viewport(z.copy(W).multiplyScalar(ct).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,k,X,H){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,k,X,H),lt.scissor(V.copy(et).multiplyScalar(ct).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(T){lt.setScissorTest(it=T)},this.setOpaqueSort=function(T){Wt=T},this.setTransparentSort=function(T){bt=T},this.getClearColor=function(T){return T.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,X=!0){let H=0;if(T){let G=!1;if(D!==null){const Mt=D.texture.format;G=g.has(Mt)}if(G){const Mt=D.texture.type,Et=m.has(Mt),yt=Lt.getClearColor(),It=Lt.getClearAlpha(),Nt=yt.r,qt=yt.g,$t=yt.b;Et?(v[0]=Nt,v[1]=qt,v[2]=$t,v[3]=It,P.clearBufferuiv(P.COLOR,0,v)):(x[0]=Nt,x[1]=qt,x[2]=$t,x[3]=It,P.clearBufferiv(P.COLOR,0,x))}else H|=P.COLOR_BUFFER_BIT}k&&(H|=P.DEPTH_BUFFER_BIT),X&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",ge,!1),Lt.dispose(),kt.dispose(),nt.dispose(),S.dispose(),q.dispose(),At.dispose(),ut.dispose(),Tt.dispose(),dt.dispose(),j.dispose(),j.removeEventListener("sessionstart",mh),j.removeEventListener("sessionend",gh),Ki.stop()};function Rt(T){T.preventDefault(),Bh("WebGLRenderer: Context Lost."),N=!0}function Xt(){Bh("WebGLRenderer: Context Restored."),N=!1;const T=C.autoReset,k=Ct.enabled,X=Ct.autoUpdate,H=Ct.needsUpdate,G=Ct.type;at(),C.autoReset=T,Ct.enabled=k,Ct.autoUpdate=X,Ct.needsUpdate=H,Ct.type=G}function ge(T){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function le(T){const k=T.target;k.removeEventListener("dispose",le),oi(k)}function oi(T){ci(T),S.remove(T)}function ci(T){const k=S.get(T).programs;k!==void 0&&(k.forEach(function(X){dt.releaseProgram(X)}),T.isShaderMaterial&&dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,X,H,G,Mt){k===null&&(k=tt);const Et=G.isMesh&&G.matrixWorld.determinant()<0,yt=Ld(T,k,X,H,G);lt.setMaterial(H,Et);let It=X.index,Nt=1;if(H.wireframe===!0){if(It=Y.getWireframeAttribute(X),It===void 0)return;Nt=2}const qt=X.drawRange,$t=X.attributes.position;let Ot=qt.start*Nt,fe=(qt.start+qt.count)*Nt;Mt!==null&&(Ot=Math.max(Ot,Mt.start*Nt),fe=Math.min(fe,(Mt.start+Mt.count)*Nt)),It!==null?(Ot=Math.max(Ot,0),fe=Math.min(fe,It.count)):$t!=null&&(Ot=Math.max(Ot,0),fe=Math.min(fe,$t.count));const Ae=fe-Ot;if(Ae<0||Ae===1/0)return;ut.setup(G,H,yt,X,It);let be,de=Zt;if(It!==null&&(be=$.get(It),de=O,de.setIndex(be)),G.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*ft()),de.setMode(P.LINES)):de.setMode(P.TRIANGLES);else if(G.isLine){let Je=H.linewidth;Je===void 0&&(Je=1),lt.setLineWidth(Je*ft()),G.isLineSegments?de.setMode(P.LINES):G.isLineLoop?de.setMode(P.LINE_LOOP):de.setMode(P.LINE_STRIP)}else G.isPoints?de.setMode(P.POINTS):G.isSprite&&de.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)fo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))de.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Je=G._multiDrawStarts,Dt=G._multiDrawCounts,gn=G._multiDrawCount,ae=It?$.get(It).bytesPerElement:1,Fn=S.get(H).currentProgram.getUniforms();for(let Xn=0;Xn<gn;Xn++)Fn.setValue(P,"_gl_DrawID",Xn),de.render(Je[Xn]/ae,Dt[Xn])}else if(G.isInstancedMesh)de.renderInstances(Ot,Ae,G.count);else if(X.isInstancedBufferGeometry){const Je=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Dt=Math.min(X.instanceCount,Je);de.renderInstances(Ot,Ae,Dt)}else de.render(Ot,Ae)};function ph(T,k,X){T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=mn,T.needsUpdate=!0,pa(T,k,X),T.side=Yi,T.needsUpdate=!0,pa(T,k,X),T.side=sn):pa(T,k,X)}this.compile=function(T,k,X=null){X===null&&(X=T),w=nt.get(X),w.init(k),R.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),T!==X&&T.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights();const H=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const Mt=G.material;if(Mt)if(Array.isArray(Mt))for(let Et=0;Et<Mt.length;Et++){const yt=Mt[Et];ph(yt,X,G),H.add(yt)}else ph(Mt,X,G),H.add(Mt)}),w=R.pop(),H},this.compileAsync=function(T,k,X=null){const H=this.compile(T,k,X);return new Promise(G=>{function Mt(){if(H.forEach(function(Et){S.get(Et).currentProgram.isReady()&&H.delete(Et)}),H.size===0){G(T);return}setTimeout(Mt,10)}_t.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let To=null;function Pd(T){To&&To(T)}function mh(){Ki.stop()}function gh(){Ki.start()}const Ki=new sd;Ki.setAnimationLoop(Pd),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(T){To=T,j.setAnimationLoop(T),T===null?Ki.stop():Ki.start()},j.addEventListener("sessionstart",mh),j.addEventListener("sessionend",gh),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;const X=j.enabled===!0&&j.isPresenting===!0,H=y!==null&&(D===null||X)&&y.begin(b,D);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,k,D),w=nt.get(T,R.length),w.init(k),R.push(w),ee.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),mt.setFromProjectionMatrix(ee,ti,k.reversedDepth),St=this.localClippingEnabled,xt=ht.init(this.clippingPlanes,St),_=kt.get(T,E.length),_.init(),E.push(_),j.enabled===!0&&j.isPresenting===!0){const Et=b.xr.getDepthSensingMesh();Et!==null&&Ao(Et,k,-1/0,b.sortObjects)}Ao(T,k,0,b.sortObjects),_.finish(),b.sortObjects===!0&&_.sort(Wt,bt),J=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,J&&Lt.addToRenderList(_,T),this.info.render.frame++,xt===!0&&ht.beginShadows();const G=w.state.shadowsArray;if(Ct.render(G,T,k),xt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&y.hasRenderPass())===!1){const Et=_.opaque,yt=_.transmissive;if(w.setupLights(),k.isArrayCamera){const It=k.cameras;if(yt.length>0)for(let Nt=0,qt=It.length;Nt<qt;Nt++){const $t=It[Nt];vh(Et,yt,T,$t)}J&&Lt.render(T);for(let Nt=0,qt=It.length;Nt<qt;Nt++){const $t=It[Nt];xh(_,T,$t,$t.viewport)}}else yt.length>0&&vh(Et,yt,T,k),J&&Lt.render(T),xh(_,T,k)}D!==null&&I===0&&(F.updateMultisampleRenderTarget(D),F.updateRenderTargetMipmap(D)),H&&y.end(b),T.isScene===!0&&T.onAfterRender(b,T,k),ut.resetDefaultState(),U=-1,B=null,R.pop(),R.length>0?(w=R[R.length-1],xt===!0&&ht.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?_=E[E.length-1]:_=null};function Ao(T,k,X,H){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||mt.intersectsSprite(T)){H&&Z.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ee);const Et=At.update(T),yt=T.material;yt.visible&&_.push(T,Et,yt,X,Z.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||mt.intersectsObject(T))){const Et=At.update(T),yt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Z.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Z.copy(Et.boundingSphere.center)),Z.applyMatrix4(T.matrixWorld).applyMatrix4(ee)),Array.isArray(yt)){const It=Et.groups;for(let Nt=0,qt=It.length;Nt<qt;Nt++){const $t=It[Nt],Ot=yt[$t.materialIndex];Ot&&Ot.visible&&_.push(T,Et,Ot,X,Z.z,$t)}}else yt.visible&&_.push(T,Et,yt,X,Z.z,null)}}const Mt=T.children;for(let Et=0,yt=Mt.length;Et<yt;Et++)Ao(Mt[Et],k,X,H)}function xh(T,k,X,H){const{opaque:G,transmissive:Mt,transparent:Et}=T;w.setupLightsView(X),xt===!0&&ht.setGlobalState(b.clippingPlanes,X),H&&lt.viewport(z.copy(H)),G.length>0&&da(G,k,X),Mt.length>0&&da(Mt,k,X),Et.length>0&&da(Et,k,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function vh(T,k,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){const Ot=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new ni(1,1,{generateMipmaps:!0,type:Ot?Ai:bn,minFilter:yi,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace})}const Mt=w.state.transmissionRenderTarget[H.id],Et=H.viewport||z;Mt.setSize(Et.z*b.transmissionResolutionScale,Et.w*b.transmissionResolutionScale);const yt=b.getRenderTarget(),It=b.getActiveCubeFace(),Nt=b.getActiveMipmapLevel();b.setRenderTarget(Mt),b.getClearColor(K),ot=b.getClearAlpha(),ot<1&&b.setClearColor(16777215,.5),b.clear(),J&&Lt.render(X);const qt=b.toneMapping;b.toneMapping=ei;const $t=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),xt===!0&&ht.setGlobalState(b.clippingPlanes,H),da(T,X,H),F.updateMultisampleRenderTarget(Mt),F.updateRenderTargetMipmap(Mt),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let fe=0,Ae=k.length;fe<Ae;fe++){const be=k[fe],{object:de,geometry:Je,material:Dt,group:gn}=be;if(Dt.side===sn&&de.layers.test(H.layers)){const ae=Dt.side;Dt.side=mn,Dt.needsUpdate=!0,_h(de,X,H,Je,Dt,gn),Dt.side=ae,Dt.needsUpdate=!0,Ot=!0}}Ot===!0&&(F.updateMultisampleRenderTarget(Mt),F.updateRenderTargetMipmap(Mt))}b.setRenderTarget(yt,It,Nt),b.setClearColor(K,ot),$t!==void 0&&(H.viewport=$t),b.toneMapping=qt}function da(T,k,X){const H=k.isScene===!0?k.overrideMaterial:null;for(let G=0,Mt=T.length;G<Mt;G++){const Et=T[G],{object:yt,geometry:It,group:Nt}=Et;let qt=Et.material;qt.allowOverride===!0&&H!==null&&(qt=H),yt.layers.test(X.layers)&&_h(yt,k,X,It,qt,Nt)}}function _h(T,k,X,H,G,Mt){T.onBeforeRender(b,k,X,H,G,Mt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(b,k,X,H,T,Mt),G.transparent===!0&&G.side===sn&&G.forceSinglePass===!1?(G.side=mn,G.needsUpdate=!0,b.renderBufferDirect(X,k,H,G,T,Mt),G.side=Yi,G.needsUpdate=!0,b.renderBufferDirect(X,k,H,G,T,Mt),G.side=sn):b.renderBufferDirect(X,k,H,G,T,Mt),T.onAfterRender(b,k,X,H,G,Mt)}function pa(T,k,X){k.isScene!==!0&&(k=tt);const H=S.get(T),G=w.state.lights,Mt=w.state.shadowsArray,Et=G.state.version,yt=dt.getParameters(T,G.state,Mt,k,X),It=dt.getProgramCacheKey(yt);let Nt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;const qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=q.get(T.envMap||H.environment,qt),H.envMapRotation=H.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",le),Nt=new Map,H.programs=Nt);let $t=Nt.get(It);if($t!==void 0){if(H.currentProgram===$t&&H.lightsStateVersion===Et)return yh(T,yt),$t}else yt.uniforms=dt.getUniforms(T),T.onBeforeCompile(yt,b),$t=dt.acquireProgram(yt,It),Nt.set(It,$t),H.uniforms=yt.uniforms;const Ot=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=ht.uniform),yh(T,yt),H.needsLights=Dd(T),H.lightsStateVersion=Et,H.needsLights&&(Ot.ambientLightColor.value=G.state.ambient,Ot.lightProbe.value=G.state.probe,Ot.directionalLights.value=G.state.directional,Ot.directionalLightShadows.value=G.state.directionalShadow,Ot.spotLights.value=G.state.spot,Ot.spotLightShadows.value=G.state.spotShadow,Ot.rectAreaLights.value=G.state.rectArea,Ot.ltc_1.value=G.state.rectAreaLTC1,Ot.ltc_2.value=G.state.rectAreaLTC2,Ot.pointLights.value=G.state.point,Ot.pointLightShadows.value=G.state.pointShadow,Ot.hemisphereLights.value=G.state.hemi,Ot.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ot.spotLightMatrix.value=G.state.spotLightMatrix,Ot.spotLightMap.value=G.state.spotLightMap,Ot.pointShadowMatrix.value=G.state.pointShadowMatrix),H.currentProgram=$t,H.uniformsList=null,$t}function Mh(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=to.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function yh(T,k){const X=S.get(T);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Ld(T,k,X,H,G){k.isScene!==!0&&(k=tt),F.resetTextureUnits();const Mt=k.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,yt=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:mr,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Nt=q.get(H.envMap||Et,It),qt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$t=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ot=!!X.morphAttributes.position,fe=!!X.morphAttributes.normal,Ae=!!X.morphAttributes.color;let be=ei;H.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(be=b.toneMapping);const de=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Je=de!==void 0?de.length:0,Dt=S.get(H),gn=w.state.lights;if(xt===!0&&(St===!0||T!==B)){const ze=T===B&&H.id===U;ht.setState(H,T,ze)}let ae=!1;H.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==gn.state.version||Dt.outputColorSpace!==yt||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Nt||H.fog===!0&&Dt.fog!==Mt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ht.numPlanes||Dt.numIntersection!==ht.numIntersection)||Dt.vertexAlphas!==qt||Dt.vertexTangents!==$t||Dt.morphTargets!==Ot||Dt.morphNormals!==fe||Dt.morphColors!==Ae||Dt.toneMapping!==be||Dt.morphTargetsCount!==Je)&&(ae=!0):(ae=!0,Dt.__version=H.version);let Fn=Dt.currentProgram;ae===!0&&(Fn=pa(H,k,G));let Xn=!1,Ji=!1,Rs=!1;const pe=Fn.getUniforms(),qe=Dt.uniforms;if(lt.useProgram(Fn.program)&&(Xn=!0,Ji=!0,Rs=!0),H.id!==U&&(U=H.id,Ji=!0),Xn||B!==T){lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),pe.setValue(P,"projectionMatrix",T.projectionMatrix),pe.setValue(P,"viewMatrix",T.matrixWorldInverse);const Ii=pe.map.cameraPosition;Ii!==void 0&&Ii.setValue(P,Ut.setFromMatrixPosition(T.matrixWorld)),Bt.logarithmicDepthBuffer&&pe.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&pe.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),B!==T&&(B=T,Ji=!0,Rs=!0)}if(Dt.needsLights&&(gn.state.directionalShadowMap.length>0&&pe.setValue(P,"directionalShadowMap",gn.state.directionalShadowMap,F),gn.state.spotShadowMap.length>0&&pe.setValue(P,"spotShadowMap",gn.state.spotShadowMap,F),gn.state.pointShadowMap.length>0&&pe.setValue(P,"pointShadowMap",gn.state.pointShadowMap,F)),G.isSkinnedMesh){pe.setOptional(P,G,"bindMatrix"),pe.setOptional(P,G,"bindMatrixInverse");const ze=G.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),pe.setValue(P,"boneTexture",ze.boneTexture,F))}G.isBatchedMesh&&(pe.setOptional(P,G,"batchingTexture"),pe.setValue(P,"batchingTexture",G._matricesTexture,F),pe.setOptional(P,G,"batchingIdTexture"),pe.setValue(P,"batchingIdTexture",G._indirectTexture,F),pe.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&pe.setValue(P,"batchingColorTexture",G._colorsTexture,F));const Li=X.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&wt.update(G,X,Fn),(Ji||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,pe.setValue(P,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(qe.envMapIntensity.value=k.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=h_()),Ji&&(pe.setValue(P,"toneMappingExposure",b.toneMappingExposure),Dt.needsLights&&Id(qe,Rs),Mt&&H.fog===!0&&Ft.refreshFogUniforms(qe,Mt),Ft.refreshMaterialUniforms(qe,H,ct,rt,w.state.transmissionRenderTarget[T.id]),to.upload(P,Mh(Dt),qe,F)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(to.upload(P,Mh(Dt),qe,F),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&pe.setValue(P,"center",G.center),pe.setValue(P,"modelViewMatrix",G.modelViewMatrix),pe.setValue(P,"normalMatrix",G.normalMatrix),pe.setValue(P,"modelMatrix",G.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const ze=H.uniformsGroups;for(let Ii=0,Ps=ze.length;Ii<Ps;Ii++){const Sh=ze[Ii];Tt.update(Sh,Fn),Tt.bind(Sh,Fn)}}return Fn}function Id(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Dd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,k,X){const H=S.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),S.get(T.texture).__webglTexture=k,S.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){const X=S.get(T);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};const Ud=P.createFramebuffer();this.setRenderTarget=function(T,k=0,X=0){D=T,A=k,I=X;let H=null,G=!1,Mt=!1;if(T){const yt=S.get(T);if(yt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(P.FRAMEBUFFER,yt.__webglFramebuffer),z.copy(T.viewport),V.copy(T.scissor),Q=T.scissorTest,lt.viewport(z),lt.scissor(V),lt.setScissorTest(Q),U=-1;return}else if(yt.__webglFramebuffer===void 0)F.setupRenderTarget(T);else if(yt.__hasExternalTextures)F.rebindTextures(T,S.get(T.texture).__webglTexture,S.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const qt=T.depthTexture;if(yt.__boundDepthTexture!==qt){if(qt!==null&&S.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(T)}}const It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Mt=!0);const Nt=S.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?H=Nt[k][X]:H=Nt[k],G=!0):T.samples>0&&F.useMultisampledRTT(T)===!1?H=S.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?H=Nt[X]:H=Nt,z.copy(T.viewport),V.copy(T.scissor),Q=T.scissorTest}else z.copy(W).multiplyScalar(ct).floor(),V.copy(et).multiplyScalar(ct).floor(),Q=it;if(X!==0&&(H=Ud),lt.bindFramebuffer(P.FRAMEBUFFER,H)&&lt.drawBuffers(T,H),lt.viewport(z),lt.scissor(V),lt.setScissorTest(Q),G){const yt=S.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,yt.__webglTexture,X)}else if(Mt){const yt=k;for(let It=0;It<T.textures.length;It++){const Nt=S.get(T.textures[It]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+It,Nt.__webglTexture,X,yt)}}else if(T!==null&&X!==0){const yt=S.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yt.__webglTexture,X)}U=-1},this.readRenderTargetPixels=function(T,k,X,H,G,Mt,Et,yt=0){if(!(T&&T.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=S.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(It=It[Et]),It){lt.bindFramebuffer(P.FRAMEBUFFER,It);try{const Nt=T.textures[yt],qt=Nt.format,$t=Nt.type;if(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+yt),!Bt.textureFormatReadable(qt)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable($t)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-H&&X>=0&&X<=T.height-G&&P.readPixels(k,X,H,G,pt.convert(qt),pt.convert($t),Mt)}finally{const Nt=D!==null?S.get(D).__webglFramebuffer:null;lt.bindFramebuffer(P.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,k,X,H,G,Mt,Et,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=S.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(It=It[Et]),It)if(k>=0&&k<=T.width-H&&X>=0&&X<=T.height-G){lt.bindFramebuffer(P.FRAMEBUFFER,It);const Nt=T.textures[yt],qt=Nt.format,$t=Nt.type;if(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+yt),!Bt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ot=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ot),P.bufferData(P.PIXEL_PACK_BUFFER,Mt.byteLength,P.STREAM_READ),P.readPixels(k,X,H,G,pt.convert(qt),pt.convert($t),0);const fe=D!==null?S.get(D).__webglFramebuffer:null;lt.bindFramebuffer(P.FRAMEBUFFER,fe);const Ae=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await R0(P,Ae,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ot),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Mt),P.deleteBuffer(Ot),P.deleteSync(Ae),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,X=0){const H=Math.pow(2,-X),G=Math.floor(T.image.width*H),Mt=Math.floor(T.image.height*H),Et=k!==null?k.x:0,yt=k!==null?k.y:0;F.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Et,yt,G,Mt),lt.unbindTexture()};const Nd=P.createFramebuffer(),Fd=P.createFramebuffer();this.copyTextureToTexture=function(T,k,X=null,H=null,G=0,Mt=0){let Et,yt,It,Nt,qt,$t,Ot,fe,Ae;const be=T.isCompressedTexture?T.mipmaps[Mt]:T.image;if(X!==null)Et=X.max.x-X.min.x,yt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Nt=X.min.x,qt=X.min.y,$t=X.isBox3?X.min.z:0;else{const qe=Math.pow(2,-G);Et=Math.floor(be.width*qe),yt=Math.floor(be.height*qe),T.isDataArrayTexture?It=be.depth:T.isData3DTexture?It=Math.floor(be.depth*qe):It=1,Nt=0,qt=0,$t=0}H!==null?(Ot=H.x,fe=H.y,Ae=H.z):(Ot=0,fe=0,Ae=0);const de=pt.convert(k.format),Je=pt.convert(k.type);let Dt;k.isData3DTexture?(F.setTexture3D(k,0),Dt=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(F.setTexture2DArray(k,0),Dt=P.TEXTURE_2D_ARRAY):(F.setTexture2D(k,0),Dt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);const gn=P.getParameter(P.UNPACK_ROW_LENGTH),ae=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Fn=P.getParameter(P.UNPACK_SKIP_PIXELS),Xn=P.getParameter(P.UNPACK_SKIP_ROWS),Ji=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),P.pixelStorei(P.UNPACK_SKIP_ROWS,qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$t);const Rs=T.isDataArrayTexture||T.isData3DTexture,pe=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){const qe=S.get(T),Li=S.get(k),ze=S.get(qe.__renderTarget),Ii=S.get(Li.__renderTarget);lt.bindFramebuffer(P.READ_FRAMEBUFFER,ze.__webglFramebuffer),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ii.__webglFramebuffer);for(let Ps=0;Ps<It;Ps++)Rs&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S.get(T).__webglTexture,G,$t+Ps),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S.get(k).__webglTexture,Mt,Ae+Ps)),P.blitFramebuffer(Nt,qt,Et,yt,Ot,fe,Et,yt,P.DEPTH_BUFFER_BIT,P.NEAREST);lt.bindFramebuffer(P.READ_FRAMEBUFFER,null),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||S.has(T)){const qe=S.get(T),Li=S.get(k);lt.bindFramebuffer(P.READ_FRAMEBUFFER,Nd),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Fd);for(let ze=0;ze<It;ze++)Rs?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qe.__webglTexture,G,$t+ze):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qe.__webglTexture,G),pe?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Li.__webglTexture,Mt,Ae+ze):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Li.__webglTexture,Mt),G!==0?P.blitFramebuffer(Nt,qt,Et,yt,Ot,fe,Et,yt,P.COLOR_BUFFER_BIT,P.NEAREST):pe?P.copyTexSubImage3D(Dt,Mt,Ot,fe,Ae+ze,Nt,qt,Et,yt):P.copyTexSubImage2D(Dt,Mt,Ot,fe,Nt,qt,Et,yt);lt.bindFramebuffer(P.READ_FRAMEBUFFER,null),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else pe?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Dt,Mt,Ot,fe,Ae,Et,yt,It,de,Je,be.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(Dt,Mt,Ot,fe,Ae,Et,yt,It,de,be.data):P.texSubImage3D(Dt,Mt,Ot,fe,Ae,Et,yt,It,de,Je,be):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Mt,Ot,fe,Et,yt,de,Je,be.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Mt,Ot,fe,be.width,be.height,de,be.data):P.texSubImage2D(P.TEXTURE_2D,Mt,Ot,fe,Et,yt,de,Je,be);P.pixelStorei(P.UNPACK_ROW_LENGTH,gn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ae),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ji),Mt===0&&k.generateMipmaps&&P.generateMipmap(Dt),lt.unbindTexture()},this.initRenderTarget=function(T){S.get(T).__webglFramebuffer===void 0&&F.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?F.setTextureCube(T,0):T.isData3DTexture?F.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?F.setTexture2DArray(T,0):F.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){A=0,I=0,D=null,lt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const Zs=new L(0,1,0),f_=new L(0,0,1),_n=new L,Pr=new L,pi=new _e,d_=new je({color:6821911,transparent:!0,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:sn});class p_{root=new In;spots=new Ri(new Jl(1,9),d_,56);drops=new Ri(new Es(1,0),new je({color:9181973}),28);pool=Array.from({length:28},()=>({pos:new L,v:new L,r:0}));marks=Array.from({length:56},()=>({pos:new L,normal:new L,r:0,aspect:1,box:void 0,id:void 0}));force=0;bursts=0;age=0;last=new L;count=0;constructor(){this.root.add(this.spots,this.drops),this.spots.frustumCulled=this.drops.frustumCulled=!1,this.clear()}clear(){this.age=this.force=this.bursts=this.count=this.spots.count=this.drops.count=0,this.root.visible=!1;for(const t of this.pool)t.r=0;for(const t of this.marks)t.box=void 0}begin(t,e){this.clear(),!(!e||!t.fatal||t.speed<9||t.strength<.65)&&(this.force=t.strength*Math.min(1,(t.speed-7)/13),this.root.visible=!0,this.last.set(0,10,0))}mark(t,e,n,s,r){if(this.count>=this.marks.length)return;const a=this.marks[this.count++];a.box=r,a.id=r?.id,a.pos.copy(t),a.normal.copy(e),a.r=n,a.aspect=s,r&&(a.pos.x-=r.x,a.pos.z-=r.z,a.pos.applyAxisAngle(Zs,-r.yaw),a.normal.applyAxisAngle(Zs,-r.yaw),Math.abs(a.normal.y)<.5&&(Math.abs(a.normal.x)>.7?a.pos.x=Math.sign(a.normal.x)*r.halfWidth:a.pos.z=Math.sign(a.normal.z)*r.halfDepth))}step(t,e,n,s,r){if(this.force){if(this.age+=t,s&&s.speed>2.1&&this.bursts<2&&(this.bursts===0||this.age>.33)){const a=this.force*Math.min(1,s.speed/5),o=Math.ceil((this.bursts?6:15)*a);this.bursts++,s.box&&this.mark(s.point,s.normal,.047*a,1.36,s.box);let c=0;for(const l of this.pool)if(!l.r&&(l.pos.copy(s.point).addScaledVector(s.normal,.025),l.v.set(e.vx*.26+e.nx+Math.random()*1.55-.78,.34+Math.random()*1.2,-e.speed*.145+e.nz+Math.random()-.5).addScaledVector(s.normal,.68).multiplyScalar(.66+.42*a),l.r=.006+.011*Math.random()*a,++c===o))break;s.speed=0}for(const a of this.pool){if(!a.r)continue;a.v.y-=9.81*t,a.pos.addScaledVector(a.v,t);const o=r(a.pos.z,a.pos.x);a.pos.y<=o&&(a.pos.y=o+.007,this.mark(a.pos,Zs,a.r*1.24,1+Math.random()*.69),a.r=0)}this.bursts&&this.age>.26&&n.y-r(n.z,n.x)<.42&&n.distanceToSquared(this.last)>.19&&(this.last.copy(n),_n.copy(n),_n.x+=.11*(Math.random()-.5),_n.y=r(_n.z,_n.x)+.008,this.mark(_n,Zs,.01+this.force*.016,1.8+Math.random()*1.6))}}draw(t){if(this.force){this.spots.count=this.drops.count=0;for(let e=0;e<this.count;e++){const n=this.marks[e],s=n.box;if(_n.copy(n.pos),Pr.copy(n.normal),s){if(s.id!==n.id)continue;_n.applyAxisAngle(Zs,s.yaw),_n.x+=s.x,_n.z+=s.z,Pr.applyAxisAngle(Zs,s.yaw)}else Pr.set(0,1,(t(_n.z-.15)-t(_n.z+.15))/.3).normalize();pi.position.copy(_n).addScaledVector(Pr,.002),pi.quaternion.setFromUnitVectors(f_,Pr),pi.scale.set(n.r,n.r*n.aspect,1),pi.updateMatrix(),this.spots.setMatrixAt(this.spots.count++,pi.matrix)}for(const e of this.pool)e.r&&(pi.position.copy(e.pos),pi.scale.setScalar(e.r*.74),pi.updateMatrix(),this.drops.setMatrixAt(this.drops.count++,pi.matrix));this.spots.instanceMatrix.needsUpdate=this.drops.instanceMatrix.needsUpdate=!0}}}function rh(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function ua(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function fa(i,t=!1){const e=new _p(i.canvas);return e.colorSpace=un,t&&(e.wrapS=e.wrapT=Ss),e.anisotropy=4,e}function Tn(i,t,e,n,s,r,a=1){i.strokeStyle=r,i.lineWidth=a,i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}function hd(i,t){const{width:e,height:n}=i.canvas,s=i.getImageData(0,0,e,n),r=s.data,a=rh(493);for(let o=0;o<r.length;o+=4){const c=(a()+a()-1)*t;r[o]+=c,r[o+1]+=c,r[o+2]+=c}i.putImageData(s,0,0)}function m_(){const i=ua(384,384),t=rh(225);i.fillStyle="#808080",i.fillRect(0,0,384,384);for(let n=0;n<18e3;n++){const s=t()*384,r=t()*384,a=.25+t()**3*2.3;i.fillStyle=t()<.7?"#1212124b":"#eeeeee76",i.fillRect(s,r,a,a*.71),i.fillStyle="#f1f1f152",i.fillRect(s-1,r-1,a,.45)}hd(i,61);const e=fa(i,!0);return e.colorSpace="",e}function g_(){const i=ua(512,512),t=rh(1853);i.fillStyle="#76736a",i.fillRect(0,0,512,512);for(let n=0;n<16;n++)for(let s=-1;s<8;s++){const r=s*64+n%2*32,a=n*32;i.fillStyle="hsl("+(24+t()*25)+",9%,"+(62+t()*10)+"%)",i.fillRect(r+1,a+1,63,31),Tn(i,r+1,a+2,r+63,a+2,"#e2ded5",1.3)}for(const n of[8,95])for(let s=0;s<(n===8?8:16);s++){const r=n===8?64:32,a=n===8?24:21;if(i.fillStyle="#6f716a",i.fillRect(n-1,s*r,a+2,r),i.fillStyle=n===8?"#bcb9af":"#b09967",i.fillRect(n,s*r+1,a,r-2),n===95)for(let o=0;o<4;o++)Tn(i,n+3+o*5,s*r+3,n+3+o*5,s*r+r-3,"#817452",2)}for(let n=0;n<8;n++)i.fillStyle=n%3?"#b2aea1":"#a19e93",i.fillRect(0,n*64,8,63);const e=i.createLinearGradient(0,0,512,0);return e.addColorStop(0,"#322c2700"),e.addColorStop(.46,"#37302709"),e.addColorStop(.96,"#17203094"),i.fillStyle=e,i.fillRect(0,0,512,512),hd(i,31),fa(i,!0)}function x_(){const i=ua(512,128);for(let t=0;t<16;t++){const e=16+t*32;Tn(i,e,3,e,125,"#444b4c",3.5),Tn(i,e-1,3,e-1,125,"#858684",1),t%2===0?(Tn(i,e,60,e+32,14,"#495250",3),Tn(i,e,60,e+32,105,"#404d50",3)):(Tn(i,e,14,e+32,60,"#495250",3),Tn(i,e,105,e+32,60,"#404d50",3))}return Tn(i,0,13,512,13,"#414b4a",4),Tn(i,0,106,512,106,"#414b4a",4),fa(i)}function v_(){const i=ua(512,190);return i.fillStyle="#205184",i.fillRect(0,0,512,190),i.strokeStyle="white",i.lineWidth=5,i.strokeRect(7,7,498,176),i.fillStyle="white",i.font="bold 55px Arial",i.fillText("Beşiktaş",35,79),i.fillText("Ortaköy",35,149),i.fillRect(420,54,11,93),Tn(i,396,82,425,47,"white",11),Tn(i,454,82,425,47,"white",11),i.fillStyle="#23634d",i.fillRect(289,34,87,52),i.font="bold 32px Arial",i.fillStyle="white",i.fillText("E-5",304,71),fa(i)}function ah(){const i=ua(128,128),t=i.createRadialGradient(64,64,0,64,64,63);return t.addColorStop(0,"#070b19d0"),t.addColorStop(.56,"#070b1963"),t.addColorStop(1,"#10172500"),i.fillStyle=t,i.fillRect(0,0,128,128),fa(i)}const wl=78,oh=i=>(i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),(i^i>>>16)>>>0),Hu=[10048324,4153955,16051420,5793607,12747846,7767445,3424084,10455157,5785666],Wu=[3553080,3623006,7038555,3686214,4538430,5728377],Xu=[13207136,14261112,10906702,14723453,13012848],qu=[3418145,6571569,2565664,4403239,8880250],__=new L(0,1,0),Mc=new L,ki=new _e,as=[-1,1],Yu=Math.PI*2;class M_{parts=Array.from({length:wl},()=>new Kt);colors=new Uint32Array(wl);shoes=[new L,new L];count=0;id=0;activity="walk";scale=1;width=1;x=0;station=0;yaw=0;lastUpdate=-1/0;visible=!1;detailed=!1;dog=!1;dogMode="walk";dogX=0;dogZ=1.24;dogScale=1;elder=!1;suit=!1;shirt=0;pants=0;skin=0;hair=0;style=0;offset=0;assign(t,e){const n=oh(t+175);this.id=t,this.activity=e,this.lastUpdate=-1/0,this.style=e==="couple"?t%16===1?5:2:n%8,this.dog=e==="walk"&&(t&15)===4&&Math.abs(Math.floor(t/16))%3===0,this.dogScale=.72+.37*((n>>>10)%4)/3,this.elder=e!=="run"&&!this.dog&&this.style===4,this.suit=e==="walk"&&!this.dog&&(this.style===0||this.style===6),this.offset=n%251*.114,this.shirt=e==="run"?4216938:Hu[(n>>>4)%Hu.length],this.suit&&(this.shirt=3357770),this.pants=Wu[(n>>>9)%Wu.length],this.skin=Xu[(n>>>13)%Xu.length],this.hair=qu[(n>>>17)%qu.length],this.elder&&(this.hair=11511709),this.suit&&(this.pants=this.shirt),this.scale=.907+.157*((n>>>20)%101)/100,this.elder&&(this.scale*=.96),this.width=(e==="run"?.86:.9)+(n>>>14)%9*.032}store(t){ki.updateMatrix(),this.parts[this.count].copy(ki.matrix),this.colors[this.count++]=t}solid(t,e,n,s,r,a,o,c=0,l=0,h=0){ki.position.set(t,e,n),ki.scale.set(s,r,a),ki.rotation.set(c,l,h,"YXZ"),this.store(o)}link(t,e,n,s,r,a,o,c,l=o){Mc.set(s-t,r-e,a-n),ki.position.set((t+s)*.5,(e+r)*.5,(n+a)*.5),ki.scale.set(o,Mc.length()+o*.23,l),ki.quaternion.setFromUnitVectors(__,Mc.normalize()),this.store(c)}pose(t,e,n,s){this.count=0,this.lastUpdate=t,this.detailed=s;const{activity:r,width:a,style:o,skin:c,shirt:l,pants:h,hair:f,offset:u}=this,d=r==="sit",p=r==="run",M=r==="fish",g=e>0,m=!p&&(o===0||o===4||M),v=!m&&(p||o===1||o===3),x=o===1||o===5||o===6,_=p&&(o&1)===0,w=t*1.92+u,E=Math.sin(w),R=(p?2.04:this.elder?1.14:1.31+.022*o)*this.scale,y=t*e/R+u,b=y%1*Yu,N=g?Math.cos(2*b)*(p?-.043:-.019):.002*E,A=g?.024*Math.sin(b):.012*Math.sin(t+u),I=d?.555/this.scale:(g?.894:.929)+N,D=(d?.102:p?.133:M?.072:this.elder?.138:.034)+.006*E,U=I+.493+.005*E,B=(x?.175:.195)*a,z=g?.054*Math.cos(b):.016*Math.sin(w*.65),V=M?.5+.105*Math.sin(.94*t+u)+.16*Math.pow(Math.max(0,Math.sin(.67*t+u)),9):0;for(const ct of as){const Wt=(y+(ct===1?.5:0))%1,bt=p?.344:.54,W=Math.max(0,(Wt-bt)/(1-bt)),et=Math.sin(W*Math.PI),it=Wt<=bt?(.5*bt-Wt)*R/this.scale:((W*W*(3-2*W)-.5)*bt-.035*Math.sin(Yu*W))*R/this.scale,mt=g?it:d?.51+ct*.047:ct*.073,xt=g?et*(1.46-W)*(p?.294:.112):0,St=.092+xt-n*Math.cos(this.yaw)*mt,ee=I-St,Ut=mt,Z=Math.hypot(ee,Ut),tt=Math.sqrt(Math.max(4e-4,.423**2-.25*Z*Z))/Z,J=(I+St)*.5+Ut*tt,ft=.5*mt+ee*tt,P=ct*(g?.088:.115);this.link(P,J,ft,A+ct*.083*a,I,0,.159*a,h,.177*a),this.link(P*1.06,St,mt,P,J,ft,.113*a,_?c:h,.127*a);const Pt=g?et*(p?.84:.43)*(1-W):0;this.shoes[ct<0?0:1].set(P*1.06,xt,mt+.047),this.solid(P*1.06,St-.034,mt+.042,.11,.108,.256,p?12434352:3420979,Pt,ct*.055),s&&(this.solid(P*1.06,St-.073,mt+.051,.116,.033,.26,12367272,Pt),_&&this.solid(P,St+.056,mt,.109,.091,.109,15197657))}if(this.solid(A,I-.003,0,.351*a,.198,.238,h),m&&!d&&this.solid(A,I-.032,0,.384*a,.281,.298,l),this.link(A,I-.011,0,A*.6,U+.022,D,(x?.335:.382)*a,l,(m?.289:.247)*a),s&&(this.solid(A*.61,U-.028,D,B*2+.038,.154,.227,l),p&&(this.solid(A,I+.132,.024,.366*a,.044,.256,10900530),this.solid(A*.6,U-.152,D+.115,.157,.084,.019,15000028,.23)),o===5&&!p&&(this.solid(A*.6,U+.043,D,.241,.091,.247,12947022),this.link(A+.034,U-.27,D+.117,A+.025,U+.043,D+.104,.069,12352323,.035)),(m||o===2)&&(this.link(A,I+.013,.133*a,A*.6,U,D+.134*a,.018,3159607),this.solid(A*.61,U+.038,D,.211,.068,.216,m?4604988:12696747)),(o===2||o===5)&&g&&!p&&(this.solid(A,I+.313,D-.198,.286,.367,.161,4341047,.1),this.solid(A,I+.242,D-.273,.227,.151,.07,5852224,.1)),o===3&&!g&&!d&&this.solid(A+.188,I-.065,.05,.117,.205,.242,6768181,-.11)),s&&this.suit){this.link(0,U+.035,D+.1,0,U-.237,D+.103,.084,15327959,.033),this.link(0,U+.033,D+.124,0,U-.177,D+.126,.043,7684148,.024);for(const ct of as)this.link(.093*ct,U+.03,D+.1,0,U-.21,D+.107,.047,4608096,.034)}s&&this.elder&&(this.solid(A*.6,U+.01,D-.041,.395,.11,.242,6643283),this.solid(A*.6,U-.15,D-.123,.316,.259,.153,l,.23));const Q=r==="phone"?.44+.058*E:r==="talk"?.075*E:.055+.026*E,K=.198*Math.sin(t*.77+u)+(r==="couple"?-.34:0),ot=A*.5,st=U+.232,rt=D+.03+.115*Q;if(this.link(A*.6,U,D,ot,st-.076,rt,.115,c),this.solid(ot,st,rt,.179,.223,.197,c,Q,K),this.solid(ot,st+.076,rt-.024,.192,.118,.211,f,Q,K),s){this.solid(ot,st+.019,rt-.084,.172,.157,.079,f,Q,K),this.solid(ot+.096*K,st-.019,rt+.095,.035,.051,.043,c,Q,K);for(const ct of as)this.solid(ot+.085*ct,st-.013,rt-.01,.032,.056,.04,c),this.solid(ot+.035*ct+K*.088,st+.012-Q*.083,rt+.086-ct*K*.035,.046,.009,.021,5258291,Q,K);if(o===6)for(const ct of as)this.solid(ot+ct*.08,st-.047,rt-.055,.083,.241,.136,f,.14);else x?(this.solid(ot,st+.027,rt-.129,.112,.13,.095,f),this.solid(ot,st-.068,rt-.156,.078,.18,.086,f,.28+.14*z)):M||o===7?(this.solid(ot,st+.103,rt,.215,.104,.23,3424842),this.solid(ot,st+.071,rt+.1,.204,.021,.184,2700864,.09)):o===0&&this.solid(ot,st-.078,rt+.032,.165,.071,.142,f,Q)}for(const ct of as){const Wt=A*.6+ct*B,bt=ct*Math.cos(b-.095),W=Wt+ct*(.034+.012*E),et=U-(d?.217:.268)+(g?.039*bt*bt:0),it=D+z*ct+(g?(p?.188:.133)*bt:d?.198:M?.072:.024);let mt=W,xt=et-.259,St=it+.061+.012*E;if(g)St=it+(p?.224:.102)+.105*bt,xt=et+(p?.132*bt:-.216+.062*bt),mt-=ct*.068;else if(M){const ee=.32+.085*ct;mt=.038*ct,xt=1.09+V*.26+.076*ct*Math.sin(V),St=ee+D}else d?(mt=ct*.107,xt=I+.085,St=.362+.044*ct):r==="talk"&&ct===1?(mt+=.086*Math.sin(w*.9),xt=et+.025+.124*E,St=it+.234):r==="phone"?(mt=ct*.045,xt=U-.131+ct*.017*E,St=D+.246):r==="view"&&(mt=W-.028*ct,xt=1.092/this.scale,St=.408);this.dog&&ct===-1&&(mt=-.229,xt=I+.113,St=.232,this.pet(t,e,n,s,mt,xt,St)),this.suit&&ct===-1&&s&&(this.solid(mt-.045,xt-.225,St,.115,.298,.389,4338990),this.link(mt,xt,St,mt-.045,xt-.125,St,.024,2170395)),this.link(W,et,it,Wt,U,D+z*ct,(m?.132:.116)*a,l),this.link(mt,xt,St,W,et,it,.098*a,v?c:l),s&&this.solid(mt,xt-.018,St,.075,.119,.088,c,g?-.31:-.63)}if(r==="phone"&&s&&this.solid(0,U-.111,D+.243,.089,.148,.024,2369324,-.43),M){const ct=D+.32,Wt=1.09+V*.26,bt=Wt+2.67*Math.sin(V),W=ct+2.67*Math.cos(V);this.link(.012,Wt-.16,ct-.29,0,bt,W,.032,3420459),s&&(this.solid(.018,Wt-.035,ct,.04,.203,.04,9130801,Math.PI/2-V),this.solid(.016,Wt-.077,ct,.117,.096,.102,8876616),this.link(0,bt,W,.02,-.28,W+.42,.009,10399144),this.solid(.467,.162,.065,.294,.322,.294,12434867),this.solid(.467,.31,.065,.306,.047,.306,4477006))}}pet(t,e,n,s,r,a,o){const c=this.dogScale,l=this.dogX,h=this.dogZ,f=this.dogMode==="walk"&&e>0,u=t*10.3+this.offset,d=this.dogMode==="sniff",p=this.style%3===0?4798769:this.style%3===1?10908996:3552050,M=-n*Math.cos(this.yaw)*h,g=M+c*(.364+(f?.019*Math.cos(u*2):0)),m=g+c*(d?-.075:.094),v=m+c*(d?-.123:.081);this.link(l,g,h-.21*c,l,g,h+.176*c,.213*c,p,.226*c),this.link(l,g,h+.116*c,l,m,h+.255*c,.154*c,p),this.link(l,m,h+.248*c,l,v,h+.325*c,.151*c,p),this.solid(l,v,h+.345*c,.161*c,.169*c,.194*c,p),this.solid(l,v-.033*c,h+.447*c,.101*c,.098*c,.132*c,7492929,d?.36:0),this.solid(l,v-.017*c,h+.519*c,.065*c,.049*c,.044*c,2301465);for(const w of as){s&&(this.solid(l+w*.077*c,v-.01*c,h+.319*c,.064*c,.157*c,.083*c,3418144,.31),this.solid(l+w*.055*c,v+.024*c,h+.41*c,.026*c,.026*c,.027*c,1644057));for(const E of as){const R=w*E,y=f?Math.cos(u)*R:0,b=l+w*.065*c,N=h+E*.153*c,A=N+y*.142*c,I=M+c*(.027+(f?Math.max(0,R*Math.sin(u))*.082:0)),D=(A+N)*.5+.043*c*E;this.link(b,g,N,b,M+.177*c,D,.085*c,p),this.link(b,M+.177*c,D,b,I,A,.047*c,p),s&&this.solid(b,I,A+.018*c,.062*c,.05*c,.097*c,10258799)}}this.link(l,g,h-.185*c,l+.082*Math.sin(t*6),g+.142*c,h-.399*c,.051*c,p),this.solid(l,m,h+.247*c,.171*c,.045*c,.169*c,10241576);const x=(r+l)*.5,_=(a+m)*.5-.108;this.link(r,a,o,x,_,h*.55,.014,5254946),this.link(x,_,h*.55,l,m,h+.247*c,.014,5254946)}}const Dn=36,jr=4.4,ju=3.28,y_=i=>Dn*i+(i===0?5.35:3.2+oh(i+434)%35*.1),Gi=(i,t)=>ce(i)+t*Si(i),eo=i=>oh(i)%100/100;function yn(i,t=0){let e=Math.imul(i+19+t*733,73244475);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}const El=2*Dn+1,ud=i=>{const t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)};class S_{index=NaN;count=0;props=Array.from({length:18},()=>({}));path=new Float32Array(4*El);routed=!1;add(t,e,n,s,r,a,o=0,c=0){const l=this.props[this.count++];l.kind=t,l.side=e,l.station=n,l.offset=s,l.halfWidth=r,l.halfDepth=a,l.index=o,l.yaw=_s(n)+c}place(t){this.index=t,this.count=0,this.routed=!1;const e=t*Dn;for(let c=t*2;c<t*2+2;c++){const l=c*18+6;c%5!==4&&this.add("tree",-1,l+yn(c,9)*7-3,1.21+yn(c,4)*.63,.54,.67,c),c>=3&&c%2===1&&yn(c,5)<.82&&this.add("tree",1,l+yn(c,8)*2-1,3.59,.54,.67,c),c%2===0&&this.add("lamp",-1,l+6,.58,.2,.2),c>1&&c%2!==0&&this.add("lamp",1,l+6,.58,.2,.2),c%9===1&&this.add("sign",-1,l,.65,.15,.15)}this.add("rail",1,e+18,jr,.18,18);const n=y_(t);this.add("bench",1,n,ju,.29,1.08),this.add("bin",1,n+1.88,3.38,.27,.27),this.add("light",1,e+28,3.83,.15,.15);const s=t*16;t%5!==3&&this.add("sit",1,n,ju,.23,.36,s+5,Math.PI/2);const r=t%3!==2,a=e+9.1+eo(t+781)*2;this.add(r?"fish":"phone",1,a,3.88,.33,.35,s+6,Math.PI/2),r&&this.add("bucket",1,a+.46,3.94,.18,.18),this.add(t%2===0?"view":"phone",1,e+17+eo(t+494)*2,3.91,.32,.36,s+7,Math.PI/2-.12);const o=e+7+eo(t+924)*9;t%3!==2?(this.add("talk",-1,o,4.55,.34,.34,s+8,Math.PI-.2),this.add("talk",-1,o+1.12,4.49,.34,.34,s+9,-.24)):this.add("phone",-1,o,4.5,.33,.34,s+8,.86)}avoid(t){const e=this.index*Dn;for(let n=0;n<t.count;n++){const s=t.props[n],r=s.halfDepth+.76,a=s.station-e,o=Math.max(0,Math.floor((a-r-3.6)*2)),c=Math.min(El-1,Math.ceil((a+r+3.6)*2)),l=s.offset<2,h=s.halfWidth+.425;for(let f=o;f<=c;f++){const u=1-ud((Math.abs(f*.5-a)-r)/3.6),d=f*4+(s.side===1?0:2);if(l){const p=s.side===1?1:1.9;this.path[d]=Math.max(this.path[d],p+(s.offset+h-p)*u)}else{const p=s.side===1?3.29:3.99;this.path[d+1]=Math.min(this.path[d+1],p+(s.offset-h-p)*u)}}}}}class b_{cells=Array.from({length:12},()=>new S_);block(t){const e=this.cells[(t%12+12)%12];return e.index!==t&&e.place(t),e}offset(t,e,n){const s=Math.floor(t/Dn),r=this.block(s);if(!r.routed){for(let d=0;d<r.path.length;d+=4)r.path[d]=1,r.path[d+1]=3.29,r.path[d+2]=1.9,r.path[d+3]=3.99;for(let d=s-1;d<=s+1;d++)r.avoid(this.block(d));r.routed=!0}const a=(t-s*Dn)*2,o=Math.min(El-2,Math.floor(a)),c=a-o,l=o*4+(e>=3?2:0),h=r.path[l]*(1-c)+r.path[l+4]*c,f=r.path[l+1]*(1-c)+r.path[l+5]*c;if(e<=2){const d=Math.max(0,f-h-1.49);return e===0?h+d*.53*(1-n):h+.745*e+d*(.07+.85*n)}const u=Math.max(0,f-h-.84);return e===3?h+u*(.47-.39*n):f-u*(.48-.39*n)}}const Ha=[{lane:0,gap:44,speed:-2.69,start:21},{lane:1,gap:27,speed:1.25,start:12},{lane:3,gap:26,speed:-1.41,start:14},{lane:4,gap:31,speed:1.28,start:23}];function fd(i,t,e){return i.start+i.speed*e+i.gap*t+eo(246+16*t+i.lane)*5-2.5}function w_(i,t,e){const n=Math.round((t-i.start-i.speed*e)/i.gap),s=Math.abs(t-fd(i,n,e));return 1-ud((s-1.7)/5.6)}const E_={low:{end:53,detail:21,hz:20},medium:{end:82,detail:34,hz:30},high:{end:104,detail:44,hz:50}},no=48,T_=new Ht,Pe=new _e,Lr=new Kt,mi=new L;function Zu(i){const t=new Gn(.49,.4,1,i?8:5,i?3:1);if(i){const n=t.getAttribute("position");for(let s=0;s<n.count;s++){const r=n.getY(s),a=Math.abs(r)>.45,o=a?.75:1.07;n.setXYZ(s,n.getX(s)*o,a?r:r*2.11,n.getZ(s)*o)}t.computeVertexNormals()}const e=new Ri(t,new Ti,no*wl);return e.frustumCulled=!1,e.instanceMatrix.setUsage(Qn),e.count=0,e}function yc(i){i.visible=i.count>0;const t=i.instanceMatrix;t.clearUpdateRanges(),t.addUpdateRange(0,i.count*16),t.needsUpdate=!0;const e=i.instanceColor;e&&(e.clearUpdateRanges(),e.addUpdateRange(0,i.count*3),e.needsUpdate=!0)}class A_{root=new In;actors=new Map;paths=new b_;spare=Array.from({length:no},()=>new M_);near=Zu(!0);far=Zu(!1);contacts;time=0;distance=0;end=0;level=0;detail=0;hz=0;incident;stopped=new Set;bystanders=Array.from({length:no},()=>({}));constructor(t){this.contacts=new Ri(new He().rotateX(-Math.PI/2),new je({map:t,transparent:!0,depthWrite:!1,opacity:.82}),no*4),this.contacts.frustumCulled=!1,this.contacts.instanceMatrix.setUsage(Qn),this.root.add(this.near,this.far,this.contacts)}animate(t,e,n,s,r,a){this.incident=a,a||this.stopped.clear();const o=E_[s];this.time+=t,this.distance=e,this.level=Rn(e),this.end=Math.min(o.end,n-.5,r?72:1/0),this.detail=o.detail,this.hz=r?Math.min(24,o.hz):o.hz,this.near.count=this.far.count=this.contacts.count=0;for(const[c,l]of this.actors)l.station<e-7||l.station>e+this.end+1?(this.actors.delete(c),this.spare.push(l)):l.visible=!1;for(let c=0;c<Ha.length;c++)this.flow(Ha[c],Ha[c^1]);for(let c=Math.floor((e-7)/Dn);c<=(e+this.end)/Dn;c++){const l=this.paths.block(c);for(let h=0;h<l.count;h++){const f=l.props[h];switch(f.kind){case"sit":case"fish":case"view":case"talk":case"phone":this.actor(f.index,f.kind,f.station,Gi(f.station,f.side)+f.offset*f.side,f.yaw)}}}for(const[c,l]of this.actors)l.visible||(this.actors.delete(c),this.spare.push(l));yc(this.near),yc(this.far),yc(this.contacts)}fallBoxes(t,e){let n=0;for(const s of this.actors.values()){const r=this.distance-s.station;if(Math.abs(r-e.z)>6||Math.abs(s.x-e.x)>5)continue;const a=this.bystanders[n++];a.bystander=!0,a.x=s.x,a.z=r,a.yaw=s.yaw,a.height=(s.activity==="sit"?1.36:1.83)*s.scale+.18,a.halfWidth=.34,a.halfDepth=s.activity==="sit"?.57:.35,t.push(a)}}pathX(t,e,n,s){const r=t<3?1:-1;return Gi(e,r)+r*this.paths.offset(e,t,w_(s,e,n))}flow(t,e){const{lane:n,gap:s,speed:r,start:a}=t,o=a+r*this.time,c=Math.floor((this.distance-12-o)/s),l=(this.distance+this.end-o+4)/s;for(let h=c;h<=l;h++){const f=h*16+n,u=fd(t,h,this.time),d=n===1&&h%3!==2;for(let p=0;p<=(d?1:0);p++){const M=this.incident&&this.actors.get(f+p);if(M&&this.incident){const _=this.incident.x-M.x,w=this.incident.z+M.station-this.distance;if(this.stopped.has(f+p)||_*_+w*w<2.45**2){this.stopped.add(f+p);const E=Math.atan2(_,w)-M.yaw,R=M.yaw+.12*Math.atan2(Math.sin(E),Math.cos(E));this.actor(f+p,M.activity,M.station,M.x,R);continue}}const g=u+.127*p;if(g<this.distance-5||g>this.distance+this.end)continue;const m=this.pathX(n+p,g,this.time,e),v=this.pathX(n+p,g+.15*r,this.time+.15,e),x=Math.atan2(v-m,-.15*r);this.actor(f+p,d?"couple":n===0?"run":"walk",g,m,x,Math.abs(r))}}}actor(t,e,n,s,r,a=0){const o=n-this.distance;if(o<-5||o>this.end)return;let c=this.actors.get(t);if(!c){if(c=this.spare.pop(),!c)return;c.assign(t,e),this.actors.set(t,c)}const l=Rn(n)-this.level+.18,h=o<this.detail,f=h?1/this.hz:o<55?.113:.214;if(c.station=n,c.x=s,c.yaw=r,c.visible=!0,c.dog){const d=(this.time+Math.abs(t)*.63)%8,M=1.74-1.28*Math.min(.63,d)+.8064*Math.min(1,Math.max(0,(d-.63)/1.2)),g=n+M,m=this.pathX(4,g,this.time,Ha[2])-s;c.dogMode=a?d<.19?"wait":d<.63?"sniff":"walk":"wait",c.dogX=(m*Math.cos(r)+M*Math.sin(r)-.24)/c.scale,c.dogZ=(m*Math.sin(r)-M*Math.cos(r))/c.scale}(c.detailed!==h||this.time-c.lastUpdate>=f-1e-5)&&c.pose(this.time,a,Le(n),h),Pe.position.set(s,l,-o),Pe.rotation.set(0,r,0),Pe.scale.setScalar(c.scale),Pe.updateMatrix();const u=h?this.near:this.far;for(let d=0;d<c.count;d++)Lr.multiplyMatrices(Pe.matrix,c.parts[d]),u.setMatrixAt(u.count,Lr),u.setColorAt(u.count++,T_.setHex(c.colors[d]));if(o<57&&(Lr.copy(Pe.matrix),Pe.position.set(s+.093,l+.013,-o-.06),Pe.rotation.set(Math.atan(Le(n)),0,0),Pe.scale.set(1.27,1,.99),Pe.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,Pe.matrix),c.dog&&(mi.set(c.dogX,0,c.dogZ).applyMatrix4(Lr),Pe.position.set(mi.x,Rn(this.distance-mi.z)-this.level+.194,mi.z),Pe.rotation.set(Math.atan(Le(this.distance-mi.z)),r,0),Pe.scale.set(.64*c.dogScale,1,1.06*c.dogScale),Pe.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,Pe.matrix)),h))for(const d of c.shoes){mi.copy(d).applyMatrix4(Lr);const p=Math.max(.12,1-2.3*d.y);Pe.position.set(mi.x,Rn(this.distance-mi.z)-this.level+.19,mi.z),Pe.scale.set(.43*p,1,.55*p),Pe.updateMatrix(),this.contacts.setMatrixAt(this.contacts.count++,Pe.matrix)}}}const $s=5;class C_{count={value:0};centers=new Float32Array(2*$s);axes=new Float32Array(4*$s);set(t){this.count.value=0;for(const e of t){if(this.count.value===$s)break;if(!(e.halfWidth>0&&e.halfDepth>0))continue;const n=this.count.value++,s=Math.cos(e.yaw),r=Math.sin(e.yaw);this.centers[2*n]=e.x,this.centers[2*n+1]=e.z,this.axes[4*n]=s/e.halfWidth,this.axes[4*n+1]=-r/e.halfWidth,this.axes[4*n+2]=r/e.halfDepth,this.axes[4*n+3]=s/e.halfDepth}}attach(t){t.uniforms.openingCount=this.count,t.uniforms.openingCenters={value:this.centers},t.uniforms.openingAxes={value:this.axes},t.vertexShader=`varying vec2 roadXZ;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadXZ=position.xz;`),t.fragmentShader=`
      varying vec2 roadXZ;
      uniform int openingCount;
      uniform vec2 openingCenters[${$s}];
      uniform vec4 openingAxes[${$s}];
      `+t.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        for(int i=0;i<${$s};i++){
          if(i>=openingCount)break;
          vec2 d=roadXZ-openingCenters[i];
          vec4 axes=openingAxes[i];
          vec2 p=vec2(dot(d,axes.xy),dot(d,axes.zw));
          if(dot(p,p)<1.)discard;
        }
      `)}}const R_=["asphalt","facade","foliage","bosphorus"],lr={};async function P_(){const i=new fm;await Promise.all(R_.map(async t=>{const e="textures/"+t+".webp",n=await i.loadAsync(window.gameAsset?.(e)??"/"+e);lr[t]=n,n.colorSpace=un,n.anisotropy=t==="asphalt"?4:2,t==="asphalt"&&(n.wrapT=Ss),t==="bosphorus"&&(n.wrapS=ho)}))}const Tl=245/350;function L_(i){const t=new He(1,1,96,3),{position:e,uv:n}=t.attributes,s=Math.PI*.225;for(let c=0;c<e.count;c++){const l=(n.getX(c)-.5)*Math.PI*2,h=Math.floor(c/97),f=Math.abs(l),u=245/Math.cos(Math.min(f,s)),d=f<s?Math.tan(f)*1050:Math.tan(s)*1050+(f-s)*990,p=h===0?580:h===3?-650:h===1?256:-256;e.setXYZ(c,u*Math.sin(l),p*Tl,-u*Math.cos(l)),n.setXY(c,.5+Math.sign(l)*d/3072,h<2?1:0)}const r=new Ke(t,new je({map:lr.bosphorus,fog:!1,depthWrite:!1})),a=new Uint8Array(4096);for(let c=0;c<a.length;c++)a[c]=yn(c,27)*255;const o=new bs(a,64,64,_o);return o.wrapS=o.wrapT=Ss,o.magFilter=Oe,o.minFilter=yi,o.generateMipmaps=o.needsUpdate=!0,r.material.onBeforeCompile=c=>{c.uniforms.wind={value:i},c.uniforms.waves={value:o},c.fragmentShader=`uniform vec2 wind; uniform sampler2D waves;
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
      `)},r.renderOrder=-10,r}class tr extends Ri{frame;pose=new _e;tint=new Ht;constructor(t,e,n,s){super(e,n,s),this.frustumCulled=!1,this.instanceMatrix.setUsage(Qn),this.count=0,t.add(this)}put(t,e,n,s,r,a,o,c=0,l=0,h=0){const f=this.pose;f.position.set(t,e,n),f.scale.set(s,r,a),f.rotation.set(c,l,h),f.updateMatrix(),this.frame&&f.matrix.premultiply(this.frame),this.setMatrixAt(this.count,f.matrix),this.setColorAt(this.count++,this.tint.setHex(o))}flush(){this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.needsUpdate=!0)}}class Sc extends tr{tiles;constructor(t,e,n,s){super(t,e,n,s),this.tiles=new ea(new Float32Array(4*s),4),e.setAttribute("tile",this.tiles),n.onBeforeCompile=r=>{r.vertexShader=`attribute vec4 tile;
`+r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * tile.zw + tile.xy;`)}}select(t,e,n,s){this.tiles.setXYZW(this.count,t,e,n,s)}flush(){this.tiles.needsUpdate=!0,super.flush()}}const Al=i=>i<1?4:3+Math.floor(yn(i,2)*5),zr=18,er=120;class I_ extends Ke{mask=new C_;constructor(){const t=new He(15,240,16,er);t.rotateX(-Math.PI/2).translate(0,0,-110);const e=new Ti({map:lr.asphalt,vertexColors:!0}),n=m_();e.onBeforeCompile=r=>{this.mask.attach(r),r.uniforms.aggregate={value:n},r.fragmentShader=`uniform sampler2D aggregate;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= 0.37 + texture2D(aggregate,vMapUv*vec2(6.,12.)).r*1.26;`)},super(t,e);const{uv:s}=t.attributes;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)*8);t.setAttribute("color",new We(new Float32Array(3*s.count),3)),this.frustumCulled=!1}update(t,e){const{position:n,color:s}=this.geometry.attributes;for(let r=0;r<n.count;r+=17){const a=n.getZ(r),o=e(a),c=t-a,l=ce(c),h=Si(c),f=(c-6-8)/zr+.5,u=Math.floor(f),d=Math.min(1,Math.max(0,(f-u-.8)*5)),p=-13.8+(Al(u)*(1-d)+Al(u+1)*d+1)*2.47;for(let M=0;M<=16;M++){const g=(M/8-1)*h;n.setXY(r+M,g+l,o);const m=Math.min(1,Math.max(0,.67+(p-g)*.62));s.setXYZ(r+M,1-.49*m,1-.42*m,1-.31*m)}}n.needsUpdate=s.needsUpdate=!0,this.material.map.offset.y=t%30/30}}const bc=[[0,-.5,0],[0,.14,6],[.035,.18,9],[.29,.18,32],[6.72,.18,512]];class D_ extends Ke{constructor(){const t=new Xe,e=(er+1)*10;t.setAttribute("position",new We(new Float32Array(e*3),3));const n=new We(new Float32Array(e*2),2),s=new We(new Float32Array(e*3),3),r=[];for(let a=0;a<=er;a++)for(let o=0;o<2;o++)for(let c=0;c<5;c++){const l=a*10+o*5+c,h=bc[c][2];n.setXY(l,(c===4&&o?361:h)/512,(er-a)*2/6),s.setXYZ(l,c<2?o?-1:1:0,c<2?.08:1,0),a<er&&c<4&&(o?r.push(l,l+10,l+1,l+10,l+11,l+1):r.push(l,l+1,l+10,l+10,l+1,l+11))}t.setAttribute("normal",s),t.setAttribute("uv",n),t.setIndex(r),super(t,new Ti({map:g_(),side:sn})),this.frustumCulled=!1}update(t,e){const{position:n}=this.geometry.attributes;for(let s=0;s<=er;s++){const r=s*2-230,a=e(r),o=t-r,c=ce(o),l=Si(o);for(let h=0;h<2;h++){const f=h?1:-1;for(let u=0;u<5;u++){const d=u===4&&h?jr+.27:bc[u][0];n.setXYZ(s*10+h*5+u,c+f*(l+d),a+bc[u][1],r)}}}n.needsUpdate=!0,this.material.map.offset.y=t%6/6}}const $u=[15784386,14997187,15122346,16775403,14210252,14729368,15130330],Ir=6449514,an=4015688;class U_{root=new In;road=new I_;pavement=new D_;wind=new gt;skyline=L_(this.wind);shadow=ah();people=new A_(this.shadow);box=new tr(this.root,new si,new Ti,1700);poles=new tr(this.root,new Gn(.73,1,1,8),new Ti,140);trees=new Sc(this.root,new He,new je({map:lr.foliage,side:sn,alphaTest:.38}),90);shade=new Sc(this.root,new He,new je({map:lr.foliage,transparent:!0,depthWrite:!1,opacity:.34,side:sn}),30);contact=new tr(this.root,new He().rotateX(-Math.PI/2),new je({map:this.shadow,transparent:!0,depthWrite:!1,opacity:.72}),110);fronts=new Sc(this.root,new si,new Ti({map:lr.facade,emissive:1053206}),100);rail=new tr(this.root,new He().rotateY(-Math.PI/2),new je({map:x_(),side:sn,alphaTest:.44}),64);signs=new tr(this.root,new He,new je({map:v_()}),8);batches=[this.box,this.poles,this.trees,this.shade,this.fronts,this.signs,this.contact,this.rail];frame=new Kt;distance=0;range=0;level=0;height=t=>Rn(this.distance-t)-this.level;constructor(){this.root.add(this.road,this.pavement,this.skyline,this.people.root)}setShadowReceiver(){this.road.receiveShadow=!0}cutouts(t){this.road.mask.set(t)}animate(t,e,n,s){this.wind.x=(this.wind.x+t)%500,this.wind.y=e==="low"?0:1,this.people.animate(t,this.distance,this.range,e,n,s)}bystanders(t,e){this.people.fallBoxes(t,e)}crashFixtures(t,e){for(let n=Math.floor((t-10)/Dn);n<=Math.floor((t+48)/Dn);n++){const s=this.people.paths.block(n);for(let r=0;r<s.count;r++){const a=s.props[r],o=a.kind;if(o==="sit"||o==="view"||o==="fish"||o==="talk"||o==="phone"||o==="rail")continue;const c=o==="tree"||o==="lamp"||o==="light"||o==="sign",l=o==="tree"?.19:c?.095:a.halfWidth;e.push({x:Gi(a.station,a.side)+a.offset*a.side,z:t-a.station,halfWidth:l,halfDepth:c?l:a.halfDepth,yaw:a.yaw,height:c?4:o==="bucket"?.48:1.14})}}for(let n=-9;n<49;n+=3){const s=t+n;e.push({x:Gi(s,1)+jr,z:-n,halfWidth:.09,halfDepth:1.56,height:1.3,yaw:_s(s)})}}update(t,e){this.distance=t,this.range=e,this.level=Rn(t),this.road.update(t,this.height),this.pavement.update(t,this.height),this.skyline.position.x=ce(t)+Math.sin(t/240)*9*Tl,this.skyline.position.y=(58-this.level*.75)*Tl;for(const n of this.batches)n.count=0,n.frame=void 0;for(let n=Math.floor((t-8)/4);n<=(t+e+4)/4;n++)this.railing(n);for(const n of this.batches)n.frame=this.frame;for(let n=Math.floor((t-16)/zr);n<(t+e+12)/zr;n++){const s=n*zr+6;this.building(n,s,t-s)}for(let n=Math.floor((t-12)/Dn);n<=(t+e+7)/Dn;n++){const s=this.people.paths.block(n);for(let r=0;r<s.count;r++)this.fixture(s.props[r])}for(const n of this.batches)n.flush()}orient(t,e,n){this.frame.makeRotationY(n);const s=this.frame.elements;this.frame.setPosition(t-t*s[0]-e*s[8],0,e-t*s[2]-e*s[10])}fixture(t){const e=t.station,n=this.distance-e;if(n>12||n<-this.range-7||t.kind==="rail"||t.kind==="bucket"||t.kind==="sit"||t.kind==="fish"||t.kind==="view"||t.kind==="talk"||t.kind==="phone")return;const s=Gi(e,t.side)+t.side*t.offset;switch(this.orient(s,n,t.yaw),t.kind){case"tree":return this.tree(t.index,t.side,e,s);case"lamp":return this.lamp(t.side,e,s);case"light":return this.promenadeLight(e,s);case"bench":n>-111&&this.bench(e,s);return;case"bin":n>-65&&this.bin(e,s);return;case"sign":{const r=this.height(n);this.poles.put(s,r+3.8,n,.14,7.6,.14,Ir),this.box.put(s+1.62,r+6.9,n,3.5,.13,.15,Ir),this.box.put(s+2.9,r+6.9,n,4.85,1.86,.13,an),this.signs.put(s+2.9,r+6.9,n+.072,4.8,1.8,1,16777215)}}}railing(t){const e=t*4,n=this.distance-e,s=Gi(e-2,1)+jr,r=Gi(e+2,1)+jr,a=this.height(n+2),o=this.height(n-2),c=(s+r)*.5,l=(a+o)*.5,h=Math.hypot(4,s-r,o-a)+.015,f=Math.atan((o-a)*.25),u=Math.atan2(s-r,Math.hypot(4,o-a)),d=this.box;d.put(c,l+.25,n,.36,.21,h,11511191,f,u),d.put(c,l+1.24,n,.093,.076,h,an,f,u),d.put(c,l+.4,n,.066,.06,h,an,f,u),d.put(s,a+.82,n+2,.108,.99,.115,an,0,u),n>-82&&(d.put(s,a+1.31,n+2,.142,.041,.148,11178866,0,u),this.rail.put(c,l+.825,n,1,.85,h,15790320,f,u))}bench(t,e){const n=this.distance-t,s=this.height(n),r=Math.atan(Le(t));this.contact.put(e,s+.193,n,1.8,1,3.3,3487277,r);for(const a of[-.77,.77])this.box.put(e,s+.39,n+a,.5,.46,.085,an,r),this.box.put(e-.2,s+.78,n+a,.06,.68,.07,an,r),this.box.put(e,s+.88,n+a,.45,.047,.065,an,r),this.box.put(e+.18,s+.74,n+a,.055,.24,.06,an,r);for(let a=0;a<3;a++)this.box.put(e-.18+a*.17,s+.635,n,.149,.061,2.13,9855039,r),this.box.put(e-.16,s+.78+a*.115,n,.07,.094,2.13,9657404,r)}bin(t,e){const n=this.distance-t,s=this.height(n);this.contact.put(e,s+.196,n,1.22,1,1.22,3487277,Math.atan(Le(t))),this.poles.put(e,s+.593,n,.248,.807,.248,an,Math.PI),this.poles.put(e,s+1.006,n,.239,.114,.239,2435367),this.poles.put(e,s+1.084,n,.268,.091,.268,5661028);for(let r=0;r<8;r++){const a=r*Math.PI*.25;this.box.put(e+.218*Math.sin(a),s+.586,n+.218*Math.cos(a),.121,.584,.026,8541244,0,a)}}promenadeLight(t,e){const n=this.distance-t,s=this.height(n);this.poles.put(e,s+2.04,n,.079,3.72,.079,an),this.poles.put(e,s+.58,n,.14,.8,.14,an),this.poles.put(e,s+3.91,n,.22,.11,.22,an,Math.PI),this.poles.put(e,s+4.11,n,.205,.34,.205,16116950,Math.PI),this.poles.put(e,s+4.36,n,.286,.173,.286,an);for(const r of[-1,1])this.box.put(e+.166*r,s+4.12,n,.023,.39,.025,an)}building(t,e,n){const s=this.box,r=this.height(n),a=Al(t),o=Math.floor(yn(t,3)*3),c=Math.floor(yn(t,10)*4),l=$u[Math.floor(yn(t)*$u.length)],h=Gi(e,-1)-5.68-yn(t,1)*.91,f=_s(e);this.orient(h,n,f);const u=zr/Math.cos(f)-.25-(t%6===3?2.65:0),d=3.02,p=r+3.68,M=p+d*a;this.fronts.select(.5,(3-c)*.125,.5,.125),this.fronts.put(h-6.4,r+1.38,n,12.8,4.6,u,15064791);for(let m=0;m<a;m+=4){const v=Math.min(a-m,4);this.fronts.select(o%2*.5,o<2?.5:0,.5,.125*v),this.fronts.put(h-6.5,p+d*(m+.5*v),n,13,d*v,u,l)}if(s.put(h-6.45,M,n,13.53,.3,u+.19,11642007),s.put(h-6.54,M+.38,n,12.97,.63,u-.3,o===2?9473154:9984318),s.put(h-6.8,M+1.08,n+1,5.9,1.32,5.2,10852484),s.put(h-6.4,r-1,n,12.8,1.1,u,9405556),n<-92)return;const g=[8469805,4739146,8468022,5785396][c];s.put(h+.37,p-.12,n,1.36,.19,u+.11,12694949);for(const m of[-1,1]){const v=n+m*u*.242;s.put(h+.62,r+2.55,v,1.37,.112,u*.45,g,0,0,-.19),s.put(h+1.27,r+2.36,v,.09,.17,u*.45,g),s.put(h+.115,r+1.65,n+m*u*.477,.31,3.67,.49,13813949)}if(!(n<-59))for(let m=0;m<a;m++){const v=p+d*m;if(o===1&&m%2===0)continue;const x=n+(t%2?-1:1)*(o===2?3.9:5.2),_=o===2?6.9:4.55;s.put(h+.5,v,x,1.19,.18,_,14341321),s.put(h+1.06,v+.61,x,.056,.9,_-.08,o===2?6780792:5595238),s.put(h+1.06,v+1.1,x,.08,.07,_,an);for(const w of[-1,1])s.put(h+.51,v+.58,x+w*(_/2-.05),1.08,.98,.08,10853778);m%3===1&&(s.put(h+.2,v+2,n+.13,.39,.65,.93,13420219),s.put(h+.42,v+2,n+.09,.04,.49,.59,7368038)),o===0&&m===2&&(s.put(h+.94,v+1.23,x+1,.28,.21,1.32,9520434),s.put(h+.95,v+1.45,x+1,.33,.24,1.23,5595460))}}tree(t,e,n,s){const r=this.distance-n,a=this.height(r)+.18,o=Math.atan(Le(n)),c=(e<0?6.1:5.3)+yn(t,6)*3.25,l=c*(.71+yn(t,7)*.42),h=yn(t,12)>.52?.5:0;if(this.contact.put(s,a+.013,r,2.74,1,3,4539960,o),this.box.put(s,a+.011,r,1.08,.018,1.33,6051400,o),this.trees.select(h,0,.5,1),this.trees.put(s,a+c*.5,r,l,c,1,e<0?14539988:16775397,0,-e*.33),r>-78&&(this.trees.select(h,0,.5,1),this.trees.put(s,a+c*.5,r,l*.89,c,1,13421252,0,e*1.17)),e<0&&r>-56){this.shade.select(h,0,.5,1);const f=r-c*.25;this.shade.put(s+c*.41,this.height(f)+.028,f,l*.88,c*.96,1,2698552,-Math.PI/2+Math.atan(Le(this.distance-f)),0,-1.023)}}lamp(t,e,n){const s=this.distance-e,r=this.height(s);this.contact.put(n,r+.193,s,1.28,1,1.24,4409685,Math.atan(Le(e))),this.poles.put(n,r+4.03,s,.102,7.88,.102,Ir),this.poles.put(n,r+.68,s,.171,1.03,.171,4606027),this.box.put(n,r+.29,s,.38,.22,.38,7499881),this.poles.put(n-t*.3,r+8.32,s,.064,1.06,.064,Ir,0,0,t*.74),this.poles.put(n-t*1.04,r+8.77,s,.055,.99,.055,Ir,0,0,t*1.32),this.box.put(n-t*1.91,r+8.89,s,1.04,.146,.46,5396832),this.box.put(n-t*1.92,r+8.79,s,.83,.071,.35,14473161),t<0&&s>-58&&this.box.put(n+3.4,this.height(s-2.05)+.016,s-2.05,7.92,.008,.078,4277834,Math.atan(Le(e+2)),.543)}}const nn={x:.872,z:-.89,length:1.085,thickness:.108,height:1.395};function N_(i,t){const e=i.doorAngle??0,n=(e<0?-1:1)*nn.x,s=Math.sin(i.yaw),r=Math.cos(i.yaw),a=i.x+n*r+nn.z*s,o=i.z-n*s+nn.z*r;return t.yaw=i.yaw+e,t.halfDepth=nn.length/2,t.halfWidth=nn.thickness/2,t.height=nn.height,t.x=a+t.halfDepth*Math.sin(t.yaw),t.z=o+t.halfDepth*Math.cos(t.yaw),t.speed=t.vx=t.vz=0,t}const vr=[-1,1],te=2106151,gi=1382169,en=10331562,Ye=-1,po=-2,ds=-3,io=-4,so=-5,dd=-6,F_=[0,16777215,1055524,10818077,5382179,5382179,15066590],we=(i,t,e)=>i+(t-i)*e;let O_=class{constructor(t){this.vehicle=t}vehicle;pos=[];rgb=[];indices=[];surfaces=[];panes=[];hubs=[];hinges=[];doorSide=0;smooth=new Map;axle=0;radius=0;color=new Ht;face(t,...e){const n=this.pos.length/3,s=this.color.setHex(t<0?F_[-t]:t);for(let r=0;r<e.length;++r){const a=e[r];this.pos.push(...a),this.rgb.push(s.r,s.g,s.b),this.surfaces.push(t<0?-t:0),this.panes.push(r===1||r===2?1:0,r>=2?1:0),this.hubs.push(this.radius,this.axle),this.hinges.push(this.doorSide)}for(let r=2;r<e.length;r++)this.indices.push(n,n+r-1,n+r)}curve(t,...e){const n=this.pos.length/3;this.face(t,...e),e.forEach((s,r)=>{let a=this.smooth.get(s);a||this.smooth.set(s,a=[]),a.push(n+r)})}window(t,e,n){const s=e===2?6:3;let r=[];for(let a=0;a<=2;a++){const o=a/2,c=[];for(let l=0;l<=s;l++){const h=l/s,f=t(h,o);f[e]+=(e===2?.036:.017)*n*16*h*(1-h)*o*(1-o),c.push(f),!(!a||!l)&&(this.curve(po,r[l-1],r[l],c[l],c[l-1]),this.panes.length-=8,this.panes.push((l-1)/s,o-.5,h,o-.5,h,o,(l-1)/s,o))}r=c}}box(t,e,n,s,r,a,o){const c=t-s/2,l=t+s/2,h=e-r/2,f=e+r/2,u=n-a/2,d=n+a/2;for(const p of[c,l])this.face(o,[p,h,u],[p,f,u],[p,f,d],[p,h,d]);for(const p of[h,f])this.face(o,[c,p,u],[c,p,d],[l,p,d],[l,p,u]);for(const p of[u,d])this.rect(o,c,h,l,f,p)}rect(t,e,n,s,r,a){this.face(t,[e,n,a],[s,n,a],[s,r,a],[e,r,a])}plate(t,e,n){if(this.rect(16119534,-.26,t-.056,.26,t+.056,e),!n)return;this.rect(1919930,-.26,t-.056,-.218,t+.056,e+.003);const s={sedan:"TSK012",suv:"STK210",van:"KTS120",truck:"TKS201"}[this.vehicle.type],r={3:[21,21,31],4:[28,4,31],T:[16,31,16],S:[29,21,23],K:[31,4,27],0:[31,17,31],1:[9,31,1],2:[23,21,29]},a=Array.from("34"+s,o=>r[o]);for(const[o,c]of a.entries()){const l=-.197+o*.051+(o>=2?.023:0)+(o>=5?.02:0);for(const[h,f]of c.entries())for(let u=0;u<5;u++){if(!(f&1<<u))continue;const d=u;for(;f&1<<u+1;)u++;this.rect(1712678,l+h*.012,t-.035+d*.014,l+(h+1)*.012,t-.035+(u+1)*.014,e+.004)}}}geometry(){const t=new Xe;t.setAttribute("position",new re(this.pos,3)),t.setAttribute("color",new re(this.rgb,3)),t.setAttribute("surface",new re(this.surfaces,1)),t.setAttribute("pane",new re(this.panes,2)),t.setAttribute("hub",new re(this.hubs,2)),t.setAttribute("doorSide",new re(this.hinges,1)),t.setIndex(this.indices),t.computeVertexNormals();const e=t.getAttribute("normal"),n=new L,s=new L;for(const r of this.smooth.values())if(!(r.length<2)){n.set(0,0,0);for(const a of r)n.add(s.fromBufferAttribute(e,a));n.normalize();for(const a of r)e.setXYZ(a,n.x,n.y,n.z)}return t}};function B_(i,t,e,n,s){const r=(e.width/2+(s?-.012:.012))*t,a=s?e.type==="suv"?24:20:8,o=e.wheel,l=e.type==="truck"||e.type==="van",h=(f,u,d=0)=>[r+d*t,o+Math.cos(f)*o*u,n+Math.sin(f)*o*u];for(let f=0;f<a;f++){const u=f*2*Math.PI/a,d=(f+1)*2*Math.PI/a,p=h(u,1),M=h(d,1);if(i.face(gi,p,M,h(d,1,-.235),h(u,1,-.235)),!s){i.face(gi,p,M,[r,o,n]);continue}const g=h(u,.69,.006),m=h(d,.69,.006);i.face(2105896,p,M,m,g),i.radius=o,i.axle=n;const v=h(u,.612,.012),x=h(d,.612,.012);i.face(en,g,m,x,v),i.face(l?5461594:3159354,v,x,[r,o,n]);const _=l?.41:.168;if(i.face(l?8225927:4409675,h(u,_,.02),h(d,_,.02),[r+.026*t,o,n]),f%2===0){const w=l?2303014:f%4?8291462:13159630;i.face(w,h(u,_,.02),h(d,_,.02),h(d+.09,l?.553:.625,.016),h(u+.16,l?.553:.625,.016))}i.radius=i.axle=0}}function k_(i,t,e,n,s){const r=t.width/2,a=t.length/2,o=t.type==="sedan"?.155:.215,c=t.type==="van",l=t.type==="suv",h=t.wheel+.037,f=v=>r*(1-.139*Math.max(0,1-(a-Math.abs(v))/.39)**2),u=[-a,-a+.39,a-.39,a],d=e&&t.type==="sedan",p=nn.z,M=p+nn.length;if(e){u.push(-a+.13,a-.13,-a+.04,a-.04,0),d&&u.push(p,M);for(const v of s){u.push(v-h-.02,v+h+.02);for(let x=0;x<=8;x++)u.push(v+Math.cos(x*Math.PI/8)*h)}u.sort((v,x)=>v-x)}for(const v of vr){let x=[];for(const _ of u){const w=v*f(_);let E=o;if(e)for(const A of s){const I=h**2-(A-_)**2;I>-1e-6&&(E=t.wheel+Math.sqrt(Math.max(0,I)))}const R=n-.22*Math.max(0,-_/a-.58)-(c?.16:0)*Math.max(0,-_/a-.82),y=[[w*.923,E,_],[w*.979,E+.05,_],[w*.999,R-.11,_],[w*.991,R-.066,_],[w*.97,R-.028,_],[w*.926,R,_],[w*.66,R+.023,_],[0,R+.034,_]];if(e){const A=Math.max(0,1-Math.abs(Math.abs(_)-a*.61)/.68);y.splice(2,0,[w*(.992+.012*A),we(E+.05,R-.11,.28),_],[w*(.994+.016*A),we(E+.05,R-.11,.72),_])}else y.splice(6,1),y.splice(3,2),y.splice(1,1);const b=Math.abs(_)===a,N=d&&x.length&&x[0][2]>=p&&_<=M;for(let A=1;A<y.length;A++){if(x.length){if(N&&A>y.length-3)continue;N&&A>1&&(i.doorSide=v),e&&A>1?i.curve(Ye,x[A-1],x[A],y[A],y[A-1]):i.face(A===1&&e?te:Ye,x[A-1],x[A],y[A],y[A-1]),i.doorSide=0}b&&A<y.length-1&&i.face(Ye,[0,y[A-1][1],_],y[A-1],y[A],[0,y[A][1],_])}b&&i.face(Ye,[0,y[y.length-2][1],_],y[y.length-2],y[y.length-1]),e&&x.length&&(E>o||x[0][1]>o)&&i.face(gi,x[0],y[0],[w*.68,E,_],[x[0][0]*.68,x[0][1],x[0][2]]),x=y}if(d){const _=(p+M)/2;i.box(v*.7,o+.056,_,.36,.082,nn.length,te),i.box(v*.43,.45,_,.55,.2,.63,2368809),i.box(v*.43,.715,.045,.53,.68,.158,3158326),i.box(v*.43,1.108,.075,.285,.201,.123,te);for(const w of[p,M])i.box(v*.734,.558,w,.315,.705,.02,gi);i.doorSide=v,i.box(v*.856,.565,_,.082,.7,nn.length,te),i.box(v*.81,.6,_,.05,.088,.51,3421752),i.box(v*.802,.745,_-.185,.024,.025,.143,en),i.box(v*.853,.34,M,.056,.085,.014,14954530),i.doorSide=0}}if(d){i.box(0,n-.07,-1.01,1.55,.251,.478,te),i.box(0,n-.047,-.768,1.45,.012,.015,en),i.box(0,.571,-.484,.255,.31,.915,3158840),i.box(0,.755,-.704,.281,.367,.168,te),i.rect(3492184,-.099,.764,.099,.892,-.616),i.box(-.43,.86,-.649,.097,.078,.262,gi);const v=(x,_)=>[-.43+_*Math.cos(x),.86+_*Math.sin(x),-.55-.35*_*Math.sin(x)];for(let x=0;x<16;x++){const _=x*Math.PI/8,w=(x+1)*Math.PI/8;i.face(gi,v(_,.144),v(_,.176),v(w,.176),v(w,.144)),(x===0||x===7||x===12)&&i.face(te,v(_,.158),v(w,.158),v(w,0),v(_-1,.04))}}if(i.box(0,o+.14,0,1.39*r,.256,t.length-.23,gi),e)for(const v of s){const x=2*t.wheel+.05-o;i.box(0,o+.01+x/2,v,1.55*r,x,2*h+.08,gi)}i.face(te,[-.702*r,o+.061,-a-.005],[-.602*r,o+.24,-a-.005],[.602*r,o+.24,-a-.005],[.702*r,o+.061,-a-.005]);const g=o+(c?.186:l?.143:.113);i.rect(te,-.832*r,o+.012,.832*r,g,a+.005),i.face(te,[-.43*r,n-.103,-a-.012],[.43*r,n-.103,-a-.012],[.36*r,n-.335,-a-.012],[-.36*r,n-.335,-a-.012]);const m=n-(c?.436:.307);if(e){i.rect(3686471,-.274,m-.07,.274,m+.072,a+.005),i.rect(6448234,-.64*r,g+.115,.64*r,g+.126,a+.005),i.box(0,g+.046,a+.015,1.67*r,.115,.054,c?te:Ye),i.face(c?te:Ye,[-.835*r,g+.1,a+.042],[.835*r,g+.1,a+.042],[.745*r,g+.172,a+.001],[-.745*r,g+.172,a+.001]),c&&i.rect(te,-.007,g+.112,.007,m-.061,a+.006),l&&i.rect(en,-.481,o+.028,.481,o+.074,a+.009);for(let v=0;v<4;v++){const x=n-.294+v*.052,_=(.352+.016*v)*r;i.rect(8095629,-_,x,_,x+.009,-a-.02)}i.rect(12435900,-.256,n-.302,.256,n-.194,-a-.026),i.rect(1647145,-.064,n-.195,.064,n-.114,-a-.03),i.face(en,[-.053,n-.124,-a-.032],[0,n-.184,-a-.032],[.053,n-.124,-a-.032])}i.plate(m,a+.012,e);for(const v of vr){const x=v*r,_=a+.012;if(i.face(5397089,[x*.427,n-.145,-a-.008],[x*.82,n-.117,-a-.008],[x*.815,n-.25,-a-.008],[x*.489,n-.239,-a-.008]),i.face(dd,[x*.442,n-.148,-a-.012],[x*.815,n-.127,-a-.012],[x*.815,n-.169,-a-.012],[x*.458,n-.175,-a-.012]),c?(i.rect(ds,x*.704,n-.531,x*.83,n-.056,_),i.rect(15131097,x*.712,n-.357,x*.819,n-.277,_+.004)):l?(i.rect(ds,x*.345,n-.17,x*.827,n-.057,_),i.rect(ds,x*.681,n-.248,x*.827,n-.164,_)):i.face(ds,[x*.347,n-.055,_],[x*.83,n-.074,_],[x*.814,n-.216,_],[x*.405,n-.167,_]),e?i.rect(v<0?io:so,x*(c?.708:.63),n-.18,x*.818,n-.11,_+.009):i.rect(v<0?io:so,x*(c?.679:.57),n-.205,x*.828,n-.073,_+.032),!e)continue;i.rect(en,x*.513,n-.222,x*.585,n-.182,-a-.014),i.rect(en,x*.614,n-.222,x*.699,n-.182,-a-.014),i.rect(te,x*.67,o+.197,x*.827,o+.321,-a-.012),i.rect(12499893,x*.7,o+.218,x*.794,o+.235,-a-.015);for(const[E,R]of[[a,a-.13],[a-.13,a-.39]]){const y=v*(f(E)+.009),b=v*(f(R)+.009);i.face(ds,[y,n-.069,E],[b,n-.069,R],[b,n-.181,R],[y,n-.212,E]),i.face(6910070,[y,n-.144,-E],[b,n-.116,-R],[b,n-.18,-R],[y,n-.224,-E])}c||(i.face(14889766,[x*.369,n-.077,_+.008],[x*.812,n-.085,_+.008],[x*.812,n-.111,_+.008],[x*.389,n-.101,_+.008]),i.rect(15195340,x*.436,n-.156,x*.617,n-.125,_+.007),i.rect(6317674,x*.53,o+.028,x*.705,o+.089,_+.002),i.rect(te,x*.56,o+.037,x*.674,o+.08,_+.006),i.face(6448234,[x*.51,g+.157,_-.006],[x*.521,g+.157,_-.006],[x*.576,n-.163,_-.006],[x*.565,n-.163,_-.006])),i.rect(11868441,x*.574,g+.029,x*.787,g+.065,a+.049),i.box(x,o+.057,0,.031,.066,s[1]-s[0]-2*h-.12,te);const w=d?M:(c?-.327:l?-.037:.086)*a;for(const E of[d?p:(c?-.46:-.388)*a,w,.401*a])i.box(x,(n+o)/2,E,.008,n-o-.11,.009,te);d&&(i.doorSide=v),i.box(x,n-.136,w-.16,.033,.039,.189,en),i.doorSide=0,i.box(x,n-.136,c?w+.16:.401*a-.16,.033,.039,.189,en),i.box(x,n-.156,-a*.478,.018,.027,.088,v<0?io:so),d||i.box(x,o+.14,0,.019,.018,a*.775,l?en:Ye)}e&&(i.rect(en,-.344*r,n-.163,.344*r,n-.14,a+.009),i.rect(3752783,-.067,n-.199,.067,n-.106,a+.016),i.face(en,[-.058,n-.13,a+.02],[0,n-.182,a+.02],[.058,n-.13,a+.02]))}function z_(i,t,e,n){const s=t.width/2,r=t.length/2,a=t.type==="van",o=t.type==="suv",c=(a?-.848:-.593)*r,l=(a?.958:o?.925:.765)*r,h=(a?-.589:-.175)*r,f=(a?.918:o?.782:.354)*r,u=t.height-.065,d=n-.012,p=a?.845:o?.793:.75;function M(w,E,R,y){function b(D,U,B,z,V){i.face(V,w(D,B),w(U,B),w(U,z),w(D,z))}const N=R?.044:a?.093:.05,A=.083;b(0,1,0,A,Ye),b(0,1,.922,1,Ye),b(0,N,A,.922,Ye),b(1-N,1,A,.922,Ye);const I=(1-2*N)/E;for(let D=0;D<E;D++){const U=N+D*I,B=U+I,z=e?.012:.008;if(b(U,U+z,A,.922,te),e){const V=U+z,Q=B-z;b(V,Q,A,.108,R?en:te),b(V,Q,.89,.922,te),i.window((K,ot)=>w(we(V,Q,K),we(.108,.89,ot)),R?0:2,y)}else b(U+z,B-z,A,.922,po);b(B-z,B,A,.922,te)}}const g=w=>s*we(.93,p,w),m=e&&t.type==="sedan";for(const w of vr){const E=(A,I)=>[w*g(I),we(d,u,I),we(we(c,h,I),we(l,f,I),A)];if(m){const A=nn.z+nn.length,I=(D,U)=>[w*g(U),we(d,u,U),we(we(nn.z,h+.057,U),A,D)];M((D,U)=>[w*g(U),we(d,u,U),we(E(0,U)[2],I(0,U)[2],D)],1,!0,w),i.doorSide=w,M(I,1,!0,w),i.doorSide=0,M((D,U)=>[w*g(U),we(d,u,U),we(A,E(1,U)[2],D)],1,!0,w)}else M(E,a?4:o?3:2,!0,w);const R=(A,I)=>[(2*A-1)*g(I),we(d,u,I),w===1?we(l,f,I):we(c,h,I)];if(M(R,w===1&&a?2:1,!1,w),w===1&&e&&(o||a)){const A=(I,D)=>{const U=R(I,D);return U[2]+=.021,U};i.face(te,A(.46,.108),A(.464,.15),A(.85,.128),A(.85,.096))}const y=w*s*p,b=t.height;if(!e)continue;const N=m?nn.z+.12:we(c,l,.133);if(m&&(i.doorSide=w),i.box(w*s,n+.085,N,.217,.055,.096,te),i.box(w*(s+.098),n+.154,N,.208,a?.268:.109,.138,te),i.box(w*(s+.099),n+(a?.271:.196),N-.012,.193,.057,.126,Ye),i.rect(7572897,w*(s+.012),n+(a?.043:.114),w*(s+.182),n+(a?.26:.19),N+.074),i.doorSide=0,o){i.box(y*.88,b+.016,(h+f)/2,.044,.037,f-h-.15,te);for(const A of[h+.14,f-.14])i.box(y*.88,b-.025,A,.044,.067,.106,te)}a&&(i.box(w*s*.954,n-.035,l-.159,.049,.075,.29,12856875),i.box(w*s,n-.227,r*.37,.022,.042,r*.8,te))}let v=[];const x=e?[-1,-.925,-.79,-.49,0,.49,.79,.925,1]:[-1,-.79,0,.79,1],_=e?[0,.048,.14,.5,.86,.952,1]:[0,.14,.86,1];for(const w of _){const E=we(h,f,w),R=Math.min(1,Math.min(w,1-w)*8)**.56,y=x.map(b=>[b*s*p,u+.065*R*(1-b*b)**.37,E]);if(v.length)for(let b=1;b<y.length;b++)i.curve(Ye,v[b-1],y[b-1],y[b],v[b]);v=y}if(e&&!a){const w=we(h,f,.76);for(const E of vr)i.face(te,[0,t.height+.084,w+.067],[E*.041,t.height-.005,w-.093],[E*.042,t.height-.004,w+.095])}(o||a)&&i.box(0,u,f+.039,s*1.53,.052,.105,Ye),e&&i.box(0,u-.016,f+.039,.36,.031,.12,ds)}function V_(i,t,e){const n=t.length/2,s=t.width/2,r=t.height,a=-n+2.21;i.box(0,.668,0,1.6,.39,t.length-.18,te),i.box(0,.964,0,2*s-.142,.181,t.length-.124,te),i.box(0,1.912,-n+1,2*s-.18,1.839,2,Ye),i.face(Ye,[-s+.12,2.83,-n+.28],[s-.12,2.83,-n+.28],[s-.12,r-.04,a],[-s+.12,r-.04,a]),i.box(0,(r+1.066)/2,(n+a)/2,2*s,r-1.066,n-a,13290179),i.rect(po,-s+.18,1.824,s-.18,2.574,-n-.015),i.rect(te,-.651,1.08,.651,1.588,-n-.015),i.box(0,.544,n-.104,s*1.87,.168,.182,en),i.plate(.804,n-.031,e),i.rect(7107450,-.027,1.078,.027,r,n+.005);for(const o of vr){const c=o*s;if(i.box(c*.88,.815,n-.074,.265,.162,.165,ds),i.box(c*.91,1.21,-n-.009,.184,.159,.043,dd),i.box(c*.95,2.173,-n+.817,.035,.728,1.248,po),i.face(Ye,[c*.901,2.83,-n+.28],[c*.901,r-.04,a],[c*.901,2.83,a]),i.rect(7634562,.969*c,1.079,c,r,n+.009),i.rect(13907495,.406*c,1.165,.889*c,1.304,n+.012),i.rect(15975224,.43*c,1.202,.858*c,1.272,n+.016),i.rect(o<0?io:so,c*(e?.89:.815),.749,c*.978,.879,n+(e?.018:.043)),!!e){i.rect(13185319,c*.79,r-.093,c*.964,r-.024,n+.008),i.box(c,3.499,(a+n)/2,.036,.063,n-a,10397092),i.box(c,1.271,(a+n)/2,.036,.038,n-a,12944177),i.box(c*.89,.712,-n+1.982,.226,.639,.135,te),i.box(c*.89,.538,n-.75,.238,.735,.073,gi);for(const l of[a+.24,a+2,a+3.8,n-.24])i.box(c,1.12,l,.06,.065,.169,13074474);i.box(c,1.843,-n+.227,.342,.045,.064,te),i.box(c*1.09,2.052,-n+.227,.182,.448,.141,te),i.rect(7176590,c*1.042,1.907,c*1.143,2.243,-n+.305),i.box(c*.909,1.658,-n+1.39,.074,.057,.183,te),i.box(c*.922,1.552,-n+1.598,.043,1.127,.011,te),i.box(c*.67,2.313,n+.024,.053,r-1.17,.062,9542300),i.box(c*.695,1.674,n+.062,.305,.053,.062,te),i.box(c,1.138,(n+a)/2,.022,.095,n-a,en),i.box(c*.884,.658,.047,.085,.225,2.14,en);for(let l=0;l<7;l++)i.box(c*.97,1.273+l*.335,n+.02,.119,.054,.052,9673372),i.box(c,2.326,a+l*.882,.017,2.287,.025,13619924)}}}const pd=i=>i.type==="truck"?2.855:i.length*.315,md=i=>i.type==="truck"?2.829:i.length*.304;function G_(i,t){const e=new O_(i),n=[-pd(i),md(i)];if(i.type==="truck"&&n.splice(1,0,1.695),i.type==="truck")V_(e,i,t);else{const s=i.type==="van"?1.23:i.type==="suv"?1.087:.951;k_(e,i,t,s,n),z_(e,i,t,s)}for(const s of n)for(const r of vr)B_(e,r,i,s,t);return e.geometry()}const Vr=Mf+32;function H_(){const i=new am({vertexColors:!0,side:sn,specular:7830399,shininess:72});return i.onBeforeCompile=t=>{t.vertexShader=`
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
        vec2 pivot = vec2(doorSide * ${nn.x}, ${nn.z});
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
      `)},i}function W_(){const t=new Uint8Array(16384);for(let r=0;r<64;r++)for(let a=0;a<64;a++){const o=(a+.5)/64*2-1,c=(r+.5)/64*2-1,l=Math.hypot(Math.max(0,Math.abs(o)-.48),Math.max(0,Math.abs(c)-.68)*1.6),h=Math.hypot(Math.max(0,Math.abs(o-.13)-.49),Math.max(0,Math.abs(c-.05)-.7)*1.6),f=Math.max(0,Math.min(1,(.47-l)*3.9))*.48+Math.max(0,Math.min(1,(.36-h)*10))*.34;t.set([8,14,23,Math.round(f*255)],(r*64+a)*4)}const e=new bs(t,64,64);e.colorSpace=un,e.magFilter=e.minFilter=Oe,e.needsUpdate=!0;const n=new je({map:e,transparent:!0,depthWrite:!1}),s=new Ri(new He(1,1).rotateX(-Math.PI/2),n,Vr);return s.instanceMatrix.setUsage(Qn),s.frustumCulled=!1,s}function X_(){const i=new He(1,1,14,12),t=i.getAttribute("uv"),e=[];for(let s=0;s<t.count;s++){const r=t.getY(s),a=Math.abs(t.getX(s)-.5),c=Math.min(1,r*12)*(1-r*r)*Math.exp(-(((a-.19)/(.105+r*.05))**2));e.push(c,c*.93,c*.76)}i.setAttribute("color",new re(e,3));const n=new Ke(i,new je({blending:Lc,vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1}));return n.name="Headlight beams",n.visible=n.frustumCulled=!1,n}class q_ extends Xd{root=new In;pose=new _e;color=new Ht;cinematic=!1;shadows=W_();beams=X_();batches=[];constructor(){super();const t=H_();this.root.add(this.shadows);for(const e of bi)for(const n of[!0,!1]){const s=G_(e,n),r=new ea(new Float32Array(Vr*4),4).setUsage(Qn),a=new ea(new Float32Array(Vr*4),4).setUsage(Qn);s.setAttribute("signals",r),s.setAttribute("articulation",a);const o=new Ri(s,t,Vr);o.setColorAt(0,this.color),o.instanceColor.setUsage(Qn),o.instanceMatrix.setUsage(Qn),o.frustumCulled=!1,o.count=0,this.root.add(o),this.batches.push({mesh:o,signals:r,articulation:a})}this.root.add(this.beams),this.reset()}shine(t,e,n,s,r){const{uv:a,position:o}=this.beams.geometry.attributes,c=Math.sin(s),l=Math.cos(s);for(let h=0;h<a.count;h++){const f=a.getY(h),u=(a.getX(h)-.5)*(3.25+4*f),d=r+18*f,p=e+u*l-d*c,M=n-u*c-d*l;o.setXYZ(h,p,t(M)+Po(this.distance-M,p)+.044,M)}o.needsUpdate=!0,this.beams.visible=!0}place(t,e,n,s,r,a,o,c,l,h,f,u=!1,d=0){const p=bi[n],M=p.length/2;if(u&&this.shine(t,r,a,o,M),a<-e-M||a>(this.cinematic?20:6)+M||this.shadows.count>=Vr||!this.cinematic&&p.height>2&&a>M+.43&&Math.abs(r-this.playerX)<p.width*.5+.38)return;const{mesh:g,signals:m,articulation:v}=this.batches[n*2+(a<-39&&!d?1:0)],x=this.pose,_=-Math.atan((t(a+1)-t(a-1))*.5),w=pd(p),E=md(p),R=this.distance-a,y=Math.sin(o),b=Math.cos(o),N=Po(R+w*b,r-w*y),A=Po(R-E*b,r+E*y),I=Math.atan((N-A)/(w+E));x.position.set(r,t(a)+(N*E+A*w)/(w+E),a),x.rotation.set(_+I,o,0),x.scale.set(c,1,1),x.updateMatrix();const D=g.count++;g.setMatrixAt(D,x.matrix),g.setColorAt(D,this.color.setHex(s)),m.setXYZW(D,l,h,Math.sin(f),Math.cos(f)),v.setXYZW(D,Math.sign(d),Math.sin(d),Math.cos(d),+u),x.position.y=t(a)+.039,x.rotation.x=_,x.scale.set(p.width*c*1.48,1,p.length*1.17),x.updateMatrix(),this.shadows.setMatrixAt(this.shadows.count++,x.matrix)}render(t,e,n,s=!1){this.cinematic=s;for(const{mesh:r}of this.batches)r.count=0;this.shadows.count=0,this.beams.visible=!1;for(const r of this.cars)r.active&&this.place(t,e,r.kind,r.color,r.x,-r.ahead,r.yaw,r.widthScale,r.brakeLight,r.flashing,(this.distance+r.ahead)/bi[r.kind].wheel,r.headlights);if(n)for(const r of n)this.place(t,e,r.kind,r.color,r.x,r.z,r.yaw,1,-1,0,0,!1,r.kind===0?r.doorAngle:0);this.shadows.instanceMatrix.needsUpdate=!0;for(const{mesh:r,signals:a,articulation:o}of this.batches)r.visible=r.count>0,r.visible&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0,a.needsUpdate=!0,o.needsUpdate=!0)}}const Ku=new L(0,-1,0),os=new L,Dr=new L,zi=new L,Wa=["wheels","buckle","knees","stretch","gloves","helmet","look","weight","rest"],{smoothstep:Ju}=Ne;class Y_{action="wheels";clock=-2.4;duration=3.6;weight=0;advance(t,e){if(!e){this.weight=Math.max(0,this.weight-t*2.25);return}if(this.clock+=t,this.clock>=this.duration){this.clock=-1.3-Math.random()*2;const s=Wa.indexOf(this.action);this.action=Wa[(s+1+Math.floor(Math.random()*(Wa.length-1)))%Wa.length],this.duration=2.7+Math.random()*1.25}const n=this.clock/this.duration;this.weight=Ju(n,0,.33)*(1-Ju(n,.64,1))}body(t,e,n,s){const r=this.weight;switch(this.action){case"wheels":t.position.x+=.049*r,t.position.y-=.143*r,t.position.z+=.07*r,e.rotateX(.41*r),e.rotateY(.59*r),n.rotateY(.72*r),n.rotateX(-.6*r);break;case"buckle":t.position.x+=.06*r,t.position.z+=.069*r,t.position.y-=.318*r,e.rotateX(-1.12*r),n.rotateX(-1.18*r);break;case"stretch":case"knees":{const a=this.action==="knees"?.14+.073*Math.sin(s*5):.186;t.position.y-=a*r,e.rotateX(-.34*r),t.position.z+=.08*r;break}case"weight":t.position.x-=.159*r,e.rotateZ(.1*r);break;case"look":n.rotateY(.78*r),e.rotateY(.28*r);break;case"helmet":case"gloves":n.rotateX(-.38*r);break;case"rest":e.rotateX(-.12*r),n.rotateX(-.2*r)}}skate(t,e){const n=this.weight;t===-1&&(this.action==="wheels"?(e.position.lerp(zi.set(-.166,.836,.596),n),e.rotateX(-1.42*n),e.rotateY(-.56*n)):this.action==="buckle"?(e.position.lerp(zi.set(-.25,.24,-.422),n),e.rotateY(-.49*n)):this.action==="stretch"&&(e.position.x-=.43*n))}arm(t,e,n,s,r,a,o){const c=this.weight;if(!c)return;if(this.action==="wheels"&&t<0)zi.set(-.073,.051,.102).applyQuaternion(s.quaternion).add(s.position);else if(this.action==="buckle"&&t<0)zi.set(-.079,.229,.014).applyQuaternion(s.quaternion).add(s.position);else if(this.action==="helmet")zi.set(.185*t,.023,.006).applyQuaternion(r.quaternion).add(r.position);else if(this.action==="gloves")zi.set(t*.061,.344+.032*Math.sin(o*6)*t,-.342).applyQuaternion(a.quaternion).add(a.position);else return;os.set(0,-.265,0).applyQuaternion(n.quaternion).add(n.position).lerp(zi,c).sub(e.position);const l=Ne.clamp(os.length(),.092,.559);os.normalize();const h=(.295**2-.265**2+l*l)/(2*l);Dr.set(t,-.5,.21).lerp(zi.subVectors(n.position,e.position).normalize(),1-c),Dr.addScaledVector(os,-Dr.dot(os)).normalize(),n.position.copy(e.position).addScaledVector(os,h).addScaledVector(Dr,Math.sqrt(.295**2-h**2)),e.quaternion.setFromUnitVectors(Ku,Dr.subVectors(n.position,e.position).normalize()),n.quaternion.setFromUnitVectors(Ku,os.multiplyScalar(l).add(e.position).sub(n.position).normalize())}}const ye={cloth:0,rubber:1,shell:2,lens:3,metal:4,skin:5},gd=[[231,0],[184,0],[101,12],[47,48],[90,143],[178,0]],xd=gd.length;function j_(){const i=new bs(new Uint8Array(gd.flatMap(([n,s])=>[255,n,s,255])),xd,1);i.channel=1,i.needsUpdate=!0;const t=new Uint8Array(4096*4);for(let n=0;n<64;++n)for(let s=0;s<64;++s){const r=(s+2*n&7)>4,o=(s+(n&8)&15)<3&&(n&7)<3?108:r?214:251;t.set([o,o,o,255],4*(s+64*n))}const e=new bs(t,64,64);return e.wrapS=e.wrapT=Ss,e.generateMipmaps=!0,e.magFilter=Oe,e.minFilter=yi,e.needsUpdate=!0,new rm({vertexColors:!0,map:e,roughnessMap:i,metalnessMap:i,roughness:1,metalness:1})}const ne=1185049,ji=2632752,Hn=4475213,vd=11350293,fn=16079645,Z_=16744744,hn=15855076,ro=12154962,Cl=1316377,Ts=9803413,wc=Math.PI*2;class $_{positions=[];colors=[];clothUV=[];finishUV=[];coating=ye.cloth;joints=[];indices=[];color=new Ht;bones=[];joint(t){const e=new Hf;return e.name=t,this.bones.push(e),e}vertex(t,e,n,s=1){const r=this.positions.length/3;return this.positions.push(t,e,n),this.colors.push(this.color.r*s,this.color.g*s,this.color.b*s),this.coating===ye.cloth?this.clothUV.push(7*t+4*n,7*e):this.clothUV.push(.08,.105),this.finishUV.push((this.coating+.5)/xd,.5),this.joints.push(this.bones.length-1,0,0,0),r}quad(t,e,n,s){this.indices.push(t,e,s,e,n,s)}loft(t,e,n=12,s=0,r=n,a=0){this.color.setHex(t);const o=r===n,c=o?n:r+1;let l=this.positions.length/3;for(let h=0;h<e.length;h++,l+=c){const[f,u,d,p=0,M=0]=e[h];for(let g=0;g<c;g++){const m=wc*(s+g)/n,v=this.coating===ye.cloth&&u>.055?Math.sin(6*m+f*21)*Math.cos(4*m-f*37):0;this.vertex(M+Math.sin(m)*(u+a+.0021*v),f+.003*v,p+Math.cos(m)*(d+a+.0021*v),(h===0?.8:1)*(1+.1*v))}if(h)for(let g=0;g<r;g++){const m=l+g,v=l+(g+1)%c;this.quad(m-c,v-c,v,m)}}if(o&&a===0)for(const h of[0,e.length-1]){const[f,u,d,p=0,M=0]=e[h],g=this.vertex(M,f,p,h===0?.7:1);for(let m=0;m<n;m++){const v=wc*m/n,x=this.vertex(M+Math.sin(v)*u,f,p+Math.cos(v)*d),_=g+1+(m+1)%n;h?this.indices.push(g,x,_):this.indices.push(g,_,x)}}}oval(t,[e,n,s],[r,a,o],c=8){this.loft(t,[-1,-.74,0,.74,1].map(l=>{const h=Math.sqrt(1-l*l)||.12;return[n+a*l,r*h,o*h,s,e]}),c)}print(t,e,n,s,r){this.color.setHex(t);const a=(o,c)=>(o+=(c-.386)*.2,this.vertex(o,c,.011+.127*Math.sqrt(1-(o/.201)**2)));for(let o=0;o<=4;o++){const c=s+(r-s)*o/4,l=a(c,e);a(c,n),o&&this.quad(l-2,l,l+1,l-1)}}wheel(){const e=[[-.016,.001,Cl],[-.016,.009,Ts],[-.012,.015,Hn],[-.012,.026,Hn],[-.012,.03,fn],[-.012,.035,Cl],[-.011,.043,hn],[-.007,.049,11840411],[0,.051,8683380]];let n=this.positions.length/3;const s=e.concat(e.slice(0,-1).reverse().map(([r,a,o])=>[-r,a,o]));for(let r=0;r<s.length;r++,n+=24){const[a,o,c]=s[r];this.coating=o<.031?ye.metal:ye.rubber;for(let l=0;l<24;l++){const h=l*wc/24;if(this.color.setHex(o>=.015&&o<.03?l%3?ne:Ts:c),this.vertex(a,o*Math.sin(h),o*Math.cos(h)),r){const f=n+l,u=n+(l+1)%24;this.quad(f-24,f,u,u-24)}}}}finish(){const t=new Xe,e=new Float32Array(this.joints.length);for(let s=0;s<e.length;s+=4)e[s]=1;t.setAttribute("position",new re(this.positions,3)),t.setAttribute("color",new re(this.colors,3)),t.setAttribute("uv",new re(this.clothUV,2)),t.setAttribute("uv1",new re(this.finishUV,2)),t.setAttribute("skinIndex",new Zl(this.joints,4)),t.setAttribute("skinWeight",new re(e,4)),t.setIndex(this.indices),t.computeVertexNormals();const n=new dp(t,j_());return n.name="Traffic Skater",n.add(...this.bones.filter(s=>!s.parent)),n.bind(new $l(this.bones)),n.frustumCulled=!1,n.castShadow=!0,n}}function K_(i){const t=i.joint("jacket"),e=[[.004,.155,.117],[.043,.169,.129],[.062,.165,.123],[.081,.172,.131],[.156,.16,.121],[.21,.153,.111],[.262,.169,.118],[.311,.187,.124],[.338,.201,.125,.006],[.451,.201,.125,.006],[.49,.225,.115],[.522,.206,.1],[.552,.136,.085],[.568,.07,.068]];i.loft(ji,e,20),i.loft(ne,e.slice(0,3),20,0,20,.002),i.loft(Hn,e.slice(2,4),20,0,20,.003);for(const n of[-1,1])i.loft(ne,e.slice(2,9),20,5*n-2,4,.004),i.loft(Hn,e.slice(5,9),20,5*n-1,2,.006),i.loft(fn,e.slice(7,9),20,5*n-2,4,.007),i.loft(fn,e.slice(8,11),20,5*n-2,4,.004),i.loft(ne,e.slice(3,5),20,n===1?0:-3,3,.006);i.loft(fn,e.slice(10),20,0,20,.005),i.loft(ne,[[.526,.109,.106],[.552,.105,.097],[.598,.085,.081]]),i.loft(Hn,[[.581,.095,.089],[.589,.093,.087]]),i.coating=ye.skin,i.loft(ro,[[.554,.067,.067],[.666,.063,.067,-.005]]),i.coating=ye.cloth,i.loft(fn,e.slice(9,11),20,-3,6,.003),i.loft(ne,[[.447,.202,.127,.006],[.457,.21,.131,.004]],20,-3,6),i.loft(hn,[[.461,.212,.131],[.47,.218,.128]],20,-3,6),i.loft(ne,[[.153,.164,.128],[.169,.162,.127]],20,-3,6),i.loft(Ts,[[.157,.169,.132],[.162,.169,.132]],20,-2,4),i.loft(fn,[[.124,.009,.007,.125,-.046],[.164,.006,.005,.127,-.043]],6);for(let n=-2;n<=2;n++)i.loft(n?Ts:fn,[[.023,.173,.133],[.033,.175,.134]],40,2*n,1);return i.coating=ye.rubber,i.print(hn,.424,.447,-.11,-.007),i.print(hn,.346,.426,-.073,-.044),i.print(hn,.424,.447,.008,.102),i.print(hn,.385,.426,.008,.034),i.print(hn,.385,.407,.032,.102),i.print(hn,.365,.386,.076,.102),i.print(hn,.346,.367,.008,.102),t}function J_(i){const t=i.joint("helmet");i.coating=ye.skin,i.loft(ro,[[-.114,.036,.038,-.056],[-.099,.056,.062,-.036],[-.078,.071,.077,-.015],[-.021,.082,.096],[.054,.081,.102],[.089,.051,.06]]),i.oval(ro,[0,-.045,-.096],[.015,.023,.015]),i.coating=ye.rubber,i.loft(ne,[[-.073,.066,.089],[-.043,.087,.104],[.025,.096,.113]],16,-5,10),i.coating=ye.lens,i.loft(3815735,[[-.042,.088,.112],[-.021,.095,.12],[.006,.097,.122]],16,4,8),i.coating=ye.rubber;for(const n of[-1,1])i.oval(ro,[n*.08,-.042,.004],[.014,.024,.017]),i.oval(ne,[n*.078,-.052,-.03],[.01,.062,.012]);const e=[[-.014,.094,.12,.012],[.005,.105,.136,.017],[.032,.113,.144,.019],[.054,.114,.149,.016],[.095,.096,.128,.014],[.124,.068,.089,.009],[.137,.024,.047]];i.coating=ye.shell,i.loft(hn,e,24),i.loft(ne,e.slice(0,3),24,0,24,.002),i.loft(ne,e.slice(2,5),24,-1,2,.002),i.loft(fn,e.slice(2),24,-1,2,.004),i.loft(vd,e.slice(1,3),24,-1,2,.004),i.loft(hn,[[.011,.111,.146,.015],[.017,.113,.148,.015]],24,-1,2,.005);for(const n of[-1,1])i.loft(ne,e.slice(3,6),24,n===1?1:-2,1,.003),i.loft(ne,e.slice(3,5),24,n===1?3:-4,1,.003),i.loft(ne,e.slice(3,5),24,n===1?5:-6,1,.003),i.loft(ji,e.slice(4,6),24,n===1?8:-9,1,.002),i.loft(ne,e.slice(2,4),24,n===1?4:-10,6,.003),i.loft(fn,e.slice(2,4),24,n===1?7:-8,1,.004);return i.coating=ye.cloth,t}function Q_(i,t){i.coating=ye.cloth;const e=i.joint("sleeve"),n=[[-.324,.046,.047],[-.282,.058,.055],[-.248,.06,.063],[-.204,.061,.071,.004],[-.173,.064,.073,.004],[-.152,.065,.076],[-.092,.071,.077],[-.053,.076,.082],[-.011,.074,.084],[.025,.066,.073],[.053,.048,.053],[.066,.022,.027]];i.loft(ji,n),i.loft(ne,n.slice(0,3),12,0,12,.002),i.loft(hn,n.slice(4,6),12,0,12,.002),i.loft(fn,n.slice(5),12,0,12,.002),i.loft(vd,n.slice(5,9),12,t*3-1,2,.004),i.loft(ne,n.slice(6,8),12,t*3-1,2,.006);const s=i.joint("elbow"),r=[[-.268,.039,.037],[-.223,.042,.044],[-.173,.045,.047],[-.161,.047,.048],[-.11,.055,.056],[-.053,.057,.058],[.012,.052,.05],[.042,.036,.035]];i.loft(Hn,r),i.coating=ye.rubber,i.loft(fn,r.slice(2,4),12,0,12,.001),i.loft(ne,r.slice(4,7),12,-3,6,.007),i.loft(ne,[[-.284,.042,.044],[-.227,.045,.046]]);const a=i.joint("glove");s.add(a),i.oval(ji,[0,-.04,-.009],[.033,.053,.047]),i.oval(ne,[t*.025,-.039,-.007],[.014,.033,.04]),i.oval(ne,[-t*.023,-.036,-.05],[.017,.038,.017]),i.oval(ne,[-t*.029,-.037,-.009],[.019,.036,.042]);for(let o=0;o<4;o++){const c=[.035,.042,.039,.03][o];i.oval(ne,[-t*.008,-.07-c*.36,-.04+o*.021],[.022,c,.0115],6)}return{upper:e,lower:s,hand:a}}function tM(i,t){i.coating=ye.cloth;const e=i.joint("thigh"),n=[[-.507,.045,.046],[-.474,.06,.064],[-.434,.065,.074],[-.388,.064,.076],[-.301,.074,.089,-.008],[-.219,.083,.098,-.009],[-.134,.09,.104,-.005],[-.086,.092,.11],[-.031,.092,.117,.012],[.012,.083,.113,.018],[.046,.065,.077,.016]];i.loft(ji,n),i.loft(ne,n.slice(0,4),12,0,12,.002),i.loft(ne,n.slice(3,9),12,t*3-1,2,.002),i.loft(Hn,n.slice(4,8),12,t===1?2:-3,1,.004),i.loft(fn,[[-.348,.072,.085],[-.337,.075,.088]],12,t*3-1,2,.004),i.loft(Ts,[[-.373,.07,.081],[-.361,.073,.084]],12,t*3-1,2,.004);const s=i.joint("shin"),r=[[-.434,.039,.043],[-.329,.04,.045],[-.268,.046,.056,.009],[-.207,.054,.064,.012],[-.153,.059,.069,.013],[-.113,.06,.067,.008],[-.075,.057,.06],[-.005,.06,.059],[.042,.042,.044]];return i.loft(ji,r),i.loft(ne,r.slice(5),12,0,12,.003),i.loft(Hn,r.slice(3,6),12,t*3-2,3,.002),i.loft(ne,r.slice(1,3),12,0,12,.002),i.loft(hn,[[-.277,.047,.056,.009],[-.266,.049,.059,.009]],12),i.coating=ye.shell,i.oval(ne,[0,-.018,-.045],[.067,.091,.042]),i.oval(Hn,[0,-.008,-.077],[.05,.05,.014]),{thigh:e,shin:s}}function eM(i,t){const e=i.joint("inline skate"),n=[-.114,-.006,.102];i.coating=ye.metal;for(const a of[-1,1]){const o=a*.02;for(const c of n)i.loft(fn,[[.04,.003,.009,c,o],[.052,.006,.017,c,o],[.103,.006,.048,c*.88,o]],8),i.oval(Ts,[o*1.25,.051,c],[.004,.008,.008],6),i.oval(ne,[o*1.39,.051,c],[.003,.004,.004],6);i.loft(Z_,[[.089,.005,.147,-.006,o],[.105,.008,.142,-.006,o]],10)}const s=[[.103,.048,.139,-.019],[.113,.059,.152,-.02],[.128,.062,.157,-.02],[.145,.063,.151,-.017],[.16,.062,.123,.008],[.178,.061,.104,.025],[.194,.057,.096,.034],[.223,.055,.08,.046],[.252,.052,.064,.047]];i.coating=ye.rubber,i.loft(Cl,s,16),i.loft(Hn,s.slice(1,3),16,0,16,.002),i.coating=ye.shell,i.loft(hn,s.slice(2,6),16,0,16,.003),i.loft(hn,s.slice(5),16,-5,10,.003),i.loft(ne,s.slice(2,8),16,-1,2,.005),i.loft(fn,s.slice(3,6),16,t===1?2:-4,2,.005),i.loft(ne,s.slice(4,7),16,t===1?4:-6,2,.006),i.loft(ne,s.slice(3,6),16,7,2,.005),i.coating=ye.rubber,i.loft(ne,[[.196,.061,.093,.037],[.214,.061,.086,.043]],16),i.loft(ne,[[.235,.057,.078,.045],[.266,.056,.064,.046],[.289,.048,.055,.042]]),i.loft(fn,[[.239,.061,.079,.045],[.257,.061,.073,.045]],16),i.loft(ji,[[.174,.006,.008,.13],[.248,.01,.011,.117],[.278,.009,.007,.122],[.289,.008,.006,.106]],6),i.coating=ye.metal,i.oval(Hn,[t*.057,.248,.025],[.012,.014,.027],6),i.oval(Ts,[t*.063,.194,.05],[.007,.014,.014],8),i.oval(ne,[t*.068,.194,.05],[.007,.009,.009],6);const r=n.map(a=>{const o=i.joint("wheel");return e.add(o),i.wheel(),{wheel:o,z:a}});return{foot:e,wheels:r}}function nM(){const i=new $_,t=i.joint("hips");i.loft(ji,[[-.092,.129,.078,.024],[-.05,.166,.12,.022],[.012,.178,.131,.013],[.064,.154,.112]],16);const e=K_(i),n=J_(i),s=[-1,1].map(a=>({side:a,...Q_(i,a),...tM(i,a),...eM(i,a)})),r=i.finish();for(const{wheels:a,hand:o}of s){o.position.y=-.265;for(const{wheel:c,z:l}of a)c.position.set(0,.051,l)}return{pelvis:t,torso:e,head:n,limbs:s,mesh:r}}const iM={grade:0,tuck:0,prepare:0,air:0,landing:0,crash:0,menu:!1},{damp:Ie,smoothstep:Xa}=Ne;class Qu{state="Idle";time=0;drive=0;turn=0;stop=0;tuck=0;uphill=0;sprint=0;menu=0;air=0;compress=0;prepare=0;stumble=0;recoil=0;staggerTime=0;bump=0;ramp=0;launch=0;reach=0;brace=0;crash=0;gather=0;advance(t,e,n,s,r,a,o){this.time+=t;const c=Math.min(1,e/23),l=Xa(o.grade,.012,.09),h=Math.max(o.tuck,Xa(-o.grade,.025,.11)*c),f=this.select(e,n,s,r,a,o,l,h);this.state=f,this.menu=o.menu?1:Ie(this.menu,0,8,t),this.crash=o.menu?0:Ie(this.crash,o.crash,17,t);const u=o.menu?0:Ne.clamp(o.stumble??0,0,1);this.staggerTime=u>.01&&this.stumble<.01?0:this.staggerTime+t,this.stumble=Ie(this.stumble,u,19,t),this.bump=Ie(this.bump,o.menu?0:Ne.clamp(o.bump??0,0,1),31,t);const d=f==="Bracing"?o.brace?.amount??0:0;this.brace=d>0?Ie(this.brace,d,22,t):0,this.recoil=Ie(this.recoil,u*(o.stumbleSide||1),13,t);const p=f==="Jump"||f==="Landing"||f==="Jump Preparation";this.gather=Ie(this.gather,p?1:0,p?16:8,t),this.ramp=Ie(this.ramp,o.approach??0,18,t),this.launch=Ie(this.launch,o.takeoff??0,13,t),this.reach=Ie(this.reach,o.descending??0,21,t),this.air=Ie(this.air,p?o.air:0,o.takeoff?10:30,t),this.prepare=Ie(this.prepare,f==="Jump Preparation"?o.prepare:0,22,t),this.compress=Ie(this.compress,p?Math.max(o.prepare,o.landing):0,27,t);const g=(1-this.menu)*(1-this.crash)*(1-Math.max(Xa(this.gather,0,.88),this.air,this.compress)),m=f==="Braking";return this.stop=Ie(this.stop,m?r*Xa(e,0,2.4):0,15,t),this.turn=Ie(this.turn,o.menu?0:n*(.36+.64*Math.sqrt(c)),12,t),this.drive=Ie(this.drive,m||o.menu?0:s,10,t),this.sprint=Ie(this.sprint,f==="Sprint"?1:0,7,t),this.uphill=Ie(this.uphill,f==="Uphill Skating"?l:0,7,t),this.tuck=Ie(this.tuck,(f==="Downhill Tuck"?h:c*.72)*(1-this.drive)*(1-this.stop)*g,8,t),g*(1-.98*this.ramp)}select(t,e,n,s,r,a,o,c){return a.menu?"Idle":a.crash>0?"Crash":a.air>0?"Jump":(a.brace?.amount??0)>.01?"Bracing":a.landing>0?"Landing":a.prepare>0?"Jump Preparation":(a.stumble??0)>.025?"Stumble":s>.025&&t>.02?"Braking":t<.05&&n<.025?"Idle":Math.abs(e)>.24?e>0?"Lean Right":"Lean Left":n>.06?o>.12?"Uphill Skating":t>15&&n>.72?"Sprint":Math.sin(r)>0?"Push Right":"Push Left":c>.28?"Downhill Tuck":"Coasting"}}const Kn=1/120,{clamp:vs}=Ne,wn=new L,Jn=new L,Te=new L,Sn=new L,Ce=new rn,vi=new rn,Mn=new L,oe=new L,Ks=new L,sM=new L(1,0,0);function tf(i,t,e){vi.copy(i.quaternion).invert().multiply(t.quaternion),Sn.set(0,1,0).applyQuaternion(vi);const n=Math.acos(vs(Sn.y,-1,1));n<.035||(i.rotateY(Math.atan2(Sn.x*e,Sn.z*e)),t.quaternion.copy(i.quaternion).multiply(vi.setFromAxisAngle(sM,e*n)))}function mo(i,t,e){const n=t.x*e*.5,s=t.y*e*.5,r=t.z*e*.5;i.set(i.x+n*i.w+s*i.z-r*i.y,i.y+s*i.w+r*i.x-n*i.z,i.z+r*i.w+n*i.y-s*i.x,i.w-n*i.x-s*i.y-r*i.z).normalize()}class rM{constructor(t,e,n,s,r){this.bone=t,this.center=new L(...e),this.invMass=1/n,this.invI=this.invMass/(s*s),t.getWorldQuaternion(this.q),t.getWorldPosition(this.p).add(Te.copy(this.center).applyQuaternion(this.q)),this.probes=r.map(([a,o,c,l])=>({local:new L(a,o,c).sub(this.center),world:new L,radius:l})),this.extent=Math.max(...this.probes.map(a=>a.local.length()+a.radius))}bone;p=new L;q=new rn;before=new L;previous=new rn;v=new L;omega=new L;center;probes;extent;invMass;invI;contact=!1;predict(){this.before.copy(this.p),this.previous.copy(this.q),this.v.y-=9.81*Kn,this.p.addScaledVector(this.v,Kn),mo(this.q,this.omega,Kn),this.contact=!1}weight(t,e){return this.invMass+this.invI*Sn.crossVectors(t,e).lengthSq()}project(t,e,n){this.p.addScaledVector(e,this.invMass*n),mo(this.q,Sn.crossVectors(t,e),this.invI*n)}finish(){const t=this.v.y;this.v.subVectors(this.p,this.before).multiplyScalar(1/Kn),this.contact&&(this.v.y=Math.min(this.v.y,.22+Math.max(t,-.14*t))),vi.copy(this.previous).invert().premultiply(this.q),this.omega.set(vi.x,vi.y,vi.z).multiplyScalar(Math.sign(vi.w)*2/Kn),this.omega.clampLength(0,11).multiplyScalar(this.contact?.72:.973)}energy(){return this.v.lengthSq()/this.invMass+this.omega.lengthSq()/this.invI}}class aM{constructor(t,e,n,s,r,a=0){this.a=t,this.b=e,this.limits=r,this.region=a,this.localA=new L(...n).sub(t.center),this.localB=new L(...s).sub(e.center)}a;b;limits;region;guard=0;rest=0;localA;localB;limit(t,e){Ce.copy(t).invert().multiply(e);const n=Math.sqrt(Ce.x**2+Ce.y**2+Ce.z**2);if(n<1e-8)return!1;const s=(Ce.w<0?-2:2)*Math.atan2(n,Math.abs(Ce.w))/n,r=Ce.x*s,a=Ce.y*s,o=Ce.z*s,c=this.limits;let l=vs(r,c[0],c[1]),h=vs(a,c[2],c[3]),f=vs(o,c[4],c[5]);if(this.region&&this.guard){const d=this.region===1,p=this.region===2,M=this.guard,g=this.rest;if(d||p){const m=d?1.39-g*.18:1.26-g*.16,v=d?.88-g*.24:.435-g*.116,x=d?.39:.45,_=Math.hypot((l-x)/m,h/(d?.98:.62),f/v),w=1-M*(1-1/Math.max(1,_));l=x+(l-x)*w,h*=w,f*=w}else this.region===3?l+=M*(Math.max(l,.46-.22*g)-l):this.region===4&&(l+=M*(Math.min(l,-.31+.18*g)-l))}const u=Math.sqrt(l*l+h*h+f*f);return l===r&&h===a&&f===o&&u<=2.68?!1:(Ce.setFromAxisAngle(Sn.set(l,h,f).normalize(),Math.min(2.68,u)).premultiply(t),!0)}solve(){const{a:t,b:e}=this;if(this.limit(t.q,e.q)){Ce.multiply(vi.copy(e.q).invert()),Sn.set(Ce.x,Ce.y,Ce.z),Sn.clampLength(0,.055);const s=Math.sign(Ce.w)*1.73/(t.invI+e.invI);mo(t.q,Sn,-s*t.invI),mo(e.q,Sn,s*e.invI)}if(wn.copy(this.localA).applyQuaternion(t.q),Jn.copy(this.localB).applyQuaternion(e.q),Te.subVectors(e.p,t.p).add(Jn).sub(wn),Te.lengthSq()<1e-10)return;oe.copy(Te).normalize();const n=1/(t.weight(wn,oe)+e.weight(Jn,oe));t.project(wn,Te,n),e.project(Jn,Te,-n)}damp(){const{a:t,b:e}=this,n=(t.contact||e.contact?.31:.14)/(t.invI+e.invI);if(Te.subVectors(e.omega,t.omega),this.region&&this.guard){Ce.copy(t.q).invert().multiply(e.q);const s=Ce.w<0?-1:1,r=this.region===1?.57:this.region===2?.49:this.region===3?.84:-.74;Sn.set(2*Ce.x*s-r,Ce.y*s,2*Ce.z*s).applyQuaternion(t.q).clampLength(0,1.25),Te.addScaledVector(Sn,this.guard*(1-.82*this.rest)*(e.contact?.28:1)*2.75)}t.omega.addScaledVector(Te,n*t.invI),e.omega.addScaledVector(Te,-n*e.invI)}pose(){const{a:t,b:e}=this,n=t.bone,s=e.bone;s.quaternion.copy(this.limit(n.quaternion,e.q)?Ce:e.q),s.position.copy(n.position).add(wn.addVectors(this.localA,t.center).applyQuaternion(n.quaternion)).sub(Jn.addVectors(this.localB,e.center).applyQuaternion(s.quaternion))}}class oM{constructor(t,e,n=0,s=0){this.a=t,this.b=e,this.startA=n,this.startB=s,this.extentSq=(t.extent+e.extent)**2}a;b;startA;startB;extentSq;solve(){const{a:t,b:e}=this;if(t.p.distanceToSquared(e.p)>this.extentSq)return;let n=0;for(let r=this.startA;r<t.probes.length;++r){const a=t.probes[r];for(let o=this.startB;o<e.probes.length;++o){const c=e.probes[o],l=a.radius+c.radius-.009,h=a.world.distanceToSquared(c.world);if(h>=l*l)continue;const f=l-Math.sqrt(h);f<=n||(n=f,oe.subVectors(a.world,c.world),h<1e-10&&oe.subVectors(t.p,e.p),oe.normalize(),wn.subVectors(a.world,t.p),Jn.subVectors(c.world,e.p))}}if(n<=0)return;const s=1/(t.weight(wn,oe)+e.weight(Jn,oe));Te.copy(oe).multiplyScalar(Math.min(.021,.78*n)),t.project(wn,Te,s),e.project(Jn,Te,-s)}}class cM{c=1;s=0;top=0;box;set(t,e){this.box=t,this.c=Math.cos(t.yaw),this.s=Math.sin(t.yaw),this.top=e(t.z)+t.height}penetration(t,e){const n=this.box,s=this.top+e-t.y;if(s<=0)return 0;const r=t.x-n.x,a=t.z-n.z,o=this.c*r-this.s*a,c=n.halfWidth+e-Math.abs(o);if(c<=0)return 0;const l=this.s*r+this.c*a,h=n.halfDepth+e-Math.abs(l);return h<=0?0:(s<c&&s<h?oe.set(0,1,0):c<h?oe.set(this.c,0,-this.s).multiplyScalar(o<0?-1:1):oe.set(this.s,0,this.c).multiplyScalar(l<0?-1:1),Math.min(c,h,s))}}function ef(i,t,e,n,s){i.contact=!0,wn.copy(e).applyQuaternion(i.q).addScaledVector(oe,-n),Jn.copy(e).applyQuaternion(i.previous).addScaledVector(oe,-n),Ks.subVectors(i.before,i.p).add(Jn).sub(wn),Ks.x+=(s?.vx??0)*Kn,Ks.z+=(s?.vz??0)*Kn,Ks.addScaledVector(oe,-oe.dot(Ks)).clampLength(0,t*(s?.34:.72)),Te.copy(Ks).addScaledVector(oe,t),i.project(wn,Te,1/i.weight(wn,oe))}class lM{bodies=[];joints=[];contacts=[];nearby=[];count=0;remaining=0;slope=0;firstStep=!0;elapsed=0;pairs=[];hit={point:new L,normal:new L,speed:0,box:void 0};record(t,e,n){const s=(t.v.x-(n?.vx??0))*oe.x+t.v.y*oe.y+(t.v.z-(n?.vz??0))*oe.z;-s<=this.hit.speed||n?.bystander||(this.hit.speed=-s,this.hit.point.copy(Mn).addScaledVector(oe,-e),this.hit.normal.copy(oe),this.hit.box=n)}hips;torso;surface;constructor(t,e,n,s,r,a){this.surface=t.mesh;for(const{upper:m,lower:v,thigh:x,shin:_,hand:w}of t.limbs)tf(m,v,1),tf(x,_,-1),w.quaternion.identity();this.surface.updateWorldMatrix(!0,!0);const o=(m,v,x,_,w)=>{const E=new rM(m,v,x,_,w);return this.bodies.push(E),E},c=(m,v,x,_,w=[0,0,0],E=0)=>this.joints.push(new aM(m,v,x,w,_,E));this.hips=o(t.pelvis,[0,0,.01],11,.137,[[-.066,0,.012,.132],[.066,0,.012,.132]]),this.torso=o(t.torso,[0,.287,0],26,.198,[[0,.095,0,.171],[-.075,.26,0,.131],[.075,.26,0,.131],[-.093,.437,0,.144],[.093,.437,0,.144],[0,.545,0,.102]]);const l=o(t.head,[0,.017,.01],5,.121,[[0,.025,.01,.162]]);c(this.hips,this.torso,[0,0,0],[-.79,.33,-.56,.56,-.43,.43]),c(this.torso,l,[0,.682,-.035],[-.55,.7,-.89,.89,-.47,.47]);const h=[],f=(m,v,x=0,_=0)=>this.contacts.push(new oM(m,v,x,_));for(const m of t.limbs){const v=m.side,x=o(m.upper,[0,-.147,0],2.3,.111,[[0,-.022,0,.093],[0,-.147,0,.089],[0,-.257,0,.075]]),_=o(m.lower,[0,-.169,0],1.8,.124,[[0,-.03,0,.073],[0,-.13,0,.076],[0,-.232,0,.063],[0,-.322,-.008,.071]]),w=o(m.thigh,[0,-.201,0],7.9,.154,[[0,-.023,.01,.127],[0,-.167,0,.123],[0,-.304,-.01,.101],[0,-.419,0,.091]]),E=o(m.shin,[0,-.212,0],3.9,.143,[[0,-.026,-.012,.091],[0,-.142,.012,.084],[0,-.25,.01,.077],[0,-.359,0,.065]]),R=o(m.foot,[0,.133,0],1.9,.111,[[0,.06,-.113,.067],[0,.06,0,.064],[0,.06,.102,.067],[0,.133,-.106,.087],[0,.164,.032,.105],[0,.237,.051,.085]]);c(this.torso,x,[v*.207,.475,0],[-.95,2.38,-.98,.98,v>0?-.25:-2.1,v>0?2.1:.25],void 0,1),c(x,_,[0,-.295,0],[.035,2.39,-.47,.47,-.08,.08],void 0,3),c(this.hips,w,[v*.09,0,0],[-.39,2.14,-.57,.57,v>0?-.15:-.89,v>0?.89:.15],void 0,2),c(w,E,[0,-.465,0],[-2.42,-.018,-.1,.1,-.045,.045],void 0,4),c(E,R,[0,-.44,0],[-.53,.78,-.57,.57,-.32,.32],[0,.184,.044]),h.push({upper:x,lower:_,thigh:w,shin:E,skate:R}),f(this.torso,x,0,2),f(this.torso,w,1,2),f(x,l),f(_,l),f(x,this.hips);for(const y of[_,E,R])f(y,this.torso),f(y,this.hips);f(w,R),f(E,l),f(R,l)}const[u,d]=h;this.pairs.push({a:u.skate,b:d.skate,limit:.86},{a:u.lower,b:d.lower,limit:1.02},{a:u.shin,b:d.shin,limit:.65}),f(u.thigh,d.thigh,1,1),f(u.upper,d.upper),f(u.lower,d.lower),f(u.shin,d.shin),f(u.skate,d.skate);for(const m of h){const v=m===u?d:u;f(m.upper,v.lower),f(m.thigh,v.shin),f(m.thigh,v.skate),f(m.shin,v.skate);for(const x of h)f(m.lower,x.thigh),f(m.lower,x.shin),f(m.lower,x.skate)}const p=vs(a,0,1);oe.set(s,0,r).normalize();const g=Math.max(0,n*oe.z-e*oe.x)*(.32+.17*p)+.92*p;for(const m of this.bodies){const v=vs(m.p.y-this.hips.p.y,-.9,.76);m.v.set(e,.14+.36*p,-n),m.v.addScaledVector(oe,g*(1-.41*v)),m.v.z-=v*(1.15+p),m.omega.set(-2.6-p,oe.x*2.2+.45,oe.x*2.87+.57)}}collide(t,e){for(const{local:n,radius:s}of t.probes){Mn.copy(n).applyQuaternion(t.q).add(t.p);const r=e(Mn.z,Mn.x)+s-Mn.y;r>0&&(oe.set(0,1,-this.slope).normalize(),this.record(t,s),ef(t,r,n,s));for(let a=0;a<this.count;++a){const o=this.nearby[a],c=o.penetration(Mn,s);c>0&&(this.record(t,s,o.box),ef(t,c,n,s,o.box))}}}integrate(t){const e=this.hips.p.z;this.slope=(t(e+.15)-t(e-.15))/.3,this.elapsed+=Kn;const n=Ne.smoothstep(this.elapsed,.02,.28),s=Ne.smoothstep(this.elapsed,.3,1.1);for(const o of this.joints)o.guard=n,o.rest=s;let r=0;for(const o of this.bodies)o.predict(),r+=o.energy();for(let o=0;o<7;++o){for(const{a:c,b:l,limit:h}of this.pairs){Te.subVectors(c.p,l.p);const f=Te.length(),u=f-h-(1-s)*.16;if(u<=0)continue;const d=n*Math.min(.0045,.068*u)/(f*(c.invMass+l.invMass));c.p.addScaledVector(Te,-d*c.invMass),l.p.addScaledVector(Te,d*l.invMass)}for(const c of this.joints)c.solve();for(const c of this.bodies)for(const l of c.probes)l.world.copy(l.local).applyQuaternion(c.q).add(c.p);for(const c of this.contacts)c.solve();for(const c of this.bodies)this.collide(c,t)}let a=0;for(const o of this.bodies){const c=Math.max(3.2,o.v.length()+.55);o.finish(),o.v.clampLength(0,Math.min(32,c)).multiplyScalar(.9987),a+=o.energy()}for(const o of this.joints)o.damp();if(a>r){const o=Math.sqrt(r/a);for(const c of this.bodies)c.v.multiplyScalar(o),c.omega.multiplyScalar(o)}}advance(t,e,n,s,r){this.remaining+=vs(t,0,.125),this.count=0;for(const a of n){const o=1.55+32*this.remaining,c=Math.cos(a.yaw),l=Math.sin(a.yaw),h=this.hips.p.x-a.x,f=this.hips.p.z-a.z;if(Math.abs(c*h-l*f)>a.halfWidth+o||Math.abs(l*h+c*f)>a.halfDepth+o)continue;(this.nearby[this.count]??=new cM).set(a,e),this.count++}for(this.firstStep&&(this.clearance(e,s,!0),this.firstStep=!1);this.remaining+1e-10>=Kn;)this.integrate(e),this.remaining-=Kn;r?(this.pose(s),this.clearance(e,s,!1)):s.copy(this.torso.p)}clearance(t,e,n){const s=this.surface;s.updateWorldMatrix(!0,!0);const{position:r,skinIndex:a}=s.geometry.attributes,o=s.skeleton.bones,c=wn.set(0,0,0),l=t(e.z),h=(t(e.z+.3)-t(e.z-.3))/.6;for(let f=0;f<4;++f){let u=0,d=0;for(let p=0;p<r.count;p++){Mn.fromBufferAttribute(r,p).applyMatrix4(o[a.getX(p)].matrixWorld).add(c),Mn.y<l+h*(Mn.z-e.z)+.25&&(u=Math.max(u,t(Mn.z,Mn.x)-Mn.y));for(let M=0;M<this.count;M++){const g=this.nearby[M].penetration(Mn,0);g>d&&(d=g,Te.copy(oe))}}if(d>0&&c.addScaledVector(Te,d+.001),u>0&&(c.y+=u+.001),!d)break}for(const f of this.bodies)f.bone.position.add(c),n&&f.p.add(c);e.add(c)}pose(t){const{hips:e,torso:n}=this;e.bone.quaternion.copy(e.q),e.bone.position.copy(e.p).sub(Te.copy(e.center).applyQuaternion(e.q));for(const s of this.joints)s.pose();t.copy(n.center).applyQuaternion(n.bone.quaternion).add(n.bone.position)}}const{clamp:qa,smoothstep:Ya,damp:hM}=Ne,uM=Math.PI*2;class nf{extension=0;reach=0;lift=0;yaw=0;spin=0;x=0;z=0;rolling=0;tracked=!1;sample(t,e){const n=t/uM+(e<0?.5:0),s=n-Math.floor(n);this.extension=Ya(s,.065,.505)*(1-Ya(s,.535,.964)),this.reach=Ya(s,.115,.548)*(1-Ya(s,.62,.995)),this.lift=Math.sin(Math.PI*qa((s-.535)/.43,0,1))**2}track(t,e,n,s,r,a,o,c,l){const h=s+n.x*r+n.z*a,f=n.z*r-n.x*a,u=this.tracked&&t>0&&t<=.09&&Math.abs(h-this.x)<.7,d=u?qa((h-this.x)/t,-8,8):0,p=e-(u?qa((f-this.z)/t,-3,3):0);this.x=h,this.z=f,this.tracked=!0;const M=d*r+p*a,g=p*r-d*a,m=qa(-Math.atan2(M,Math.max(1.6,g)),-.53,.53),v=Ne.lerp(o,m,u?c:0);this.yaw=u?hM(this.yaw,v,28,t):v;const x=Math.max(0,g*Math.cos(this.yaw)-M*Math.sin(this.yaw));this.rolling=Ne.lerp(x,this.rolling*Math.exp(-.13*t),l),this.spin=this.rolling*t/.051}}const{clamp:Ec,smoothstep:sf}=Ne,rf=new L(0,-1,0),Ur=.295,Tc=.265;class fM{normal=new L;tangent=new L;up=new L;rotation=new rn;basis=new Kt;wrist=new L;target=new L;line=new L;pole=new L;outward=new L;span=0;offset=0;height=0;side=!1;gap=0;set(t,e){const n=Math.cos(e.yaw),s=Math.sin(e.yaw),r=t.position.x-e.x,a=t.position.z-e.z,o=n*r-s*a,c=s*r+n*a,l=Math.abs(o)-e.halfWidth,h=Math.abs(c)-e.halfDepth;this.side=l>h,this.gap=Math.max(l,h),this.offset=this.side?c:o,this.span=Math.max(0,(this.side?e.halfDepth:e.halfWidth)-.116),this.normal.set(this.side?n:s,0,this.side?-s:n).multiplyScalar((this.side?o:c)<0?-1:1),this.tangent.set(this.side?s:n,0,this.side?n:-s),this.rotation.copy(t.quaternion).invert(),this.normal.applyQuaternion(this.rotation),this.tangent.applyQuaternion(this.rotation),this.up.set(0,1,0).applyQuaternion(this.rotation),this.height=e.height<1.6?.842:e.height<1.92?.978:1.14}protect(t,e){let n=0;for(const s of[-1,0,1])this.target.set(s*.207,s?.475:.682,s?0:-.035).applyQuaternion(e.quaternion).add(e.position),n=Math.max(n,(s?.098:.172)-this.gap-this.normal.dot(this.target));t.position.addScaledVector(this.normal,n),e.position.copy(t.position)}protectSkate(t){const e=this.normal,n=.085+.108*Math.abs(e.dot(this.line.set(0,0,1).applyQuaternion(t.quaternion))),s=this.gap+e.dot(this.target.set(0,.15,0).applyQuaternion(t.quaternion).add(t.position));if(s<n){const r=(n-s)/(1-e.y*e.y);t.position.x+=e.x*r,t.position.z+=e.z*r}}protectKnee(t,e,n,s){const r=this.normal,a=.098-this.gap-r.dot(t);if(s*r.dot(n)>=a)return;this.outward.copy(r).addScaledVector(e,-r.dot(e));const o=s*this.outward.length();if(o<1e-6)return;this.outward.normalize();const c=Ec(a/o,-1,1);this.line.crossVectors(e,this.outward);const l=Math.sqrt(1-c*c)*(this.line.dot(n)<0?-1:1);n.copy(this.outward).multiplyScalar(c).addScaledVector(this.line,l)}solve(t,e,n,s,r){const{normal:a,tangent:o,up:c,line:l,pole:h,wrist:f,target:u,outward:d}=this,p=e.position,M=this.side&&t*a.x>0,g=o.dot(p)+(this.side?-.235:t*.132),m=Ec(g+this.offset,-this.span,this.span)-this.offset;u.copy(a).multiplyScalar(.054-this.gap).addScaledVector(o,m),u.addScaledVector(c,(this.height-u.y)/c.y),l.subVectors(u,p);const v=l.dot(a),x=.554**2-v*v;x>0&&l.lengthSq()>.554**2&&Math.abs(m)<this.span&&(l.addScaledVector(a,-v).setLength(Math.sqrt(x)),u.copy(p).addScaledVector(a,v).add(l));const _=M?0:r*(1-sf(u.distanceTo(p),.58,.94));f.copy(s.position).applyQuaternion(n.quaternion).add(n.position);const w=this.gap+a.dot(f);if(_===0&&w>.155&&this.gap+a.dot(n.position)>.09)return;const E=Math.max(_,1-sf(w,.06,.17));f.lerp(u,_);const R=.054+.105*(1-E**3);f.addScaledVector(a,Math.max(0,R-this.gap-a.dot(f))),l.subVectors(f,p);const y=Ec(l.length(),.209,Ur+Tc-.002);l.normalize(),f.copy(p).addScaledVector(l,y);const b=(Ur*Ur-Tc*Tc+y*y)/(2*y),N=Math.sqrt(Math.max(0,Ur*Ur-b*b));h.set((this.side?.61:1.35)*t,-1,.27).addScaledVector(a,.36),h.lerp(d.subVectors(n.position,p).normalize(),1-E),n.position.copy(p).addScaledVector(l,b),h.addScaledVector(l,-h.dot(l)).normalize(),this.gap+a.dot(n.position)+N*a.dot(h)<.085&&(d.copy(a).addScaledVector(l,-a.dot(l)),d.lengthSq()>1e-6&&h.copy(d).normalize()),n.position.addScaledVector(h,N),e.quaternion.setFromUnitVectors(rf,l.subVectors(n.position,p).normalize()),n.quaternion.setFromUnitVectors(rf,l.subVectors(f,n.position).normalize()),d.copy(a).multiplyScalar(t),h.copy(c).negate(),l.crossVectors(d,h),this.rotation.setFromRotationMatrix(this.basis.makeBasis(d,h,l)),s.quaternion.copy(n.quaternion).invert().multiply(this.rotation),this.rotation.identity(),s.quaternion.slerp(this.rotation,1-E)}}const dM=new L(0,-1,0),Ac=.465,af=.44;function ja(i,t,e){i.quaternion.setFromUnitVectors(dM,t.normalize()),i.rotateY(e)}class pM{root=new In;rig=nM();delta=new L;bendPole=new L;visibility(t){const e=this.rig.mesh.material;if(e.opacity===t)return;const n=t>0&&t<1;e.transparent!==n&&(e.transparent=n,e.needsUpdate=!0),e.opacity=t}bend=new L;ankle=new L;brakeFoot=new L;warmup=new Y_;motion=new Qu;left=new nf;right=new nf;support=new fM;ragdoll;focus=new L;get fallHit(){return this.ragdoll?.hit}get falling(){return this.ragdoll!==void 0}get state(){return this.falling?"Crash":this.motion.state}constructor(){this.root.add(this.rig.mesh),this.update(0,0,0,0,0,0)}bounds(t){return this.root.updateWorldMatrix(!0,!1),this.root.updateMatrixWorld(!0),t.setFromObject(this.rig.mesh,!0)}fall(t,e,n,s,r){this.ragdoll||(this.root.updateMatrixWorld(!0),this.ragdoll=new lM(this.rig,t,e,n,s,r),this.root.position.set(0,0,0),this.root.quaternion.identity(),this.ragdoll.pose(this.focus))}simulateFall(t,e,n,s=!0){this.ragdoll?.advance(t,e,n,this.focus,s)}recover(){this.ragdoll=void 0,this.motion=new Qu,this.focus.set(0,0,0);for(const{wheels:t}of this.rig.limbs)for(const{wheel:e}of t)e.rotation.x=0;this.update(0,0,0,0,0,0)}solveLeg(t,e,n,s,r){const{ankle:a,delta:o,bend:c}=this;this.motion.brace&&this.support.protectSkate(n),a.set(0,.184,.044).applyQuaternion(n.quaternion).add(n.position),o.subVectors(a,t.position);const l=Ac+af-.006;if(o.lengthSq()>l*l){const d=Math.sqrt(Math.max(0,l*l-o.y*o.y)/(o.x*o.x+o.z*o.z||1));n.position.x+=o.x*(d-1),n.position.z+=o.z*(d-1),o.x*=d,o.z*=d,a.copy(t.position).add(o)}const h=o.length(),f=(h*h+Ac**2-af**2)/(2*h),u=Math.sqrt(Math.max(0,Ac**2-f**2));o.divideScalar(h),c.set(s*.09-Math.sin(r),0,-Math.cos(r)),s===-1&&this.warmup.action==="wheels"&&this.warmup.weight&&c.lerp(this.bendPole.set(-.12,-1,-.25),this.warmup.weight),c.addScaledVector(o,-c.dot(o)).normalize(),e.position.copy(t.position).addScaledVector(o,f),this.motion.brace&&this.support.protectKnee(e.position,o,c,u),e.position.addScaledVector(c,u),ja(t,o.subVectors(e.position,t.position),r*.65),ja(e,o.subVectors(a,e.position),r)}update(t,e,n,s,r,a,o=iM){if(this.ragdoll)return;const{pelvis:c,torso:l,head:h,limbs:f}=this.rig;this.warmup.advance(t,o.menu);const u=this.motion,d=u.advance(t,e,n,s,r,a,o),{menu:p,crash:M,time:g,prepare:m,bump:v}=u,x=Math.max(u.compress,u.ramp*.69,u.reach*.38),_=Math.min(1,u.air*(1-.45*u.reach)),w=Ne.smoothstep(u.brace,0,.72);w&&o.brace&&this.support.set(this.root,o.brace.box);const E=this.support.normal.x*w,R=u.stumble*(1-w),y=u.recoil*Math.cos(u.staggerTime*13.5)*(1-w),b=Math.cos(this.root.rotation.y),N=Math.sin(this.root.rotation.y),A=Ne.clamp(e/23,0,1)*(1-p),I=u.turn*(1-p)*(1-M)*(1-.65*_)*(1-w),D=u.stop*d,U=u.drive*(1-D)*(1-Math.abs(I)*.26)*(1-.76*R)*d*(1-w),B=U*(1-.29*A+.09*u.uphill),z=u.tuck*d,V=Math.cos(a-.17)*B,Q=Math.sin(a+.18)*B,K=Math.cos(a*2-.32)*B,ot=1-Math.max(U,Ne.smoothstep(A,0,.16),M),st=Math.sin(g*1.86)*ot,rt=Math.sin(g*.82)*p,ct=.193+.326*A+.172*U+.077*u.sprint*U+.109*u.uphill*U+.286*z-.255*D+.26*x+.11*_+.51*M-.081*p+.012*st+.103*R+.092*m+.105*v,Wt=Ne.lerp(ct,Ne.clamp(this.support.gap*1.16-.073,.28,.67),w);c.position.set(.068*V+.179*I-.074*D+.055*p+.014*rt-.116*M+.096*y,.998-.073*A-.088*U-.085*z-.123*D-.021*K-.035*Math.abs(I)-.166*x-.118*_-.301*M+.006*st-.083*R-.044*m-.128*v-.173*w,.035+.078*A+.034*D+.074*x+.07*M+(.06-Ne.clamp(this.support.gap-.53,0,.13)*.67)*w),c.rotation.set(-.09,.155*V-.088*I-.235*D+.094*p,-.143*I-.079*Q+.055*p-.136*y,"ZXY"),l.position.copy(c.position),l.rotation.set(-Wt,-.248*V-.098*Q-.114*I+.171*D-.161*p+.032*rt+.27*M+.3*E,-.348*I-.154*V-.051*Q+.063*D-.048*p+.36*M-.348*y+.065*E,"ZYX"),w&&this.support.protect(c,l),h.position.set(0,.682+.003*st,-.035).applyQuaternion(l.quaternion).add(l.position),h.rotation.set(-Wt*.31+o.grade*.5+.016*st-.47*M,-.225*I-.058*V+.265*p+.102*rt+.47*E,-.159*I-.043*Q+.21*M-.184*y,"ZXY"),this.warmup.weight&&(this.warmup.body(c,l,h,g),l.position.copy(c.position),h.position.set(0,.682,-.035).applyQuaternion(l.quaternion).add(l.position));for(const{side:bt,foot:W,shin:et,thigh:it,upper:mt,lower:xt,hand:St,wheels:ee}of f){const Ut=bt===1,Z=Ut?this.right:this.left;Z.sample(a,bt);const{extension:tt,reach:J}=Z,ft=Z.lift*U,P=-.078*I-bt*(.035+.345*tt*B+.192*R)+(Ut?-1.326:-.051)*D+(Ut?-.12:.65)*p-bt*(.218*_+.423*M),Pt=-.251*I*(1-u.ramp)+bt*(.294*tt*B-.061*U*(1-tt))+(Ut?.241:.033)*D-.113*y,_t=Math.max(0,.007*Math.abs(Math.sin(Pt))-.002*Math.cos(Pt));if(W.position.set(bt*(.117-.051*U+.454*tt*B-.039*D+.088*M+.096*R)+(Ut?.024:-.112)*p+.024*bt*_,(.143-.043*A)*ft+_t+(Ut?.168:.101)*_*(.91+.52*u.launch),bt*(-.056*(1-U)+.058*I*(1-D)+.268*D-.093*_)+.067*D+U*(-.135+(.438-.118*A)*J)+(Ut?-.02:.055)*p+.154*bt*y+(Ut?.31:-.185)*M),Z.track(t,e,W.position,this.root.position.x,b,N,P,.91*U*(1-ft),Math.max(ft,_)),W.rotation.set(-.372*ft+(Ut?.215:-.216)*_,Z.yaw,Pt,"YXZ"),o.deck){const $=o.deck.forward,Y=o.deck.across;W.position.y=Math.max(0,W.position.y*(1-u.ramp))-W.position.z*$+W.position.x*Y,W.rotateX(Math.atan($*Math.cos(Z.yaw)-Y*Math.sin(Z.yaw)))}this.warmup.weight&&this.warmup.skate(bt,W),it.position.set(bt*.09,0,0).applyQuaternion(c.quaternion).add(c.position),this.solveLeg(it,et,W,bt,P+(Ut?.897:0)*D-.067*I);for(const{wheel:$}of ee)$.rotation.x=o.menu?0:($.rotation.x-Z.spin)%(Math.PI*2);Ut&&(this.brakeFoot.set(_t>0?-.007:0,0,-.006).applyQuaternion(W.quaternion).add(W.position),this.brakeFoot.y=0);const Bt=bt*Math.cos(a-.37)*B,lt=bt*Math.cos(a-.63)*B,C=Math.max(0,lt)+z+1.17*m,S=Math.max(0,-lt),F=Math.max(0,bt*E),q=.28*Math.abs(I)+.64*D+(.88+.28*u.launch)*_+.36*(x-m)+1.2*R+.76*F;mt.position.set(bt*.207,.475+.006*st,0).applyQuaternion(l.quaternion).add(l.position),this.delta.set(bt*(.245+.18*C+q+.26*M)+.12*I,-.879+.45*C+.556*_+.25*M+.55*R+.29*bt*y+.14*m+.33*F,.237+1.25*Bt+.804*z+.26*x+.64*m-.34*_-.79*M+bt*(.16*p-.24*D)+.048*st),ja(mt,this.delta,-.18*bt),xt.position.copy(mt.position).addScaledVector(this.delta,.295),this.delta.set(bt*(-.026-.78*S-.366*C+.55*q+.23*m)+.21*I,-.865+1.22*S+.345*C+.87*_+.46*M+.84*R+.24*m,-.574-.47*S+1.29*C-.61*M+.159*p+.076*rt),ja(xt,this.delta,-.31*bt),St.quaternion.identity(),this.warmup.weight&&this.warmup.arm(bt,mt,xt,W,h,l,g),w&&this.support.solve(bt,mt,xt,St,w)}}}function _d(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Xe;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=of(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let M=0;M<a[h].length;++M)d.push(a[h][M][u]);const p=of(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function of(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new We(a,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){const M=h.getComponent(u,p);o.setComponent(u+f,p,M)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}class bo{pieces=[];part(t,e,n=0,s=0,r=0){t.index&&(t=t.toNonIndexed());const a=new Ht(e),o=t.attributes.position.count,c=new Float32Array(3*o);for(let l=0;l<o;l++)a.toArray(c,l*3);t.deleteAttribute("uv"),t.setAttribute("color",new We(c,3)),this.pieces.push(t.translate(n,s,r))}box(t,e,n,s,r,a,o,c=0,l=0){this.part(new si(r,a,o).rotateX(c).rotateY(l),t,e,n,s)}finish(){const t=_d(this.pieces);for(const e of this.pieces)e.dispose();return t}}const Rl=Math.PI*2,gs=i=>.5+.5*Math.sin(i*73.739+Math.cos(2.89*i)*18.8);function mM(i){const t=new bo,e=ue.rampHeights[i],n=ue.rampLengths[i],s=Math.atan2(e,n),r=Math.hypot(n,e),a=2.36,o=i===0,c=i===1,l=o?7491635:c?5593948:3947322,h=o?[10385490,12227172,11962969,9925198]:c?[7435635,7961724]:[5591634,5591637],f=o?20:c?5:8;for(let u=0;u<f;u++){const d=(u+.5)/f;if(t.box(h[u%h.length],0,d*e-.02,(.5-d)*n,a,.05,r/f-(o?.009:.002),s),o)for(const p of[-1.01,-.88,.88,1.01])t.box(4143411,p,d*e+.008,(.5-d)*n,.024,.006,.024,s)}if(c)for(let u=1;u<29;u++)t.box(4607055,0,e*u/29+.008,n*(.5-u/29),2.23,.017,.031,s);if(i===2){const u=new $f;u.moveTo(-n/2,0),u.lineTo(n/2,e),u.lineTo(n/2,0),t.part(new eh(u,{depth:a-.018,bevelEnabled:!1}).translate(0,0,-a/2+.009).rotateY(Math.PI/2),l);for(let d=0;d<145;d++){const p=gs(d);t.box(d%3?5065806:6710630,(gs(d+403)-.5)*2.28,e*p+.007,n*(.5-p),.01+gs(5+d)*.06,.004,.05,s)}}else for(const u of[-1.11,0,1.11]){t.box(l,u,e/2-.052,0,.09,.105,r,s);for(let d=1;d<=5;d++){const p=d/5,M=e*p-.045;t.box(l,u,M/2,n*(.5-p)+.08,.11,M,.12)}t.box(l,u,.055,-.26,.115,.105,n-.4)}for(const u of[-1,1]){t.box(3420982,1.13*u,e/2+.015,0,.096,.036,r,s);for(let d=0;d<8;d++){const p=(d+.5)/8;t.box(14263374,1.13*u,p*e+.035,n*(.5-p),.091,.007,.29,s)}}t.box(3487543,0,e-.007,.07-n/2,a,.037,.146,s);for(let u=-4;u<=4;u++)t.box(13871973,u*.25,e+.013,.07-n/2,.128,.008,.117,s,-.26);return t.finish()}function gM(){const i=new bo,t=34,e=(s,r)=>{const a=s*Rl/t,o=gs(s%t),c=[.001,.49+.2*o,.84+.123*o,1.02+.06*o,1.085+.24*o][r];return[Math.cos(a)*c,[-1,-.86+.19*o,-.28+.24*o,.045+.092*o,.016][r],Math.sin(a)*c]},n=[[2367777,3156778],[3814192,2630694],[5591637,3815479],[6841705,4407876]];for(let s=0;s<t;s++){for(let o=0;o<4;o++){const c=e(s,o),l=e(s+1,o),h=e(s+1,o+1),f=e(s,o+1),u=new Xe;u.setAttribute("position",new re([...c,...l,...h,...c,...h,...f],3)),u.computeVertexNormals(),i.part(u,n[o][+(gs(s+o*10)>.5)])}const r=Rl*s/t,a=1.13+gs(s+8)*.51;if(s%5===0){const o=-r+.19;i.box(2697002,Math.cos(r)*1.37,.037,Math.sin(r)*1.37,.67,.012,.029,0,o),i.box(2697002,Math.cos(r)*1.78,.038,Math.sin(r)*1.78,.33,.012,.018,0,o-.62)}i.part(new Es(.035+.052*gs(s+35),0).scale(1,2.6,.84),s%2?7565163:4538430,a*Math.cos(r),.04,a*Math.sin(r))}return i.finish()}function xM(i){const t=new bo;if(i===1){t.box(2630950,0,-.058,0,.713,.033,.68);for(let e=-5;e<=5;e++)t.box(6907235,e*.055,-.037,0,.032,.033,.57);for(const e of[-1,1])t.box(4275772,e*.308,-.022,0,.066,.063,.667),t.box(4933446,0,-.02,e*.29,.69,.06,.11),t.box(5722961,0,-.024,e*.13,.6,.025,.047)}else{const e=i===2?.062:.006;for(const[n,s,r]of[[.354,e-.005,3486259],[.338,e,6841956],[.317,e+.001,1973534],[.302,e+.003,4473927]])t.part(new Gn(n,n,.025+s,32),r,0,(s-.025)/2,0);for(let n=-6;n<=6;n++){const s=n*.042,r=Math.sqrt(.283**2-s*s)*2;t.box(6315353,0,e+.007,s,r,.009,.013),t.box(5460047,s,e+.007,0,.012,.008,r)}for(let n=0;n<6;n++){const s=Rl*n/6;t.part(new Gn(.014,.014,.01,6),2433826,.328*Math.cos(s),e+.004,.328*Math.sin(s))}}return t.finish()}function cf(i){const t=new bo,e=16,n=i===1,s=n?.65:2.05,r=n?.067:.089,a=n?10:1;for(let o=0;o<e;o++){const c=r*Math.sin(Math.PI*o/e)**2,l=r*Math.sin(Math.PI*(o+1)/e)**2,h=s*(.5-(o+.5)/e),f=Math.atan2(l-c,s/e);for(let u=0;u<a;u++){const d=2.98/a,p=(u+.5)*d-1.49,M=n?u%2?12290349:2565930:5263185;if(t.box(M,p,(c+l)/2-.042,h,d-.002,.1,s/e/Math.cos(f)+.004,f),!n&&o>=2&&o<8)for(const g of[-1,1])t.box(13091503,g*(8-o)*.17,(c+l)/2+.012,h,.31,.009,s/e,f)}}return t.finish()}function vM(){return new Wn({uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`})}class _M{root=new In;pose=new _e;cuts=[];wet=vM();batches=new Map;constructor(){const t=new Ti({vertexColors:!0,side:sn}),e=(n,s,r=t)=>{const a=s.map(o=>{const c=new Ri(o,r,10);return c.instanceMatrix.setUsage(Qn),c.frustumCulled=!1,this.root.add(c),c});this.batches.set(n,a)};e("ramp",[0,1,2].map(mM)),e("cover",[0,1,2].map(xM)),e("hole",[gM()]),e("puddle",[new He(2.2,2.2).rotateX(-Math.PI/2)],this.wet),e("bump",[cf(0),cf(1)])}render(t,e,n,s){this.wet.uniforms.time.value=(this.wet.uniforms.time.value+s)%300,this.cuts.length=0;for(const r of this.batches.values())for(const a of r)a.count=0;for(const r of Ms(t)){const a=t-r.station;if(r.type==="debris"||a>9||a<-Math.min(e,r.type==="ramp"?146:99))continue;const o=this.batches.get(r.type),c=o[r.variant]??o[0];(r.type==="hole"||r.type==="cover"&&r.variant===1)&&(r.z=a,this.cuts.push(r));const l=this.pose;l.rotation.set(Math.atan(Le(r.station)),r.yaw,0,"XYZ"),l.position.set(r.x,n(a)+.005,a),r.type==="hole"?l.scale.set(r.halfWidth,r.height,r.halfDepth):r.type==="puddle"?l.scale.set(r.halfWidth,1,r.halfDepth):r.type==="bump"&&r.variant===0?l.scale.set(1,r.height/.089,r.halfDepth*2/2.05):l.scale.setScalar(1),l.updateMatrix(),c.setMatrixAt(c.count++,l.matrix)}for(const r of this.batches.values())for(const a of r)a.visible=!!a.count,a.visible&&(a.instanceMatrix.needsUpdate=!0);return this.cuts}}class MM extends An{mode="";horizontal=0;lift=0;incline=0;side=0;response=0;turn=0;subject=new L;cameraLift=0;opening=new L;startAngle=new rn;initialFov=0;startOrbit(){this.opening.copy(this.position),this.startAngle.copy(this.quaternion),this.initialFov=this.fov}orbit(t){const e=t*t*(3-2*t);this.position.lerp(this.opening,1-e),this.position.y+=.24*Math.sin(Math.PI*e),this.position.z+=.69*Math.sin(Math.PI*e),this.quaternion.slerp(this.startAngle,1-e),this.fov+=(this.initialFov-this.fov)*(1-e),this.updateProjectionMatrix()}heading=0;from=new L;startRotation=new rn;fromFov=0;end=new L;endRotation=new rn;offset=new L;corner=new L;extent=new ri;target=new L;direction=new L;framedAspect=0;reset(){this.mode="",this.response=this.side=this.cameraLift=0,this.updateProjectionMatrix()}projectBounds(t){this.updateMatrixWorld(),this.extent.makeEmpty();for(let e=0;e<8;e++)this.corner.set(e&1?t.min.x:t.max.x,e&2?t.min.y:t.max.y,e&4?t.min.z:t.max.z),this.extent.expandByPoint(this.corner.project(this));return this.extent}finish(t,e,n,s=0){if(this.mode!=="framed"&&(this.from.copy(this.position),this.startRotation.copy(this.quaternion),this.fromFov=this.fov,this.mode="framed",this.framedAspect=0),this.aspect!==this.framedAspect){this.framedAspect=this.aspect;const a=this.aspect<=1,o=t.getCenter(this.target),c=this.direction.subVectors(this.from,o);c.y=0,c.normalize();for(const f of n){if(f.height<.5)continue;const u=o.x-f.x,d=o.z-f.z,p=Math.cos(f.yaw),M=Math.sin(f.yaw),g=u*p-d*M,m=u*M+d*p;if(Math.abs(g)>f.halfWidth+1.9||Math.abs(m)>f.halfDepth+1.9)continue;const v=g-Jt(g,-f.halfWidth,f.halfWidth),x=m-Jt(m,-f.halfDepth,f.halfDepth),_=Math.hypot(v,x)||1;c.x+=(p*v+M*x)*1.5/_,c.z+=(p*x-M*v)*1.5/_}c.normalize(),c.y=1.25,c.normalize(),this.fov=46,this.updateProjectionMatrix();let l=1,h=14;for(let f=0;f<14;f++){const u=f===13?h:(l+h)/2;this.position.copy(o).addScaledVector(c,u),this.lookAt(o);const{max:d,min:p}=this.projectBounds(t);d.x-p.x>(a?1.68:.77)||d.y-p.y>(a?.57:1.18)?l=u:h=u}this.extent.getCenter(this.offset),this.offset.x+=a?0:.53,this.offset.y+=a?-.435:.105,this.end.copy(this.position),this.endRotation.copy(this.quaternion)}const r=e*e*(3-2*e);return this.position.lerpVectors(this.from,this.end,r),this.quaternion.slerpQuaternions(this.startRotation,this.endRotation,r),this.translateZ(s*.82),this.fov=this.fromFov+(46-this.fromFov)*r,this.updateProjectionMatrix(),this.projectionMatrix.elements[8]=this.offset.x*r,this.projectionMatrix.elements[9]=this.offset.y*r,this.projectionMatrixInverse.copy(this.projectionMatrix).invert(),this.projectBounds(t)}crash(t,e,n,s,r,a){const o=this.mode!=="crash";this.mode="crash";const c=e.strength,l=(.26+.81*(n*n*(3-2*n)))*c,h=Math.abs(e.nx)>.45?Math.sign(e.nx):t.x>0?-1:1,f=(this.aspect<1?5.7:4.25)-.8*n;o&&this.subject.copy(t),this.subject.lerp(t,1-Math.exp(-s*19));const u=this.subject,d=r.shake?c*Math.exp(-14*n):0,p=h*f*Math.sin(l),M=f*Math.cos(l);let g=1.38+.66*n;for(const m of a){if(m.height<.5||Math.abs(m.z-u.z)>10||Math.abs(m.x-u.x)>7)continue;const v=Math.cos(m.yaw),x=Math.sin(m.yaw);for(let _=1;_<=8;_++){const w=_/8,E=u.x+p*w-m.x,R=u.z+M*w-m.z;if(Math.abs(E*v-R*x)<m.halfWidth+.1&&Math.abs(R*v+E*x)<m.halfDepth+.1){g=Math.max(g,Math.min(5.2,(m.height+.36)/w));break}}}this.cameraLift=o?g:Ee(this.cameraLift,g,g>this.cameraLift?18:4,s),this.position.set(u.x+p+.08*d*Math.sin(142*n),u.y+this.cameraLift+.095*d*Math.sin(112*n),u.z+M),this.lookAt(u.x,u.y+.08,u.z),this.rotateZ(d*.022*Math.sin(84*n)),this.fov=52+(r.dynamicFov?6*(1-n):0),this.updateProjectionMatrix()}constructor(){super(56,1,.07,520)}follow(t,e,n,s,r,a){const o=n?"menu":s.camera,c=this.mode!==o;this.mode=o;const l=this.aspect<1.05,h=o==="fps",f=t.speed/25,u=Math.atan(t.tilt),d=s.shake?1:0,p=s.dynamicFov?f:0;this.side=Ee(this.side,Jt(a,-1,1),4.5,e);let M;if(n){M=l?54:45;const g=l?4.5:3.38,m=(l?.3:.54)+this.side*.105,v=Math.cos(m)*g,_=Math.atan(2*(l?.085:.167)*this.aspect*Math.tan(M*Math.PI/360))-m;this.position.set(t.x-Math.sin(m)*g,r(v)+(l?1.33:1.04),v),this.rotation.set(u-(l?.051:.02),_,0,"YXZ")}else{const g=t.x-ce(t.distance)-t.sway*.87,m=_s(t.distance+(h?7:3));this.heading=c?m:Ee(this.heading,m,9,e),this.horizontal=c?g:Ee(this.horizontal,g,h?23:9.8,e),this.incline=c?u:Ee(this.incline,u,5,e),this.turn=c?t.lean:Ee(this.turn,t.lean,7,e),this.response=Ee(this.response,Jt(t.acceleration/8,-1,1),5.5,e);const v=t.height*((h?.78:.55)+.085*t.takeoff)-(t.prepare*.045+t.landing*.078)*d;this.lift=c?v:Ee(this.lift,v,14,e);const x=(Math.cos(2*t.phase)*t.drive*(1-t.air)+t.kick*3.2*Math.sin(t.elapsed*82))*d,_=(this.turn*(h?.021:.017)+t.stumble*t.stumbleSide*.027*Math.sin(t.elapsed*19))*d;if(h){const w=1.63-.206*f-.064*t.drive-.082*t.brake;this.position.set(ce(t.distance+.24)+this.horizontal+.105*this.turn,w+this.lift-.009*x,-.24),this.rotation.set(this.incline*.88-.076+d*.012*this.response+.0018*x,this.heading-.044*this.turn,_,"YXZ"),M=68+11*p}else{const w=4.04+.63*f+.104*this.response*d;this.position.set(ce(t.distance-w)+this.horizontal,r(w)+2.04+.18*f+this.lift+.008*x,w),this.rotation.set(this.incline-.163-.009*f+d*.009*this.response,this.heading-.047*this.turn,_,"YXZ"),M=54+8*p}l&&(M+=12)}this.fov=c||n?M:Ee(this.fov,M,4.6,e),this.updateProjectionMatrix()}}const yM=new rn,on=new L,Za=new L,SM=[[-.15,-.084,-.15],[.15,-.084,-.15],[-.15,-.084,.15],[.15,-.084,.15],[0,.197,0]],lf=32;class bM{bodies=Array.from({length:lf},()=>({key:NaN,pos:new L,v:new L,spin:new L,rotation:new rn,quiet:0}));index=0;reset(){for(const t of this.bodies)t.key=NaN}find(t){for(const e of this.bodies)if(e.key===t)return e}strike(t,e,n,s){if(this.find(t.station))return;const r=this.bodies[this.index++%lf];r.key=t.station,r.quiet=0,r.pos.set(t.x,Rn(t.station)+.092,-t.station);const a=Jt(e/.29,-1,1),o=Math.min(6.7,.35*s);r.v.set(.29*n-o*.53*a,Math.min(.84,o*.145),-o*(1-.5*Math.abs(a))),r.spin.set(-Math.min(17,o*4.8),-6*a,a*9-n*.56),r.rotation.setFromAxisAngle(on.set(1,0,0),Math.atan(Le(t.station)))}step(t,e,n,s){for(const r of this.bodies){if(!Number.isFinite(r.key))continue;if(r.key<e-23||r.key>e+260){r.key=NaN;continue}const{pos:a,v:o,spin:c,rotation:l}=r,h=-a.z;for(const M of s){const g=a.z+e-M.z,m=a.x-M.x;if(Math.abs(g)>M.halfDepth+.6)continue;const v=Math.cos(M.yaw),x=Math.sin(M.yaw),_=m*v-g*x,w=m*x+g*v;if(Math.abs(_)>M.halfWidth+.16||Math.abs(w)>M.halfDepth+.16)continue;const E=Math.sign(_)||1;a.x+=E*(M.halfWidth+.17-Math.abs(_)),r.quiet=0,o.x=E*1.55,c.z=-E*7,o.z=Math.min(0,(M.vz??0)*.23)}if(r.quiet>.45)continue;o.y-=9.81*t,a.addScaledVector(o,t);const f=c.length();f>1e-4&&l.premultiply(yM.setFromAxisAngle(on.copy(c).normalize(),f*t)).normalize();let u=0;for(const M of SM){Za.fromArray(M).applyQuaternion(l);const g=Rn(-a.z-Za.z)-a.y-Za.y+(M[1]>0?.039:.008);g>u&&(u=g,on.copy(Za))}if(u>0){a.y+=u;const M=o.y+c.z*on.x-c.x*on.z,g=Math.max(0,-1.12*M)/(1+57*(on.x**2+on.z**2));o.y+=g,c.x-=on.z*g*57,c.z+=on.x*g*57;const m=Math.max(0,1-4.6*t);o.x*=m,o.z*=m,c.multiplyScalar(1-5*t),o.lengthSq()<.054&&c.lengthSq()<1.3?r.quiet+=t:r.quiet=0}const d=Si(h)-.165,p=a.x-ce(h);Math.abs(p)>d&&(a.x=ce(h)+Math.sign(p)*d,o.x*=-.23,c.z*=.52);for(const M of n){if(M.type!=="cone"||M.station===r.key)continue;const g=this.find(M.station),m=a.x-(g?.pos.x??M.x),v=a.z-(g?.pos.z??-M.station),x=Math.hypot(m,v);if(x>=.308||x<1e-4)continue;const _=(m*o.x+v*o.z)/x;if(_>=0)continue;g||this.strike(M,0,0,0);const w=g??this.find(M.station);w.quiet=0,on.set(m/x,0,v/x),w.v.addScaledVector(on,_*.59),w.spin.x+=on.z*_*2,w.spin.z-=on.x*_*2,o.addScaledVector(on,-_*.59),a.addScaledVector(on,.309-x)}}}}const wo={branch:[.47,.11,.056],bottle:[.242,.072,.074],can:[.122,.068,.048],rock:[.108,.083,.058],bark:[.32,.111,.067],asphalt:[.46,.29,.049]},hf=[8726559,12370621,13155488,5266789,3558243,15592678],wM=Object.keys(wo);class EM{cones=new bM;items=[];parked=[];pool=Array.from({length:80},()=>({type:"cone",x:0,station:0,halfDepth:0,halfWidth:0,height:0,kind:0,color:0,yaw:0,z:0,span:0,depth:0}));section=-1;lastContact=-1;lastCrossing=-1;exit=0;perfect=!1;seed=-1;triggered=-1;opening=0;door={type:"door",kind:0,color:0,id:-1};doors=[];constructor(){this.sync(0)}reset(){this.cones.reset(),this.lastContact=this.lastCrossing=this.triggered=this.section=-1,this.exit=this.opening=0,this.doors.length=0,this.sync(0)}add(t,e,n,s,r,a,o,c=0,l=0){const h=this.pool[this.items.length];h.station=e,h.type=t,h.x=n+ce(e),h.halfWidth=s*.5,h.halfDepth=r*.5,h.height=a,h.kind=c,h.openSide=h.doorAngle=0,h.color=l,h.yaw=o;const f=Math.abs(Math.cos(o)),u=Math.abs(Math.sin(o));h.span=(s*f+r*u)/2,h.depth=(s*u+r*f)/2,this.items.push(h)}closure(t){const e=ar(t),n=go(t);if(xf(t)){for(const s of[8,15,22,27,34,41,48,56,64,71]){const r=e+s;this.add("cone",r,n*(Si(r)-.3),.32,.32,.32,0),s<42&&this.add("cone",r,n*(aa(r)+.18),.32,.32,.32,0)}return}for(let s=0;s<5;s++){const r=e+7+2.5*s;this.add("cone",r,n*(Si(r)-.4-s*.53),.32,.32,.32,0)}for(const s of[25,39,60]){const r=e+s,a=s===39?0:(t+s)%3,o=bi[a];this.add("parked",r,n*(Si(r)-1.52),o.width,o.length,o.height,_s(r),a,hf[(t+s)%hf.length]),s===39&&(t===1||Ge(t,50)<ue.doorChance[xi(r).level])&&(this.items[this.items.length-1].openSide=-n)}}sync(t){const e=Math.floor(t/24);if(e===this.section&&co()===this.seed)return;this.seed=co(),this.section=e,this.items.length=0;const n=e*24-24,s=e*24+252;for(const r of Ms(t)){if(r.type!=="debris"||r.station<n||r.station>s)continue;const a=wM[r.variant],[o,c,l]=wo[a];this.add(a,r.station,r.x-ce(r.station),o,c,l,r.id?r.yaw+(Ge(r.id,31)-.5)*2.55:.29)}for(let r=Math.max(0,ur(n));r<=ur(s);r++)Zr(r)&&this.closure(r)}animateDoor(t){this.doors.length=0;for(const e of this.items){if(!e.openSide)continue;const n=e.station-t.distance;if(e.station!==this.triggered&&n>=ue.doorWarning-1&&n<=ue.doorWarning&&(this.triggered=e.station,this.opening=t.elapsed),this.triggered!==e.station||n<-10)continue;const s=Math.min(1,(t.elapsed-this.opening)/ue.doorDuration);e.doorAngle=e.openSide*1.12*s*s*(3-2*s),e.z=-n;const r=N_(e,this.door);r.station=t.distance-r.z,s>.04&&this.doors.push(r)}}encounter(t,e){this.sync(t.distance),this.animateDoor(t);for(const n of this.doors){const s=t.x-n.x,r=Math.cos(n.yaw),a=Math.sin(n.yaw);if(Math.abs(s*r+n.z*a)<n.halfWidth+.25&&Math.abs(s*a-n.z*r)<n.halfDepth+.21)return n}this.exit&&(!t.airborne||t.stumble>0?this.exit=0:t.distance>=this.exit&&(t.clearObstacle(this.perfect),this.exit=0));for(const n of this.items){const s=t.distance-n.station;if(Math.abs(s)>n.depth+.75||this.lastContact===n.station)continue;const r=t.x-n.x;if(Math.abs(r)>n.span+.48)continue;const a=Math.cos(n.yaw),o=Math.sin(n.yaw),c=r*a+s*o,l=r*o-s*a,h=n.type==="parked";if(!(Math.abs(c)>n.halfWidth+(h?.42:.133)||Math.abs(l)>n.halfDepth+(h?.6:.175))&&!(n.type==="cone"&&this.cones.find(n.station))){if(t.height<=n.height+.012||h)return n.type==="cone"&&this.cones.strike(n,r,t.vx,t.speed),this.exit=0,h||(this.lastContact=n.station),n;e<n.station&&s>=0&&this.lastCrossing!==n.station&&t.airborne&&Math.abs(r)<=n.span+.07&&(this.lastCrossing=n.station,this.perfect=Math.abs(r)<=Math.max(.085,n.span*.6)&&t.height>.34&&t.height>n.height+.1,this.exit=n.station+n.depth+.24)}}}position(t,e){this.sync(t),this.parked.length=0;for(const n of this.items)n.z=t-n.station,n.type==="parked"&&n.z<=6+n.halfDepth&&n.z>=-e-n.halfDepth&&this.parked.push(n);return this.parked}}function TM(i){const t=[];function e(h,f,u,d,p,M,g,m,v=0,x=0){const _=h.index?h.toNonIndexed():h,w=new Ht(f),E=_.getAttribute("position").count,R=new Float32Array(E*3);for(let y=0;y<E;y++)w.toArray(R,y*3);_.deleteAttribute("uv"),_.setAttribute("color",new We(R,3)),_.scale(M,g,m).rotateZ(x).rotateY(v).translate(u,d,p),t.push(_)}function n(h,f,u,d,p,M,g,m=0){e(new Gn(M,p,d,10).rotateZ(-Math.PI/2),g,h,f,u,1,1,1,m)}if(i==="branch")n(-.09,.023,0,.28,.023,.018,8606516,.092),n(.136,.021,0,.19,.018,.011,11368520,-.158),n(.108,.026,-.042,.14,.011,.004,7951159,.42),n(-.229,.023,.012,.009,.023,.023,14068341,.092),e(new nh,12028987,.154,.02,-.075,.058,.012,.02,.22);else if(i==="bottle"){n(-.024,.036,0,.183,.035,.035,11454159),n(.078,.036,0,.04,.035,.014,14016221),n(.11,.036,0,.024,.014,.014,2906773),n(-.025,.036,0,.065,.036,.036,3301779),n(-.005,.036,0,.017,.037,.037,15921119);for(const h of[-.103,-.088,.021,.044])n(h,.036,0,.006,.036,.036,16186363)}else if(i==="can"){const h=new Gn(1,1,1,10,4).rotateZ(-Math.PI/2),f=h.getAttribute("position");for(let u=0;u<f.count;u++){const d=f.getX(u);f.setY(u,f.getY(u)*(.44+Math.abs(d))+.18*Math.sin(d*9))}h.computeVertexNormals(),e(h,11610129,0,.024,0,.11,.022,.034);for(const u of[-.056,.056])e(new Gn(1,1,1,12).rotateZ(-Math.PI/2),14605525,u,.024,0,.007,.022,.034,0,.11);e(new si,15320994,-.009,.024,.029,.018,.022,.003,0,.4)}else if(i==="bark")for(let h=0;h<6;h++)e(new Xr(1),h%2?9458487:11962199,Math.sin(h)*.019,.024,(h-2.5)*.015,.13+.009*Math.cos(h),.027,.014,.035*h-.08);else if(i==="rock")e(new Xr(.6),11510933,0,.026,0,.1,.056,.08,.23,.15),e(new Es(.52),8747885,-.056,.011,.031,.046,.024,.035);else{e(new Xr,2565926,0,.003,0,.24,.009,.15);for(let h=0;h<15;h++){const f=h*2*Math.PI/15;e(new Es,h%2?6905685:9208441,Math.cos(f)*.19,.01,Math.sin(f)*.116,.038,.018+.019*Math.sin(h*2)**2,.047,-f)}}const s=_d(t);s.computeBoundingBox();const r=s.boundingBox,a=r.getSize(new L),[o,c,l]=wo[i];s.translate(-(r.min.x+r.max.x)*.5,-r.min.y,-(r.min.z+r.max.z)*.5),s.scale(o/a.x,c/a.y,l/a.z);for(const h of t)h.dispose();return s}class ps extends Ri{tint=new Ht;pose=new _e;constructor(t,e,n,s=new Ti){super(e,s,n),this.instanceMatrix.setUsage(Qn),this.frustumCulled=!1,this.count=0,t.add(this)}addPiece(t,e,n,s,r,a,o,c=0,l=0,h=0){this.pose.position.set(t,e,n),this.pose.rotation.set(c,h,l),this.pose.scale.set(s,r,a),this.pose.updateMatrix(),this.setMatrixAt(this.count,this.pose.matrix),this.setColorAt(this.count++,this.tint.setHex(o))}rotated(t,e,n,s,r,a,o){const c=this.pose;c.position.set(0,n,0).applyQuaternion(e).add(t),c.quaternion.copy(e),c.scale.set(s,r,a),c.updateMatrix(),this.setMatrixAt(this.count,c.matrix),this.setColorAt(this.count++,this.tint.setHex(o))}finish(){this.visible=this.count>0,this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.needsUpdate=!0)}}const uf=14371092,ff=16774104,df=2302755;class AM{root=new In;objects=new EM;coneCenter=new L;solids=new ps(this.root,new si,200);cones=new ps(this.root,new Gn(.036,.15,.3,10),40);band=new ps(this.root,new Gn(.066,.094,.075,10),40);ambient=new ps(this.root,new He().rotateX(-Math.PI/2),50,new je({map:ah(),transparent:!0,opacity:.78,depthWrite:!1}));debris=new Map;constructor(){const t=new Ti({vertexColors:!0});for(const e of Object.keys(wo))this.debris.set(e,new ps(this.root,TM(e),12,t))}render(t,e,n){const s=this.objects.position(t,e),{solids:r,cones:a,band:o,ambient:c}=this;r.count=a.count=o.count=c.count=0;for(const l of this.debris.values())l.count=0;for(const l of this.objects.items){const{x:h,z:f,type:u}=l;if(u==="parked"||u==="door"||f>6||f<-e)continue;if(u==="cone"){const M=this.objects.cones.find(l.station);if(M){const g=this.coneCenter.copy(M.pos),m=M.rotation;g.z+=t,g.y-=Rn(t),r.rotated(g,m,-.068,.32,.046,.32,df),a.rotated(g,m,.098,.95,1,.95,uf),o.rotated(g,m,.131,1,1,1,ff),c.addPiece(g.x,n(g.z)+.01,g.z,.57,1,.57,16777215,Math.atan(Le(t-g.z)));continue}}const d=n(f),p=Math.atan(Le(l.station));c.addPiece(h,d+.009,f,l.halfWidth*3.1,1,l.halfDepth*4.2,16777215,p,0,l.yaw),u==="cone"?(r.addPiece(h,d+.024,f,.32,.046,.32,df,p),a.addPiece(h,d+.19,f,.95,1,.95,uf,p),o.addPiece(h,d+.223,f,1,1,1,ff,p)):this.debris.get(u).addPiece(h,d+.003,f,1,1,1,16777215,p,0,l.yaw)}r.finish(),a.finish(),o.finish(),c.finish();for(const l of this.debris.values())l.finish();return s}}class CM{root=new In;grit=new ps(this.root,new Es(1,0),64,new je({transparent:!0,opacity:.54,depthWrite:!1}));trails=new ps(this.root,new He().rotateX(-Math.PI/2),54,new je({transparent:!0,opacity:.27,depthWrite:!1}));dust=Array.from({length:64},()=>({x:0,s:0,vx:0,vy:0,age:1,life:.3,size:0,water:!1}));marks=Array.from({length:54},()=>({x:0,s:0,age:2,size:0}));m=0;p=0;emit=0;last=-1;landing=0;clear(){for(const t of this.dust)t.age=2;for(const t of this.marks)t.age=2;this.last=-1,this.landing=this.emit=0,this.grit.visible=this.trails.visible=!1}update(t,e,n,s,r,a){const o=a??Jt((t.brake-.16)*1.2)*Jt(t.speed/9)*+!t.airborne,c=s==="high"?1:s==="medium"?.68:.32,l=t.landings>this.landing;this.landing=t.landings;const h=t.inWater&&a===void 0;for(this.emit+=(o*62+(h?Jt(t.speed/14)*165:0))*e*c+(l?15*c:0);this.emit>=1;){const f=this.dust[this.p++%this.dust.length];f.age=0,f.life=.12+Math.random()*.24,f.x=(l?t.x+(Math.random()-.5)*.46:n.x)+(Math.random()-.5)*(a?.56:.115),f.s=t.distance-(l?.02:n.z),f.vx=(Math.random()-.5)*1.25,f.vy=.35+Math.random()*.78,f.size=.006+Math.random()*(a?.026:.015),f.water=h,h&&(f.x=t.x+(Math.random()-.5)*.59,f.vx=(f.x-t.x)*7,f.vy*=2,f.size*=1.45),this.emit--}if(!h&&a===void 0&&o>.04&&t.distance-this.last>.17){const f=this.marks[this.m++%this.marks.length];f.s=t.distance-n.z,f.x=n.x,f.age=0,f.size=o,this.last=t.distance}this.trails.count=this.grit.count=0;for(const f of this.dust){if(f.age>=f.life)continue;f.age+=e;const u=f.age,d=t.distance-f.s;if(d>5)continue;const p=f.size*Jt(1-u/f.life),M=r(d)+.028+Math.max(0,f.vy*u-3.6*u*u);this.grit.addPiece(f.x+f.vx*u,M,d,p,p*(f.water?1.65:.6),p,f.water?14085622:11709860)}for(const f of this.marks){if(f.age>=1.3)continue;f.age+=e;const u=t.distance-f.s;u>6||this.trails.addPiece(f.x,r(u)+.011,u,.135*f.size*(1-f.age/1.4),1,.34,2301466,Math.atan(Le(f.s)))}this.trails.finish(),this.grit.finish()}}const RM={low:{ratio:1,range:102,pixels:9e5},medium:{ratio:1.5,range:145,pixels:197e4},high:{ratio:2,range:194,pixels:35e5}};class PM{constructor(t){this.settings=t;const e=new vu(16769210,2.65);e.position.set(-36,44,22);const n=new vu(15722713,.64);n.position.set(14,9,-24),this.scene.background=new Ht(13948625),this.scene.fog=new jl(13948625,25,160),this.scene.add(e,n,new dm(14938623,9799549,1.45),this.city.root,this.traffic.root,this.rider.root,this.shadow,this.stains.root,this.fx.root,this.roadside.root,this.surfaces.root),e.castShadow=!0,Object.assign(e.shadow.camera,{left:-3,right:3,bottom:-3,top:3,near:55,far:78}),e.shadow.camera.updateProjectionMatrix(),e.shadow.mapSize.set(512,512),e.shadow.bias=-35e-5,this.scene.add(e.target),this.sun=e,this.rider.root.traverse(s=>{s.castShadow=!0}),this.city.setShadowReceiver(),this.renderer.shadowMap.type=Gr,this.renderer.domElement.id="view",document.getElementById("app").prepend(this.renderer.domElement),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.domElement.addEventListener("webglcontextrestored",()=>location.reload())}settings;renderer=new u_({antialias:!0,alpha:!1,powerPreference:"high-performance"});scene=new ap;camera=new MM;roadside=new AM;fx=new CM;stains=new p_;coneCars=[];stepCones(t,e){const n=this.roadside.objects;if(n.cones.bodies.some(s=>Number.isFinite(s.key))){this.coneCars.length=0;for(const s of this.traffic.writeBoxes(this.moving))this.coneCars.push(s);for(const s of n.items)s.type==="parked"&&(s.z=e-s.station,this.coneCars.push(s));n.cones.step(t,e,n.items,this.coneCars)}}surfaces=new _M;body=new ri;framing=0;brakeFoot=new L;city=new U_;rider=new pM;traffic=new q_;shadow=new Ke(new He(1.28,1).rotateX(-Math.PI/2),new je({map:ah(),transparent:!0,depthWrite:!1}));scale=1;ratio=1;range=140;fallbackCount=0;menu;sun;menuTime=0;fall;boxes=[];fixed=[];moving=[];remainder=0;crashSeconds=0;station=0;raised=[];ground=(t,e)=>{const n=this.city.height(t);if(e===void 0)return n;const s=this.station-t;for(const r of this.raised)if(Nl(r,s,e))return n+Fl(r,ir(r,s,e));return n+.183*Jt((Math.abs(e-ce(s))-Si(s)+.105)/.105)};marker=new L;resize(){const{innerWidth:t,innerHeight:e}=window,n=RM[this.settings.quality];this.range=this.menu?Math.min(n.range,124):n.range,this.scene.fog.far=n.range,this.camera.aspect=t/e;const s=this.menu?Math.min(n.pixels,155e4):n.pixels;this.ratio=Math.min(devicePixelRatio,n.ratio,Math.sqrt(s/(t*e)))*(this.menu?1:this.scale),this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1),this.framing&&this.finish(this.framing)}configure(){this.scale=1,this.fallbackCount=0,this.menu=void 0,this.resize()}adapt(t){if(t<this.settings.fps*.82?this.fallbackCount=Math.min(this.fallbackCount-1,-1):t>this.settings.fps*.946?this.fallbackCount=Math.max(this.fallbackCount+1,1):this.fallbackCount=0,this.fallbackCount<=-2||this.fallbackCount>=6){const e=this.scale;this.scale=Jt(this.scale+(this.fallbackCount<0?-.12:.06),.62,1),this.fallbackCount=0,e!==this.scale&&this.resize()}}stats(){const{render:t,memory:e}=this.renderer.info,n=performance.memory;return t.calls+" çizim · "+Math.round(t.triangles/1e3)+"k üçgen · "+e.textures+" doku · "+(n?Math.round(n.usedJSHeapSize/1048576)+" MB · ":"")+this.ratio.toFixed(2)+"×"}reset(){this.deckSlope=0,this.framing=0,this.camera.reset(),delete this.renderer.domElement.dataset.frame,Bd(Math.floor(Math.random()*4294967296)),this.fx.clear(),this.stains.clear(),this.fall=void 0,this.rider.recover(),this.roadside.objects.reset(),this.remainder=this.crashSeconds=this.menuTime=0,this.traffic.reset()}deckSlope=0;plane={forward:0,across:0};place(t,e,n){const s=t.deckUnderfoot,r=Le(t.distance),a=s?s.height/(2*s.halfDepth):0;this.deckSlope=Ee(this.deckSlope,a,s?20:13,n);const o=Math.atan(r+this.deckSlope);if(this.rider.root.position.set(t.x,t.height,0),this.rider.root.rotation.set(o*(1-t.air*.66),e?.055:_s(t.distance)-.72*Math.atan2(t.vx,Math.max(6,t.speed)),0,"YXZ"),s){const c=this.rider.root.rotation.y;this.plane.forward=a*Math.cos(c-s.yaw)+r*Math.cos(c)-Math.tan(o),this.plane.across=a*Math.sin(c-s.yaw)+r*Math.sin(c)}this.rider.update(n,t.speed,t.lean,t.drive,t.brake,t.phase,{deck:s?this.plane:void 0,grade:Math.tan(o),tuck:t.tuck,prepare:t.prepare,air:t.air,landing:t.landing,crash:0,menu:e,stumble:t.stumble,stumbleSide:t.stumbleSide,brace:t.brace,bump:t.bump,approach:t.approach,takeoff:t.takeoff,descending:t.descending})}beginCrash(t,e){this.fall=e,this.stains.begin(e,this.settings.blood),this.station=t.distance,this.remainder=this.crashSeconds=0,this.fixed.length=0,this.city.crashFixtures(this.station,this.fixed),this.raised.length=0;for(const n of Ms(this.station))Math.abs(n.station-this.station)<50&&(n.type==="ramp"||n.type==="bump"||n.type==="cover"&&n.height>0)&&this.raised.push({...n});this.place(t,!1,0);for(const n of this.roadside.objects.items){const s=t.distance-n.station;n.type==="parked"&&Math.abs(s)<48&&this.fixed.push({...n,z:s})}for(const n of this.roadside.objects.doors)this.fixed.push({...n});this.rider.fall(e.vx,e.speed,e.nx,e.nz,e.strength)}finish(t,e=0){this.framing||this.rider.bounds(this.body),this.framing=t;const{min:n,max:s}=this.camera.finish(this.body,t,this.boxes,e);this.renderer.render(this.scene,this.camera),this.settings.dev&&(this.renderer.domElement.dataset.frame=JSON.stringify({left:(n.x+1)/2,top:(1-s.y)/2,right:(s.x+1)/2,bottom:(1-n.y)/2,t}))}simulate(t,e,n){const s=.008333333333333333;for(this.remainder+=e*(1-.48*this.fall.strength*Math.sin(n*Math.PI)**2);this.remainder>=s;){this.remainder-=s,this.crashSeconds+=s,this.traffic.update(s,t.distance,t.x,0,t.elapsed+this.crashSeconds),this.stepCones(s,t.distance),this.boxes.length=0;for(const r of this.traffic.writeBoxes(this.moving))Math.abs(r.z-this.rider.focus.z)<15&&this.boxes.push(r);for(const r of this.fixed)Math.abs(r.z-this.rider.focus.z)<10&&Math.abs(r.x-this.rider.focus.x)<6&&this.boxes.push(r);this.city.bystanders(this.boxes,this.rider.focus),this.rider.simulateFall(s,this.ground,this.boxes,this.remainder<s),this.stains.step(s,this.fall,this.rider.focus,this.rider.fallHit,this.ground)}}warning(t){const e=document.getElementById("hazard");let n=46,s;for(const o of this.roadside.objects.items){const c=o.station-t.distance;o.type==="parked"||o.type==="cone"||c<2||c>=n||Math.abs(o.x-ce(o.station)-t.x+ce(t.distance))>1.45||(n=c,s=o)}for(const o of Ms(t.distance)){const c=o.station-t.distance;c<2||c>=n||!(o.type==="hole"||o.type==="ramp"||o.type==="cover"&&o.variant)||Math.abs(o.x-ce(o.station)-t.x+ce(t.distance))>o.halfWidth+1||(n=c,s=o)}if(!s){e.hidden=!0;return}const r=this.marker.set(s.x,this.city.height(-n)+s.height+.17,-n).project(this.camera);e.hidden=r.z>1||Math.abs(r.x)>1||Math.abs(r.y)>1,e.style.left=50+50*r.x+"%",e.style.top=50-50*r.y+"%";const a=Math.ceil(n)+" m";e.textContent!==a&&(e.textContent=a)}startOrbit(){this.camera.startOrbit()}draw(t,e,n,s=0,r=0,a=0,o=1){const{distance:c,x:l,steer:h,brake:f}=t,u=this.fall,d=!n&&!u&&this.settings.camera==="fps"&&o>=.81,{camera:p,city:M,rider:g,shadow:m,sun:v}=this,x=this.menu!==n;x&&(this.menu=n,this.resize()),(!n||x)&&M.update(c,this.range),M.cutouts(this.surfaces.render(c,this.range,M.height,e)),n&&(this.menuTime+=e,this.traffic.update(Math.min(e,.05),0,l,0,this.menuTime)),M.animate(e,this.settings.quality,n,u?g.focus:void 0),u?this.simulate(t,e,r):this.place(t,n,e);const _=n&&!x?this.roadside.objects.parked:this.roadside.render(c,this.range,M.height);this.traffic.render(M.height,this.range,_,!!u),g.visibility(!n&&!u&&this.settings.camera==="fps"?1-Ne.smoothstep(o,.64,.81):1),g.root.visible=!d,m.visible=!d,this.renderer.shadowMap.enabled=!d&&this.settings.quality!=="low";const w=u?g.focus.x:l,E=u?g.focus.z:0,R=u?this.ground(E,w):M.height(E);if(v.target.position.set(w,R,E),v.position.set(w-36,R+44,E+22),m.position.set(w,R+.015+(u?0:t.lift),E),m.material.opacity=u?.78:1-.65*t.air,m.rotation.x=Math.atan(t.tilt),u){const b=g.focus.y<R+.63?Jt((1-r)*1.45)*u.strength:0;this.fx.update(t,e,g.focus,this.settings.quality,M.height,b),this.stains.draw(this.ground),p.crash(g.focus,u,r,e,this.settings,this.boxes)}else n||(this.brakeFoot.copy(g.brakeFoot).applyQuaternion(g.root.quaternion).add(g.root.position),this.fx.update(t,e,this.brakeFoot,this.settings.quality,M.height)),p.follow(t,e,n,this.settings,M.height,s),o<1&&p.orbit(o),a&&(p.translateZ(1.32*a),p.position.y+=.43*a,p.rotateX(-.06*a));this.renderer.render(this.scene,p),!n&&!u&&this.warning(t);const y=this.renderer.domElement.dataset;this.settings.dev?y.motion=JSON.stringify({x:l,steer:h,brake:f,altitude:t.height,landings:t.landings,stumble:t.stumble,charge:t.power,jumps:t.jumps,score:t.score,pose:u?"Crash":g.state,eye:p.position.x,orbit:o,idle:n?g.warmup.action:void 0,weight:g.warmup.weight,station:c,lean:t.lean,heading:p.rotation.y,wet:t.wet,rampPoints:t.rampPoints,fov:p.fov,mode:u?"crash":n?"menu":this.settings.camera,progress:r,body:u?g.focus:void 0}):y.motion&&delete y.motion}}const LM={settings:'<circle cx="12" cy="12" r="3.2"/><path d="M9.4 4.1 10.1 2h3.8l.7 2.1 2.05 1.16 2.15-.42 1.95 3.3-1.52 1.7v2.5l1.52 1.9-1.95 3.35-2.3-.45-1.9 1.14L13.9 21h-3.8l-.7-2.7-2.06-1.15L5 17.6l-1.88-3.3 1.52-1.91V9.83L3.1 8.14l1.92-3.3 2.28.42Z"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',silent:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',shrink:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',arrow:'<path d="m5 4 7 8-7 8m9-16 7 8-7 8" stroke-width="3.6" stroke-linecap="square" stroke-linejoin="miter"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',trophy:'<path d="M6 3h12v5c0 4-2 7-6 7s-6-3-6-7ZM6 5H2c0 5 2 7 5 7m11-7h4c0 5-2 7-5 7m-5 3v5m-4 1h8"/>',coin:'<path d="M3 7c0-5 18-5 18 0v10c0 5-18 5-18 0ZM3 7c0 5 18 5 18 0M3 12c0 5 18 5 18 0"/>',flag:'<path d="M3 22V3h6c5 0 5 3 12 1v11c-7 2-7-1-12-1H3"/><path d="M6 4h4v4H6zm4 4h4v5h-4zm4-3h4v4h-4z" stroke="none" fill="currentColor"/>',jump:'<path stroke-width="2.6" d="M4 20h16M12 15V3m-6 6 6-6 6 6"/>',road:'<path d="M3 21 8 3m13 18L16 3m-4 0v3m0 4v3m0 4v4"/>',controls:'<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pause:'<path stroke-width="4" stroke-linecap="square" d="M8 5v14m8-14v14"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',left:'<path d="m15 5-7 7 7 7" stroke-width="3.5"/>',right:'<path d="m9 5 7 7-7 7" stroke-width="3.5"/>',throttle:'<path d="m5 12 7-7 7 7M5 20l7-7 7 7" stroke-width="2.7"/>',brake:'<path d="M5 6h14v3H5zM5 14h14v3H5z"/>',home:'<path d="M3 10 12 3l9 7v11h-6v-7H9v7H3z"/>',retry:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',tilt:'<rect x="4" y="7" width="16" height="10" rx="2" transform="rotate(-15 12 12)"/><path d="m3 6 3-3m12 18 3-3"/>'},Cn=i=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${LM[i]}</svg>`,jn=(i,t,e)=>`<button class="tool" id="${i}" aria-label="${e}" title="${e}">${Cn(t)}</button>`,Gt=i=>document.getElementById(i),Fe=(i,t)=>{const e=Gt(i);e.textContent!==String(t)&&(e.textContent=String(t))},Me=(i,t)=>Gt(i).hidden=!t,ch=i=>i<1e3?Math.floor(i)+" m":(i/1e3).toFixed(2).replace(".",",")+" km",rr=new Intl.NumberFormat("tr-TR"),pf=i=>`<span class="money">${Cn("coin")}<b id="${i}">0</b></span>`,mf=(i,t)=>`<button class="cta" id="${i}"><span>${t}</span>${Cn("arrow")}</button>`,Nr=(i,t)=>`<button id="${i}" data-action="${i}" aria-label="${t}">${Cn(i)}</button>`;function IM(){Gt("app").innerHTML=`
  <div id="home">
    <div class="top">
      <div class="place">${Cn("pin")} <b>İSTANBUL</b><i></i>SAHİL YOLU</div>
      <div class="actions">${pf("wallet")}${jn("sound","sound","Ses")}${jn("full","expand","Tam ekran")}${jn("settings","settings","Ayarlar")}</div>
    </div>
    <div class="intro">
      <h1 aria-label="Traffic Skater"><span>TRAFFIC</span><span>SKATER</span></h1>
      <div class="route">${Cn("road")}<b>SONSUZ SÜRÜŞ</b><i></i>TEK YÖN</div>
      ${mf("start","SÜRÜŞE BAŞLA")}
    </div>
    <div class="bottom">
      <div class="record">${Cn("trophy")} <span>REKOR</span><b id="record">0 m</b></div>
      <div class="about"><span id="release"></span><button class="help" id="hint">${Cn("controls")}Kontroller</button></div>
    </div>
  </div>
  <div id="hud" hidden>
    <div id="wind"></div>
    <div class="top">
      <div class="run">
        <div class="speed"><b id="speed">0</b><span>km/h</span><div><i id="meter"></i></div></div>
        <div class="distance"><b id="distance">0 m</b><span id="score">0 puan</span></div>
      </div>
      <div class="actions">${pf("earned")}${jn("camera","camera","Kamera değiştir (C)")}${jn("pause","pause","Duraklat (Esc)")}</div>
    </div>
    <div class="near" id="near" hidden><strong id="combo"></strong><span id="reward"></span></div>
    <div id="hazard" hidden></div>
    <div id="pads"><div id="arrows">${Nr("left","Sol")}${Nr("right","Sağ")}</div><div id="pedals">${Nr("jump","Zıpla")}${Nr("brake","Fren")}${Nr("throttle","Hızlan")}</div></div>
    <div id="startTip">Hızlanmak için W veya ↑ tuşuna basılı tut</div>
  </div>
  <div id="cinema" hidden></div>
  <div id="cut" hidden></div>
  <div id="overlay" hidden>
    <section id="menu" class="panel" hidden>
      <header><h2>AYARLAR</h2>${jn("close","close","Kapat")}</header>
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
      <label>Kan efektleri<input type="checkbox" id="blood"></label>
      <label>Ses efektleri<input type="checkbox" id="audio"></label>
      <label>Geliştirici bilgileri<input type="checkbox" id="dev"></label>
      <label id="serverRow" hidden>Güncelleme sunucusu<button id="source">HTTPS adresi</button></label>
      <label id="refreshRow" hidden><span id="appVersion"></span><button id="refresh">Güncellemeleri denetle</button></label>
    </section>
    <section id="instructions" class="panel" hidden>
      <header><h2>KONTROLLER</h2>${jn("closeHelp","close","Kapat")}</header>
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
        <header><h2 id="result"></h2>${jn("options","settings","Ayarlar")}</header>
        <div id="total"><small>TOPLAM SKOR</small><strong id="totalScore"></strong><b id="newRecord" hidden>${Cn("trophy")} YENİ REKOR</b></div>
      </div>
      <div class="metrics">
        <div id="figures"></div>
        <div class="row">${jn("back","home","Ana menü")}${jn("retry","retry","Yeniden başla")}${mf("resume","DEVAM ET")}</div>
      </div>
    </section>
  </div>
  <div id="stats" hidden></div>`,Fe("release",Gt("version").textContent??"v0.05"),document.fullscreenEnabled||Me("full",!1)}function lh(i){Fe("record",ch(i.record)),Fe("wallet",rr.format(i.coins)),Gt("sound").innerHTML=Cn(i.settings.sound?"sound":"silent"),Gt("sound").setAttribute("aria-pressed",String(i.settings.sound));const t=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;Gt("hud").classList.toggle("touch",t),Fe("startTip",t?"Hızlanmak için çift oka basılı tut":"Hızlanmak için W veya ↑ tuşuna basılı tut"),Me("stats",i.settings.dev)}function Md(i){Gt("jump").classList.toggle("locked",!i.canJump&&!i.charging),Fe("speed",Math.round(i.speed*3.6)),Gt("meter").style.transform="scaleX("+i.speed/25+")",Fe("distance",ch(i.distance)),Fe("score",rr.format(i.score)+" puan"),Fe("earned",i.coins),Me("near",i.noticeUntil>i.elapsed),i.noticeUntil>i.elapsed&&(Fe("combo",i.notice),Fe("reward",i.detail)),Me("startTip",i.distance<1&&i.speed<1&&!i.charging&&!i.airborne),Gt("wind").style.opacity=String(Math.max(0,(i.speed-15)*.015))}let yd=0;function hh(){cancelAnimationFrame(yd),Gt("overlay").classList.remove("finished"),Me("hazard",!1)}function Sd(i,t,e=0,n=!1){hh(),Gt("overlay").classList.toggle("finished",t),Fe("result",t?"SÜRÜŞ SONU":"DURAKLATILDI"),Gt("resume").querySelector("span").textContent=t?"TEKRAR OYNA":"DEVAM ET",Me("retry",!t),Me("options",!t),Me("newRecord",t&&n);const s=[["Mesafe",ch(i.distance)],["En yüksek hız",Math.round(i.maxSpeed*3.6)+" km/sa"],["Yakın geçiş",i.near],["Başarılı zıplama",i.jumps],["En iyi kombo","×"+i.bestCombo],[t?"Kişisel rekor":"Skor",t?rr.format(e):rr.format(i.score)],["Kazanç",Cn("coin")+'<span id="prize">0</span>']];Gt("figures").innerHTML=s.map(([o,c])=>"<div><small>"+o+"</small><b>"+c+"</b></div>").join("");const r=performance.now();function a(o){const c=t?Math.max(0,Math.min(1,(o-r-140)/950)):1,l=1-(1-c)**3;Fe("totalScore",rr.format(Math.round(i.score*l))),Fe("prize",rr.format(Math.round(i.coins*l))),c<1&&(yd=requestAnimationFrame(a))}a(r)}const DM=new Map([["ArrowUp","throttle"],["KeyW","throttle"],["ArrowDown","brake"],["KeyS","brake"],["ArrowLeft","left"],["KeyA","left"],["ArrowRight","right"],["KeyD","right"],["Space","jump"]]);function UM(i,t,e){const n=e*Math.PI/180,s=i*Math.PI/180,r=t*Math.PI/180,a=Math.cos(n)*Math.sin(r)*Math.cos(s)+Math.sin(n)*Math.sin(s);return Math.asin(Jt(a,-1,1))*180/Math.PI}class NM{constructor(t){this.prefs=t,window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(this.cursor=e.clientX/innerWidth*2-1)}),window.addEventListener("keydown",e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement)return;const n=DM.get(e.code);n&&(e.code==="Space"&&!document.getElementById("home").hidden||(e.preventDefault(),!e.repeat&&(n==="jump"&&(this.jump=!0),this.active.set(e.code,n))))}),window.addEventListener("keyup",e=>this.active.delete(e.code)),document.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("pointerdown",s=>{s.preventDefault(),e.setPointerCapture(s.pointerId),e.dataset.action==="jump"&&(this.jump=!0),e.classList.add("pressed"),this.active.set(String(s.pointerId),e.dataset.action)});const n=s=>{this.active.delete(String(s.pointerId)),this.held(e.dataset.action)||e.classList.remove("pressed")};e.addEventListener("lostpointercapture",n),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)}),window.addEventListener("orientationchange",()=>{this.neutral=void 0,this.angle=void 0,this.arrows()})}prefs;active=new Map;angle;jump=!1;listening=!1;menu=!1;cursor=0;neutral;get parallax(){return this.angle===void 0?this.cursor:Jt((this.angle-(this.neutral??0))/20,-1,1)}sample=t=>{if(t.beta==null||t.gamma==null||!Number.isFinite(t.beta+t.gamma))return;const e=screen.orientation?.angle??window.orientation??0,n=this.angle;this.angle=UM(t.beta,t.gamma,e),this.neutral??=this.angle,n===void 0&&this.arrows()};listen(t){t!==this.listening&&(this.listening=t,t?window.addEventListener("deviceorientation",this.sample):(window.removeEventListener("deviceorientation",this.sample),this.angle=this.neutral=void 0))}setMenu(t){this.menu=t;const e=window.DeviceOrientationEvent;t&&e&&window.isSecureContext&&this.listen(!0),!t&&this.prefs.control!=="tilt"&&this.listen(!1),this.arrows()}arrows(){Me("arrows",this.prefs.control==="touch"||this.angle===void 0)}async sensor(t=!1){if(this.arrows(),this.prefs.control==="touch")return this.menu||this.listen(!1),!1;try{const e=window.DeviceOrientationEvent;if(!e||!window.isSecureContext||this.angle===void 0&&e.requestPermission&&await e.requestPermission()!=="granted"||(this.listen(!0),this.angle===void 0&&await new Promise(n=>setTimeout(n,550)),this.angle===void 0))throw Error();return t&&(this.prefs.calibration=this.angle),Fe("sensor",t?"Kalibrasyon tamamlandı.":"Telefonu dengede tutun."),!0}catch{return Fe("sensor","Sensör yok veya izin kapalı. Yön tuşları etkin."),this.arrows(),!1}}clear(){this.active.clear(),this.jump=!1;for(const t of document.querySelectorAll("#pads button"))t.classList.remove("pressed")}held(t){for(const e of this.active.values())if(e===t)return!0;return!1}read(){const{control:t,calibration:e,sensitivity:n,deadZone:s}=this.prefs;let r=+this.held("right")-+this.held("left");if(!r&&t==="tilt"&&this.angle!==void 0){const o=this.angle-e;r=Math.sign(o)*Jt((Math.abs(o)-s)*n/2200)}const a=this.jump||this.held("jump");return this.jump=!1,{turn:r,push:this.held("throttle"),brake:this.held("brake"),jump:a}}}const Fr=()=>.91+Math.random()*.18,gf=[{low:414,high:508,hold:.17},{low:361,high:433,hold:.23},{low:306,high:388,hold:.27},{low:169,high:222,hold:.38}];class FM{ctx;bus;buffer;diaphragm;air;wheel;scrape;enabled=!1;previous=-1;previousPass=-1;source(t,e,n=!1,s=0){const r=this.ctx,a=r.createBufferSource();a.buffer=this.buffer,a.loop=n;const o=r.createBiquadFilter();o.type="bandpass",o.Q.value=e,o.frequency.value=t;const c=r.createGain(),l=r.createStereoPanner();return l.pan.value=s,c.gain.value=0,a.connect(o).connect(c).connect(l).connect(this.bus),a.onended=()=>{a.disconnect(),o.disconnect(),c.disconnect(),l.disconnect()},a.start(0,Math.random()*1.6),{tone:o,gain:c,noise:a,pan:l}}ambient(t,e,n,s,r){const a=this.ctx,o=this.source(t,e,!0,s);o.gain.gain.value=n;const c=a.createOscillator(),l=a.createGain();c.frequency.value=r,l.gain.value=n*.65,c.connect(l).connect(o.gain.gain),c.start()}start(t){if(this.enabled=t,!t){this.suspend();return}if(window.AudioContext){if(!this.ctx){const e=this.ctx=new AudioContext;this.diaphragm=e.createPeriodicWave(new Float32Array(9),new Float32Array([0,.97,.78,.42,.28,.31,.12,.08,.05])),this.buffer=e.createBuffer(1,e.sampleRate*4,e.sampleRate);const n=this.buffer.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;this.bus=e.createGain();const s=e.createDynamicsCompressor();s.threshold.value=-15,s.ratio.value=4,this.bus.connect(s).connect(e.destination),this.air=this.source(430,.56,!0),this.wheel=this.source(1350,1.25,!0),this.scrape=this.source(2250,1.6,!0),this.ambient(655,.68,.062,.76,.16),this.ambient(137,1.25,.083,-.42,.083),this.ambient(425,5,.043,-.63,.44),this.ambient(865,6,.023,.39,.71),this.ambient(237,8,.039,-.31,.29)}this.previous=-1,this.bus.gain.setTargetAtTime(.85,this.ctx.currentTime,.045),this.ctx.resume()}}accent(t,e,n,s,r,a=0,o=1.2){if(!this.ctx||!this.enabled)return;const c=this.ctx.currentTime,l=this.source(t*Fr(),o,!1,a);return l.tone.frequency.exponentialRampToValueAtTime(e*Fr(),c+r*.84),l.gain.gain.linearRampToValueAtTime(n*Fr(),c+s),l.gain.gain.exponentialRampToValueAtTime(1e-4,c+r),l.noise.stop(c+r+.04),l}ride(t,e,n,s,r){if(!this.enabled||!this.ctx)return;const a=this.ctx.currentTime,o=t/25;this.air.gain.gain.setTargetAtTime(.44*o*o,a,.13),this.wheel.gain.gain.setTargetAtTime(r?0:(.15+.045*Math.cos(2*e)*n)*o,a,.042),this.wheel.tone.frequency.setTargetAtTime(760+o*900,a,.09),this.scrape.tone.frequency.setTargetAtTime(930+1600*o,a,.062),this.scrape.gain.gain.setTargetAtTime(r?0:.33*Math.sqrt(o)*s,a,.043);const c=Math.floor((e+Math.PI-1.35)/Math.PI)%2;this.previous>=0&&c!==this.previous&&!r&&n>.3&&s<.1&&this.accent(1100+o*520,590,.1*n,.023,.21,c?.58:-.58),this.previous=c}lift(){this.accent(1240,235,.215,.018,.19)}land(){this.accent(610,93,.48,.006,.2),this.accent(1890,691,.085,.014,.11)}pass(t){if(!this.ctx||!this.enabled||Math.abs(t)<.01||this.ctx.currentTime-this.previousPass<.14)return;const e=Math.abs(t),n=this.ctx.currentTime,s=Math.sign(t);this.previousPass=n;const r=this.accent(495+520*e,367,.31*e,.17,.78,s*.53,.72);r?.pan.pan.linearRampToValueAtTime(s*.95,n+.32),r?.tone.frequency.setTargetAtTime(245,n+.68,.09),this.accent(218+59*e,107,.47*e,.16,.76,s*.67,2.7)}horn(t){const e=this.ctx;if(!e||!this.enabled)return;const n=gf[t.kind]??gf[0],s=e.currentTime,a=343/(343-Math.max(-30,Math.min(30,t.relative)))*(.982+.036*Math.random()),o=.16*t.gain,c=n.hold*Fr(),l=(h,f,u)=>{const d=e.createOscillator(),p=e.createGain(),M=e.createStereoPanner(),g=s+u,m=g+c;d.setPeriodicWave(this.diaphragm),d.frequency.setValueAtTime(h*a*.949,g),d.frequency.linearRampToValueAtTime(h*a,g+.018),d.frequency.linearRampToValueAtTime(h*a*.992,m),d.frequency.exponentialRampToValueAtTime(h*a*.916,m+.072),p.gain.setValueAtTime(0,g),p.gain.linearRampToValueAtTime(f,g+.012),p.gain.linearRampToValueAtTime(f*.79,m),p.gain.exponentialRampToValueAtTime(1e-4,m+.095),M.pan.value=t.pan,d.connect(p).connect(M).connect(this.bus),d.onended=()=>{d.disconnect(),p.disconnect(),M.disconnect()},d.start(g),d.stop(m+.11)};l(n.low,o,0),l(n.high,o*.79,.007),this.accent(1670,680,.105*t.gain,.004,.083,t.pan)}resonance(t,e,n,s){const r=this.ctx,a=r.currentTime,o=Fr(),c=r.createOscillator(),l=r.createGain();c.frequency.setValueAtTime(t*o,a),c.frequency.exponentialRampToValueAtTime(e*o,a+s*.65),l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(n,a+.004),l.gain.exponentialRampToValueAtTime(1e-4,a+s),c.connect(l).connect(this.bus),c.onended=()=>{c.disconnect(),l.disconnect()},c.start(a),c.stop(a+s+.01)}surface(t,e){if(!this.ctx||!this.enabled)return;const n=.24+.76*Math.min(1,Math.max(0,e)/25);switch(t){case"splash":this.accent(970,260,.44*n,.046,.48,0,.7);for(const s of[-1,1])this.accent(3850,970,.205*n,.09,.58,s*.61,.94);break;case"metal":this.resonance(714,697,.085*n,.31),this.resonance(1572,1559,.048*n,.255),this.accent(650,204,.61*n,.004,.18),this.accent(3490,3180,.41*n,.008,.23,0,9);break;case"hole":this.resonance(183,68,.14*n,.235),this.accent(2460,560,.27*n,.006,.135),this.accent(440,89,.74*n,.031,.31,0,.7);break;case"bump":this.resonance(125,91,.11*n,.29),this.accent(242,99,.64*n,.014,.265,0,.65),this.accent(693,305,.22*n,.052,.215);break}}plastic(t,e){const n=.11+.29*Math.min(1,t/20);this.accent(850,194,n,.003,.12,e*.45,3),this.accent(1720,470,n*.52,.012,.19,e*.45,5)}hit(t,e,n){this.accent(742,110,.28+.65*t,.007,.23+t*.15,n*.38,.74),this.accent(2820,613,.17*t,.011,.29,n*.25),e&&(this.accent(241,57,.79,.026,.65,0,.58),this.accent(2010,320,.36,.36,2.1,n*.29,.87))}rest(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const e of[this.air,this.wheel,this.scrape])e.gain.gain.setTargetAtTime(0,t,.025)}suspend(){this.rest(),this.ctx?.suspend()}}const De=Yd(),me=De.settings;IM();await P_();const Ue=new PM(me),Un=new NM(me),dn=new FM;let zt=new _f,bd=new yf,wd=De.bestScore,ve="home",hr=!1,Pl=0,pn=0,Ed=0,zn=0,Zi=0,xs=0,Ll=!1,uh=0,ao=0,hs=0,Vi=0,nr=0,qi=0;const _i=1/120;function Il(){De.record=Math.max(De.record,zt.distance),De.bestScore=Math.max(De.bestScore,zt.score),De.topSpeed=Math.max(De.topSpeed,zt.maxSpeed),De.coins+=zt.coins-Pl,Pl=zt.coins,la(De),uh=zt.elapsed}function Pi(i){hr=!!i;const t=ve==="crash"||ve==="paused";Me("overlay",t&&!pn||hr),Me("menu",i==="menu"),Me("instructions",i==="instructions"),Me("summary",t&&!hr&&!pn),Me("cinema",pn>0),Me("home",ve==="home"),Me("hud",ve==="play"),lh(De),Un.setMenu(ve==="home"),Un.arrows(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function fh(){zt=new _f,bd=new yf,wd=De.bestScore,Pl=uh=0,Ue.reset()}function yr(i=!0){if(!(pn>0||zn||Zi||xs)){if(Un.clear(),ve==="home"&&i){Gt("home").inert=!0,Gt("home").classList.add("depart"),Ue.startOrbit(),xs=performance.now(),qi=0,dn.start(me.sound),Un.sensor(),matchMedia("(pointer: coarse)").matches&&document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().then(Dl).catch(()=>{});return}if(ve==="crash"&&i){Zi=performance.now(),Ll=!1,Gt("overlay").inert=!0,Gt("overlay").classList.add("leaving"),Me("cut",!0);return}hh(),pn=0,i&&fh(),ve="play",dn.start(me.sound),Un.sensor(),ao=hs=Vi=nr=qi=0,Md(zt),Pi(),matchMedia("(pointer: coarse)").matches&&document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().then(()=>Dl()).catch(()=>{})}}function OM(i){const t=Math.max(0,(i-Zi)/820);if(Gt("cut").style.opacity=String(Math.max(0,Math.min(1,(t-.15)*4.8,(.64-t)*6))),t<.42){Ue.finish(1,(t/.42)**2);return}Ll||(fh(),Me("overlay",!1),Ll=!0),Ue.draw(zt,0,!1,0,0,Math.max(0,(1-t)/.58)**2),t>=1&&(Zi=0,Gt("overlay").classList.remove("leaving"),Gt("overlay").inert=!1,Me("cut",!1),yr(!1))}async function Dl(){const i=screen.orientation;try{await i?.lock?.("landscape")}catch{}}function Eo(i){ve==="play"&&(ve=i?"crash":"paused",dn.rest(),i?(Ed=pn=2.05+.55*i.strength,Ue.beginCrash(zt,i),dn.hit(i.strength,!0,i.nx)):zt.cancelCharge(),Un.clear(),Il(),i||Sd(zt,!1),Pi())}function Td(){Zi||zn||(hh(),ve="home",pn=0,fh(),dn.suspend(),Pi(),Ue.draw(zt,1/30,!0))}function BM(){pn||zn||Zi||xs||(hr?Pi():ve==="play"?Eo():ve==="paused"?yr(!1):ve==="crash"&&Td())}function Ad(){me.camera=me.camera==="fps"?"tps":"fps",la(De)}function Cd(){for(const i of["control","quality","fps","sensitivity","deadZone"])Gt(i).value=String(me[i]);Gt("audio").checked=me.sound,Gt("blood").checked=me.blood,Gt("dev").checked=me.dev,Gt("shake").checked=me.shake,Gt("dynamicFov").checked=me.dynamicFov,Fe("sensValue","%"+me.sensitivity),Fe("deadValue",me.deadZone+"°"),Me("tiltConfig",me.control==="tilt")}function kM(){Cd(),Me("refreshRow",ve==="home"&&!0),Fe("appVersion","Sürüm "+Gt("version").textContent),Pi("menu"),me.control==="tilt"&&Un.sensor()}Gt("menu").addEventListener("input",i=>{const t=i.target;switch(t.id){case"control":me.control=t.value,Un.sensor();break;case"quality":me.quality=t.value,Ue.configure();break;case"fps":me.fps=Number(t.value);break;case"audio":me.sound=t.checked;break;case"dev":me.dev=t.checked;break;case"blood":case"shake":case"dynamicFov":me[t.id]=t.checked;break;case"sensitivity":case"deadZone":me[t.id]=Number(t.value);break}la(De),Cd(),lh(De)});Gt("calibrate").onclick=async()=>{await Un.sensor(!0)&&la(De)};Me("serverRow",!!window.configureUpdateSource);Gt("source").onclick=()=>{window.configureUpdateSource?.()};Gt("refresh").onclick=()=>{ve==="home"&&location.reload()};Gt("settings").onclick=Gt("options").onclick=kM;Gt("close").onclick=Gt("closeHelp").onclick=()=>Pi();Gt("hint").onclick=()=>Pi("instructions");Gt("sound").onclick=()=>{me.sound=!me.sound,la(De),lh(De)};Gt("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen().then(Dl).catch(()=>{})};document.addEventListener("fullscreenchange",()=>{Gt("full").innerHTML=Cn(document.fullscreenElement?"shrink":"expand")});Gt("start").onclick=Gt("retry").onclick=()=>yr();Gt("resume").onclick=()=>yr(ve==="crash");Gt("pause").onclick=()=>Eo();Gt("back").onclick=Td;Gt("camera").onclick=Ad;window.addEventListener("keydown",i=>{i.repeat||(i.code==="Escape"||i.code==="KeyP"?BM():i.code==="KeyC"&&ve==="play"?Ad():i.code==="Enter"&&!hr&&document.activeElement===document.body&&ve!=="play"&&yr(ve!=="paused"))});function dh(){Un.clear(),ve==="play"&&Eo(),dn.suspend()}window.addEventListener("blur",dh);window.addEventListener("pagehide",dh);document.addEventListener("visibilitychange",()=>{document.hidden&&dh()});function zM(i){qi+=i;const t=Un.read();for(;qi>=_i;){const e=zt.distance,n=zt.airborne,s=zt.coins;zt.step(_i,t),zt.cue&&dn.surface(zt.cue,zt.speed),n!==zt.airborne&&(zt.airborne?dn.lift():dn.land());const r=Ue.traffic.update(_i,zt.distance,zt.x,zt.speed,zt.elapsed);r.horn&&dn.horn(r.horn),Ue.stepCones(_i,zt.distance);const a=Ue.roadside.objects.encounter(zt,e),o=bd.resolve(zt,r.contact,a);if(o?.source==="cone"&&dn.plastic(o.speed,o.nx),o?.fatal){Eo(o);break}o&&o.source!=="cone"?dn.hit(o.strength,!1,o.nx):r.pass&&dn.pass(r.pass),r.near&&!o&&!zt.stumble&&zt.reward(r.near),zt.coins!==s&&Il(),qi-=_i}ve==="play"&&dn.ride(zt.speed,zt.phase,zt.drive,zt.brake,zt.airborne),zt.elapsed-uh>5&&Il(),Md(zt)}function Rd(i){requestAnimationFrame(Rd);const t=ve==="home";if(document.hidden||!t&&ve!=="play"&&!pn&&!zn&&!Zi){nr=Vi=0;return}const e=t&&!xs?hr?12:24:me.fps,n=1e3/e;if(hs&&i-hs<n-.8)return;const s=ao?Math.min(.1,(i-ao)/1e3):1/e;if(ao=i,hs=hs&&i-hs<n*2?hs+n:i,xs){const r=Math.max(0,Math.min(1,(i-xs)/1870));for(qi+=s;qi>=_i;)r>.78&&zt.step(_i,{push:r<.879,turn:0,brake:!1}),Ue.traffic.update(_i,zt.distance,zt.x,zt.speed,zt.elapsed),qi-=_i;Ue.draw(zt,s,!1,0,0,0,r),r===1&&(xs=0,Gt("home").classList.remove("depart"),Gt("home").inert=!1,yr(!1));return}if(Zi){OM(i);return}if(zn){zn=Math.min(1,zn+s/.57),Ue.finish(zn),zn===1&&(zn=0,Sd(zt,!0,De.bestScore,zt.score>wd),Pi());return}if(ve==="play"&&zM(s),pn>0){pn=Math.max(0,pn-s),Ue.draw(zt,s,!1,0,1-pn/Ed),pn||(zn=1e-4,Me("cinema",!1));return}if(Ue.draw(zt,s,t,Un.parallax),!Vi||i-Vi>3e3){Vi=i,nr=0;return}if(nr++,i-Vi>=1e3){const r=nr*1e3/(i-Vi);t||Ue.adapt(r),me.dev&&Fe("stats",Math.round(r)+" FPS · "+Ue.stats()),Vi=i,nr=0}}Ue.reset();Pi();Ue.draw(zt,.3,!0);window.gameReady?.();Me("loading",!1);requestAnimationFrame(Rd);
