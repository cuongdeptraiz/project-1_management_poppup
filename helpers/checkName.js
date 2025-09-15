module.exports = (query) => {
  if (query) {
    const checkName = /^(?=.*[A-Za-z])(?=.*\d).+$/;

    if (checkName.test(query)) {
      return new RegExp(query, "i");
    }
  }

  return null;
};
