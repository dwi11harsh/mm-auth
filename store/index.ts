// this file stores all recoil variables

import { atom, selector } from "recoil";

export * from "./dummy-users";
export * from "./search-bar-text-state";
export * from "./get-search-bar-text-state";

export const isLoggedInState = atom<boolean>({
  key: "isLoggedInState",
  default: false,
});

export const getIsLoggedInState = selector<boolean>({
  key: "getIsLoggedInState",
  get: ({ get }) => {
    const state = get(isLoggedInState);

    return state;
  },
});
