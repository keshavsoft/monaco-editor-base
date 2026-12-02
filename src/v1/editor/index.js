const startFunc = (monaco, container, options = {}) => {
    const model = monaco.editor.createModel(
        options.value ?? '',
        'json',
        monaco.Uri.parse(options.uri ?? 'inmemory://monaco/document.json')
    );

    return monaco.editor.create(container, {
        model,
        automaticLayout: true,
        minimap: { enabled: false },
        formatOnPaste: true,
        formatOnType: true,
        scrollBeyondLastLine: false,
        ...options.editorOptions
    });
};

export default startFunc;
