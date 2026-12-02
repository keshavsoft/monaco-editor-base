import startMonaco from '../../../src/v1/loadMonaco.js';
import createEditor from '../../../src/v1/editor/index.js';

const fileInput = document.getElementById('fileInput');
const fileName = document.getElementById('fileName');
const status = document.getElementById('status');
const editorContainer = document.getElementById('editor');

const monaco = startMonaco();
const { editor } = createEditor(monaco, editorContainer, {
    value: '{\n  \n}',
    uri: 'inmemory://monaco/selected.json'
});

const setStatus = (message, type = 'secondary') => {
    status.className = `form-text mt-2 text-${type}`;
    status.textContent = message;
};

const loadFile = async (file) => {
    if (!file) return;

    try {
        const text = await file.text();
        editor.setValue(text);
        fileName.textContent = file.name;

        setStatus(`Loaded ${file.name} (${file.size} bytes). Edit the JSON in Monaco.`, 'success');
    } catch (error) {
        setStatus(`Unable to read file: ${error.message}`, 'danger');
    }
};

fileInput.addEventListener('change', async (event) => {
    const [file] = event.target.files ?? [];
    await loadFile(file);
});
