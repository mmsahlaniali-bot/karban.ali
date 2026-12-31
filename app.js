
const $ = id => document.getElementById(id);

const translations = {
  fa: {
    home:"خانه",settings:"تنظیمات",add:"افزودن",tasks:"لیست کار",timer:"تایمر",alarm:"آلارم",
    footer:"هر روز یک قدم جلوتر",ready:"آماده برای شروع",
    welcomeTag:"شروع یک روز بهتر",welcomeTitle:"کارهای بزرگ با قدم‌های کوچک شروع می‌شوند.",
    welcomeText:"کاربان همراه توست تا وظایفت را مرتب کنی و به هدف‌هایت برسی.",
    start:"افزودن اولین کار",allTasks:"همه کارها",completed:"انجام‌شده",remaining:"باقی‌مانده",
    dailyProgress:"پیشرفت روزانه",progressDesc:"میزان انجام وظایف امروز",
    progressEmpty:"هنوز کاری برای امروز ثبت نکرده‌ای.",
    progressStart:"هنوز شروع نکردی؛ از اولین کار شروع کن!",
    progressDone:"آفرین! همه کارهای امروز انجام شدند.",
    progressGood:"عالی پیش می‌ری! ادامه بده.",
    progressNormal:"خوبه! به همین شکل ادامه بده.",
    quoteTitle:"جمله امروز",newQuote:"جمله جدید",
    appearance:"ظاهر برنامه",theme:"تم برنامه",themeDesc:"روشن یا تاریک",
    light:"روشن",dark:"تاریک",color:"رنگ اصلی",colorDesc:"رنگ دکمه‌ها",
    language:"زبان",languageDesc:"زبان برنامه",font:"فونت",fontDesc:"ظاهر نوشته‌ها",
    defaultFont:"پیش‌فرض",newTask:"ثبت وظیفه جدید",taskName:"عنوان وظیفه",
    taskPlaceholder:"مثلاً مطالعه کتاب",description:"توضیحات",
    descriptionPlaceholder:"توضیحات اختیاری",priority:"اولویت از ۱ تا ۱۰",
    time:"ساعت انجام / یادآوری",schedule:"زمان‌بندی",
    always:"همیشگی",today:"فقط امروز",custom:"سفارشی",
    chooseDays:"روزهای موردنظر را انتخاب کن:",sat:"شنبه",sun:"یکشنبه",
    mon:"دوشنبه",tue:"سه‌شنبه",wed:"چهارشنبه",thu:"پنجشنبه",fri:"جمعه",
    saveTask:"ذخیره وظیفه",yourTasks:"وظایف تو",
    sortInfo:"وظایف بر اساس اولویت مرتب می‌شوند.",addNew:"＋ افزودن کار",
    timerTitle:"تایمر کاربان",timerDesc:"زمان موردنظرت را تنظیم کن و شروع کن.",
    hours:"ساعت",minutes:"دقیقه",seconds:"ثانیه",
    finishSound:"صدای پایان تایمر",previewSound:"شنیدن صدا",
    startTimer:"شروع",pauseTimer:"توقف",resumeTimer:"ادامه",
    resetTimer:"از نو",timerReady:"تایمر آماده است.",
    timerRunning:"تایمر در حال شمارش است.",
    timerPaused:"تایمر متوقف شده است.",
    timerFinished:"زمان تمام شد!",
    timerInvalid:"لطفاً یک زمان بیشتر از صفر وارد کن.",
    alarmSettings:"تنظیم صدای آلارم",alarmDesc:"صدای موردعلاقه‌ات را انتخاب کن.",
    alarmSound:"صدای آلارم",bell:"زنگ ملایم",digital:"صدای دیجیتال",
    beep:"بوق کوتاه",personalSound:"صدای شخصی",testSound:"پخش صدای آزمایشی",
    uploadSound:"افزودن صدای دلخواه",uploadDesc:"فایل صوتی خودت را انتخاب کن.",
    alarmNote:"برای اجرای آلارم، کاربان باید در مرورگر باز باشد.",
    editTask:"ویرایش وظیفه",saveChanges:"ذخیره تغییرات",
    noTasks:"هنوز وظیفه‌ای ثبت نکرده‌ای.",edit:"ویرایش",delete:"حذف",
    confirmDelete:"این وظیفه حذف شود؟",daysRequired:"حداقل یک روز را انتخاب کن.",
    taskRequired:"عنوان و ساعت وظیفه را وارد کن.",everyDay:"هر روز",
    todayOnly:"فقط امروز",customDays:"روزهای سفارشی",
    priorityLabel:"اولویت",alarmMessage:"زمان انجام وظیفه رسیده است: ",
    soundSaved:"صدای شخصی ذخیره شد.",soundError:"ذخیره صدا انجام نشد.",
    chooseSound:"ابتدا یک فایل صوتی انتخاب کن.",
    quotes:[
      "موفقیت نتیجه قدم‌های کوچکی است که هر روز برمی‌داری.",
      "امروز فرصت تازه‌ای برای بهتر شدن است.",
      "به خودت ایمان داشته باش و ادامه بده.",
      "هر کار تمام‌شده، یک قدم به هدف نزدیک‌ترت می‌کند.",
      "نظم امروز، آرامش فرداست."
    ]
  },
  en: {
    home:"Home",settings:"Settings",add:"Add",tasks:"Task list",timer:"Timer",alarm:"Alarm",
    footer:"One step forward every day",ready:"Ready to begin",
    welcomeTag:"A better day starts here",
    welcomeTitle:"Great things begin with small steps.",
    welcomeText:"Karban helps you organize tasks and reach your goals.",
    start:"Add your first task",allTasks:"All tasks",completed:"Completed",
    remaining:"Remaining",dailyProgress:"Daily progress",
    progressDesc:"Today's task completion",progressEmpty:"No tasks scheduled for today.",
    progressStart:"You haven't started yet. Begin with your first task!",
    progressDone:"Amazing! All today's tasks are completed.",
    progressGood:"Great progress! Keep going.",
    progressNormal:"Good job! Keep it up.",
    quoteTitle:"Today's quote",newQuote:"New quote",
    appearance:"Appearance",theme:"Theme",themeDesc:"Light or dark",
    light:"Light",dark:"Dark",color:"Accent color",colorDesc:"Button color",
    language:"Language",languageDesc:"Application language",
    font:"Font",fontDesc:"Text appearance",defaultFont:"Default",
    newTask:"New task",taskName:"Task title",taskPlaceholder:"e.g. Read a book",
    description:"Description",descriptionPlaceholder:"Optional description",
    priority:"Priority from 1 to 10",time:"Task / reminder time",
    schedule:"Schedule",always:"Every day",today:"Today only",custom:"Custom",
    chooseDays:"Choose days:",sat:"Saturday",sun:"Sunday",mon:"Monday",
    tue:"Tuesday",wed:"Wednesday",thu:"Thursday",fri:"Friday",
    saveTask:"Save task",yourTasks:"Your tasks",
    sortInfo:"Tasks are sorted by priority.",addNew:"＋ Add task",
    timerTitle:"Karban Timer",timerDesc:"Set your time and start counting.",
    hours:"Hours",minutes:"Minutes",seconds:"Seconds",
    finishSound:"Timer finish sound",previewSound:"Preview sound",
    startTimer:"Start",pauseTimer:"Pause",resumeTimer:"Resume",
    resetTimer:"Reset",timerReady:"Timer is ready.",
    timerRunning:"Timer is counting down.",
    timerPaused:"Timer is paused.",timerFinished:"Time is up!",
    timerInvalid:"Please enter a time greater than zero.",
    alarmSettings:"Alarm sound settings",alarmDesc:"Choose your preferred sound.",
    alarmSound:"Alarm sound",bell:"Soft bell",digital:"Digital sound",
    beep:"Short beep",personalSound:"Personal sound",testSound:"Test sound",
    uploadSound:"Upload your own sound",uploadDesc:"Choose an audio file.",
    alarmNote:"Karban must remain open in your browser for alarms to work.",
    editTask:"Edit task",saveChanges:"Save changes",
    noTasks:"You have no tasks yet.",edit:"Edit",delete:"Delete",
    confirmDelete:"Delete this task?",daysRequired:"Choose at least one day.",
    taskRequired:"Enter a task title and time.",everyDay:"Every day",
    todayOnly:"Today only",customDays:"Custom days",priorityLabel:"Priority",
    alarmMessage:"Task reminder: ",soundSaved:"Personal sound saved.",
    soundError:"Could not save the sound.",
    chooseSound:"Please choose an audio file first.",
    quotes:[
      "Success is the result of small steps taken every day.",
      "Today is a new chance to improve.",
      "Believe in yourself and keep going.",
      "Every completed task brings you closer to your goal.",
      "Today's discipline is tomorrow's peace."
    ]
  }
};

const defaults = {
  theme:"light",
  accent:"#7658e8",
  language:"fa",
  font:"system",
  fontSize:"16",
  alarmSound:"bell",
  timerSound:"bell"
};

function loadJSON(key,fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

let settings = {...defaults,...loadJSON("karban-settings",{})};
let tasks = loadJSON("karban-tasks",[]);
let personalSound = null;
let audioContext = null;
let activeAudio = null;
let currentPage = "home";
let timerRemaining = 300;
let timerDeadline = null;
let timerInterval = null;
let timerRunning = false;
let alarmedKeys = new Set();

function t(key) {
  return translations[settings.language][key] ?? key;
}

function saveTasks() {
  localStorage.setItem("karban-tasks",JSON.stringify(tasks));
}

function saveSettings() {
  localStorage.setItem("karban-settings",JSON.stringify(settings));
}

function numberText(value) {
  return settings.language === "fa"
    ? String(value).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[Number(d)])
    : String(value);
}

function localDateKey(date=new Date()) {
  const y=date.getFullYear();
  const m=String(date.getMonth()+1).padStart(2,"0");
  const d=String(date.getDate()).padStart(2,"0");
  return `${y}-${m}-${d}`;
}

function isForToday(task) {
  if (task.schedule==="always") return true;
  if (task.schedule==="today") return task.createdDate===localDateKey();
  if (task.schedule==="custom") return Array.isArray(task.days) && task.days.includes(new Date().getDay());
  return false;
}

// FONT SETTINGS
const fontFamilies = {
  system: {
    fa:"Tahoma,Arial,sans-serif",
    en:"Arial,sans-serif"
  },
  vazirmatn:"Vazirmatn,sans-serif",
  "noto-sans":"'Noto Sans Arabic',sans-serif",
  "noto-naskh":"'Noto Naskh Arabic',serif",
  amiri:"Amiri,serif",
  markazi:"'Markazi Text',serif",
  lalezar:"Lalezar,cursive",
  cairo:"Cairo,sans-serif",
  tajawal:"Tajawal,sans-serif",
  "ibm-plex":"'IBM Plex Sans Arabic',sans-serif",
  "reem-kufi":"'Reem Kufi',sans-serif",
  changa:"Changa,sans-serif",
  tahoma:"Tahoma,sans-serif",
  arial:"Arial,sans-serif",
  georgia:"Georgia,serif",
  times:"'Times New Roman',serif",
  verdana:"Verdana,sans-serif",
  trebuchet:"'Trebuchet MS',sans-serif",
  courier:"'Courier New',monospace"
};

function applyFontSettings() {
  const selectedFont=fontFamilies[settings.font];

  let family;
  if (!selectedFont) {
    family=fontFamilies.system[settings.language];
  } else if (typeof selectedFont==="object") {
    family=selectedFont[settings.language];
  } else {
    family=selectedFont;
  }

  document.body.style.fontFamily=family;
  document.documentElement.style.setProperty(
    "--app-font-size",
    `${settings.fontSize}px`
  );
}

function applySettings() {
  document.body.classList.toggle("dark",settings.theme==="dark");
  document.documentElement.style.setProperty("--accent",settings.accent);
  document.documentElement.lang=settings.language;
  document.documentElement.dir=settings.language==="fa"?"rtl":"ltr";

  applyFontSettings();

  $("themeSelect").value=settings.theme;
  $("accentSelect").value=settings.accent;
  $("languageSelect").value=settings.language;
  $("fontSelect").value=settings.font;
  $("fontSizeSelect").value=settings.fontSize;
  $("alarmSound").value=settings.alarmSound;
  $("timerSound").value=settings.timerSound;

  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if (translations[settings.language][key]!==undefined) {
      el.textContent=t(key);
    }
  });

  document.querySelectorAll("[data-placeholder]").forEach(el=>{
    el.placeholder=t(el.dataset.placeholder);
  });

  $("pageTitle").textContent=t(currentPage);
  $("pageSubtitle").textContent=currentPage==="home"?t("welcomeText"):t(currentPage);
  $("timerStatus").textContent=timerRunning?t("timerRunning"):t("timerReady");

  render();
  updateTimerDisplay();
}

function showPage(page) {
  if (!$ (page)) return;
  currentPage=page;

  document.querySelectorAll(".page").forEach(el=>{
    el.classList.toggle("active",el.id===page);
  });

  document.querySelectorAll(".nav-item").forEach(el=>{
    el.classList.toggle("active",el.dataset.page===page);
  });

  $("pageTitle").textContent=t(page);
  $("pageSubtitle").textContent=page==="home"?t("welcomeText"):t(page);
  if (page==="tasks") render();
}

document.querySelectorAll(".nav-item").forEach(btn=>{
  btn.addEventListener("click",()=>showPage(btn.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(btn=>{
  btn.addEventListener("click",()=>showPage(btn.dataset.go));
});

function scheduleLabel(task) {
  if (task.schedule==="always") return t("everyDay");
  if (task.schedule==="today") return t("todayOnly");
  return t("customDays");
}

function render() {
  const visible=tasks.filter(isForToday);
  const done=visible.filter(task=>task.done).length;

  $("totalCount").textContent=numberText(visible.length);
  $("doneCount").textContent=numberText(done);
  $("remainingCount").textContent=numberText(visible.length-done);

  const percent=visible.length?Math.round(done/visible.length*100):0;
  $("progressPercent").textContent=numberText(percent)+"%";
  $("progressFill").style.width=percent+"%";

  $("progressMessage").textContent=!visible.length?t("progressEmpty"):
    percent===100?t("progressDone"):
    percent>=50?t("progressGood"):t("progressStart");

  const list=$("taskList");
  list.innerHTML="";

  if (!visible.length) {
    const empty=document.createElement("div");
    empty.className="empty-state";
    empty.textContent=t("noTasks");
    list.appendChild(empty);
    return;
  }

  visible.slice().sort((a,b)=>b.priority-a.priority).forEach(task=>{
    const card=document.createElement("article");
    card.className="task-card"+(task.done?" done":"");

    const check=document.createElement("input");
    check.type="checkbox";
    check.className="task-check";
    check.checked=Boolean(task.done);
    check.addEventListener("change",()=>{
      task.done=check.checked;
      saveTasks();
      render();
    });

    const info=document.createElement("div");
    info.className="task-info";

    const title=document.createElement("div");
    title.className="task-title";
    title.textContent=task.name;

    const desc=document.createElement("div");
    desc.className="task-description";
    desc.textContent=task.description||"";

    const meta=document.createElement("div");
    meta.className="task-meta";

    const time=document.createElement("span");
    time.textContent="◷ "+task.time;

    const schedule=document.createElement("span");
    schedule.textContent="↻ "+scheduleLabel(task);

    meta.append(time,schedule);
    info.append(title,desc,meta);

    const priority=document.createElement("span");
    priority.className="priority-badge";
    priority.textContent=t("priorityLabel")+" "+numberText(task.priority)+"/10";

    const actions=document.createElement("div");
    actions.className="task-actions";

    const edit=document.createElement("button");
    edit.className="icon-btn";
    edit.textContent="✎ "+t("edit");
    edit.addEventListener("click",()=>openEdit(task.id));

    const remove=document.createElement("button");
    remove.className="icon-btn delete";
    remove.textContent="× "+t("delete");
    remove.addEventListener("click",()=>{
      if (!confirm(t("confirmDelete"))) return;
      tasks=tasks.filter(item=>item.id!==task.id);
      saveTasks();
      render();
    });

    actions.append(edit,remove);
    card.append(check,info,priority,actions);
    list.appendChild(card);
  });
}

function selectedDays(id) {
  return [...$(id).querySelectorAll('input[type="checkbox"]:checked')]
    .map(el=>Number(el.value));
}

function setDays(id,days) {
  $(id).querySelectorAll('input[type="checkbox"]').forEach(el=>{
    el.checked=days.includes(Number(el.value));
  });
}

function customVisibility(selectId,boxId) {
  $(boxId).classList.toggle("hidden",$(selectId).value!=="custom");
}

$("taskSchedule").addEventListener("change",()=>customVisibility("taskSchedule","customDays"));
$("editSchedule").addEventListener("change",()=>customVisibility("editSchedule","editCustomDays"));

$("taskPriority").addEventListener("input",()=>{
  $("priorityValue").textContent=numberText($("taskPriority").value);
});

$("editPriority").addEventListener("input",()=>{
  $("editPriorityValue").textContent=numberText($("editPriority").value);
});

$("taskForm").addEventListener("submit",event=>{
  event.preventDefault();

  const name=$("taskName").value.trim();
  const time=$("taskTime").value;
  const schedule=$("taskSchedule").value;
  const days=schedule==="custom"?selectedDays("customDays"):[];

  if (!name||!time) return alert(t("taskRequired"));
  if (schedule==="custom"&&!days.length) return alert(t("daysRequired"));

  tasks.push({
    id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),
    name,
    description:$("taskDescription").value.trim(),
    priority:Number($("taskPriority").value),
    time,schedule,days,
    createdDate:localDateKey(),
    done:false
  });

  saveTasks();
  $("taskForm").reset();
  $("taskPriority").value=5;
  $("priorityValue").textContent=numberText(5);
  $("taskSchedule").value="always";
  $("customDays").classList.add("hidden");
  render();
  showPage("tasks");
});

function openEdit(id) {
  const task=tasks.find(item=>item.id===id);
  if (!task) return;

  $("editId").value=task.id;
  $("editName").value=task.name;
  $("editDescription").value=task.description||"";
  $("editPriority").value=task.priority;
  $("editPriorityValue").textContent=numberText(task.priority);
  $("editTime").value=task.time;
  $("editSchedule").value=task.schedule;
  setDays("editCustomDays",task.days||[]);
  customVisibility("editSchedule","editCustomDays");
  $("editModal").classList.remove("hidden");
}

function closeEdit() {
  $("editModal").classList.add("hidden");
}

$("closeModal").addEventListener("click",closeEdit);
$("editModal").addEventListener("click",event=>{
  if (event.target===$("editModal")) closeEdit();
});

$("editForm").addEventListener("submit",event=>{
  event.preventDefault();
  const task=tasks.find(item=>item.id===$("editId").value);
  if (!task) return;

  const schedule=$("editSchedule").value;
  const days=schedule==="custom"?selectedDays("editCustomDays"):[];

  if (schedule==="custom"&&!days.length) return alert(t("daysRequired"));

  task.name=$("editName").value.trim();
  task.description=$("editDescription").value.trim();
  task.priority=Number($("editPriority").value);
  task.time=$("editTime").value;
  task.schedule=schedule;
  task.days=days;

  saveTasks();
  closeEdit();
  render();
});

$("themeSelect").addEventListener("change",e=>{
  settings.theme=e.target.value;
  saveSettings();
  applySettings();
});

$("accentSelect").addEventListener("input",e=>{
  settings.accent=e.target.value;
  saveSettings();
  applySettings();
});

$("languageSelect").addEventListener("change",e=>{
  settings.language=e.target.value;
  saveSettings();
  applySettings();
});

$("fontSelect").addEventListener("change",e=>{
  settings.font=e.target.value;
  saveSettings();
  applySettings();
});

$("fontSizeSelect").addEventListener("change",e=>{
  settings.fontSize=e.target.value;
  saveSettings();
  applySettings();
});

$("alarmSound").addEventListener("change",e=>{
  settings.alarmSound=e.target.value;
  saveSettings();
});

$("timerSound").addEventListener("change",e=>{
  settings.timerSound=e.target.value;
  saveSettings();
});

function showRandomQuote() {
  const quotes=translations[settings.language].quotes;
  const old=$("quoteText").textContent;
  let next=quotes[Math.floor(Math.random()*quotes.length)];
  while(quotes.length>1&&next===old) next=quotes[Math.floor(Math.random()*quotes.length)];
  $("quoteText").textContent=next;
}

$("newQuote").addEventListener("click",showRandomQuote);

function getAudioContext() {
  const AudioClass=window.AudioContext||window.webkitAudioContext;
  if (!AudioClass) return null;
  if (!audioContext) audioContext=new AudioClass();
  if (audioContext.state==="suspended") audioContext.resume();
  return audioContext;
}

function tone(freq,duration,delay=0,type="sine") {
  const ctx=getAudioContext();
  if (!ctx) return;

  const oscillator=ctx.createOscillator();
  const gain=ctx.createGain();
  const start=ctx.currentTime+delay;

  oscillator.type=type;
  oscillator.frequency.value=freq;
  gain.gain.setValueAtTime(.0001,start);
  gain.gain.exponentialRampToValueAtTime(.2,start+.02);
  gain.gain.exponentialRampToValueAtTime(.0001,start+duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start+duration+.05);
}

function playSound(type) {
  if (type==="custom") {
    if (!personalSound) {
      alert(t("chooseSound"));
      return;
    }
    if (activeAudio) {
      activeAudio.pause();
      activeAudio=null;
    }
    activeAudio=new Audio(URL.createObjectURL(personalSound));
    activeAudio.play().catch(()=>{});
    return;
  }

  if (type==="bell") {
    tone(880,.7,0);
    tone(1175,.7,.2);
    tone(880,.7,.6);
  } else if (type==="digital") {
    tone(660,.18,0,"square");
    tone(880,.18,.25,"square");
    tone(660,.18,.5,"square");
    tone(880,.18,.75,"square");
  } else {
    tone(950,.2,0);
    tone(950,.2,.35);
  }
}

$("testAlarm").addEventListener("click",()=>playSound(settings.alarmSound));
$("previewTimerSound").addEventListener("click",()=>playSound(settings.timerSound));

function openSoundDB() {
  return new Promise((resolve,reject)=>{
    if (!("indexedDB" in window)) return reject(new Error("No IndexedDB"));

    const request=indexedDB.open("KarbanAudioDB",1);
    request.onupgradeneeded=()=>{
      if (!request.result.objectStoreNames.contains("sounds")) {
        request.result.createObjectStore("sounds");
      }
    };
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}

async function savePersonalSound(file) {
  const db=await openSoundDB();
  return new Promise((resolve,reject)=>{
    const transaction=db.transaction("sounds","readwrite");
    transaction.objectStore("sounds").put(file,"personal");
    transaction.oncomplete=()=>{db.close();resolve();};
    transaction.onerror=()=>{db.close();reject(transaction.error);};
  });
}

async function loadPersonalSound() {
  try {
    const db=await openSoundDB();
    personalSound=await new Promise((resolve,reject)=>{
      const request=db.transaction("sounds","readonly").objectStore("sounds").get("personal");
      request.onsuccess=()=>resolve(request.result||null);
      request.onerror=()=>reject(request.error);
    });
    db.close();
  } catch {
    personalSound=null;
  }
}

$("soundFile").addEventListener("change",async e=>{
  const file=e.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("audio/")) return;

  try {
    await savePersonalSound(file);
    personalSound=file;
    settings.alarmSound="custom";
    settings.timerSound="custom";
    saveSettings();
    $("alarmSound").value="custom";
    $("timerSound").value="custom";
    $("soundStatus").textContent=t("soundSaved");
  } catch {
    $("soundStatus").textContent=t("soundError");
  }
});

// TIMER
function readTimerInputs() {
  const h=Math.max(0,Math.min(99,Number($("timerHours").value)||0));
  const m=Math.max(0,Math.min(59,Number($("timerMinutes").value)||0));
  const s=Math.max(0,Math.min(59,Number($("timerSeconds").value)||0));
  return h*3600+m*60+s;
}

function formatTimer(total) {
  const h=Math.floor(total/3600);
  const m=Math.floor((total%3600)/60);
  const s=total%60;
  return [h,m,s].map(n=>String(n).padStart(2,"0")).join(":");
}

function updateTimerDisplay() {
  $("timerDisplay").textContent=formatTimer(timerRemaining);
}

function stopTimerInterval() {
  if (timerInterval!==null) clearInterval(timerInterval);
  timerInterval=null;
}

function finishTimer() {
  stopTimerInterval();
  timerRunning=false;
  timerRemaining=0;
  timerDeadline=null;
  updateTimerDisplay();
  $("timerStatus").textContent=t("timerFinished");
  playSound(settings.timerSound);
}

function tickTimer() {
  if (!timerRunning||timerDeadline===null) return;
  timerRemaining=Math.max(0,Math.ceil((timerDeadline-Date.now())/1000));
  updateTimerDisplay();
  if (timerRemaining<=0) finishTimer();
}

function startTimer() {
  if (timerRunning) return;

  if (timerRemaining<=0) {
    timerRemaining=readTimerInputs();
  }

  if (timerRemaining<=0) {
    $("timerStatus").textContent=t("timerInvalid");
    return;
  }

  timerRunning=true;
  timerDeadline=Date.now()+timerRemaining*1000;
  $("timerStatus").textContent=t("timerRunning");
  stopTimerInterval();
  timerInterval=setInterval(tickTimer,200);
  tickTimer();
}

function pauseTimer() {
  if (!timerRunning) return;
  tickTimer();
  if (!timerRunning) return;
  timerRunning=false;
  timerDeadline=null;
  stopTimerInterval();
  $("timerStatus").textContent=t("timerPaused");
}

function resetTimer() {
  stopTimerInterval();
  timerRunning=false;
  timerDeadline=null;
  timerRemaining=readTimerInputs();
  updateTimerDisplay();
  $("timerStatus").textContent=t("timerReady");
}

$("startTimer").addEventListener("click",startTimer);
$("pauseTimer").addEventListener("click",()=>{
  if (timerRunning) pauseTimer();
  else startTimer();
});
$("resetTimer").addEventListener("click",resetTimer);

["timerHours","timerMinutes","timerSeconds"].forEach(id=>{
  $(id).addEventListener("change",()=>{
    if (!timerRunning) resetTimer();
  });
});

// TASK REMINDERS
function checkAlarms() {
  const now=new Date();
  const time=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");

  tasks.filter(task=>isForToday(task)&&!task.done&&task.time===time).forEach(task=>{
    const key=localDateKey()+"-"+task.id+"-"+time;
    if (alarmedKeys.has(key)) return;
    alarmedKeys.add(key);
    playSound(settings.alarmSound);

    if ("Notification" in window&&Notification.permission==="granted") {
      new Notification(t("alarm"),{body:t("alarmMessage")+task.name});
    } else {
      alert(t("alarmMessage")+task.name);
    }
  });
}

document.addEventListener("visibilitychange",()=>{
  if (!document.hidden) {
    if (timerRunning) tickTimer();
    checkAlarms();
  }
});

if ("Notification" in window&&Notification.permission==="default") {
  document.addEventListener("click",function requestNotification() {
    Notification.requestPermission().catch(()=>{});
    document.removeEventListener("click",requestNotification);
  },{once:true});
}

applySettings();
updateTimerDisplay();
loadPersonalSound();
setInterval(checkAlarms,10000);
