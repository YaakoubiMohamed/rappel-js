// Runs learner-submitted code safely, isolated from the main page.
//
// The sandbox boundary is the Worker itself, not this script: a Worker has no
// `window`, no `document`, no access to the page's DOM or app state - that
// isolation is guaranteed by the browser, not by anything written here. The one
// thing a Worker on its own CANNOT stop is an infinite loop hanging this thread
// forever; sandbox-runner.js (main thread) covers that by calling
// `worker.terminate()` after a hard timeout, which immediately kills this whole
// thread regardless of what it's doing - the real fix for the long-standing gap
// where eval() on the main thread could freeze the tab with no way out.
//
// `new Function(code)` here runs the learner's code with Worker-global scope,
// same security posture as the page's own prior `eval()` call, but inside this
// isolated, terminable thread instead of the main one.
importScripts('sandbox-format.js');

self.onmessage = function (e) {
    const code = e.data.code;
    const logs = [];
    const originalLog = console.log;
    const originalError = console.error;
    const originalWarn = console.warn;

    console.log = (...args) => logs.push({ type: 'log', text: formatConsoleArgs(args) });
    console.error = (...args) => logs.push({ type: 'error', text: formatConsoleArgs(args) });
    console.warn = (...args) => logs.push({ type: 'warn', text: formatConsoleArgs(args) });

    try {
        new Function(code)();
        self.postMessage({ ok: true, logs });
    } catch (err) {
        self.postMessage({ ok: false, logs, error: { message: err.message, name: err.name } });
    } finally {
        console.log = originalLog;
        console.error = originalError;
        console.warn = originalWarn;
    }
};
