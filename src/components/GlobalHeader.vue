<template>
  <div id="globalHeader">
    <a-row :wrap ="false">
      <a-col flex="150px">
<!--        可以点击图标跳转到-->
        <router-link to="/">
          <div class="title-bar">
            <img class="logo" src="../assets/logo.png" alt="logo">
            <div class="title">云图库</div>
          </div>
        </router-link>
      </a-col>
      <a-col flex="auto">
        <a-menu v-model:selectedKeys="current" mode="horizontal" :items="items" @click="doMenuClick"/>
      </a-col>
      <a-col flex="120px">
        <div v-if="loginUserStore.loginUser.id">

          <a-dropdown>
            <a-space>
              <a-avatar

                :size="46"
                :style="{ backgroundColor: getAvatarColor(loginUserStore.loginUser.userName) }"
              >
                {{ loginUserStore.loginUser.userName?.charAt(0) ?? '无' }}
              </a-avatar>
              <span style="font-size: 18px; font-weight: bold; color: #333; letter-spacing: 1px">
              {{ loginUserStore.loginUser.userName ?? "无名" }}
              </span>
            </a-space>

            <template #overlay>
              <a-menu>
                <a-menu-item @click="doLoginOut">
                  <LoginOutlined />
                  <a href="javascript:;">退出登录</a>
                </a-menu-item>
                <a-menu-item @click="doUserCenter">
                  <a href="javascript:;">用户中心</a>
                </a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
        </div>
        <div v-else>
          <a-button type="primary" href="/user/login">登录</a-button>
        </div>
      </a-col>
    </a-row>



  </div>
</template>
<script lang="ts" setup>
import { computed, h, ref } from 'vue'
import { HomeOutlined, GithubOutlined, SettingOutlined } from '@ant-design/icons-vue';
import { MenuProps ,message} from 'ant-design-vue';
import { useRouter } from 'vue-router'
import { useLoginUserStore } from '@/stores/useLoginUserStore.ts'
import { LoginOutlined, UsergroupAddOutlined,PictureOutlined} from '@ant-design/icons-vue';
import { userLogoutUsingPost } from '@/api/userController.ts'

//已经改为在权限校验文件中获取
const loginUserStore = useLoginUserStore()

const originItem = [
  {
    key: '/',
    icon: () => h(HomeOutlined),
    label: '主页',
    title: '主页',
  },
  {
    key: '/admin/userManage',
    icon: () => h(UsergroupAddOutlined),
    label: '用户管理',
    title: '用户管理',
  },
  {
    key: '/admin/pictureManage',
    icon: () => h(PictureOutlined),
    label: '图片管理',
    title: '图片管理',
  },
  {
    key: '/add_picture',
    icon: () => h(PictureOutlined),
    label: '创建图片',
    title: '创建图片',
  },
  {
    key: '/about',
    icon: () => h(SettingOutlined),
    label: '关于',
    title: '关于',
  },
  {
    key: 'github',
    icon: () => h(GithubOutlined),
    label: h('a', { href: 'https://github.com', target: '_blank' }, 'Github'),
    title: 'Github',
  },
]
const filterMenus = (menus = [] as MenuProps['items'] ) => {
  return menus?.filter((menu)=>{
    //管理员才能看到/admin开头的菜单
    if(menu?.key?.startsWith('/admin')){
      const loginUser = loginUserStore.loginUser;
      if(!loginUser || loginUser.userRole !=='admin'){
        return false;
      }
    }
    return true;
  })
}
//展示在过滤后的菜单的路由
const items = computed(() => filterMenus(originItem))
const router = useRouter();
const doMenuClick = ({ key }) => {
  router.push({
    path: key
  });
}
//当前要高亮的菜单项
const current = ref<string[]>([]);
router.afterEach((to, from) => {
  current.value = [to.path];
})

// 你可以根据用户名生成颜色，比如取用户名的 charCode 总和 hash 成一个颜色
function getAvatarColor(userName) {
  if (!userName) return '#999999'  // 默认灰色
  const hash = Array.from(userName).reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const colors = ['#ffbf00', '#1890ff', '#87d068', '#f56a00', '#7265e6', '#ff6f61']
  return colors[hash % colors.length]
}
//退出登录逻辑
const doLoginOut = async() => {
  const res = await userLogoutUsingPost()
  if(res.data.code === 0) {
    loginUserStore.setLoginUser({userName: '未登录'})
    message.success('退出登陆成功')
    await router.push('/user/login')
  }
  else{
    message.error("退出登陆失败"+res.data.message)
  }
}
const doUserCenter = async() => {
    await router.push('/user/userInformation')
}


</script>
<style>
#globalHeader .title-bar{
  display: flex;
  align-items: center;
}
.logo{
  height: 48px;
}
.title{
  margin-left: 16px;
  front-size: 18px;
  color: black;
}
</style>

