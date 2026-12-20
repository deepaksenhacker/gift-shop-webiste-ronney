"use client";
import { createContext, useContext, useState } from "react";

const Ctx = createContext({ ready: true, setReady: () => {} });
export const useIntro = () => useContext(Ctx);

export default function IntroProvider({ children }) {
  const [ready, setReady] = useState(false);
  return <Ctx.Provider value={{ ready, setReady }}>{children}</Ctx.Provider>;
}
