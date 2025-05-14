import { create } from "zustand";

type State = {
  loading: boolean;
};

type Actions = {
  setLoading: (loading: boolean) => void;
};

export const useGlobalStore = create<State & Actions>((set) => ({
  loading: false,
  setLoading: (loading) => set(() => ({ loading })),
}));
