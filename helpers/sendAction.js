module.exports = (form, path, id, method) => {
  const action = `${path}/${id}?_method=${method}`;
  form.action = action;
  form.submit();
};
