export const readPath = (object, path) =>
  path.split(".").reduce((value, key) => value?.[key], object);

export const writePath = (object, path, value) => {
  const [key, ...rest] = path.split(".");
  return rest.length
    ? {
        ...object,
        [key]: writePath(object[key] || {}, rest.join("."), value),
      }
    : { ...object, [key]: value };
};
