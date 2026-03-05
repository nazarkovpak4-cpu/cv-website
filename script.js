// зберігаємо інформацію про браузер
function saveSystemInfo(){

    const info = {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        online: navigator.onLine,
        time: new Date().toString()
    };

    localStorage.setItem("systemInfo", JSON.stringify(info));

}


// показуємо дані localStorage у футері
function showStorage(){

    const el = document.getElementById("storageInfo");

    let html = "<ul>";

    for(let i = 0; i < localStorage.length; i++){

        const key = localStorage.key(i);
        const value = localStorage.getItem(key);

        html += `<li>${key}: ${value}</li>`;

    }

    html += "</ul>";

    el.innerHTML = html;

}


// отримуємо коментарі з сервера
async function loadComments() {

  const variant = window.VARIANT_NUMBER || 1;
  const url = `https://jsonplaceholder.typicode.com/posts/${variant}/comments`;

  const el = document.getElementById("commentsList");
  if (!el) return;

  try {
    const res = await fetch(url);
    const data = await res.json();

    // порядок НЕ міняємо, як прийшло — так і показуємо
    let html = "<ol>";

    data.forEach((c) => {
      html += `
        <li class="comment">
          <div class="comment-head">
            <span class="comment-name">${c.name}</span>
            <span class="comment-email">&lt;${c.email}&gt;</span>
          </div>
          <div class="comment-body">${c.body}</div>
        </li>
      `;
    });

    html += "</ol>";
    el.innerHTML = html;

  } catch (e) {
    el.textContent = "Не вдалося завантажити коментарі.";
  }
}


// модальне вікно
function modalTimer(){

    const modal = document.getElementById("feedbackModal");
    const close = document.getElementById("closeModal");
    const openBtn = document.getElementById("openFeedback");

    // автоматично через 1 хв
    setTimeout(()=>{

        modal.classList.remove("hidden");

    },60000);


    // відкриття через кнопку
    if(openBtn){

        openBtn.onclick = ()=>{

            modal.classList.remove("hidden");

        }

    }


    // закриття
    close.onclick = ()=>{

        modal.classList.add("hidden");

    }

}


// перемикання теми
function setupTheme(){

    const btn = document.getElementById("themeToggle");

    btn.onclick = ()=>{

        if(document.body.classList.contains("light")){

            document.body.classList.remove("light");
            document.body.classList.add("dark");

        }else{

            document.body.classList.remove("dark");
            document.body.classList.add("light");

        }

    }

}


// запуск скриптів після завантаження сторінки
document.addEventListener("DOMContentLoaded", ()=>{

    saveSystemInfo();
    showStorage();
    loadComments();
    modalTimer();
    setupTheme();

});