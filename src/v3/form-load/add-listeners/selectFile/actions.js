const bindChangeEvent = (context) => {
    context.elements.selectFile.addEventListener('change', async (event) => {
        const [file] = event.target.files ?? [];

        if (!file) return;

        try {
            context.editor.setValue(await file.text());
            context.elements.fileName.textContent = file.name;
            context.elements.status.textContent = `Loaded ${file.name}.`;
            context.elements.status.className = 'form-text text-success';
        } catch (error) {
            context.elements.status.textContent = error.message;
            context.elements.status.className = 'form-text text-danger';
        }
    });
};

export { bindChangeEvent };
