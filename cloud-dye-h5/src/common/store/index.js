import { defineStore } from 'pinia'
import {data,getters,actions} from "./store"


const useStore = defineStore('main', {
    state: () => data,
    getters,
    actions
});

const store = useStore();
store.init();

export default store;

