import { atom } from "recoil";

export const searchBarTextState = atom<string>({
  key: "searchBarTextState",
  default: "",
});
