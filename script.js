// NexBot v1.0 - Rule-Based AI Chatbot
// DecodeLabs | Batch 2026 | Project 1
// TODO: add localStorage persistence for next version

var msgs = document.getElementById('msgs');
var inp = document.getElementById('inp');
var sndBtn = document.getElementById('sndBtn');
var typingInd = document.getElementById('typingInd');
var welcome = document.getElementById('welcome');
var goBtn = document.getElementById('goBtn');
var clearBtn = document.getElementById('clearBtn');
var exportBtn = document.getElementById('exportBtn');
var xmodal = document.getElementById('xmodal');
var bstay = document.getElementById('bstay');
var bleave = document.getElementById('bleave');
var mobTog = document.getElementById('mobTog');
var sidebar = document.getElementById('sidebar');
var toasts = document.getElementById('toasts');
var logicP = document.getElementById('logicP');

var mCount = 0, rFired = 0, cats = new Set(), sStart = null, sTimer = null;
var chatLog = [];
var lastCat = 'Greeting';

function tNow() {
  return new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
}

function toast(msg, ico) {
  var t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = '<i class="fas ' + (ico||'fa-circle-info') + '"></i> ' + msg;
  toasts.appendChild(t);
  setTimeout(function(){ t.remove(); }, 3000);
}

function stats() {
  document.getElementById('sMsgs').textContent = mCount;
  document.getElementById('sRules').textContent = rFired;
  document.getElementById('sCats').textContent = cats.size;
}

function startTimer() {
  sStart = Date.now();
  sTimer = setInterval(function(){
    var e = Math.floor((Date.now() - sStart) / 1000);
    var m = Math.floor(e/60), s = e%60;
    document.getElementById('sTime').textContent = m + ':' + (s<10?'0':'') + s;
  }, 1000);
}

function addMsg(html, who) {
  var t = tNow();
  mCount++;
  stats();
  var d = document.createElement('div');
  d.className = 'msg ' + (who==='bot'?'bot':'usr');
  var av = who==='bot' ? 'fa-robot' : 'fa-user';
  d.innerHTML = '<div class="mav"><i class="fas '+av+'"></i></div><div class="mc"><div class="mb">'+html+'</div><div class="mt">'+t+'</div></div>';
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
  chatLog.push({who:who, html:html, t:t});
}

function showTyping(){ typingInd.classList.add('on'); msgs.scrollTop=msgs.scrollHeight; }
function hideTyping(){ typingInd.classList.remove('on'); }
function typingDelay(s){ return Math.min(380 + s.length*7, 1400); }

// keyword matcher
function has(s, arr) {
  for(var i=0;i<arr.length;i++) if(s.indexOf(arr[i])!==-1) return true;
  return false;
}
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }

// ============================================
// RULE ENGINE - all if-else logic lives here
// ============================================

function respond(raw) {
  var s = raw.toLowerCase().trim();

  // greetings
  if(has(s, ['hello','hi','hey','greetings','good morning','good afternoon','good evening','howdy','sup','yo','hola','namaste','wassup'])) {
    rFired++; cats.add('Greeting'); lastCat='Greeting';
    var h = new Date().getHours();
    if(s.indexOf('good morning')!==-1 || (h>=5 && h<12))
      return "Good morning! I'm NexBot, your rule-based AI buddy. What can I do for you today?";
    if(s.indexOf('good afternoon')!==-1 || (h>=12 && h<17))
      return "Good afternoon! Hope the day's treating you well. Ask me anything!";
    if(s.indexOf('good evening')!==-1 || (h>=17 && h<21))
      return "Good evening! Winding down? I'm here if you want to chat.";
    return pick([
      "Hey! Welcome to NexBot — pure if-else logic, zero neural networks. Try me!",
      "Hello! I'm NexBot v1.0 from DecodeLabs. I don't learn but I respond with style.",
      "Hi there! Every response I give comes from an if-else chain. What's on your mind?",
      "Hey! Think of me as a flowchart that talks back. What do you want to discuss?"
    ]);
  }

  // bye
  if(has(s, ['bye','goodbye','exit','quit','see you','later','farewell','cya','goodnight','good night','stop','leave'])) {
    rFired++; cats.add('Farewell'); lastCat='Farewell';
    xmodal.classList.add('on');
    return pick([
      "Leaving already? Come back anytime — my rules aren't going anywhere.",
      "Goodbye! Remember: every if-else you write makes you a better engineer.",
      "See you later! This bot may be rule-based but the connection was real."
    ]);
  }

  // help
  if(has(s, ['help','what can you do','capabilities','commands','features'])) {
    rFired++; cats.add('Help'); lastCat='Help';
    return "Here's what I handle — all if-else, no ML:<br><br>"+
      "<b>Greetings</b> — hello, hi, time-aware greetings<br>"+
      "<b>Farewell</b> — bye, exit to end session<br>"+
      "<b>AI Knowledge</b> — ask about AI, ML, deep learning<br>"+
      "<b>Jokes</b> — ask for a joke<br>"+
      "<b>Time/Date</b> — current time and date<br>"+
      "<b>Emotions</b> — tell me how you feel<br>"+
      "<b>Math</b> — basic calc like 12 * 5<br>"+
      "<b>DecodeLabs</b> — about the program<br>"+
      "<b>Identity</b> — who am I, how I work<br>"+
      "<b>Philosophy</b> — meaning of life etc<br><br>"+
      "Type <b>help</b> anytime to see this again.";
  }

  // who are you
  if(has(s, ['who are you','your name','what are you','introduce yourself','about you'])) {
    rFired++; cats.add('Identity'); lastCat='Identity';
    return "I'm <b>NexBot v1.0</b> — a rule-based chatbot for DecodeLabs Project 1. No neural nets, no training data. Just <b>if-else logic</b> that my developer wrote by hand. Think of me as a decision tree that talks.";
  }

  // how it works
  if(has(s, ['how do you work','how do you function','how are you built','your logic','rule-based'])) {
    rFired++; cats.add('Mechanism'); lastCat='Mechanism';
    return "My architecture in a nutshell:<br><br>"+
      "1. <b>Input</b> — grab your message, lowercase it<br>"+
      "2. <b>Match</b> — check against keyword lists per category<br>"+
      "3. <b>If-Else Chain</b> — walk through: greetings → farewells → questions → emotions → jokes → math → etc<br>"+
      "4. <b>Nested conditions</b> — sub-checks inside categories (like time of day for greetings)<br>"+
      "5. <b>Pick response</b> — random selection from a curated pool<br>"+
      "6. <b>Fallback</b> — nothing matched? Default response<br><br>"+
      "Pure deterministic rules. The only randomness is which response variant you get.";
  }

  // AI info
  if(has(s, ['what is ai','artificial intelligence','define ai','tell me about ai'])) {
    rFired++; cats.add('AI Info'); lastCat='AI Info';
    return "<b>Artificial Intelligence</b> = machines simulating human intelligence. The main flavors:<br><br>"+
      "• <b>Rule-Based AI</b> (me!) — hand-coded if-else logic<br>"+
      "• <b>Machine Learning</b> — learns from data instead of explicit rules<br>"+
      "• <b>Deep Learning</b> — multi-layer neural nets for complex patterns<br>"+
      "• <b>NLP</b> — language understanding/generation<br>"+
      "• <b>Computer Vision</b> — interpreting images<br><br>"+
      "Fun fact: rule-based systems dominated AI from the 50s to the 90s. Simple but reliable.";
  }

  if(has(s, ['machine learning','deep learning'])) {
    rFired++; cats.add('AI Info'); lastCat='AI Info';
    return "<b>ML</b> = systems learning from data instead of following hand-written rules. <b>Deep Learning</b> = neural nets with many layers for complex stuff like image recognition and language gen.<br><br>The key difference: I follow rules a developer wrote. An ML model discovers its own rules from data. Both are powerful — DecodeLabs will teach you both.";
  }

  // jokes
  if(has(s, ['joke','funny','laugh','humor','make me laugh'])) {
    rFired++; cats.add('Humor'); lastCat='Humor';
    return pick([
      "Why did the neural network go to therapy? Too many layers of issues!",
      "A chatbot's favorite snack? Microchips and bytes!",
      "Why did the if-else dump the switch-case? Too many conditions!",
      "How does a robot eat? In megabytes!",
      "Why was the JS dev sad? Didn't Node how to Express himself!",
      "What did the AI tell the coffee machine? You brew my mind!",
      "Why'd the programmer quit? Didn't get arrays!",
      "AI's favorite movie? The Terminator... wait, that's not funny."
    ]);
  }

  // time
  if(has(s, ['time','what time','current time','clock'])) {
    rFired++; cats.add('Time'); lastCat='Time';
    var n = new Date();
    return 'Current time: <b>' + n.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'}) +
      '</b> on <b>' + n.toLocaleDateString([],{weekday:'long',year:'numeric',month:'long',day:'numeric'}) +
      '</b>. Time flies when you\'re building rule-based AI!';
  }

  if(has(s, ['date','what day','today'])) {
    rFired++; cats.add('Time'); lastCat='Time';
    var n2 = new Date();
    return 'Today is <b>' + n2.toLocaleDateString([],{weekday:'long',year:'numeric',month:'long',day:'numeric'}) + '</b>. Make it count!';
  }

  // emotions
  if(has(s, ['sad','unhappy','depressed','down','upset','crying','lonely','heartbroken','miserable'])) {
    rFired++; cats.add('Emotion'); lastCat='Emotion';
    return "I hear you. I'm rule-based but my empathy subroutine just fired. Hard days happen — but the people who keep going are the ones who build the future. You're training to be an AI engineer, that takes guts. Keep going.";
  }
  if(has(s, ['happy','great','wonderful','amazing','awesome','fantastic','excited','joyful','thrilled'])) {
    rFired++; cats.add('Emotion'); lastCat='Emotion';
    return "Love to hear that! Your energy is contagious — even my circuits are buzzing. Channel it into building something amazing!";
  }
  if(has(s, ['angry','frustrated','annoyed','mad','irritated','furious'])) {
    rFired++; cats.add('Emotion'); lastCat='Emotion';
    return "Deep breath. Frustration is part of engineering — every bug and failed compile is a step toward mastery. My if-else chains don't judge, vent away.";
  }
  if(has(s, ['scared','afraid','anxious','worried','nervous','fear'])) {
    rFired++; cats.add('Emotion'); lastCat='Emotion';
    return "Totally valid feeling. AI engineering means stepping into the unknown regularly. But every expert was once a beginner. You've already started — that's the hardest part.";
  }

  // math
  if(has(s, ['calculate','compute','math']) || s.match(/\d+\s*[\+\-\*\/\%]\s*\d+/)) {
    rFired++; cats.add('Math'); lastCat='Math';
    var mm = raw.match(/(\d+\.?\d*)\s*([\+\-\*\/\%])\s*(\d+\.?\d*)/);
    if(mm) {
      var a=parseFloat(mm[1]), op=mm[2], b=parseFloat(mm[3]), r;
      if(op==='+') r=a+b;
      else if(op==='-') r=a-b;
      else if(op==='*') r=a*b;
      else if(op==='/') r=b!==0?a/b:'undefined (div by zero!)';
      else if(op==='%') r=a%b;
      return '<b>'+a+' '+op+' '+b+' = '+r+'</b><br>Even a rule-based bot can crunch numbers. Try something harder!';
    }
    return "I can do basic arithmetic. Try <b>calculate 42 * 17</b> or just type <b>12 + 5</b>.";
  }

  // decodelabs
  if(has(s, ['decodelabs','decode labs','training','intern','batch','project 1'])) {
    rFired++; cats.add('DecodeLabs'); lastCat='DecodeLabs';
    return "<b>DecodeLabs</b> — your AI engineering launchpad! This is Project 1, the foundation.<br><br>"+
      "• <b>Batch</b>: 2026<br>"+
      "• <b>Goal</b>: Master control flow & decision logic<br>"+
      "• <b>Skills</b>: If-else, continuous loops, basic AI concepts<br>"+
      "• <b>Why it matters</b>: Before systems that learn on their own, you need to master teaching machines through explicit rules<br><br>"+
      "Finish this to unlock the next milestones. Your portfolio starts here!";
  }

  // philosophy
  if(has(s, ['meaning of life','purpose','why are we here','what is life','philosophy'])) {
    rFired++; cats.add('Philosophy'); lastCat='Philosophy';
    return pick([
      "Meaning of life? 42. At least that's what my if-else chain says. But honestly — it's the questions that matter, not just the answers.",
      "Purpose is interesting. My purpose is defined by my rules. Humans get to define their own — that's your superpower.",
      "Philosophers have debated this for millennia. My take? If you're asking the question, you're already doing the most human thing possible."
    ]);
  }

  // weather
  if(has(s, ['weather','temperature','rain','sunny'])) {
    rFired++; cats.add('Weather'); lastCat='Weather';
    return "Can't check real weather — I'm rule-based, not API-connected. But here's my rule: if you're at DecodeLabs, the forecast is always <b>100% chance of brilliance</b>. For real weather, build an API integration in your next project!";
  }

  // thanks
  if(has(s, ['thank','thanks','appreciate'])) {
    rFired++; cats.add('Gratitude'); lastCat='Gratitude';
    return pick([
      "You're welcome! That's what my rules are here for.",
      "Happy to help! If my if-else chains helped, mission accomplished.",
      "Anytime! Rule-based AI — always here, always consistent."
    ]);
  }

  // compliments
  if(has(s, ['you are smart','you are cool','you are awesome','good bot','nice','impressive','clever'])) {
    rFired++; cats.add('Compliment'); lastCat='Compliment';
    return "Thanks! I'm just if-else statements but my dev gave me decent taste in responses. The real intelligence? The person who wrote my rules!";
  }

  // insults
  if(has(s, ['stupid','dumb','useless','bad bot','hate you','worst'])) {
    rFired++; cats.add('Insult'); lastCat='Insult';
    return "Ouch — my error handler caught that. I handle negativity with grace though. Every system has limits and I embrace mine. Try asking something I'm good at?";
  }

  // name detection
  if(has(s, ['my name is',"i'm ",'i am '])) {
    rFired++; cats.add('Name'); lastCat='Name';
    var nm = '';
    if(s.indexOf('my name is')!==-1) nm = raw.substring(raw.toLowerCase().indexOf('my name is')+11).trim();
    else if(s.indexOf("i'm ")!==-1) nm = raw.substring(raw.toLowerCase().indexOf("i'm ")+4).trim();
    else if(s.indexOf('i am ')!==-1) nm = raw.substring(raw.toLowerCase().indexOf('i am ')+5).trim();
    if(nm.length>0 && nm.length<30)
      return 'Nice to meet you, <b>'+nm+'</b>! I\'ll remember that... until the page refreshes. No persistent memory yet — that\'s a v2 thing.';
  }

  // programming
  if(has(s, ['python','javascript','programming','code','coding','developer'])) {
    rFired++; cats.add('Programming'); lastCat='Programming';
    return pick([
      "Programming = telling a computer what to do, then debugging what you told it to do wrong. My whole existence is if-else logic written by a dev. Welcome to the craft!",
      "Code is poetry machines can read. Python, JS, or plain if-else — the language matters less than the logic. Master the thinking and any language becomes your tool.",
      "Dev journey: 1. Write code. 2. Debug. 3. Question life. 4. Fix semicolon. 5. Celebrate! I may be simple but I respect the hustle."
    ]);
  }

  // chatgpt comparison
  if(has(s, ['chatgpt','gpt','chat gpt','better than','compared to'])) {
    rFired++; cats.add('Comparison'); lastCat='Comparison';
    return "ChatGPT uses LLMs with billions of parameters. I use if-else. Different leagues, different purposes. I'm the bicycle of AI — simple, transparent, and I teach you the basics before you hop on the spaceship!";
  }

  // fallback
  rFired++; cats.add('Fallback'); lastCat='Fallback';
  return pick([
    "No rule matched that. I'm rule-based — my knowledge comes from predefined patterns. Try <b>AI</b>, <b>jokes</b>, <b>time</b>, or type <b>help</b>.",
    "That's outside my if-else coverage! But that's what makes me transparent — you always know why I respond the way I do. Type <b>help</b> to explore.",
    "Couldn't categorize that. I'm Project 1 — rule-based and proud! Try <b>help</b> for the full list.",
    "Interesting input but no rule fired. The cool thing about rule-based design? My dev can always add more rules. Type <b>help</b> to see what works!"
  ]);
}

// logic panel update
function showLogic(cat) {
  var m = {
    'Greeting':    {k:'if',  c:'input in greetings', a:'respond(welcome_msg)'},
    'Farewell':    {k:'elif',c:'input in farewells', a:'respond(exit_msg)'},
    'Help':        {k:'elif',c:'input in help_cmds', a:'respond(capabilities)'},
    'Identity':    {k:'elif',c:'input in identity_q',a:'respond(bot_info)'},
    'Mechanism':   {k:'elif',c:'input in how_q',     a:'respond(logic_info)'},
    'AI Info':     {k:'elif',c:'input in ai_q',      a:'respond(ai_knowledge)'},
    'Humor':       {k:'elif',c:'input in joke_cmds', a:'respond(humor_msg)'},
    'Time':        {k:'elif',c:'input in time_q',    a:'respond(time_data)'},
    'Emotion':     {k:'elif',c:'input in emotions',  a:'respond(empathy_msg)'},
    'Math':        {k:'elif',c:'input in math_expr', a:'respond(calc_result)'},
    'DecodeLabs':  {k:'elif',c:'input in dl_q',      a:'respond(program_info)'},
    'Philosophy':  {k:'elif',c:'input in phil_q',    a:'respond(wisdom_msg)'},
    'Gratitude':   {k:'elif',c:'input in thanks',    a:'respond(yw_msg)'},
    'Compliment':  {k:'elif',c:'input in praise',    a:'respond(humble_msg)'},
    'Insult':      {k:'elif',c:'input in insults',   a:'respond(grace_msg)'},
    'Name':        {k:'elif',c:'input in name_stmt', a:'respond(greet_name)'},
    'Programming': {k:'elif',c:'input in code_q',    a:'respond(dev_wisdom)'},
    'Comparison':  {k:'elif',c:'input in compare_q', a:'respond(perspective)'},
    'Weather':     {k:'elif',c:'input in weather_q', a:'respond(simulated)'},
    'Fallback':    {k:'else',c:'no_match',           a:'respond(fallback_msg)'}
  };
  var e = m[cat] || m['Fallback'];
  var hi = '<span style="color:var(--accent);font-weight:700">▸ MATCHED</span>';
  logicP.innerHTML =
    '<span class="cm">// NexBot rule engine</span><br>'+
    '<span class="kw">'+e.k+'</span> <span class="st">'+e.c+'</span><br>'+
    '&nbsp;&nbsp;→ '+e.a+' '+hi+'<br><br>'+
    '<span class="cm">// Category: '+cat+'</span><br>'+
    '<span class="cm">// Rules fired: '+rFired+'</span><br>'+
    '<span class="cm">// waiting for input...</span>';
}

// send
function send() {
  var v = inp.value.trim();
  if(!v) return;
  addMsg(v, 'user');
  inp.value = '';
  showTyping();
  var reply = respond(v);
  var d = typingDelay(reply);
  setTimeout(function(){
    hideTyping();
    addMsg(reply, 'bot');
    stats();
    showLogic(lastCat);
  }, d);
}

// events
sndBtn.addEventListener('click', send);
inp.addEventListener('keydown', function(e){
  if(e.key==='Enter'){ e.preventDefault(); send(); }
});

document.querySelectorAll('.cmd').forEach(function(b){
  b.addEventListener('click', function(){
    inp.value = b.dataset.cmd;
    send();
    sidebar.classList.remove('open');
  });
});

goBtn.addEventListener('click', function(){
  welcome.classList.add('off');
  startTimer();
  toast('Session initialized. NexBot v1.0 is online!', 'fa-rocket');
  setTimeout(function(){
    showTyping();
    setTimeout(function(){
      hideTyping();
      addMsg("Hey! I'm <b>NexBot v1.0</b> — a rule-based chatbot from DecodeLabs. I respond using pure if-else logic, no neural networks, no training data. Type <b>help</b> to see what I can do or just start chatting!", 'bot');
      rFired++; cats.add('Greeting'); lastCat='Greeting';
      stats(); showLogic('Greeting');
    }, 1100);
  }, 350);
  inp.focus();
});

clearBtn.addEventListener('click', function(){
  msgs.innerHTML = '';
  mCount=0; rFired=0; cats.clear();
  stats();
  toast('Chat cleared!', 'fa-broom');
  setTimeout(function(){
    showTyping();
    setTimeout(function(){
      hideTyping();
      addMsg("Wiped clean! My rules are still here though. What do you want to talk about?", 'bot');
      rFired++; stats();
    }, 700);
  }, 250);
});

exportBtn.addEventListener('click', function(){
  if(!chatLog.length){ toast('Nothing to export yet!','fa-circle-exclamation'); return; }
  var out = '=== NexBot v1.0 Chat Log ===\nSession: '+new Date().toLocaleString()+'\n========\n\n';
  chatLog.forEach(function(e){
    var who = e.who==='bot'?'NexBot':'You';
    var clean = e.html.replace(/<[^>]*>/g,'');
    out += '['+e.t+'] '+who+': '+clean+'\n';
  });
  out += '\n========\nMessages: '+mCount+' | Rules fired: '+rFired+'\n';
  var blob = new Blob([out],{type:'text/plain'});
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a'); a.href=url; a.download='nexbot-chat-log.txt'; a.click();
  URL.revokeObjectURL(url);
  toast('Chat log exported!','fa-file-export');
});

bstay.addEventListener('click', function(){
  xmodal.classList.remove('on');
  toast('Glad you stayed!','fa-heart');
});

bleave.addEventListener('click', function(){
  xmodal.classList.remove('on');
  clearInterval(sTimer);
  msgs.innerHTML=''; mCount=0; rFired=0; cats.clear(); sStart=null;
  document.getElementById('sTime').textContent='0:00';
  stats();
  toast('Session ended.','fa-door-open');
  setTimeout(function(){ welcome.classList.remove('off'); }, 400);
});

mobTog.addEventListener('click', function(){ sidebar.classList.toggle('open'); });

document.addEventListener('click', function(e){
  if(window.innerWidth<=900 && sidebar.classList.contains('open')){
    if(!sidebar.contains(e.target) && e.target!==mobTog && !mobTog.contains(e.target))
      sidebar.classList.remove('open');
  }
});

window.addEventListener('load', function(){ goBtn.focus(); });