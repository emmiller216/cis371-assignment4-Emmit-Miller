<template>
  <div class="baseBeverage"></div>
</template>

<script setup lang="ts"></script>

<style scoped>
.base-color:nth-child($color){
  background-color: $color;
}

.baseBeverage {
  position: relative;
  width: 100%;
  height: 100%;
  bottom: 0;
  @include base-color(input)
  animation: pour-tea 2s;
  z-index: 300;
  /* // border-radius: 0.05em 0.05em 2.2em 2.2em; */
}
</style>
