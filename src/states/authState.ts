import { atom } from "recoil";

export interface User {
  id: number;
  username: string;
  accessToken: string;
}

export const authState = atom<User | null>({
  key: "authState",
  default: null,
});

