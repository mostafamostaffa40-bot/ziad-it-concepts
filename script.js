// دالة فتح الصورة في نافذة مكبرة
function openModal(imageSrc, captionText) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const caption = document.getElementById("modalCaption");

    modal.style.display = "block";
    modalImg.src = imageSrc;
    caption.textContent = captionText;
}

// دالة إغلاق النافذة المكبرة
function closeModal() {
    const modal = document.getElementById("imageModal");
    modal.style.display = "none";
}

// إغلاق النافذة عند الضغط على زر Escape من الكيبورد
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeModal();
    }
});

// دالة التحقق من إجابة الاختبار السريع
function checkAnswer(isCorrect) {
    const result = document.getElementById("quiz-result");
    if (isCorrect) {
        result.style.color = "#16a34a";
        result.textContent = "إجابة صحيحة! 👏 طبقة البيانات (Data Tier) هي المسؤولة عن تخزين وإدارة قواعد البيانات بأمان.";
    } else {
        result.style.color = "#dc2626";
        result.textContent = "إجابة غير صحيحة، حاول مرة أخرى! ❌";
    }
}