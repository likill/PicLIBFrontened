
<template>

    <div class="profile-card" role="region" aria-label="个人信息卡片">
      <!-- banner -->
      <div class="profile-banner" />

      <!-- avatar + basic -->
      <div class="profile-head">
        <a-avatar :src="userInfo.userAvatar" size="120" class="profile-avatar" />
        <div class="profile-name-wrap">
          <div class="profile-name-row">
            <h2 class="profile-name">{{ userInfo.userName || '未命名用户' }}</h2>
            <a-tooltip :title="roleTip">
              <a-tag class="role-tag" :color="roleColor">
                <span class="role-icon" aria-hidden>
                  <component :is="roleIcon" />
                </span>
                <span class="role-text">{{ roleLabel }}</span>
              </a-tag>
            </a-tooltip>
          </div>
          <div class="profile-meta">
            <span class="joined">加入时间 · {{ joinedFromNow }}</span>
            <span class="dot" />
            <span class="created-time">{{ joinedDate }}</span>
          </div>
        </div>
      </div>

      <!-- details -->
      <div class="profile-body">
        <a-descriptions bordered column="1" size="middle">
          <a-descriptions-item label="账号">
            <span class="mono">{{ userInfo.userAccount || '未填写' }}</span>
          </a-descriptions-item>

          <a-descriptions-item label="简介">
            <div class="desc-text">{{ userInfo.userProfile || '这个人很懒，什么也没留下～' }}</div>
          </a-descriptions-item>

          <a-descriptions-item label="更多信息">
            <div class="extra-grid">
              <div class="extra-item">
                <div class="extra-title">ID</div>
                <div class="extra-value">{{ userInfo.id ?? '-' }}</div>
              </div>
              <div class="extra-item">
                <div class="extra-title">状态</div>
                <div class="extra-value">
                  <a-tag :color="userInfo.isDelete ? 'red' : 'green'">
                    {{ userInfo.isDelete ? '已删除' : '正常' }}
                  </a-tag>
                </div>
              </div>
              <div class="extra-item">
                <div class="extra-title">最后编辑</div>
                <div class="extra-value">{{ lastEdit }}</div>
              </div>
              <div class="extra-item">
                <div class="extra-title">头像格式</div>
                <div class="extra-value">{{ avatarFormat }}</div>
              </div>
            </div>
          </a-descriptions-item>
        </a-descriptions>

        <div class="profile-actions">
          <a-button type="primary" @click="editVisible = true">编辑资料</a-button>
        </div>
      </div>
    </div>

    <!-- 编辑弹窗（可选） -->
    <a-modal v-model:visible="editVisible" title="编辑资料" :centered="true">
      <a-form layout="vertical">
        <a-form-item label="用户名">
          <a-input v-model:value="editForm.userName" placeholder="请输入用户名" />
        </a-form-item>

        <a-form-item label="简介">
          <a-textarea v-model:value="editForm.userProfile" :rows="3" />
        </a-form-item>

        <a-form-item label="头像 URL">
          <a-input v-model:value="editForm.userAvatar" placeholder="图片链接或 CDN 地址" />
        </a-form-item>
      </a-form>
    </a-modal>

</template>

<script lang="ts" setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useLoginUserStore } from '@/stores/useLoginUserStore.ts'
import { message } from 'ant-design-vue'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/zh-cn'
dayjs.extend(relativeTime)
dayjs.locale('zh-cn')

// Ant Design icons (按需用到的图标)
import { UserOutlined, CrownOutlined } from '@ant-design/icons-vue'

// Pinia store
const loginUserStore = useLoginUserStore()

// UI 状态
const size = ref<'small' | 'middle' | 'default'>('middle')
const editVisible = ref(false)

// 从 store 获取用户信息（computed 会在模板中自动解包）
// 正确写法
const userInfo = computed(() => loginUserStore.loginUser ?? {} as API.LoginUserVO)


// 加载用户（调用 pinia 的 fetchLoginUser）
const loadUser = async () => {
  try {
    await loginUserStore.fetchLoginUser()
  } catch (e) {
    message.error('获取用户信息失败')
  }
}

onMounted(() => {
  loadUser()
})

// 编辑表单（当用户打开编辑弹窗时，从 userInfo 拷贝）
const editForm = ref({
  userName: '',
  userAvatar: '',
  userProfile: '',
})

// 当 userInfo 更新时，保持 editForm 同步（但仅在弹窗未打开时自动同步）
watch(
  () => userInfo.value,
  (v) => {
    if (!editVisible.value && v) {
      editForm.value.userName = v.userName ?? ''
      editForm.value.userAvatar = v.userAvatar ?? ''
      editForm.value.userProfile = v.userProfile ?? ''
    }
  },
  { immediate: true }
)

// 角色显示相关
const roleLabel = computed(() => {
  const r = (userInfo.value.userRole ?? 'user').toLowerCase()
  return r === 'admin' ? '管理员' : '普通用户'
})
const roleColor = computed(() => (roleLabel.value === '管理员' ? 'green' : 'blue'))
const roleIcon = computed(() => (roleLabel.value === '管理员' ? CrownOutlined : UserOutlined))
const roleTip = computed(() => `身份：${roleLabel.value}`)

// 时间显示：加入时间 & 相对时间
const joinedDate = computed(() => {
  return userInfo.value.createTime ? dayjs(userInfo.value.createTime).format('YYYY-MM-DD') : '未知'
})
const joinedFromNow = computed(() => {
  return userInfo.value.createTime ? dayjs(userInfo.value.createTime).fromNow() : '未知'
})

// 其他展示友好项
const lastEdit = computed(() => {
  return userInfo.value.editTime ? dayjs(userInfo.value.editTime).format('YYYY-MM-DD HH:mm') : '无'
})
const avatarFormat = computed(() => {
  if (!userInfo.value.userAvatar) return '未知'
  const url = userInfo.value.userAvatar as string
  return url.split('.').pop()?.slice(0, 8) ?? '未知'
})


</script>

<style scoped>
/* 容器居中 */
.profile-page {
  display: flex;
  justify-content: center;
  padding: 28px 16px;
  background: linear-gradient(180deg, #f5f7fb 0%, #ffffff 100%);
  min-height: 100%;
}

/* 卡片 */
.profile-card {
  width: 100%;
  max-width: 1800px;
  background: linear-gradient(135deg, #ffffff 0%, #fbfdff 100%);
  border-radius: 14px;
  box-shadow: 0 12px 30px rgba(35, 52, 86, 0.08);
  overflow: hidden;
  transition: transform 220ms ease, box-shadow 220ms ease;
  border: 1px solid rgba(220, 230, 245, 0.6);
}
.profile-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 50px rgba(35, 52, 86, 0.12);
}

/* banner 区 */
.profile-banner {
  height: 110px;
  background: linear-gradient(90deg, #6dd5fa 0%, #2980b9 100%);
  filter: saturate(1.05);
}

/* 头像 + 名称行 */
.profile-head {
  display: flex;
  gap: 18px;
  align-items: center;
  padding: 0 28px;
  margin-top: -60px; /* 让头像悬浮到 banner 上方 */
}

/* avatar 样式 */
.profile-avatar {
  border: 6px solid #fff;
  box-shadow: 0 8px 20px rgba(41, 128, 185, 0.18);
  border-radius: 999px;
  transition: transform 220ms ease, box-shadow 220ms ease;
}
.profile-avatar:hover {
  transform: scale(1.03);
  box-shadow: 0 18px 40px rgba(41, 128, 185, 0.2);
}

/* 名称区域 */
.profile-name-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.profile-name-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.profile-name {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: #15304a;
}

.role-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  border-radius: 999px;
  padding: 4px 10px;
  box-shadow: 0 6px 18px rgba(19, 83, 122, 0.04);
}

.role-icon {
  display: inline-flex;
  font-size: 14px;
  line-height: 1;
  transform: translateY(-1px);
}

/* meta 行 */
.profile-meta {
  display: flex;
  gap: 10px;
  align-items: center;
  color: #66788a;
  font-size: 13px;
}

.joined {
  font-weight: 500;
}

/* 分割线后的主体内容 */
.profile-body {
  padding: 16px 24px 28px 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* 描述项内的自定义样式 */
.desc-text {
  color: #425a6b;
  line-height: 1.6;
  white-space: pre-wrap;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, "Roboto Mono", "Segoe UI Mono", monospace;
  color: #0b67a9;
}

/* 额外信息网格 */
.extra-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
.extra-item {
  display: flex;
  flex-direction: column;
}
.extra-title {
  font-size: 12px;
  color: #8b9aa8;
}
.extra-value {
  margin-top: 6px;
  font-weight: 600;
  color: #16304a;
}

/* 操作按钮对齐 */
.profile-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

/* 响应式：小屏幕堆叠 */
@media (max-width: 600px) {
  .profile-card {
    border-radius: 10px;
  }
  .profile-head {
    flex-direction: column;
    align-items: center;
    margin-top: -50px;
    padding: 0 16px;
    gap: 10px;
  }
  .profile-name-wrap {
    align-items: center;
    text-align: center;
  }
  .extra-grid {
    grid-template-columns: 1fr;
  }
  .profile-body {
    padding: 12px 16px 20px 16px;
  }
}
</style>


<!--<template>-->
<!--  <a-descriptions bordered title="个人信息" :size="size">-->
<!--    <a-descriptions-item label="账号">-->
<!--      {{ userInfo.userAccount || '未填写' }}-->
<!--    </a-descriptions-item>-->

<!--    <a-descriptions-item label="用户名">-->
<!--      {{ userInfo.userName || '未填写' }}-->
<!--    </a-descriptions-item>-->

<!--    <a-descriptions-item label="头像">-->
<!--      <a-avatar :src="userInfo.userAvatar" size="large" />-->
<!--    </a-descriptions-item>-->

<!--    <a-descriptions-item label="简介">-->
<!--      {{ userInfo.userProfile || '未填写' }}-->
<!--    </a-descriptions-item>-->

<!--    <a-descriptions-item label="用户角色">-->
<!--      <a-tag :color="userInfo.userRole === 'admin' ? 'green' : 'blue'">-->
<!--        {{ userInfo.userRole === 'admin' ? '管理员' : '普通用户' }}-->
<!--      </a-tag>-->
<!--    </a-descriptions-item>-->

<!--    <a-descriptions-item label="创建时间">-->
<!--      {{ userInfo.createTime ? dayjs(userInfo.createTime).format('YYYY-MM-DD HH:mm:ss') : '未知' }}-->
<!--    </a-descriptions-item>-->
<!--  </a-descriptions>-->
<!--</template>-->

<!--<script lang="ts" setup>-->
<!--import { onMounted, ref, computed } from 'vue'-->
<!--import { useLoginUserStore } from '@/stores/useLoginUserStore.ts'-->
<!--import dayjs from 'dayjs'-->
<!--import { message } from 'ant-design-vue'-->

<!--// 1️⃣ 获取 Pinia store-->
<!--const loginUserStore = useLoginUserStore()-->

<!--// 2️⃣ 直接使用 store 中的 loginUser（它是 ref！）-->
<!--const userInfo = computed(() => loginUserStore.loginUser)-->

<!--// 3️⃣ descriptions 大小-->
<!--const size = ref('default')-->

<!--// 4️⃣ 加载用户数据-->
<!--const loadUserInfo = async () => {-->
<!--  await loginUserStore.fetchLoginUser()-->
<!--  if (!loginUserStore.loginUser?.id) {-->
<!--    message.error('未登录或获取用户信息失败')-->
<!--  }-->
<!--}-->

<!--onMounted(() => {-->
<!--  loadUserInfo()-->
<!--})-->
<!--</script>-->
