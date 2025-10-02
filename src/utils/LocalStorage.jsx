const employees = [
  {
    id: 1,
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Prepare Sales Report",
        taskDescription: "Compile and analyze weekly sales data.",
        taskDate: "2025-10-03",
        category: "Reporting",
        active: true,
        failed: false,
        newTask: false,
        completedTask: false
      },
      {
        taskTitle: "Team Meeting",
        taskDescription: "Attend project kickoff with the team.",
        taskDate: "2025-10-05",
        category: "Meeting",
        active: false,
        failed: false,
        newTask: true,
        completedTask: false
      },
      {
        taskTitle: "Client Email Follow-up",
        taskDescription: "Send updates to pending client requests.",
        taskDate: "2025-10-04",
        category: "Communication",
        active: false,
        failed: false,
        newTask: false,
        completedTask: true
      }
    ]
  },
  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Bug Fixes",
        taskDescription: "Resolve UI glitches in dashboard.",
        taskDate: "2025-10-06",
        category: "Development",
        active: true,
        failed: false,
        newTask: false,
        completedTask: false
      },
      {
        taskTitle: "Database Backup",
        taskDescription: "Perform full backup of production DB.",
        taskDate: "2025-10-07",
        category: "Maintenance",
        active: false,
        failed: false,
        newTask: true,
        completedTask: false
      },
      {
        taskTitle: "Code Review",
        taskDescription: "Review pull requests for new features.",
        taskDate: "2025-10-03",
        category: "Development",
        active: false,
        failed: false,
        newTask: false,
        completedTask: true
      },
      {
        taskTitle: "Security Audit",
        taskDescription: "Check system vulnerabilities and logs.",
        taskDate: "2025-10-08",
        category: "Security",
        active: false,
        failed: true,
        newTask: false,
        completedTask: false
      }
    ]
  },
  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Social Media Campaign",
        taskDescription: "Plan October promotional posts.",
        taskDate: "2025-10-10",
        category: "Marketing",
        active: true,
        failed: false,
        newTask: false,
        completedTask: false
      },
      {
        taskTitle: "Design Banner",
        taskDescription: "Create banner for website update.",
        taskDate: "2025-10-06",
        category: "Design",
        active: false,
        failed: false,
        newTask: true,
        completedTask: false
      },
      {
        taskTitle: "Presentation Prep",
        taskDescription: "Make slides for client pitch.",
        taskDate: "2025-10-09",
        category: "Presentation",
        active: false,
        failed: false,
        newTask: false,
        completedTask: true
      }
    ]
  },
  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Inventory Check",
        taskDescription: "Audit office supplies and reorder essentials.",
        taskDate: "2025-10-07",
        category: "Operations",
        active: false,
        failed: false,
        newTask: true,
        completedTask: false
      },
      {
        taskTitle: "Vendor Negotiation",
        taskDescription: "Discuss pricing with supplier.",
        taskDate: "2025-10-05",
        category: "Procurement",
        active: true,
        failed: false,
        newTask: false,
        completedTask: false
      },
      {
        taskTitle: "Policy Review",
        taskDescription: "Update HR leave policy document.",
        taskDate: "2025-10-11",
        category: "HR",
        active: false,
        failed: false,
        newTask: false,
        completedTask: true
      },
      {
        taskTitle: "Employee Training",
        taskDescription: "Conduct onboarding session for new hires.",
        taskDate: "2025-10-12",
        category: "Training",
        active: false,
        failed: false,
        newTask: false,
        completedTask: false
      }
    ]
  },
  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Data Analysis",
        taskDescription: "Prepare customer behavior analysis report.",
        taskDate: "2025-10-08",
        category: "Analytics",
        active: true,
        failed: false,
        newTask: false,
        completedTask: false
      },
      {
        taskTitle: "KPI Dashboard",
        taskDescription: "Update performance metrics dashboard.",
        taskDate: "2025-10-09",
        category: "Reporting",
        active: false,
        failed: false,
        newTask: true,
        completedTask: false
      },
      {
        taskTitle: "Research Competitors",
        taskDescription: "Gather data on top 3 competitors.",
        taskDate: "2025-10-11",
        category: "Research",
        active: false,
        failed: false,
        newTask: false,
        completedTask: true
      },
      {
        taskTitle: "Team Workshop",
        taskDescription: "Organize knowledge-sharing session.",
        taskDate: "2025-10-14",
        category: "Workshop",
        active: false,
        failed: false,
        newTask: false,
        completedTask: false
      },
      {
        taskTitle: "Budget Proposal",
        taskDescription: "Draft Q4 budget allocation.",
        taskDate: "2025-10-15",
        category: "Finance",
        active: false,
        failed: true,
        newTask: false,
        completedTask: false
      }
    ]
  }
];

const admin = {
  id: 1,
  email: "admin@example.com",
  password: "123"
};



export const setLocalStorage = () =>{
  // set the data of employees in localstorage
  localStorage.setItem('employees',JSON.stringify(employees))

  // set the data of admin in localstorage
  localStorage.setItem('admin',JSON.stringify(admin))
}


export const getLocalStorage = () =>{

  // use to get data in localstorage
  const employees =JSON.parse(localStorage.getItem('employees'))

  const admin =JSON.parse(localStorage.getItem('admin'))

  console.log(employees)
  console.log(admin)
}