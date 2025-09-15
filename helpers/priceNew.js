module.exports.priceNew = (item) => {
  const priceNew = (item.gia - item.gia * (item.giam_gia / 100)).toFixed(0);

  return priceNew;
};
