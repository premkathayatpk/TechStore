import { useContext, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { CartContext } from "../context/CartProvider";

function Success() {
  const [searchParams] = useSearchParams();
  const rawData = searchParams.get("data");
  const { dispatch } = useContext(CartContext);

  const data = rawData ? JSON.parse(atob(rawData)) : null;
  const updateOrder = async () => {
    try {
      const response = await fetch(
        `http://localhost:9000/api/order/updateOrder/${data.transaction_uuid}`,
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ paymentStatus: data.status }),
        },
      );

      const result = await response.json();

      console.log(result);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    updateOrder();
    dispatch({ type: "clear" });
  }, []);

  return (
    <div>
      <h1>Payment is Success</h1>

      {data ? (
        <div className="">
          <h1>status:{data?.status}</h1>
          <h1>total amount:{data?.total_amount}</h1>
          <h1>transaction_code:{data?.transaction_code}</h1>
        </div>
      ) : (
        <div>Data not found</div>
      )}
    </div>
  );
}

export default Success;