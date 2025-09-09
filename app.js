// Global variables and comprehensive app data 
const APP_DATA = { 
  "mealPlan": { 
    "Monday": { 
      "earlyMorning": {"food": "Almonds & walnuts", "weight": "42g", "calories": 280, "protein": 8, "time": "07:00"}, 
      "breakfast": {"food": "Millet pongal + tomato chutney + mixed nuts", "weight": "350g", "calories": 630, "protein": 20, "time": "08:00"}, 
      "midMorning": {"food": "Banana + roasted peanuts + curd", "weight": "200g", "calories": 300, "protein": 10, "time": "10:30"}, 
      "lunch": {"food": "Brown rice + sambar + vegetable poriyal + curd", "weight": "840g", "calories": 770, "protein": 30, "time": "14:00"}, 
      "evening": {"food": "Roasted chana + fresh fruit", "weight": "200g", "calories": 340, "protein": 18, "time": "17:00"}, 
      "dinner": {"food": "Brown rice + dal + buttermilk with bitter gourd", "weight": "770g", "calories": 500, "protein": 20, "time": "20:00"}, 
      "totalCalories": 2820, 
      "totalProtein": 106 
    }, 
    "Tuesday": { 
      "earlyMorning": {"food": "Almonds & walnuts", "weight": "42g", "calories": 280, "protein": 8, "time": "07:00"}, 
      "breakfast": {"food": "Bisibelabath + curd + fruit", "weight": "490g", "calories": 546, "protein": 24, "time": "08:00"}, 
      "midMorning": {"food": "Banana + roasted peanuts + curd", "weight": "200g", "calories": 300, "protein": 10, "time": "10:30"}, 
      "lunch": {"food": "Lemon rice + vegetable kurma + toor dal", "weight": "840g", "calories": 798, "protein": 36, "time": "14:00"}, 
      "evening": {"food": "Sprouted moong salad + fresh fruit", "weight": "200g", "calories": 240, "protein": 16, "time": "17:00"}, 
      "dinner": {"food": "Lemon rice + vegetable kurma + buttermilk", "weight": "700g", "calories": 451, "protein": 18, "time": "20:00"}, 
      "totalCalories": 2615, 
      "totalProtein": 112 
    }, 
    "Wednesday": { 
      "earlyMorning": {"food": "Almonds & walnuts", "weight": "42g", "calories": 280, "protein": 8, "time": "07:00"}, 
      "breakfast": {"food": "Masala dosa + coconut chutney + fruit", "weight": "420g", "calories": 504, "protein": 14, "time": "08:00"}, 
      "midMorning": {"food": "Banana + roasted peanuts + curd", "weight": "200g", "calories": 300, "protein": 10, "time": "10:30"}, 
      "lunch": {"food": "Vegetable pulao + cooked chana dal + cucumber salad", "weight": "770g", "calories": 686, "protein": 30, "time": "14:00"}, 
      "evening": {"food": "Peanut sundal + fresh fruit", "weight": "200g", "calories": 320, "protein": 14, "time": "17:00"}, 
      "dinner": {"food": "3 chapatis + peanut butter curry + lentils with bitter gourd", "weight": "420g", "calories": 420, "protein": 18, "time": "20:00"}, 
      "totalCalories": 2510, 
      "totalProtein": 94 
    }, 
    "Thursday": { 
      "earlyMorning": {"food": "Almonds & walnuts", "weight": "42g", "calories": 280, "protein": 8, "time": "07:00"}, 
      "breakfast": {"food": "Ragi dosa + peanut chutney + banana", "weight": "420g", "calories": 516, "protein": 14, "time": "08:00"}, 
      "midMorning": {"food": "Banana + roasted peanuts + curd", "weight": "200g", "calories": 300, "protein": 10, "time": "10:30"}, 
      "lunch": {"food": "Rice + rasam + moong dal + spinach poriyal + curd", "weight": "910g", "calories": 826, "protein": 44, "time": "14:00"}, 
      "evening": {"food": "Buttermilk + mixed seeds", "weight": "200g", "calories": 260, "protein": 10, "time": "17:00"}, 
      "dinner": {"food": "Rice + dal + buttermilk with bitter gourd", "weight": "840g", "calories": 580, "protein": 28, "time": "20:00"}, 
      "totalCalories": 2762, 
      "totalProtein": 114 
    }, 
    "Friday": { 
      "earlyMorning": {"food": "Almonds & walnuts", "weight": "42g", "calories": 280, "protein": 8, "time": "07:00"}, 
      "breakfast": {"food": "Vegetable upma + chutney + banana", "weight": "420g", "calories": 447, "protein": 10, "time": "08:00"}, 
      "midMorning": {"food": "Banana + roasted peanuts + curd", "weight": "200g", "calories": 300, "protein": 10, "time": "10:30"}, 
      "lunch": {"food": "Rice + rasam + toor dal + spinach poriyal + buttermilk", "weight": "910g", "calories": 798, "protein": 38, "time": "14:00"}, 
      "evening": {"food": "Poha with peas + cashews", "weight": "280g", "calories": 406, "protein": 12, "time": "17:00"}, 
      "dinner": {"food": "Brown rice + vegetable kurma + buttermilk", "weight": "770g", "calories": 490, "protein": 24, "time": "20:00"}, 
      "totalCalories": 2715, 
      "totalProtein": 102 
    }, 
    "Saturday": { 
      "earlyMorning": {"food": "Almonds & walnuts", "weight": "42g", "calories": 280, "protein": 8, "time": "07:00"}, 
      "breakfast": {"food": "Rava idli + sambar + coconut chutney", "weight": "420g", "calories": 490, "protein": 17, "time": "08:00"}, 
      "midMorning": {"food": "Banana + roasted peanuts + curd", "weight": "200g", "calories": 300, "protein": 10, "time": "10:30"}, 
      "lunch": {"food": "Brown rice + cooked sambar + vegetable kurma + salad", "weight": "840g", "calories": 854, "protein": 36, "time": "14:00"}, 
      "evening": {"food": "Idli upma + roasted chana", "weight": "280g", "calories": 364, "protein": 12, "time": "17:00"}, 
      "dinner": {"food": "Brown rice + vegetable kurma + buttermilk", "weight": "770g", "calories": 470, "protein": 20, "time": "20:00"}, 
      "totalCalories": 2758, 
      "totalProtein": 103 
    }, 
    "Sunday": { 
      "earlyMorning": {"food": "Almonds & walnuts", "weight": "42g", "calories": 280, "protein": 8, "time": "07:00"}, 
      "breakfast": {"food": "Poha with peas + banana + cashews", "weight": "420g", "calories": 530, "protein": 15, "time": "08:00"}, 
      "midMorning": {"food": "Banana + roasted peanuts + curd", "weight": "200g", "calories": 300, "protein": 10, "time": "10:30"}, 
      "lunch": {"food": "Brown rice + black chana curry + mixed vegetable salad", "weight": "840g", "calories": 679, "protein": 42, "time": "14:00"}, 
      "evening": {"food": "Borugula mixture + paneer", "weight": "280g", "calories": 500, "protein": 18, "time": "17:00"}, 
      "dinner": {"food": "Brown rice + black chana curry + salad + curd", "weight": "840g", "calories": 476, "protein": 28, "time": "20:00"}, 
      "totalCalories": 2765, 
      "totalProtein": 121 
    } 
  },
  "workoutPlan": {
    "Monday": {
      "name": "Chest & Triceps Day",
      "exercises": [
        {"name": "Push-ups", "sets": 3, "reps": "10-15", "rest": "60s", "instructions": "1. Start in plank position with hands slightly wider than shoulders\n2. Keep your body in straight line from head to heels\n3. Lower your chest until it nearly touches the floor\n4. Push back up to starting position\n5. Keep core engaged throughout movement\n\nModification: Do on knees if regular push-ups are too difficult"},
        {"name": "Pike Push-ups", "sets": 3, "reps": "8-12", "rest": "60s", "instructions": "1. Start in downward dog position (hands and feet on floor, hips high)\n2. Place hands shoulder-width apart on floor\n3. Walk feet closer to hands to create inverted V shape\n4. Lower your head toward the floor between your hands\n5. Push back up to starting position\n6. Focus on shoulders and upper chest\n\nTargets: Shoulders, upper chest, triceps"},
        {"name": "Tricep Dips", "sets": 3, "reps": "8-12", "rest": "60s", "instructions": "1. Sit on edge of sturdy chair or couch\n2. Place hands beside your hips, gripping the edge\n3. Slide your butt off the seat, supporting weight with arms\n4. Lower your body by bending elbows to 90 degrees\n5. Push back up to starting position\n6. Keep your back close to the chair\n\nModification: Bend knees and place feet flat on floor for easier version"},
        {"name": "Wall Push-ups", "sets": 2, "reps": "15-20", "rest": "45s", "instructions": "1. Stand arm's length from a wall\n2. Place palms flat against wall at shoulder height\n3. Lean forward slightly, keeping body straight\n4. Push against wall and return to starting position\n5. Keep feet planted throughout movement\n\nBeginner-friendly exercise to build chest strength"},
        {"name": "Plank", "sets": 3, "reps": "30-45s", "rest": "60s", "instructions": "1. Start in push-up position\n2. Lower down to forearms, keeping elbows under shoulders\n3. Keep body in straight line from head to heels\n4. Engage core muscles and hold position\n5. Breathe normally, don't hold breath\n6. Keep hips level, don't let them sag or rise\n\nBuilds core strength and stability"}
      ]
    },
    "Tuesday": {
      "name": "Back & Biceps Day",
      "exercises": [
        {"name": "Superman", "sets": 3, "reps": "12-15", "rest": "60s", "instructions": "1. Lie face down on floor with arms extended overhead\n2. Keep legs straight and together\n3. Simultaneously lift chest, arms, and legs off floor\n4. Hold for 2-3 seconds at the top\n5. Lower back down with control\n6. Keep neck neutral, don't crane it up\n\nStrengthens entire back chain and glutes"},
        {"name": "Reverse Plank", "sets": 3, "reps": "20-30s", "rest": "60s", "instructions": "1. Sit with legs extended, hands behind you on floor\n2. Lift hips up creating straight line from heels to shoulders\n3. Keep arms straight and supporting your weight\n4. Hold position while keeping body aligned\n5. Squeeze glutes and engage core\n6. Keep shoulders over wrists\n\nTargets: Posterior chain, shoulders, core"},
        {"name": "Door Pull-ups", "sets": 3, "reps": "5-10", "rest": "90s", "instructions": "1. Open door and place towel over top edge\n2. Hold towel ends with both hands\n3. Lean back with feet planted, arms extended\n4. Pull yourself up toward the door\n5. Lower back down with control\n6. Keep core engaged throughout\n\nAlternative: Use resistance band anchored to door\nTargets: Back muscles, biceps"},
        {"name": "Arm Circles", "sets": 2, "reps": "15 each way", "rest": "30s", "instructions": "1. Stand with arms extended out to sides\n2. Make small circles forward for 15 reps\n3. Reverse direction for 15 reps backward\n4. Progress to larger circles\n5. Keep arms parallel to floor\n6. Control the movement, don't swing\n\nWarms up shoulders and improves mobility"},
        {"name": "Wall Sits", "sets": 3, "reps": "30-45s", "rest": "60s", "instructions": "1. Stand with back against wall\n2. Walk feet out about 2 feet from wall\n3. Slide down until thighs are parallel to floor\n4. Keep knees at 90-degree angle\n5. Hold position with back flat against wall\n6. Keep weight on your heels\n\nBuilds leg strength and endurance"}
      ]
    },
    "Wednesday": {
      "name": "Legs & Glutes Day",
      "exercises": [
        {"name": "Bodyweight Squats", "sets": 3, "reps": "15-20", "rest": "60s", "instructions": "1. Stand with feet shoulder-width apart\n2. Keep chest up and core engaged\n3. Lower down as if sitting back into a chair\n4. Go down until thighs are parallel to floor\n5. Push through heels to return to start\n6. Keep knees in line with toes\n\nTargets: Quadriceps, glutes, hamstrings"},
        {"name": "Lunges", "sets": 3, "reps": "12 each leg", "rest": "60s", "instructions": "1. Stand tall with feet hip-width apart\n2. Step forward with right leg into lunge position\n3. Lower hips until both knees are at 90 degrees\n4. Keep front knee over ankle, not pushed out past toes\n5. Push through front heel to return to start\n6. Repeat on other leg\n\nTargets: Quadriceps, glutes, hamstrings, calves"},
        {"name": "Glute Bridges", "sets": 3, "reps": "15-20", "rest": "60s", "instructions": "1. Lie on back with knees bent, feet flat on floor\n2. Place arms at sides for stability\n3. Squeeze glutes and lift hips up\n4. Create straight line from knees to shoulders\n5. Hold for 1-2 seconds at top\n6. Lower back down with control\n\nTargets: Glutes, hamstrings, core"},
        {"name": "Calf Raises", "sets": 3, "reps": "20-25", "rest": "45s", "instructions": "1. Stand tall with feet hip-width apart\n2. Place hands on wall or chair for balance\n3. Rise up onto toes as high as possible\n4. Hold briefly at the top\n5. Lower back down slowly and controlled\n6. Keep core engaged throughout\n\nTargets: Calf muscles (gastrocnemius, soleus)"},
        {"name": "Single Leg Stands", "sets": 2, "reps": "30s each leg", "rest": "60s", "instructions": "1. Stand on one leg with slight bend in knee\n2. Lift other leg off ground slightly\n3. Hold position while maintaining balance\n4. Keep core engaged and hips level\n5. Use wall for support if needed\n6. Switch legs and repeat\n\nImproves: Balance, stability, ankle strength"}
      ]
    },
    "Thursday": {
      "name": "Shoulders & Core Day",
      "exercises": [
        {"name": "Arm Raises", "sets": 3, "reps": "12-15", "rest": "60s", "instructions": "1. Stand with feet shoulder-width apart\n2. Keep arms straight at your sides\n3. Raise both arms out to sides to shoulder height\n4. Hold briefly then lower with control\n5. Keep core engaged and avoid swinging\n6. Control the tempo, don't rush\n\nTargets: Shoulder muscles (deltoids)"},
        {"name": "Shoulder Shrugs", "sets": 3, "reps": "15-20", "rest": "45s", "instructions": "1. Stand tall with arms at your sides\n2. Lift shoulders straight up toward ears\n3. Hold for 1-2 seconds at the top\n4. Lower shoulders back down slowly\n5. Keep arms relaxed throughout movement\n6. Focus on squeezing shoulder blades\n\nTargets: Trapezius muscles, neck tension relief"},
        {"name": "Plank", "sets": 3, "reps": "30-60s", "rest": "60s", "instructions": "1. Start in push-up position\n2. Lower down to forearms, elbows under shoulders\n3. Keep body in straight line from head to heels\n4. Engage core muscles and hold position\n5. Breathe normally, don't hold breath\n6. Keep hips level, avoid sagging or rising\n\nBuilds: Core strength, stability, endurance"},
        {"name": "Russian Twists", "sets": 3, "reps": "15 each side", "rest": "60s", "instructions": "1. Sit with knees bent, feet lifted slightly off floor\n2. Lean back to create V shape with torso and thighs\n3. Clasp hands together in front of chest\n4. Rotate torso to right, then to left\n5. Keep chest up and core engaged\n6. Control the movement, don't rush\n\nTargets: Obliques, core rotational strength"},
        {"name": "Mountain Climbers", "sets": 3, "reps": "10 each leg", "rest": "60s", "instructions": "1. Start in push-up position\n2. Keep hands firmly planted on floor\n3. Bring right knee toward chest\n4. Quickly switch legs, bringing left knee to chest\n5. Continue alternating legs at steady pace\n6. Keep core tight and hips level\n\nTargets: Core, shoulders, cardiovascular fitness"}
      ]
    },
    "Friday": {
      "name": "Full Body Circuit",
      "exercises": [
        {"name": "Burpees", "sets": 3, "reps": "5-8", "rest": "90s", "instructions": "1. Start standing with feet shoulder-width apart\n2. Squat down and place hands on floor\n3. Jump feet back into plank position\n4. Do a push-up (optional for beginners)\n5. Jump feet back toward hands\n6. Explode up with arms overhead\n\nFull body exercise combining strength and cardio"},
        {"name": "Jump Squats", "sets": 3, "reps": "10-12", "rest": "60s", "instructions": "1. Stand with feet shoulder-width apart\n2. Perform regular squat down\n3. Explode up from bottom position\n4. Jump as high as possible\n5. Land softly on balls of feet\n6. Immediately go into next squat\n\nTargets: Legs, glutes, explosive power"},
        {"name": "Push-up to T", "sets": 3, "reps": "8-10", "rest": "60s", "instructions": "1. Start in push-up position\n2. Perform one push-up\n3. At the top, rotate to right side\n4. Extend right arm toward ceiling creating T shape\n5. Return to push-up position\n6. Repeat, alternating sides\n\nTargets: Chest, shoulders, core, stability"},
        {"name": "High Knees", "sets": 3, "reps": "30s", "rest": "60s", "instructions": "1. Stand tall with feet hip-width apart\n2. Run in place bringing knees up high\n3. Aim to bring knees to waist level\n4. Pump arms naturally as you run\n5. Stay on balls of feet\n6. Maintain quick, light steps\n\nCardiovascular exercise, leg strength"},
        {"name": "Dead Bug", "sets": 3, "reps": "8 each side", "rest": "60s", "instructions": "1. Lie on back with arms extended toward ceiling\n2. Bring knees up to 90-degree angle\n3. Slowly extend right arm overhead and left leg out\n4. Keep lower back pressed into floor\n5. Return to start position with control\n6. Repeat with opposite arm and leg\n\nTargets: Core stability, coordination"}
      ]
    },
    "Saturday": {
      "name": "Cardio & Flexibility",
      "exercises": [
        {"name": "Jumping Jacks", "sets": 3, "reps": "30s", "rest": "30s", "instructions": "1. Start with feet together, arms at sides\n2. Jump up while spreading legs to shoulder width\n3. Simultaneously raise arms overhead\n4. Jump again to return to starting position\n5. Maintain steady rhythm\n6. Land softly on balls of feet\n\nCardiovascular exercise, full body coordination"},
        {"name": "Step-ups", "sets": 3, "reps": "10 each leg", "rest": "60s", "instructions": "1. Stand in front of sturdy chair or step\n2. Place right foot fully on step\n3. Step up by pressing through right heel\n4. Bring left foot up to meet right\n5. Step back down with control\n6. Repeat, then switch leading leg\n\nTargets: Legs, glutes, balance, functional strength"},
        {"name": "Stretching Routine", "sets": 1, "reps": "10 min", "rest": "0s", "instructions": "Full body stretching sequence:\n1. Neck rolls (30s each direction)\n2. Shoulder rolls (30s)\n3. Arm circles (30s each direction)\n4. Torso twists (1 min)\n5. Hip circles (30s each direction)\n6. Hamstring stretch (1 min each leg)\n7. Calf stretch (1 min each leg)\n8. Quad stretch (1 min each leg)\n9. Hip flexor stretch (1 min each side)\n10. Gentle spinal twist (1 min each side)\n\nImproves flexibility and reduces muscle tension"},
        {"name": "Yoga Flow", "sets": 1, "reps": "15 min", "rest": "0s", "instructions": "Basic yoga sequence:\n1. Mountain Pose (1 min) - Stand tall, breathe deeply\n2. Forward Fold (2 min) - Bend forward, let arms hang\n3. Downward Dog (3 min) - Inverted V shape\n4. Cat-Cow (2 min) - On hands and knees, arch and round back\n5. Child's Pose (2 min) - Sit back on heels, arms extended\n6. Cobra Pose (2 min) - Lie on stomach, lift chest\n7. Legs up the Wall (3 min) - Lie on back, legs up wall\n\nPromotes flexibility, relaxation, and mindfulness"},
        {"name": "Deep Breathing", "sets": 1, "reps": "5 min", "rest": "0s", "instructions": "Relaxation breathing exercise:\n1. Sit or lie in comfortable position\n2. Close eyes and relax entire body\n3. Breathe in slowly through nose for 4 counts\n4. Hold breath for 4 counts\n5. Exhale slowly through mouth for 6 counts\n6. Pause for 2 counts before next breath\n7. Repeat cycle for 5 minutes\n8. Focus on the rhythm and letting go of tension\n\nReduces stress, lowers heart rate, promotes recovery"}
      ]
    },
    "Sunday": {
      "name": "Active Recovery",
      "exercises": [
        {"name": "Light Walking", "sets": 1, "reps": "20-30 min", "rest": "0s", "instructions": "Gentle recovery walk:\n1. Choose comfortable pace, able to hold conversation\n2. Walk outdoors if weather permits\n3. Focus on natural arm swing\n4. Breathe deeply and regularly\n5. Maintain good posture throughout\n6. Listen to your body, adjust pace as needed\n7. Can be done indoors on treadmill or around house\n\nPromotes recovery, improves circulation, mental health"},
        {"name": "Gentle Stretches", "sets": 1, "reps": "10 min", "rest": "0s", "instructions": "Light recovery stretching:\n1. Gentle neck turns and tilts (2 min)\n2. Shoulder blade squeezes (1 min)\n3. Gentle spinal twists seated (2 min)\n4. Hip circles standing (1 min)\n5. Light hamstring stretch (2 min)\n6. Ankle circles and calf stretch (2 min)\n\nAll stretches should feel comfortable, never painful\nHold each stretch for 30-60 seconds"},
        {"name": "Foam Rolling", "sets": 1, "reps": "10 min", "rest": "0s", "instructions": "Self-massage for recovery (use tennis ball if no foam roller):\n1. Calf muscles (2 min each leg)\n2. Hamstrings (2 min)\n3. IT band sides of thighs (1 min each)\n4. Quadriceps (2 min)\n5. Upper back against wall (1 min)\n6. Apply gentle pressure, roll slowly\n7. Breathe deeply and relax into it\n\nHelps reduce muscle soreness and improve flexibility"},
        {"name": "Meditation", "sets": 1, "reps": "10 min", "rest": "0s", "instructions": "Mindfulness meditation:\n1. Sit comfortably with straight spine\n2. Close eyes or soften gaze downward\n3. Focus attention on your breath\n4. Notice inhale and exhale naturally\n5. When mind wanders, gently return to breath\n6. Don't judge thoughts, just observe them\n7. Start with 5 minutes, work up to 10\n8. Use meditation app if helpful\n\nReduces stress, improves focus, supports recovery"},
        {"name": "Mobility Exercises", "sets": 1, "reps": "15 min", "rest": "0s", "instructions": "Joint mobility sequence:\n1. Neck rolls (1 min each direction)\n2. Shoulder rolls and arm circles (2 min)\n3. Hip circles (1 min each direction)\n4. Leg swings front to back (1 min each leg)\n5. Leg swings side to side (1 min each leg)\n6. Ankle circles (1 min each foot)\n7. Gentle torso twists (2 min)\n8. Knee lifts marching in place (2 min)\n9. Gentle arm swings across body (2 min)\n\nImproves range of motion and prepares body for next week"}
      ]
    }
  }
};

// Global state management - FIXED: Better data structure for individual day tracking
let userProgress = {
  dailyIntakeByDate: {}, // Changed from dailyIntake to dailyIntakeByDate for better day-specific tracking
  workoutCompletionByDate: {}, // Changed from workoutCompletion
  exerciseCompletionByDate: {}, // Changed from exerciseCompletion  
  waterIntakeByDate: {}, // Changed from waterIntake
  weightLogsByDate: {}, // Changed from weightLogs
  customMealPlan: null,
  settings: {
    enableMealNotifications: false,
    enableWaterNotifications: false,
    enableWorkoutNotifications: false,
    workoutTime: '18:00',
    waterGoal: 8,
    theme: 'auto'
  }
};

let notificationTimeouts = [];
let charts = {};
let confirmCallback = null;
let currentUser = 'default';

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 NutriTracker - Starting improved app initialization...');
  initializeApp();
});

function initializeApp() {
  console.log('Initializing all features with improved data handling...');

  // Load saved data first
  loadUserProgress();

  // Initialize theme system
  initializeTheme();

  // Setup navigation
  setupNavigation();

  // Setup notification system
  setupNotifications();

  // Load dashboard
  loadDashboard();

  // Setup all event listeners
  setupEventListeners();

  // Initialize analytics with real data only
  initializeAnalytics();

  // Update current date display
  updateCurrentDate();

  // Check notification status
  updateNotificationStatus();

  console.log('✅ Improved app initialized successfully!');
}

// THEME SYSTEM - NEW FEATURE
function initializeTheme() {
  console.log('Initializing theme system...');

  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeSelect = document.getElementById('theme-select');
  const themeIcon = themeToggleBtn?.querySelector('.theme-icon');

  // Load saved theme preference
  const savedTheme = userProgress.settings?.theme || 'auto';

  if (themeSelect) {
    themeSelect.value = savedTheme;
  }

  // Apply theme
  applyTheme(savedTheme);

  // Setup theme toggle button
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  // Setup theme select dropdown
  if (themeSelect) {
    themeSelect.addEventListener('change', function() {
      const newTheme = this.value;
      applyTheme(newTheme);
      userProgress.settings.theme = newTheme;
      saveUserProgress();
    });
  }

  // Listen for system theme changes
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function() {
      if (userProgress.settings?.theme === 'auto') {
        applyTheme('auto');
      }
    });
  }
}

function toggleTheme() {
  const currentTheme = userProgress.settings?.theme || 'auto';
  let newTheme;

  switch (currentTheme) {
    case 'light':
      newTheme = 'dark';
      break;
    case 'dark':
      newTheme = 'light';
      break;
    default:
      // If auto, toggle to opposite of current system preference
      const isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      newTheme = isDarkMode ? 'light' : 'dark';
  }

  applyTheme(newTheme);
  userProgress.settings.theme = newTheme;

  // Update select dropdown if it exists
  const themeSelect = document.getElementById('theme-select');
  if (themeSelect) {
    themeSelect.value = newTheme;
  }

  saveUserProgress();
  showToast(`Theme switched to ${newTheme} mode`, 'success');
}

function applyTheme(theme) {
  const html = document.documentElement;
  const themeIcon = document.querySelector('.theme-icon');

  // Remove existing theme attributes
  html.removeAttribute('data-color-scheme');

  if (theme === 'dark') {
    html.setAttribute('data-color-scheme', 'dark');
    if (themeIcon) themeIcon.textContent = '☀️';
  } else if (theme === 'light') {
    html.setAttribute('data-color-scheme', 'light');
    if (themeIcon) themeIcon.textContent = '🌙';
  } else {
    // Auto theme - follow system preference
    const isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (isDarkMode) {
      html.setAttribute('data-color-scheme', 'dark');
      if (themeIcon) themeIcon.textContent = '☀️';
    } else {
      html.setAttribute('data-color-scheme', 'light');
      if (themeIcon) themeIcon.textContent = '🌙';
    }
  }
}

// NAVIGATION SYSTEM - All 5 tabs
function setupNavigation() {
  console.log('Setting up navigation for all 5 tabs...');
  const navTabs = document.querySelectorAll('.nav-tab');
  const tabContents = document.querySelectorAll('.tab-content');

  navTabs.forEach(tab => {
    tab.addEventListener('click', function(e) {
      e.preventDefault();
      const targetTab = this.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });
}

function switchTab(targetTab) {
  console.log('Switching to tab:', targetTab);

  const navTabs = document.querySelectorAll('.nav-tab');
  const tabContents = document.querySelectorAll('.tab-content');

  // Remove active class from all
  navTabs.forEach(t => t.classList.remove('active'));
  tabContents.forEach(content => content.classList.remove('active'));

  // Add active class to target tab
  const targetNavTab = document.querySelector(`[data-tab="${targetTab}"]`);
  const targetContent = document.getElementById(targetTab);

  if (targetNavTab) targetNavTab.classList.add('active');
  if (targetContent) targetContent.classList.add('active');

  // Load specific tab content
  setTimeout(() => {
    switch(targetTab) {
      case 'dashboard':
        loadDashboard();
        break;
      case 'meals':
        loadMealsTab();
        break;
      case 'workouts':
        loadWorkoutsTab();
        break;
      case 'analytics':
        loadAnalytics();
        break;
      case 'settings':
        loadSettings();
        break;
    }
  }, 100);
}

// UTILITY FUNCTIONS
function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

function getCurrentDayOfWeek() {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[new Date().getDay()];
}

function getCurrentMealPlan() {
  return userProgress.customMealPlan || APP_DATA.mealPlan;
}

function updateElement(id, content) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = content;
  }
}

// DASHBOARD TAB
function loadDashboard() {
  console.log('Loading Dashboard...');
  updateCurrentDate();
  updateDashboardStats();
  loadTodaySummary();
}

function updateCurrentDate() {
  const now = new Date();
  const currentDateEl = document.getElementById('current-date');
  const currentDayEl = document.getElementById('current-day');

  if (currentDateEl) {
    currentDateEl.textContent = now.toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }
  if (currentDayEl) {
    currentDayEl.textContent = now.toLocaleDateString('en-US', { weekday: 'long' });
  }
}

function updateDashboardStats() {
  const today = getTodayDate();
  const currentDay = getCurrentDayOfWeek();
  const dayPlan = getCurrentMealPlan()[currentDay];

  let consumedCalories = 0;
  let consumedProtein = 0;
  let completedMeals = 0;
  const totalMeals = 6;

  // FIXED: Use date-specific data
  if (userProgress.dailyIntakeByDate[today] && dayPlan) {
    Object.entries(userProgress.dailyIntakeByDate[today]).forEach(([meal, completed]) => {
      if (completed && dayPlan[meal]) {
        consumedCalories += dayPlan[meal].calories || 0;
        consumedProtein += dayPlan[meal].protein || 0;
        completedMeals++;
      }
    });
  }

  // FIXED: Use date-specific water data
  const waterConsumed = userProgress.waterIntakeByDate[today] || 0;

  // Update dashboard display
  updateElement('calories-consumed', consumedCalories.toLocaleString());
  updateElement('protein-consumed', `${consumedProtein}g`);
  updateElement('water-consumed', waterConsumed);
  updateElement('meals-completed', `${completedMeals}/${totalMeals}`);
}

function loadTodaySummary() {
  const today = getTodayDate();
  const currentDay = getCurrentDayOfWeek();
  const dayPlan = getCurrentMealPlan()[currentDay];
  const workoutPlan = APP_DATA.workoutPlan[currentDay];
  const summaryEl = document.getElementById('today-summary');

  if (!summaryEl) return;

  // FIXED: Use date-specific workout completion data
  const workoutCompleted = userProgress.workoutCompletionByDate[today]?.[currentDay] || false;
  const mealsCompleted = Object.keys(userProgress.dailyIntakeByDate[today] || {}).filter(
    meal => userProgress.dailyIntakeByDate[today][meal]
  ).length;

  summaryEl.innerHTML = `
    <div class="summary-item">
      <strong>Meals:</strong> ${mealsCompleted}/6 completed
    </div>
    <div class="summary-item">
      <strong>Workout:</strong> ${workoutCompleted ? '✅ Completed' : '⏰ Pending'}
    </div>
    <div class="summary-item">
      <strong>Today:</strong> ${workoutPlan?.name || 'No workout'}
    </div>
    <div class="summary-item">
      <strong>Water:</strong> ${userProgress.waterIntakeByDate[today] || 0}/8 glasses
    </div>
  `;
}

// MEALS TAB
function loadMealsTab() {
  console.log('Loading Meals Tab...');
  loadTodayMeals();
  updateMealSummary();
}

function loadTodayMeals() {
  const currentDay = getCurrentDayOfWeek();
  const dayPlan = getCurrentMealPlan()[currentDay];
  const mealsGrid = document.getElementById('meals-grid');

  if (!mealsGrid || !dayPlan) return;

  const today = getTodayDate();
  const mealTimes = ['earlyMorning', 'breakfast', 'midMorning', 'lunch', 'evening', 'dinner'];
  const mealNames = {
    'earlyMorning': 'Early Morning',
    'breakfast': 'Breakfast', 
    'midMorning': 'Mid Morning',
    'lunch': 'Lunch',
    'evening': 'Evening Snack',
    'dinner': 'Dinner'
  };

  mealsGrid.innerHTML = mealTimes.map(mealTime => {
    const meal = dayPlan[mealTime];
    if (!meal) return '';

    // FIXED: Use date-specific meal completion data
    const isCompleted = userProgress.dailyIntakeByDate[today]?.[mealTime] || false;

    return `
      <div class="meal-card ${isCompleted ? 'completed' : ''}">
        <div class="meal-header">
          <div>
            <div class="meal-time">${meal.time}</div>
            <div class="meal-name">${mealNames[mealTime]}</div>
          </div>
          <div class="meal-checkbox">
            <input type="checkbox" ${isCompleted ? 'checked' : ''} 
                   onchange="toggleMeal('${mealTime}')" 
                   id="meal-${mealTime}">
            <label for="meal-${mealTime}">Done</label>
          </div>
        </div>
        <div class="meal-food">${meal.food}</div>
        <div class="meal-details">
          <span>Weight: ${meal.weight}</span>
          <span>Calories: ${meal.calories}</span>
          <span>Protein: ${meal.protein}g</span>
        </div>
      </div>
    `;
  }).join('');
}

// FIXED: Meal toggle function to only save data for specific date
function toggleMeal(mealTime) {
  const today = getTodayDate();

  // Initialize daily intake for today if it doesn't exist
  if (!userProgress.dailyIntakeByDate[today]) {
    userProgress.dailyIntakeByDate[today] = {};
  }

  // Toggle only the specific meal for today
  const checkbox = document.getElementById(`meal-${mealTime}`);
  if (checkbox) {
    userProgress.dailyIntakeByDate[today][mealTime] = checkbox.checked;

    // Update UI
    const mealCard = checkbox.closest('.meal-card');
    if (mealCard) {
      mealCard.classList.toggle('completed', checkbox.checked);
    }

    // Save data and update displays
    saveUserProgress();
    updateDashboardStats();
    updateMealSummary();

    showToast(
      `Meal ${checkbox.checked ? 'completed' : 'unchecked'}!`, 
      checkbox.checked ? 'success' : 'info'
    );
  }
}

function updateMealSummary() {
  const today = getTodayDate();
  const currentDay = getCurrentDayOfWeek();
  const dayPlan = getCurrentMealPlan()[currentDay];

  if (!dayPlan) return;

  let totalCalories = 0;
  let totalProtein = 0;
  let completedMeals = 0;

  // FIXED: Use date-specific data for summary
  if (userProgress.dailyIntakeByDate[today]) {
    Object.entries(userProgress.dailyIntakeByDate[today]).forEach(([meal, completed]) => {
      if (completed && dayPlan[meal]) {
        totalCalories += dayPlan[meal].calories || 0;
        totalProtein += dayPlan[meal].protein || 0;
        completedMeals++;
      }
    });
  }

  updateElement('total-calories', totalCalories.toLocaleString());
  updateElement('total-protein', `${totalProtein}g`);
  updateElement('completed-meals', `${completedMeals}/6`);
}

// WORKOUTS TAB
function loadWorkoutsTab() {
  console.log('Loading Workouts Tab...');
  loadTodayWorkout();
  updateWorkoutProgress();
}

function loadTodayWorkout() {
  const currentDay = getCurrentDayOfWeek();
  const workoutPlan = APP_DATA.workoutPlan[currentDay];
  const workoutPlanEl = document.getElementById('workout-plan');

  if (!workoutPlanEl || !workoutPlan) return;

  const today = getTodayDate();
  // FIXED: Use date-specific workout completion data
  const isWorkoutCompleted = userProgress.workoutCompletionByDate[today]?.[currentDay] || false;

  workoutPlanEl.innerHTML = `
    <div class="workout-plan-card">
      <div class="workout-header">
        <h3 class="workout-name">${workoutPlan.name}</h3>
        <div class="workout-status ${isWorkoutCompleted ? 'completed' : 'pending'}">
          ${isWorkoutCompleted ? '✅ Completed' : '⏰ Pending'}
        </div>
      </div>

      <div class="exercises-grid">
        ${workoutPlan.exercises.map((exercise, index) => {
          // FIXED: Use date-specific exercise completion data
          const isExerciseCompleted = userProgress.exerciseCompletionByDate[today]?.[currentDay]?.[index] || false;

          return `
            <div class="exercise-card ${isExerciseCompleted ? 'completed' : ''}">
              <div class="exercise-header">
                <h4 class="exercise-name">${exercise.name}</h4>
                <div class="exercise-checkbox">
                  <input type="checkbox" ${isExerciseCompleted ? 'checked' : ''} 
                         onchange="toggleExercise(${index})"
                         id="exercise-${index}">
                  <label for="exercise-${index}">Done</label>
                </div>
              </div>
              <div class="exercise-details">
                ${exercise.sets} sets × ${exercise.reps} reps | Rest: ${exercise.rest}
              </div>
              <div class="exercise-instructions">${exercise.instructions}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

// FIXED: Exercise toggle function for date-specific tracking
function toggleExercise(exerciseIndex) {
  const today = getTodayDate();
  const currentDay = getCurrentDayOfWeek();

  // Initialize exercise completion data structure
  if (!userProgress.exerciseCompletionByDate[today]) {
    userProgress.exerciseCompletionByDate[today] = {};
  }
  if (!userProgress.exerciseCompletionByDate[today][currentDay]) {
    userProgress.exerciseCompletionByDate[today][currentDay] = {};
  }

  // Toggle exercise completion
  const checkbox = document.getElementById(`exercise-${exerciseIndex}`);
  if (checkbox) {
    userProgress.exerciseCompletionByDate[today][currentDay][exerciseIndex] = checkbox.checked;

    // Update exercise card UI
    const exerciseCard = checkbox.closest('.exercise-card');
    if (exerciseCard) {
      exerciseCard.classList.toggle('completed', checkbox.checked);
    }

    // Check if all exercises are completed for workout completion
    const workoutPlan = APP_DATA.workoutPlan[currentDay];
    const completedExercises = Object.keys(userProgress.exerciseCompletionByDate[today][currentDay] || {})
      .filter(index => userProgress.exerciseCompletionByDate[today][currentDay][index]).length;

    const allExercisesCompleted = completedExercises === workoutPlan.exercises.length;

    // Update workout completion status
    if (!userProgress.workoutCompletionByDate[today]) {
      userProgress.workoutCompletionByDate[today] = {};
    }
    userProgress.workoutCompletionByDate[today][currentDay] = allExercisesCompleted;

    // Update workout status display
    const workoutStatus = document.querySelector('.workout-status');
    if (workoutStatus) {
      workoutStatus.className = `workout-status ${allExercisesCompleted ? 'completed' : 'pending'}`;
      workoutStatus.textContent = allExercisesCompleted ? '✅ Completed' : '⏰ Pending';
    }

    saveUserProgress();
    updateWorkoutProgress();
    updateDashboardStats();

    showToast(
      `Exercise ${checkbox.checked ? 'completed' : 'unchecked'}!`,
      checkbox.checked ? 'success' : 'info'  
    );
  }
}

function updateWorkoutProgress() {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const today = getTodayDate();

  days.forEach(day => {
    const statusEl = document.getElementById(`${day.toLowerCase()}-status`);
    if (statusEl) {
      // FIXED: Use date-specific workout completion data
      const isCompleted = userProgress.workoutCompletionByDate[today]?.[day] || false;
      statusEl.textContent = isCompleted ? '✅' : '○';

      const dayProgress = statusEl.closest('.day-progress');
      if (dayProgress) {
        dayProgress.classList.toggle('completed', isCompleted);
      }
    }
  });
}

// ANALYTICS TAB - FIXED: Only use real logged data, no synthetic data
function loadAnalytics() {
  console.log('Loading Analytics with REAL data only...');
  const period = document.getElementById('time-period')?.value || 30;

  setTimeout(() => {
    createCaloriesChart(period);
    createWaterChart(period);
    createWorkoutChart(period);
    createWeightChart(period);
    updateSummaryStats(period);
  }, 100);
}

function initializeAnalytics() {
  console.log('Initializing analytics with real data only...');
  // No synthetic data generation - charts will show actual logged data only
}

// FIXED: Analytics functions to use only real logged data
function createCaloriesChart(days) {
  const ctx = document.getElementById('calories-chart');
  if (!ctx) return;

  if (charts.calories) {
    charts.calories.destroy();
  }

  // Get real calorie data from logged meals
  const dates = getDateRange(days);
  const calorieData = dates.map(date => {
    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
    const dayPlan = getCurrentMealPlan()[dayOfWeek];
    let totalCalories = 0;

    if (userProgress.dailyIntakeByDate[date] && dayPlan) {
      Object.entries(userProgress.dailyIntakeByDate[date]).forEach(([meal, completed]) => {
        if (completed && dayPlan[meal]) {
          totalCalories += dayPlan[meal].calories || 0;
        }
      });
    }

    return totalCalories; // Will be 0 if no meals were logged
  });

  charts.calories = new Chart(ctx, {
    type: 'line',
    data: {
      labels: dates.map(date => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
      datasets: [{
        label: 'Calories Consumed',
        data: calorieData,
        borderColor: 'rgb(51, 184, 198)',
        backgroundColor: 'rgba(51, 184, 198, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 3000
        }
      }
    }
  });
}

function createWaterChart(days) {
  const ctx = document.getElementById('water-chart');
  if (!ctx) return;

  if (charts.water) {
    charts.water.destroy();
  }

  // Get real water data from logs
  const dates = getDateRange(days);
  const waterData = dates.map(date => {
    return userProgress.waterIntakeByDate[date] || 0; // Will be 0 if no water was logged
  });

  charts.water = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: dates.map(date => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
      datasets: [{
        label: 'Water Glasses',
        data: waterData,
        backgroundColor: 'rgba(51, 184, 198, 0.8)',
        borderColor: 'rgb(51, 184, 198)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 12
        }
      }
    }
  });
}

function createWorkoutChart(days) {
  const ctx = document.getElementById('workout-chart');
  if (!ctx) return;

  if (charts.workout) {
    charts.workout.destroy();
  }

  // Get real workout completion data
  const dates = getDateRange(days);
  const workoutData = dates.map(date => {
    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
    const isCompleted = userProgress.workoutCompletionByDate[date]?.[dayOfWeek] || false;
    return isCompleted ? 1 : 0; // 1 for completed, 0 for not completed
  });

  charts.workout = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: dates.map(date => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
      datasets: [{
        label: 'Workout Completed',
        data: workoutData,
        backgroundColor: workoutData.map(val => val ? 'rgba(34, 197, 94, 0.8)' : 'rgba(156, 163, 175, 0.3)'),
        borderColor: workoutData.map(val => val ? 'rgb(34, 197, 94)' : 'rgb(156, 163, 175)'),
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 1,
          ticks: {
            callback: function(value) {
              return value === 1 ? 'Done' : 'Pending';
            }
          }
        }
      }
    }
  });
}

function createWeightChart(days) {
  const ctx = document.getElementById('weight-chart');
  if (!ctx) return;

  if (charts.weight) {
    charts.weight.destroy();
  }

  // Get real weight data from logs
  const dates = getDateRange(days);
  const weightEntries = [];

  dates.forEach(date => {
    if (userProgress.weightLogsByDate[date]) {
      weightEntries.push({
        date: date,
        weight: userProgress.weightLogsByDate[date]
      });
    }
  });

  // If no weight data, show empty chart
  const weightData = weightEntries.length > 0 ? weightEntries.map(entry => entry.weight) : [0];
  const weightLabels = weightEntries.length > 0 ? 
    weightEntries.map(entry => new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })) : 
    ['No Data'];

  charts.weight = new Chart(ctx, {
    type: 'line',
    data: {
      labels: weightLabels,
      datasets: [{
        label: 'Weight (kg)',
        data: weightData,
        borderColor: 'rgb(168, 85, 247)',
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: false
        }
      }
    }
  });
}

// FIXED: Summary stats using only real data
function updateSummaryStats(days) {
  const dates = getDateRange(days);

  // Calculate averages from real data only
  let totalCalories = 0;
  let totalWater = 0;
  let totalWorkouts = 0;
  let daysWithData = 0;
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;

  dates.forEach(date => {
    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
    const dayPlan = getCurrentMealPlan()[dayOfWeek];

    // Calculate calories from logged meals
    let dayCalories = 0;
    if (userProgress.dailyIntakeByDate[date] && dayPlan) {
      Object.entries(userProgress.dailyIntakeByDate[date]).forEach(([meal, completed]) => {
        if (completed && dayPlan[meal]) {
          dayCalories += dayPlan[meal].calories || 0;
        }
      });
      if (dayCalories > 0) daysWithData++;
    }
    totalCalories += dayCalories;

    // Water from logs
    const dayWater = userProgress.waterIntakeByDate[date] || 0;
    totalWater += dayWater;

    // Workout completion
    const workoutCompleted = userProgress.workoutCompletionByDate[date]?.[dayOfWeek] || false;
    if (workoutCompleted) {
      totalWorkouts++;
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 0;
    }
  });

  // Current streak is the temp streak if it continues to today
  currentStreak = tempStreak;

  // Update display with real averages (avoid division by zero)
  updateElement('avg-calories', daysWithData > 0 ? Math.round(totalCalories / daysWithData).toLocaleString() : '0');
  updateElement('avg-water', dates.length > 0 ? Math.round(totalWater / dates.length) : '0');
  updateElement('workout-streak', longestStreak);
  updateElement('total-workouts', totalWorkouts);
}

function getDateRange(days) {
  const dates = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }

  return dates;
}

// SETTINGS TAB
function loadSettings() {
  console.log('Loading Settings...');

  // Load current settings
  const settings = userProgress.settings || {};

  // Update form with current values
  const mealNotif = document.getElementById('enable-meal-notifications');
  const waterNotif = document.getElementById('enable-water-notifications');
  const workoutNotif = document.getElementById('enable-workout-notifications');
  const workoutTime = document.getElementById('workout-time');
  const waterGoal = document.getElementById('water-goal');
  const themeSelect = document.getElementById('theme-select');

  if (mealNotif) mealNotif.checked = settings.enableMealNotifications || false;
  if (waterNotif) waterNotif.checked = settings.enableWaterNotifications || false;
  if (workoutNotif) workoutNotif.checked = settings.enableWorkoutNotifications || false;
  if (workoutTime) workoutTime.value = settings.workoutTime || '18:00';
  if (waterGoal) waterGoal.value = settings.waterGoal || 8;
  if (themeSelect) themeSelect.value = settings.theme || 'auto';
}

function saveSettings() {
  const settings = {
    enableMealNotifications: document.getElementById('enable-meal-notifications')?.checked || false,
    enableWaterNotifications: document.getElementById('enable-water-notifications')?.checked || false,
    enableWorkoutNotifications: document.getElementById('enable-workout-notifications')?.checked || false,
    workoutTime: document.getElementById('workout-time')?.value || '18:00',
    waterGoal: parseInt(document.getElementById('water-goal')?.value || 8),
    theme: document.getElementById('theme-select')?.value || 'auto'
  };

  userProgress.settings = settings;
  saveUserProgress();

  // Apply theme if changed
  applyTheme(settings.theme);

  setupNotifications(); // Reinitialize notifications with new settings
  showToast('Settings saved successfully!', 'success');
}

// MEAL EDITOR FUNCTIONS
function showMealEditor() {
  document.getElementById('meal-editor').classList.remove('hidden');
  loadMealEditor();
}

function closeMealEditor() {
  document.getElementById('meal-editor').classList.add('hidden');
}

function loadMealEditor() {
  const day = document.getElementById('edit-day')?.value || 'Monday';
  const customPlan = userProgress.customMealPlan || JSON.parse(JSON.stringify(APP_DATA.mealPlan));
  const dayPlan = customPlan[day];
  const editorContent = document.getElementById('meal-editor-content');

  if (!editorContent || !dayPlan) return;

  const mealTimes = ['earlyMorning', 'breakfast', 'midMorning', 'lunch', 'evening', 'dinner'];
  const mealNames = {
    'earlyMorning': 'Early Morning',
    'breakfast': 'Breakfast',
    'midMorning': 'Mid Morning', 
    'lunch': 'Lunch',
    'evening': 'Evening Snack',
    'dinner': 'Dinner'
  };

  editorContent.innerHTML = mealTimes.map(mealTime => {
    const meal = dayPlan[mealTime] || {};
    return `
      <div class="meal-slot">
        <h4>${mealNames[mealTime]}</h4>
        <div class="editor-form">
          <div>
            <label class="form-label">Food</label>
            <input type="text" class="form-control" data-meal="${mealTime}" data-field="food" 
                   value="${meal.food || ''}" placeholder="Enter food items">
          </div>
          <div>
            <label class="form-label">Weight</label>
            <input type="text" class="form-control" data-meal="${mealTime}" data-field="weight" 
                   value="${meal.weight || ''}" placeholder="e.g., 200g">
          </div>
          <div>
            <label class="form-label">Calories</label>
            <input type="number" class="form-control" data-meal="${mealTime}" data-field="calories" 
                   value="${meal.calories || ''}" placeholder="0">
          </div>
          <div>
            <label class="form-label">Protein (g)</label>
            <input type="number" class="form-control" data-meal="${mealTime}" data-field="protein" 
                   value="${meal.protein || ''}" placeholder="0">
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function saveMealPlan() {
  const day = document.getElementById('edit-day')?.value || 'Monday';
  const customPlan = userProgress.customMealPlan || JSON.parse(JSON.stringify(APP_DATA.mealPlan));

  const inputs = document.querySelectorAll('#meal-editor-content input');
  inputs.forEach(input => {
    const meal = input.dataset.meal;
    const field = input.dataset.field;
    let value = input.value;

    if (field === 'calories' || field === 'protein') {
      value = parseInt(value) || 0;
    }

    if (!customPlan[day][meal]) {
      customPlan[day][meal] = {};
    }
    customPlan[day][meal][field] = value;
  });

  // Calculate totals
  const dayPlan = customPlan[day];
  let totalCalories = 0;
  let totalProtein = 0;

  Object.values(dayPlan).forEach(meal => {
    if (meal.calories) totalCalories += meal.calories;
    if (meal.protein) totalProtein += meal.protein;
  });

  dayPlan.totalCalories = totalCalories;
  dayPlan.totalProtein = totalProtein;

  userProgress.customMealPlan = customPlan;
  saveUserProgress();

  showToast('Meal plan saved successfully!', 'success');
  closeMealEditor();

  // Reload meals if we're on meals tab
  if (document.getElementById('meals').classList.contains('active')) {
    loadMealsTab();
  }
}

function resetMealPlan() {
  if (confirm('Are you sure you want to reset meal plan to default?')) {
    userProgress.customMealPlan = null;
    saveUserProgress();
    showToast('Meal plan reset to default!', 'success');
    closeMealEditor();
    if (document.getElementById('meals').classList.contains('active')) {
      loadMealsTab();
    }
  }
}

// QUICK ACTION FUNCTIONS
function logWater() {
  const today = getTodayDate();

  if (!userProgress.waterIntakeByDate[today]) {
    userProgress.waterIntakeByDate[today] = 0;
  }

  userProgress.waterIntakeByDate[today]++;
  saveUserProgress();
  updateDashboardStats();

  showToast(`Water logged! Total: ${userProgress.waterIntakeByDate[today]} glasses`, 'success');
}

function logWeight() {
  const weight = prompt('Enter your weight (kg):');
  if (weight && !isNaN(weight)) {
    const today = getTodayDate();
    userProgress.weightLogsByDate[today] = parseFloat(weight);
    saveUserProgress();
    showToast(`Weight logged: ${weight} kg`, 'success');
  }
}

// DATA MANAGEMENT - FIXED: Better data persistence
function saveUserProgress() {
  try {
    localStorage.setItem('nutritracker-progress', JSON.stringify(userProgress));
    console.log('User progress saved successfully');
  } catch (error) {
    console.error('Error saving user progress:', error);
    showToast('Error saving data', 'error');
  }
}

function loadUserProgress() {
  try {
    const saved = localStorage.getItem('nutritracker-progress');
    if (saved) {
      const loadedData = JSON.parse(saved);
      // Merge with default structure to ensure all properties exist
      userProgress = {
        dailyIntakeByDate: loadedData.dailyIntakeByDate || {},
        workoutCompletionByDate: loadedData.workoutCompletionByDate || {},
        exerciseCompletionByDate: loadedData.exerciseCompletionByDate || {},
        waterIntakeByDate: loadedData.waterIntakeByDate || {},
        weightLogsByDate: loadedData.weightLogsByDate || {},
        customMealPlan: loadedData.customMealPlan || null,
        settings: {
          enableMealNotifications: false,
          enableWaterNotifications: false,
          enableWorkoutNotifications: false,
          workoutTime: '18:00',
          waterGoal: 8,
          theme: 'auto',
          ...loadedData.settings
        }
      };
      console.log('User progress loaded successfully');
    }
  } catch (error) {
    console.error('Error loading user progress:', error);
    showToast('Error loading saved data', 'error');
  }
}

function exportData() {
  const dataStr = JSON.stringify(userProgress, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

  const exportFileDefaultName = `nutritracker-data-${getTodayDate()}.json`;

  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();

  showToast('Data exported successfully!', 'success');
}

function showResetModal() {
  document.getElementById('reset-modal').classList.remove('hidden');
}

function hideResetModal() {
  document.getElementById('reset-modal').classList.add('hidden');
}

function confirmReset() {
  userProgress = {
    dailyIntakeByDate: {},
    workoutCompletionByDate: {},
    exerciseCompletionByDate: {},
    waterIntakeByDate: {},
    weightLogsByDate: {},
    customMealPlan: null,
    settings: {
      enableMealNotifications: false,
      enableWaterNotifications: false,
      enableWorkoutNotifications: false, 
      workoutTime: '18:00',
      waterGoal: 8,
      theme: 'auto'
    }
  };

  saveUserProgress();
  hideResetModal();
  location.reload(); // Reload to refresh all displays
}

// NOTIFICATION SYSTEM
function setupNotifications() {
  console.log('Setting up notifications...');

  if ('Notification' in window) {
    if (Notification.permission === 'default') {
      updateNotificationStatus();
    } else {
      scheduleNotifications();
    }
  }
}

function requestNotificationPermission() {
  if ('Notification' in window) {
    Notification.requestPermission().then(permission => {
      updateNotificationStatus();
      if (permission === 'granted') {
        scheduleNotifications();
        showToast('Notifications enabled!', 'success');
      }
    });
  }
}

function updateNotificationStatus() {
  const banner = document.getElementById('notification-banner');
  const status = document.getElementById('notification-status');

  if (!banner || !status) return;

  if ('Notification' in window) {
    const permission = Notification.permission;

    switch (permission) {
      case 'granted':
        status.textContent = 'Enabled ✅';
        banner.classList.add('hidden');
        break;
      case 'denied':
        status.textContent = 'Blocked ❌';
        banner.classList.remove('hidden');
        break;
      default:
        status.textContent = 'Click to enable';
        banner.classList.remove('hidden');
    }
  } else {
    status.textContent = 'Not supported';
    banner.classList.remove('hidden');
  }
}

function scheduleNotifications() {
  // Clear existing timeouts
  notificationTimeouts.forEach(timeout => clearTimeout(timeout));
  notificationTimeouts = [];

  const settings = userProgress.settings || {};

  if (settings.enableWaterNotifications) {
    scheduleWaterReminders();
  }

  if (settings.enableWorkoutNotifications) {
    scheduleWorkoutReminder(settings.workoutTime);
  }

  if (settings.enableMealNotifications) {
    scheduleMealReminders();
  }
}

function scheduleWaterReminders() {
  // Schedule water reminders every 2 hours during awake hours (8 AM - 10 PM)
  const now = new Date();
  const reminderTimes = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'];

  reminderTimes.forEach(time => {
    const [hours, minutes] = time.split(':');
    const reminderTime = new Date();
    reminderTime.setHours(hours, minutes, 0, 0);

    if (reminderTime > now) {
      const timeout = setTimeout(() => {
        if (Notification.permission === 'granted') {
          new Notification('💧 Hydration Reminder', {
            body: 'Time to drink some water! Stay hydrated.',
            icon: '/icon-192.png'
          });
        }
      }, reminderTime - now);

      notificationTimeouts.push(timeout);
    }
  });
}

function scheduleWorkoutReminder(workoutTime) {
  const [hours, minutes] = workoutTime.split(':');
  const reminderTime = new Date();
  reminderTime.setHours(hours, minutes, 0, 0);

  const now = new Date();
  if (reminderTime > now) {
    const timeout = setTimeout(() => {
      if (Notification.permission === 'granted') {
        const currentDay = getCurrentDayOfWeek();
        const workoutPlan = APP_DATA.workoutPlan[currentDay];

        new Notification('💪 Workout Time!', {
          body: `Time for today's workout: ${workoutPlan?.name || 'Exercise'}`,
          icon: '/icon-192.png'
        });
      }
    }, reminderTime - now);

    notificationTimeouts.push(timeout);
  }
}

function scheduleMealReminders() {
  const currentDay = getCurrentDayOfWeek();
  const dayPlan = getCurrentMealPlan()[currentDay];

  if (!dayPlan) return;

  const mealTimes = ['earlyMorning', 'breakfast', 'midMorning', 'lunch', 'evening', 'dinner'];

  mealTimes.forEach(mealTime => {
    const meal = dayPlan[mealTime];
    if (!meal || !meal.time) return;

    const [hours, minutes] = meal.time.split(':');
    const mealReminderTime = new Date();
    mealReminderTime.setHours(hours, minutes, 0, 0);

    const now = new Date();
    if (mealReminderTime > now) {
      const timeout = setTimeout(() => {
        if (Notification.permission === 'granted') {
          new Notification('🍽️ Meal Time!', {
            body: `Time for ${mealTime}: ${meal.food}`,
            icon: '/icon-192.png'
          });
        }
      }, mealReminderTime - now);

      notificationTimeouts.push(timeout);
    }
  });
}

// EVENT LISTENERS
function setupEventListeners() {
  console.log('Setting up event listeners...');

  // Time period change for analytics
  const timePeriod = document.getElementById('time-period');
  if (timePeriod) {
    timePeriod.addEventListener('change', loadAnalytics);
  }

  // Day selector for meal editor
  const editDay = document.getElementById('edit-day');
  if (editDay) {
    editDay.addEventListener('change', loadMealEditor);
  }
}

// UTILITY FUNCTIONS
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.className = `toast ${type}`;
  toast.classList.remove('hidden');

  setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

// Make functions globally available
window.toggleMeal = toggleMeal;
window.toggleExercise = toggleExercise;
window.switchTab = switchTab;
window.logWater = logWater;
window.logWeight = logWeight;
window.saveSettings = saveSettings;
window.showMealEditor = showMealEditor;
window.closeMealEditor = closeMealEditor;
window.loadMealEditor = loadMealEditor;
window.saveMealPlan = saveMealPlan;
window.resetMealPlan = resetMealPlan;
window.loadAnalytics = loadAnalytics;
window.requestNotificationPermission = requestNotificationPermission;
window.exportData = exportData;
window.showResetModal = showResetModal;
window.hideResetModal = hideResetModal;
window.confirmReset = confirmReset;
