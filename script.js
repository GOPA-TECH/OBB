const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx3twSY98yoZ7G4lN3sPnhGelu_Knlavbk7od7aLaAI4JR3089QZGb3WesGf7V-y7KIcw/exec";
const EXAM_DURATION_SECONDS = 17 * 60;
const MARKS_PER_QUESTION = 2;

const questionBank = {
  "JSS 3": [
    {"question":"A student wants to create a webpage with the heading \"WELCOME TO OBB SCHOOL\". Which HTML code is most appropriate?","options":["<p>WELCOME TO OBB SCHOOL</p>","<h1>WELCOME TO OBB SCHOOL</h1>","<title>WELCOME TO OBB SCHOOL</title>","<br>WELCOME TO OBB SCHOOL"],"answer":1},
    {"question":"If you want the entire webpage to have a blue background, which CSS code will achieve this?","options":["body { color: blue; }","body { background-color: blue; }","h1 { background: blue; }","body { text-color: blue; }"],"answer":1},
    {"question":"Which of the following correctly describes the relationship between HTML and CSS?","options":["HTML styles a webpage while CSS provides its content.","HTML structures a webpage while CSS controls its appearance.","HTML and CSS perform exactly the same function.","CSS is used only to create buttons."],"answer":1},
    {"question":"A student writes the following CSS code: h1 { color: white; text-align: center; } What will happen to the heading?","options":["It will become blue and move left.","It will become white and move to the centre.","It will become bold and move right.","It will disappear from the webpage."],"answer":1},
    {"question":"Which of these HTML structures correctly represents the basic arrangement of an HTML document?","options":["<body> <head> </head> </body>","<html> <head></head> <body></body> </html>","<head> <html> <body>","<body> <html> <head>"],"answer":1},
    {"question":"The welcome page contains a heading, a paragraph and a button. Which of the following tags would be used to create them respectively?","options":["<h1>, <p>, <button>","<p>, <h1>, <div>","<title>, <body>, <head>","<button>, <br>, <img>"],"answer":0},
    {"question":"If a student wants to increase the size of the heading on the welcome page, which CSS property should be modified?","options":["background-color","font-size","text-align","border-radius"],"answer":1},
    {"question":"Consider this CSS code: button { background-color: red; color: white; } What does the color: white; declaration control?","options":["The background of the button.","The colour of the button's text.","The size of the button.","The position of the button."],"answer":1},
    {"question":"Which HTML tag is responsible for displaying the name of a webpage on the browser tab?","options":["<h1>","<body>","<title>","<p>"],"answer":2},
    {"question":"A student wants the heading, paragraph and button to appear in the middle of the webpage horizontally. Which CSS declaration can help achieve this for their text?","options":["text-align: center;","text-align: bottom;","font-weight: center;","background-position: text;"],"answer":0},
    {"question":"What will happen if the CSS code below is applied? h1 { font-size: 40px; color: white; }","options":["The heading will have a white background.","The heading will have white text with a font size of 40 pixels.","The entire webpage will become white.","The heading will disappear."],"answer":1},
    {"question":"Which of the following is the correct way to connect an external CSS file named style.css to an HTML document?","options":["<css src=\"style.css\">","<link rel=\"stylesheet\" href=\"style.css\">","<style href=\"style.css\">","<script src=\"style.css\"></script>"],"answer":1},
    {"question":"In CSS, what is the function of curly brackets { }?","options":["They indicate the beginning and end of an HTML document.","They contain CSS declarations for a selected element.","They create hyperlinks.","They insert images into a webpage."],"answer":1},
    {"question":"A student writes: button { border-radius: 10px; } What is the expected effect?","options":["The button becomes wider.","The button's corners become rounded.","The button becomes transparent.","The button's text becomes bold."],"answer":1},
    {"question":"Which of these is NOT a valid CSS property?","options":["background-color","font-size","text-align","text-colouration"],"answer":3},
    {"question":"A student wants to create some space between the text inside a button and the button's border. Which CSS property should be used?","options":["padding","margin","font-size","text-align"],"answer":0},
    {"question":"What is the difference between margin and padding in CSS?","options":["Margin controls text colour while padding controls background colour.","Margin creates space outside an element while padding creates space inside an element.","Margin changes font size while padding changes font weight.","They perform exactly the same function."],"answer":1},
    {"question":"Which of the following will correctly change the background colour of a button to red?","options":["button { color: red; }","button { background-color: red; }","button { font-size: red; }","button { text-align: red; }"],"answer":1},
    {"question":"What does the CSS selector h1 represent?","options":["All paragraphs on the webpage.","All images on the webpage.","All first-level headings on the webpage.","All buttons on the webpage."],"answer":2},
    {"question":"A student saves their HTML document as index.html and their CSS file as style.css. What is the main purpose of using two separate files?","options":["To prevent the webpage from opening.","To separate the webpage's structure from its styling.","To make the computer run faster.","To convert the webpage into an image."],"answer":1},
    {"question":"Which of the following CSS codes will make a paragraph's text bold?","options":["p { font-weight: bold; }","p { text-align: bold; }","p { background-color: bold; }","p { font-size: bold; }"],"answer":0},
    {"question":"What is the purpose of the <a> tag in HTML?","options":["To create a button.","To create a hyperlink.","To create a heading.","To change text colour."],"answer":1},
    {"question":"A student wants the welcome page to occupy the full height of the browser window. Which CSS declaration can help achieve this?","options":["height: 100vh;","width: 100px;","font-size: 100vh;","text-align: full;"],"answer":0},
    {"question":"What does the value 100% represent when used as the width of an element?","options":["The element should occupy half of its available width.","The element should occupy the full available width of its containing element.","The element should have a width of 100 pixels.","The element should disappear."],"answer":1},
    {"question":"Which of these is the correct CSS syntax for selecting an element using its class name welcome?","options":["#welcome { }",".welcome { }","welcome() { }","<welcome> { }"],"answer":1},
    {"question":"A student uses this CSS code: body { background-color: blue; } h1 { color: white; } If the heading is inside the body, what will be the appearance?","options":["Blue heading on a white background.","White heading on a blue background.","White heading on a white background.","Blue heading on a blue background."],"answer":1},
    {"question":"Which of the following is the correct way to write a comment in CSS?","options":["// This is a comment","<!-- This is a comment -->","/* This is a comment */","## This is a comment"],"answer":2},
    {"question":"A student types the following code: <button>Continue to see more</button> What will the browser display?","options":["A heading.","A paragraph.","A clickable button containing the text \"Continue to see more\".","An image containing the text."],"answer":2},
    {"question":"The address 127.0.0.1:5500/index.html appears in the browser's address bar while testing the welcome page. What does 127.0.0.1 commonly represent?","options":["A public search engine.","The local computer being used.","A social media website.","A school email server."],"answer":1},
    {"question":"A student has completed the HTML and CSS codes but the webpage displays without the expected design. Which of the following could be a possible reason?","options":["The CSS file is not properly linked to the HTML document.","The computer has a keyboard.","The HTML document contains a heading.","The browser has an address bar."],"answer":0}
  ],
  "JSS 2": [
    {"question":"What is the full meaning of HTML?","options":["Hyper Text Markup Language","High Text Making Language","Hyper Transfer Machine Language","Home Tool Markup Language"],"answer":0},
    {"question":"Which HTML tag is used to create a paragraph?","options":["<h1>","<p>","<li>","<ul>"],"answer":1},
    {"question":"Which HTML tag is used to define the title that appears on a browser tab?","options":["<body>","<p>","<title>","<li>"],"answer":2},
    {"question":"Which of the following tags is used to create an ordered list?","options":["<ul>","<ol>","<li>","<p>"],"answer":1},
    {"question":"What is the major difference between <ol> and <ul>?","options":["<ol> creates paragraphs while <ul> creates headings.","<ol> creates numbered lists while <ul> creates bulleted lists.","<ol> creates images while <ul> creates links.","They perform exactly the same function."],"answer":1},
    {"question":"Which HTML tag is used to represent an individual item inside a list?","options":["<p>","<title>","<li>","<ol>"],"answer":2},
    {"question":"Study the code below: <ol> <li>Rice</li> <li>Beans</li> <li>Yam</li> </ol> How many list items will appear on the webpage?","options":["2","3","4","1"],"answer":1},
    {"question":"What will the browser display when the following code is executed? <ul> <li>Mango</li> <li>Orange</li> </ul>","options":["A numbered list of Mango and Orange.","A bulleted list of Mango and Orange.","A paragraph containing Mango and Orange.","A heading containing Mango and Orange."],"answer":1},
    {"question":"Which of the following is the correct HTML structure for creating a list of three subjects using numbers?","options":["<ul> <li>English</li> <li>Mathematics</li> <li>Biology</li> </ul>","<ol> <li>English</li> <li>Mathematics</li> <li>Biology</li> </ol>","<p> <li>English</li> </p>","<title> English Mathematics Biology </title>"],"answer":1},
    {"question":"Which of these tags is responsible for holding the individual items in both ordered and unordered lists?","options":["<p>","<title>","<li>","<body>"],"answer":2},
    {"question":"A student wants to display the names of five friends as bullet points. Which tag should she use to start the list?","options":["<ol>","<ul>","<p>","<title>"],"answer":1},
    {"question":"What is the function of the <title> tag in an HTML document?","options":["It creates a paragraph.","It creates a numbered list.","It defines the webpage title displayed on the browser tab.","It creates bullet points."],"answer":2},
    {"question":"Examine this code: <p>My name is Grace.</p> What will be displayed on the webpage?","options":["My name is Grace.","<p>My name is Grace.</p>","A numbered list.","A browser tab named Grace."],"answer":0},
    {"question":"Which of the following correctly creates an unordered list containing three fruits?","options":["<ul> <li>Apple</li> <li>Banana</li> <li>Orange</li> </ul>","<ol> <p>Apple</p> <p>Banana</p> </ol>","<p> Apple Banana Orange </p>","<li> Apple Banana Orange </li>"],"answer":0},
    {"question":"What is the likely result of writing three <li> elements inside an <ol> element?","options":["Three paragraphs will be created.","Three numbered list items will be displayed.","Three browser tabs will open.","Three headings will be created."],"answer":1},
    {"question":"Which of the following is NOT an HTML tag used in creating titles, paragraphs and lists?","options":["<ol>","<ul>","<li>","<css>"],"answer":3},
    {"question":"A student writes the following code: <ul> <li>Monday</li> <li>Tuesday</li> <li>Wednesday</li> </ul> Which statement is correct?","options":["The days will appear as a numbered list.","The days will appear as a bulleted list.","The days will appear as headings.","The days will appear as paragraphs."],"answer":1},
    {"question":"Which tag should be used to create the main content paragraph of a webpage?","options":["<li>","<ol>","<p>","<ul>"],"answer":2},
    {"question":"What will happen if a student uses <ol> instead of <ul> when creating a list?","options":["The list will become a paragraph.","The list will be displayed with numbers instead of bullets.","The list will disappear.","The list will become a heading."],"answer":1},
    {"question":"Which of these represents the correct arrangement of tags for an ordered list?","options":["<ol><li>Rice</li></ol>","<li><ol>Rice</li></ol>","<p><ol>Rice</p></ol>","<ul><p>Rice</ul></p>"],"answer":0},
    {"question":"A student wants to create a webpage titled \"My School\". Which code should she write inside the head section?","options":["<p>My School</p>","<title>My School</title>","<li>My School</li>","<ul>My School</ul>"],"answer":1},
    {"question":"Consider the following HTML code: <ol> <li>Wake up</li> <li>Brush my teeth</li> <li>Go to school</li> <li>Read my books</li> </ol> What is the last numbered item?","options":["Wake up","Brush my teeth","Go to school","Read my books"],"answer":3},
    {"question":"Which of the following statements about the <li> tag is correct?","options":["It is used to create the webpage title.","It defines an individual item in a list.","It changes the background colour.","It creates a paragraph."],"answer":1},
    {"question":"A student writes: <p>Welcome to my webpage.</p> <p>I am learning HTML.</p> How many paragraphs will the browser display?","options":["1","2","3","4"],"answer":1},
    {"question":"Which of these codes will produce a numbered list of school subjects?","options":["<ul> <li>English</li> <li>Mathematics</li> </ul>","<ol> <li>English</li> <li>Mathematics</li> </ol>","<p>English</p> <p>Mathematics</p>","<title>English</title>"],"answer":1},
    {"question":"What is the correct closing tag for <ol>?","options":["</ul>","</li>","</ol>","</p>"],"answer":2},
    {"question":"If an unordered list contains six <li> elements, how many list items will be displayed?","options":["3","5","6","7"],"answer":2},
    {"question":"Which of the following best explains why HTML lists are useful when designing webpages?","options":["They help arrange related information in an organised manner.","They are used only to change text colour.","They prevent webpages from opening.","They are used to create computer folders."],"answer":0},
    {"question":"A student wants to display the following information on a webpage: - Apple - Mango - Orange Which combination of HTML tags is most appropriate?","options":["<p> and <title>","<ul> and <li>","<ol> and <p>","<title> and <li>"],"answer":1},
    {"question":"Which of the following examples correctly combines a paragraph and an unordered list in HTML?","options":["<p>My favourite foods are:</p> <ul> <li>Rice</li> <li>Beans</li> </ul>","<ul> <p>My favourite foods are:</p> </ul>","<li>My favourite foods are:</li> <p> Rice Beans </p>","<title>My favourite foods are:</title> <ol> </ol>"],"answer":0}
  ],

    "GRADE 5": [
    {"question":"What is Scratch mainly used for?","options":["Typing letters","Creating animations, games and interactive stories","Browsing the internet","Editing documents"],"answer":1},
    {"question":"What is a sprite in Scratch?","options":["A computer keyboard","A character or object that performs actions","A type of computer virus","A background colour"],"answer":1},
    {"question":"In Scratch, what is the Stage?","options":["The area where sprites perform their actions","The place where we type letters","The area used for saving pictures","The place where we connect the keyboard"],"answer":0},
    {"question":"Which block is used to start a Scratch program when the green flag is clicked?","options":["Move 10 Steps","Forever","When Green Flag Clicked","Next Costume"],"answer":2},
    {"question":"Which category of Scratch blocks is mainly responsible for moving sprites?","options":["Sound","Motion","Events","Sensing"],"answer":1},
    {"question":"What does the move 10 steps block do?","options":["Makes the sprite disappear.","Moves the sprite forward by 10 steps.","Changes the sprite's colour.","Stops the program."],"answer":1},
    {"question":"In the bouncing ball project, which block helps the ball bounce when it reaches the edge of the Stage?","options":["Say Hello","Next Costume","If on Edge, Bounce","Hide"],"answer":2},
    {"question":"What is the function of the forever block?","options":["It repeats the instructions inside it continuously.","It stops the program immediately.","It deletes the sprite.","It changes the background."],"answer":0},
    {"question":"Which block is used to make a sprite turn through a particular angle?","options":["Wait","Turn 15 Degrees","Say Hello","Hide"],"answer":1},
    {"question":"What will happen if a bouncing ball program contains a forever block?","options":["The ball will perform its instructions repeatedly.","The ball will disappear permanently.","The Stage will close.","The computer will shut down."],"answer":0},
    {"question":"Which Scratch block can be used to make Avery appear to be walking?","options":["Next Costume","Stop All","Hide","Change Backdrop"],"answer":0},
    {"question":"Why is the next costume block useful when creating a walking animation?","options":["It changes the Stage colour.","It changes the sprite's appearance to create movement.","It deletes the sprite.","It stops all scripts."],"answer":1},
    {"question":"What is a costume in Scratch?","options":["The background music","Another appearance or design of a sprite","A computer game","A programming error"],"answer":1},
    {"question":"If Avery has four different walking costumes, what can happen when the next costume block is used repeatedly?","options":["Avery can appear to be walking.","Avery will disappear forever.","The Stage will become empty.","The computer will restart."],"answer":0},
    {"question":"Which block can be used to make a sprite pause briefly before performing its next action?","options":["Forever","Wait 1 Seconds","Move 10 Steps","If on Edge, Bounce"],"answer":1},
    {"question":"What is the function of the repeat 10 block?","options":["It performs the instructions inside it ten times.","It moves the sprite ten steps only.","It changes the sprite ten costumes automatically.","It stops the program after ten seconds."],"answer":0},
    {"question":"Which of the following blocks is used to send a sprite to a random position on the Stage?","options":["Go to Random Position","Next Costume","Say Hello","Stop All"],"answer":0},
    {"question":"What happens when the hide block is used?","options":["The sprite becomes bigger.","The sprite disappears from the Stage.","The sprite moves forward.","The sprite changes its costume."],"answer":1},
    {"question":"Which Scratch block is used to make a sprite visible again after using the hide block?","options":["Stop","Show","Wait","Turn"],"answer":1},
    {"question":"What is the purpose of the stop all block?","options":["It makes all sprites move faster.","It stops all running scripts in the project.","It changes the background.","It starts the animation again."],"answer":1},
    {"question":"Study the Scratch instructions below: When Green Flag Clicked Forever Move 10 Steps If on Edge, Bounce What will happen when the green flag is clicked?","options":["The sprite will move continuously and bounce at the edge.","The sprite will disappear.","The sprite will remain in one position.","The Stage will change colour."],"answer":0},
    {"question":"Which of these blocks belongs to the Events category?","options":["Move 10 Steps","When Green Flag Clicked","Next Costume","Turn 15 Degrees"],"answer":1},
    {"question":"What will happen if the forever block is used without any instructions inside it?","options":["The sprite will automatically walk.","The instructions inside it will repeat continuously, but there are no actions to perform.","The sprite will change colour.","The program will delete itself."],"answer":1},
    {"question":"A student wants Avery to walk continuously. Which combination of blocks is most appropriate?","options":["When Green Flag Clicked Forever Next Costume Wait 0.2 Seconds","When Green Flag Clicked Stop All","When Green Flag Clicked Hide","When Green Flag Clicked Delete Sprite"],"answer":0},
    {"question":"In Scratch, what is the function of the wait block?","options":["It makes a sprite disappear.","It pauses the execution of instructions for a specified time.","It deletes a costume.","It changes the Stage."],"answer":1},
    {"question":"Which of these statements about the bouncing ball project is correct?","options":["The ball can be programmed to move continuously around the Stage.","The ball must remain in one position.","The ball cannot use Motion blocks.","The ball cannot touch the edge of the Stage."],"answer":0},
    {"question":"What is the difference between the repeat 10 and forever blocks?","options":["Repeat 10 runs instructions ten times, while Forever repeats instructions continuously.","Both blocks stop the program immediately.","Forever runs instructions only ten times.","Repeat 10 changes the background while Forever changes costumes."],"answer":0},
    {"question":"A student clicks the green flag, but Avery does not appear to be walking even though the next costume block is present. What could be a possible reason?","options":["The instructions are not running repeatedly.","The computer has a mouse.","The Stage is visible.","Avery has a name."],"answer":0},
    {"question":"Which of these is the correct sequence for starting a simple Scratch animation?","options":["Stop All → Hide → Delete","When Green Flag Clicked → Animation Instructions","Delete Sprite → Move 10 Steps","Change Backdrop → Close Project"],"answer":1},
    {"question":"What is the major purpose of combining Motion, Control and Events blocks in Scratch?","options":["To make programs interactive and control how sprites behave.","To type examination questions.","To browse websites.","To create Microsoft Word documents."],"answer":0}
  ],
  "GRADE 4": [
    {"question":"What is Scratch used for?","options":["Playing football","Creating games and animations","Cooking food","Washing clothes"],"answer":1},
    {"question":"Which block starts a Scratch program?","options":["Forever","Move 10 Steps","When Green Flag Clicked","Next Costume"],"answer":2},
    {"question":"What does the Move 10 Steps block do?","options":["Moves a sprite forward","Deletes a sprite","Changes the background","Stops the program"],"answer":0},
    {"question":"Which block makes a sprite turn 15 degrees?","options":["Forever","Turn 15 Degrees","Next Costume","Repeat 10"],"answer":1},
    {"question":"What does Go to Random Position do?","options":["Deletes a sprite","Moves a sprite to a random position","Changes the sprite's name","Stops the computer"],"answer":1},
    {"question":"Which block makes a sprite bounce at the edge of the Stage?","options":["Next Costume","Repeat 10","If on Edge, Bounce","Move 10 Steps"],"answer":2},
    {"question":"What does the Forever block do?","options":["Repeats instructions continuously","Stops the program","Deletes the sprite","Changes the background"],"answer":0},
    {"question":"Which block repeats instructions 10 times?","options":["Forever","Repeat 10","Move 10 Steps","Turn 15 Degrees"],"answer":1},
    {"question":"What does the Next Costume block do?","options":["Moves the sprite","Changes the sprite's costume","Stops the program","Makes the sprite bounce"],"answer":1},
    {"question":"What is a sprite in Scratch?","options":["A character or object","A keyboard","A mouse","A computer table"],"answer":0},
    {"question":"Which block helps a sprite face left or right without turning upside down?","options":["Forever","Repeat 10","Set Rotation Style Left-Right","Next Costume"],"answer":2},
    {"question":"What is the green flag used for in Scratch?","options":["To start a program","To delete a sprite","To close Scratch","To change the computer's colour"],"answer":0},
    {"question":"Which block can make a sprite move forward?","options":["Next Costume","Move 10 Steps","Forever","Repeat 10"],"answer":1},
    {"question":"What happens when you use the Repeat 10 block?","options":["Instructions run 10 times","Instructions run once","The sprite disappears","The computer restarts"],"answer":0},
    {"question":"Which block is used to change a sprite's appearance?","options":["Move 10 Steps","Next Costume","Go to Random Position","Forever"],"answer":1},
    {"question":"What happens when a sprite touches the edge and uses If on Edge, Bounce?","options":["It bounces back","It disappears","It stops forever","It changes its name"],"answer":0},
    {"question":"Which block makes instructions continue without stopping?","options":["Repeat 10","Forever","Next Costume","Turn 15 Degrees"],"answer":1},
    {"question":"Which block moves a sprite to different positions on the Stage randomly?","options":["Turn 15 Degrees","Move 10 Steps","Go to Random Position","Next Costume"],"answer":2},
    {"question":"What is the Stage in Scratch?","options":["Where sprites perform their actions","A computer keyboard","A mouse","A printer"],"answer":0},
    {"question":"Which block belongs to the Motion category?","options":["Forever","Move 10 Steps","Repeat 10","When Green Flag Clicked"],"answer":1},
    {"question":"If you want a sprite to move continuously, which block should you use?","options":["Forever","Next Costume","Repeat 10","Go to Random Position"],"answer":0},
    {"question":"Which block will make a sprite turn?","options":["Move 10 Steps","Turn 15 Degrees","Next Costume","Repeat 10"],"answer":1},
    {"question":"What happens when you click the green flag?","options":["The program starts","The computer goes off","The sprite is deleted","The Stage disappears"],"answer":0},
    {"question":"Which block can help create a walking animation?","options":["Next Costume","Go to Random Position","If on Edge, Bounce","Move 10 Steps"],"answer":0},
    {"question":"Which block would you use to make a sprite repeat an action only 10 times?","options":["Forever","Repeat 10","Next Costume","Move 10 Steps"],"answer":1},
    {"question":"What does the Set Rotation Style Left-Right block control?","options":["How a sprite faces left or right","The colour of the Stage","The size of the computer","The speed of the internet"],"answer":0},
    {"question":"Which block can make a ball bounce when it reaches the edge of the Stage?","options":["Next Costume","If on Edge, Bounce","Repeat 10","Turn 15 Degrees"],"answer":1},
    {"question":"Which block would you use to make a sprite change its appearance again and again?","options":["Forever and Next Costume","Move 10 Steps only","Turn 15 Degrees only","Go to Random Position only"],"answer":0},
    {"question":"If you want a sprite to move to a new random place, which block will you use?","options":["Repeat 10","Forever","Go to Random Position","Next Costume"],"answer":2},
    {"question":"Which of these is a Scratch programming block?","options":["Move 10 Steps","Wash 10 Plates","Cook 10 Rice","Read 10 Books"],"answer":0}
  ]
};

let timeLeft = EXAM_DURATION_SECONDS;
let timerInterval = null;
let examStarted = false;
let examSubmitted = false;
let currentClassQuestions = [];
let currentStudent = {};

function normalizeClassName(value) {
  return String(value || "").trim().toUpperCase().replace(/\s+/g, " ");
}

function getElement(id) {
  const element = document.getElementById(id);
  if (!element) {
    console.error(`Required HTML element not found: #${id}`);
  }
  return element;
}

function startExam() {
  if (examStarted && !examSubmitted) return;

  const nameInput = getElement("studentName");
  const classInput = getElement("studentClass");
  const subjectInput = getElement("subject");
  const registration = getElement("registration");
  const examSection = getElement("examSection");
  const examForm = getElement("examForm");
  const examTitle = getElement("examTitle");
  const studentInfo = getElement("studentInfo");

  if (!nameInput || !classInput || !registration || !examSection || !examForm) return;

  const name = nameInput.value.trim();
  const selectedClass = normalizeClassName(classInput.value);
  const subject = subjectInput ? subjectInput.value.trim() : "Computer Studies";

  if (!name) {
    alert("Please enter your name.");
    nameInput.focus();
    return;
  }

  if (!questionBank[selectedClass]) {
    alert("Please select one of the available classes: JSS 3, JSS 2, Grade 5 or Grade 4.");
    classInput.focus();
    return;
  }

  currentClassQuestions = questionBank[selectedClass];
  currentStudent = { name, studentClass: selectedClass, subject };
  examStarted = true;
  examSubmitted = false;
  timeLeft = EXAM_DURATION_SECONDS;

  if (examTitle) examTitle.textContent = `${selectedClass} - ${subject}`;
  if (studentInfo) studentInfo.textContent = `Name: ${name} | Class: ${selectedClass}`;
  registration.style.display = "none";
  examSection.style.display = "block";

  displayQuestions();
  updateTimer();
  clearInterval(timerInterval);
  timerInterval = setInterval(countdown, 1000);
}

function displayQuestions() {
  const examForm = getElement("examForm");
  if (!examForm) return;

  examForm.replaceChildren();

  currentClassQuestions.forEach((item, index) => {
    const questionBox = document.createElement("div");
    questionBox.className = "question";

    const questionTitle = document.createElement("p");
    questionTitle.className = "question-text";
    questionTitle.textContent = `${index + 1}. ${item.question}`;
    questionBox.appendChild(questionTitle);

    item.options.forEach((option, optionIndex) => {
      const label = document.createElement("label");
      label.className = "option-label";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `question${index}`;
      radio.value = String(optionIndex);
      radio.required = false;

      const optionText = document.createElement("span");
      optionText.textContent = `${"ABCD"[optionIndex]}. ${option}`;

      label.appendChild(radio);
      label.appendChild(optionText);
      questionBox.appendChild(label);
    });

    examForm.appendChild(questionBox);
  });

  const submitButton = document.createElement("button");
  submitButton.type = "button";
  submitButton.id = "submitExamButton";
  submitButton.textContent = "Submit Examination";
  submitButton.addEventListener("click", () => submitExam("manual"));
  examForm.appendChild(submitButton);
}

function updateTimer() {
  const timerElement = getElement("timer");
  if (!timerElement) return;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerElement.textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function countdown() {
  if (!examStarted || examSubmitted) return;

  timeLeft -= 1;
  updateTimer();

  if (timeLeft <= 0) {
    submitExam("time");
  }
}

function submitExam(reason = "manual") {
  if (!examStarted || examSubmitted) return;

  examSubmitted = true;
  examStarted = false;
  clearInterval(timerInterval);

  const examForm = getElement("examForm");
  let correctAnswers = 0;

  currentClassQuestions.forEach((item, index) => {
    const selected = examForm
      ? examForm.querySelector(`input[name="question${index}"]:checked`)
      : null;

    if (selected && Number(selected.value) === item.answer) {
      correctAnswers += 1;
    }
  });

  const totalQuestions = currentClassQuestions.length;
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);
  const score = correctAnswers * MARKS_PER_QUESTION;
  const maximumScore = totalQuestions * MARKS_PER_QUESTION;

  const result = {
    name: currentStudent.name,
    studentClass: currentStudent.studentClass,
    subject: currentStudent.subject,
    score: `${score}/${maximumScore}`,
    percentage
  };

  const examSection = getElement("examSection");
  const resultSection = getElement("resultSection");
  const resultText = getElement("resultText");

  if (examSection) examSection.style.display = "none";
  if (resultSection) resultSection.style.display = "block";

 
if (resultText) {
  if (reason === "time") {
    resultText.textContent =
      "Time is up. Your examination has been submitted.";
  } else if (reason === "tab") {
    resultText.textContent =
      "Your examination has been submitted.";
  } else {
    resultText.textContent =
      "Your examination has been submitted successfully.";
  }
}


  saveResult(result);
}

function saveResult(result) {
  const status = getElement("saveStatus");

  if (!SCRIPT_URL ||
      SCRIPT_URL === "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE") {
    if (status) {
      status.textContent = "Your result failed to be recorded.";
    }
    return;
  }

  if (status) {
    status.textContent = "Recording your result...";
  }

  const iframe = document.createElement("iframe");
  iframe.name = "resultFrame_" + Date.now();
  iframe.style.display = "none";

  document.body.appendChild(iframe);

  const form = document.createElement("form");
  form.method = "POST";
  form.action = SCRIPT_URL;
  form.target = iframe.name;
  form.style.display = "none";

  Object.entries(result).forEach(([key, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = String(value);
    form.appendChild(input);
  });

  document.body.appendChild(form);

  let finished = false;

  function finish(success) {
    if (finished) return;
    finished = true;

    window.removeEventListener("message", messageHandler);
    clearTimeout(timeout);

    if (status) {
      status.textContent = success
        ? "Your result was recorded successfully."
        : "Your result failed to be recorded.";
    }

    form.remove();
    iframe.remove();
  }

  function messageHandler(event) {
    if (
      event.data &&
      event.data.type === "OBB_CBT_SAVE_RESULT"
    ) {
      finish(event.data.success === true);
    }
  }

  window.addEventListener("message", messageHandler);

  const timeout = setTimeout(() => {
    finish(false);
  }, 20000);

  form.submit();
}


// Automatically submit if the student switches away from the examination tab.
document.addEventListener("visibilitychange", () => {
  if (document.hidden && examStarted && !examSubmitted) {
    submitExam("tab");
  }
});

// Keep these functions available to existing HTML onclick attributes, if used.
window.startExam = startExam;
window.submitExam = submitExam;