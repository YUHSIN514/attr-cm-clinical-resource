import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://yuhsin514.github.io',
  base: '/attr-cm-clinical-resource',
  integrations: [
    starlight({
      title: 'ATTR-CM Clinical Resource',
      defaultLocale: 'root',
      locales: {
        root: {
          label: '繁體中文',
          lang: 'zh-TW',
        },
      },
      description: 'An evidence-based clinical resource for transthyretin amyloid cardiomyopathy.',
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        {
          label: '首頁',
          link: '/'
        },
        {
          label: '歷史發展',
          items: [
            {
              label: 'ATTR-CM 認識與診療的演進',
              link: '/history/overview/'
            }
          ]
        },
        {
          label: '影像',
          items: [
            {
              label: 'Echo · CMR · 核醫',
              link: '/imaging/overview/'
            }
          ]
        },
        {
          label: '臨床案例',
          items: [
            {
              label: '案例總覽',
              link: '/clinical-cases/overview/'
            },
            {
              label: '台灣 ATTR 文獻與病例',
              link: '/clinical-cases/taiwan/'
            }
          ]
        },
        {
          label: '臨床專題',
          items: [
            {
              label: '不明原因左心室增厚',
              link: '/clinical-topics/lv-wall-thickening/'
            },
            {
              label: '病理切片與類澱粉分型',
              link: '/clinical-topics/biopsy-pathology/'
            }
          ]
        },
        {
          label: '篩檢工具',
          items: [
            {
              label: '臨床預測工具',
              link: '/screening-referral/overview/'
            },
            {
              label: 'ATTR-CM 計分工具',
              link: '/screening-referral/calculator/'
            },
            {
              label: 'AI 輔助篩檢',
              link: '/screening-referral/ai-screening/'
            },
            {
              label: '瓣膜疾病／TEER',
              link: '/screening-referral/valvular-teer/'
            }
          ]
        },
        {
          label: '照護模式',
          items: [
            {
              label: '國際照護模式',
              link: '/care-models/overview/'
            }
          ]
        },
        {
          label: '指引與共識',
          items: [
            {
              label: '依年份瀏覽',
              link: '/guidelines/'
            },
            {
              label: 'ATTR-CM 專屬指引',
              link: '/guidelines/amyloidosis/'
            },
            {
              label: '心肌病變與鑑別診斷',
              link: '/guidelines/cardiomyopathies/'
            },
            {
              label: '心衰竭相關指引',
              link: '/guidelines/heart-failure/'
            }
          ]
        },
        {
          label: '研究與文獻',
          items: [
            {
              label: '文獻索引',
              link: '/research/'
            },
            {
              label: 'PYP 篩檢研究｜Tsutsui 2019',
              link: '/research/tsutsui-2019-pyp/'
            }
          ]
        },
        {
          label: 'Genetics & TTR Variants',
          items: [
            {
              label: '變異與檢測',
              link: '/genetics/overview/'
            }
          ]
        },
        {
          label: '治療與給付',
          items: [
            {
              label: 'Tafamidis｜台灣健保',
              link: '/treatment-reimbursement/tafamidis-taiwan-nhi/'
            }
          ]
        }
      ]
    })
  ]
});
