export const siteNav = [
  { label: "首页", href: "#home" },
  { label: "关于我", href: "#about" },
  { label: "项目", href: "#projects" },
  { label: "技能", href: "#skills" },
  { label: "教育与荣誉", href: "#awards" },
  { label: "联系", href: "#contact" },
];

export const heroProfile = {
  name: "郑烜东作品集",
  title: "郑烜东｜机械与机器人方向作品集",
  summary: "面向机械结构设计、机器人系统集成与伺服驱动仿真方向的项目展示",
  highlights: [
    { value: "SWJTU", label: "西南交通大学" },
    { value: "机械设计", label: "制造及其自动化" },
    { value: "机器人", label: "结构设计与样机调试" },
    { value: "Simulink", label: "伺服驱动仿真" },
  ],
};

export type ProjectGalleryImage = {
  src: string;
  caption: string;
};

export type ProjectVideo = {
  src: string;
  title: string;
  description: string;
};

export type ProjectResultCard = {
  title: string;
  description: string;
};

export type ProjectTechnicalSection = {
  title: string;
  items: string[];
  images?: ProjectGalleryImage[];
};

export type Project = {
  id: string;
  title: string;
  type: string;
  period: string;
  summary: string;
  role: string;
  tags: string[];
  results: string[];
  coverImage: string;
  videoPoster: string;
  featured: boolean;
  cardDescription: string;
  metrics: { label: string; value: string }[];
  keyResults: ProjectResultCard[];
  primaryVideos: ProjectVideo[];
  moreVideos: ProjectVideo[];
  keyImages: ProjectGalleryImage[];
  moreImages: ProjectGalleryImage[];
  technicalDetails: {
    background: string;
    solution: string;
    highlights: string[];
    debugging: string;
    sections?: ProjectTechnicalSection[];
  };
};

export const projects: Project[] = [
  {
    id: "rubiks-robot",
    title: "三阶魔方快速复原机器人结构设计与样机实现",
    type: "机器人结构设计",
    period: "2024.09 - 2025.07",
    summary: "面向三阶魔方快速复原任务的机器人样机项目",
    role: "机械结构设计、零件选型、3D 打印结构件设计、装配调试",
    tags: ["机械结构", "执行机构", "步进电机", "推拉式电磁铁", "USB 摄像头", "3D 打印", "样机调试"],
    results: ["完成三阶魔方快速复原样机", "获得中国大学生机器人创意大赛省级二等奖"],
    coverImage: "/images/rubik/newcover.jpg",
    videoPoster: "/images/rubik/newcover.jpg",
    featured: true,
    cardDescription:
      "完成机器人结构设计、执行机构搭建、摄像头固定模块设计、3D 打印样机制作与实物装配调试。",
    metrics: [
      { label: "项目类型", value: "实物样机" },
      { label: "核心执行", value: "电机 + 电磁铁" },
      { label: "项目成果", value: "省级二等奖" },
    ],
    keyResults: [
      { title: "样机落地", description: "完成机器人结构设计与实物装配。" },
      { title: "执行机构", description: "采用电机 + 推拉式电磁铁实现旋转与夹紧。" },
      { title: "视觉采集", description: "设计 USB 摄像头固定模块。" },
      { title: "竞赛成果", description: "获得中国大学生机器人创意大赛省级二等奖。" },
    ],
    primaryVideos: [
      {
        src: "/videos/rubik/Rubiks_Cube_Robot_Solving_Demo1.mp4",
        title: "复原演示 1",
        description: "展示机器人完成三阶魔方复原任务的运行过程。",
      },
      {
        src: "/videos/rubik/Rubiks_Cube_Robot_Solving_Demo2.mp4",
        title: "复原演示 2",
        description: "从另一视角展示样机执行复原动作的稳定性。",
      },
    ],
    moreVideos: [
      {
        src: "/videos/rubik/Rubiks_Cube_Robot_Detail_Showcase.mp4",
        title: "机构细节展示",
        description: "展示夹持结构、摄像头模块和整机装配效果。",
      },
      {
        src: "/videos/rubik/Rubiks_Cube_Robot_Internal_Demo.mp4",
        title: "内部结构与调试展示",
        description: "展示内部布局、执行机构和调试过程。",
      },
    ],
    keyImages: [
      {
        src: "/images/rubik/newcover.jpg",
        caption: "三阶魔方快速复原机器人实物图",
      },
      {
        src: "/images/rubik/rubik-cad-01.png",
        caption: "执行机构正视 CAD 结构图",
      },
      {
        src: "/images/rubik/rubik-cad-02.png",
        caption: "机器人整体三维 CAD 模型",
      },
      {
        src: "/images/rubik/rubik-annotated.png",
        caption: "摄像头、补光灯、电机、电磁铁与上电开关标注图",
      },
    ],
    moreImages: [
      {
        src: "/images/rubik/rubik-gripper.jpg",
        caption: "电机与推拉式电磁铁组成的夹持执行机构",
      },
      {
        src: "/images/rubik/rubik-camera-module.png",
        caption: "USB 摄像头固定模块与视觉采集结构",
      },
      {
        src: "/images/rubik/rubik-arm-closeup.png",
        caption: "魔方机器人手臂执行机构局部结构",
      },
      {
        src: "/images/rubik/rubik-arm-annotated.png",
        caption: "推块、电磁铁、轴承槽与联轴器组成的关键轴系结构",
      },
    ],
    technicalDetails: {
      background:
        "该项目面向三阶魔方快速复原任务，目标是在有限空间内完成魔方姿态固定、面旋转、夹紧释放与视觉采集，为上位机识别和求解提供稳定的实体执行平台。",
      solution:
        "整体结构采用紧凑型布局，通过步进电机负责旋转动作，推拉式电磁铁负责夹紧与释放；结合 3D 打印结构件完成多轮迭代，兼顾装配空间、线束布置和维护便利性。",
      highlights: [
        "电机与推拉式电磁铁组合实现旋转与夹紧动作，结构路径清晰。",
        "USB 摄像头固定模块提升图像采集稳定性，便于上位机识别。",
        "45 度倾斜式整机布局减小占地，并为电源、驱动模块和线束留出空间。",
        "通过 3D 打印快速验证结构件，持续优化装配间隙和动作可靠性。",
      ],
      debugging:
        "项目经历了多轮结构更新、装配校准和动作联调，最终完成三阶魔方快速复原演示，并获得中国大学生机器人创意大赛省级二等奖。",
      sections: [
        {
          title: "手臂执行机构与关键轴系设计",
          items: [
            "针对魔方复原过程中夹持、释放和旋转动作的需求，项目中设计了集成推块、电磁铁、轴承槽和联轴器的手臂执行机构。电磁铁用于提供推拉动作，推块将直线运动传递至夹持端，轴承槽用于支撑旋转部件并改善运动稳定性，联轴器用于连接驱动端与关键轴系。通过 SolidWorks 建模和装配验证，对机构安装位置、内部空间和运动干涉进行了检查，为后续 3D 打印、实物装配和调试提供结构基础。",
          ],
          images: [
            {
              src: "/images/rubik/rubik-arm-closeup.png",
              caption: "魔方机器人手臂执行机构局部结构",
            },
            {
              src: "/images/rubik/rubik-arm-annotated.png",
              caption: "推块、电磁铁、轴承槽与联轴器组成的关键轴系结构",
            },
          ],
        },
      ],
    },
  },
  {
    id: "quadcopter-platform",
    title: "四旋翼无人机平台搭建与系统集成",
    type: "机器人系统集成",
    period: "2024.04 - 2025.04",
    summary: "面向四旋翼无人机平台的整机搭建、动力集成与飞行测试项目",
    role: "参与四旋翼平台整体搭建、动力系统集成、机载电子模块安装、供电线束整理与飞行测试",
    tags: ["四旋翼平台", "动力系统集成", "机载电子模块", "供电与线束", "整机调试", "飞行测试"],
    results: ["完成四旋翼平台搭建与动力系统集成", "完成机载电子模块安装与供电线束整理", "配合完成整机调试和飞行测试"],
    coverImage: "/images/drone/drone-oblique.jpg",
    videoPoster: "/images/drone/drone-oblique.jpg",
    featured: true,
    cardDescription:
      "围绕四旋翼平台搭建、动力系统集成、机载电子模块安装、供电与线束整理、整机调试和飞行测试展开。",
    metrics: [
      { label: "项目类型", value: "系统集成" },
      { label: "平台形式", value: "四旋翼" },
      { label: "验证方式", value: "飞行测试" },
    ],
    keyResults: [
      { title: "平台搭建", description: "完成四旋翼无人机机架搭建与整机装配。" },
      { title: "动力集成", description: "集成无刷电机、螺旋桨、电池与控制模块。" },
      { title: "电子安装", description: "完成机载电子模块固定、供电连接和空间布置。" },
      { title: "飞行测试", description: "配合完成整机调试和飞行演示验证。" },
    ],
    primaryVideos: [
      {
        src: "/videos/drone/UAV_Flight_Demo.mp4",
        title: "无人机飞行演示",
        description: "展示四旋翼无人机平台的飞行测试与整机运行效果。",
      },
    ],
    moreVideos: [],
    keyImages: [
      { src: "/images/drone/drone-oblique.jpg", caption: "四旋翼无人机整机斜视实物图" },
      { src: "/images/drone/drone-front.jpg", caption: "无人机正视结构与动力系统布局" },
      { src: "/images/drone/drone-top.jpg", caption: "无人机俯视机臂布局与中央模块布置" },
      { src: "/images/drone/drone-back.jpg", caption: "无人机后侧线束、电池与电子模块集成" },
    ],
    moreImages: [],
    technicalDetails: {
      background:
        "该项目用于展示无人机平台从机械装配到机电系统集成的完整实践，重点关注四旋翼平台的结构搭建、动力系统安装和整机调试。",
      solution:
        "围绕机架、无刷电机、螺旋桨、电池、控制板和机载计算平台进行安装集成，并对中央电子模块、供电线束和机体结构布局进行整理与优化。",
      highlights: [
        "完成四旋翼平台搭建，理解机架结构和动力系统之间的装配关系。",
        "完成动力系统集成，梳理电机、螺旋桨、电池与控制模块的协同关系。",
        "优化供电与线束整理，降低装配混乱对维护和调试的影响。",
        "配合整机调试和飞行测试，验证平台搭建与系统集成效果。",
      ],
      debugging:
        "调试阶段重点检查电源连接、模块固定、线束干涉和整机运行状态，并在飞行测试中验证平台装配和系统集成的可靠性。",
    },
  },
  {
    id: "exoskeleton-servo",
    title: "康复外骨骼多关节伺服驱动系统设计与仿真",
    type: "系统级仿真",
    period: "2025.11 - 至今",
    summary: "基于 CANopen 通信逻辑与 CiA 402 状态机的多电机协同控制仿真",
    role: "负责 CANopen 通信架构设计、多电机伺服驱动仿真模型搭建和 CiA 402 状态机建模，包括主站控制器、CAN 报文封装与解析、虚拟 CAN 总线通信、从站伺服驱动器、状态字反馈、实际位置反馈和故障标志监测等模块。",
    tags: [
      "MATLAB/Simulink",
      "Stateflow",
      "CANopen",
      "CiA 402",
      "Virtual CAN",
      "多电机伺服驱动",
      "位置反馈",
      "故障监控",
    ],
    results: [
      "完成康复外骨骼髋、膝关节多电机伺服驱动系统级仿真模型",
      "完成主站、CANopen 通信链路、从站驱动器和反馈闭环逻辑建模",
      "在无故障输入条件下验证位置跟踪、反馈解析和故障监控逻辑",
    ],
    coverImage: "/images/exoskeleton/exo-simulink-main.png",
    videoPoster: "/images/exoskeleton/exo-simulink-main.png",
    featured: true,
    cardDescription:
      "面向康复外骨骼髋、膝关节四电机驱动需求，基于 MATLAB/Simulink、Stateflow 和 Virtual CAN 搭建多电机伺服驱动仿真模型，完成主站控制器、CANopen 通信链路、CiA 402 状态机、目标位置输入、实际位置反馈与故障监控逻辑建模。",
    metrics: [
      { label: "项目类型", value: "系统级仿真" },
      { label: "通信逻辑", value: "CANopen" },
      { label: "状态模型", value: "CiA 402" },
    ],
    keyResults: [
      {
        title: "系统级仿真模型",
        description:
          "基于 Simulink 搭建康复外骨骼髋、膝关节多电机伺服驱动仿真框架，形成主站、CAN 通信链路、从站驱动器和反馈闭环的完整模型。",
      },
      {
        title: "CANopen 通信链路",
        description:
          "通过 CAN Pack、CAN Transmit、Virtual CAN Bus、CAN Receive 和 CAN Unpack 模块，模拟控制指令和反馈数据在主站与从站之间的传输过程。",
      },
      {
        title: "CiA 402 状态机建模",
        description:
          "使用 Stateflow 建立伺服驱动器状态机，实现 Switch On Disabled、Ready to Switch On、Switched On、Operation Enabled 等状态切换逻辑。",
      },
      {
        title: "位置反馈与故障监控",
        description:
          "通过仿真波形监测目标位置、实际位置、跟踪误差和故障标志，验证模型在无故障条件下的位置跟踪与反馈逻辑。",
      },
    ],
    primaryVideos: [],
    moreVideos: [],
    keyImages: [
      {
        src: "/images/exoskeleton/exo-simulink-main.png",
        caption: "Simulink 多电机伺服驱动与 CANopen 通信仿真模型总览",
      },
      {
        src: "/images/exoskeleton/exo-stateflow-cia402.png",
        caption: "基于 CiA 402 的伺服驱动器 Stateflow 状态机",
      },
      {
        src: "/images/exoskeleton/exo-can-manager.png",
        caption: "MathWorks Virtual CAN 通道下的 CAN 报文监测",
      },
      {
        src: "/images/exoskeleton/exo-response-5-15s.png",
        caption: "稳态运行阶段目标位置与实际位置跟踪响应",
      },
      {
        src: "/images/exoskeleton/exo-monitor-four-signals.png",
        caption: "目标位置、实际位置、跟踪误差与故障标志综合监控",
      },
    ],
    moreImages: [
      {
        src: "/images/exoskeleton/exo-response-0-3s.png",
        caption: "启动阶段目标位置与实际位置响应",
      },
    ],
    technicalDetails: {
      background:
        "康复外骨骼髋、膝关节通常需要多关节、多电机协同驱动。该项目聚焦在真实硬件实验之前的系统级仿真建模，通过 MATLAB/Simulink、Stateflow 与 Virtual CAN 环境描述主站控制、CANopen 通信、伺服状态切换和反馈监控逻辑。",
      solution:
        "模型采用主站控制器、CAN 报文封装与解析、Virtual CAN 总线、从站伺服驱动器、CiA 402 状态机、目标位置输入、实际位置反馈和故障标志监测等模块组成闭环仿真框架。",
      highlights: [
        "通过 CAN Pack、CAN Transmit、Virtual CAN Bus、CAN Receive 与 CAN Unpack 模块模拟主站与从站之间的控制指令和反馈数据传输。",
        "使用 Stateflow 建立 CiA 402 伺服驱动器状态机，覆盖 Switch On Disabled、Ready to Switch On、Switched On、Operation Enabled 等核心状态。",
        "主站侧同步监测目标位置、实际位置、跟踪误差与故障标志，便于观察多电机伺服驱动仿真链路的闭环行为。",
      ],
      debugging:
        "该项目为仿真建模与逻辑验证，不涉及真实硬件实验、实机测试或真实伺服电机调试。",
      sections: [
        {
          title: "项目背景",
          items: [
            "康复外骨骼髋、膝关节多电机驱动系统需要协调多个伺服执行单元，并对控制指令、驱动状态和反馈信号进行统一管理。本项目以系统级仿真为目标，在 MATLAB/Simulink、Stateflow 和 Virtual CAN 环境下建立多电机伺服驱动通信与状态机模型，用于验证 CANopen 通信逻辑、CiA 402 状态切换和反馈监控流程。",
          ],
        },
        {
          title: "系统建模思路",
          items: [
            "仿真框架围绕主站控制器、CANopen 通信链路、从站伺服驱动器和反馈闭环展开。主站侧生成控制字与目标位置输入，经 CAN 报文封装后进入 Virtual CAN 总线；从站侧解析控制指令，驱动 CiA 402 状态机切换，并输出状态字、实际位置、跟踪误差与故障标志等反馈信号。",
          ],
        },
        {
          title: "CANopen 通信链路",
          items: [
            "通信链路通过 CAN Pack、CAN Transmit、Virtual CAN Bus、CAN Receive 和 CAN Unpack 模块模拟控制指令和反馈数据在主站与从站之间的传输过程。模型重点关注报文封装、虚拟总线传输、反馈解析和多路信号同步监测，不涉及真实 CAN 硬件接口调试。",
          ],
        },
        {
          title: "CiA 402 状态机",
          items: [
            "使用 Stateflow 建立伺服驱动器状态机，实现 Switch On Disabled、Ready to Switch On、Switched On、Operation Enabled 等状态切换逻辑。状态机根据控制字输入和内部条件完成状态迁移，并向主站反馈状态字，用于模拟伺服驱动器在 CANopen 逻辑下的运行流程。",
          ],
        },
        {
          title: "仿真结果分析",
          items: [
            "仿真结果表明，在当前模型参数和无故障输入条件下，实际位置能够随目标位置变化并形成周期性跟踪响应。CAN Unpack 模块能够解析多路反馈信号，主站侧可同时监测目标位置、实际位置、跟踪误差与故障标志。故障标志在仿真过程中保持为 0，说明当前工况下未触发故障保护逻辑。该结果初步验证了 CANopen 通信链路、CiA 402 状态切换和位置反馈闭环在系统级仿真中的可行性。",
          ],
        },
        {
          title: "项目边界说明",
          items: [
            "该项目为仿真建模与逻辑验证，不涉及真实硬件实验、实机测试、硬件调试或真实伺服电机实验。页面中的模型图、CAN 监测图和响应曲线均用于说明 MATLAB/Simulink、Stateflow 与 Virtual CAN 环境下的系统级仿真结果。",
          ],
        },
      ],
    },
  },  {
    id: "line-following-chassis",
    title: "智能循迹小车底盘搭建与循迹调试",
    type: "补充项目",
    period: "补充项目",
    summary: "基于移动机器人底盘完成循迹小车结构搭建、传感器安装、控制模块集成与现场调试，实现沿黑线轨迹行驶的基础路径跟随功能。",
    role: "参与小车底盘结构搭建、电机与传感器安装、控制板与电池模块集成、线束整理及循迹调试。",
    tags: [
      "移动机器人底盘",
      "循迹控制",
      "传感器安装",
      "电机驱动",
      "装配调试",
      "早期机器人项目",
    ],
    results: ["完成移动机器人底盘搭建", "完成基础循迹功能调试", "积累装配、接线和运行排查经验"],
    coverImage: "/images/line-car/Line_Following_Car_Overview.png",
    videoPoster: "/images/line-car/Line_Following_Car_Overview.png",
    featured: false,
    cardDescription:
      "补充展示移动底盘和基础控制调试经验，用作能力成长线，不作为核心项目重点展开。",
    metrics: [
      { label: "定位", value: "补充" },
      { label: "方向", value: "移动底盘" },
      { label: "能力", value: "装调基础" },
    ],
    keyResults: [
      { title: "底盘搭建", description: "完成循迹小车车体结构、驱动轮系与控制模块的基础集成。" },
      { title: "传感器循迹", description: "通过传感器识别地面黑线，实现基础路径跟随。" },
      { title: "现场调试", description: "根据偏航、丢线和转弯不稳等问题进行结构与参数调整。" },
    ],
    primaryVideos: [
      {
        src: "/videos/line-car/Line_Following_Car_Demo.mp4",
        title: "循迹小车运行演示",
        description: "展示小车沿地面黑线完成路径跟随的运行效果。",
      },
    ],
    moreVideos: [],
    keyImages: [
      {
        src: "/images/line-car/Line_Following_Car_Overview.png",
        caption: "循迹小车整体结构与底盘布局",
      },
    ],
    moreImages: [],
    technicalDetails: {
      background:
        "该项目为早期机器人移动底盘实践项目，用于补充展示实物搭建与基础调试经历。",
      solution:
        "通过车体结构搭建、电机驱动、传感器识别和控制板集成，实现沿黑线行驶的基础循迹功能。",
      highlights: [
        "调试重点包括传感器安装位置、路径识别稳定性、转弯响应和线束整理。",
        "作为能力成长线补充展示，为后续魔方机器人、无人机平台和康复外骨骼仿真项目积累实物搭建与调试经验。",
      ],
      debugging:
        "现场调试主要围绕偏航、丢线、转弯不稳和走线干涉等问题进行排查与调整。",
    },
  },
];

export const skills = [
  {
    title: "机械结构设计",
    description:
      "熟练使用 SolidWorks 完成整机与零部件三维建模、工程图输出、零部件选型与装配调试。",
    tags: ["SolidWorks", "三维建模", "工程图", "零部件选型", "装配调试"],
  },
  {
    title: "结构优化与制造工艺",
    description:
      "具备机构运动校核、干涉检查、轻量化与刚性优化意识，了解常用材料加工特性与机械制造流程。",
    tags: ["运动校核", "干涉检查", "轻量化", "刚性优化", "加工工艺"],
  },
  {
    title: "仿真与控制建模",
    description:
      "熟悉 MATLAB/Simulink、Stateflow，具备基础控制建模、系统级仿真与状态机建模能力。",
    tags: ["MATLAB", "Simulink", "Stateflow", "控制建模", "系统仿真"],
  },
  {
    title: "工业通信与伺服驱动",
    description:
      "熟悉 CANopen/CiA 402 基本通信机制，具备对象字典设计、PDO/SDO 映射与伺服驱动状态机建模基础。",
    tags: ["CANopen", "CiA 402", "对象字典", "PDO/SDO", "伺服状态机"],
  },
  {
    title: "编程与控制基础",
    description:
      "具备 C/C++ 与 PLC 基础，能够理解机械系统中控制逻辑、信号传输与执行机构之间的关系。",
    tags: ["C", "C++", "PLC", "控制逻辑", "机电协同"],
  },
  {
    title: "英语与技术文档",
    description:
      "通过 CET-6，能够阅读英文技术文档、产品手册与工程资料，支持英文资料检索和项目方案理解。",
    tags: ["CET-6", "英文文档", "产品手册", "资料检索"],
  },
];

export const awards = [
  {
    title: "2024-2025 学年中车株机奖学金",
    year: "2025",
    description: "金额与“综合一等奖学金”相当，全校本科生仅 25 名。",
  },
  {
    title: "中国大学生机器人创意大赛省级二等奖",
    year: "2025",
    description: "围绕智能机器人创意设计与工程实现完成参赛作品。",
  },
  {
    title: "第三届四川省大学生智能机器人创意大赛三等奖",
    year: "2024",
    description: "参与机器人相关方案设计、结构实现与竞赛材料整理。",
  },
  {
    title: "优秀学生干部 / 西南交通大学明诚奖",
    year: "2022 - 2025",
    description: "担任机械 2022-05 班班长、学院本科学生党支部组织委员。",
  },
  {
    title: "第十四届 MathorCup 数学应用挑战赛本科生组分赛区二等奖",
    year: "2024",
    description: "完成数学建模、工程问题分析与团队协作任务。",
  },
];

export const contact = {
  email: "3120076711@qq.com",
  phone: "19102846823",
  location: "成都 / 西南交通大学 / 2026 届本科",
};

