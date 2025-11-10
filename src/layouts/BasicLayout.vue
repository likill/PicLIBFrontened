<template>
  <div id="basicLayout">
    <a-layout style="min-height: 100vh"><!-- 100vh 表示 视口高度（Viewport Height）的 100%，即整个浏览器窗口的高度。-->
      <a-layout-header class="header"><glaobal-header/></a-layout-header>
      <a-layout-content class="content">
        <router-view />
      </a-layout-content>
      <a-layout-footer class="footer">
        云图库 by likill
      </a-layout-footer>
    </a-layout>
  </div>

</template>
<script setup lang="ts">
 import GlaobalHeader from '@/components/GlobalHeader.vue'
</script>
<!-- css样式--><!-- -->
<style scoped>
#basicLayout .header{
  background: white;
  padding-inline: 16px;
  margin-bottom:16px;
}
#basicLayout .content{
  background: linear-gradient(to right, white, #eae9e9);
  padding: 20px;
  margin-bottom: 26px;/*元素的底部与相邻元素之间的空白距离，为防止放大页面将content内容被footer遮盖*/
}
#basicLayout .footer{
  background-color: #d7d6d6;
  padding:16px;/* 设置内边距为 16px，增加内容与边框的间距 */
  text-align: right;
  position: fixed;/* 位置固定不动 */
  bottom: 0;
  left: 0;
  right: 0;
}
</style>
