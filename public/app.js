const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const MUSCLES=[
 'Chest','Upper Chest','Back','Lats','Upper Back','Shoulders','Front Delts','Side Delts','Rear Delts',
 'Biceps','Biceps Long Head','Biceps Short Head','Brachialis','Triceps','Forearms',
 'Quads','Hamstrings','Glutes','Calves','Abs','Obliques','Core'
];

const EX=[
['Barbell Bench Press','Chest',['Triceps','Front Delts'],'advanced','Keep shoulder blades retracted, feet planted, wrists stacked. Lower to a comfortable chest position and press smoothly.','Dumbbell Bench Press','Chest · mid'],
['Dumbbell Bench Press','Chest',['Triceps','Front Delts'],'beginner','Keep dumbbells over the mid-chest, elbows slightly tucked, and lower under control.','Push-Up','Chest · mid'],
['Push-Up','Chest',['Triceps','Front Delts','Core'],'beginner','Make a straight line from head to heels. Lower your chest, keep elbows about 30–60° from your body, then push the floor away.','Incline Push-Up','Chest · overall'],
['Incline Dumbbell Press','Upper Chest',['Chest','Front Delts','Triceps'],'intermediate','Set the bench around 15–30° for an upper-chest bias. Keep shoulders down and press slightly inward.','Low-Incline Machine Press','Upper chest'],
['Low-Incline Machine Press','Upper Chest',['Chest','Triceps','Front Delts'],'beginner','Set the seat so handles start around upper-chest level. Control the stretch and do not lock out aggressively.','Incline Push-Up','Upper chest'],
['Cable Fly','Chest',['Upper Chest','Front Delts'],'intermediate','Use a soft elbow bend and move the upper arm through a comfortable arc. Do not turn it into a press.','Dumbbell Fly','Chest · shortened'],
['Dumbbell Fly','Chest',['Upper Chest'],'intermediate','Use a slight bend in the elbows and stop before the shoulder feels strained. Keep the movement slow.','Cable Fly','Chest · stretch'],
['Weighted Dips','Chest',['Triceps','Front Delts'],'advanced','Lean slightly forward for more chest, keep shoulders controlled, and descend only as far as comfortable.','Assisted Dip','Chest · lower'],
['Assisted Dip','Chest',['Triceps','Front Delts'],'beginner','Use enough assistance to keep reps smooth. Keep shoulders down and avoid bouncing at the bottom.','Push-Up','Chest · lower'],
['Pull-Up','Lats',['Biceps','Forearms','Upper Back'],'advanced','Start from a controlled hang, brace your ribs, and drive elbows toward your hips without swinging.','Assisted Pull-Up','Lats · overall'],
['Assisted Pull-Up','Lats',['Biceps','Forearms'],'beginner','Use assistance that lets you control both directions. Pull your chest toward the bar and avoid kicking.','Lat Pulldown','Lats · overall'],
['Lat Pulldown','Lats',['Biceps','Forearms'],'beginner','Keep torso mostly still. Pull the bar toward the upper chest by driving elbows down and slightly forward.','Band Pulldown','Lats · overall'],
['Single-Arm Cable Pulldown','Lats',['Biceps'],'intermediate','Reach up for a controlled stretch, then pull the elbow toward your hip. Keep the ribcage from twisting.','Single-Arm Lat Pulldown Machine','Lats · lower'],
['Straight-Arm Pulldown','Lats',['Core'],'beginner','Keep elbows softly bent and sweep the bar toward your thighs while keeping shoulders down.','Cable Pullover','Lats · isolation'],
['Barbell Row','Back',['Lats','Biceps','Rear Delts'],'advanced','Brace hard, keep a neutral spine, and row toward the lower ribs without jerking.','Chest-Supported Row','Back · thickness'],
['Chest-Supported Row','Upper Back',['Lats','Biceps','Rear Delts'],'beginner','Keep chest against the pad and let shoulder blades move naturally. Pull elbows back and pause briefly.','Seated Cable Row','Upper back · thickness'],
['Seated Cable Row','Upper Back',['Lats','Biceps','Rear Delts'],'beginner','Sit tall, brace lightly, and pull the handle toward your lower ribs without leaning far back.','Chest-Supported Row','Upper back'],
['T-Bar Row','Back',['Lats','Biceps','Rear Delts'],'advanced','Hinge and brace before pulling. Keep the bar path controlled and stop when the shoulder cannot move further comfortably.','Machine Row','Back · thickness'],
['One-Arm Dumbbell Row','Lats',['Biceps','Upper Back'],'intermediate','Keep hips and shoulders square. Pull the elbow toward your hip and avoid rotating the torso.','One-Arm Cable Row','Lats · lower'],
['Face Pull','Rear Delts',['Upper Back','Shoulders'],'beginner','Pull toward eye level with elbows high, then rotate hands apart without shrugging.','Cable Rear-Delt Row','Rear delts'],
['Reverse Pec Deck','Rear Delts',['Upper Back'],'beginner','Keep a soft elbow bend and move from the rear shoulder. Avoid turning it into a shrug.','Cable Rear-Delt Fly','Rear delts'],
['Cable Rear-Delt Fly','Rear Delts',['Upper Back'],'intermediate','Set cables around shoulder height and open the arms in a controlled arc.','Reverse Pec Deck','Rear delts'],
['Overhead Press','Front Delts',['Triceps','Core','Side Delts'],'advanced','Brace your abs and glutes. Press up while keeping wrists stacked and the bar close to the face.','Seated Dumbbell Press','Front delts'],
['Seated Dumbbell Press','Front Delts',['Triceps','Side Delts'],'beginner','Keep the bench upright, elbows slightly forward, and press without excessive lower-back arch.','Machine Shoulder Press','Front delts'],
['Dumbbell Lateral Raise','Side Delts',['Shoulders','Upper Back'],'beginner','Lead with the elbows, use a slight bend, and raise around shoulder height without swinging.','Cable Lateral Raise','Side delts'],
['Cable Lateral Raise','Side Delts',['Shoulders'],'intermediate','Start with the cable behind or beside you for continuous tension. Raise smoothly and stop where control ends.','Dumbbell Lateral Raise','Side delts'],
['Machine Lateral Raise','Side Delts',['Shoulders'],'beginner','Sit tall and move the pads with your elbows. Avoid bouncing at the bottom.','Dumbbell Lateral Raise','Side delts'],
['Barbell Curl','Biceps',['Forearms'],'intermediate','Keep elbows near your sides, squeeze the bar, and lower without leaning back.','Cable Curl','Biceps · overall'],
['EZ-Bar Curl','Biceps',['Forearms'],'beginner','Use a comfortable grip, keep elbows quiet, and control the eccentric.','Cable Curl','Biceps · overall'],
['Incline Dumbbell Curl','Biceps Long Head',['Biceps','Forearms'],'intermediate','Let the upper arm sit slightly behind the torso and use a controlled stretch. Do not force the shoulder into pain.','Bayesian Cable Curl','Biceps · long head'],
['Bayesian Cable Curl','Biceps Long Head',['Biceps','Forearms'],'intermediate','Stand slightly in front of the cable so the arm stays behind you. Curl without letting the shoulder roll forward.','Incline Dumbbell Curl','Biceps · long head'],
['Preacher Curl','Biceps Short Head',['Forearms'],'intermediate','Keep the upper arm planted on the pad and avoid bouncing out of the bottom.','Spider Curl','Biceps · short head'],
['Spider Curl','Biceps Short Head',['Biceps','Forearms'],'intermediate','Keep upper arms angled down from a bench and curl while keeping shoulders still.','Preacher Curl','Biceps · short head'],
['Concentration Curl','Biceps Short Head',['Forearms'],'beginner','Brace the upper arm against the inner thigh and move only at the elbow.','Preacher Curl','Biceps · short head'],
['Hammer Curl','Brachialis',['Biceps','Forearms'],'beginner','Use a neutral grip and keep elbows close. Lower slowly and avoid swinging.','Rope Hammer Curl','Brachialis'],
['Rope Hammer Curl','Brachialis',['Biceps','Forearms'],'beginner','Keep palms facing each other and separate the rope slightly at the top without twisting.','Hammer Curl','Brachialis'],
['Reverse Curl','Brachialis',['Forearms','Biceps'],'beginner','Use an overhand grip and lighter load. Keep wrists neutral and elbows close.','EZ-Bar Reverse Curl','Brachialis'],
['Close-Grip Bench Press','Triceps',['Chest','Front Delts'],'advanced','Use a grip that keeps wrists comfortable and elbows controlled. Lower to the lower chest and press smoothly.','Machine Chest Press Close Grip','Triceps · overall'],
['Rope Triceps Pushdown','Triceps',['Forearms'],'beginner','Pin elbows near your sides and extend fully without swinging your shoulders.','Straight-Bar Pushdown','Triceps · overall'],
['Overhead Cable Triceps Extension','Triceps',['Core'],'beginner','Keep upper arms stable and allow a deep but comfortable stretch behind the head.','Dumbbell Overhead Extension','Triceps · long head'],
['Dumbbell Overhead Extension','Triceps',['Core'],'beginner','Keep elbows pointing forward and move only at the elbow. Use a range you can control.','Overhead Cable Extension','Triceps · long head'],
['Skull Crusher','Triceps',['Shoulders'],'intermediate','Keep upper arms relatively fixed and lower the weight behind the forehead or toward the crown only as comfortable.','Cable Triceps Extension','Triceps · long head'],
['Rope Pushdown','Triceps',['Forearms'],'beginner','Use a neutral rope grip and finish with a smooth elbow extension.','Rope Triceps Pushdown','Triceps · lateral/medial'],
['Back Squat','Quads',['Glutes','Hamstrings','Core'],'advanced','Brace before each rep, keep the bar balanced over mid-foot, and let knees track with toes.','Goblet Squat','Quads · overall'],
['Goblet Squat','Quads',['Glutes','Core'],'beginner','Hold the dumbbell close, keep your torso tall, and squat between your knees.','Leg Press','Quads · beginner'],
['Leg Press','Quads',['Glutes','Hamstrings'],'beginner','Keep hips and lower back against the pad. Lower until you can maintain control without the pelvis rolling under.','Hack Squat','Quads · overall'],
['Hack Squat','Quads',['Glutes'],'intermediate','Keep your feet stable and knees tracking with toes. Control the bottom position.','Leg Press','Quads · overall'],
['Front Squat','Quads',['Core','Glutes'],'advanced','Keep elbows high and torso tall. Brace hard and descend under control.','Goblet Squat','Quads · upper'],
['Bulgarian Split Squat','Quads',['Glutes','Hamstrings'],'intermediate','Keep the front foot stable and descend vertically. Use support if balance is limiting you.','Reverse Lunge','Quads · unilateral'],
['Leg Extension','Quads',[],'beginner','Align your knee with the machine pivot and extend smoothly. Pause briefly near the top.','Spanish Squat','Quads · isolation'],
['Spanish Squat','Quads',['Glutes'],'beginner','Use a strong strap/band behind the knees and sit down while keeping your torso upright.','Leg Extension','Quads · isolation'],
['Romanian Deadlift','Hamstrings',['Glutes','Back'],'intermediate','Push hips back while keeping the weight close and spine neutral. Stop when hamstrings limit further depth.','Dumbbell RDL','Hamstrings · stretch'],
['Dumbbell RDL','Hamstrings',['Glutes','Back'],'beginner','Use lighter dumbbells and practice the hip hinge. Keep them close to the legs and move slowly.','Cable Pull-Through','Hamstrings · stretch'],
['Seated Leg Curl','Hamstrings',['Calves'],'beginner','Set the knee joint with the machine pivot. Curl smoothly and squeeze without lifting the hips.','Lying Leg Curl','Hamstrings · isolation'],
['Lying Leg Curl','Hamstrings',['Calves'],'beginner','Keep hips pressed into the pad and curl without kicking. Lower under control.','Seated Leg Curl','Hamstrings · isolation'],
['Nordic Hamstring Curl','Hamstrings',['Glutes','Calves'],'advanced','Anchor the feet and lower slowly. Use a band or push from the floor when needed.','Assisted Nordic Curl','Hamstrings · eccentric'],
['Hip Thrust','Glutes',['Hamstrings','Core'],'intermediate','Keep ribs down, drive through the whole foot, and finish with a glute squeeze rather than lumbar hyperextension.','Glute Bridge','Glutes · overall'],
['Glute Bridge','Glutes',['Hamstrings','Core'],'beginner','Keep ribs down and squeeze glutes at the top. Use bodyweight until the pattern feels natural.','Hip Thrust','Glutes · overall'],
['Walking Lunge','Glutes',['Quads','Hamstrings'],'beginner','Take comfortable steps, keep the front foot planted, and control the descent.','Reverse Lunge','Glutes · unilateral'],
['Reverse Lunge','Glutes',['Quads','Hamstrings'],'beginner','Step back softly and keep the front knee tracking with the toes. Use a wall for balance.','Walking Lunge','Glutes · unilateral'],
['Cable Kickback','Glutes',['Hamstrings'],'beginner','Move from the hip and keep the pelvis square. Do not arch the lower back to gain height.','Banded Kickback','Glutes · isolation'],
['Standing Calf Raise','Calves',['Soleus'],'beginner','Use a full comfortable stretch, pause at the top, and avoid bouncing.','Seated Calf Raise','Calves · gastrocnemius'],
['Seated Calf Raise','Calves',['Soleus'],'beginner','Let the heel drop under control, pause in the stretch, then drive through the ball of the foot.','Standing Calf Raise','Calves · soleus'],
['Hanging Knee Raise','Abs',['Core','Hip Flexors'],'beginner','Curl the pelvis toward the ribs instead of just lifting the knees. Avoid swinging.','Captain Chair Knee Raise','Abs · lower'],
['Hanging Leg Raise','Abs',['Core','Hip Flexors'],'advanced','Keep ribs controlled and raise with the abs. Bend the knees if you lose pelvic control.','Hanging Knee Raise','Abs · lower'],
['Cable Crunch','Abs',['Core'],'beginner','Curl ribs toward pelvis and keep the hips relatively still. Use a controlled eccentric.','Machine Crunch','Abs · overall'],
['Ab Wheel Rollout','Core',['Lats','Shoulders'],'advanced','Brace hard and roll only as far as you can keep the pelvis tucked and spine controlled.','Stability Ball Rollout','Core · anti-extension'],
['Pallof Press','Obliques',['Core'],'beginner','Stand tall and resist rotation. Keep ribs stacked over pelvis while pressing the handle away.','Band Pallof Press','Obliques · anti-rotation'],
['Side Plank','Obliques',['Core'],'beginner','Keep head, ribs, hips, and feet aligned. Squeeze glutes and do not let hips sag.','Knee Side Plank','Obliques · stability']
].map(([name,primary,secondary,level,tip,alternative,region])=>({name,primary,secondary,level,tip,alternative,region,video:'https://www.youtube.com/results?search_query='+encodeURIComponent(name+' proper form')}));

const BUILTIN={
 Monday:['Back Squat','Barbell Bench Press','Lat Pulldown','Dumbbell Lateral Raise'],
 Tuesday:['Romanian Deadlift','Incline Dumbbell Press','Rope Triceps Pushdown','Cable Crunch'],
 Wednesday:['Leg Press','Chest-Supported Row','Hammer Curl','Standing Calf Raise'],
 Thursday:['Hip Thrust','Seated Cable Row','Face Pull','Hanging Knee Raise'],
 Friday:['Overhead Press','Barbell Curl','Lying Leg Curl','Cable Fly'],
 Saturday:['Goblet Squat','Push-Up','Assisted Pull-Up','Machine Lateral Raise'],
 Sunday:['Recovery / Mobility']
};

const PROGRAMS=[
 {name:'Classic Aesthetic Split',tag:'Balanced hypertrophy',description:'A practical 5-day template for a lean, muscular aesthetic build.',days:[
  ['Mon','Chest + Side Delts + Triceps',['Incline Dumbbell Press','Barbell Bench Press','Cable Fly','Dumbbell Lateral Raise','Rope Triceps Pushdown']],
  ['Tue','Back + Biceps',['Pull-Up','Chest-Supported Row','Single-Arm Cable Pulldown','Incline Dumbbell Curl','Hammer Curl']],
  ['Wed','Legs',['Back Squat','Romanian Deadlift','Leg Press','Leg Curl','Standing Calf Raise']],
  ['Thu','Rest / recovery',[]],
  ['Fri','Shoulders + Arms',['Overhead Press','Cable Lateral Raise','Face Pull','Preacher Curl','Overhead Cable Triceps Extension']],
  ['Sat','Upper body pump',['Incline Dumbbell Press','Lat Pulldown','Cable Fly','Seated Cable Row','Rope Triceps Pushdown','Hammer Curl']],
  ['Sun','Rest',[]]
 ]},
 {name:'David Laid–Inspired Aesthetic',tag:'Aesthetic / hypertrophy',description:'Inspired by the broad-shoulder, small-waist aesthetic often associated with David Laid. This is a template, not his verified personal routine or diet.',days:[
  ['Mon','Chest + Shoulders + Triceps',['Incline Dumbbell Press','Barbell Bench Press','Cable Fly','Dumbbell Lateral Raise','Overhead Cable Triceps Extension']],
  ['Tue','Back + Biceps',['Pull-Up','Chest-Supported Row','Lat Pulldown','Incline Dumbbell Curl','Hammer Curl']],
  ['Wed','Legs',['Back Squat','Romanian Deadlift','Leg Press','Lying Leg Curl','Standing Calf Raise']],
  ['Thu','Rest',[]],
  ['Fri','Chest + Back',['Incline Dumbbell Press','Cable Fly','One-Arm Dumbbell Row','Lat Pulldown','Seated Cable Row']],
  ['Sat','Shoulders + Arms',['Overhead Press','Cable Lateral Raise','Reverse Pec Deck','Preacher Curl','Rope Triceps Pushdown']],
  ['Sun','Rest',[]]
 ]},
 {name:'Sam Sulek–Inspired Hypertrophy',tag:'High-volume bodybuilding',description:'Inspired by high-volume bodybuilding training. Start conservatively; more work is not automatically better.',days:[
  ['Mon','Chest + Triceps',['Barbell Bench Press','Incline Dumbbell Press','Cable Fly','Weighted Dips','Rope Triceps Pushdown']],
  ['Tue','Back + Biceps',['Lat Pulldown','Barbell Row','Chest-Supported Row','Barbell Curl','Preacher Curl']],
  ['Wed','Legs',['Hack Squat','Romanian Deadlift','Leg Press','Seated Leg Curl','Standing Calf Raise']],
  ['Thu','Shoulders + Arms',['Seated Dumbbell Press','Cable Lateral Raise','Reverse Pec Deck','Hammer Curl','Overhead Cable Triceps Extension']],
  ['Fri','Upper body',['Incline Dumbbell Press','Pull-Up','Seated Cable Row','Dumbbell Lateral Raise','Rope Pushdown']],
  ['Sat','Optional legs / weak points',['Leg Extension','Lying Leg Curl','Glute Bridge','Seated Calf Raise']],
  ['Sun','Rest',[]]
 ]},
 {name:'Beginner 3-Day Full Body',tag:'Beginner',description:'Simple full-body training with manageable volume and easy substitutions.',days:[
  ['Mon','Full Body',['Goblet Squat','Dumbbell Bench Press','Lat Pulldown','Dumbbell Lateral Raise','Cable Crunch']],
  ['Wed','Full Body',['Leg Press','Seated Cable Row','Incline Dumbbell Press','Hammer Curl','Rope Triceps Pushdown']],
  ['Fri','Full Body',['Reverse Lunge','Chest-Supported Row','Push-Up','Romanian Deadlift','Pallof Press']]
 ]}
];

const DEFAULT={plans:{},history:[],trained:[],prs:{},goal:5,sets:{}};
const S={day:(new Date().getDay()+6)%7,plans:{},history:[],trained:[],prs:{},goal:5,muscles:new Set(),sets:{}};
const $=id=>document.getElementById(id);
const saveLocal=()=>{localStorage.yaoPlans=JSON.stringify(S.plans);localStorage.yaoHistory=JSON.stringify(S.history);localStorage.yaoTrained=JSON.stringify(S.trained);localStorage.yaoPRs=JSON.stringify(S.prs);localStorage.yaoGoal=String(S.goal);localStorage.yaoSets=JSON.stringify(S.sets)};
const loadLocal=()=>{try{S.plans=JSON.parse(localStorage.yaoPlans||'{}');S.history=JSON.parse(localStorage.yaoHistory||'[]');S.trained=JSON.parse(localStorage.yaoTrained||'[]');S.prs=JSON.parse(localStorage.yaoPRs||'{}');S.goal=Number(localStorage.yaoGoal||5);S.sets=JSON.parse(localStorage.yaoSets||'{}')}catch{Object.assign(S,DEFAULT)}};
const USER_KEY='yao-fitness-user-id';
function getUserId(){let id=localStorage.getItem(USER_KEY);if(!id){id=(crypto.randomUUID?crypto.randomUUID():('u_'+Date.now()+'_'+Math.random().toString(36).slice(2))).replace(/-/g,'_');localStorage.setItem(USER_KEY,id)}return id}
const API_HEADERS={'X-YAO-User-ID':getUserId()};
async function syncBackend(){try{await fetch('/api/state',{method:'PUT',headers:{...API_HEADERS,'Content-Type':'application/json'},body:JSON.stringify({plans:S.plans,history:S.history,trained:S.trained,prs:S.prs,goal:S.goal,sets:S.sets})})}catch(e){}}
async function loadBackend(){try{const r=await fetch('/api/state',{headers:API_HEADERS});if(!r.ok)throw Error();const d=await r.json();if(d&&typeof d==='object'){S.plans=d.plans||{};S.history=d.history||[];S.trained=d.trained||[];S.prs=d.prs||{};S.goal=Number(d.goal||5);S.sets=d.sets||{};saveLocal();return true}}catch(e){}return false}
function persist(){saveLocal();syncBackend()}
function streak(){let n=0,d=new Date(),set=new Set(S.trained),today=d.toISOString().slice(0,10);if(!set.has(today))d.setDate(d.getDate()-1);while(set.has(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}return n}
function stats(){const s=streak();$('statWorkouts').textContent=S.trained.length;$('statExercises').textContent=S.history.length;$('statStreak').textContent=s;$('statPR').textContent=Object.keys(S.prs).length;$('badgeStreak').textContent=s+' days';$('streakNum').textContent=s}
function tab(id){document.querySelectorAll('.page').forEach(x=>x.classList.toggle('active',x.id===id));document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x.dataset.tab===id));window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>tab(b.dataset.tab));document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>tab(b.dataset.go));

function days(){$('days').innerHTML=DAYS.map((d,i)=>`<button class="${i===S.day?'active':''}" data-day="${i}">${d.slice(0,3).toUpperCase()}</button>`).join('');document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{S.day=+b.dataset.day;renderWorkout()});$('dayName').textContent=DAYS[S.day];$('todayDay').textContent=DAYS[S.day].toUpperCase()}
function muscles(){$('muscles').innerHTML=MUSCLES.map(m=>`<button class="${S.muscles.has(m)?'selected':''}" data-muscle="${m}">${m}</button>`).join('');document.querySelectorAll('[data-muscle]').forEach(b=>b.onclick=()=>{S.muscles.has(b.dataset.muscle)?S.muscles.delete(b.dataset.muscle):S.muscles.add(b.dataset.muscle);muscles()})}
function getExercise(name){return EX.find(e=>e.name===name)}
function card(e,add=false){return `<article class="exercise"><div class="exercise-top"><span class="level">${e.level}</span><span class="region">${e.region}</span></div><h3>${e.name}</h3><div class="tags"><span class="tag primary">TARGET: ${e.primary}</span>${e.secondary.map(x=>`<span class="tag">${x}</span>`).join('')}</div><p class="tip"><b>FORM:</b> ${e.tip}</p><p class="tip"><b>IF HARD:</b> ${e.alternative}</p><div class="exercise-actions"><button onclick="window.open('${e.video}','_blank','noopener,noreferrer')">▶ Form</button>${add?`<button class="primary" data-add="${e.name}">Add</button>`:''}</div></article>`}
function recommend(){const targets=[...S.muscles];const list=EX.filter(e=>targets.some(m=>e.primary===m||e.secondary.includes(m)));$('recommend').innerHTML=targets.length?`<div class="card recommendation"><div class="head"><div><h3>Targeted Recommendations</h3><small>Showing only exercises that directly include your selected target muscle.</small></div><em>${targets.join(' + ')}</em></div><div class="grid" style="margin-top:12px">${list.map(e=>card(e,true)).join('')}</div></div>`:'<div class="card"><small>Select at least one target muscle.</small></div>';document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const d=DAYS[S.day];S.plans[d]??=[];if(!S.plans[d].includes(b.dataset.add))S.plans[d].push(b.dataset.add);persist();myWorkout();showToast('Added to '+d+' ✓')})}
function workoutRow(name,i){const e=getExercise(name),key=DAYS[S.day]+'|'+name,done=S.sets[key]||0;return `<div class="workout-row ${done?'completed':''}"><div class="row-main"><div class="row-title"><b>${i+1}. ${name}</b><span class="set-count">${done}/3 sets</span></div><small>${e?e.primary+' · '+e.region:'Custom'}</small><div class="row-actions"><button class="done-set" data-set="${key}">✓ Complete Set</button><button onclick="startTimer(90)">Rest 90s</button><button onclick="openExercise('${name.replace(/'/g,"\\'")}')">Details</button></div></div></div>`}
function myWorkout(){const list=S.plans[DAYS[S.day]]||[];$('count').textContent=list.length+' EXERCISES';$('myWorkout').innerHTML=list.length?list.map(workoutRow).join(''):'<small>No exercises yet. Choose a muscle target above or load a program.</small>';document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{list.splice(+b.dataset.remove,1);persist();myWorkout()});document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>completeSet(b.dataset.set));$('todayWorkout').innerHTML=list.length?list.map(x=>`<div class="item"><b>${x}</b><button onclick="startTimer(90)">Rest</button></div>`).join(''):'<small>No custom workout selected.</small>'}
function completeSet(key){S.sets[key]=(S.sets[key]||0)+1;if(S.sets[key]>=3){S.sets[key]=0;celebrate('SET COMPLETE!','3 sets logged for this exercise.');}else celebrate('SET COMPLETE!','Great rep. Keep the form clean.');const k=new Date().toISOString().slice(0,10);if(!S.trained.includes(k))S.trained.push(k);persist();stats();myWorkout()}
function builtin(){$('builtinDays').innerHTML=DAYS.map(d=>`<div class="item"><div><b>${d}</b><small>${BUILTIN[d].join(' · ')}</small></div><em>${d==='Sunday'?'RECOVERY':'BEGINNER'}</em></div>`).join('')}
function renderPrograms(){if(!$('programs'))return;$('programs').innerHTML=PROGRAMS.map((p,pi)=>`<article class="program-card"><div class="program-head"><div><span class="program-tag">${p.tag}</span><h3>${p.name}</h3></div><button class="primary" data-program="${pi}">Use Plan</button></div><p>${p.description}</p><div class="program-days">${p.days.map(d=>`<div><b>${d[0]}</b><span>${d[1]}</span><small>${d[2].join(' · ')||'Recovery'}</small></div>`).join('')}</div></article>`).join('');document.querySelectorAll('[data-program]').forEach(b=>b.onclick=()=>{const p=PROGRAMS[+b.dataset.program];p.days.forEach((d,i)=>{if(d[0]==='Mon')S.plans.Monday=d[2];else if(d[0]==='Tue')S.plans.Tuesday=d[2];else if(d[0]==='Wed')S.plans.Wednesday=d[2];else if(d[0]==='Thu')S.plans.Thursday=d[2];else if(d[0]==='Fri')S.plans.Friday=d[2];else if(d[0]==='Sat')S.plans.Saturday=d[2];else if(d[0]==='Sun')S.plans.Sunday=d[2]});persist();renderWorkout();showToast(p.name+' loaded ✓');tab('workout')})}
function renderWorkout(){days();muscles();myWorkout();builtin();renderPrograms()}
function selectors(){$('filter').innerHTML='<option value="all">All Muscles</option>'+MUSCLES.map(m=>`<option>${m}</option>`).join('');$('logExercise').innerHTML=EX.map(e=>`<option>${e.name}</option>`).join('')}
function library(){const f=$('filter').value,l=$('level').value,q=$('search').value.toLowerCase();$('library').innerHTML=EX.filter(e=>(f==='all'||e.primary===f||e.secondary.includes(f))&&(l==='all'||e.level===l)&&e.name.toLowerCase().includes(q)).map(e=>card(e)).join('')}
function history(){ $('history').innerHTML=S.history.length?S.history.slice().reverse().map(h=>`<div class="item"><div><b>${h.exercise}</b><small>${h.date} · ${h.weight} kg × ${h.reps}</small></div><em>${h.e1rm} E1RM</em></div>`).join(''):'<small>No lifts logged yet.</small>'}
function renderStreak(){const labels=['MON','TUE','WED','THU','FRI','SAT','SUN'],now=new Date(),mon=now.getDate()-((now.getDay()+6)%7);$('week').innerHTML=labels.map((x,i)=>{const d=new Date(now);d.setDate(mon+i);const k=d.toISOString().slice(0,10);return `<span class="dot ${S.trained.includes(k)?'done':''}">${x}</span>`}).join('');$('goal').innerHTML=DAYS.map((d,i)=>`<button class="${i<S.goal?'active':''}" data-goal="${i+1}">${d.slice(0,3)}</button>`).join('');document.querySelectorAll('[data-goal]').forEach(b=>b.onclick=()=>{S.goal=+b.dataset.goal;persist();renderStreak()})}
function openExercise(name){const e=getExercise(name);if(!e)return;const modal=$('exerciseModal');$('exerciseModalBody').innerHTML=`<div class="modal-label">${e.level} · ${e.region}</div><h2>${e.name}</h2><p><b>Target:</b> ${e.primary}</p><p><b>Also works:</b> ${e.secondary.join(', ')||'—'}</p><p><b>Proper form:</b> ${e.tip}</p><p><b>Having a hard time?</b> Try <strong>${e.alternative}</strong> and use a lighter load or more assistance.</p><button class="primary" onclick="window.open('${e.video}','_blank','noopener,noreferrer')">▶ Watch form search</button>`;modal.classList.remove('hidden')}
function celebrate(title,msg){$('celebrateTitle').textContent=title;$('celebrateMsg').textContent=msg;$('celebrate').classList.remove('hidden');document.body.classList.add('celebrating');setTimeout(()=>document.body.classList.remove('celebrating'),900)}
function showToast(t){const x=$('toast');x.textContent=t;x.classList.add('show');setTimeout(()=>x.classList.remove('show'),1800)}
$('find').onclick=recommend;
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-mode]').forEach(x=>x.classList.remove('active'));b.classList.add('active');$('custom').classList.toggle('hidden',b.dataset.mode!=='custom');$('builtin').classList.toggle('hidden',b.dataset.mode!=='builtin')});
$('filter').onchange=library;$('level').onchange=library;$('search').oninput=library;
$('mark').onclick=()=>{const k=new Date().toISOString().slice(0,10);if(!S.trained.includes(k))S.trained.push(k);persist();stats();renderStreak();celebrate('WORKOUT LOGGED!','Your streak is alive.');};
$('saveLift').onclick=()=>{const exercise=$('logExercise').value,weight=+$('weight').value,reps=+$('reps').value;if(!weight||!reps)return alert('Enter weight and reps first.');const e1rm=Math.round(weight*(1+reps/30)*10)/10,old=S.prs[exercise]||0;S.history.push({exercise,weight,reps,e1rm,date:new Date().toISOString().slice(0,10)});if(e1rm>old){S.prs[exercise]=e1rm;$('prText').textContent=`New estimated PR on ${exercise}: ${e1rm} kg.`;$('pr').classList.remove('hidden');celebrate('NEW PR!','You just beat your estimated 1RM.');}else celebrate('LIFT SAVED!','Progress is built one session at a time.');const k=new Date().toISOString().slice(0,10);if(!S.trained.includes(k))S.trained.push(k);persist();stats();history();renderStreak();$('weight').value='';$('reps').value=''};
$('close').onclick=()=>$('pr').classList.add('hidden');
$('closeExercise').onclick=()=>$('exerciseModal').classList.add('hidden');
$('closeCelebrate').onclick=()=>$('celebrate').classList.add('hidden');
let interval=null,seconds=90;function updateTimer(){$('timerValue').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0')}function startTimer(n=90){clearInterval(interval);seconds=n;updateTimer();$('timer').classList.add('running');interval=setInterval(()=>{seconds--;updateTimer();if(seconds<=0){clearInterval(interval);$('timer').classList.remove('running');celebrate('REST COMPLETE','Ready for your next quality set.');document.title='REST DONE — YAO FITNESS';setTimeout(()=>document.title='YAO FITNESS',2000)}},1000)}window.startTimer=startTimer;window.openExercise=openExercise;document.querySelectorAll('[data-timer]').forEach(b=>b.onclick=()=>startTimer(+b.dataset.timer));$('stop').onclick=()=>{clearInterval(interval);$('timer').classList.remove('running');seconds=90;updateTimer()};
$('dailyQuote').textContent=['You don’t need motivation. You need consistency.','One clean rep at a time.','Your next PR is built in ordinary sessions.','Train smart. Recover hard.'][new Date().getDate()%4];
(async()=>{loadLocal();await loadBackend();renderWorkout();selectors();library();history();renderStreak();stats();setTimeout(()=>$('loader').classList.add('hide'),800);fetch('/api/health').catch(()=>{})})();
