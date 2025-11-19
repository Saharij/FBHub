interface Option {
  id: number | string;
  name: string;
}

export const prepareOptions = (options: Option[] | undefined) => {
  if (!options) {
    return [];
  }

  return options.map(({ name, id }, i) => {
    const ID = String(id) || i.toString();

    return {
      id: ID,
      key: ID,
      value: name,
      name,
    };
  });
};
