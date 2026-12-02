import initializeMonaco from '../monaco/index.js';
import loadInitialJson from './load-initial-json/index.js';
import addListeners from './add-listeners/index.js';

const initializeMonacoAction = async (context) => {
    const result = await initializeMonaco(context.elements.editor);
    context.monaco = result.monaco;
    context.editor = result.editor;
};

const loadInitialJsonAction = async (context) => {
    await loadInitialJson(context);
};

const addListenersAction = async (context) => {
    await addListeners(context);
};

export {
    initializeMonacoAction as initializeMonaco,
    loadInitialJsonAction as loadInitialJson,
    addListenersAction as addListeners
};
