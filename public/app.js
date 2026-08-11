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
 ,
 {name:'Push / Pull / Legs',tag:'6-day classic split',description:'A clear push, pull and legs rotation for people who want more weekly training frequency.',days:[
  ['Mon','Push',['Barbell Bench Press','Incline Dumbbell Press','Dumbbell Lateral Raise','Overhead Press','Rope Triceps Pushdown']],
  ['Tue','Pull',['Pull-Up','Chest-Supported Row','Lat Pulldown','Barbell Curl','Hammer Curl']],
  ['Wed','Legs',['Back Squat','Romanian Deadlift','Leg Press','Lying Leg Curl','Standing Calf Raise']],
  ['Thu','Push',['Dumbbell Bench Press','Cable Fly','Cable Lateral Raise','Seated Dumbbell Press','Overhead Cable Triceps Extension']],
  ['Fri','Pull',['One-Arm Dumbbell Row','Seated Cable Row','Straight-Arm Pulldown','Incline Dumbbell Curl','Preacher Curl']],
  ['Sat','Legs',['Goblet Squat','Reverse Lunge','Leg Extension','Glute Bridge','Seated Calf Raise']],
  ['Sun','Rest',[]]
 ]},
 {name:'Upper / Lower 4-Day',tag:'Efficient strength + muscle',description:'Four focused sessions with recovery days between training blocks.',days:[
  ['Mon','Upper',['Barbell Bench Press','Chest-Supported Row','Overhead Press','Lat Pulldown','Barbell Curl','Rope Triceps Pushdown']],
  ['Tue','Lower',['Back Squat','Romanian Deadlift','Leg Press','Lying Leg Curl','Standing Calf Raise']],
  ['Wed','Rest',[]],
  ['Thu','Upper',['Incline Dumbbell Press','Seated Cable Row','Dumbbell Lateral Raise','Pull-Up','Hammer Curl','Overhead Cable Triceps Extension']],
  ['Fri','Lower',['Leg Extension','Glute Bridge','Reverse Lunge','Leg Curl','Seated Calf Raise']],
  ['Sat','Optional cardio / mobility',[]],
  ['Sun','Rest',[]]
 ]},
 {name:'Bro Split 5-Day',tag:'One main focus per day',description:'A simple bodybuilding-style split for users who enjoy dedicated muscle-group days.',days:[
  ['Mon','Chest',['Barbell Bench Press','Incline Dumbbell Press','Cable Fly','Dumbbell Bench Press']],
  ['Tue','Back',['Pull-Up','Lat Pulldown','Barbell Row','Seated Cable Row','Straight-Arm Pulldown']],
  ['Wed','Shoulders',['Overhead Press','Dumbbell Lateral Raise','Cable Lateral Raise','Face Pull']],
  ['Thu','Arms',['Barbell Curl','Incline Dumbbell Curl','Hammer Curl','Rope Triceps Pushdown','Overhead Cable Triceps Extension']],
  ['Fri','Legs',['Back Squat','Romanian Deadlift','Leg Press','Leg Extension','Lying Leg Curl','Standing Calf Raise']],
  ['Sat','Rest / recovery',[]],
  ['Sun','Rest',[]]
 ]},
 {name:'Home Bodyweight 4-Day',tag:'Minimal equipment',description:'A flexible home-friendly plan using bodyweight movements and simple substitutions.',days:[
  ['Mon','Upper',['Push-Up','Assisted Pull-Up','Pike Push-Up','Hammer Curl']],
  ['Tue','Lower',['Goblet Squat','Reverse Lunge','Glute Bridge','Standing Calf Raise']],
  ['Wed','Rest',[]],
  ['Thu','Upper',['Incline Push-Up','Assisted Pull-Up','Push-Up','Side Plank']],
  ['Fri','Lower',['Walking Lunge','Goblet Squat','Glute Bridge','Pallof Press']],
  ['Sat','Optional cardio / mobility',[]],
  ['Sun','Rest',[]]
 ]},
 {name:'Athletic Full Body 4-Day',tag:'Strength + movement',description:'Full-body sessions emphasizing strength, unilateral work and core control.',days:[
  ['Mon','Full Body',['Goblet Squat','Dumbbell Bench Press','One-Arm Dumbbell Row','Reverse Lunge','Pallof Press']],
  ['Tue','Full Body',['Romanian Deadlift','Push-Up','Lat Pulldown','Walking Lunge','Side Plank']],
  ['Thu','Full Body',['Leg Press','Incline Dumbbell Press','Chest-Supported Row','Glute Bridge','Cable Crunch']],
  ['Sat','Full Body',['Back Squat','Seated Cable Row','Overhead Press','Reverse Lunge','Face Pull']],
  ['Wed','Recovery',[]],['Fri','Recovery',[]],['Sun','Rest',[]]
 ]}

];

const DEFAULT={plans:{},history:[],trained:[],prs:{},goal:5,sets:{},goalProfile:null};

const GOAL_PLANS={
 weightLoss:{
  title:'Lose Weight',
  subtitle:'Keep strength training while creating a sustainable calorie deficit.',
  programName:'Weight Loss 4-Day Full Body',
  days:[
   ['Mon','Full Body',['Goblet Squat','Dumbbell Bench Press','Lat Pulldown','Romanian Deadlift','Pallof Press']],
   ['Tue','Cardio / recovery',[]],
   ['Wed','Full Body',['Leg Press','Push-Up','Seated Cable Row','Reverse Lunge','Cable Crunch']],
   ['Thu','Cardio / recovery',[]],
   ['Fri','Full Body',['Back Squat','Incline Dumbbell Press','Chest-Supported Row','Glute Bridge','Side Plank']],
   ['Sat','Optional easy cardio',[]],
   ['Sun','Rest',[]]
  ],
  diet:['Prioritize protein at each meal','Fill about half your plate with vegetables or fruit','Choose mostly minimally processed carbs and healthy fats','Drink water regularly and limit sugary drinks','Use portion control; avoid extreme crash diets']
 },
 buildMuscle:{
  title:'Build Muscle',
  subtitle:'Progressive resistance training with enough food and recovery to support growth.',
  programName:'Muscle Building 5-Day Hypertrophy',
  days:[
   ['Mon','Chest + Triceps',['Barbell Bench Press','Incline Dumbbell Press','Cable Fly','Rope Triceps Pushdown','Overhead Cable Triceps Extension']],
   ['Tue','Back + Biceps',['Pull-Up','Chest-Supported Row','Lat Pulldown','Barbell Curl','Hammer Curl']],
   ['Wed','Legs',['Back Squat','Romanian Deadlift','Leg Press','Lying Leg Curl','Standing Calf Raise']],
   ['Thu','Rest',[]],
   ['Fri','Shoulders + Arms',['Overhead Press','Dumbbell Lateral Raise','Face Pull','Incline Dumbbell Curl','Rope Triceps Pushdown']],
   ['Sat','Lower + Core',['Leg Extension','Glute Bridge','Reverse Lunge','Seated Calf Raise','Cable Crunch']],
   ['Sun','Rest',[]]
  ],
  diet:['Include a protein-rich food at every meal','Eat enough total food to support training and recovery','Choose rice, oats, potatoes, fruit and other quality carbohydrate sources around training','Include healthy fats such as nuts, eggs, avocado or olive oil','Sleep and hydration matter as much as food quality']
 },
 generalFitness:{
  title:'General Fitness',
  subtitle:'A balanced plan for strength, movement, conditioning and consistency.',
  programName:'Balanced 3-Day Full Body',
  days:[
   ['Mon','Full Body',['Goblet Squat','Dumbbell Bench Press','Seated Cable Row','Romanian Deadlift','Pallof Press']],
   ['Wed','Full Body',['Leg Press','Push-Up','Lat Pulldown','Reverse Lunge','Cable Crunch']],
   ['Fri','Full Body',['Back Squat','Incline Dumbbell Press','Chest-Supported Row','Glute Bridge','Face Pull']],
   ['Tue','Optional cardio',[]],['Thu','Mobility / recovery',[]],['Sat','Optional activity',[]],['Sun','Rest',[]]
  ],
  diet:['Build meals around protein, vegetables or fruit, carbohydrates and healthy fats','Favor mostly minimally processed foods','Drink water throughout the day','Keep portions appropriate to your activity and goals','Enjoy treats in moderation rather than following restrictive rules']
 }
};


const S={day:(new Date().getDay()+6)%7,plans:{},history:[],trained:[],prs:{},goal:5,muscles:new Set(),sets:{},goalProfile:null,user:null};
const $=id=>document.getElementById(id);
const DAY_MAP={Mon:'Monday',Tue:'Tuesday',Wed:'Wednesday',Thu:'Thursday',Fri:'Friday',Sat:'Saturday',Sun:'Sunday'};
const localKeys={plans:'yaoPlans',history:'yaoHistory',trained:'yaoTrained',prs:'yaoPRs',goal:'yaoGoal',sets:'yaoSets',goalProfile:'yaoGoalProfile'};
function saveLocal(){try{localStorage.setItem(localKeys.plans,JSON.stringify(S.plans));localStorage.setItem(localKeys.history,JSON.stringify(S.history));localStorage.setItem(localKeys.trained,JSON.stringify(S.trained));localStorage.setItem(localKeys.prs,JSON.stringify(S.prs));localStorage.setItem(localKeys.goal,String(S.goal));localStorage.setItem(localKeys.sets,JSON.stringify(S.sets));localStorage.setItem(localKeys.goalProfile,JSON.stringify(S.goalProfile));}catch(e){console.warn('Local storage unavailable',e)}}
function loadLocal(){try{S.plans=JSON.parse(localStorage.getItem(localKeys.plans)||'{}');S.history=JSON.parse(localStorage.getItem(localKeys.history)||'[]');S.trained=JSON.parse(localStorage.getItem(localKeys.trained)||'[]');S.prs=JSON.parse(localStorage.getItem(localKeys.prs)||'{}');S.goal=Number(localStorage.getItem(localKeys.goal)||5);S.sets=JSON.parse(localStorage.getItem(localKeys.sets)||'{}');S.goalProfile=JSON.parse(localStorage.getItem(localKeys.goalProfile)||'null');}catch(e){console.warn('Could not load local data',e)}}
async function api(url,options={}){const r=await fetch(url,{credentials:'same-origin',headers:{'Content-Type':'application/json',...(options.headers||{})},...options});let data={};try{data=await r.json()}catch{}if(!r.ok)throw new Error(data.error||`Request failed (${r.status})`);return data}
async function loadAuth(){try{const d=await api('/api/auth/me');S.user=d.user||null;renderAccount();return d}catch(e){console.warn(e);return null}}
async function syncBackend(){try{await api('/api/state',{method:'PUT',body:JSON.stringify({plans:S.plans,history:S.history,trained:S.trained,prs:S.prs,goal:S.goal,sets:S.sets,goalProfile:S.goalProfile})})}catch(e){console.warn('Could not save to database',e);showToast('Saved locally; database sync failed')}}
async function loadBackend(){try{const d=await api('/api/state');if(d&&typeof d==='object'){S.plans=d.plans||{};S.history=d.history||[];S.trained=d.trained||[];S.prs=d.prs||{};S.goal=Number(d.goal||5);S.sets=d.sets||{};S.goalProfile=d.goalProfile||null;saveLocal();return true}}catch(e){console.warn('Database unavailable; using local data',e)}return false}
function persist(){saveLocal();syncBackend()}
function todayKey(){return new Date().toLocaleDateString('en-CA')}
function streak(){let n=0,d=new Date(),set=new Set(S.trained);if(!set.has(todayKey()))d.setDate(d.getDate()-1);while(set.has(d.toLocaleDateString('en-CA'))){n++;d.setDate(d.getDate()-1)}return n}
function stats(){const s=streak();$('statWorkouts').textContent=S.trained.length;$('statExercises').textContent=S.history.length;$('statStreak').textContent=s;$('statPR').textContent=Object.keys(S.prs).length;$('badgeStreak').textContent=`${s} days`;$('streakNum').textContent=s}
function tab(id){document.querySelectorAll('.page').forEach(x=>x.classList.toggle('active',x.id===id));document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x.dataset.tab===id));window.scrollTo({top:0,behavior:'smooth'})}
function renderAccount(){const name=S.user?.name||'Guest';$('accountName').textContent=name;$('accountSub').textContent=S.user?S.user.email:'Create an account to sync your progress across devices';$('loginBtn').classList.toggle('hidden',!!S.user);$('registerBtn').classList.toggle('hidden',!!S.user);$('logoutBtn').classList.toggle('hidden',!S.user)}
function openAuth(mode='login'){document.querySelectorAll('[data-auth-mode]').forEach(x=>x.classList.toggle('active',x.dataset.authMode===mode));$('registerFields').classList.toggle('hidden',mode!=='register');$('authTitle').textContent=mode==='register'?'Create your account':'Welcome back';$('authSubmit').textContent=mode==='register'?'Create Account':'Log In';$('authError').textContent='';$('authModal').classList.remove('hidden');$('authEmail').focus()}
function closeAuth(){$('authModal').classList.add('hidden')}
async function submitAuth(e){e.preventDefault();const mode=$('authModal').dataset.mode||'login';const payload={email:$('authEmail').value.trim(),password:$('authPassword').value};if(mode==='register')payload.name=$('authName').value.trim();$('authSubmit').disabled=true;$('authError').textContent='';try{const localSnapshot={plans:structuredClone(S.plans),history:structuredClone(S.history),trained:structuredClone(S.trained),prs:structuredClone(S.prs),goal:S.goal,sets:structuredClone(S.sets),goalProfile:S.goalProfile};const d=await api(`/api/auth/${mode}`,{method:'POST',body:JSON.stringify(payload)});S.user=d.user;if(mode==='register'){await api('/api/state',{method:'PUT',body:JSON.stringify(localSnapshot)})}else{await loadBackend()}closeAuth();renderAll();showToast(mode==='register'?'Account created successfully ✓':'Logged in successfully ✓')}catch(err){$('authError').textContent=err.message}finally{$('authSubmit').disabled=false}}
async function logout(){try{await api('/api/auth/logout',{method:'POST'});S.user=null;localStorage.removeItem(localKeys.plans);localStorage.removeItem(localKeys.history);localStorage.removeItem(localKeys.trained);localStorage.removeItem(localKeys.prs);localStorage.removeItem(localKeys.goal);localStorage.removeItem(localKeys.sets);localStorage.removeItem(localKeys.goalProfile);Object.assign(S,{plans:{},history:[],trained:[],prs:{},goal:5,sets:{},goalProfile:null});renderAll();showToast('Logged out')}catch(e){showToast(e.message)}}
function videoUrl(name){return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} proper form exercise`)}`}
function escapeHtml(value){return String(value).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function days(){const root=$('days');root.innerHTML=DAYS.map((d,i)=>`<button type="button" class="${i===S.day?'active':''}" data-day="${i}">${d.slice(0,3).toUpperCase()}</button>`).join('');root.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{S.day=Number(b.dataset.day);renderWorkout()});$('dayName').textContent=DAYS[S.day];$('todayDay').textContent=DAYS[S.day].toUpperCase()}
function muscles(){const root=$('muscles');root.innerHTML=MUSCLES.map(m=>`<button type="button" class="${S.muscles.has(m)?'selected':''}" data-muscle="${escapeHtml(m)}">${escapeHtml(m)}</button>`).join('');root.querySelectorAll('[data-muscle]').forEach(b=>b.onclick=()=>{const m=b.dataset.muscle;S.muscles.has(m)?S.muscles.delete(m):S.muscles.add(m);muscles();recommend()})}
function getExercise(name){return EX.find(e=>e[0]===name)}
function exerciseCard(e,add=false){const [name,primary,secondary,level,tip,alternative]=e;return `<article class="exercise"><div class="exercise-top"><span class="level">${level}</span><span class="region">${primary}</span></div><h3>${escapeHtml(name)}</h3><div class="tags"><span class="tag primary">TARGET: ${escapeHtml(primary)}</span>${secondary.map(x=>`<span class="tag">${escapeHtml(x)}</span>`).join('')}</div><p class="tip"><b>FORM:</b> ${escapeHtml(tip)}</p><p class="tip"><b>IF HARD:</b> ${escapeHtml(alternative)}</p><div class="exercise-actions"><button type="button" data-video="${escapeHtml(name)}">▶ Form</button>${add?`<button type="button" class="primary" data-add="${escapeHtml(name)}">Add</button>`:''}</div></article>`}
function bindVideos(root=document){root.querySelectorAll('[data-video]').forEach(b=>b.onclick=()=>window.open(videoUrl(b.dataset.video),'_blank','noopener,noreferrer'))}
function recommend(){const targets=[...S.muscles];let list=[];if(targets.includes('Biceps')){const exact=['Biceps','Biceps Long Head','Biceps Short Head','Brachialis'];list=EX.filter(e=>exact.includes(e[1]))}else{list=EX.filter(e=>targets.includes(e[1]))}$('recommend').innerHTML=targets.length?`<div class="card recommendation"><div class="head"><div><h3>Targeted Recommendations</h3><small>Only direct primary-target exercises are shown.</small></div><em>${targets.map(escapeHtml).join(' + ')}</em></div><div class="grid" style="margin-top:12px">${list.map(e=>exerciseCard(e,true)).join('')}</div></div>`:'<div class="card"><small>Select at least one target muscle.</small></div>';bindVideos($('recommend'));$('recommend').querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const d=DAYS[S.day];S.plans[d]??=[];if(!S.plans[d].includes(b.dataset.add))S.plans[d].push(b.dataset.add);persist();myWorkout();showToast(`Added to ${d} ✓`)})}
function workoutRow(name,i){const e=getExercise(name),key=`${DAYS[S.day]}|${name}`,done=S.sets[key]||0;return `<div class="workout-row ${done?'completed':''}"><div class="row-main"><div class="row-title"><b>${i+1}. ${escapeHtml(name)}</b><span class="set-count">${done}/3 sets</span></div><small>${e?escapeHtml(e[1]):'Custom'}</small><div class="row-actions"><button type="button" class="done-set" data-set="${escapeHtml(key)}">✓ Complete Set</button><button type="button" data-rest>Rest 90s</button><button type="button" data-details="${escapeHtml(name)}">Details</button><button type="button" data-remove="${i}">Remove</button></div></div></div>`}
function myWorkout(){const list=S.plans[DAYS[S.day]]||[];$('count').textContent=`${list.length} EXERCISES`;$('myWorkout').innerHTML=list.length?list.map(workoutRow).join(''):'<small>No exercises yet. Choose a target muscle or load a program.</small>';document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{list.splice(Number(b.dataset.remove),1);persist();myWorkout()});document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>completeSet(b.dataset.set));document.querySelectorAll('[data-rest]').forEach(b=>b.onclick=()=>startTimer(90));document.querySelectorAll('[data-details]').forEach(b=>b.onclick=()=>openExercise(b.dataset.details));const today=S.plans[DAYS[S.day]]||[];$('todayWorkout').innerHTML=today.length?today.map(x=>`<div class="item"><b>${escapeHtml(x)}</b><button type="button" data-rest>Rest</button></div>`).join(''):'<small>No workout selected for this day.</small>';$('todayWorkout').querySelectorAll('[data-rest]').forEach(b=>b.onclick=()=>startTimer(90))}
function completeSet(key){S.sets[key]=(S.sets[key]||0)+1;if(S.sets[key]>=3){S.sets[key]=0;celebrate('SET COMPLETE!','Three sets logged for this exercise.')}else celebrate('SET COMPLETE!','Great work. Keep the form clean.');const k=todayKey();if(!S.trained.includes(k))S.trained.push(k);persist();stats();myWorkout()}
function applyPlan(daysData,title){DAYS.forEach(d=>S.plans[d]=[]);daysData.forEach(d=>{const day=DAY_MAP[d[0]];if(day)S.plans[day]=[...(d[2]||[])]});persist();renderWorkout();stats();tab('dashboard');showToast(`${title} loaded to your dashboard ✓`)}
function applyBuiltInPlan(){applyPlan(DAYS.map(d=>[Object.keys(DAY_MAP).find(k=>DAY_MAP[k]===d),d,BUILTIN[d][0]==='Recovery / Mobility'?[]:BUILTIN[d]]),'Beginner Program')}
function renderBuiltin(){const root=$('builtinDays');root.innerHTML=`<div class="program-action"><div><h3>Beginner Program</h3><small>Press the button to save this program and show today's workout on your dashboard.</small></div><button type="button" class="primary" id="useBuiltin">Use Beginner Program</button></div>`+DAYS.map(d=>`<div class="item"><div><b>${d}</b><small>${BUILTIN[d].join(' · ')||'Recovery / Mobility'}</small></div><em>${d==='Sunday'?'RECOVERY':'BEGINNER'}</em></div>`).join('');$('useBuiltin').onclick=applyBuiltInPlan}
function applyProgram(p){applyPlan(p.days,p.name)}
function renderPrograms(){const root=$('programs');if(!root)return;root.innerHTML=PROGRAMS.map((p,i)=>`<article class="program-card"><div class="program-head"><div><span class="program-tag">${escapeHtml(p.tag)}</span><h3>${escapeHtml(p.name)}</h3></div><button type="button" class="primary" data-program="${i}">Use Plan</button></div><p>${escapeHtml(p.description)}</p><div class="program-days">${p.days.map(d=>`<div><b>${d[0]}</b><span>${escapeHtml(d[1])}</span><small>${d[2].length?d[2].map(escapeHtml).join(' · '):'Recovery'}</small></div>`).join('')}</div></article>`).join('');root.querySelectorAll('[data-program]').forEach(b=>b.onclick=()=>applyProgram(PROGRAMS[Number(b.dataset.program)]))}
function applyGoalPlan(key){const g=GOAL_PLANS[key];if(!g)return;applyPlan(g.days,g.programName);S.goalProfile=key;persist();renderGoalSurvey();showToast(`${g.title} plan selected with diet guide ✓`)}
function renderGoalSurvey(){const root=$('goalSurvey');if(!root)return;const current=S.goalProfile;const choices=Object.entries(GOAL_PLANS).map(([key,g])=>`<button type="button" class="goal-choice ${current===key?'selected':''}" data-goal-profile="${key}"><strong>${escapeHtml(g.title)}</strong><span>${escapeHtml(g.subtitle)}</span></button>`).join('');let result='<small>Choose a goal to load a matching workout and diet guide.</small>';if(current&&GOAL_PLANS[current]){const g=GOAL_PLANS[current];result=`<div class="goal-result"><div><span class="program-tag">YOUR RECOMMENDATION</span><h3>${escapeHtml(g.programName)}</h3><p>${escapeHtml(g.subtitle)}</p></div><div class="diet-box"><h4>Simple Diet Guide</h4><ul>${g.diet.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ul></div></div>`}root.innerHTML=`<div class="goal-grid">${choices}</div>${result}`;root.querySelectorAll('[data-goal-profile]').forEach(b=>b.onclick=()=>applyGoalPlan(b.dataset.goalProfile))}
function renderWorkout(){days();muscles();myWorkout();renderBuiltin();renderPrograms();renderGoalSurvey()}
function selectors(){$('filter').innerHTML='<option value="all">All Muscles</option>'+MUSCLES.map(m=>`<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('');$('logExercise').innerHTML=EX.map(e=>`<option value="${escapeHtml(e[0])}">${escapeHtml(e[0])}</option>`).join('')}
function library(){const f=$('filter').value,l=$('level').value,q=$('search').value.toLowerCase();$('library').innerHTML=EX.filter(e=>(f==='all'||e[1]===f||e[2].includes(f))&&(l==='all'||e[3]===l)&&e[0].toLowerCase().includes(q)).map(e=>exerciseCard(e)).join('');bindVideos($('library'))}
function history(){ $('history').innerHTML=S.history.length?S.history.slice().reverse().map(h=>`<div class="item"><div><b>${escapeHtml(h.exercise)}</b><small>${escapeHtml(h.date)} · ${h.weight} kg × ${h.reps}</small></div><em>${h.e1rm} E1RM</em></div>`).join(''):'<small>No lifts logged yet.</small>'}
function renderStreak(){const labels=['MON','TUE','WED','THU','FRI','SAT','SUN'],now=new Date(),mon=new Date(now);mon.setDate(now.getDate()-((now.getDay()+6)%7));$('week').innerHTML=labels.map((x,i)=>{const d=new Date(mon);d.setDate(mon.getDate()+i);const k=d.toLocaleDateString('en-CA');return `<span class="dot ${S.trained.includes(k)?'done':''}">${x}</span>`}).join('');$('goal').innerHTML=DAYS.map((d,i)=>`<button type="button" class="${i<S.goal?'active':''}" data-goal="${i+1}">${d.slice(0,3)}</button>`).join('');$('goal').querySelectorAll('[data-goal]').forEach(b=>b.onclick=()=>{S.goal=Number(b.dataset.goal);persist();renderStreak()})}
function openExercise(name){const e=getExercise(name);if(!e)return;const [n,primary,secondary,level,tip,alternative]=e;$('exerciseModalBody').innerHTML=`<div class="modal-label">${escapeHtml(level)} · ${escapeHtml(primary)}</div><h2>${escapeHtml(n)}</h2><p><b>Target:</b> ${escapeHtml(primary)}</p><p><b>Also works:</b> ${secondary.map(escapeHtml).join(', ')||'—'}</p><p><b>Proper form:</b> ${escapeHtml(tip)}</p><p><b>Alternative:</b> ${escapeHtml(alternative)}</p><button type="button" class="primary" id="modalVideo">▶ Watch form search</button>`;$('modalVideo').onclick=()=>window.open(videoUrl(n),'_blank','noopener,noreferrer');$('exerciseModal').classList.remove('hidden')}
function celebrate(title,msg){$('celebrateTitle').textContent=title;$('celebrateMsg').textContent=msg;$('celebrate').classList.remove('hidden');setTimeout(()=>$('celebrate').classList.add('hidden'),2500)}
function showToast(t){const x=$('toast');x.textContent=t;x.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>x.classList.remove('show'),2200)}
function renderAll(){renderAccount();renderWorkout();selectors();library();history();renderStreak();stats()}
$('find').onclick=recommend;
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>tab(b.dataset.go));
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-mode]').forEach(x=>x.classList.remove('active'));b.classList.add('active');$('custom').classList.toggle('hidden',b.dataset.mode!=='custom');$('builtin').classList.toggle('hidden',b.dataset.mode!=='builtin')});
$('filter').onchange=library;$('level').onchange=library;$('search').oninput=library;
$('mark').onclick=()=>{const k=todayKey();if(!S.trained.includes(k))S.trained.push(k);persist();stats();renderStreak();celebrate('WORKOUT LOGGED!','Your streak is alive.')};
$('liftForm').onsubmit=(event)=>{event.preventDefault();const exercise=$('logExercise').value,weight=Number($('weight').value),reps=Number($('reps').value);if(!(weight>0)||!(reps>0))return showToast('Enter a valid weight and reps first.');const e1rm=Math.round(weight*(1+reps/30)*10)/10,old=S.prs[exercise]||0;S.history.push({exercise,weight,reps,e1rm,date:todayKey()});if(e1rm>old){S.prs[exercise]=e1rm;$('prText').textContent=`New estimated PR on ${exercise}: ${e1rm} kg.`;$('pr').classList.remove('hidden');celebrate('NEW PR!','You just beat your estimated 1RM.')}else celebrate('LIFT SAVED!','Progress is built one session at a time.');const k=todayKey();if(!S.trained.includes(k))S.trained.push(k);persist();stats();history();renderStreak();$('weight').value='';$('reps').value=''};
$('close').onclick=()=>$('pr').classList.add('hidden');$('closeExercise').onclick=()=>$('exerciseModal').classList.add('hidden');$('closeCelebrate').onclick=()=>$('celebrate').classList.add('hidden');
let interval=null,seconds=90;function updateTimer(){$('timerValue').textContent=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`}function startTimer(n=90){clearInterval(interval);seconds=n;updateTimer();$('timer').classList.add('running');interval=setInterval(()=>{seconds--;updateTimer();if(seconds<=0){clearInterval(interval);$('timer').classList.remove('running');celebrate('REST COMPLETE','Ready for your next quality set.')}},1000)}window.startTimer=startTimer;document.querySelectorAll('[data-timer]').forEach(b=>b.onclick=()=>startTimer(Number(b.dataset.timer)));$('stop').onclick=()=>{clearInterval(interval);$('timer').classList.remove('running');seconds=90;updateTimer()};
$('loginBtn').onclick=()=>{openAuth('login');$('authModal').dataset.mode='login'};$('registerBtn').onclick=()=>{openAuth('register');$('authModal').dataset.mode='register'};$('logoutBtn').onclick=logout;$('authForm').onsubmit=submitAuth;$('closeAuth').onclick=closeAuth;document.querySelectorAll('[data-auth-mode]').forEach(b=>b.onclick=()=>{const mode=b.dataset.authMode;$('authModal').dataset.mode=mode;openAuth(mode)});$('authModal').addEventListener('click',e=>{if(e.target.id==='authModal')closeAuth()});
$('dailyQuote').textContent=['You don’t need motivation. You need consistency.','One clean rep at a time.','Your next PR is built in ordinary sessions.','Train smart. Recover hard.'][new Date().getDate()%4];
(async()=>{loadLocal();await loadAuth();await loadBackend();renderAll();setTimeout(()=>$('loader').classList.add('hide'),500);try{await api('/api/health')}catch(e){console.warn(e)}})();
