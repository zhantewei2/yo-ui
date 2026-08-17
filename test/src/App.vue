<template>
  <div class="playground">
    <h1>yo-ui playground</h1>

    <section>
      <h2>Buttons</h2>
      <yo-btn color="primary" @click="onPrimary">Primary</yo-btn>
      <yo-btn color="secondary" @click="onSecondary">Secondary</yo-btn>
      <yo-btn color="gentle">Gentle</yo-btn>
    </section>

    <section>
      <h2>Input</h2>
      <yo-input v-model="text" label="Name" placeholder="Type something" />
      <p>value: {{ text }}</p>
    </section>

    <section>
      <h2>Checkbox</h2>
      <yo-checkbox v-model="checked">{{ checked ? 'checked' : 'unchecked' }}</yo-checkbox>
    </section>

    <section>
      <h2>Modal (manual)</h2>
      <yo-btn @click="state.modalOpen = true">Open modal</yo-btn>
      <yo-modal v-model:visible="state.modalOpen" title="Hello" :close="true">
        <p>Modal body content.</p>
      </yo-modal>
    </section>

    <section>
      <h2>Dropdown</h2>
      <yo-dropdown position="bottom" :assign-pos="undefined">
        <yo-btn>Toggle</yo-btn>
        <template #content>
          <div class="dropdown-body">Dropdown content</div>
        </template>
      </yo-dropdown>
    </section>

    <section>
      <h2>Image</h2>
      <yo-img
        src="https://picsum.photos/300/200"
        mode="cover"
        :style="{ width: '300px', height: '200px' }"
      />
    </section>

    <section>
      <h2>Utility functions (call from devtools)</h2>
      <pre>
// window.snack({ message: 'hello', type: 'info' })
// window.toast('Hi!', 1500)
// window.yoConfirm({ html: 'Sure?', title: 'Confirm', cb: async v => console.log(v) })
      </pre>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { yoConfirm, snack, toast } from '../../src/index.ts'

const text = ref('')
const checked = ref(false)

const state = reactive({
  modalOpen: false,
})

const onPrimary = () => snack({ message: 'Primary clicked', type: 'info' })
const onSecondary = () => toast('Secondary clicked', 1500)
</script>

<style>
.playground {
  max-width: 720px;
  margin: 0 auto;
  padding: 1.5rem;
  font-family: system-ui, sans-serif;
}
.playground section {
  padding: 1rem 0;
  border-top: 1px solid #eee;
}
.playground section:first-of-type {
  border-top: none;
}
.playground h2 {
  font-size: 1rem;
  margin: 0 0 0.75rem 0;
  color: #666;
}
.dropdown-body {
  padding: 1rem;
}
pre {
  background: #f5f5f5;
  padding: 0.75rem;
  border-radius: 6px;
  font-size: 0.85rem;
}
</style>