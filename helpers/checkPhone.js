module.exports = (query) => {
  if (query) {
    const checkPhone = /^(03|09)\d{8}$/;

    if (checkPhone.test(query)) {
      return new RegExp(query);
    }
  }

  return null;
};
