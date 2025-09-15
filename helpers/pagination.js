module.exports = (objPagination, query, countItem) => {
  if (query.page) {
    objPagination.currentPage = parseInt(query.page);
  }
  objPagination.skip = (objPagination.currentPage - 1) * objPagination.limit;
  const totalPage = Math.ceil(countItem / objPagination.limit);
  objPagination.totalPage = totalPage;
  return objPagination;
};
