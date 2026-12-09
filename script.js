
const topics = {
  saraf: {
    title: "Sistem Saraf",
    intro: "Sistem saraf menerima rangsangan, mengolah informasi, lalu mengatur respons tubuh melalui jaringan saraf.",
    points: [
      "Otak menjadi pusat pengolahan informasi dan pengendali aktivitas tubuh.",
      "Sumsum tulang belakang menghubungkan otak dengan saraf tubuh dan berperan dalam gerak refleks.",
      "Saraf tepi membawa informasi dari reseptor menuju sistem saraf pusat dan meneruskan perintah ke efektor."
    ],
    photos: [
      {title:"Otak", desc:"Pusat pengendali yang mengolah informasi dari indra, membantu berpikir, mengingat, dan mengatur aktivitas tubuh.", src:"https://upload.wikimedia.org/wikipedia/commons/2/20/Structure_of_the_brain.jpg", alt:"Foto model anatomi otak manusia"},
      {title:"Sumsum tulang belakang", desc:"Jaringan saraf di dalam tulang belakang yang menghubungkan otak dengan saraf tepi dan membantu gerak refleks.", src:"https://upload.wikimedia.org/wikipedia/commons/7/72/Spinal_cord_details.jpg", alt:"Gambar anatomi sumsum tulang belakang"},
      {title:"Saraf tepi dan jaringan saraf", desc:"Jaringan saraf yang menghubungkan sistem saraf pusat dengan bagian-bagian tubuh.", src:"https://commons.wikimedia.org/wiki/Special:FilePath/1201_Overview_of_Nervous_System.jpg", alt:"Ilustrasi jaringan saraf manusia"}
    ]
  },
  gerak: {
    title: "Sistem Gerak",
    intro: "Sistem gerak tersusun atas tulang, sendi, dan otot yang bekerja sama untuk menopang tubuh dan menghasilkan gerakan.",
    points: [
      "Tulang merupakan alat gerak pasif yang menopang tubuh dan melindungi organ.",
      "Sendi menghubungkan tulang serta memungkinkan bagian tubuh bergerak.",
      "Otot merupakan alat gerak aktif yang berkontraksi dan berelaksasi."
    ],
    photos: [
      {title:"Tulang dan rangka", desc:"Rangka memberi bentuk dan menopang tubuh, melindungi organ, serta menjadi tempat melekatnya otot.", src:"https://upload.wikimedia.org/wikipedia/commons/7/71/A_Human_skeleton.jpg", alt:"Foto rangka manusia"},
      {title:"Aktivitas manusia", desc:"Berjalan, berlari, melompat, dan bermain olahraga merupakan contoh aktivitas yang melibatkan kerja sama tulang, sendi, dan otot.", src:"https://commons.wikimedia.org/wiki/Special:FilePath/Players_exercising.jpg", alt:"Foto orang sedang beraktivitas fisik"},
      {title:"Sendi", desc:"Sendi merupakan tempat bertemunya dua tulang atau lebih. Sendi lutut membantu kaki menekuk dan melurus.", src:"https://upload.wikimedia.org/wikipedia/commons/3/33/Human_Knee_Anatomy.jpg", alt:"Gambar anatomi sendi lutut"},
      {title:"Otot", desc:"Otot adalah alat gerak aktif. Otot berkontraksi dan berelaksasi untuk menarik tulang sehingga tubuh bergerak.", src:"https://upload.wikimedia.org/wikipedia/commons/8/8c/Skeletal_muscles_homo_sapiens.JPG", alt:"Ilustrasi otot rangka manusia"}
    ]
  }
};

const topicButtons = document.querySelectorAll("[data-topic]");
const lesson = document.getElementById("lesson");
topicButtons.forEach(button => {
  button.addEventListener("click", () => {
    const data = topics[button.dataset.topic];
    if (!data || !lesson) return;
    document.getElementById("lessonTitle").textContent = data.title;
    document.getElementById("lessonIntro").textContent = data.intro;

    const gallery = document.getElementById("lessonGallery");
    gallery.replaceChildren(...data.photos.map(photo => {
      const card = document.createElement("article");
      card.className = "lesson-photo";
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt;
      img.loading = "lazy";
      const heading = document.createElement("h4");
      heading.textContent = photo.title;
      const desc = document.createElement("p");
      desc.textContent = photo.desc;
      card.append(img, heading, desc);
      return card;
    }));

    const list = document.getElementById("lessonList");
    list.replaceChildren(...data.points.map(point => {
      const li = document.createElement("li");
      li.textContent = point;
      return li;
    }));
    lesson.hidden = false;
    lesson.scrollIntoView({behavior: "smooth", block: "nearest"});
  });
});
document.getElementById("close")?.addEventListener("click", () => {
  lesson.hidden = true;
});

const parts = {
  otak: {no:"01", icon:"🧠", title:"Otak", image:"https://commons.wikimedia.org/wiki/Special:FilePath/1201_Overview_of_Nervous_System.jpg", alt:"Diagram sistem saraf berlabel", desc:"Otak merupakan pusat pengendali sistem saraf. Otak mengolah informasi dari indra, membantu proses berpikir dan mengingat, serta mengoordinasikan banyak aktivitas tubuh."},
  tulang: {no:"02", icon:"🦴", title:"Tulang", image:"https://upload.wikimedia.org/wikipedia/commons/7/71/A_Human_skeleton.jpg", alt:"Foto rangka manusia", desc:"Tulang menopang dan memberi bentuk tubuh, melindungi organ penting, serta menjadi tempat melekatnya otot. Tulang termasuk alat gerak pasif."},
  otot: {no:"03", icon:"💪", title:"Otot", image:"https://upload.wikimedia.org/wikipedia/commons/8/8c/Skeletal_muscles_homo_sapiens.JPG", alt:"Ilustrasi otot rangka manusia", desc:"Otot menghasilkan gerakan dengan cara berkontraksi dan berelaksasi. Otot bekerja bersama tulang dan sendi sebagai alat gerak aktif."},
  sumsum: {no:"04", icon:"🧬", title:"Sumsum tulang belakang", image:"https://commons.wikimedia.org/wiki/Special:FilePath/1201_Overview_of_Nervous_System.jpg", alt:"Diagram sistem saraf berlabel", desc:"Sumsum tulang belakang menghubungkan otak dengan saraf tepi dan menjadi pusat pengaturan beberapa gerak refleks."}
};
document.querySelectorAll("[data-part]").forEach(pin => {
  pin.addEventListener("click", () => {
    const data = parts[pin.dataset.part];
    if (!data) return;
    document.querySelectorAll("[data-part]").forEach(p => p.classList.toggle("active", p === pin));
    document.getElementById("partNo").textContent = data.no;
    document.getElementById("partIcon").textContent = data.icon;
    document.getElementById("partTitle").textContent = data.title;
    document.getElementById("partDesc").textContent = data.desc;
    const photo = document.getElementById("partImage");
    photo.src = data.image;
    photo.alt = data.alt;
  });
});

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
menu?.addEventListener("click", () => nav?.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

const questions = [
  {q:"Apa fungsi utama sistem saraf?", a:["Mencerna makanan","Menerima dan mengolah informasi serta mengatur respons","Menghasilkan sel darah merah","Menyimpan mineral saja"], correct:1, why:"Sistem saraf menerima rangsangan, mengolah informasi, dan mengoordinasikan respons tubuh."},
  {q:"Bagian sistem saraf pusat yang menjadi pusat beberapa gerak refleks adalah …", a:["Saraf optik","Otot rangka","Sumsum tulang belakang","Tulang rusuk"], correct:2, why:"Sumsum tulang belakang berperan sebagai pusat beberapa gerak refleks."},
  {q:"Mengapa tulang disebut alat gerak pasif?", a:["Tulang berkontraksi sendiri","Tulang digerakkan oleh kerja otot","Tulang mengirim impuls saraf","Tulang tidak memiliki fungsi"], correct:1, why:"Tulang tidak berkontraksi; gerak terjadi karena tarikan otot pada tulang."},
  {q:"Apa fungsi sendi?", a:["Menghubungkan tulang dan memungkinkan gerakan","Mengolah rangsangan","Menghasilkan impuls listrik","Mengangkut oksigen"], correct:0, why:"Sendi menghubungkan tulang dan memungkinkan gerakan pada bagian tubuh."},
  {q:"Bagaimana otot menghasilkan gerakan?", a:["Dengan menyaring darah","Dengan menghasilkan hormon saja","Dengan berkontraksi dan berelaksasi","Dengan mengubah tulang menjadi sendi"], correct:2, why:"Kontraksi dan relaksasi otot menarik tulang sehingga tubuh dapat bergerak."}
];
let current = 0, score = 0, selected = false;
const $ = id => document.getElementById(id);
function renderQuestion() {
  selected = false;
  const q = questions[current];
  $("qnum").textContent = `QUESTION ${String(current+1).padStart(2,"0")} / 05`;
  $("percent").textContent = `${Math.round((current+1)/5*100)}%`;
  $("bar").style.width = `${(current+1)/5*100}%`;
  $("question").textContent = q.q;
  $("feedback").textContent = "";
  $("next").disabled = true;
  $("next").textContent = current === 4 ? "Lihat hasil →" : "Selanjutnya →";
  const answers = $("answers");
  answers.replaceChildren(...q.a.map((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = `${String.fromCharCode(65+index)}. ${answer}`;
    button.addEventListener("click", () => chooseAnswer(index));
    return button;
  }));
}
function chooseAnswer(index) {
  if (selected) return;
  selected = true;
  const q = questions[current];
  const buttons = [...$("answers").children];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === q.correct) button.classList.add("correct");
    else if (i === index) button.classList.add("wrong");
  });
  const correct = index === q.correct;
  if (correct) score++;
  $("feedback").textContent = `${correct ? "Benar!" : "Belum tepat."} ${q.why}`;
  $("next").disabled = false;
}
$("next")?.addEventListener("click", () => {
  if (!selected) return;
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    $("quizbox").hidden = true;
    $("result").hidden = false;
    $("result").innerHTML = `<div class="qhead">YOUR LEARNING RESULT</div><strong>${score}/5</strong><h3>${score === 5 ? "Luar biasa!" : score >= 3 ? "Bagus, terus belajar!" : "Tetap semangat belajar!"}</h3><p>Kamu menjawab ${score} dari 5 pertanyaan dengan benar.</p><button class="lime" id="retry">Ulangi kuis ↻</button>`;
    $("retry").addEventListener("click", () => {
      current = 0; score = 0;
      $("result").hidden = true; $("quizbox").hidden = false;
      renderQuestion();
    });
  }
});
renderQuestion();
