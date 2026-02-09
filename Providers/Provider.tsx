// components/Provider.tsx
"use client";
import { ProviderContext } from "@/contexts/ProviderContext";
import { fetchCart } from "@/helpers/backend";
import { useState } from "react";

const Provider = ({ children }) => {
  const [user, setUser] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [cartCount, setCartCount] = useState(0)
  const [cancelData, setCancelData] = useState({
    cancel_reason: "",
    item_issue_reason: "",
    additional_message: "",
    data: {} as any,
  });
  const [refundData, setRefundData] = useState({
    order_item_uids: [],
    item_issue_reason: "",
    additional_message: "",
    data: {} as any,
    selectedItems: [] as string[],
  });

  // useEffect(()=>{
  //   const fn = async()=>{
  //     try {

  //     } catch (error) {

  //     }
  //   }
  // },[])

  const RefetchCart = async () => {
    try {
      const res = await fetchCart()
      if (res) {
        setCartCount(res?.count)
      }
    } catch (error) {
      //err
    }
  }

  return (
    <ProviderContext.Provider
      value={{
        user,
        setUser,
        isLoading,
        setIsLoading,
        setCancelData,
        cancelData,
        setRefundData,
        refundData,
        cartCount,
        setCartCount,
        RefetchCart,
      }}
    >
      {children}
    </ProviderContext.Provider>
  );
};

export default Provider;
