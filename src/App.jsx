import React, { useState } from 'react';
import { BookOpen, HelpCircle, Trophy, ChevronRight, ChevronLeft, CheckCircle, XCircle, Play, RotateCcw, Copy, Sparkles } from 'lucide-react';

// Lesson content database
const lessons = [
  {
    id: 1,
    title: "Your First Script: Getting a Table",
    category: "Basics",
    difficulty: "Beginner",
    content: `Every Airtable script starts by connecting to your base. Think of it like opening a filing cabinet before you can read the files inside.`,
    code: `// Step 1: Get the table you want to work with
let table = base.getTable("Tasks");

// That's it! Now 'table' holds a reference to your Tasks table
console.log("Connected to:", table.name);`,
    keyPoints: [
      "base is always available - it's your entire Airtable base",
      "getTable() finds a table by its exact name",
      "Store the result in a variable so you can use it later"
    ],
    whyItMatters: "You'll use this in literally every script. It's the foundation of everything else.",
    tryThis: "Change 'Tasks' to match an actual table name in your base!"
  },
  {
    id: 2,
    title: "Reading Records from a Table",
    category: "Basics",
    difficulty: "Beginner",
    content: `Once you have a table, you need to load the records. This is called "querying" - like asking the table to show you what it contains.`,
    code: `// Get the table
let table = base.getTable("Tasks");

// Load ALL records from the table
let query = await table.selectRecordsAsync();

// See how many records we got
console.log("Found", query.records.length, "records");

// Look at the first record
let firstRecord = query.records[0];
console.log("First record ID:", firstRecord.id);`,
    keyPoints: [
      "await means 'wait for this to finish' - loading data takes time!",
      "selectRecordsAsync() loads all records from the table",
      "query.records is an array (list) of all your records"
    ],
    whyItMatters: "Reading records is the #1 thing you'll do. Reports, updates, automations - all start here.",
    tryThis: "Add console.log(query.records.length) to see your record count!"
  },
  {
    id: 3,
    title: "Getting Field Values",
    category: "Basics",
    difficulty: "Beginner",
    content: `Each record has fields (columns) with values. To read a field, use getCellValue() with the field name.`,
    code: `let table = base.getTable("Tasks");
let query = await table.selectRecordsAsync();

// Loop through each record
for (let record of query.records) {
    // Get values from specific fields
    let taskName = record.getCellValue("Name");
    let status = record.getCellValue("Status");
    
    console.log(taskName, "-", status);
}`,
    keyPoints: [
      "getCellValue('Field Name') returns whatever is in that cell",
      "Field names must match exactly (including capitalization!)",
      "for...of loops through every record one by one"
    ],
    whyItMatters: "This is how you actually USE your data - read it, check it, transform it.",
    tryThis: "Try getting values from different field types: text, number, checkbox!"
  },
  {
    id: 4,
    title: "Filtering Records",
    category: "Basics",
    difficulty: "Beginner",
    content: `Usually you don't want ALL records - just some of them. Use JavaScript's filter() to keep only what you need.`,
    code: `let table = base.getTable("Tasks");
let query = await table.selectRecordsAsync();

// Keep only records where Status is "Done"
let completedTasks = query.records.filter(record => {
    let status = record.getCellValue("Status");
    return status?.name === "Done";
});

console.log("Completed tasks:", completedTasks.length);

// Show their names
for (let task of completedTasks) {
    console.log("✓", task.getCellValue("Name"));
}`,
    keyPoints: [
      "filter() creates a new array with only matching records",
      "The arrow => function returns true (keep) or false (skip)",
      "status?.name safely checks if status exists first"
    ],
    whyItMatters: "Filtering lets you focus on exactly the data you need for reports or updates.",
    tryThis: "Try filtering for overdue tasks or high-priority items!"
  },
  {
    id: 5,
    title: "Updating Records",
    category: "Intermediate",
    difficulty: "Intermediate",
    content: `Reading is great, but the real power is updating! Use updateRecordAsync() to change field values.`,
    code: `let table = base.getTable("Tasks");
let query = await table.selectRecordsAsync();

// Find incomplete tasks
let incomplete = query.records.filter(record => {
    let status = record.getCellValue("Status");
    return status?.name !== "Done";
});

// Update each one (add a note)
for (let record of incomplete) {
    await table.updateRecordAsync(record.id, {
        "Notes": "Reviewed on " + new Date().toLocaleDateString()
    });
}

console.log("Updated", incomplete.length, "records!");`,
    keyPoints: [
      "updateRecordAsync needs the record ID and an object of changes",
      "The object keys are field names, values are new cell values",
      "Always await updates - they take time!"
    ],
    whyItMatters: "Bulk updates that would take hours manually can run in seconds with scripts.",
    tryThis: "Try updating a checkbox field: { 'Reviewed': true }"
  },
  {
    id: 6,
    title: "Working with Linked Records",
    category: "Intermediate",
    difficulty: "Intermediate",
    content: `Linked record fields connect tables together. They return an array of objects, each with an id and name.`,
    code: `let tasksTable = base.getTable("Tasks");
let query = await tasksTable.selectRecordsAsync();

for (let record of query.records) {
    // Linked records come as an array
    let assignees = record.getCellValue("Assigned To");
    
    if (assignees && assignees.length > 0) {
        // Get names of all linked people
        let names = assignees.map(person => person.name);
        console.log(record.getCellValue("Name"), "→", names.join(", "));
    } else {
        console.log(record.getCellValue("Name"), "→ Unassigned");
    }
}`,
    keyPoints: [
      "Linked fields return an array (even for single links!)",
      "Each item has .id and .name properties",
      "Always check if the array exists and has items"
    ],
    whyItMatters: "Linked records are what make Airtable powerful. Mastering them unlocks complex workflows.",
    tryThis: "Try updating a linked field: { 'Project': [{id: 'recXXX'}] }"
  },
  {
    id: 7,
    title: "Using Views for Filtered Data",
    category: "Intermediate",
    difficulty: "Intermediate",
    content: `Instead of filtering in code, you can load records from a specific view. The view's filters and sorts apply automatically!`,
    code: `let table = base.getTable("Tasks");

// Get a specific view
let view = table.getView("Active Tasks");

// Load records from that view only
let query = await view.selectRecordsAsync();

console.log("Active tasks from view:", query.records.length);

// These are already filtered by the view!
for (let record of query.records) {
    console.log("•", record.getCellValue("Name"));
}`,
    keyPoints: [
      "getView() finds a view by name",
      "View filters, sorts, and hidden fields are applied",
      "Cleaner than writing complex filter logic in code"
    ],
    whyItMatters: "Views are pre-built filters. Use them to simplify scripts and let non-coders control what data is processed.",
    tryThis: "Create a view for exactly what you need, then query it!"
  },
  {
    id: 8,
    title: "Creating New Records",
    category: "Intermediate",
    difficulty: "Intermediate",
    content: `Need to add data? createRecordAsync() makes new records. Perfect for data imports or generating records from calculations.`,
    code: `let table = base.getTable("Tasks");

// Create a single new record
let newRecordId = await table.createRecordAsync({
    "Name": "New task from script",
    "Status": { name: "To Do" },
    "Priority": { name: "High" },
    "Due Date": new Date().toISOString()
});

console.log("Created record:", newRecordId);

// Create multiple records at once (faster!)
await table.createRecordsAsync([
    { fields: { "Name": "Task A", "Status": { name: "To Do" } } },
    { fields: { "Name": "Task B", "Status": { name: "To Do" } } },
    { fields: { "Name": "Task C", "Status": { name: "To Do" } } }
]);

console.log("Created 3 more records!");`,
    keyPoints: [
      "Single select fields need { name: 'Option' } format",
      "Dates should be ISO strings or Date objects",
      "createRecordsAsync (plural) is faster for multiple records"
    ],
    whyItMatters: "Automate data entry, create records from templates, or sync data from other sources.",
    tryThis: "Create a record with a linked field: { 'Project': [{id: 'recXXX'}] }"
  }
];

// Challenge database
const challenges = [
  {
    id: 1,
    title: "Count Your Records",
    difficulty: "Easy",
    goal: "Write a script that counts how many records are in a table and displays the count.",
    context: "You have a table called 'Contacts' with various contacts stored.",
    starterCode: `// Your goal: Count all records in the Contacts table
// and log: "Total contacts: X"

let table = base.getTable("Contacts");

// Your code here...`,
    expectedOutput: "Total contacts: 42 (or whatever number you have)",
    hints: [
      "Use selectRecordsAsync() to load records",
      "query.records is an array - arrays have a .length property"
    ],
    solution: `let table = base.getTable("Contacts");
let query = await table.selectRecordsAsync();

console.log("Total contacts:", query.records.length);`
  },
  {
    id: 2,
    title: "List All Names",
    difficulty: "Easy",
    goal: "Loop through records and print the value of the 'Name' field for each one.",
    context: "Table 'Products' has a 'Name' field for each product.",
    starterCode: `let table = base.getTable("Products");
let query = await table.selectRecordsAsync();

// Loop through and print each name
// Your code here...`,
    expectedOutput: "Widget\\nGadget\\nGizmo\\n...",
    hints: [
      "Use a for...of loop to go through query.records",
      "Use getCellValue('Name') to get the name"
    ],
    solution: `let table = base.getTable("Products");
let query = await table.selectRecordsAsync();

for (let record of query.records) {
    console.log(record.getCellValue("Name"));
}`
  },
  {
    id: 3,
    title: "Find Empty Fields",
    difficulty: "Medium",
    goal: "Find all records where the 'Email' field is empty and count them.",
    context: "Table 'Contacts' has an 'Email' field that might be blank for some records.",
    starterCode: `let table = base.getTable("Contacts");
let query = await table.selectRecordsAsync();

// Find records with no email
// Your code here...`,
    expectedOutput: "Found 5 contacts without email addresses",
    hints: [
      "getCellValue returns null for empty cells",
      "Use filter() to find matching records",
      "Check: email === null or !email"
    ],
    solution: `let table = base.getTable("Contacts");
let query = await table.selectRecordsAsync();

let noEmail = query.records.filter(record => {
    let email = record.getCellValue("Email");
    return !email; // null, undefined, or empty string
});

console.log("Found", noEmail.length, "contacts without email addresses");`
  },
  {
    id: 4,
    title: "Calculate a Total",
    difficulty: "Medium",
    goal: "Add up all values in a 'Price' field and show the total.",
    context: "Table 'Orders' has a 'Price' field (number) for each order.",
    starterCode: `let table = base.getTable("Orders");
let query = await table.selectRecordsAsync();

let total = 0;

// Add up all prices
// Your code here...

console.log("Total: $" + total);`,
    expectedOutput: "Total: $1,234.56",
    hints: [
      "Loop through records and add each price to total",
      "Handle null values (empty cells) - treat as 0",
      "Number fields return numbers directly (no conversion needed)"
    ],
    solution: `let table = base.getTable("Orders");
let query = await table.selectRecordsAsync();

let total = 0;

for (let record of query.records) {
    let price = record.getCellValue("Price");
    if (price) {
        total += price;
    }
}

console.log("Total: $" + total.toFixed(2));`
  },
  {
    id: 5,
    title: "Status Report",
    difficulty: "Medium",
    goal: "Count how many records have each Status value and display a summary.",
    context: "Table 'Tasks' has a single-select 'Status' field with options like 'To Do', 'In Progress', 'Done'.",
    starterCode: `let table = base.getTable("Tasks");
let query = await table.selectRecordsAsync();

// Count each status
// Hint: Use an object like { "To Do": 5, "Done": 3 }

// Your code here...`,
    expectedOutput: "To Do: 5\\nIn Progress: 3\\nDone: 12",
    hints: [
      "Create an empty object to store counts: let counts = {}",
      "Single select fields return { name: 'Value' }",
      "Use counts[statusName] = (counts[statusName] || 0) + 1"
    ],
    solution: `let table = base.getTable("Tasks");
let query = await table.selectRecordsAsync();

let counts = {};

for (let record of query.records) {
    let status = record.getCellValue("Status");
    let statusName = status ? status.name : "No Status";
    counts[statusName] = (counts[statusName] || 0) + 1;
}

for (let [status, count] of Object.entries(counts)) {
    console.log(status + ": " + count);
}`
  },
  {
    id: 6,
    title: "Bulk Update",
    difficulty: "Hard",
    goal: "Mark all records with Status 'To Do' as 'In Progress'.",
    context: "Table 'Tasks' has a single-select 'Status' field.",
    starterCode: `let table = base.getTable("Tasks");
let query = await table.selectRecordsAsync();

// Find "To Do" tasks and update them to "In Progress"

// Your code here...`,
    expectedOutput: "Updated 8 tasks to In Progress",
    hints: [
      "First filter to find 'To Do' records",
      "Loop through and use updateRecordAsync for each",
      "Single select update format: { 'Status': { name: 'In Progress' } }"
    ],
    solution: `let table = base.getTable("Tasks");
let query = await table.selectRecordsAsync();

let todoTasks = query.records.filter(record => {
    let status = record.getCellValue("Status");
    return status?.name === "To Do";
});

for (let record of todoTasks) {
    await table.updateRecordAsync(record.id, {
        "Status": { name: "In Progress" }
    });
}

console.log("Updated", todoTasks.length, "tasks to In Progress");`
  },
  {
    id: 7,
    title: "Find Duplicates",
    difficulty: "Hard",
    goal: "Find and list any records that have the same value in the 'Email' field.",
    context: "Table 'Contacts' may have duplicate email addresses that need to be cleaned up.",
    starterCode: `let table = base.getTable("Contacts");
let query = await table.selectRecordsAsync();

// Find duplicate emails
// Your code here...`,
    expectedOutput: "Duplicate email: john@example.com (2 records)\\nDuplicate email: jane@example.com (3 records)",
    hints: [
      "First, count how many times each email appears",
      "Use an object: { 'email@example.com': 2 }",
      "Then filter for counts > 1"
    ],
    solution: `let table = base.getTable("Contacts");
let query = await table.selectRecordsAsync();

// Count occurrences of each email
let emailCounts = {};
for (let record of query.records) {
    let email = record.getCellValue("Email");
    if (email) {
        emailCounts[email] = (emailCounts[email] || 0) + 1;
    }
}

// Find and display duplicates
let hasDuplicates = false;
for (let [email, count] of Object.entries(emailCounts)) {
    if (count > 1) {
        console.log("Duplicate email:", email, "(" + count + " records)");
        hasDuplicates = true;
    }
}

if (!hasDuplicates) {
    console.log("No duplicate emails found!");
}`
  }
];

// Common errors for Help Mode
const commonErrors = [
  {
    pattern: /Cannot read propert/i,
    title: "Cannot read property of undefined/null",
    explanation: "You're trying to access something that doesn't exist. Usually means a field is empty or spelled wrong.",
    fixes: [
      "Check field name spelling (exact match required!)",
      "Use optional chaining: value?.property instead of value.property",
      "Add a null check: if (value) { ... }"
    ]
  },
  {
    pattern: /await is only valid/i,
    title: "await is only valid in async functions",
    explanation: "The 'await' keyword can only be used inside functions marked as 'async'. Airtable's script block is async by default at the top level.",
    fixes: [
      "If inside a function, add 'async' before it: async function myFunc() { ... }",
      "Move the await to the top level of your script"
    ]
  },
  {
    pattern: /is not a function/i,
    title: "X is not a function",
    explanation: "You're trying to call something as a function, but it's not. Common with typos or wrong method names.",
    fixes: [
      "Check spelling: selectRecordsAsync not selectRecordAsync",
      "Make sure you have () after function names",
      "Verify the method exists for that object type"
    ]
  },
  {
    pattern: /selectRecordsAsync/i,
    title: "Issues with selectRecordsAsync",
    explanation: "This is the main way to load records. Common issues: forgetting await, wrong table reference, or field specification errors.",
    fixes: [
      "Always use: let query = await table.selectRecordsAsync()",
      "To specify fields: await table.selectRecordsAsync({ fields: ['Name', 'Status'] })",
      "Access records via query.records (it's an array)"
    ]
  },
  {
    pattern: /getCellValue/i,
    title: "getCellValue issues",
    explanation: "getCellValue retrieves a field's value. Returns null for empty cells. Field names must match exactly.",
    fixes: [
      "Check exact field name including spaces and capitals",
      "Handle null: let value = record.getCellValue('Field') || 'default'",
      "For single select: value?.name to get the option name"
    ]
  },
  {
    pattern: /updateRecordAsync|createRecordAsync/i,
    title: "Update/Create record issues",
    explanation: "Writing records has specific formats for different field types.",
    fixes: [
      "Single select: { 'Status': { name: 'Done' } }",
      "Linked records: { 'Project': [{ id: 'recXXX' }] }",
      "Checkbox: { 'Completed': true }",
      "For update, first arg is record.id, second is the fields object"
    ]
  }
];

export default function AirtableTutor() {
  const [mode, setMode] = useState('learn');
  const [currentLesson, setCurrentLesson] = useState(0);
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [userCode, setUserCode] = useState('');
  const [helpInput, setHelpInput] = useState('');
  const [helpResult, setHelpResult] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [completedChallenges, setCompletedChallenges] = useState([]);
  const [copied, setCopied] = useState(false);

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const analyzeHelp = () => {
    if (!helpInput.trim()) return;
    
    let matchedErrors = commonErrors.filter(err => 
      err.pattern.test(helpInput)
    );

    if (matchedErrors.length === 0) {
      // Generic analysis
      setHelpResult({
        title: "Script Analysis",
        explanation: "I don't see a specific known error pattern. Here are some things to check:",
        fixes: [
          "Are all field names spelled exactly as they appear in Airtable?",
          "Did you use 'await' before async operations like selectRecordsAsync()?",
          "Are you accessing query.records (not just query)?",
          "Check for missing closing brackets } or parentheses )"
        ],
        followUp: "Can you tell me what you expected to happen vs what actually happened?"
      });
    } else {
      setHelpResult({
        ...matchedErrors[0],
        followUp: "Does this help? If not, tell me more about what you're trying to do."
      });
    }
  };

  const completeLesson = () => {
    if (!completedLessons.includes(currentLesson)) {
      setCompletedLessons([...completedLessons, currentLesson]);
    }
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
    }
  };

  const completeChallenge = () => {
    if (!completedChallenges.includes(currentChallenge)) {
      setCompletedChallenges([...completedChallenges, currentChallenge]);
    }
  };

  const resetChallenge = () => {
    setShowSolution(false);
    setShowHints(false);
    setUserCode(challenges[currentChallenge]?.starterCode || '');
  };

  const lesson = lessons[currentLesson];
  const challenge = challenges[currentChallenge];

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Airtable Scripting Tutor</h1>
              <p className="text-slate-400 text-sm">Learn by doing</p>
            </div>
          </div>
          <div className="flex gap-4 text-sm">
            <span className="text-slate-400">
              📚 {completedLessons.length}/{lessons.length} lessons
            </span>
            <span className="text-slate-400">
              🏆 {completedChallenges.length}/{challenges.length} challenges
            </span>
          </div>
        </div>
      </header>

      {/* Mode Selector */}
      <div className="max-w-5xl mx-auto px-6 py-4">
        <div className="flex gap-2 bg-slate-800 p-1 rounded-lg w-fit">
          <button
            onClick={() => setMode('learn')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
              mode === 'learn' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Learn
          </button>
          <button
            onClick={() => setMode('help')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
              mode === 'help' ? 'bg-green-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            Help
          </button>
          <button
            onClick={() => { setMode('challenge'); resetChallenge(); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
              mode === 'challenge' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Trophy className="w-4 h-4" />
            Challenge
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 pb-12">
        
        {/* LEARN MODE */}
        {mode === 'learn' && lesson && (
          <div className="space-y-6">
            {/* Lesson Navigation */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-400">Lesson {currentLesson + 1} of {lessons.length}</span>
                <span className="px-2 py-0.5 bg-blue-900 text-blue-300 text-xs rounded">
                  {lesson.difficulty}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentLesson(Math.max(0, currentLesson - 1))}
                  disabled={currentLesson === 0}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setCurrentLesson(Math.min(lessons.length - 1, currentLesson + 1))}
                  disabled={currentLesson === lessons.length - 1}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Lesson Content */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-2xl font-bold">{lesson.title}</h2>
                {completedLessons.includes(currentLesson) && (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                )}
              </div>
              <p className="text-slate-300 text-lg mb-6">{lesson.content}</p>

              {/* Code Example */}
              <div className="bg-slate-900 rounded-lg overflow-hidden mb-6">
                <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
                  <span className="text-sm text-slate-400">Example Code</span>
                  <button 
                    onClick={() => copyCode(lesson.code)}
                    className="flex items-center gap-1 text-sm text-slate-400 hover:text-white"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <pre className="p-4 overflow-x-auto">
                  <code className="text-sm text-green-400 font-mono whitespace-pre">
                    {lesson.code}
                  </code>
                </pre>
              </div>

              {/* Key Points */}
              <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-blue-300 mb-2">🔑 Key Points</h3>
                <ul className="space-y-1">
                  {lesson.keyPoints.map((point, i) => (
                    <li key={i} className="text-slate-300 text-sm flex gap-2">
                      <span className="text-blue-400">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why It Matters */}
              <div className="bg-purple-900/30 border border-purple-700 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-purple-300 mb-1">💡 Why This Matters</h3>
                <p className="text-slate-300 text-sm">{lesson.whyItMatters}</p>
              </div>

              {/* Try This */}
              <div className="bg-green-900/30 border border-green-700 rounded-lg p-4">
                <h3 className="font-semibold text-green-300 mb-1">🧪 Try This</h3>
                <p className="text-slate-300 text-sm">{lesson.tryThis}</p>
              </div>
            </div>

            {/* Complete Button */}
            <button
              onClick={completeLesson}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
            >
              {currentLesson === lessons.length - 1 ? (
                <>Complete Course 🎉</>
              ) : (
                <>Got it! Next Lesson <ChevronRight className="w-4 h-4" /></>
              )}
            </button>

            {/* Lesson List */}
            <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
              <h3 className="font-semibold mb-3 text-slate-300">All Lessons</h3>
              <div className="grid grid-cols-2 gap-2">
                {lessons.map((l, i) => (
                  <button
                    key={l.id}
                    onClick={() => setCurrentLesson(i)}
                    className={`text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${
                      i === currentLesson 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    {completedLessons.includes(i) && (
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                    )}
                    <span className="truncate">{l.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* HELP MODE */}
        {mode === 'help' && (
          <div className="space-y-6">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h2 className="text-2xl font-bold mb-2">🔧 Debug Helper</h2>
              <p className="text-slate-400 mb-6">
                Paste your script or error message below. I'll help you figure out what's wrong.
              </p>

              <textarea
                value={helpInput}
                onChange={(e) => setHelpInput(e.target.value)}
                placeholder="Paste your code or error here..."
                className="w-full h-48 bg-slate-900 border border-slate-600 rounded-lg p-4 font-mono text-sm text-green-400 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />

              <button
                onClick={analyzeHelp}
                className="mt-4 px-6 py-2 bg-green-600 hover:bg-green-500 rounded-lg font-semibold transition-colors"
              >
                Analyze
              </button>
            </div>

            {helpResult && (
              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 space-y-4">
                <h3 className="text-xl font-bold text-yellow-400">⚠️ {helpResult.title}</h3>
                
                <div className="bg-slate-900 rounded-lg p-4">
                  <h4 className="font-semibold text-slate-300 mb-2">What's happening:</h4>
                  <p className="text-slate-400">{helpResult.explanation}</p>
                </div>

                <div className="bg-green-900/30 border border-green-700 rounded-lg p-4">
                  <h4 className="font-semibold text-green-300 mb-2">How to fix it:</h4>
                  <ul className="space-y-2">
                    {helpResult.fixes.map((fix, i) => (
                      <li key={i} className="text-slate-300 flex gap-2">
                        <span className="text-green-400 font-bold">{i + 1}.</span>
                        <code className="text-sm">{fix}</code>
                      </li>
                    ))}
                  </ul>
                </div>

                {helpResult.followUp && (
                  <p className="text-slate-400 italic">{helpResult.followUp}</p>
                )}
              </div>
            )}

            {/* Common Errors Reference */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="font-semibold mb-4">📋 Quick Reference: Common Errors</h3>
              <div className="space-y-3">
                {commonErrors.slice(0, 4).map((err, i) => (
                  <div key={i} className="bg-slate-700 rounded-lg p-3">
                    <h4 className="font-medium text-yellow-400 text-sm">{err.title}</h4>
                    <p className="text-slate-400 text-xs mt-1">{err.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CHALLENGE MODE */}
        {mode === 'challenge' && challenge && (
          <div className="space-y-6">
            {/* Challenge Navigation */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-400">Challenge {currentChallenge + 1} of {challenges.length}</span>
                <span className={`px-2 py-0.5 text-xs rounded ${
                  challenge.difficulty === 'Easy' ? 'bg-green-900 text-green-300' :
                  challenge.difficulty === 'Medium' ? 'bg-yellow-900 text-yellow-300' :
                  'bg-red-900 text-red-300'
                }`}>
                  {challenge.difficulty}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => { setCurrentChallenge(Math.max(0, currentChallenge - 1)); resetChallenge(); }}
                  disabled={currentChallenge === 0}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-50"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => { setCurrentChallenge(Math.min(challenges.length - 1, currentChallenge + 1)); resetChallenge(); }}
                  disabled={currentChallenge === challenges.length - 1}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-50"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Challenge Card */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-2xl font-bold">{challenge.title}</h2>
                {completedChallenges.includes(currentChallenge) && (
                  <span className="flex items-center gap-1 text-green-400 text-sm">
                    <CheckCircle className="w-4 h-4" /> Completed
                  </span>
                )}
              </div>

              <div className="bg-orange-900/30 border border-orange-700 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-orange-300 mb-1">🎯 Goal</h3>
                <p className="text-slate-300">{challenge.goal}</p>
              </div>

              <div className="bg-slate-700 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-slate-300 mb-1">📊 Context</h3>
                <p className="text-slate-400 text-sm">{challenge.context}</p>
              </div>

              <div className="bg-slate-700 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-slate-300 mb-1">✅ Expected Output</h3>
                <code className="text-green-400 text-sm">{challenge.expectedOutput}</code>
              </div>

              {/* Starter Code */}
              <div className="bg-slate-900 rounded-lg overflow-hidden mb-4">
                <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
                  <span className="text-sm text-slate-400">Your Code</span>
                  <button 
                    onClick={() => copyCode(challenge.starterCode)}
                    className="flex items-center gap-1 text-sm text-slate-400 hover:text-white"
                  >
                    <Copy className="w-4 h-4" />
                    Copy starter
                  </button>
                </div>
                <pre className="p-4 overflow-x-auto">
                  <code className="text-sm text-green-400 font-mono whitespace-pre">
                    {challenge.starterCode}
                  </code>
                </pre>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mb-4">
                <button
                  onClick={() => setShowHints(!showHints)}
                  className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-blue-300 rounded-lg text-sm transition-colors"
                >
                  {showHints ? 'Hide Hints' : '💡 Show Hints'}
                </button>
                <button
                  onClick={() => { setShowSolution(!showSolution); if (!showSolution) completeChallenge(); }}
                  className="px-4 py-2 bg-purple-900 hover:bg-purple-800 text-purple-300 rounded-lg text-sm transition-colors"
                >
                  {showSolution ? 'Hide Solution' : '👀 Show Solution'}
                </button>
                <button
                  onClick={resetChallenge}
                  className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm transition-colors flex items-center gap-1"
                >
                  <RotateCcw className="w-4 h-4" /> Reset
                </button>
              </div>

              {/* Hints */}
              {showHints && (
                <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-4 mb-4">
                  <h3 className="font-semibold text-blue-300 mb-2">💡 Hints</h3>
                  <ul className="space-y-1">
                    {challenge.hints.map((hint, i) => (
                      <li key={i} className="text-slate-300 text-sm flex gap-2">
                        <span className="text-blue-400">{i + 1}.</span>
                        {hint}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Solution */}
              {showSolution && (
                <div className="bg-green-900/30 border border-green-700 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2 bg-green-900/50 border-b border-green-700">
                    <span className="text-sm text-green-300 font-semibold">✨ Pro Solution</span>
                    <button 
                      onClick={() => copyCode(challenge.solution)}
                      className="flex items-center gap-1 text-sm text-green-400 hover:text-white"
                    >
                      <Copy className="w-4 h-4" />
                      Copy
                    </button>
                  </div>
                  <pre className="p-4 overflow-x-auto">
                    <code className="text-sm text-green-400 font-mono whitespace-pre">
                      {challenge.solution}
                    </code>
                  </pre>
                </div>
              )}
            </div>

            {/* Challenge List */}
            <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
              <h3 className="font-semibold mb-3 text-slate-300">All Challenges</h3>
              <div className="grid grid-cols-2 gap-2">
                {challenges.map((c, i) => (
                  <button
                    key={c.id}
                    onClick={() => { setCurrentChallenge(i); resetChallenge(); }}
                    className={`text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${
                      i === currentChallenge 
                        ? 'bg-orange-600 text-white' 
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    {completedChallenges.includes(i) && (
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                    )}
                    <span className="truncate">{c.title}</span>
                    <span className={`ml-auto text-xs px-1.5 py-0.5 rounded ${
                      c.difficulty === 'Easy' ? 'bg-green-900/50 text-green-400' :
                      c.difficulty === 'Medium' ? 'bg-yellow-900/50 text-yellow-400' :
                      'bg-red-900/50 text-red-400'
                    }`}>
                      {c.difficulty}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
