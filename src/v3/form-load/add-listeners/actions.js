import registerSelectFile from './selectFile/index.js';

const registerSelectFileAction = async (context) => {
    await registerSelectFile(context);
};

export {
    registerSelectFileAction as registerSelectFile
};
