<template>
  <div style="margin-bottom: 16px">
    <span style="margin-right: 16px">Change locale of components:</span>
    <a-radio-group v-model:value="selectedLang">
      <a-radio-button key="en" value="en">English</a-radio-button>
      <a-radio-button key="cn" value="cn">中文</a-radio-button>
    </a-radio-group>
  </div>

  <a-config-provider :locale="selectedLang === 'en' ? enUS : zhCN">
    <a-space
      direction="vertical"
      :size="[0, 16]"
      :style="{ width: '100%', paddingTop: '16px', borderTop: `1px solid ${token.colorBorder}` }"
    >
      <div
        :style="{
          width: '320px',
          border: `1px solid ${token.colorBorder}`,
          'border-radius': '8px',
        }"
      >
        <a-calendar :fullscreen="false" />
      </div>
    </a-space>
  </a-config-provider>
</template>

<script setup>
import { ref, watch } from 'vue'
import { theme } from 'ant-design-vue'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import enUS from 'ant-design-vue/es/locale/en_US'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import 'dayjs/locale/en'

const selectedLang = ref('en') // 使用语言标识字符串
watch(selectedLang, val => {
  dayjs.locale(val === 'en' ? 'en' : 'zh-cn')
})

const { token } = theme.useToken()
</script>
