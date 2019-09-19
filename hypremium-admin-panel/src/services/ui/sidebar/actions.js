export const TOGGLE_FOLDER = 'TOGGLE_FOLDER';

export const toggleFolder = (folder) => {
  return {
    type: TOGGLE_FOLDER,
    folder,
  };
};
