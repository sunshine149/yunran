<template>
  <div
    style="width: 100%; font-size: 0.35rem; text-align: center; margin-top: 1rem"
  >
    路由<div v-if="$route.query && $route.query.toPath" style="color:red;margin:0.1rem 0rem;">{{$route.query.toPath}}</div>不存在！
  </div>
</template>