const lessons = {
  saraf: {
    title: "Sistem Saraf Manusia",
    intro: "Sistem saraf adalah jaringan yang mengatur dan mengoordinasikan aktivitas tubuh. Sistem ini menerima rangsangan, mengolah informasi, lalu menghasilkan respons.",
    points: ["Sistem saraf pusat terdiri dari otak dan sumsum tulang belakang.", "Sistem saraf tepi menghubungkan sistem saraf pusat dengan seluruh tubuh.", "Neuron atau sel saraf bertugas menghantarkan impuls saraf.", "Gerak refleks adalah respons cepat dan otomatis terhadap rangsangan."]
  },
  gerak: {
    title: "Sistem Gerak Manusia",
    intro: "Sistem gerak membantu manusia mempertahankan bentuk tubuh, menjaga organ, dan melakukan berbagai gerakan.",
    points: ["Tulang merupakan alat gerak pasif yang menopang dan melindungi tubuh.", "Otot merupakan alat gerak aktif karena dapat berkontraksi dan relaksasi.", "Sendi merupakan tempat bertemunya dua tulang atau lebih.", "Kerja sama tulang, sendi, dan otot menghasilkan gerakan."]
  }
};
const panel = document.getElementById('lessonPanel');
document.querySelectorAll('[data-topic]').forEach(button => button.addEventListener('click', () => {
  const lesson = lessons[button.dataset.topic];
  document.getElementById('lessonTitle').textContent = lesson.title;
  document.getElementById('lessonContent').innerHTML = `<p>${lesson.intro}</p><ul>${lesson.points.map(point => `<li>${point}</li>`).join('')}</ul>`;
  panel.hidden = false;
  panel.scrollIntoView({behavior:'smooth', block:'nearest'});
}));
document.getElementById('closePanel').addEventListener('click', () => panel.hidden = true);

const details = {
  otak: 'Otak merupakan bagian utama sistem saraf pusat. Otak mengolah informasi dan mengatur berbagai aktivitas tubuh, seperti berpikir, mengingat, dan mengoordinasikan gerakan.',
  tulang: 'Tulang menyusun rangka tubuh. Fungsinya antara lain menopang tubuh, melindungi organ dalam, menjadi tempat melekatnya otot, dan membantu pembentukan sel darah.',
  otot: 'Otot dapat berkontraksi dan relaksasi sehingga menarik tulang dan menghasilkan gerakan. Otot rangka bekerja bersama tulang dan sendi.'
};
document.querySelectorAll('[data-part]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-part]').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  document.getElementById('detailDescription').textContent = details[button.dataset.part];
}));

document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(link => link.addEventListener('click', () => document.getElementById('nav').classList.remove('open')));

const questions = [
  {q:'Apa fungsi utama sistem saraf?',a:['Menghasilkan sel darah','Mengatur dan mengoordinasikan aktivitas tubuh','Mencerna makanan','Menyimpan mineral'],correct:1,why:'Sistem saraf menerima rangsangan, mengolah informasi, dan mengatur respons tubuh.'},
  {q:'Bagian yang termasuk sistem saraf pusat adalah ...',a:['Otak dan sumsum tulang belakang','Otot dan tulang','Jantung dan paru-paru','Kulit dan rambut'],correct:0,why:'Sistem saraf pusat terdiri dari otak dan sumsum tulang belakang.'},
  {q:'Alat gerak aktif pada manusia adalah ...',a:['Tulang','Sendi','Otot','Tulang rawan'],correct:2,why:'Otot disebut alat gerak aktif karena mampu berkontraksi dan relaksasi.'},
  {q:'Berapa jumlah tulang pada manusia dewasa pada umumnya?',a:['106','206','306','406'],correct:1,why:'Kerangka manusia dewasa pada umumnya terdiri dari 206 tulang.'},
  {q:'Tempat bertemunya dua tulang atau lebih disebut ...',a:['Neuron','Tendon','Otot','Sendi'],correct:3,why:'Sendi merupakan tempat hubungan antara dua tulang atau lebih.'}
];
let current = 0, score = 0, chosen = false;
const questionText = document.getElementById('questionText');
const answers = document.getElementById('answers');
const next = document.getElementById('nextQuestion');
function renderQuestion(){
  chosen = false;
  const item = questions[current];
  document.getElementById('questionCount').textContent = `PERTANYAAN ${current+1} DARI ${questions.length}`;
  document.getElementById('progressPercent').textContent = `${Math.round((current+1)/questions.length*100)}%`;
  document.getElementById('progressBar').style.width = `${(current+1)/questions.length*100}%`;
  questionText.textContent = item.q;
  document.getElementById('feedback').textContent = '';
  next.disabled = true;
  next.innerHTML = current === questions.length-1 ? 'Lihat hasil <span>→</span>' : 'Selanjutnya <span>→</span>';
  answers.innerHTML = '';
  item.a.forEach((answer,index)=>{
    const button = document.createElement('button');
    button.className = 'answer-option';
    button.textContent = `${String.fromCharCode(65+index)}. ${answer}`;
    button.addEventListener('click',()=>selectAnswer(index));
    answers.appendChild(button);
  });
}
function selectAnswer(index){
  if(chosen) return;
  chosen = true;
  const item = questions[current];
  const buttons = [...answers.children];
  buttons.forEach((button,i)=>{
    button.disabled = true;
    if(i === item.correct) button.classList.add('correct');
    else if(i === index) button.classList.add('wrong');
  });
  if(index === item.correct){
    score++;
    document.getElementById('feedback').textContent = 'Benar! ' + item.why;
  } else {
    document.getElementById('feedback').textContent = 'Belum tepat. ' + item.why;
  }
  next.disabled = false;
}
next.addEventListener('click',()=>{
  if(!chosen) return;
  current++;
  if(current < questions.length) renderQuestion();
  else {
    document.getElementById('quizCard').hidden = true;
    const result = document.getElementById('quizResult');
    result.hidden = false;
    const message = score === 5 ? 'Luar biasa! Semua jawaban benar.' : score >= 3 ? 'Bagus! Terus tingkatkan pemahamanmu.' : 'Tetap semangat! Coba pelajari materi lagi.';
    result.innerHTML = `<p class="eyebrow">HASIL KUIS</p><h3>${message}</h3><strong>${score*20}/100</strong><p>Kamu menjawab ${score} dari ${questions.length} pertanyaan dengan benar.</p><button class="primary-btn" id="retryQuiz">Ulangi kuis <span>↻</span></button>`;
    document.getElementById('retryQuiz').addEventListener('click',()=>{
      current=0;score=0;result.hidden=true;document.getElementById('quizCard').hidden=false;renderQuestion();
    });
  }
});
renderQuestion();
