export const getFileExtension = (uri: string) => {
  if (uri.length !== 0) {
    return uri.slice(uri.lastIndexOf(".") + 1).toLowerCase();
  }

  return "";
};
