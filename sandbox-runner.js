// Main-thread API for running learner code safely via sandbox-worker.js.
// This is the piece that actually stops an infinite loop: a Worker cannot be
// asked nicely to stop, so after TIMEOUT_MS we call worker.terminate(), which
// the browser guarantees kills the thread immediately, no matter what it's doing.
(function () {
    const TIMEOUT_MS = 3000;

    function runSandboxed(code) {
        return new Promise(resolve => {
            const worker = new Worker('sandbox-worker.js');
            let settled = false;

            const finish = result => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                worker.terminate();
                resolve(result);
            };

            const timer = setTimeout(() => {
                finish({
                    ok: false,
                    logs: [],
                    error: { message: `Le code a dépassé ${TIMEOUT_MS / 1000}s d'exécution (boucle infinie ?). Arrêté automatiquement.`, name: 'TimeoutError' },
                    timedOut: true
                });
            }, TIMEOUT_MS);

            worker.onmessage = e => finish(e.data);
            worker.onerror = e => finish({ ok: false, logs: [], error: { message: e.message, name: 'WorkerError' } });
            worker.postMessage({ code });
        });
    }

    window.SandboxRunner = { runSandboxed, TIMEOUT_MS };
})();
