import instructions from './instructions.json' with { type: 'json' };
import bindings from './bindings.json' with { type: 'json' };
import * as actions from './actions.js';
import execute from '../../../runtime/execute.js';

const startFunc = async (context) => {
    const registry = Object.fromEntries(
        Object.entries(bindings).map(([name, exportName]) => [name, actions[exportName]])
    );

    await execute(instructions, registry, context);
};

export default startFunc;
