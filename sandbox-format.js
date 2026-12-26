// Formats console.log/warn/error arguments the same way inside the sandbox Worker
// and on the main thread, so output matches what app.js's eval()-based output used to show.
function formatConsoleArgs(args) {
    return args
        .map(a => (typeof a === 'object' && a !== null) ? JSON.stringify(a, null, 2) : String(a))
        .join(' ');
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatConsoleArgs };
}
if (typeof self !== 'undefined') {
    self.formatConsoleArgs = formatConsoleArgs;
}
