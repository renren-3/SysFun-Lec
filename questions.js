// Global QUESTIONS array consumed by script.js
// Each item: { text: string, choices: string[], correctIndex: number }

window.QUESTIONS = [
  // Set 1 (20)
  {
    text: "High-quality requirements should be all of the following EXCEPT:",
    choices: ["Actionable", "Ambiguous", "Traceable", "Testable"],
    correctIndex: 1
  },
  {
    text: "Why is it important to understand your audience when creating UML diagrams?",
    choices: [
      "It decides the diagram color palette",
      "It helps select the right file format",
      "It determines the level of technical detail required",
      "It affects the font used"
    ],
    correctIndex: 2
  },
  {
    text: "In Step 2 of creating UML diagrams, you should identify:",
    choices: [
      "Only user interfaces",
      "The software to implement the diagram",
      "Elements and relationships between them",
      "Color codes and annotations"
    ],
    correctIndex: 2
  },
  {
    text: "The technique that provides a blueprint to understand an organization’s system using boxes is:",
    choices: [
      "IDEF (Integrated Definition for Function Modeling)",
      "DFD",
      "RAD",
      "UML"
    ],
    correctIndex: 0
  },
  {
    text: "The technique that captures organizational dynamics and role responsibilities is:",
    choices: ["RAD (Role Activity Diagram)", "IDEF", "BPMN", "UML"],
    correctIndex: 0
  },
  {
    text: "Which four diagrams were added in UML 2.x?",
    choices: [
      "Timing, Communication, Interaction Overview, Composite Structure",
      "Class, Object, Component, Package",
      "Use Case, Activity, Sequence, Deployment",
      "State Machine, Activity, Sequence, Package"
    ],
    correctIndex: 0
  },
  {
    text: "The Class Diagram represents:",
    choices: [
      "Dynamic behavior of objects",
      "Flow of control between activities",
      "Sequence of interactions",
      "Static structure of a system"
    ],
    correctIndex: 3
  },
  {
    text: "The iterative refinement process is necessary because:",
    choices: [
      "UML diagrams can only be drawn once",
      "Understanding of systems often evolves",
      "Feedback is unnecessary",
      "Tools automatically correct diagrams"
    ],
    correctIndex: 1
  },
  {
    text: "Gantt Charts are primarily used for:",
    choices: [
      "Project scheduling and timeline visualization",
      "Software testing",
      "Data analysis",
      "Process modeling"
    ],
    correctIndex: 0
  },
  {
    text: "Which technique is also known as need-gap analysis?",
    choices: ["IDEF", "BPMN", "Flowchart Technique", "Gap Analysis"],
    correctIndex: 3
  },
  {
    text: "Gap Analysis is used to:",
    choices: [
      "Map software modules",
      "Define user roles",
      "Identify gaps in performance between current and target states",
      "Test system performance"
    ],
    correctIndex: 2
  },
  {
    text: "The ultimate goal of Requirements Analysis is to:",
    choices: [
      "Reduce software cost",
      "Create system documentation only",
      "Design the user interface",
      "Ensure the system meets business needs and objectives"
    ],
    correctIndex: 3
  },
  {
    text: "Deployment Diagrams are mainly used to:",
    choices: [
      "Model the structure of classes",
      "Describe user interactions",
      "Show message sequences",
      "Represent hardware and software mapping"
    ],
    correctIndex: 3
  },
  {
    text: "Which of the following steps involves choosing between a Class Diagram, Use Case Diagram, or Sequence Diagram?",
    choices: [
      "Step 3 – Select the Appropriate UML Diagram Type",
      "Step 9 – Validate and Review",
      "Step 5 – Choose a UML Tool",
      "Step 7 – Define Element Properties"
    ],
    correctIndex: 0
  },
  {
    text: "The technique that uses graphical notations to represent software design in object-oriented systems is:",
    choices: ["Gantt Chart", "BPMN", "UML", "DFD"],
    correctIndex: 2
  },
  {
    text: "State Machine Diagrams are also known as:",
    choices: [
      "Statechart Diagrams",
      "Object Interaction Diagrams",
      "Event Diagrams",
      "Timing Diagrams"
    ],
    correctIndex: 0
  },
  {
    text: "Flowcharts primarily help in:",
    choices: [
      "Showing the sequence and control logic of related activities",
      "Representing the timeline of a project",
      "Identifying software bugs",
      "Visualizing object relationships"
    ],
    correctIndex: 0
  },
  {
    text: "What is the main purpose of Requirements Analysis?",
    choices: [
      "To deploy the system",
      "To code the software modules",
      "To design the software architecture",
      "To define user expectations for a system"
    ],
    correctIndex: 3
  },
  {
    text: "Which diagram shows dependencies between different packages?",
    choices: ["Package Diagram", "Component Diagram", "Deployment Diagram", "Sequence Diagram"],
    correctIndex: 0
  },
  {
    text: "Defining element properties involves:",
    choices: [
      "Choosing diagram colors",
      "Drawing use cases manually",
      "Generating reports",
      "Specifying attributes, operations, and characteristics of elements"
    ],
    correctIndex: 3
  },

  // Set 2 (20)
  {
    text: "Which of the following is a visual tool used to represent user-system interactions?",
    choices: ["Class Diagram", "Data Dictionary", "ER Diagram", "Use Case"],
    correctIndex: 3
  },
  {
    text: "What is the main goal of Requirements Engineering?",
    choices: [
      "To design user interfaces",
      "To ensure that software meets stakeholder needs and expectations",
      "To optimize database queries",
      "To reduce code redundancy"
    ],
    correctIndex: 1
  },
  {
    text: "Which tool is used for gathering requirements through direct observation of users?",
    choices: ["Prototyping", "Roleplaying", "Observation report", "Use cases"],
    correctIndex: 2
  },
  {
    text: "Requirements Engineering is considered aNo:",
    choices: [
      "Post-deployment process",
      "Iterative and continuous process",
      "One-time process",
      "Maintenance-only activity"
    ],
    correctIndex: 1
  },
  {
    text: "One major advantage of Requirements Engineering is:",
    choices: [
      "It reduces project documentation",
      "It eliminates the need for testing",
      "It improves communication and reduces misunderstandings",
      "It guarantees zero defects"
    ],
    correctIndex: 2
  },
  {
    text: "Which of the following is NOT a stage of the Requirements Engineering Process?",
    choices: [
      "Requirements Elicitation",
      "Feasibility Study",
      "Requirements Specification",
      "System Deployment"
    ],
    correctIndex: 3
  },
  {
    text: "Which of the following is NOT a technique used in requirements elicitation?",
    choices: ["Focus Groups", "Interviews", "Unit Testing", "Brainstorming"],
    correctIndex: 2
  },
  {
    text: "Which stage ensures that requirements are documented clearly and unambiguously?",
    choices: ["Management", "Validation", "Elicitation", "Specification"],
    correctIndex: 3
  },
  {
    text: "The process of ensuring continuous alignment between requirements and project goals is called:",
    choices: ["Feasibility analysis", "Management", "Validation", "Traceability"],
    correctIndex: 1
  },
  {
    text: "What is the main aim of Requirements Management?",
    choices: [
      "To verify test results",
      "To code the software efficiently",
      "To analyze algorithms",
      "To manage and control changes in requirements"
    ],
    correctIndex: 3
  },
  {
    text: "Requirements elicitation mainly aims to:",
    choices: [
      "Manage software versions",
      "Implement the software system",
      "Verify code correctness",
      "Define stakeholder needs and expectations"
    ],
    correctIndex: 3
  },
  {
    text: "Which of these best describes the goal of the feasibility study?",
    choices: [
      "To assess the viability of a proposed project",
      "To test the software system",
      "To validate requirements",
      "To create a prototype"
    ],
    correctIndex: 0
  },
  {
    text: "In Requirements Specification, requirements should be:",
    choices: [
      "Written in complex technical jargon",
      "Skipped if stakeholders agree verbally",
      "Ambiguous and flexible",
      "Clear, complete, and unambiguous"
    ],
    correctIndex: 3
  },
  {
    text: "Version control in requirements management means:",
    choices: [
      "Tracking software versions",
      "Controlling code repositories only",
      "None of the above",
      "Tracking versions of requirement documents"
    ],
    correctIndex: 3
  },
  {
    text: "Which feasibility study focuses on evaluating hardware, software, and technology resources?",
    choices: [
      "Schedule Feasibility",
      "Operational Feasibility",
      "Technical Feasibility",
      "Economic Feasibility"
    ],
    correctIndex: 2
  },
  {
    text: "A disadvantage of the Requirements Engineering process is:",
    choices: [
      "It may be time-consuming and costly",
      "It prevents stakeholder communication",
      "It’s quick and inexpensive",
      "It avoids requirement changes"
    ],
    correctIndex: 0
  },
  {
    text: "Effective Requirements Engineering helps in:",
    choices: [
      "Increasing project failure risk",
      "Ensuring software is delivered on time, within budget, and to quality standards",
      "Delivering software late but with high quality",
      "Avoiding stakeholder involvement"
    ],
    correctIndex: 1
  },
  {
    text: "Validation ensures that:",
    choices: [
      "Software meets customer requirements",
      "Software uses the latest technology",
      "Software is installed correctly",
      "Software runs without syntax errors"
    ],
    correctIndex: 0
  },
  {
    text: "Constraints in the specification phase refer to:",
    choices: [
      "Design diagrams",
      "Project risks only",
      "Code dependencies",
      "Limitations like budget, technology, or regulations"
    ],
    correctIndex: 3
  },
  {
    text: "Requirements management primarily deals with:",
    choices: [
      "Scheduling team meetings",
      "Tracking, analyzing, and controlling requirement changes",
      "Estimating software cost",
      "Writing code"
    ],
    correctIndex: 1
  }
];


