// Demo data. Product links go through a public delay redirect so the product
// page opens ~3 s after the tap, like a slow real shop. Add ?fast=1 to skip it.
var PRODUCTS = [
  ['classic-leather-bifold', 'Classic Leather Bifold', '#8b5a2b'],
  ['slim-card-case', 'Slim Card Case', '#2f4f4f'],
  ['travel-zip-wallet', 'Travel Zip Wallet', '#556b2f'],
  ['canvas-belt', 'Canvas Belt', '#4b0082'],
];
function productUrl(slug) {
  var base = location.href.replace(/[^/]*$/, '');
  var target = base + 'product.html?p=' + slug;
  return /[?&]fast=1/.test(location.search) ? target : 'https://app.requestly.io/delay/3000/' + target;
}
