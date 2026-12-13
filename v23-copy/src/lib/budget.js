// Budget Calculator maths (formulas from the business report, chapter 16.2).
// Blank, negative or non-numeric input counts as 0, so the result is never NaN/Infinity.
const n = (x) => {
  const value = typeof x === 'number' ? x : Number(x);
  return Number.isFinite(value) && value > 0 ? value : 0;
};

export function calcBudget(i = {}) {
  const fuel = n(i.mileage) > 0 ? (n(i.km) / n(i.mileage)) * n(i.fuelPrice) : 0;
  const hotel = n(i.nights) * n(i.rooms) * n(i.hotel);
  const food = n(i.travellers) * n(i.days) * n(i.food);
  const tickets = n(i.tickets);
  const total = fuel + hotel + food + tickets;
  return { fuel, hotel, food, tickets, total, per: n(i.travellers) > 0 ? total / n(i.travellers) : 0 };
}

// Destination page estimator: uses ONLY numbers the visitor types in.
export function estimate(v = {}) {
  const total = n(v.transport) + n(v.nights) * n(v.rooms) * n(v.hotel) + n(v.travellers) * n(v.days) * n(v.food) + n(v.entry);
  return { total, per: n(v.travellers) > 0 ? total / n(v.travellers) : 0 };
}
