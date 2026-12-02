import MonacoEditor from './monaco/MonacoEditor.js';

const columnsEditor = new MonacoEditor({
    elementId: 'columnsEditor',
    language: 'json',
    value: JSON.stringify([
        { name: 'Name', field: 'name' },
        { name: 'Age', field: 'age' }
    ], null, 4)
});

const dataEditor = new MonacoEditor({
    elementId: 'dataEditor',
    language: 'json',
    value: JSON.stringify([
        { name: 'Asha', age: 24 },
        { name: 'Ravi', age: 29 }
    ], null, 4)
});

const status = document.getElementById('status');
const copyLeftToRight = document.getElementById('copyLeftToRight');
const clearRight = document.getElementById('clearRight');

const start = async () => {
    try {
        await Promise.all([
            columnsEditor.initialize(),
            dataEditor.initialize()
        ]);

        status.textContent = 'Both Monaco editors are ready.';
    } catch (error) {
        status.textContent = `Unable to initialize Monaco: ${error.message}`;
        console.error(error);
    }
};

copyLeftToRight.addEventListener('click', () => {
    dataEditor.setValue(columnsEditor.getValue());
    status.textContent = 'Content copied from the left editor to the right editor.';
});

clearRight.addEventListener('click', () => {
    dataEditor.setValue('');
    status.textContent = 'Right editor cleared.';
});

start();
