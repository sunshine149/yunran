import { createApp } from 'vue'

import 'font-awesome/css/font-awesome.min.css'

import constants from '@/common/constants'

import { createPinia } from 'pinia'


import router from '@/common/router'

//导入已封装好的服务端访问对象
import request from "@/common/request"

//导入防抖函数
import debounce from "@/common/debounce"

//导入快捷提示对象
import tip from "@/common/tip"

//加载提示组件初始化
import "@/common/sureLoading/loading"
//导入加载提示
import loading from "@/common/sureLoading"

//导入vant
import Vant from 'vant';
import 'vant/lib/index.css';



import App from './App.vue'

createApp(App).use(constants).use(createPinia()).use(router).use(request).use(debounce).use(tip).use(loading).use(Vant).mount('#app');


