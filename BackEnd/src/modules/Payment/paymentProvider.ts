import { payWFawaterak } from "../../services/fawaterak/fawaterak.service";
import { PaymentProvider } from "./Payment.type";

export const fawaterakProvider : PaymentProvider={
    name:"FAWATERAK",
    createCharge:payWFawaterak
}
export const providers :Record<string,PaymentProvider>={
    FAWATERAK:fawaterakProvider
}