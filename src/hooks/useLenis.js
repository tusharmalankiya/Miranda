import { useContext } from "react";
import { LenisContext } from "../context/LenisContext";

export const useLenis = () => {
  return useContext(LenisContext);
};