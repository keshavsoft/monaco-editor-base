import startMonaco from './loadMonaco.js';
import createEditor from '../editor/index.js';

const startFunc = async ({ container, value = '' } = {}) => {
    if (!container) {
        throw new Error('A Monaco editor container is required.');
    }

    const monaco = startMonaco();

    monaco.languages.json.jsonDefaults.setDiagnosticsOptions({
        validate: true,
        allowComments: false,
        enableSchemaRequest: false
    });

    const { editor, model } = createEditor(monaco, container, value);

    // Request the JSON language worker explicitly so V2 verifies the worker path.
    const getJsonWorker = await monaco.languages.json.getWorker();
    await getJsonWorker(model.uri);

    return { monaco, editor, model };
};

export default startFunc;
