export const createFakePayment = (amount) => {

  return {
    id: "pay_" + Math.random().toString(36).substring(2, 10),
    amount,
    currency: "INR",
    status: "captured"
  }

}