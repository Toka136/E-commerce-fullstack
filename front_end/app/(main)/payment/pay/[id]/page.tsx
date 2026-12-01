import { PayOrder } from "@/features/orders/components/payOrder";

export const metadata = {
  title: "Pay for Order",
  description: "Complete payment for your LibroDiscovery order.",
};

type Props = {
  params: Promise<{ id: string}>;
};

export default async function Page({ params }: Props) {
  const  {id}  = await params;
  

  return <PayOrder id={id}  />;
}