import instructions from './instructions.json' with { type: 'json' };
import bindings from './bindings.json' with { type: 'json' };
import * as actions from './actions.js';
import execute from '../runtime/execute.js';

const startFunc = async () => {
    const context = {
        editor: null,
        monaco: null,
        elements: {
            editor: document.getElementById('monacoEditor'),
            status: document.getElementById('status'),
            fileName: document.getElementById('fileName'),
            selectFile: document.getElementById('selectFile')
        }
    };

    const registry = Object.fromEntries(
        Object.entries(bindings).map(([name, exportName]) => [name, actions[exportName]])
    );

    await execute(instructions, registry, context);
};

export default startFunc;
