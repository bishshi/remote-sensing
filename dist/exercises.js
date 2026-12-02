const CHAPTER_EXERCISES = [
  {
    "title": "第1章 遥感概述",
    "items": [
      {
        "type": "单选",
        "question": "下列关于遥感平台和传感器的对应，正确的是（　）",
        "choices": [
          "无人机是传感器，镜头是平台",
          "无人机是平台，多光谱相机是传感器",
          "GIS是平台，GNSS是光源",
          "影像是传感器，卫星是地物"
        ],
        "answer": "B",
        "explanation": "平台承载传感器，无人机可搭载不同载荷。",
        "previousCorrectOption": "A"
      },
      {
        "type": "单选",
        "question": "监测湖泊面积多年变化时，遥感最突出的优势之一是（　）",
        "choices": [
          "只能单次采集",
          "完全不受云影响",
          "不需要进行验证",
          "可重复覆盖大范围"
        ],
        "answer": "D",
        "explanation": "多时相遥感便于获取大范围变化信息。",
        "previousCorrectOption": "B"
      },
      {
        "type": "判断",
        "question": "遥感获得的影像可以直接等同于地物真实物理属性。（　）",
        "choices": [],
        "answer": "错",
        "explanation": "传感器记录的信号受大气、成像条件和传感器影响，物理量需校正及反演。"
      },
      {
        "type": "填空",
        "question": "利用空间数据库进行叠加、缓冲区分析和地图表达的技术是________。",
        "choices": [],
        "answer": "GIS",
        "explanation": "GIS主要负责空间信息管理、分析和表达。"
      },
      {
        "type": "名词解释",
        "question": "遥感信息链",
        "choices": [],
        "answer": null,
        "explanation": "从辐射源、传播、地物作用、接收记录到处理解译和应用的过程。"
      },
      {
        "type": "简答",
        "question": "对同一地区开展城市扩张调查，RS、GNSS、GIS各有什么作用？",
        "choices": [],
        "answer": null,
        "explanation": "RS获取不同时期地表影像；GNSS定位样本及控制点；GIS叠加、统计、分析并表达城市扩张。"
      },
      {
        "type": "简答",
        "question": "同样是无人机，为什么更换载荷后可开展完全不同的观测任务？",
        "choices": [],
        "answer": null,
        "explanation": "平台主要负责搭载与航迹，载荷决定观测波段和记录方式；多光谱、热红外、激光雷达分别侧重光谱、温度相关辐射和三维结构。"
      },
      {
        "type": "应用",
        "question": "规划山区植被调查，为什么不能只根据标称空间分辨率选择影像？",
        "choices": [],
        "answer": null,
        "explanation": "还需考虑波段与植被特征、季节和物候、云量与阴影、时间分辨率、幅宽、地形和获取成本，并用地面样本验证。"
      }
    ]
  },
  {
    "title": "第2章 遥感电磁辐射基础",
    "items": [
      {
        "type": "单选",
        "question": "造成可见光波段晴空短波散射较强的主要机制是（　）",
        "choices": [
          "全反射",
          "瑞利散射",
          "地形叠掩",
          "激光测距"
        ],
        "answer": "B",
        "explanation": "分子尺度远小于波长时，瑞利散射对短波更强。",
        "previousCorrectOption": "A"
      },
      {
        "type": "单选",
        "question": "理想黑体温度从 $T$ 增至 $3T$ 时，总辐射出射度变为原来的（　）",
        "choices": [
          "3倍",
          "9倍",
          "81倍",
          "27倍"
        ],
        "answer": "C",
        "explanation": "按 $M=\\sigma T^4$，比值为 $3^4=81$。",
        "previousCorrectOption": "D"
      },
      {
        "type": "判断",
        "question": "由一个波段测得两种地物反射率接近，就能断定两者在全部波段都无法区分。（　）",
        "choices": [],
        "answer": "错",
        "explanation": "异物同谱可能仅出现在部分波段，可结合其他波段和空间特征。"
      },
      {
        "type": "填空",
        "question": "入射能量按相互作用可分为反射、吸收和________。",
        "choices": [],
        "answer": "透射",
        "explanation": "同一条件下三者能量之和等于入射能量。"
      },
      {
        "type": "名词解释",
        "question": "地物光谱反射率",
        "choices": [],
        "answer": null,
        "explanation": "某一波长或波段上地物反射辐射与入射辐射的比值，需明确测量几何和波段。"
      },
      {
        "type": "简答",
        "question": "简述水汽和气溶胶对光学遥感的影响。",
        "choices": [],
        "answer": null,
        "explanation": "水汽在特定波段吸收；气溶胶产生散射与吸收，造成路径辐射和对比度变化；影响随波段及大气条件变化。"
      },
      {
        "type": "计算",
        "question": "某波段入射能量为200单位，反射40单位、透射20单位。求吸收能量及吸收率。",
        "choices": [],
        "answer": null,
        "explanation": "由能量守恒，吸收为 $200-40-20=140$ 单位，吸收率为 $140/200=0.70$。"
      },
      {
        "type": "应用",
        "question": "分别比较干燥土壤与湿润土壤影像，能否把亮度差全部归因于含水量？",
        "choices": [],
        "answer": null,
        "explanation": "不能，还须控制太阳高度、大气、观测角、土壤成分、粗糙度和影像定标等因素，并辅以实测。"
      }
    ]
  },
  {
    "title": "第3章 传感器",
    "items": [
      {
        "type": "单选",
        "question": "记录多个相邻窄波段并保留二维空间信息的设备最符合（　）",
        "choices": [
          "成像光谱仪",
          "单波段温度计",
          "指南针",
          "地图扫描仪"
        ],
        "answer": "A",
        "explanation": "成像光谱仪产生空间与光谱联合的数据。"
      },
      {
        "type": "单选",
        "question": "增大量化位数通常有助于（　）",
        "choices": [
          "必然提高地面几何分辨能力",
          "表示更多离散信号等级",
          "消除所有噪声",
          "扩大轨道半径"
        ],
        "answer": "B",
        "explanation": "位数与量化等级有关，实际有效精度还受噪声影响。",
        "previousCorrectOption": "A"
      },
      {
        "type": "判断",
        "question": "两个传感器的空间采样间隔相等，实际可分辨地物细节的能力就必然完全相同。（　）",
        "choices": [],
        "answer": "错",
        "explanation": "光学系统、噪声、调制传递函数及处理过程也会影响有效分辨能力。"
      },
      {
        "type": "填空",
        "question": "固体线阵垂直航向排列、利用平台运动成像的扫描方式叫________。",
        "choices": [],
        "answer": "推扫",
        "explanation": "线阵逐行采样，平台运动形成另一空间维。"
      },
      {
        "type": "名词解释",
        "question": "信噪比",
        "choices": [],
        "answer": null,
        "explanation": "有用信号强度与噪声水平之比，表征信号相对噪声的可辨程度，具体定义依系统而定。"
      },
      {
        "type": "简答",
        "question": "比较幅宽、空间分辨率和重访频率在观测任务设计中的关系。",
        "choices": [],
        "answer": null,
        "explanation": "三者分别影响单次覆盖、细节和时间采样；在给定技术条件下常存在权衡，也可通过星座或侧视改善重访。"
      },
      {
        "type": "计算",
        "question": "理想8位与10位无符号量化各有多少个可能编码等级？",
        "choices": [],
        "answer": null,
        "explanation": "分别为 $2^8=256$ 与 $2^{10}=1024$ 级；等级数不等于有效辐射精度。"
      },
      {
        "type": "应用",
        "question": "拟观测农作物生长与病害，如何选择光谱、时间和空间采样？",
        "choices": [],
        "answer": null,
        "explanation": "选能区分作物及健康状况的波段，时间覆盖物候关键期，空间尺度适应地块；考虑云量与地面样本。"
      }
    ]
  },
  {
    "title": "第4章 航空遥感",
    "items": [
      {
        "type": "单选",
        "question": "航向重叠度相同时，邻接航片能共同覆盖更多地面的直接结果之一是（　）",
        "choices": [
          "无需任何控制信息",
          "完全消除地形影响",
          "自动得到地表反射率",
          "可提供立体观测的共同区域"
        ],
        "answer": "D",
        "explanation": "立体摄影利用不同视点观察共同区域。",
        "previousCorrectOption": "A"
      },
      {
        "type": "单选",
        "question": "地面平坦、航高相同时，镜头焦距从 $f$ 变为 $2f$，近垂直像片比例尺数值近似（　）",
        "choices": [
          "变为一半",
          "不变",
          "增加一倍",
          "增加四倍"
        ],
        "answer": "C",
        "explanation": "近似比例尺为 $f/H$。"
      },
      {
        "type": "判断",
        "question": "垂直摄影中地形高差导致的像点位移在像主点附近通常较小。（　）",
        "choices": [],
        "answer": "对",
        "explanation": "同等高差下，近似径向位移与距像主点距离成正比。"
      },
      {
        "type": "填空",
        "question": "描述摄影中心、地物点及其对应像点同一直线的关系称为________。",
        "choices": [],
        "answer": "共线条件",
        "explanation": "这是摄影测量几何模型的重要基础。"
      },
      {
        "type": "名词解释",
        "question": "旁向重叠",
        "choices": [],
        "answer": null,
        "explanation": "相邻航线影像覆盖范围的重叠，服务于区域连续覆盖与航线间连接。"
      },
      {
        "type": "简答",
        "question": "解释航空像片地形位移与正射纠正的关系。",
        "choices": [],
        "answer": null,
        "explanation": "地物高差使中心投影影像发生位置偏移；正射纠正结合成像几何和高程信息改善位置偏差，成果质量依赖模型和高程。"
      },
      {
        "type": "计算",
        "question": "在平坦地面近垂直摄影条件下，焦距0.12米、相对航高2400米，求近似比例尺。",
        "choices": [],
        "answer": null,
        "explanation": "比例尺 $f/H=0.12/2400=1/20000$，即约 $1\\!:\\!20000$。"
      },
      {
        "type": "应用",
        "question": "为地形起伏明显的区域设计无人机航摄，应重点考虑哪些因素？",
        "choices": [],
        "answer": null,
        "explanation": "考虑地形与安全航高、航线和重叠度、视角遮挡、光照天气、地面控制与检查点，以及高程模型和成果精度。"
      }
    ]
  },
  {
    "title": "第5章 航天遥感",
    "items": [
      {
        "type": "单选",
        "question": "地球静止轨道必须满足（　）",
        "choices": [
          "赤道面、与地球自转同向且周期匹配",
          "极轨且绕地周期90分钟",
          "任意倾角均可静止",
          "始终在太阳和地球之间"
        ],
        "answer": "A",
        "explanation": "还需近圆等条件，才能相对地面近似静止。"
      },
      {
        "type": "单选",
        "question": "相同轨道几何条件下，增大传感器可用侧视能力可能（　）",
        "choices": [
          "增加实际可观测机会",
          "消除云层",
          "使周期为零",
          "保证影像垂直观测"
        ],
        "answer": "A",
        "explanation": "侧视可扩展观测范围，但成像几何和质量会变化。"
      },
      {
        "type": "判断",
        "question": "卫星绕地运行一周所用时间等于某地的实际重访间隔。（　）",
        "choices": [],
        "answer": "错",
        "explanation": "重访还与轨迹、幅宽、侧视、星座及有效观测条件有关。"
      },
      {
        "type": "填空",
        "question": "太阳同步轨道有利于保持不同日期过境时的地方________。",
        "choices": [],
        "answer": "太阳时",
        "explanation": "这有助于反射光影像光照条件的可比性。"
      },
      {
        "type": "名词解释",
        "question": "卫星重访间隔",
        "choices": [],
        "answer": null,
        "explanation": "对同一地区两次获取观测之间的时间间隔，具体还应说明是否包含云量等有效数据约束。"
      },
      {
        "type": "简答",
        "question": "解释为什么地球静止卫星适合连续监测大范围天气过程。",
        "choices": [],
        "answer": null,
        "explanation": "相对地面近似静止，可高频重复观测同一区域；但对高纬地区观测几何和空间细节存在限制。"
      },
      {
        "type": "简答",
        "question": "比较轨道周期、重复轨道周期和重访间隔。",
        "choices": [],
        "answer": null,
        "explanation": "分别指绕地一周、地面轨迹按设定关系重复的周期、同一地区再观测的间隔；后者还受幅宽侧视和星座影响。"
      },
      {
        "type": "应用",
        "question": "分析两期同地区光学影像之间的差异时，为什么需要关注过境时间和太阳高度？",
        "choices": [],
        "answer": null,
        "explanation": "太阳高度、方位与阴影改变地表亮度和纹理，可能造成伪变化；应选择可比时相并进行必要的辐射处理。"
      }
    ]
  },
  {
    "title": "第6章 微波遥感与激光雷达遥感",
    "items": [
      {
        "type": "单选",
        "question": "地面平静水面在某些SAR几何条件下呈暗色的重要原因是（　）",
        "choices": [
          "水面从不反射微波",
          "镜面反射使较少能量返回传感器",
          "雷达只接收可见光",
          "水面高程必为零"
        ],
        "answer": "B",
        "explanation": "回波还受风浪、入射角和表面状态影响。",
        "previousCorrectOption": "A"
      },
      {
        "type": "单选",
        "question": "激光雷达点云可直接提供的主要信息是（　）",
        "choices": [
          "不受遮挡的完整地形",
          "自动准确的树种名称",
          "所有地下矿物种类",
          "三维空间采样点及其附加属性"
        ],
        "answer": "D",
        "explanation": "进一步分类和参数反演仍需处理与验证。",
        "previousCorrectOption": "A"
      },
      {
        "type": "判断",
        "question": "在侧视雷达山地阴影区，可以仅凭该次观测直接恢复没有接收到的地表回波。（　）",
        "choices": [],
        "answer": "错",
        "explanation": "阴影区缺少直接照明，需其他视角或数据补充。"
      },
      {
        "type": "填空",
        "question": "主动微波系统按发射和接收之间的时间差确定目标距离，称为________。",
        "choices": [],
        "answer": "测距",
        "explanation": "往返路径对应距离，须区分斜距和地距。"
      },
      {
        "type": "名词解释",
        "question": "雷达后向散射",
        "choices": [],
        "answer": null,
        "explanation": "电磁波与目标相互作用后返回雷达方向的散射，其强度受粗糙度、介电性质和几何等影响。"
      },
      {
        "type": "简答",
        "question": "说明微波波长与地表粗糙程度判断的关系。",
        "choices": [],
        "answer": null,
        "explanation": "粗糙度是相对于波长及入射角而言；同一表面在不同波长下可呈现不同的散射状态。"
      },
      {
        "type": "计算",
        "question": "激光脉冲往返时间为 $2\\,\\mu\\mathrm{s}$，取光速 $3\\times10^8\\,\\mathrm{m/s}$，估算斜距。",
        "choices": [],
        "answer": null,
        "explanation": "距离 $R=ct/2=3\\times10^8\\times2\\times10^{-6}/2=300\\,\\mathrm{m}$。"
      },
      {
        "type": "应用",
        "question": "利用SAR识别洪水时，为什么暗色区域不一定都是积水？",
        "choices": [],
        "answer": null,
        "explanation": "雷达阴影、平滑路面等也可能较暗；需结合地形、灾前数据、纹理和独立验证识别。"
      }
    ]
  },
  {
    "title": "第7章 遥感数字图像处理",
    "items": [
      {
        "type": "单选",
        "question": "控制点参与拟合影像与目标坐标之间变换关系的主要步骤是（　）",
        "choices": [
          "监督分类训练",
          "几何校正",
          "光谱分段命名",
          "发送雷达脉冲"
        ],
        "answer": "B",
        "explanation": "几何模型及控制点共同用于确定空间映射。",
        "previousCorrectOption": "A"
      },
      {
        "type": "单选",
        "question": "对分类代码1和3作双线性插值可能产生2，主要问题是（　）",
        "choices": [
          "2可能被误认为合法类别",
          "其必然保持原类别",
          "它能够消除所有几何误差",
          "它不会改变像元数值"
        ],
        "answer": "A",
        "explanation": "类别编码是离散标签，插值中间值无连续物理意义。"
      },
      {
        "type": "判断",
        "question": "主成分分析得到的第一主成分一定对应植被。（　）",
        "choices": [],
        "answer": "错",
        "explanation": "第一主成分为方差最大的线性组合，并无固定物理类别。"
      },
      {
        "type": "填空",
        "question": "先遍历输出网格并映射回输入图像查找像元值的方法称为________。",
        "choices": [],
        "answer": "逆映射",
        "explanation": "可避免前向映射造成输出网格孔洞。"
      },
      {
        "type": "名词解释",
        "question": "直方图均衡化",
        "choices": [],
        "answer": null,
        "explanation": "通过灰度分布变换增强图像整体对比度的方法，效果随数据和分布而异。"
      },
      {
        "type": "简答",
        "question": "比较辐射定标、大气校正与几何配准在变化检测中的作用。",
        "choices": [],
        "answer": null,
        "explanation": "定标建立传感器信号与辐射量的关系，大气校正减少大气影响，配准使两期相同地物空间对齐。"
      },
      {
        "type": "计算",
        "question": "红光反射率0.15、近红外反射率0.45，求NDVI并简要解释。",
        "choices": [],
        "answer": null,
        "explanation": "$\\mathrm{NDVI}=(0.45-0.15)/(0.45+0.15)=0.5$；通常与绿色植被有关，不能仅凭数值确定地物。"
      },
      {
        "type": "应用",
        "question": "多时相影像相减出现大量地物边界亮线，如何排查？",
        "choices": [],
        "answer": null,
        "explanation": "优先检查配准误差，再检查分辨率、视角、辐射一致性、季节和重采样；通过稳定地物与检查点验证。"
      }
    ]
  },
  {
    "title": "第8章 遥感图像解译",
    "items": [
      {
        "type": "单选",
        "question": "关于非监督分类，正确的是（　）",
        "choices": [
          "自动提供完全正确的类别名称",
          "不可能使用多个波段",
          "聚类结果需要结合实际地物解释",
          "无须评估分类精度"
        ],
        "answer": "C",
        "explanation": "光谱聚类类与地物语义类别可能并不一一对应。",
        "previousCorrectOption": "A"
      },
      {
        "type": "单选",
        "question": "以“参考类别为行，分类结果为列”的矩阵中，某类用户精度分母是（　）",
        "choices": [
          "该参考类行总数",
          "全体对角线之和",
          "该预测类别列总数",
          "该行该列之和"
        ],
        "answer": "C",
        "explanation": "用户精度是正确预测数除以预测为该类的总数。",
        "previousCorrectOption": "B"
      },
      {
        "type": "判断",
        "question": "随机像元拆分训练集和测试集，可能因空间自相关使精度偏乐观。（　）",
        "choices": [],
        "answer": "对",
        "explanation": "邻近样本相似度高，需考虑空间独立性和应用目标。"
      },
      {
        "type": "填空",
        "question": "依据影像中地物形状、大小、色调等判读目标的特征称为________。",
        "choices": [],
        "answer": "解译标志",
        "explanation": "还可结合位置和相关地物等间接线索。"
      },
      {
        "type": "名词解释",
        "question": "监督分类",
        "choices": [],
        "answer": null,
        "explanation": "利用已知类别样本建立判别规则，对待分类像元或对象赋予类别的过程。"
      },
      {
        "type": "简答",
        "question": "为什么分类前要检查训练样本的代表性？",
        "choices": [],
        "answer": null,
        "explanation": "样本需覆盖类别内部变化、不同空间区域和成像条件；否则模型易偏倚，无法代表实际目标。"
      },
      {
        "type": "计算",
        "question": "混淆矩阵参考行依次为水体 $[45,5]$、陆地 $[15,35]$，列次序相同。求水体PA、UA和总体精度。",
        "choices": [],
        "answer": null,
        "explanation": "总数100，OA为 $(45+35)/100=80\\%$；水体PA为 $45/50=90\\%$；UA为 $45/(45+15)=75\\%$。"
      },
      {
        "type": "应用",
        "question": "高总体精度的分类图为何仍可能不适合提取面积很小的湿地？",
        "choices": [],
        "answer": null,
        "explanation": "样本不平衡可掩盖少数类误差；应检查湿地PA、UA、抽样设计、混淆类别及面积估计不确定性。"
      }
    ]
  },
  {
    "title": "第9章 遥感技术应用",
    "items": [
      {
        "type": "单选",
        "question": "比较两个时期城市建设用地面积前，最必要的步骤之一是（　）",
        "choices": [
          "把两期像元数直接相减而不核对分辨率",
          "只比较图像颜色",
          "忽略云和阴影",
          "统一坐标和分类标准并验证结果"
        ],
        "answer": "D",
        "explanation": "空间对齐、类别与尺度一致是变化统计的基础。",
        "previousCorrectOption": "A"
      },
      {
        "type": "单选",
        "question": "对森林火灾进行遥感监测，合理的说法是（　）",
        "choices": [
          "热异常可以提供疑似线索，还需结合其他信息",
          "所有热异常都是火灾",
          "光学数据在任何云层下均可靠",
          "火灾只能灾后观察"
        ],
        "answer": "A",
        "explanation": "应排查其他热源并结合时空信息进行核验。"
      },
      {
        "type": "判断",
        "question": "在同一地点不同日期NDVI降低，一定意味着永久性森林砍伐。（　）",
        "choices": [],
        "answer": "错",
        "explanation": "可能由物候、干旱、云影、大气、积雪等引起，应结合时序和实地证据。"
      },
      {
        "type": "填空",
        "question": "利用多个日期影像识别地物状态或覆盖差异的过程称为________。",
        "choices": [],
        "answer": "变化检测",
        "explanation": "必须注意配准与观测条件差异。"
      },
      {
        "type": "名词解释",
        "question": "专题信息提取",
        "choices": [],
        "answer": null,
        "explanation": "围绕特定目标从遥感及辅助数据中获取并表达相关空间信息的过程。"
      },
      {
        "type": "简答",
        "question": "说明遥感技术在灾前、灾中、灾后的不同作用。",
        "choices": [],
        "answer": null,
        "explanation": "灾前建立本底和风险信息；灾中识别受影响范围并支持响应；灾后评估损失与恢复，需注意数据时效与验证。"
      },
      {
        "type": "计算",
        "question": "某分类图分辨率为 $30\\,\\mathrm{m}$，森林像元有1000个。假设完整像元、等面积投影且不计分类误差，估算面积。",
        "choices": [],
        "answer": null,
        "explanation": "$1000\\times30\\times30=900000\\,\\mathrm{m^2}=0.9\\,\\mathrm{km^2}$；实际还需报告边界和分类误差。"
      },
      {
        "type": "应用",
        "question": "设计一个湖泊面积季节变化监测方案，说明数据、步骤和验证。",
        "choices": [],
        "answer": null,
        "explanation": "选择覆盖关键季节且云量适宜的多时相光学或SAR数据；统一坐标、预处理、提取水体并统计面积；用独立参考数据核验，同时考虑水位、混浊与阴影影响。"
      }
    ]
  }
];
