const execute = async (instructions, bindings, context) => {
    for (const instruction of instructions) {
        const action = bindings[instruction.action];

        if (typeof action !== 'function') {
            throw new Error(`Action binding not found: ${instruction.action}`);
        }

        await action(context, instruction);
    }
};

export default execute;
