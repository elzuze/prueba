
let animTL = null;
const gallery = document.querySelector('.gallery');
const buttons = document.querySelectorAll('.controls button');
const progressBar = document.querySelector('.progress-bar');
const announcer = document.getElementById('slide-announcer');

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let autoTimer = null;
let progressTween = null;
let progressGlow = null;
let autoDelay = prefersReduced ? 0 : 10000;

document.addEventListener('DOMContentLoaded', () => {
  const storedMissions = JSON.parse(localStorage.getItem('missions')) || [];
  storedMissions.forEach(m => addMission(m.text, m.completed));
});

function addMission(text = null, completed = false) {
  const input = document.getElementById('missionInput');
  const missionText = text || input.value.trim();
  if (missionText === '') return;

  const li = document.createElement('li');
  li.textContent = missionText;
  if (completed) li.classList.add('completed');

  li.addEventListener('click', () => {
    li.classList.toggle('completed');
    saveMissions();
  });

  const delBtn = document.createElement('button');
  delBtn.textContent = 'Eliminar';
  delBtn.onclick = (e) => {
    e.stopPropagation();
    li.remove();
    saveMissions();
  };

  li.appendChild(delBtn);
  document.getElementById('missionList').appendChild(li);
  if (!text) input.value = '';

  saveMissions();
}

function saveMissions() {
  const listItems = document.querySelectorAll('#missionList li');
  const missions = Array.from(listItems).map(li => ({
    text: li.firstChild.textContent.trim(),
    completed: li.classList.contains('completed')
  }));
  localStorage.setItem('missions', JSON.stringify(missions));
}

const text = new SplitType('.pj',{types:"words,chars"})//eto e para separ por cada letras
text.chars.forEach(chars =>{

})//animacion  para letras
gsap.from(text.chars,{
     y:()=> gsap.utils.random(-150, 150),
     x: ()=>   gsap.utils.random(-300, 300),
     rotate: gsap.utils.random(-360, 360),
     scale: gsap.utils.random(0,2),
     color:'rgb(255, 255, 255, 1)',
     duration:1.5,

})
