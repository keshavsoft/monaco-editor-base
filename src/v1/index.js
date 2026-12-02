import startMonaco from './loadMonaco.js';
import createEditor from './editor/index.js';

const startFunc = ({ container, value = '', uri, editorOptions } = {}) => {
    const monaco = startMonaco();

    if (!container) {
        throw new Error('A Monaco editor container is required.');
    }

    const editor = createEditor(monaco, container, {
        value,
        uri,
        editorOptions
    });

    return { monaco, editor };
};

export { startMonaco, createEditor };
export default startFunc;
