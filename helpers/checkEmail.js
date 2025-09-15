module.exports = (query) => {
  if (query) {
    const checkEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

    if (checkEmail.test(query)) {
      return new RegExp(query, "i");
    }
  }
  return null;
};
