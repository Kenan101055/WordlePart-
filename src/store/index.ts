import { create } from "zustand";
import {randomWord} from "../data/index"
interface State {
 randomWord: string
}

export const createALphabet = create<State>(() => ({
    
}));