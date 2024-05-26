import { selector } from "recoil";
import { searchBarTextState } from "./search-bar-text-state";

export const getSearchBarTextState = selector<string>({
  key: "getSearchBarTextState",
  get: ({ get }) => {
    const text = get(searchBarTextState);

    return text;
  },
});
