(function () {
  "use strict";

  var I18N = {
    en: {
      "meta.title": "Qize Yang — Efficient AI Systems",
      "meta.description": "Qize Yang, PhD student at Tsinghua University, working on efficient AI systems, wafer-scale computing, and LLM training and inference.",
      "nav.primary": "Primary navigation",
      "nav.open": "Open navigation",
      "nav.close": "Close navigation",
      "nav.research": "Research",
      "nav.publications": "Publications",
      "nav.experience": "Experience",
      "nav.honors": "Honors",
      "nav.language": "Language",
      "nav.lightTheme": "Switch to light theme",
      "nav.darkTheme": "Switch to dark theme",

      "hero.eyebrow": "Efficient AI Systems · Tsinghua University",
      "hero.role": "PhD student, School of Integrated Circuits, Tsinghua University",
      "hero.advisor": "ThinkerLab, advised by Prof. Shouyi Yin and Prof. Yang Hu",
      "hero.intro": "I am a PhD student at Tsinghua University working on efficient AI systems. My research focuses on LLM training and inference systems, wafer-scale computing, communication optimization, and architecture-system co-design.",
      "hero.intro2": "I am interested in understanding how workload characteristics, memory hierarchy, interconnect design, and scheduling decisions affect end-to-end system efficiency.",
      "hero.email": "Email me",
      "hero.publications": "View publications",
      "hero.copyEmail": "Copy email address",
      "hero.cardLabel": "Research focus card",
      "hero.cardStatus": "Research focus",
      "hero.cardQuote": "Building faster systems for larger models.",
      "hero.cardLabelSmall": "Focus areas",
      "hero.tag1": "LLM Systems",
      "hero.tag2": "Wafer-Scale",
      "hero.tag3": "Collectives",
      "hero.tag4": "Co-Design",
      "hero.scroll": "Recent news",

      "section.newsKicker": "What's new",
      "section.news": "Recent News",
      "section.newsLead": "A quick look at the latest milestones.",
      "section.researchKicker": "Directions",
      "section.research": "Research Interests",
      "section.researchLead": "I work at the boundary of architecture and systems, where hardware constraints meet model workloads.",
      "section.publicationsKicker": "Selected work",
      "section.publications": "Selected Publications",
      "section.publicationsLead": "A selection of recent papers. Paper titles are kept in their original academic form.",
      "section.experienceKicker": "Journey",
      "section.experience": "Experience & Projects",
      "section.experienceLead": "Research collaborations and industry projects that shape my perspective.",
      "section.honorsKicker": "Recognition",
      "section.honors": "Honors",
      "section.honorsLead": "A few recognitions from the journey so far.",

      "news.item1": "Two HPCA 2026 papers on wafer-scale expert-parallel inference and physical-aware tensor partition mapping.",
      "news.item2": "Received CCF/ACM APPT Best Paper Award for segmentation-aware collective optimization.",
      "news.item3": "First-author ISCA 2025 paper on physical/logical topology co-design for network on wafer.",

      "research.title1": "LLM Systems",
      "research.desc1": "Efficient training and inference for ever-growing language models.",
      "research.title2": "Wafer-Scale Computing",
      "research.desc2": "Architecture, memory hierarchy, and network-on-wafer co-design.",
      "research.title3": "Communication",
      "research.desc3": "Collectives, topology-aware mapping, and interconnect efficiency.",
      "research.title4": "Architecture Co-Design",
      "research.desc4": "Scheduling, mapping, and tensor partitioning driven by workload traits.",

      "pub.meta1": "Qize Yang et al. · First author",
      "pub.meta2": "Qize Yang et al. · First author · Best Paper Award",
      "pub.meta3": "Integrated Circuits and Systems 2024 · Co-first author",
      "pub.meta7": "IEEE Circuits and Systems Magazine 2024",
      "pub.bestPaper": "Best Paper",
      "pub.paper": "Paper",
      "pub.code": "Code",

      "exp.title1": "Tencent Rhino-Bird Elite Talent Program / Qingyun Plan",
      "exp.desc1": "AI infrastructure.",
      "exp.title2": "Tencent Rhino-Bird Research Project",
      "exp.desc2": "GPU Scale-Up network protocol stack.",
      "exp.title3": "National Science and Technology Major Project",
      "exp.desc3": "Wafer-scale AI chip architecture.",
      "exp.title4": "ChangXin Memory Technologies Design AI Project",
      "exp.desc4": "AI agent for analog circuit design.",
      "exp.title5": "Huawei Terminal BG",
      "exp.desc5": "XY-serve inference framework optimization.",

      "honor.item1": "National Scholarship for Graduate Students",
      "honor.item2": "CCF/ACM APPT Best Paper Award",
      "honor.item3": "Tsinghua Graduate Social Practice Excellence Scholarship",
      "honor.item4": "CCF ChinaSys Top-Conference Paper Forum Invited Speaker",
      "honor.item5": "Tsinghua Friend – CXMT Talent Scholarship",
      "honor.item6": "Beijing Outstanding Graduate",

      "pub.meta9": "Qize Yang et al. · First author",
      "pub.detail": "Details",

      "detail.metaTitle": "Mesh-Rail — HPCA 2027 | Qize Yang",
      "detail.metaDescription": "Extended page for Towards Extreme Token/$ Optimized Training System, A Wafer-Scale Exploration, accepted at HPCA 2027.",
      "detail.back": "Back to publications",
      "detail.firstAuthor": "First author",
      "detail.title": "Towards Extreme Token/$ Optimized Training System",
      "detail.subtitle": "A Wafer-Scale Exploration",
      "detail.authors": "Qize Yang et al. · Tsinghua University",
      "detail.lead": "Mesh-Rail is a Token/$-driven, bottom-up design for wafer-scale LLM training systems, covering compute architecture, inter-wafer network, and wafer-edge IO allocation.",
      "detail.metric1": "Token/$ over GPU Clos",
      "detail.metric2": "Token/$ over RailX",
      "detail.metric3": "System scales evaluated",
      "detail.abstractKicker": "Abstract",
      "detail.abstractTitle": "Abstract",
      "detail.abstract": "The efficiency of large language model (LLM) training at scale depends not only on training throughput but also on the infrastructure cost required to achieve it. At system scale, wafer-scale chips (WSCs) offer a promising path to simultaneously improve training throughput and reduce infrastructure cost through dense integration and high-bandwidth, switchless on-wafer fabrics. However, simply replacing graphics processing unit (GPU) nodes with WSCs leaves much of their Token/$ potential unrealized. We present Mesh-Rail, a Token/$-driven, bottom-up design for wafer-scale LLM training systems. Using fine-grained performance and WSC models, Mesh-Rail first develops the WSC compute architecture by balancing intra-wafer tensor parallelism (TP), compute-die size, memory capacity, die-to-die (D2D) bandwidth, and cost. It then proposes the inter-wafer network from the resulting off-wafer traffic. With most TP traffic localized within the wafer, Mesh-Rail employs a cost-efficient direct-connect scale-up topology while a 2D rail-only scale-out network supports data-parallel (DP) synchronization. Mesh-Rail further allocates the shared wafer-edge input/output (IO) bandwidth by balancing exposed communication time against marginal network cost. Across the evaluated LLM workloads and the three system scales, Mesh-Rail achieves average Token/$ gains of 2.77× over GPU Clos and 2.09× over RailX, the state-of-the-art wafer-scale system architecture.",
      "detail.figuresKicker": "Key figures",
      "detail.figuresTitle": "Key Figures",
      "detail.figuresLead": "Selected figures from the paper, covering motivation, system modeling, architecture, and communication mechanisms.",
      "detail.fig1.alt": "Bottom-up design flow from compute architecture to network architecture",
      "detail.fig1.caption": "Bottom-up design process from compute architecture to network architecture for a Token/$-optimal wafer-scale system.",
      "detail.fig2.alt": "Modeled WSC architecture and physical integration",
      "detail.fig2.caption": "Overview of the modeled wafer-scale chip architecture and its physical integration.",
      "detail.fig3.alt": "Mesh-Rail architecture overview",
      "detail.fig3.caption": "Overview of the Mesh-Rail architecture: direct-connect scale-up within wafers and rail-only scale-out across wafers.",
      "detail.fig4.alt": "Hierarchical collective communication transformation",
      "detail.fig4.caption": "From hierarchical all-to-all to congestion-free all-gather, inter-chip all-to-all, and scatter.",

      "isca.metaTitle": "PD Constraint-aware NoW Co-Design — ISCA 2025 | Qize Yang",
      "isca.metaDescription": "Extended page for PD Constraint-aware Physical/Logical Topology Co-Design for Network on Wafer, ISCA 2025.",
      "isca.firstAuthor": "First author",
      "isca.title": "PD Constraint-aware Physical/Logical Topology Co-Design",
      "isca.subtitle": "for Network on Wafer",
      "isca.authors": "Qize Yang et al. · Tsinghua University",
      "isca.lead": "A ticktock co-design framework that jointly optimizes physical and logical topologies under wafer physical-design constraints.",
      "isca.metric1": "LLM training improvement",
      "isca.metric2": "Topology layers co-designed",
      "isca.metric3": "Network on Wafer",
      "isca.abstract": "As cluster scales for LLM training expand, waferscale chips, characterized by the high integration density and bandwidth, emerge as a promising approach to enhancing training performance. The role of Network on Wafer (NoW) is becoming increasingly significant, which puts an emphasis on two facts: physical and logical topology. However, existing networks fail to co-design both aspects. Additionally, physical topology typically focuses on optimizing communication or computation separately, neglecting opportunities to improve overall training performance. In this paper, we propose a physical design (PD) constraint-aware joint optimization strategy, developing mesh-switch physical topology and a dual-granularity logical topology. Mesh-switch leverages the high integration density of mesh and the efficient communication performance of fat tree, optimizing the allocation of on-chip communication and computation resources thoroughly considering the physical constraints of waferscale chips. Furthermore, we conduct a DSE algorithm to search for the optimal mesh-switch configuration. Based on the proposed physical topology, we design the most appropriate logical topology, and further enhance bandwidth utilization through a fine-grained overlap strategy. Evaluation results demonstrate that our NoW design achieves nearly a 2.39× performance improvement in LLM training compared to existing networks. Our comprehensive design approach, which integrates physical and logical topologies with constraint considerations, can also be applied to network designs in other contexts.",
      "isca.figuresLead": "Selected conceptual figures from the paper, covering motivation, design constraints, and topology architecture.",
      "isca.fig1.alt": "Ticktock co-design progress",
      "isca.fig1.caption": "The progress of physical and logical topology co-design for a network on wafer in a ticktock style.",
      "isca.fig2.alt": "PD constraints and co-design framework",
      "isca.fig2.caption": "The illustration of PD constraints of WSC and the methodology framework of the co-design process.",
      "isca.fig8.alt": "Mesh-switch hierarchy",
      "isca.fig8.caption": "Hierarchical architecture of the waferscale mesh-switch topology.",

      "appt.metaTitle": "Segmentation-Aware Collective — APPT 2025 | Qize Yang",
      "appt.metaDescription": "Extended page for Segmentation-Aware Optimization of Collective for Waferscale Chips, APPT 2025 Best Paper.",
      "appt.bestPaper": "Best Paper",
      "appt.title": "Segmentation-Aware Optimization of Collective",
      "appt.subtitle": "for Waferscale Chips",
      "appt.authors": "Qize Yang et al. · Tsinghua University",
      "appt.lead": "A segmentation-aware cost model and optimization framework for collective communication on waferscale chips.",
      "appt.metric1": "Communication overhead reduction",
      "appt.metric2": "Collective efficiency improvement",
      "appt.metric3": "Optimization dimensions",
      "appt.abstract": "Rapid scaling of large language models (LLMs) has led to an explosive increase in computation and communication demands, prompting interest in waferscale chips (WSCs). However, it suffers from inefficient collective communication due to the large diameter of the mesh network. Previous work improves bandwidth utilization via packet segmentation and pipeline scheduling, yet overlooks the trade-offs induced by segmentation configuration. In this work, we introduce a segmentation-aware cost model that extends the Alpha-Beta model to capture the connection between packet size, die-to-die (D2D) bandwidth, and pipeline depth. Based on this model, we propose an optimization framework that identifies optimal segmentation configuration and a pipeline scheduling strategy tailored to the dynamics of D2D bandwidth introduced by segmentation. Our approach reduces communication overhead by 73.43% and improves collective efficiency by 21.12% over SOTA algorithms.",
      "appt.figuresLead": "Selected conceptual figures from the paper, covering motivation, hardware background, and the optimization workflow.",
      "appt.fig1.alt": "Pipeline overlap with packet segmentation",
      "appt.fig1.caption": "Pipeline overlap strategy based on packet segmentation improves link utilization but reduces D2D bandwidth and increases latency.",
      "appt.fig2.alt": "WSC wiring and topology illustration",
      "appt.fig2.caption": "Illustration of WSC: limited wiring density and mesh physical topology caused by place-and-routing constraints.",
      "appt.fig5.alt": "Segmentation DSE pseudocode",
      "appt.fig5.caption": "Pseudocode of the segmentation-dimension design space exploration process.",

      "tmac.metaTitle": "TMAC — Integrated Circuits and Systems 2024 | Qize Yang",
      "tmac.metaDescription": "Extended page for TMAC: Training-Targeted Mapping and Architecture Co-Exploration for Wafer-Scale Chips.",
      "tmac.coFirst": "Co-first author",
      "tmac.title": "TMAC: Training-Targeted Mapping and Architecture Co-Exploration",
      "tmac.subtitle": "for Wafer-Scale Chips",
      "tmac.authors": "Huizheng Wang, Qize Yang et al. · Integrated Circuits and Systems",
      "tmac.lead": "An architecture-mapping co-exploration framework that integrates recomputation and flexible tensor partitioning for LLM training on wafer-scale chips.",
      "tmac.metric1": "Operator-centric encoding",
      "tmac.metric2": "Recomputation and tensor partition",
      "tmac.metric3": "Wafer-scale chip target",
      "tmac.abstract": "Transformer-based large language models (LLMs) have made significant strides in the field of artificial intelligence (AI). However, training these LLMs imposes immense demands on computational power and bandwidth for hardware systems. Wafer-scale chips (WSCs) offer a promising solution, yet they struggle with limited on-chip memory and complex tensor partitioning. To fully harness the high-bandwidth, low-latency on-chip interconnect benefits of WSCs and to alleviate the on-chip memory limitations, a specialized mapping and architecture co-exploration method is essential. Despite existing efforts in memory optimization and mapping, current approaches fall short for WSC scenarios. To bridge this gap, we introduce TMAC, an architecture-mapping co-exploration framework that integrates recomputation into the design space, fully exploiting optimization opportunities overlooked by existing works. Further, TMAC takes advantage of the superior on-chip interconnect performance of WSCs by incorporating a more flexible tensor partition scheme. TMAC then introduces a novel operator-centric encoding scheme (OCES) designed to comprehensively describe the mapping space for training LLMs. Unlike previous studies that focus solely on communication volume analysis based on mapping, TMAC explores the design space by evaluating the combined impact of mapping and architecture on training performance. However, fully accounting for these untapped optimization opportunities increases the complexity of the design space. To address this, we streamline the simulation process, reducing the time needed for exploration. Compared to AccPar, Deepspeed and Megatron, TMAC delivers a 3.1×, 2.9×, 1.6× performance gain. In terms of memory usage, TMAC requires 3.6×, 3.1× less memory than AccPar and Deepspeed, respectively and is comparable to Megatron's full recomputation method.",
      "tmac.figuresLead": "Selected conceptual figures from the paper, covering the WSC architecture, framework overview, and operator-centric encoding.",
      "tmac.fig2.alt": "Wafer-scale chip architecture",
      "tmac.fig2.caption": "The overall architecture of wafer-scale chips.",
      "tmac.fig4.alt": "TMAC framework block diagram",
      "tmac.fig4.caption": "The high-level block diagram of the TMAC framework.",
      "tmac.fig5.alt": "Operator-centric encoding scheme",
      "tmac.fig5.caption": "Operator-centric encoding scheme: from the forward operator graph to physical mapping.",

      "footer.updated": "Last updated: December 2026",
      "footer.credit": "Created by Deerflow",
      "footer.toTop": "Back to top",

      "toast.copied": "Email address copied",
      "toast.copyFailed": "Copy failed — please copy the email manually"
    },

    zh: {
      "meta.title": "Qize Yang — 高效 AI 系统研究",
      "meta.description": "Qize Yang，清华大学集成电路学院博士生，研究高效 AI 系统、晶圆级计算以及大模型训练与推理。",
      "nav.primary": "主导航",
      "nav.open": "打开导航菜单",
      "nav.close": "关闭导航菜单",
      "nav.research": "研究",
      "nav.publications": "论文",
      "nav.experience": "经历",
      "nav.honors": "荣誉",
      "nav.language": "语言",
      "nav.lightTheme": "切换到浅色主题",
      "nav.darkTheme": "切换到深色主题",

      "hero.eyebrow": "高效 AI 系统 · 清华大学",
      "hero.role": "清华大学集成电路学院博士生",
      "hero.advisor": "ThinkerLab，导师：尹首一教授、胡杨教授",
      "hero.intro": "我是清华大学集成电路学院的博士生，研究聚焦于高效 AI 系统，包括大模型训练与推理系统、晶圆级计算、通信优化以及架构-系统协同设计。",
      "hero.intro2": "我关注负载特征、存储层次、互连设计与调度决策如何共同影响端到端的系统效率。",
      "hero.email": "发送邮件",
      "hero.publications": "查看论文",
      "hero.copyEmail": "复制邮箱地址",
      "hero.cardLabel": "研究方向卡片",
      "hero.cardStatus": "当前研究方向",
      "hero.cardQuote": "为更大的模型构建更高效的系统。",
      "hero.cardLabelSmall": "关注领域",
      "hero.tag1": "大模型系统",
      "hero.tag2": "晶圆级计算",
      "hero.tag3": "集合通信",
      "hero.tag4": "协同设计",
      "hero.scroll": "最新动态",

      "section.newsKicker": "最新动态",
      "section.news": "近期新闻",
      "section.newsLead": "快速了解近期的重要进展。",
      "section.researchKicker": "研究方向",
      "section.research": "研究兴趣",
      "section.researchLead": "我工作在架构与系统的交叉处，关注硬件约束如何与模型负载相互作用。",
      "section.publicationsKicker": "代表性工作",
      "section.publications": "精选论文",
      "section.publicationsLead": "以下为近期代表性论文，论文标题保留原始学术形式。",
      "section.experienceKicker": "成长轨迹",
      "section.experience": "经历与项目",
      "section.experienceLead": "塑造我研究视野的科研合作与产业项目。",
      "section.honorsKicker": "学术荣誉",
      "section.honors": "荣誉与奖项",
      "section.honorsLead": "一路走来获得的部分认可。",

      "news.item1": "两篇 HPCA 2026 论文：晶圆级专家并行推理与物理感知张量划分映射。",
      "news.item2": "凭借面向晶圆级芯片的分段感知集合通信优化，获 CCF/ACM APPT 最佳论文奖。",
      "news.item3": "以第一作者发表 ISCA 2025 论文，研究晶圆上网络的物理/逻辑拓扑协同设计。",

      "research.title1": "大模型系统",
      "research.desc1": "面向持续增长的语言模型，构建高效的训练与推理系统。",
      "research.title2": "晶圆级计算",
      "research.desc2": "架构、存储层次与晶圆上网络的协同设计。",
      "research.title3": "通信优化",
      "research.desc3": "集合通信、拓扑感知映射与互连效率优化。",
      "research.title4": "架构协同设计",
      "research.desc4": "由负载特征驱动的调度、映射与张量划分。",

      "pub.meta1": "Qize Yang 等 · 第一作者",
      "pub.meta2": "Qize Yang 等 · 第一作者 · 最佳论文奖",
      "pub.meta3": "《集成电路与系统》2024 · 共同第一作者",
      "pub.meta7": "IEEE 电路与系统杂志 2024",
      "pub.bestPaper": "最佳论文",
      "pub.paper": "论文",
      "pub.code": "代码",

      "exp.title1": "腾讯犀牛鸟精英人才计划 / 青云计划",
      "exp.desc1": "AI 基础设施。",
      "exp.title2": "腾讯犀牛鸟科研项目",
      "exp.desc2": "GPU Scale-Up 网络协议栈。",
      "exp.title3": "国家科技重大专项",
      "exp.desc3": "晶圆级 AI 芯片架构。",
      "exp.title4": "长鑫存储 Design AI 项目",
      "exp.desc4": "面向模拟电路设计的 AI Agent。",
      "exp.title5": "华为终端 BG",
      "exp.desc5": "XY-serve 推理框架优化。",

      "honor.item1": "研究生国家奖学金",
      "honor.item2": "CCF/ACM APPT 最佳论文奖",
      "honor.item3": "清华大学研究生社会实践优秀奖学金",
      "honor.item4": "CCF ChinaSys 顶会论文论坛特邀报告人",
      "honor.item5": "清华大学-长鑫存储人才奖学金",
      "honor.item6": "北京市优秀毕业生",

      "pub.meta9": "Qize Yang 等 · 第一作者",
      "pub.detail": "延伸页",

      "detail.metaTitle": "Mesh-Rail — HPCA 2027 | Qize Yang",
      "detail.metaDescription": "HPCA 2027 论文《Towards Extreme Token/$ Optimized Training System, A Wafer-Scale Exploration》的延伸页，包含摘要与关键图。",
      "detail.back": "返回论文列表",
      "detail.firstAuthor": "第一作者",
      "detail.title": "面向极致 Token/$ 优化的训练系统",
      "detail.subtitle": "一项晶圆级探索",
      "detail.authors": "Qize Yang 等 · 清华大学",
      "detail.lead": "Mesh-Rail 是一种以 Token/$ 为驱动、自底向上的晶圆级 LLM 训练系统设计，覆盖计算架构、晶圆间网络与晶圆边缘 I/O 分配。",
      "detail.metric1": "相对 GPU Clos 的 Token/$",
      "detail.metric2": "相对 RailX 的 Token/$",
      "detail.metric3": "评估的系统规模",
      "detail.abstractKicker": "摘要",
      "detail.abstractTitle": "摘要",
      "detail.abstract": "大规模语言模型（LLM）训练的效率不仅取决于训练吞吐量，还取决于实现该吞吐量所需的基础设施成本。在系统尺度上，晶圆级芯片（WSC）凭借高密度集成以及高带宽、无交换的片上互连，为同时提升训练吞吐量和降低基础设施成本提供了一条有前景的路径。然而，简单地用 WSC 替换 GPU 节点，并不能充分释放其 Token/$ 潜力。我们提出 Mesh-Rail：一种以 Token/$ 为驱动、自底向上的晶圆级 LLM 训练系统设计。借助细粒度的性能模型与 WSC 模型，Mesh-Rail 首先通过平衡片内张量并行（TP）、计算芯粒尺寸、存储容量、芯粒间（D2D）带宽和成本，构建 WSC 计算架构；随后根据由此产生的片外流量设计晶圆间网络。由于大部分 TP 流量被限制在晶圆内部，Mesh-Rail 采用高成本效率的直连 scale-up 拓扑，并用二维 rail-only scale-out 网络支撑数据并行（DP）同步。Mesh-Rail 进一步在暴露通信时间与边际网络成本之间取得平衡，分配共享的晶圆边缘 I/O 带宽。在所评估的 LLM 负载和三种系统规模上，Mesh-Rail 相比 GPU Clos 平均获得 2.77× 的 Token/$ 增益，相比当前先进的晶圆级系统架构 RailX 平均获得 2.09× 的增益。",
      "detail.figuresKicker": "关键图",
      "detail.figuresTitle": "关键图",
      "detail.figuresLead": "从论文中选取的关键图，涵盖研究动机、系统建模、架构设计与通信机制。",
      "detail.fig1.alt": "从计算架构到网络架构的自底向上设计流程",
      "detail.fig1.caption": "从计算架构到网络架构的自底向上设计流程，面向 Token/$ 最优的晶圆级系统。",
      "detail.fig2.alt": "所建模的 WSC 架构与物理集成",
      "detail.fig2.caption": "所建模的晶圆级芯片架构与物理集成概览。",
      "detail.fig3.alt": "Mesh-Rail 架构总览",
      "detail.fig3.caption": "Mesh-Rail 架构总览：晶圆内采用直连 scale-up，晶圆间采用 rail-only scale-out。",
      "detail.fig4.alt": "分层集合通信的变换过程",
      "detail.fig4.caption": "从分层 all-to-all 变换为无拥塞的 all-gather、片间 all-to-all 与 scatter。",

      "isca.metaTitle": "物理/逻辑拓扑协同设计 — ISCA 2025 | Qize Yang",
      "isca.metaDescription": "ISCA 2025 论文《PD Constraint-aware Physical/Logical Topology Co-Design for Network on Wafer》的延伸页。",
      "isca.firstAuthor": "第一作者",
      "isca.title": "物理设计约束感知的物理/逻辑拓扑协同设计",
      "isca.subtitle": "面向晶圆上网络",
      "isca.authors": "Qize Yang 等 · 清华大学",
      "isca.lead": "一种 ticktock 协同设计框架，在晶圆物理设计约束下联合优化物理拓扑与逻辑拓扑。",
      "isca.metric1": "LLM 训练性能提升",
      "isca.metric2": "协同设计的拓扑层级",
      "isca.metric3": "晶圆上网络",
      "isca.abstract": "随着用于 LLM 训练的集群规模不断扩大，以高集成密度和高带宽为特征的晶圆级芯片成为提升训练性能的有前景路径。晶圆上网络（NoW）的作用愈发重要，其中物理拓扑和逻辑拓扑是两个关键因素。然而，现有网络未能对二者进行协同设计；此外，物理拓扑通常只单独优化通信或计算，忽略了提升整体训练性能的机会。本文提出一种物理设计（PD）约束感知的联合优化策略，发展出 mesh-switch 物理拓扑和双粒度逻辑拓扑。Mesh-switch 兼顾 mesh 的高集成密度与 fat tree 的高效通信性能，在充分考虑晶圆级芯片物理约束的前提下优化片上通信与计算资源分配。进一步地，我们采用 DSE 算法搜索最优 mesh-switch 配置。基于所提出的物理拓扑，我们设计最合适的逻辑拓扑，并通过细粒度重叠策略提升带宽利用率。评估结果表明，与现有网络相比，我们的 NoW 设计在 LLM 训练中实现了近 2.39× 的性能提升。这种融合物理与逻辑拓扑并考虑约束的综合设计方法，也可应用于其他场景的网络设计。",
      "isca.figuresLead": "从论文中选取的概念示意图，涵盖研究动机、设计约束与拓扑架构。",
      "isca.fig1.alt": "ticktock 协同设计演进过程",
      "isca.fig1.caption": "晶圆上网络物理/逻辑拓扑协同设计的 ticktock 演进过程。",
      "isca.fig2.alt": "PD 约束与协同设计框架",
      "isca.fig2.caption": "晶圆级芯片物理设计约束与协同设计方法框架。",
      "isca.fig8.alt": "mesh-switch 层级架构",
      "isca.fig8.caption": "晶圆级 mesh-switch 拓扑的层级架构。",

      "appt.metaTitle": "分段感知集合通信优化 — APPT 2025 | Qize Yang",
      "appt.metaDescription": "APPT 2025 最佳论文《Segmentation-Aware Optimization of Collective for Waferscale Chips》的延伸页。",
      "appt.bestPaper": "最佳论文",
      "appt.title": "面向晶圆级芯片的分段感知集合通信优化",
      "appt.subtitle": "Segmentation-Aware Optimization of Collective",
      "appt.authors": "Qize Yang 等 · 清华大学",
      "appt.lead": "一种面向晶圆级芯片集合通信的分段感知代价模型与优化框架。",
      "appt.metric1": "通信开销降低",
      "appt.metric2": "集合通信效率提升",
      "appt.metric3": "优化维度",
      "appt.abstract": "大规模语言模型（LLM）的快速扩展带来了爆炸式的计算与通信需求，使晶圆级芯片（WSC）受到关注。然而，由于 mesh 网络直径较大，其集合通信效率较低。已有工作通过数据包分段与流水线调度提升带宽利用率，却忽略了分段配置带来的权衡。本文提出一种分段感知代价模型，在 Alpha-Beta 模型基础上扩展，以刻画包大小、芯粒间（D2D）带宽与流水线深度之间的关系。基于该模型，我们提出优化框架，自动搜索最优分段配置，并针对分段引入的 D2D 带宽动态设计流水线调度策略。相比当前先进算法，我们的方法将通信开销降低 73.43%，集合通信效率提升 21.12%。",
      "appt.figuresLead": "从论文中选取的概念示意图，涵盖研究动机、硬件背景与优化流程。",
      "appt.fig1.alt": "数据包分段下的流水线重叠",
      "appt.fig1.caption": "基于数据包分段的流水线重叠策略可提升链路利用率，但会降低 D2D 带宽并增加时延。",
      "appt.fig2.alt": "WSC 布线与拓扑示意",
      "appt.fig2.caption": "晶圆级芯片示意图：布线密度受限，以及受布局布线约束形成的 mesh 物理拓扑。",
      "appt.fig5.alt": "分段维度 DSE 伪代码",
      "appt.fig5.caption": "分段维度设计空间探索流程的伪代码。",

      "tmac.metaTitle": "TMAC — Integrated Circuits and Systems 2024 | Qize Yang",
      "tmac.metaDescription": "论文《TMAC: Training-Targeted Mapping and Architecture Co-Exploration for Wafer-Scale Chips》的延伸页。",
      "tmac.coFirst": "共同第一作者",
      "tmac.title": "TMAC：面向训练目标的映射与架构协同探索",
      "tmac.subtitle": "面向晶圆级芯片",
      "tmac.authors": "Huizheng Wang、Qize Yang 等 · 《集成电路与系统》",
      "tmac.lead": "一种架构-映射协同探索框架，将重计算与灵活张量划分纳入晶圆级芯片上的 LLM 训练设计。",
      "tmac.metric1": "以算子为中心的编码",
      "tmac.metric2": "重计算与张量划分",
      "tmac.metric3": "晶圆级芯片目标",
      "tmac.abstract": "基于 Transformer 的大语言模型（LLM）在人工智能领域取得了显著进展。然而，训练这些 LLM 对硬件系统的计算能力和带宽提出了巨大需求。晶圆级芯片（WSC）是一种有前景的解决方案，但仍受限于片上存储容量和复杂的张量划分。为充分利用 WSC 高带宽、低时延的片上互连优势并缓解片上存储限制，需要专门的映射与架构协同探索方法。尽管已有工作在存储优化和映射方面做出努力，现有方法仍难以适配 WSC 场景。为此，我们提出 TMAC：一种架构-映射协同探索框架，将重计算纳入设计空间，充分挖掘已有工作忽略的优化机会。此外，TMAC 采用更灵活的张量划分方案，利用 WSC 优越的片上互连性能。随后，TMAC 引入以算子为中心的编码方案（OCES），用于全面描述 LLM 训练的映射空间。不同于仅基于映射分析通信量的研究，TMAC 通过评估映射与架构对训练性能的综合影响来探索设计空间。然而，充分利用这些未被挖掘的优化机会会显著增加设计空间复杂度。为此，我们简化仿真流程，缩短探索所需时间。相比 AccPar、DeepSpeed 和 Megatron，TMAC 分别实现 3.1×、2.9× 和 1.6× 的性能增益。在存储使用方面，TMAC 相比 AccPar 和 DeepSpeed 分别减少 3.6× 和 3.1× 的内存需求，并与 Megatron 的全重计算方法相当。",
      "tmac.figuresLead": "从论文中选取的概念示意图，涵盖 WSC 架构、框架总览与以算子为中心的编码。",
      "tmac.fig2.alt": "晶圆级芯片架构",
      "tmac.fig2.caption": "晶圆级芯片的整体架构。",
      "tmac.fig4.alt": "TMAC 框架模块图",
      "tmac.fig4.caption": "TMAC 框架的高层模块图。",
      "tmac.fig5.alt": "以算子为中心的编码方案",
      "tmac.fig5.caption": "以算子为中心的编码方案：从前向算子图到物理映射。",

      "footer.updated": "最后更新：2026 年 12 月",
      "footer.credit": "由 Deerflow 创建",
      "footer.toTop": "返回顶部",

      "toast.copied": "邮箱地址已复制",
      "toast.copyFailed": "复制失败，请手动复制邮箱"
    }
  };

  var STORAGE = {
    lang: "qy-site-language",
    theme: "qy-site-theme"
  };

  var EMAIL = "yqz23@mails.tsinghua.edu.cn";

  var root = document.documentElement;
  var langButtons = Array.prototype.slice.call(document.querySelectorAll(".lang-btn"));
  var themeToggle = document.querySelector(".theme-toggle");
  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var progressBar = document.querySelector(".scroll-progress span");
  var toTop = document.querySelector(".to-top");
  var toast = document.querySelector(".toast");
  var metaDescription = document.querySelector('meta[name="description"]');
  var metaThemeColor = document.querySelector('meta[name="theme-color"]');
  var heroCard = document.querySelector(".hero-card");
  var brand = document.querySelector(".brand");
  var copyEmailButton = document.querySelector(".copy-email");

  var currentLang = root.lang.indexOf("zh") === 0 ? "zh" : "en";
  var currentTheme = root.dataset.theme === "light" ? "light" : "dark";
  var toastTimer;
  var scrollTicking = false;

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* Storage may be unavailable in private browsing or file:// contexts. */
    }
  }

  function translate(key) {
    if (I18N[currentLang] && typeof I18N[currentLang][key] === "string") {
      return I18N[currentLang][key];
    }
    return I18N.en[key] !== undefined ? I18N.en[key] : key;
  }

  function setTextNodes() {
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      var value = translate(element.getAttribute("data-i18n"));
      if (typeof value === "string") {
        element.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
      element.setAttribute("aria-label", translate(element.getAttribute("data-i18n-aria")));
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (element) {
      element.setAttribute("title", translate(element.getAttribute("data-i18n-title")));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
      element.setAttribute("alt", translate(element.getAttribute("data-i18n-alt")));
    });

    if (brand) {
      brand.setAttribute("aria-label", translate("footer.toTop"));
    }
  }

  function updateLanguageButtons() {
    langButtons.forEach(function (button) {
      var isActive = button.getAttribute("data-lang") === currentLang;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function applyLanguage(lang, persist) {
    currentLang = lang === "zh" ? "zh" : "en";
    root.lang = currentLang === "zh" ? "zh-CN" : "en";

    setTextNodes();
    updateLanguageButtons();
    updateThemeLabels();
    updateNavToggleLabel();

    var body = document.body;
    var titleKey = body && body.getAttribute("data-page-title")
      ? body.getAttribute("data-page-title")
      : "meta.title";
    var descriptionKey = body && body.getAttribute("data-page-description")
      ? body.getAttribute("data-page-description")
      : "meta.description";

    document.title = translate(titleKey);
    if (metaDescription) {
      metaDescription.setAttribute("content", translate(descriptionKey));
    }

    if (persist !== false) {
      writeStorage(STORAGE.lang, currentLang);
    }
  }

  function updateThemeLabels() {
    if (!themeToggle) return;
    var label = currentTheme === "light" ? translate("nav.darkTheme") : translate("nav.lightTheme");
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
  }

  function applyTheme(theme, persist) {
    currentTheme = theme === "light" ? "light" : "dark";
    root.dataset.theme = currentTheme;

    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", currentTheme === "light" ? "#f6f8fc" : "#070b14");
    }

    updateThemeLabels();

    if (persist !== false) {
      writeStorage(STORAGE.theme, currentTheme);
    }
  }

  function updateNavToggleLabel() {
    if (!navToggle) return;
    var isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-label", translate(isOpen ? "nav.close" : "nav.open"));
  }

  function closeNav() {
    if (!navToggle || !navLinks) return;
    navToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
    updateNavToggleLabel();
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  function fallbackCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    var succeeded = false;
    try {
      succeeded = document.execCommand("copy");
    } catch (error) {
      succeeded = false;
    }
    document.body.removeChild(textarea);
    return succeeded;
  }

  function initReveal() {
    var elements = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (element) {
        element.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach(function (element) {
      observer.observe(element);
    });
  }

  function updateScrollState() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var percent = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = percent + "%";
    }

    if (toTop) {
      toTop.classList.toggle("is-visible", window.scrollY > 480);
    }

    var marker = window.scrollY + window.innerHeight * 0.38;
    var activeId = null;

    navAnchors.forEach(function (anchor) {
      var id = anchor.getAttribute("href").replace("#", "");
      var section = document.getElementById(id);
      if (section && section.offsetTop <= marker) {
        activeId = id;
      }
    });

    navAnchors.forEach(function (anchor) {
      anchor.classList.toggle(
        "is-active",
        activeId !== null && anchor.getAttribute("href") === "#" + activeId
      );
    });
  }

  function initScroll() {
    window.addEventListener(
      "scroll",
      function () {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(function () {
          updateScrollState();
          scrollTicking = false;
        });
      },
      { passive: true }
    );

    window.addEventListener("resize", updateScrollState);
    updateScrollState();
  }

  function initInteractions() {
    langButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyLanguage(button.getAttribute("data-lang"), true);
      });
    });

    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        applyTheme(currentTheme === "light" ? "dark" : "light", true);
      });
    }

    if (navToggle) {
      navToggle.addEventListener("click", function () {
        var isOpen = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
        navLinks.classList.toggle("is-open", !isOpen);
        updateNavToggleLabel();
      });
    }

    navAnchors.forEach(function (anchor) {
      anchor.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".site-header")) closeNav();
    });

    if (copyEmailButton) {
      copyEmailButton.addEventListener("click", function () {
        function finish(success) {
          showToast(translate(success ? "toast.copied" : "toast.copyFailed"));
        }

        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard
            .writeText(EMAIL)
            .then(function () {
              finish(true);
            })
            .catch(function () {
              finish(fallbackCopy(EMAIL));
            });
        } else {
          finish(fallbackCopy(EMAIL));
        }
      });
    }

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    if (heroCard && window.matchMedia("(hover: hover)").matches) {
      heroCard.addEventListener("pointermove", function (event) {
        var card = event.currentTarget || heroCard;
        if (!card) return;
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--pointer-x", event.clientX - rect.left + "px");
        card.style.setProperty("--pointer-y", event.clientY - rect.top + "px");
      });

      heroCard.addEventListener("pointerleave", function (event) {
        var card = event.currentTarget || heroCard;
        if (!card) return;
        card.style.setProperty("--pointer-x", "50%");
        card.style.setProperty("--pointer-y", "50%");
      });
    }
  }

  var savedLang = readStorage(STORAGE.lang);
  var savedTheme = readStorage(STORAGE.theme);

  applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : currentTheme, false);
  applyLanguage(
    savedLang === "zh" || savedLang === "en"
      ? savedLang
      : navigator.language && navigator.language.toLowerCase().indexOf("zh") === 0
        ? "zh"
        : "en",
    false
  );

  initInteractions();
  initReveal();
  initScroll();
})();
