module.exports = (query) => {
  if (query) {
    const checkUserName = /^[A-Za-zÀ-ỹà-ỹ\s]+$/;

    if (checkUserName.test(query)) {
      return new RegExp(query, "i");
    }
  }

  return null;
};
