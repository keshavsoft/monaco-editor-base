const initialJsonUrl = new URL('../../data/initial.json', import.meta.url);

const startFunc = async (context) => {
    const response = await fetch(initialJsonUrl);

    if (!response.ok) {
        throw new Error(`Unable to load initial JSON: ${response.status}`);
    }

    context.editor.setValue(await response.text());
    context.elements.fileName.textContent = 'initial.json';
    context.elements.status.textContent = 'Monaco and initial JSON loaded.';
    context.elements.status.className = 'form-text text-success';
};

export default startFunc;
