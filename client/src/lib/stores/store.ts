import {createContext} from "react";
import { UiStore } from "./uiStore.ts";
import { ActivityStore } from "./activityStore.ts";

interface Store {
    uiStore: UiStore
    activityStore: ActivityStore
}

export const store: Store = {
    uiStore: new UiStore(),
    activityStore: new ActivityStore()
}

export const StoreContext = createContext(store);