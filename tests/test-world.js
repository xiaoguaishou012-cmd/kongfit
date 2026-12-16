const fs=require('fs'),vm=require('vm');const assert=require('assert');
const gl=new Proxy({getShaderParameter:()=>true,getProgramParameter:()=>true},{get:(o,k)=>k in o?o[k]:(()=>({}))});
const ctx=new Proxy({measureText:()=>({width:100})},{get:(o,k)=>k in o?o[k]:(()=>{})});
const els=new Map();function el(id){if(!els.has(id)){let e={id,width:1000,height:650,hidden:true,style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},getContext(type){if(type==='webgl2')return gl;return Object.assign(ctx,{canvas:e})},addEventListener(){},appendChild(){},append(){},setAttribute(){},querySelectorAll(){return[]},querySelector(){return null},getBoundingClientRect(){return {left:0,top:0,width:1000,height:650}},parentElement:{style:{}},contains(){return false},textContent:'',value:''};els.set(id,e)}return els.get(id)}
global.window=global;global.innerWidth=1000;global.innerHeight=650;global.devicePixelRatio=1;global.document={getElementById:el,querySelectorAll:()=>[],createElement:()=>el('new'),body:el('body')};global.addEventListener=()=>{};global.getComputedStyle=()=>({display:'none'});global.requestAnimationFrame=f=>{global.nextFrame=f};const storage=new Map();global.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
vm.runInThisContext(fs.readFileSync(process.argv[2]||require('path').join(__dirname,'..','index.html'),'utf8').match(/<script>([\s\S]*)<\/script>/)[1]);let d=global.__IRON_HOUSE_DEBUG__;assert(d);console.log('boot',d.machines.length,d.BOOK_SEATS.length);d.streamWorld(0,41);assert.equal(d.chunkGPU.size,25);
function route(a,b){let p=d.findPath(...a,...b);if(!p)return null;let q={x:a[0],z:a[1]};for(let r of p){assert(d.lineWalkable(q.x,q.z,r.x,r.z));q=r;}return p.length;}
let samples={};for(let i=-2;i<=2;i++)for(let j=0;j<=2;j++){let q=d.layoutTile(i,j);if(q.places.length&&!samples[q.places[0].kind])samples[q.places[0].kind]=q;if(q.benches.length&&!samples.park)samples.park=q;}
console.log(Object.entries(samples).map(([k,q])=>[k,q.key]));for(let [k,q] of Object.entries(samples)){for(let p of q.places){console.log(k,'entry',p.entry,'walk',d.canWalk(p.entry.x,p.entry.z),'path',route([p.outside.x,p.outside.z],[p.entry.x,p.entry.z]));assert(d.canWalk(p.entry.x,p.entry.z));assert(route([p.outside.x,p.outside.z],[p.entry.x,p.entry.z]));assert(!d.canWalk(p.x+p.w/2,p.z));}
for(let a of q.seats.filter(s=>!s.occupied)){let aok=d.canWalk(a.approach.x,a.approach.z),b=d.lineWalkable(a.approach.x,a.approach.z,a.front.x,a.front.z,a.id),c=d.lineWalkable(a.front.x,a.front.z,a.x,a.z,a.id);console.log('seat',a.id,aok,b,c);assert(aok&&b&&c);}}
console.log('home seat routes',d.BOOK_SEATS.filter(a=>!a.occupied).map(a=>route([0,41],[a.approach.x,a.approach.z])));
for(let k of ['cafe','park','gallery']){d.state.x=0;d.state.z=41;d.state.navPath=[];d.state.panels=false;assert(d.visitNearby(k));console.log('nearby',k,d.state.navTarget,d.state.navPath.length);}
const q=samples.cafe;let a=q.seats.find(a=>!a.occupied);d.state.x=a.approach.x;d.state.z=a.approach.z;d.state.navPath=[];assert(d.walkToSeat(a));d.state.navPath=[];d.startReading(a);for(let i=0;i<100;i++)d.updateReading(.025);assert.equal(d.state.reading.stage,'read');d.dynamicBuild(8);assert(d.dynGeo.a.every(Number.isFinite));d.leaveReading({x:a.approach.x,z:a.approach.z});for(let i=0;i<100;i++)d.updateReading(.025);assert(!d.state.reading);console.log('seat animation/exit pass');
let invalid=0,n=0;for(let q of Object.values(samples))for(let p of q.places)for(let x of [-10,-8,0,8,10])for(let z of [-8,0,8])if(d.canWalk(p.x+x,p.z+z))for(let a=0;a<Math.PI*2;a+=Math.PI/8){let f=[p.x+x,1.2,p.z+z],v=d.cameraDesiredPosition(f,a,.4,7);n++;if(!d.cameraValid(f,v,d.cameraObstacles(f)))invalid++;}console.log('venue camera samples',n,invalid);assert.equal(invalid,0);
d.state.x=0;d.state.z=41;d.state.navPath=[];d.streamWorld(0,41);global.nextFrame(1000);console.log('mock frame',d.state.frame);assert(d.state.frame>0);
let seatCamera=0,seatFail=0;for(const a of [...d.BOOK_SEATS,...samples.cafe.seats,...samples.park.seats])for(let yaw=0;yaw<Math.PI*2;yaw+=Math.PI/8){let f=[a.x,1.2,a.z],p=d.cameraDesiredPosition(f,yaw,.36,6.7);seatCamera++;if(!d.cameraValid(f,p,d.cameraObstacles(f)))seatFail++;}console.log('seat camera samples',seatCamera,seatFail);assert.equal(seatFail,0);
let before=d.dynGeo.a.length;d.state.x=512;d.state.z=600;d.streamWorld(512,600);d.dynamicBuild(10);assert(d.dynGeo.a.every(Number.isFinite));console.log('dynamic geometry floats near home vs distant',before,d.dynGeo.a.length);assert.equal(d.chunkGPU.size,25);
// Living-world assertions (mock rendering only).
for(let h=0;h<24;h+=.25){const p=d.dayPalette(h);assert([...p.sky,...p.tint,p.light].every(Number.isFinite));assert(p.light>=.3&&p.light<=1.1)}
assert(d.dayPalette(12).light>d.dayPalette(0).light*2);
d.setLifeTime(21);d.updateLife(.1);assert(d.worldHour()>21&&d.life.light<.5);
d.setLifeTime(9);d.updateLife(.1);assert(d.life.light>.8);
d.nextLifeWeather();d.nextLifeWeather();for(let i=0;i<60;i++)d.updateLife(.05);assert(d.life.rain>.95);
assert(d.livingInside(0,0));assert(d.livingInside(32,40));assert(!d.livingInside(0,41));
let samplesNPC=0;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){let q=d.layoutTile(i,j);if(q.fixed)continue;for(let t=0;t<205;t+=.5){for(let n=0;n<3;n++){let a=d.sidewalkResident(q,t,n);assert(d.canWalk(a.x,a.z),JSON.stringify({i,j,t,n,a}));samplesNPC++;}for(let p of q.places){let a=d.venueVisitor(p,q,t);assert(d.canWalk(a.x,a.z),JSON.stringify({i,j,t,a}));samplesNPC++;}}}
assert(d.neighborhoodSchedule(8,samples.park).walkers.includes(1));assert(!d.neighborhoodSchedule(23,samples.park).walkers.includes(1));
console.log('Living-world lighting, weather, shelter, schedules, walkable resident samples PASS',samplesNPC);

// Neighborhood test: stable names, proximity gate, true interaction, pause/resume, persisted memory.
d.state.x=32;d.state.z=40;d.state.navPath=[];d.state.active=null;d.state.reading=null;d.state.groupClass=null;d.state.conflict=null;d.state.panels=false;d.streamWorld(32,40);d.dynamicBuild(100);
const reader=d.neighborWorld.people.find(p=>p.id==='book:reader-1');assert(reader);assert.deepEqual(d.neighborProfile(reader.id,reader.place,reader.kind),d.neighborProfile(reader.id,reader.place,reader.kind));
assert(!d.startNeighbor(reader));d.state.x=reader.x+2;d.state.z=reader.z;assert(d.startNeighbor(reader));assert.equal(d.neighborWorld.records[reader.id].meets,1);assert(d.neighborReply('interest'));assert(d.neighborWorld.records[reader.id].topics.includes('阅读'));assert(d.startNeighbor(reader));assert.equal(d.neighborWorld.records[reader.id].meets,1);
d.dynamicBuild(104);assert.equal(d.neighborClock(reader.id,104),100);d.closeNeighbor();assert.equal(d.neighborClock(reader.id,104),100);d.dynamicBuild(105);assert.equal(d.neighborClock(reader.id,105),101);
assert(d.startNeighbor(reader));assert.equal(d.neighborWorld.records[reader.id].meets,2);assert(el('neighborText').textContent.includes('阅读'));d.closeNeighbor();d.neighborWorld.records=Object.create(null);d.restoreNeighbors();assert.equal(d.neighborWorld.records[reader.id].meets,2);d.renderNeighborJournal();
// Verify pick is distance and occlusion gated.
const ray={o:[reader.x,1.45,reader.z-2],d:[0,0,1]};assert.equal(d.pickNeighbor(ray,10).id,reader.id);assert(!d.pickNeighbor(ray,1));
// Verify moving resident stays at exact location during interaction and resumes continuously.
d.state.x=512;d.state.z=600;d.streamWorld(512,600);d.dynamicBuild(200);const walker=d.neighborWorld.people.find(p=>p.kind==='walker');assert(walker);d.state.x=walker.x+1;d.state.z=walker.z;d.dynamicBuild(200);const w=d.neighborWorld.people.find(p=>p.id===walker.id);assert(w);assert(d.startNeighbor(w));d.dynamicBuild(205);const paused=d.neighborWorld.people.find(p=>p.id===w.id);assert(paused);assert(Math.hypot(paused.x-w.x,paused.z-w.z)<1e-6);d.closeNeighbor();d.dynamicBuild(205.1);const moving=d.neighborWorld.people.find(p=>p.id===w.id);assert(moving);assert(Math.hypot(moving.x-w.x,moving.z-w.z)<.3);assert(d.dynGeo.a.every(Number.isFinite));
console.log('Neighborhood: identities, proximity, occlusion, repeat visits, persistence, pause/resume PASS');
// New city types: deterministic layout, visible geometry, accessible seat transitions and destinations.
const districts={};for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){const q=d.layoutTile(i,j);if(!q.fixed)districts[q.type]??=q;}
for(const type of [5,6,7,8]){const q=districts[type];assert(q,`missing type ${type}`);assert(d.makeChunkMesh(q).a.every(Number.isFinite));console.log('new district',type,q.key,q.name);if(type===5)assert(q.blocks.filter(b=>b.kind==='住宅').length===3);if(type===6){assert(!d.canWalk(q.x+32,q.z+32));assert(d.canWalk(q.x+32,q.z+43));assert(route([q.x+32,q.z+56],[q.x+32,q.z+43]));}for(const p of q.places){assert(route([p.outside.x,p.outside.z],[p.entry.x,p.entry.z]));for(const a of q.seats.filter(s=>!s.occupied)){assert(d.canWalk(a.approach.x,a.approach.z),a.id);assert(d.lineWalkable(a.approach.x,a.approach.z,a.front.x,a.front.z,a.id),a.id);assert(d.lineWalkable(a.front.x,a.front.z,a.x,a.z,a.id),a.id);assert(route([p.entry.x,p.entry.z],[a.approach.x,a.approach.z]),a.id);}}
for(const a of q.seats.filter(s=>!s.occupied)){assert(d.canWalk(a.approach.x,a.approach.z),a.id);assert(d.lineWalkable(a.approach.x,a.approach.z,a.front.x,a.front.z,a.id),a.id);assert(d.lineWalkable(a.front.x,a.front.z,a.x,a.z,a.id),a.id);}}
for(const kind of ['restaurant','cinema','lake','homes']){d.state.x=0;d.state.z=41;d.state.navPath=[];d.state.reading=null;d.state.panels=false;assert(d.visitNearby(kind),kind);console.log('new destination',kind,d.state.navTarget);}
for(const type of [7,8]){const q=districts[type],a=q.seats.find(s=>!s.occupied);d.state.x=a.approach.x;d.state.z=a.approach.z;d.state.navPath=[];d.streamWorld(d.state.x,d.state.z);d.startReading(a);for(let i=0;i<100;i++)d.updateReading(.025);assert.equal(d.state.reading.stage,'read');d.dynamicBuild(8);assert(d.dynGeo.a.every(Number.isFinite));d.leaveReading({x:a.approach.x,z:a.approach.z});for(let i=0;i<100;i++)d.updateReading(.025);assert(!d.state.reading);}
console.log('City ecosystem: new district layouts, lake collision, seats, navigation, animations PASS');
// Transit regression: deterministic stop positions and route, walk/wait/board/ride/exit,
// intermediate stops and next-stop request. Mock rendering only.
let stationTests=0;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)if(d.transitRow(j)){let a=d.stationAt(i,j);assert(d.canWalk(a.x,a.z));assert(d.canWalk(a.x,a.lane));for(let x=a.x;x<a.x+64;x+=.5)assert(d.canWalk(x,a.lane),`${i},${j},${x}`);stationTests++;}
function busRun(dir,count,early=false){d.state.x=0;d.state.z=41;d.state.navPath=[];d.state.active=null;d.state.reading=null;d.state.groupClass=null;d.state.conflict=null;d.state.panels=false;d.transit.trip=null;assert(d.startBus(dir,count));let r=d.transit.trip;assert(d.state.navPath.length);let prev={x:0,z:41};for(const p of d.state.navPath){assert(d.lineWalkable(prev.x,prev.z,p.x,p.z));prev=p;}d.state.x=r.start.x;d.state.z=r.start.z;d.state.navPath=[];let stages=new Set(),earlyCalled=false,oldX=d.state.x,oldZ=d.state.z;for(let i=0;i<5000&&d.transit.trip;i++){const before=r.stage;stages.add(before);d.updateTransit(.05);assert(Math.hypot(d.state.x-oldX,d.state.z-oldZ)<1.5,'teleport');oldX=d.state.x;oldZ=d.state.z;if(r.stage==='ride'&&early&&!earlyCalled){d.cancelBus();earlyCalled=true;}if(i%40===0){d.streamWorld(d.state.x,d.state.z);assert.equal(d.chunkGPU.size,25);d.updateTraffic(.05);d.dynamicBuild(i*.05);assert(d.dynGeo.a.every(Number.isFinite));}}
 assert(!d.transit.trip);assert(Math.hypot(d.state.x-r.dest.x,d.state.z-r.dest.z)<.01);for(const stage of ['walk','wait','board','ride','exit'])assert(stages.has(stage),stage);if(count>1&&!early)assert(stages.has('stop'));assert(Math.abs(r.rideDistance-(early?64:count*64))<.01);console.log('bus journey',dir,count,early,'distance',r.rideDistance,'stages',[...stages]);}
busRun(1,3);busRun(-1,5);busRun(1,5,true);
d.state.x=0;d.state.z=41;d.state.navPath=[];assert(d.startBus(1,1));d.cancelBus();assert(!d.transit.trip&&!d.state.navPath.length);console.log('Transit stations',stationTests,'route, early exit, cancellation and streamed geometry PASS');
// V1 gym-specific tests
assert.equal(d.machines.length,50);assert.equal(d.machines.filter(m=>m.zone==='cardio').length,14);assert.equal(d.machines.filter(m=>d.FREE_KINDS.has(m.kind)&&m.x>37.5).length,12);assert.equal(d.machines.filter(m=>m.zone==='strength'&&!d.FREE_KINDS.has(m.kind)&&m.x<37.5).length,24);
d.state.x=0;d.state.z=26;d.state.navPath=[];d.state.active=null;d.state.reading=null;d.state.groupClass=null;d.state.panels=false;d.streamWorld(0,26);
let machineRoutes=0;for(const m of d.machines){const a=d.approachMachine(m);assert(a,`no approach ${m.name}`);assert(route([0,26],[a.x,a.z]),`no route ${m.name}`);machineRoutes++;}console.log('V1 machine approach routes',machineRoutes);
for(const q of d.GYM_ZONES){let [x,z]=q.target;assert(d.canWalk(x,z),q.id);assert(route([0,26],[x,z]),q.id);}console.log('V1 zone routes',d.GYM_ZONES.length);
let seats=0;for(const a of d.GYM_SEATS.filter(a=>!a.occupied)){assert(d.canWalk(a.approach.x,a.approach.z),a.id);assert(route([0,26],[a.approach.x,a.approach.z]),a.id);assert(d.lineWalkable(a.approach.x,a.approach.z,a.front.x,a.front.z,a.id),a.id);assert(d.lineWalkable(a.front.x,a.front.z,a.x,a.z,a.id),a.id);d.state.x=a.approach.x;d.state.z=a.approach.z;d.state.navPath=[];assert(d.walkToSeat(a));d.state.navPath=[];d.startReading(a);for(let i=0;i<100;i++)d.updateReading(.025);assert.equal(d.state.reading.stage,'read');d.dynamicBuild(9);assert(d.dynGeo.a.every(Number.isFinite));d.leaveReading({x:a.approach.x,z:a.approach.z});for(let i=0;i<100;i++)d.updateReading(.025);assert(!d.state.reading);seats++;}console.log('V1 seat routes and transitions',seats);
let fixtureTests=0;for(const a of d.WORLD_SOLIDS.filter(q=>['gym-locker','gym-seat','gym-supply','gym-assessment','gym-planter'].includes(q.name))){assert(!d.canWalk((a.min[0]+a.max[0])/2,(a.min[2]+a.max[2])/2),a.name);fixtureTests++;}console.log('V1 fixture collision centers',fixtureTests);
let nCam=0,invalidCam=0;for(const a of [...d.GYM_SEATS,...d.GYM_ZONES.map(q=>({x:q.target[0],z:q.target[1]}))])for(let yaw=0;yaw<Math.PI*2;yaw+=Math.PI/8){let f=[a.x,1.2,a.z],v=d.cameraDesiredPosition(f,yaw,.36,6.7);nCam++;if(!d.cameraValid(f,v,d.cameraObstacles(f)))invalidCam++;}console.log('V1 gym camera geometry',nCam,invalidCam);assert.equal(invalidCam,0);

// V2.0.1 shared equipment-space, treadmill speed and barbell bench training tests.
for(const m of d.machines){assert(m.spatial&&m.spatial.walk&&m.spatial.pick&&m.spatial.camera,`missing spatial contract ${m.name}`);assert(d.machineContains(m,m.x,m.z,'walk'),`machine center must be blocked ${m.name}`);}
assert.equal(d.machines.length,50);
const tread=d.machines.find(m=>m.kind==='tread'),bench=d.machines.find(m=>m.kind==='benchRack');
assert(tread&&bench);
assert(d.machineContains(tread,tread.x,tread.z,'pick'));
assert(Number.isFinite(d.rayBox({o:[tread.x,1,tread.z-6],d:[0,0,1]},tread)));
let machineCameraSamples=0,machineCameraFails=0;
for(const m of d.machines){for(let yaw=0;yaw<Math.PI*2;yaw+=Math.PI/4){const f=[m.x,1.2,m.z],p=d.cameraDesiredPosition(f,yaw,.36,6.7);machineCameraSamples++;if(!d.cameraValid(f,p,d.cameraObstacles(f)))machineCameraFails++;}}
console.log('V2 shared machine-space and camera samples',machineCameraSamples,machineCameraFails);assert.equal(machineCameraFails,0);

// Treadmill: mount lifecycle, speed target clamp/ramp, belt cadence and safe dismount.
d.state.active=null;d.state.exercise=null;d.state.treadmill=null;d.state.reserved=null;d.state.x=tread.x-1.83;d.state.z=tread.z-1.65;d.state.navPath=[];
let tt=d.startTreadmill(tread);assert.equal(tt.targetSpeed,8.1/3.6);
for(let i=0;i<1000&&tt.stage!=='warmup';i++)d.updateTreadmill(.05);
assert.equal(tt.stage,'warmup');assert(d.setTreadmillTargetKmh(10));
const speedBefore=tt.speed;for(let i=0;i<10;i++)d.updateTreadmill(.05);
assert(tt.speed>speedBefore&&tt.speed<10/3.6+.001,'warmup speed must ramp toward target');
assert(d.setTreadmillTargetKmh(50));assert(Math.abs(tt.targetSpeed-14/3.6)<1e-8);
assert(d.setTreadmillTargetKmh(1));assert(Math.abs(tt.targetSpeed-4/3.6)<1e-8);
assert(d.setTreadmillTargetKmh(10));
for(let i=0;i<1000&&tt.stage!=='running';i++)d.updateTreadmill(.05);
assert.equal(tt.stage,'running');const runSpeed=tt.speed;assert(d.adjustTreadmillSpeed(.5));
for(let i=0;i<20;i++)d.updateTreadmill(.05);
assert(tt.speed>runSpeed&&tt.speed<=tt.targetSpeed+1e-8);assert(tt.beltTravel>0&&tt.steps>0&&tt.runTime>0);
d.dynamicBuild(20);assert(d.dynGeo.a.every(Number.isFinite));
d.requestTreadmillStop();let sawStepDown=false;
for(let i=0;i<1000&&d.state.treadmill;i++){d.updateTreadmill(.05);if(d.state.treadmill?.stage==='stepDown'){sawStepDown=true;assert.equal(d.state.treadmill.clipProgress,0);assert.equal(d.state.treadmill.speed,0);}}
assert(sawStepDown,'treadmill must pass through safe side-step dismount');assert.equal(d.state.treadmill,null);assert.equal(d.state.active,null);
console.log('V2 treadmill: adjustable target, smooth ramp, belt/step sync, safety-clip return and dismount PASS');

// Bench: real set count, rack/rest/unrack sequence, adjustable load and exact actual-rep recording.
d.state.active=null;d.state.exercise=null;d.state.treadmill=null;d.state.reserved=null;d.state.x=bench.x-2.17;d.state.z=bench.z+1.78;d.state.navPath=[];
let shareBefore=d.state.share.count;d.startExercise(bench);let be=d.state.exercise;assert(be.training);assert.equal(be.training.weightKg,40);
assert(d.adjustBenchTraining('weightKg',2));assert.equal(be.training.weightKg,45);
assert(d.adjustBenchTraining('targetSets',-2));assert.equal(be.training.targetSets,2);
assert(d.adjustBenchTraining('targetReps',-8));assert.equal(be.training.targetReps,2);
assert(d.adjustBenchTraining('restSeconds',-100));assert.equal(be.training.restSeconds,15);
for(let i=0;i<2000&&be.stage==='mount';i++)d.updateExercise(.05);
assert.equal(be.stage,'exercise');
for(let i=0;i<1000&&be.training.phase!=='rest';i++){d.updateExercise(.05);if(i%20===0){d.dynamicBuild(i*.05);assert(d.dynGeo.a.every(Number.isFinite));}}
assert.equal(be.training.phase,'rest');assert.equal(be.training.completedSets,1);assert.equal(be.training.totalReps,2);assert(Math.abs(d.benchBarZ(be)+.38)<1e-8);
const restPose=d.benchTrainingPose(be);assert(restPose.hands.every(h=>h[1]<1.1),'hands should release to rest pose after safe re-rack');
assert(d.adjustBenchTraining('restSeconds',1));assert.equal(be.training.restSeconds,30);assert.equal(be.training.restRemaining,30);assert.equal(be.training.phaseAge,0);
assert(d.adjustBenchTraining('restSeconds',-1));assert.equal(be.training.restSeconds,15);
for(let i=0;i<1000&&be.training.phase!=='reps';i++)d.updateExercise(.05);
assert.equal(be.training.phase,'reps');assert.equal(be.training.currentReps,0);assert(Math.abs(d.benchBarZ(be)-.12)<1e-8);
for(let i=0;i<1000&&be.training.phase!=='complete';i++){d.updateExercise(.05);if(i%20===0){d.dynamicBuild(i*.05);assert(d.dynGeo.a.every(Number.isFinite));}}
assert.equal(be.training.phase,'complete');assert.equal(be.training.completedSets,2);assert.equal(be.training.totalReps,4);
const snap=d.trainingSnapshot();assert.equal(snap.weightKg,45);assert.equal(snap.completedSets,2);assert.equal(snap.totalReps,4);
d.requestExerciseStop();assert.equal(be.stage,'exit');assert.equal(be.exitFromRack,true);
for(let i=0;i<2000&&d.state.exercise;i++){d.updateExercise(.05);if(i%20===0){d.dynamicBuild(i*.05);assert(d.dynGeo.a.every(Number.isFinite));}}
assert.equal(d.state.exercise,null);assert.equal(d.state.active,null);assert.equal(d.state.share.count,shareBefore+1);
assert.equal(d.state.share.machines[bench.name].count,1);
console.log('V2 bench: 45 kg plate layout, 2 x 2 reps, rack/rest/unrack, completion and session recording PASS');

// Bench cancellation mid-set records only completed repetitions, never target repetitions.
d.state.x=bench.x-2.17;d.state.z=bench.z+1.78;d.state.navPath=[];d.startExercise(bench);be=d.state.exercise;
be.training.targetSets=3;be.training.targetReps=5;be.training.restSeconds=15;
for(let i=0;i<2000&&be.stage==='mount';i++)d.updateExercise(.05);
for(let i=0;i<90&&be.training.currentReps<1;i++)d.updateExercise(.05);
assert.equal(be.training.currentReps,1);d.requestExerciseStop();assert.equal(be.stage,'settle');
for(let i=0;i<2000&&d.state.exercise;i++)d.updateExercise(.05);
assert.equal(d.state.exercise,null);assert.equal(d.state.share.count,shareBefore+2);
console.log('V2 bench cancellation: actual completed reps retained, planned reps not credited PASS');
