<template>
  <div>
    <Beverage :isIced="currentTemp === 'Cold'" />
    <Creamer :isMilk="Creamer === 'Milk'"/>  
    <Creamer :isCream="Creamer === 'Cream'"/>  
    <Creamer :isHaH="Creamer === 'Half and Half'"/>  
    <Creamer :isnone="Creamer === 'No Cremer'"/>  
    <Syrup :isVan="Syrup === 'Vanilla'"/>  
    <Syrup :isCar="Syrup === 'Caramel'"/>
    <Syrup :isHaze="Syrup === 'Hazelnut'"/>
    <Syrup :isNone="Syrup === 'No Syrup'"/>
    <Base :isGTea="Base === 'Green Tea'"/>
    <Base :isBTea="Base === 'Black Tea'"/>
    <Base :isCof="Base === 'Coffee'"/>
    <ul>
      <li>
        <template v-for="temp in temps" :key="temp">
          <label>
            <input
            type="text"
            name = "Make Beverage"
            v-bind="recipe"/>
            <input
              type="radio"
              name="temperature"
              :id="`r${temp}`"
              :value="temp"
              v-model="currentTemp"
            />
            {{ temp }}
          </label>
        </template>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import Beverage from "./components/Beverage.vue";
import { temps, currentTemp } from "./stores/beverage";
import Creamer from "./Creamer.vue";
import Syrup from "./Syrup.vue";
</script>

<style lang="scss">
body,
html {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: #6e4228;
  background: linear-gradient(to bottom, #6e4228 0%, #956f5a 100%);
}
ul {
  list-style: none;
}
</style>
