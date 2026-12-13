export const projects = [
  {
    id: 1,
    title: 'bridge-service: Fund Transaction Ingestion',
    company: 'Clearstream · Deutsche Börse Group',
    description: 'Designed and owned a Go microservice for a major institutional distributor. It integrates thousands of already-settled fund trades into the platform without performing confirmations or recalculating trade values. Client onboarding depended on this delivery.',
    stack: ['Go', 'Kafka', 'MongoDB', 'Elasticsearch', 'Docker', 'Kubernetes'],
    highlights: ['Sole architect and owner', 'Thousands of transactions per run', 'Client-critical delivery'],
    diagramType: 'mermaid',
    diagram: `flowchart TD
    A[Distributor Settled-Trade File] --> B[bridge-service\\nGo Microservice]
    B --> C{File valid?}
    C -->|No| D[Error Report]
    C -->|Yes| E[Parse Settled Trade Records]
    E --> F[Integrate Trades into Platform\\nPreserve Existing Values]
    F -.-> N[No Confirmation\\nNo Recalculation]
    F --> G[Publish Event to Kafka]
    G --> H[Existing Downstream Services]
    F --> I[Index in Elasticsearch]
    I --> J[Audit and Search]

    style A fill:#3B82F6,color:#fff,stroke:none
    style B fill:#1D4ED8,color:#fff,stroke:none
    style F fill:#059669,color:#fff,stroke:none
    style D fill:#DC2626,color:#fff,stroke:none`,
  },
  {
    id: 2,
    title: 'Transaction Performance Optimisation',
    company: 'Clearstream · Deutsche Börse Group',
    description: 'Achieved a 36% reduction in end-to-end transaction processing time and 62% improvement in bulk NAV valuation throughput. Approach: full processing chain analysis to identify bottlenecks, then introduced concurrency where steps could run in parallel, and batched redundant DB round-trips into single queries.',
    stack: ['Go', 'Java', 'Quarkus', 'MongoDB', 'Redis', 'Profiling'],
    highlights: ['36% processing time reduction', '62% NAV throughput improvement', 'Concurrency + DB batching'],
    diagramType: 'mermaid',
    diagram: `flowchart LR
    subgraph BEFORE["❌ Before — Sequential"]
      direction TB
      B1[DB Call 1] --> B2[DB Call 2] --> B3[DB Call 3] --> B4[Process] --> B5[DB Call 4]
    end

    subgraph AFTER["✅ After — Concurrent + Batched"]
      direction TB
      A1[Batch DB Query] --> A2[Parallel Processing]
      A2 --> A3[Thread A]
      A2 --> A4[Thread B]
      A2 --> A5[Thread C]
      A3 & A4 & A5 --> A6[Merge Results]
    end

    BEFORE -->|Optimised| AFTER

    style BEFORE fill:#FEF2F2,stroke:#FCA5A5
    style AFTER fill:#F0FDF4,stroke:#86EFAC`,
  },
  {
    id: 3,
    title: 'Kafka Inbox and Idempotency Pattern',
    company: 'Clearstream · Deutsche Börse Group',
    description: 'Implemented reliable handling for Kafka events that arrive out of order. When a CONF event arrives before its dependent INI event, the consumer retries the fetch and parks the confirmation in an inbox collection when it still cannot resolve the dependency. The confirmation is replayed when the INI event lands.',
    stack: ['Go', 'Kafka', 'MongoDB', 'Idempotency', 'Event-driven Architecture'],
    highlights: ['Out-of-order event handling', 'Inbox-based retry and replay', 'Duplicate-safe consumer processing'],
    diagramType: 'mermaid',
    diagram: `flowchart TD
    C[CONF Event] --> R{INI Available?}
    R -->|Yes| P[Process Confirmation]
    R -->|No| Q[Retry Fetch]
    Q -->|Still Missing| I[Park in Inbox]
    N[INI Event] --> X[Replay Inbox]
    I --> X
    X --> P
    P --> K[Publish Result]

    style P fill:#059669,color:#fff,stroke:none
    style I fill:#F59E0B,color:#fff,stroke:none`,
  },
  {
    id: 4,
    title: 'Claude Engineering Review Skill',
    company: 'Clearstream · Deutsche Börse Group',
    description: 'Built a Claude skill that encodes the team\'s business and technical rules. Engineers run it locally on every commit to review code quality, flag regression risk, verify delivery scripts and environment variables, and check architectural alignment. Adoption reduced review time by at least 40%.',
    stack: ['Claude', 'Anthropic API', 'Model Context Protocol', 'Developer Workflow'],
    highlights: ['Local commit review', 'Architecture and delivery checks', 'At least 40% review-time reduction'],
    diagramType: 'mermaid',
    diagram: `flowchart LR
    A[Developer Commit] --> B[Claude Skill]
    B --> C[Code Quality]
    B --> D[Regression Risk]
    B --> E[Delivery Files]
    B --> F[Architecture Rules]
    C & D & E & F --> G[Review Feedback]

    style B fill:#7C3AED,color:#fff,stroke:none
    style G fill:#059669,color:#fff,stroke:none`,
  },
  {
    id: 5,
    title: 'Log Centralisation & Monitoring Pipeline',
    company: 'VERMEG · Banking & Insurance',
    description: 'Designed and deployed a centralised log aggregation and monitoring system using the Elastic Stack. Collects logs from Java applications and enterprise platforms such as Jira and Confluence, applies transformation and normalisation rules, and visualises them in real-time Kibana dashboards — significantly reducing MTTR on production incidents.',
    stack: ['Filebeat', 'Auditbeat', 'Metricbeat', 'Logstash', 'Elasticsearch', 'Kibana', 'Java', 'Jira', 'Confluence', 'Docker', 'RedHat'],
    highlights: ['Real-time visibility', 'Reduced MTTR', 'Multi-service aggregation'],
    diagramType: 'mermaid',
    diagram: `flowchart LR
    subgraph SERVICES["Applications and Platforms"]
      S1[Java App 1]
      S2[Java App 2]
      JR[Jira]
      CF[Confluence]
    end

    subgraph BEATS["Elastic Beats - Data Collection"]
      FB[Filebeat\\nApplication Logs]
      AB[Auditbeat\\nAudit Events]
      MB[Metricbeat\\nSystem & Service Metrics]
    end

    subgraph ELK["Elastic Stack"]
      L[Logstash\\nParse, Transform & Normalise]
      E[Elasticsearch\\nIndex & Store]
      K[Kibana\\nDashboards & Alerts]
    end

    S1 & S2 & JR & CF --> FB
    S1 & S2 & JR & CF --> AB
    S1 & S2 & JR & CF --> MB
    FB & AB & MB -->|Collected events and metrics| L
    L --> E
    E --> K
    K --> A[Real-time Monitoring]

    style BEATS fill:#EFF6FF,stroke:#BFDBFE
    style ELK fill:#FFF7ED,stroke:#FED7AA
    style SERVICES fill:#F8FAFC,stroke:#CBD5E1
    style A fill:#059669,color:#fff,stroke:none`,
  },
  {
    id: 6,
    title: 'Big Data Real-time Pipeline',
    company: 'Grow Up Technologies (End of Year Project)',
    description: 'Designed and built a highly available, horizontally scalable data pipeline that collects large volumes of data from heterogeneous sources, processes, stores, indexes, and visualises them in real time. Built on Lambda architecture and deployed on Ubuntu Linux.',
    stack: ['Ubuntu Linux', 'Apache Kafka', 'Apache Spark', 'Apache NiFi', 'Apache Hadoop', 'HDFS', 'MapReduce', 'Apache Drools', 'Elasticsearch', 'Kibana', 'Java'],
    highlights: ['Lambda architecture', 'Horizontally scalable', 'Real-time + batch layers'],
    diagramType: 'mermaid',
    diagram: `flowchart TD
    subgraph SOURCES["Heterogeneous Data Sources"]
      DS1[Source A]
      DS2[Source B]
      DS3[Source C]
    end

    NF[Apache NiFi\\nData Ingestion]
    K[Apache Kafka\\nMessage Broker]
    SP[Apache Spark\\nStreaming Consumer]

    subgraph RULES["Apache Drools - Business Rules Engine"]
      DR[KIE Session\\nRule Execution]
      SV[Schema Validation & Type Enforcement]
      DQ[Data Quality & Completeness Checks]
      BC[Business Constraints]
      RT{Rule-based Routing}
      AL[Audit Trail Logging]
    end

    subgraph LAMBDA["Lambda Architecture"]
      subgraph BATCH["Batch Layer"]
        HDFS[HDFS\\nDistributed Storage]
        MR[Hadoop MapReduce Jobs\\nBatch Processing]
      end
    end

    DLQ[Invalid Record DLQ]

    subgraph SERVING["Serving Layer"]
      ES[Elasticsearch\\nIndex]
      KB[Kibana\\nVisualisation]
    end

    DS1 & DS2 & DS3 --> NF
    NF --> K
    K -->|Events consumed| SP
    SP -->|Persist stream data| HDFS
    SP -->|Evaluate business rules| DR
    DR --> SV --> DQ --> BC --> RT
    DR -.-> AL
    RT -->|Valid records| ES
    RT -->|Invalid records| DLQ
    HDFS --> MR
    MR --> ES
    ES --> KB

    style RULES fill:#FFF7ED,stroke:#FED7AA
    style LAMBDA fill:#F5F3FF,stroke:#C4B5FD
    style SOURCES fill:#EFF6FF,stroke:#BFDBFE
    style SERVING fill:#F0FDF4,stroke:#86EFAC
    style DLQ fill:#FEF2F2,stroke:#FCA5A5`,
  },
]

export const skills = [
  {
    category: 'Languages',
    items: ['Go / Golang (2 years in production)', 'Java', 'SQL', 'Groovy'],
  },
  {
    category: 'Database & Caching',
    items: ['Redis', 'MongoDB', 'MySQL', 'Elasticsearch'],
  },
  {
    category: 'Frameworks',
    items: ['Quarkus', 'Spring Boot', 'Spring Data JPA', 'Spring Batch'],
  },
  {
    category: 'Infrastructure',
    items: ['Docker', 'Kubernetes', 'Linux', 'CI/CD', 'SonarQube'],
  },
  {
    category: 'Data & Search',
    items: ['Elasticsearch', 'Logstash', 'Kibana', 'Beats'],
  },
  {
    category: 'Architecture',
    items: ['Microservices', 'Distributed Systems', 'REST APIs', 'Event-driven', 'Saga pattern', 'Lambda Architecture'],
  },
  {
    category: 'Tools',
    items: ['Git', 'Kafka', 'Grafana', 'Jaeger', 'Prometheus', 'Jira', 'Postman', 'IntelliJ IDEA', 'VS Code', 'Swagger'],
  },
  {
    category: 'AI Tooling',
    items: ['Claude', 'Anthropic API', 'Model Context Protocol'],
  },
]
