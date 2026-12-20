<template>
  <Mug>
    <Cold v-if="isIced" />
    <Hot v-else />
    <Contents>
      <template v-slot:top>
        <Creamer v-if="Creamer" />
      </template>
      <template v-slot:mid>
        <Syrup v-if="Syrup"/>
        <Creamer v-else />
      </template>
      <template v-slot:bottom>
       <div id="beverage-container">
        <Base />
      </template>
    </Contents>
  </Mug>
</template>
<script setup lang="ts">
import Contents from "./Contents.vue";
import Mug from "./Mug.vue";
import { defineStore } from "pinia";
import tempretures from "../data/tempretures.json";
import bases from "../data/bases.json";
import creamers from "../data/creamers.json";
import syrups from "../data/syrups.json";
import Hot from "./Hot.vue";
import Cold from "./Cold.vue";
export const useBeverageStore = defineStore("BeverageStore", {
  state: () => ({
    temps: tempretures,
    currentTemp: tempretures[0],
  }),

  actions: {
    makeBeverage() {},
    showBeverage() {},
  },
  persist: true,
});
type Props = {
  isIced: boolean;
};
defineProps<Props>();
</script>


