// How much of a section's progress bar (beyond the 50% "you opened this page"
// base, set by app.js's loadSection()) comes from actually completing lessons in it.
function lessonBonusPercent(completedCount, totalLessons) {
    if (!totalLessons) return 0;
    return Math.min(50, Math.round((completedCount / totalLessons) * 50));
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { lessonBonusPercent };
}
if (typeof window !== 'undefined') {
    window.lessonBonusPercent = lessonBonusPercent;
}
