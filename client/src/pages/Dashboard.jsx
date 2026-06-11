import { useEffect, useState } from "react";
import { Appbar } from "../components/Appbar";
import { Balance } from "../components/Balance";
import { Users } from "../components/Users";
import axios from "axios";

export const Dashboard = () => {
  const [balance, setBalance] = useState(0);
  useEffect(() => {
    (async () => {
      const result = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/account/balance`,
        { headers: { token: localStorage.getItem("token") } },
      );
      setBalance(result.data.balance);
    })();
  }, []);
  return (
    <div>
      <Appbar />
      <div className="m-8">
        <Balance value={balance} />
        <Users />
      </div>
    </div>
  );
};
