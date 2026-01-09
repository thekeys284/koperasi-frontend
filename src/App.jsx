import { useEffect, useState } from "react";
import api from "./services/api";

export default function App() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.get("/test")
      .then(res => setMsg(res.data.message))
      .catch(err => console.log(err));
  }, []);

  return <h1>{msg}</h1>;
}