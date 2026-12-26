// Thin wrapper around the bundled CodeMirror 6 (codemirror-bundle.js), exposing a
// textarea-like getValue()/setValue() API so call sites that used to read/write
// `.value` only need to swap that one call, not learn CodeMirror's own API.
(function () {
    function createEditor(container, options) {
        const opts = options || {};
        const CM = window.CodeMirrorBundle;
        const extensions = [CM.basicSetup, CM.javascript()];
        if (opts.onChange) {
            extensions.push(CM.EditorView.updateListener.of(update => {
                if (update.docChanged) opts.onChange(update.state.doc.toString());
            }));
        }

        const view = new CM.EditorView({
            doc: opts.doc || '',
            extensions,
            parent: container
        });

        return {
            getValue: () => view.state.doc.toString(),
            setValue: text => view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text } }),
            appendChar: ch => view.dispatch({ changes: { from: view.state.doc.length, insert: ch } }),
            focus: () => view.focus(),
            view
        };
    }

    window.CodeEditor = { create: createEditor };
})();
