import startEditor from './monaco/index.js';
import { readFile } from './file/index.js';
import sampleUrl from '../data/sample.json?url';

const fileInput = document.getElementById('jsonFile');
const fileName = document.getElementById('fileName');
const status = document.getElementById('status');
const editorContainer = document.getElementById('editor');

const setStatus = (message, type = 'secondary') => {
    status.className = `form-text text-${type}`;
    status.textContent = message;
};

const loadText = (editor, text, name) => {
    editor.setValue(text);
    fileName.textContent = name;
};

const init = async () => {
    try {
        const response = await fetch(sampleUrl);

        if (!response.ok) {
            throw new Error(`Unable to load sample JSON: ${response.status}`);
        }

        const initialValue = await response.text();
        const { monaco, editor, model } = await startEditor({
            container: editorContainer,
            value: initialValue
        });

        fileName.textContent = 'sample.json';
        setStatus('Monaco editor and JSON worker initialized.', 'success');

        fileInput.addEventListener('change', async (event) => {
            const [file] = event.target.files ?? [];

            if (!file) return;

            try {
                const text = await readFile(file);
                loadText(editor, text, file.name);
                setStatus(`Loaded ${file.name}. JSON language validation is active.`, 'success');
            } catch (error) {
                setStatus(error.message, 'danger');
            }
        });

        // Keep references available for debugging from the browser console.
        globalThis.monacoBaseV2 = { monaco, editor, model };
    } catch (error) {
        console.error('[monaco-editor-base V2]', error);
        setStatus(`Initialization failed: ${error.message}`, 'danger');
    }
};

init();
