const scenes = document.querySelectorAll(".scene");

let currentScene = 0;

// مدة عرض كل مشهد بالمللي ثانية
const sceneDuration = 7000;

// الانتقال إلى المشهد التالي
function playNextScene() {

    // إخفاء المشهد الحالي
    scenes[currentScene].classList.remove("active");

    // الانتقال للمشهد التالي
    currentScene++;

    // التوقف عند نهاية الفيديو
    if (currentScene >= scenes.length) {
        clearInterval(videoTimer);
        return;
    }

    // إظهار المشهد الجديد
    scenes[currentScene].classList.add("active");
}

// تشغيل الفيديو تلقائياً
const videoTimer = setInterval(
    playNextScene,
    sceneDuration
);