function toggle(btn) {
    btn.classList.toggle("active");
}

function saveReminder() {
    let selectedDays = [];
    let selectedTimes = [];

    document.querySelectorAll('.days button.active').forEach(b => {
        selectedDays.push(b.innerText);
    });

    document.querySelectorAll('.times button.active').forEach(b => {
        selectedTimes.push(b.innerText);
    });

    document.getElementById("result").innerHTML =
        "تم الحفظ ✅<br>الأيام: " + selectedDays.join(", ") +
        "<br>الأوقات: " + selectedTimes.join(", ");

    // صوت تنبيه
    let audio = new Audio("alert.mp3");
    audio.play();

    alert("🔔 تذكير: لا تنسى الدواء!");
}
