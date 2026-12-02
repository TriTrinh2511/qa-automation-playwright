// Test data chung - không hard-code user/pass trong từng test
const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
};

const checkoutInfo = {
  firstName: 'Tri',
  lastName: 'Trinh',
  postalCode: '550000', // Da Nang
};

const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
};

module.exports = { users, checkoutInfo, products };
