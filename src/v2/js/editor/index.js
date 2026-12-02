const startFunc = (monaco, container, value = '') => {
    const model = monaco.editor.createModel(
        value,
        'json',
        monaco.Uri.parse('inmemory://monaco/document.json')
    );

    const editor = monaco.editor.create(container, {
        model,
        automaticLayout: true,
        minimap: { enabled: false },
        formatOnPaste: true,
        formatOnType: true,
        scrollBeyondLastLine: false,
        tabSize: 4
    });

    return { editor, model };
};

export default startFunc;
