/**
 * 加载提示
 * 作者：夏冬琦 2021-08
 */

import { createApp } from 'vue';
import LoadingApp from './LoadingApp.vue'

const loadingApp = createApp(LoadingApp);
const loading_ = loadingApp.mount(document.createElement('div'));
document.body.appendChild(loading_.$el);