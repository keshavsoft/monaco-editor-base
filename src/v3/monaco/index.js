const startFunc = (container) => new Promise((resolve, reject) => {
    window.require(['vs/editor/editor.main'], () => {
        const monaco = window.monaco;

        monaco.languages.json.jsonDefaults.setDiagnosticsOptions({
            validate: true,
            allowComments: false,
            enableSchemaRequest: false
        });

        const editor = monaco.editor.create(
            container,
            {
                value: '',
                language: 'json',
                automaticLayout: true,
                minimap: { enabled: false },
                formatOnPaste: true,
                formatOnType: true,
                scrollBeyondLastLine: false,
                tabSize: 4
            }
        );

        resolve({ monaco, editor });
    }, reject);
});

export default startFunc;
