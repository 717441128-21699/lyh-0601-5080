## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层"
        A["React SPA"] --> B["路由管理"]
        A --> C["状态管理"]
        A --> D["UI组件库"]
    end
    subgraph "数据层"
        E["Mock数据服务"] --> F["学员数据"]
        E --> G["老师数据"]
        E --> H["练习数据"]
        E --> I["预约数据"]
        E --> J["会员数据"]
    end
    subgraph "工具层"
        K["图表库"] --> L["趋势图"]
        K --> M["雷达图"]
        N["日期工具"]
        O["音频工具"]
    end
    A --> E
    A --> K
    A --> N
    A --> O
```

## 2. 技术说明
- 前端：React@18 + TailwindCSS@3 + Vite
- 初始化工具：Vite (npm create vite@latest)
- 后端：无（前端Mock数据模拟）
- 数据库：无（使用本地Mock JSON数据）
- 图表：Recharts（趋势折线图、雷达图）
- 路由：React Router@6
- 状态管理：React Context + useReducer
- 日期处理：date-fns
- 动画：Framer Motion

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 首页/仪表盘，展示今日推荐、练习提醒、会员状态 |
| /profile | 配音档案页，声音类型和水平等级设置 |
| /practice | 练习页，篇目推荐、录音上传、AI分析 |
| /booking | 预约指导页，老师列表和时段选择 |
| /teacher | 老师工作台，时段管理和训练记录 |
| /history | 历史记录页，练习列表和评分趋势图 |
| /membership | 会员中心页，等级权益和升级进度 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    "Student" {
        string id PK
        string name
        string avatar
        string[] voiceTypes
        string level
        string[] preferences
        string membershipLevel
        int totalSessions
    }
    "Teacher" {
        string id PK
        string name
        string avatar
        string[] specialties
        float rating
        int pricePerSession
    }
    "TimeSlot" {
        string id PK
        string teacherId FK
        string date
        string startTime
        string endTime
        boolean isBooked
    }
    "PracticePiece" {
        string id PK
        string title
        string type
        string difficulty
        int duration
        string content
    }
    "PracticeRecord" {
        string id PK
        string studentId FK
        string pieceId FK
        float pronunciationScore
        float intonationScore
        float emotionScore
        float overallScore
        string[] suggestions
        string date
    }
    "Booking" {
        string id PK
        string studentId FK
        string teacherId FK
        string timeSlotId FK
        string status
        string date
    }
    "TrainingRecord" {
        string id PK
        string bookingId FK
        string content
        string homework
        float studentPerformance
    }
    "Membership" {
        string level
        string name
        int requiredSessions
        string[] benefits
    }
    "Student" ||--o{ "PracticeRecord" : "has"
    "Student" ||--o{ "Booking" : "makes"
    "Teacher" ||--o{ "TimeSlot" : "offers"
    "Teacher" ||--o{ "Booking" : "receives"
    "PracticePiece" ||--o{ "PracticeRecord" : "generates"
    "Booking" ||--o| "TrainingRecord" : "results"
```

### 4.2 Mock数据结构
数据以TypeScript接口定义，存储在 `src/data/` 目录下，包含：
- `students.ts` — 学员数据
- `teachers.ts` — 老师数据
- `pieces.ts` — 练习篇目数据
- `records.ts` — 练习记录数据
- `bookings.ts` — 预约数据
- `membership.ts` — 会员等级数据
