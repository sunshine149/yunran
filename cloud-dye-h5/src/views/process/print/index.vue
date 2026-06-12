<template>
  <van-sticky>
    <van-nav-bar
      title="印花"
      left-text="返回"
      left-arrow
      @click-left="$router.replace('/home')"
    />
    <van-tabs v-model:active="active" animated @change="onChange">
      <van-tab title="待印花"></van-tab>
      <van-tab title="全部"></van-tab>
    </van-tabs>
  </van-sticky>
  <div style="height: 0.1rem"></div>

  <common-group :descObj="descObj" ref="commonGroupRef"></common-group>
</template>


<script setup >
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { tip, get, post, del, removeLocalToken, store } from "@/common";
import CommonGroup from "@/components/common-group.vue";

const commonGroupRef = ref();

const active = ref(0);
const onChange = (index, title) => {
  if (index == 0) {
    commonGroupRef.value.refresh({ pd_id: 1020, pageNo: 1 });
  } else {
    commonGroupRef.value.refresh({ pageNo: 1 });
  }
};

const descObj = {
  urlMark: "print",

  previousPdIds: [1020, 1030],
  defaultQueryPdIds: "1020,1030",
  currentPdId: 1040,

  previousNode: [
    {
      colLabel: "前处理量",
      colProp: "pretreat_num",
    },
    {
      colLabel: "染色量",
      colProp: "dye_num",
    },
  ],
  currentNode: {
    colLabel: "印花量",
    colProp: "print_num",
  },
};
</script>

<style scoped >
</style>