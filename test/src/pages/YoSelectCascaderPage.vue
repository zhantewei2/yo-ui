<template>
  <div class="page">
    <h1 class="page-title">YoSelectCascader 级联选择器</h1>
    <p class="lead">单选级联选择器：options 树驱动多列联动，modelValue 为根到叶子的 value 路径数组，支持 filterable 路径筛选。</p>

    <yo-card>
      <yo-card-header>基础级联（31 省数据 / 列最大高度与滚动）</yo-card-header>
      <div class="yo-card-body">
        <yo-select-cascader v-model="state.base" :options="options" placeholder="请选择省市区" />
        <div class="output">modelValue：{{ JSON.stringify(state.base) }}</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>默认 modelValue 回显 / separator / show-all-levels 仅末级显示</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <yo-select-cascader v-model="state.initial" :options="options" label="所在地区" placeholder="请选择" style="width: 260px" />
          <yo-select-cascader v-model="state.customSep" :options="options" separator=" - " placeholder="自定义分隔符" style="width: 260px" />
          <yo-select-cascader v-model="state.lastOnly" :options="options" :show-all-levels="false" label="仅末级" placeholder="仅显示末级 label" style="width: 240px" />
          <yo-select-cascader v-model="state.lastOnlyFilter" :options="options" filterable :show-all-levels="false" placeholder="仅末级 + filter" style="width: 240px" />
        </div>
        <div class="output">默认回显：{{ JSON.stringify(state.initial) }}｜仅末级 modelValue 仍是完整路径：{{ JSON.stringify(state.lastOnly) }}</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>filterable 路径筛选</yo-card-header>
      <div class="yo-card-body">
        <yo-select-cascader
          v-model="state.filter"
          :options="options"
          filterable
          placeholder="输入地区名或完整路径筛选"
          style="width: 280px"
        />
        <div class="output">选中路径：{{ JSON.stringify(state.filter) }}</div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>clear 清空（含 :clear="false" 对照）</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <yo-select-cascader v-model="state.clearDemo" :options="options" placeholder="hover 出现清空按钮" style="width: 240px" />
          <yo-select-cascader v-model="state.noClear" :options="options" :clear="false" placeholder="不可清空" style="width: 240px" />
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>size 尺寸</yo-card-header>
      <div class="yo-card-body">
        <div class="row">
          <yo-select-cascader
            v-for="s in sizeList"
            :key="s"
            v-model="state.sizeValues[s]"
            :options="options"
            :size="s"
            :placeholder="s"
            style="width: 200px"
          />
        </div>
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>禁用整框</yo-card-header>
      <div class="yo-card-body">
        <yo-select-cascader v-model="state.disabledDemo" :options="options" disabled style="width: 260px" />
      </div>
    </yo-card>

    <yo-card>
      <yo-card-header>open / close 事件观测</yo-card-header>
      <div class="yo-card-body">
        <yo-select-cascader
          v-model="state.eventValue"
          :options="options"
          placeholder="展开或收起观察事件"
          @open="state.lastEvent = 'open'"
          @close="state.lastEvent = 'close'"
        />
        <div class="output">最近事件：{{ state.lastEvent || '-' }}｜modelValue：{{ JSON.stringify(state.eventValue) }}</div>
      </div>
    </yo-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import type { YoSelectCascaderOption } from '../../../src'

type SizeName = 'mini' | 'small' | 'now' | 'medium' | 'strong' | 'large'

const sizeList: SizeName[] = ['mini', 'small', 'now', 'medium', 'strong', 'large']

const cities = (list: Array<[string, string, string, string]>): YoSelectCascaderOption[] =>
  list.map(([value, label, d1, d2]) => ({
    value,
    label,
    children: [
      { value: `${value}0`, label: d1 },
      { value: `${value}1`, label: d2 },
    ],
  }))

const options: YoSelectCascaderOption[] = [
  { value: 'bj', label: '北京市', children: cities([['bjc', '北京市', '朝阳区', '海淀区'], ['mtg', '门头沟区', '大峪街道', '城子街道']]) },
  { value: 'tj', label: '天津市', children: cities([['tjc', '天津市', '和平区', '南开区'], ['bhxq', '滨海新区', '塘沽街道', '汉沽街道']]) },
  { value: 'he', label: '河北省', children: cities([['sjz', '石家庄市', '长安区', '桥西区'], ['ts', '唐山市', '路南区', '路北区']]) },
  { value: 'sx', label: '山西省', children: cities([['ty', '太原市', '小店区', '迎泽区'], ['dt', '大同市', '平城区', '云冈区']]) },
  { value: 'nm', label: '内蒙古自治区', children: cities([['hhht', '呼和浩特市', '新城区', '赛罕区'], ['bt', '包头市', '昆都仑区', '青山区']]) },
  { value: 'ln', label: '辽宁省', children: cities([['sy', '沈阳市', '和平区', '沈河区'], ['dl', '大连市', '中山区', '西岗区']]) },
  { value: 'jl', label: '吉林省', children: cities([['cc', '长春市', '朝阳区', '南关区'], ['jlshi', '吉林市', '船营区', '昌邑区']]) },
  { value: 'hlj', label: '黑龙江省', children: cities([['heb', '哈尔滨市', '道里区', '南岗区'], ['qqhe', '齐齐哈尔市', '龙沙区', '建华区']]) },
  { value: 'sh', label: '上海市', children: cities([['shc', '上海市', '黄浦区', '徐汇区'], ['pdxq', '浦东新区', '陆家嘴街道', '花木街道']]) },
  { value: 'js', label: '江苏省', children: cities([['nj', '南京市', '玄武区', '秦淮区'], ['sz', '苏州市', '姑苏区', '工业园区']]) },
  { value: 'zj', label: '浙江省', children: cities([['hz', '杭州市', '西湖区', '余杭区'], ['nb', '宁波市', '海曙区', '江北区']]) },
  { value: 'ah', label: '安徽省', children: cities([['hf', '合肥市', '庐阳区', '蜀山区'], ['whu', '芜湖市', '镜湖区', '弋江区']]) },
  { value: 'fj', label: '福建省', children: cities([['fz', '福州市', '鼓楼区', '台江区'], ['xm', '厦门市', '思明区', '湖里区']]) },
  { value: 'jx', label: '江西省', children: cities([['nc', '南昌市', '东湖区', '西湖区'], ['jj', '九江市', '浔阳区', '濂溪区']]) },
  { value: 'sd', label: '山东省', children: cities([['jn', '济南市', '历下区', '市中区'], ['qd', '青岛市', '市南区', '市北区']]) },
  { value: 'ha', label: '河南省', children: cities([['zz', '郑州市', '金水区', '二七区'], ['ly', '洛阳市', '西工区', '涧西区']]) },
  { value: 'hb', label: '湖北省', children: cities([['wh', '武汉市', '江岸区', '武昌区'], ['yc', '宜昌市', '西陵区', '伍家岗区']]) },
  { value: 'hn', label: '湖南省', children: cities([['cs', '长沙市', '芙蓉区', '岳麓区'], ['zzs', '株洲市', '天元区', '荷塘区']]) },
  { value: 'gd', label: '广东省', children: cities([['gz', '广州市', '天河区', '越秀区'], ['szs', '深圳市', '福田区', '南山区']]) },
  { value: 'gx', label: '广西壮族自治区', children: cities([['nn', '南宁市', '青秀区', '兴宁区'], ['gl', '桂林市', '秀峰区', '象山区']]) },
  { value: 'hi', label: '海南省', children: cities([['hk', '海口市', '龙华区', '美兰区'], ['syh', '三亚市', '吉阳区', '天涯区']]) },
  { value: 'cq', label: '重庆市', children: cities([['cqc', '重庆市', '渝中区', '江北区'], ['wanz', '万州区', '高笋塘街道', '太白街道']]) },
  { value: 'sc', label: '四川省', children: cities([['cd', '成都市', '锦江区', '武侯区'], ['my', '绵阳市', '涪城区', '游仙区']]) },
  { value: 'gz', label: '贵州省', children: cities([['gy', '贵阳市', '云岩区', '南明区'], ['zunyi', '遵义市', '红花岗区', '汇川区']]) },
  { value: 'yn', label: '云南省', children: cities([['km', '昆明市', '五华区', '盘龙区'], ['dlu', '大理市', '下关街道', '大理镇']]) },
  { value: 'xz', label: '西藏自治区', children: cities([['ls', '拉萨市', '城关区', '堆龙德庆区'], ['rkz', '日喀则市', '桑珠孜区', '南木林县']]) },
  { value: 'sn', label: '陕西省', children: cities([['xa', '西安市', '雁塔区', '碑林区'], ['bjg', '宝鸡市', '渭滨区', '金台区']]) },
  { value: 'gs', label: '甘肃省', children: cities([['lz', '兰州市', '城关区', '七里河区'], ['jyg', '嘉峪关市', '雄关区', '镜铁区']]) },
  { value: 'qh', label: '青海省', children: cities([['xn', '西宁市', '城东区', '城西区'], ['hd', '海东市', '乐都区', '平安区']]) },
  { value: 'nx', label: '宁夏回族自治区', children: cities([['ycs', '银川市', '兴庆区', '金凤区'], ['szs2', '石嘴山市', '大武口区', '惠农区']]) },
  { value: 'xj', label: '新疆维吾尔自治区', children: cities([['ur', '乌鲁木齐市', '天山区', '沙依巴克区'], ['klmy', '克拉玛依市', '克拉玛依区', '独山子区']]) },
]

const state = reactive({
  base: [] as string[],
  initial: ['zj', 'hz', 'hz0'] as string[],
  customSep: ['zj', 'nb', 'nb0'] as string[],
  lastOnly: ['zj', 'hz', 'hz0'] as string[],
  lastOnlyFilter: ['zj', 'hz', 'hz1'] as string[],
  filter: [] as string[],
  clearDemo: ['bj', 'bjc', 'bjc0'] as string[],
  noClear: ['zj', 'nb', 'nb0'] as string[],
  disabledDemo: ['zj', 'hz', 'hz0'] as string[],
  eventValue: [] as string[],
  lastEvent: '',
  sizeValues: {
    mini: [],
    small: [],
    now: [],
    medium: [],
    strong: [],
    large: [],
  } as Record<SizeName, string[]>,
})
</script>

<style scoped>
.page {
  max-width: 860px;
}
.page-title {
  font-size: 26px;
  font-weight: 700;
  margin: 0 0 8px;
}
.lead {
  color: var(--color-font-content);
  font-size: 14px;
  margin: 0 0 24px;
}
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.output {
  margin-top: 12px;
  font-size: 13px;
  color: var(--color-font-des);
}
</style>
