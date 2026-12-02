const readFile = async (file) => {
    if (!file) {
        throw new Error('No JSON file was selected.');
    }

    return file.text();
};

export { readFile };
