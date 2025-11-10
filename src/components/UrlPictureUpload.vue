<template>
  <div class="url-picture-upload">
    <a-input-group compact>
      <a-input v-model:value="fileUrl" style="width: calc(100% - 120px)" placeholder="请输入图片地址"/>
      <a-button type="primary" style="width:120px" :loading="loading" @click="handleUpload">Submit</a-button>
    </a-input-group>
    <div class="img-wrapper">
      <img v-if="picture?.url" :src="picture?.url" alt="avatar" />
    </div>
  </div>

</template>
<script lang="ts" setup>
import { ref } from 'vue';
import { PlusOutlined, LoadingOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import type { UploadChangeParam, UploadProps } from 'ant-design-vue';
import { uploadPictureUsingPost,uploadPictureByUrlUsingPost } from '@/api/pictureController.ts'

function getBase64(img: Blob, callback: (base64Url: string) => void) {
  const reader = new FileReader();
  reader.addEventListener('load', () => callback(reader.result as string));
  reader.readAsDataURL(img);
}

const fileList = ref([]);
const loading = ref<boolean>(false);
const imageUrl = ref<string>('');

interface Props {
  picture?: API.PictureVO
  onSuccess?: (newPicture: API.PictureVO) => void
}

const props = defineProps<Props>()

const fileUrl = ref<string>()


// const beforeUpload = (file: UploadProps['fileList'][number]) => {
//   const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
//   if (!isJpgOrPng) {
//     message.error('不支持上传该格式的图片，推荐jpg或png!');
//   }
//   const isLt2M = file.size / 1024 / 1024 < 2;
//   if (!isLt2M) {
//     message.error('上传图片不能大于2MB!');
//   }
//   return isJpgOrPng && isLt2M;
// };
const handleUpload = async ({ file }: any) =>{
  loading.value = true;
  try
  {
    const params: API.PictureUploadRequest= { fileUrl: fileUrl.value }
    if(props.picture){
      params.id = props.picture.id;
    }
      props.picture?{id : props.picture.id}:{};
    const res = await uploadPictureByUrlUsingPost(params)
    if (res.data.code === 0 && res.data.data){
      message.success("上传图片成功");
      //将上传的图片信息发给父组件
      props.onSuccess(res.data.data);
    }
  } catch(error) {
    console.log("图片上传失败",error);
    message.error("图片上传失败"+ error.message)

  }
}


</script>
<style scoped>
.url-picture-upload  {
  margin-top: 20px;
}
.url-picture-upload img{
  max-width: 100%;
  max-height: 480px;
}
.url-picture-upload .img-wrapper{
  text-align: center;
  margin-top: 20px;
}

</style>
