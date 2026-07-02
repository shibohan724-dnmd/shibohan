export type Locale = 'zh' | 'en'

export const translations = {
  zh: {
    hero: {
      line1: '设计始于理解',
      line2: '终于交付',
      intro:
        '专注界面与交互设计，把产品需求整理成清晰易用的页面方案。熟悉从原型到设计稿的完整流程，注重细节与落地协作。',
      scroll: '向下滚动，了解我的资料与作品',
      cta: '开始探索',
    },
    profile: {
      italic: 'About',
      title: '我的资料',
      subtitle: 'UI / UX · 移动端 · 网页界面',
      name: '施博瀚',
      role: '产品设计师',
      tagline: 'B+C 端界面 · 小程序 · 品牌官网',
      bio: '擅长把需求拆解成清晰的页面结构与视觉方案。能独立完成原型、视觉稿与基础设计规范，并与产品、开发顺畅协作推进交付。',
      skills: '专业技能',
      tools: '常用工具',
      avatarAlt: '施博瀚头像',
    },
    experience: {
      italic: 'Experience',
      title: '工作履历',
      subtitle: '从电气工程到数字产品设计，兼具严谨逻辑与界面设计实践',
      jobs: [
        {
          title: 'UI 设计师',
          period: '2024.01 – 至今',
          org: '深圳原构所科技有限公司',
          desc: '负责公司小程序、Web 平台及移动 App 的产品设计工作，独立完成从需求梳理、竞品分析、信息架构设计到交互设计、视觉设计及设计规范搭建的完整流程。具备从 0 到 1 的产品设计经验，能够平衡用户体验与业务目标，推动产品高效落地与持续迭代。',
        },
        {
          title: '电气设计师',
          period: '2020.05 – 2023.12',
          org: '广东西电动力科技股份有限公司',
          desc: '负责柴油发电机组控制系统的电气图纸设计，使用 AutoCAD 完成控制器与机组间的二次接线图设计及技术文档输出。工作过程中积累了严谨的逻辑分析能力、复杂信息梳理能力以及跨部门协作经验，为后续从事数字产品设计与用户体验设计奠定了扎实基础。',
        },
      ],
    },
    portfolio: {
      italic: 'Portfolio',
      title: '个人作品',
      subtitle: '产品与界面设计案例',
      viewCase: '查看案例',
      soon: '筹备中',
      works: [
        {
          title: 'knowee 在线课程平台',
          desc: '面向讲师与学员的在线课程平台，覆盖学习、授课、运营等 B+C 端核心流程，强调清晰的信息架构与一致的设计语言。',
          tags: ['B+C 端', 'UI/UX', '2025'],
        },
        {
          title: 'XXXX Coffee 点单小程序',
          desc: '咖啡门店点单微信小程序，聚焦选品、规格、支付与订单状态，在有限屏效下保持操作路径短、反馈明确。',
          tags: ['微信小程序', 'UI 设计', '2025'],
        },
        {
          title: 'KOVA Coffee 品牌官网',
          desc: '冷萃咖啡机品牌官网与电商页面，从品牌叙事、产品展示到订阅复购，构建完整的线上购买与会员体验。',
          tags: ['品牌官网', '电商页面', '2026'],
        },
        {
          title: '秉坤后台设计及规范',
          desc: 'PEKON 秉坤 B 端订货管理后台：设计目标、交互原则、经营看板、订单详情与组件规范，兼顾复杂业务与清晰操作体验。',
          tags: ['后台 UI', '企业系统', '2024'],
        },
      ],
    },
    aiIp: {
      italic: 'IP Generation Cases',
      title: 'IP生成案例',
      subtitle: '使用AI代码完成的 IP 设计练习——默认简略露出，感兴趣可点开查看完整案例',
      expandLabel: '展开完整案例',
      collapseLabel: '收起',
      tools: ['即梦', 'ChatGPT', 'Photoshop', 'Figma'],
      showcases: [
        {
          name: 'Coffy · 咖啡人',
          lead:
            '「Coffy」是我用 AI 完成的咖啡品牌 IP 练习：以咖啡杯为原型，从角色气质、三视图到工牌、杯套、胶带等周边物料，整理成可展示的 IP 全案版面。',
          highlights: [
            {
              label: '01',
              title: '设计初衷：把「一杯好咖啡」拟人化',
              body:
                '咖啡品牌需要的不只是产品图，而是一个能被记住的「陪伴者」。我以咖啡杯为原型，刻意保留圆润轮廓与暖白配色，传递轻松、日常、无距离感的气质——让用户第一眼就感到：这是一个友好、可亲近的咖啡品牌，而不是高高在上的精品符号。',
            },
            {
              label: '02',
              title: '设计思路：用表情建立情感连接',
              body:
                '单一主形象难以承载传播场景，因此先定义角色性格，再推导多视角与表情矩阵。目的是让 IP 在不同触点（海报、社交、包装）都能保持同一「人设」，同时通过表情变化传达惊喜、满足、治愈等情绪，强化品牌与用户的情感记忆。',
            },
            {
              label: '03',
              title: '品牌印象：从角色到可触达的体验',
              body:
                '周边物料不是「贴图」，而是把 IP 气质落到真实场景：工牌、杯套、胶带、立牌等，都在回答同一个问题——用户在线下接触品牌时，能否持续感受到 Coffy 的可爱与温度。这是从视觉符号到品牌体验的系统延展。',
            },
          ],
          imageAlt: 'Coffy 咖啡人 IP 全案',
          captions: ['主形象与品牌命名', '正视图 · 多角度与表情', '系列周边应用物料'],
        },
        {
          name: 'Slowy · 咖啡树懒',
          lead:
            '「Slowy」是一只头顶咖啡杯、浑身带着咖啡香气的小树懒。它不急着赶路，却总在帮人拾起生活里那些被轻轻错过的幸福——漂在水面放空、窝在云朵上小睡、捧杯吸一口热气的片刻。',
          highlights: [
            {
              label: '01',
              title: '设计初衷：用「慢」回应年轻人的情绪',
              body:
                '当下用户不缺效率，缺的是被允许慢下来的时刻。我选择树懒——天生象征「慢」的动物，再叠加咖啡杯与香气，把 IP 定位成「收集幸福瞬间的陪伴者」，而非催促消费的吉祥物。希望传递的品牌印象是：Chill、松弛、不焦虑，像朋友一样陪你放空。',
            },
            {
              label: '02',
              title: '设计思路：场景化姿态讲情绪故事',
              body:
                '漂在水面、窝在云朵、捧杯取暖——每个姿态对应一种可被共鸣的生活状态，而不是堆造型。配合丰富表情，让角色在海报、贴纸、短视频里都能讲小故事：慢一点没关系，不必时刻高效也值得被喜欢；咖啡是给自己留出时间的仪式。',
            },
            {
              label: '03',
              title: '品牌命名：Slowy 强化记忆与延展',
              body:
                'Slowy = Sloth + Slow，名字本身就在重复「慢」的品牌主张。寓意「总是慢半拍，却从不迟到属于自己的幸福」——让 IP 不止好看，还能成为品牌与年轻用户之间的情绪接口，后续做周边、联名、内容都有清晰的人设可依。',
            },
          ],
          imageAlt: 'Slowy 咖啡树懒 IP 多角度展示',
          captions: ['站姿多角度', '喝咖啡 · Sloffee', '云朵躺平 · 泡澡 · 游戏'],
        },
        {
          name: 'BOX RABBIT · 纸箱兔',
          lead:
            '「BOX RABBIT」是一只坐在棕色纸箱里的灰色毛绒兔子——纸箱是家的符号，也是品牌命名的视觉锚点。借助 AI 完成多视角 3D 定妆、漫画分镜与「BOX」「RABBIT」动感字标，探索潮玩 IP 的可识别性与延展性。',
          highlights: [
            {
              label: '01',
              title: '设计初衷：纸箱不是道具，是角色本身',
              body:
                '潮玩 IP 要在货架上被一眼认出。我把「兔子 + 纸箱」绑定为不可分割的整体——箱子既是家，也是名字里的 BOX。设计意图是让用户记住一个符号：坐在盒子里的兔子，而不是「一只普通的兔子和一个盒子」。',
            },
            {
              label: '02',
              title: '设计思路：用材质语言建立收藏欲',
              body:
                '灰毛绒、短耳、圆眼、蓬松尾巴——造型刻意向实体潮玩靠拢，3D 定妆强调可触摸的柔软感与重量感。目的是在视觉上先建立「值得被收藏、被摆上台面」的印象，为后续盲盒、陈列、联名留出实体化空间。',
            },
            {
              label: '03',
              title: '品牌延展：从角色到视觉系统',
              body:
                '漫画分镜把「BOX」「RABBIT」拆成动感字标，是在回答：IP 如何跨出单张海报，变成可重复使用的品牌资产。黑白分镜负责叙事张力，字标负责识别与传播——兼顾陈列的精致度与社交媒体的活力，形成可复制的视觉语言。',
            },
          ],
          imageAlt: 'BOX RABBIT 潮玩 IP 全案展示',
          captions: ['多视角 3D 定妆', '漫画分镜 · 动感字标', '正背面 · 陈列参考'],
        },
      ],
    },
    footer: {
      connectTitle: '一起聊聊？',
      intro:
        '专注于 UI/UX 设计与数字产品体验设计，致力于通过清晰的视觉表达和用户导向的设计思维，打造兼具商业价值与用户价值的产品体验。',
      navTitle: '导航',
      navHome: '首页',
      navAbout: '关于我',
      navPortfolio: '作品集',
      navAiIp: 'AI IP 案例',
      navExperience: '工作经验',
      contactTitle: '联系方式',
      phoneLabel: '手机：',
      emailLabel: '邮箱：',
      wechatLabel: 'WeChat：',
      newsletterTitle: '保持联系',
      copyEmail: '复制邮箱',
      copied: '已复制',
      wechat: 'WeChat',
      wechatQrAlt: '微信二维码',
      copyright: '© 2026 施博瀚 · Portfolio',
      terms: '使用条款',
      privacy: '隐私政策',
    },
    skills: [
      'UI 设计',
      '交互设计',
      '视觉设计',
      '移动端界面',
      '网页设计',
      '原型设计',
      '设计规范',
    ],
    tools: ['Figma', 'Photoshop', '即时设计', 'Notion', 'ChatGPT', '即梦', 'Cursor', 'Codex'],
    logoAlt: 'Shi Bohan',
  },
  en: {
    hero: {
      line1: 'Design starts with understanding',
      line2: 'ends with delivery',
      intro:
        'UI and interaction designer—turning product needs into clear, easy-to-use screens. Comfortable from wireframes to visual specs, with a focus on detail and smooth handoff.',
      scroll: 'Scroll down to explore my profile and works',
      cta: 'Start exploring',
    },
    profile: {
      italic: 'About',
      title: 'Profile',
      subtitle: 'UI / UX · Mobile · Web',
      name: 'Shi Bohan',
      role: 'Product Designer',
      tagline: 'B+C UI · Mini programs · Brand sites',
      bio: 'I break requirements into clear layouts and visual solutions. I deliver wireframes, high-fidelity UI, and basic design guidelines, and collaborate well with product and engineering.',
      skills: 'Skills',
      tools: 'Tools',
      avatarAlt: 'Shi Bohan avatar',
    },
    experience: {
      italic: 'Experience',
      title: 'Work History',
      subtitle: 'From electrical engineering to digital product design—rigorous logic meets UI practice',
      jobs: [
        {
          title: 'UI Designer',
          period: 'Jan 2024 – Present',
          org: 'Shenzhen Yuangou Institute Technology Co., Ltd.',
          desc: 'Product design for the company’s mini programs, web platforms, and mobile apps—end to end from requirements, competitive analysis, and information architecture to interaction design, visual design, and design guidelines. 0→1 experience; balancing user experience with business goals to ship efficiently and iterate.',
        },
        {
          title: 'Electrical Designer',
          period: 'May 2020 – Dec 2023',
          org: 'Guangdong Xidian Power Technology Co., Ltd.',
          desc: 'Electrical drawings for diesel generator control systems—secondary wiring between controllers and units in AutoCAD, plus technical documentation. Built rigorous logical thinking, complex information structuring, and cross-team collaboration—foundations that later supported digital product and UX work.',
        },
      ],
    },
    portfolio: {
      italic: 'Portfolio',
      title: 'Selected Works',
      subtitle: 'Product and UI design case studies',
      viewCase: 'View case',
      soon: 'Coming soon',
      works: [
        {
          title: 'knowee Course Platform',
          desc: 'Online course platform for instructors and learners—B+C flows for learning, teaching, and ops with clear IA and a unified UI system.',
          tags: ['B+C', 'UI/UX', '2025'],
        },
        {
          title: 'XXXX Coffee Mini Program',
          desc: 'WeChat mini program for café ordering—product pick, specs, payment, and order status with short paths and clear feedback.',
          tags: ['WeChat Mini Program', 'UI Design', '2025'],
        },
        {
          title: 'KOVA Coffee Website',
          desc: 'Brand site and e-commerce for a cold-brew coffee brand—from storytelling and PDP to subscription and member experience.',
          tags: ['Brand Site', 'E-commerce', '2026'],
        },
        {
          title: 'Pekon Admin & Guidelines',
          desc: 'PEKON B-side ordering admin—design goals, interaction principles, dashboards, order detail, and component guidelines for dense enterprise UI.',
          tags: ['Admin UI', 'Enterprise', '2024'],
        },
      ],
    },
    aiIp: {
      italic: 'IP Generation Cases',
      title: 'IP Generation Cases',
      subtitle: 'IP design practice built with AI Code—peek by default; tap any case to see the full story.',
      expandLabel: 'View full case',
      collapseLabel: 'Collapse',
      tools: ['Jimeng', 'ChatGPT', 'Photoshop', 'Figma'],
      showcases: [
        {
          name: 'Coffy · Coffee Mascot',
          lead:
            '“Coffy” is a coffee-brand IP practice built with AI—from character tone and turnarounds to badges, cup sleeves, and tape mockups in one presentation.',
          highlights: [
            {
              label: '01',
              title: 'Intent: personify “a good cup of coffee”',
              body:
                'A coffee brand needs more than product shots—it needs a memorable companion. I used a cup as the core form, with soft curves and warm white tones to signal ease, everyday life, and zero distance—so users feel a friendly, approachable brand, not an aloof premium label.',
            },
            {
              label: '02',
              title: 'Approach: expressions as emotional design',
              body:
                'One hero pose can’t cover every channel, so I defined character personality first, then built turnarounds and an expression matrix. The goal: one consistent “persona” across posters, social, and packaging, while varied expressions carry delight, satisfaction, and comfort—building emotional memory with users.',
            },
            {
              label: '03',
              title: 'Brand impression: from mascot to touchable experience',
              body:
                'Merch isn’t sticker art—it’s IP tone in real contexts: lanyards, sleeves, tape, signage all answer one question: when users meet the brand offline, do they still feel Coffy’s warmth and charm? That’s the shift from visual symbol to systematic brand experience.',
            },
          ],
          imageAlt: 'Coffy coffee mascot IP case',
          captions: ['Hero & naming', 'Turnarounds · expressions', 'Peripheral mockups'],
        },
        {
          name: 'Slowy · Coffee Sloth',
          lead:
            '“Slowy” is a coffee-scented sloth with a cup on its head—collecting small happy moments: floating on water, napping on clouds, sipping a warm cup.',
          highlights: [
            {
              label: '01',
              title: 'Intent: “slow” as an answer to how people feel',
              body:
                'Audiences don’t lack efficiency—they lack permission to slow down. I chose a sloth—an animal that already means “slow”—plus a coffee cup and aroma, positioning the IP as a collector of small happy moments, not a mascot pushing consumption. Brand impression: chill, relaxed, no anxiety—a friend for drifting and unwinding.',
            },
            {
              label: '02',
              title: 'Approach: poses that tell emotional stories',
              body:
                'Floating on water, napping on clouds, holding a warm cup—each pose maps to a relatable life state, not random styling. Rich expressions let the character tell micro-stories across posters, stickers, and short content: it’s okay to slow down; you don’t have to be efficient to be loved; coffee is ritual time for yourself.',
            },
            {
              label: '03',
              title: 'Naming: Slowy as memory and extension',
              body:
                'Slowy = Sloth + Slow—the name repeats the brand idea of “slow.” It means “always a beat behind, never late to your own happiness”—so the IP isn’t just cute, but an emotional bridge between brand and young users, with a clear persona for merch, collabs, and content.',
            },
          ],
          imageAlt: 'Slowy coffee sloth IP turnarounds',
          captions: ['Standing angles', 'Coffee · Sloffee', 'Cloud rest · bath · gaming'],
        },
        {
          name: 'BOX RABBIT · Box Bunny',
          lead:
            '"BOX RABBIT" is a soft grey plush rabbit sitting in a brown cardboard box—the box is home and the visual anchor for the name. Built with AI: multi-angle 3D renders, comic panels, and dynamic "BOX" / "RABBIT" marks exploring trendy-toy recognizability and extension.',
          highlights: [
            {
              label: '01',
              title: 'Intent: the box is the character, not a prop',
              body:
                'Designer-toy IP must read instantly on a shelf. I locked “rabbit + cardboard box” as one inseparable unit—the box is home and the BOX in the name. The goal: one symbol users remember—a rabbit sitting in its box—not “a rabbit next to a box.”',
            },
            {
              label: '02',
              title: 'Approach: material language that invites collecting',
              body:
                'Grey plush, short ears, round eyes, fluffy tail—form language aimed at physical toys. 3D renders stress soft, touchable weight so viewers feel “this belongs on a shelf or in a blind box” before any copy—opening space for display, retail, and collabs.',
            },
            {
              label: '03',
              title: 'Extension: from character to visual system',
              body:
                'Comic panels split “BOX” and “RABBIT” into dynamic marks—asking how IP moves beyond one poster into reusable brand assets. B&W panels carry narrative punch; logotype carries recognition and social spread—balancing display polish with shareable energy.',
            },
          ],
          imageAlt: 'BOX RABBIT designer toy IP presentation',
          captions: ['Multi-angle 3D renders', 'Comic panels · dynamic logos', 'Front/back · display reference'],
        },
      ],
    },
    footer: {
      connectTitle: "Let's connect",
      intro:
        'Focused on UI/UX and digital product experience design—using clear visual expression and user-centered thinking to build products with both business and user value.',
      navTitle: 'Navigation',
      navHome: 'Home',
      navAbout: 'About',
      navPortfolio: 'Portfolio',
      navAiIp: 'AI IP Case',
      navExperience: 'Work Experience',
      contactTitle: 'Contact',
      phoneLabel: 'Phone: ',
      emailLabel: 'Email: ',
      wechatLabel: 'WeChat: ',
      newsletterTitle: 'Stay in touch',
      copyEmail: 'Copy email',
      copied: 'Copied',
      wechat: 'WeChat',
      wechatQrAlt: 'WeChat QR code',
      copyright: '© 2026 Shibohan Shi · Portfolio',
      terms: 'Terms',
      privacy: 'Privacy',
    },
    skills: [
      'UI Design',
      'Interaction Design',
      'Visual Design',
      'Mobile UI',
      'Web Design',
      'Prototyping',
      'Design Guidelines',
    ],
    tools: ['Figma', 'Photoshop', 'JsDesign', 'Notion', 'ChatGPT', 'Jimeng', 'Cursor', 'Codex'],
    logoAlt: 'Shi Bohan',
  },
} as const

export type Translations = typeof translations.zh | typeof translations.en
