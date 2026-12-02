import PageNotFoundView from '@/views/PageNotFoundView.vue';
import type { RouteRecordRaw, Router } from 'vue-router';
import { parseTagQuery, parseTextQuery } from '@/scripts/tagQuery';
import { getScale, loadScale } from '@/scripts/scaleLoader';

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: {
      title: 'Home',
      fullscreen: true,
      hideHeader: true,
      metaHead: {
        summary: '提供免费的在线心理量表，帮助你了解不同心理测评工具。。',
        title: 'Scale',
        keywords: '心理量表,在线心理测评,心理测试,心理评估',
      },
    },
  },
  {
    path: '/scale/:id',
    name: 'scale',
    component: () => import('@/views/ScaleView.vue'),
    meta: {
      title: 'Scale',
    },
    props: true,
  },
  {
    path: '/scale',
    name: 'scale-index',
    component: () => import('@/views/ScaleIndexView.vue'),
    meta: {
      title: '量表列表',
      fullscreen: true,
      metaHead: {
        summary:
          '浏览、搜索并筛选本站收录的心理量表，了解量表信息并进行自我评估。结果仅供参考，不具有临床诊断意义。',
        title: '心理量表列表',
        keywords: '心理量表,心理测评,量表列表,在线自测,心理测试',
      },
    },
    props: (to) => ({
      includedTag: parseTagQuery(to.query['included-tag']),
      excludedTag: parseTagQuery(to.query['excluded-tag']),
      q: parseTextQuery(to.query.q),
    }),
  },
  {
    path: '/research/gbsq',
    name: 'research-gbsq',
    component: () => import('@/views/GbsqResearchView.vue'),
    meta: {
      title: 'GBSQ 来源考证',
      metaHead: {
        summary: '考证戈德堡双相筛查问卷（GBSQ）的原始出处、中文流传版本及常见名称和来源误传。',
        title: 'GBSQ 来源考证',
        keywords: 'GBSQ,戈德堡双相筛查问卷,BSQ,双相筛查问卷,量表考证',
      },
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: {
      title: '关于',
      metaHead: {
        summary: '了解 Scale 在线心理量表网站的项目介绍、作者说明、开源许可与使用免责声明。',
        title: '关于 Scale',
        keywords: '关于Scale,心理量表,项目介绍,开源,免责声明',
      },
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: '404',
    component: PageNotFoundView,
    meta: {
      title: 'Not Found',
    },
  },
];

const defaultTitle = 'Scale';
export function setupRouter(router: Router) {
  router.beforeEach((to) => {
    fullscreen.value = (to.meta.fullscreen as boolean) || false;
    hideHeader.value = (to.meta.hideHeader as boolean) || false;
  });
  router.beforeResolve(async (to) => {
    if (to.name === 'scale' && typeof to.params.id === 'string') {
      await loadScale(to.params.id);
    }
  });
  router.afterEach((to, _from, failure) => {
    if (failure) return;
    title.value =
      to.name === 'scale' && typeof to.params.id === 'string'
        ? (getScale(to.params.id)?.name ?? '量表加载失败')
        : (to.meta.title as string) || defaultTitle;
  });
}

export const title = ref(defaultTitle);
export const fullscreen = ref(false);
export const hideHeader = ref(false);
