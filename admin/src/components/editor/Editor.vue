// 富文本编辑器组件，编辑内容的组件content
<template>
  <div>
    <div ref="myeditor" class="my-editor"></div>
  </div>
</template>
<script setup>
import { ref, onMounted, defineEmits ,defineProps } from "vue";
import { createEditor, createToolbar } from "@wangeditor/editor";
import "@wangeditor/editor/dist/css/style.css";
const myeditor = ref();
//定义子父传值
const emit = defineEmits(["event"]);
const editorConfig = {
  placeholder: "Type here...",
  minHeight: 300,
  minWidth: 900,
  width: "100%",
  // 用户操作导致内容发生变化后，自动调用onchange方法，把最新的内容作为参数传入，html就是用户操作后的内容
  onChange(editor) {
    const html = editor.getHtml();
    //   console.log('editor content', html)
    //子父传值
    emit("event", html);
  },
};
//定义父子传值
const props = defineProps({
  content: { type: String, default: "" }, // 作为子组件接收父组件传递的内容
});
//富文本编辑器初始化
onMounted(() => {
  if (!myeditor.value) return;

  // 1. 先创建编辑器实例
  const editor = createEditor({
    selector: myeditor.value,
    config: editorConfig,
  });

  // 2. 再创建工具栏（可选）
  const toolbar = createToolbar({
    selector: myeditor.value,
    editor: editor,
  });

  // 3. 设置样式
  myeditor.value.style.height = "300px";

  // 4. 初始化编辑器内容[可选:props的内容 和 编辑器设置初始值]
  props.content && editor.setHtml(props.content);
});
</script>
<style lang="scss" scoped>
::v-deep(.w-e-text-container) {
  width: 100% !important;
  max-width: 100% !important;
}
::v-deep(.w-e-scroll) {
  width: 100% !important;
  max-width: 100% !important;
}
.my-editor {
  height: 300px;
  min-height: 300px;

  min-width: 700px;
  width: 100%;
  border: 1px solid #ccc;
}
</style>
