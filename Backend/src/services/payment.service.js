import { v4 as uuid } from "uuid"

export const processDummyPayment = async (amount) => {

  await new Promise((resolve) => setTimeout(resolve, 1000))

  return {
    paymentId: "pay_" + uuid(),
    status: "success",
    amount
  }

}