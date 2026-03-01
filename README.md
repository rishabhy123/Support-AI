# Support-AI

SUPPORTAI - COMPLETE FEATURE DETAILS
🎯 CORE FEATURES (MUST HAVE)

1. USER AUTHENTICATION SYSTEM
┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ • Agents can login to their account                         │
│ • New agents can register                                   │
│ • Password reset if forgotten                               │
│ • Login with Google (optional)                              │
│ • Different roles: Agent, Manager, Admin                    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    SCREEN EXAMPLE                           │
├─────────────────────────────────────────────────────────────┤
│                    LOGIN                                    │
│  ┌─────────────────────────────────────────────────────┐  │
│  │  Email:    _________________________                │  │
│  │  Password: _________________________                │  │
│  │                                                     │  │
│  │  [✓] Remember me                                    │  │
│  │                                                     │  │
│  │  [LOGIN]                  [Forgot Password?]       │  │
│  │                                                     │  │
│  │  Don't have account? [REGISTER]                     │  │
│  └─────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    TECHNICAL DETAILS                        │
├─────────────────────────────────────────────────────────────┤
│ Frontend: Login/Register pages with forms                   │
│ Backend: API endpoints for auth                             │
│ Database: Users collection in MongoDB                       │
│ Security: Passwords hashed with bcrypt                      │
│          JWT tokens for authentication                      │
└─────────────────────────────────────────────────────────────┘

2. TICKET MANAGEMENT

┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ • Create new tickets when customer emails                   │
│ • View all tickets in a list                                │
│ • See ticket details (who, what, when)                      │
│ • Update ticket status (open, pending, resolved)            │
│ • Assign tickets to specific agents                         │
│ • Add priority (low, medium, high, urgent)                  │
│ • Add comments/replies to tickets                           │
│ • Search and filter tickets                                 │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    SCREEN EXAMPLE - TICKET LIST            │
├─────────────────────────────────────────────────────────────┤
│  MY TICKETS (8)                                   [+ NEW]  │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ 🔴 #123: "Can't login" - Priya       2 min ago     │  │
│  │    High priority • Technical                         │  │
│  ├─────────────────────────────────────────────────────┤  │
│  │ 🟡 #124: "Billing question" - Amit   15 min ago    │  │
│  │    Medium priority • Billing                         │  │
│  ├─────────────────────────────────────────────────────┤  │
│  │ 🟢 #125: "Feature request" - Neha    1 hour ago    │  │
│  │    Low priority • Feature Request                    │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  FILTERS: [All] [Open] [Pending] [Resolved]              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    SCREEN EXAMPLE - TICKET DETAIL          │
├─────────────────────────────────────────────────────────────┤
│  TICKET #123 - Can't login                    Status: OPEN │
│  ───────────────────────────────────────────────────────── │
│  FROM: Priya Singh (priya@email.com)                       │
│  "I cannot login since morning. Getting error 500"         │
│  ───────────────────────────────────────────────────────── │
│  REPLIES:                                                   │
│  You (10:30 AM): Let me check...                           │
│  ───────────────────────────────────────────────────────── │
│  YOUR REPLY:                                               │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ Type here...                                      │  │
│  │ [SEND]                                              │  │
│  └─────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    TECHNICAL DETAILS                        │
├─────────────────────────────────────────────────────────────┤
│ Frontend: Ticket list page, ticket detail page             │
│          Filter component, search bar                       │
│ Backend: CRUD APIs for tickets                             │
│ Database: Tickets collection in MongoDB                     │
│ Features: Pagination, sorting, filtering                   │
└─────────────────────────────────────────────────────────────┘

3. CUSTOMER MANAGEMENT


┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ • View customer details (name, email, company)             │
│ • See customer ticket history                               │
│ • Know customer tier (free, premium, enterprise)           │
│ • Track customer satisfaction                               │
│ • Add notes about customer                                  │
│ • Search customers                                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    SCREEN EXAMPLE - CUSTOMER VIEW          │
├─────────────────────────────────────────────────────────────┤
│  CUSTOMER: Priya Singh                                      │
│  ───────────────────────────────────────────────────────── │
│  Email: priya@techcorp.com                                  │
│  Company: TechCorp India                                    │
│  Since: Jan 2023                                            │
│  Tier: ⭐⭐⭐ PREMIUM                                        │
│  ───────────────────────────────────────────────────────── │
│  STATS:                                                     │
│  • Total Tickets: 12                                        │
│  • Open Tickets: 1                                          │
│  • Satisfaction: 4.8/5                                      │
│  ───────────────────────────────────────────────────────── │
│  TICKET HISTORY:                                            │
│  • #123 - Can't login (Open)                                │
│  • #100 - Billing question (Resolved)                       │
│  • #089 - Feature request (Closed)                          │
└─────────────────────────────────────────────────────────────┘
4. DASHBOARD & ANALYTICS

┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ • Show ticket statistics (total, open, resolved)           │
│ • Display response time averages                            │
│ • Show customer satisfaction scores                         │
│ • List top performing agents                                │
│ • Show tickets by category                                  │
│ • Charts for visual analysis                                │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    SCREEN EXAMPLE - DASHBOARD              │
├─────────────────────────────────────────────────────────────┤
│  📊 DASHBOARD                                   Today      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │ NEW         │  │ OPEN        │  │ RESOLVED    │        │
│  │ 12          │  │ 8           │  │ 145         │        │
│  │ ▲ +3        │  │ ▼ -2        │  │ ▲ +12       │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
│                                                            │
│  RESPONSE TIME: 4.2 min  (Goal: 5 min) ✅                 │
│  SATISFACTION:  4.6/5     (Goal: 4.5) ✅                  │
│                                                            │
│  TICKETS BY CATEGORY:                                      │
│  Technical  ■■■■■■■■■■ 45%                                │
│  Billing    ■■■■■■■■    30%                                │
│  Account    ■■■■■       15%                                │
│  Other      ■■■         10%                                │
│                                                            │
│  TOP AGENTS:                                               │
│  1. Rajesh   156 tickets                                  │
│  2. Priya    142 tickets                                  │
│  3. Amit     138 tickets                                  │
└─────────────────────────────────────────────────────────────┘
🤖 AI FEATURES (WHAT MAKES IT SPECIAL)

5. AI TICKET CLASSIFICATION

┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ When a new ticket comes in, AI automatically:               │
│ • Decides what category it belongs to (billing/technical)  │
│ • Detects how urgent it is                                  │
│ • Understands customer sentiment (happy/angry)             │
│ • Extracts key information (order numbers, dates)          │
│ • Suggests which team should handle it                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    EXAMPLE                                  │
├─────────────────────────────────────────────────────────────┤
│ CUSTOMER EMAIL:                                            │
│ "I was charged $499 on March 15th but my plan is $399.    │
│  This is the second time this has happened. Fix it now!"  │
│                                                            │
│ 🤖 AI ANALYSIS:                                            │
│ ───────────────────────────────────────────────────────── │
│ Category: Billing (98% confident)                          │
│ Subcategory: Duplicate charge                              │
│ Sentiment: Angry (-0.8), Urgent                            │
│ Extracted: $499, March 15th, "second time"                │
│ Suggested Team: Billing Team                               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    TECHNICAL DETAILS                        │
├─────────────────────────────────────────────────────────────┤
│ 1. Node.js sends ticket to Python service                  │
│ 2. Python calls OpenAI API with prompt:                    │
│    "Classify this ticket into [billing, technical, etc]"   │
│ 3. OpenAI returns category and confidence                  │
│ 4. Python also runs sentiment analysis                     │
│ 5. Results saved to MongoDB                                │
│ 6. Displayed in agent dashboard                            │
└─────────────────────────────────────────────────────────────┘

6. AI RESPONSE SUGGESTIONS

┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ When agent opens a ticket, AI:                              │
│ • Finds similar resolved tickets from past                 │
│ • Generates a draft response                               │
│ • Shows it to agent with confidence score                  │
│ • Agent can use, edit, or reject it                        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    EXAMPLE                                  │
├─────────────────────────────────────────────────────────────┤
│ TICKET: "Can't login, getting error 500"                   │
│                                                            │
│ 🤖 AI FOUND 3 SIMILAR TICKETS:                             │
│ • Ticket #89: Same error - cleared cache worked           │
│ • Ticket #92: Same error - session reset worked           │
│ • Ticket #101: Same error - browser issue                 │
│                                                            │
│ ✨ AI GENERATED RESPONSE:                                  │
│ ┌─────────────────────────────────────────────────────┐   │
│ │ "Hi, I see you're having trouble logging in with   │   │
│ │ error 500. This usually happens due to browser     │   │
│ │ cache. Please try:                                  │   │
│ │ 1. Clear your browser cache                        │   │
│ │ 2. Use incognito mode                              │   │
│ │ 3. Try a different browser                         │   │
│ │                                                     │   │
│ │ If that doesn't work, I can reset your session.    │   │
│ │ Let me know!"                                       │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                            │
│ [USE THIS] [EDIT] [REGENERATE] [REJECT]                   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    TECHNICAL DETAILS                        │
├─────────────────────────────────────────────────────────────┤
│ 1. When ticket opens, Python gets ticket text              │
│ 2. Converts text to vector (embeddings)                    │
│ 3. Searches MongoDB for similar tickets                    │
│ 4. Takes those tickets' resolutions                        │
│ 5. Sends to OpenAI: "Generate response based on these..."  │
│ 6. Returns suggestion to frontend                          │
└─────────────────────────────────────────────────────────────┘

7. LIVE CHAT CO-PILOT

┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ While agent is chatting with customer in real-time:         │
│ • AI watches the conversation                               │
│ • Suggests what to type next                                │
│ • Shows relevant knowledge base articles                    │
│ • Provides quick action buttons                             │
│ • All without agent asking                                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    EXAMPLE                                  │
├─────────────────────────────────────────────────────────────┤
│  CHAT WINDOW                        │  🤖 AI CO-PILOT      │
│ ───────────────────────────────────┼───────────────────── │
│ Customer: I can't login             │ Based on chat:       │
│ Agent: What error?                  │ • Login issue        │
│ Customer: Error 500                 │ • Customer tried     │
│ Agent: Clear cache?                 │ • Still failing      │
│ Customer: Did that, still same      │                      │
│                                     │ 💡 SUGGEST:          │
│                                     │ "Let me reset your   │
│                                     │ session. It takes    │
│                                     │ 2 minutes."          │
│                                     │                      │
│                                     │ 📚 KNOWLEDGE BASE:   │
│                                     │ • Error 500 guide    │
│                                     │ • Session reset      │
│                                     │                      │
│                                     │ ⚡ QUICK ACTIONS:    │
│                                     │ [Reset Session]      │
│                                     │ [Check Status]       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    TECHNICAL DETAILS                        │
├─────────────────────────────────────────────────────────────┤
│ 1. Socket.io for real-time communication                   │
│ 2. Each message sent to Python service                     │
│ 3. Python analyzes conversation context                    │
│ 4. Searches for similar chats                              │
│ 5. Generates suggestions via OpenAI                        │
│ 6. Sends back via WebSocket                                │
│ 7. Updates in agent's sidebar                              │
└─────────────────────────────────────────────────────────────┘
8. KNOWLEDGE BASE & AUTO-LEARNING

┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ • Stores help articles for common issues                   │
│ • Automatically suggests articles in tickets               │
│ • Creates new articles from resolved tickets               │
│ • Tracks which articles are helpful                        │
│ • Agents can search and use articles                       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    EXAMPLE                                  │
├─────────────────────────────────────────────────────────────┤
│  📚 KNOWLEDGE BASE                         [+ NEW]         │
│  ───────────────────────────────────────────────────────── │
│  🔍 Search: "login"                                        │
│                                                            │
│  RESULTS:                                                  │
│  • How to Reset Password (12k views) 98% helpful ✅       │
│  • Fix Login Error 500 (8k views) 95% helpful ✅          │
│  • Enable 2FA (5k views) 92% helpful ✅                   │
│                                                            │
│  🤖 AUTO-GENERATED FROM TICKET #123:                      │
│  "How to fix 'Session Expired' error"                     │
│  Based on 15 similar tickets                              │
│  [Review] [Publish] [Edit] [Reject]                       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┤
│                    TECHNICAL DETAILS                        │
├─────────────────────────────────────────────────────────────┤
│ 1. Articles stored in MongoDB                              │
│ 2. Converted to vectors for search                         │
│ 3. When ticket resolved, Python generates article          │
│ 4. Manager reviews before publishing                       │
│ 5. Search uses vector similarity                           │
└─────────────────────────────────────────────────────────────┘

👑 MANAGER FEATURES
9. TEAM MANAGEMENT
┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ • Add/remove team members                                   │
│ • Assign roles and permissions                             │
│ • Set agent schedules                                       │
│ • Monitor agent performance                                 │
│ • Manage teams and departments                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    SCREEN EXAMPLE                           │
├─────────────────────────────────────────────────────────────┤
│  👥 TEAM MEMBERS                                [+ ADD]    │
│  ───────────────────────────────────────────────────────── │
│  Rajesh Kumar - Agent                                      │
│  📊 Today: 12 resolved, 4.8 satisfaction                  │
│  Status: 🟢 Online                                         │
│  ───────────────────────────────────────────────────────── │
│  Priya Singh - Senior Agent                                │
│  📊 Today: 15 resolved, 4.9 satisfaction                  │
│  Status: 🟢 Online                                         │
│  ───────────────────────────────────────────────────────── │
│  Amit Patel - Agent                                        │
│  📊 Today: 8 resolved, 4.2 satisfaction                   │
│  Status: 🟡 Away (Lunch)                                   │
└─────────────────────────────────────────────────────────────┘
10. ADVANCED ANALYTICS

┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ • Deep dive into support metrics                           │
│ • Identify bottlenecks                                      │
│ • Track trends over time                                   │
│ • Export reports for meetings                              │
│ • Set goals and alerts                                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    SCREEN EXAMPLE                           │
├─────────────────────────────────────────────────────────────┤
│  📊 ADVANCED ANALYTICS                    Mar 1-15, 2024   │
│  ───────────────────────────────────────────────────────── │
│                                                            │
│  TRENDING ISSUES THIS WEEK:                                │
│  • Login problems  ↑ 45% (urgent) ⚠️                      │
│  • Billing queries  ↑ 12%                                  │
│  • Feature requests ↓ 8%                                   │
│                                                            │
│  BUSIEST HOURS:                                            │
│  10 AM - 12 PM (35% of all tickets)                       │
│                                                            │
│  AGENT PERFORMANCE:                                        │
│  Best: Priya (4.9 ⭐, 3.2 min response)                   │
│  Needs help: Amit (4.2 ⭐, 8.5 min response)              │
│                                                            │
│  [EXPORT PDF] [EXCEL] [SCHEDULE REPORT]                   │
└─────────────────────────────────────────────────────────────┘
11. SLA (Service Level Agreement) TRACKING

┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ • Set response time targets                                │
│ • Track if tickets meet deadlines                          │
│ • Alert when SLA is at risk                                │
│ • Report on SLA compliance                                 │
│ • Penalty/Action tracking                                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    EXAMPLE                                  │
├─────────────────────────────────────────────────────────────┤
│  SLA POLICIES:                                              │
│  Premium: Response in 1 hour, Resolution in 4 hours       │
│  Enterprise: Response in 30 min, Resolution in 2 hours    │
│  Free: Response in 24 hours, Resolution in 48 hours       │
│                                                            │
│  ⚠️ SLA AT RISK:                                           │
│  • Ticket #145 (Premium) - 45 min remaining               │
│  • Ticket #146 (Enterprise) - 15 min remaining 🔴        │
└─────────────────────────────────────────────────────────────┘
🛠️ TECHNICAL FEATURES
12. EMAIL INTEGRATION


┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ • Receive emails and auto-create tickets                   │
│ • Send replies via email                                   │
│ • Email notifications for updates                          │
│ • Email templates for common replies                       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    HOW IT WORKS                             │
├─────────────────────────────────────────────────────────────┤
│ 1. Customer sends email to support@yourcompany.com         │
│ 2. SendGrid/Mailgun sends webhook to your API              │
│ 3. System creates ticket in MongoDB                        │
│ 4. Agent replies in app                                     │
│ 5. System sends email back to customer                      │
│ 6. All communication tracked in ticket                      │
└─────────────────────────────────────────────────────────────┘
13. FILE ATTACHMENTS

┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ • Upload files to tickets                                   │
│ • Preview images, PDFs                                      │
│ • Download attachments                                      │
│ • File size limits and type validation                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    SUPPORTED FILES                          │
├─────────────────────────────────────────────────────────────┤
│ Images: JPG, PNG, GIF (up to 5MB)                          │
│ Documents: PDF, DOC, DOCX (up to 10MB)                     │
│ Others: TXT, CSV, XLS (up to 5MB)                          │
└─────────────────────────────────────────────────────────────┘

14. SEARCH FUNCTIONALITY

┌─────────────────────────────────────────────────────────────┐
│                    WHAT IT DOES                             │
├─────────────────────────────────────────────────────────────┤
│ • Search across all tickets                                 │
│ • Search customers                                          │
│ • Search knowledge base                                     │
│ • Full-text search                                          │
│ • Filter by date, status, priority                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    EXAMPLE                                  │
├─────────────────────────────────────────────────────────────┤
│  🔍 Search: "login issue"                                   │
│                                                            │
│  RESULTS (45 found):                                       │
│  ───────────────────────────────────────────────────────── │
│  📧 Tickets (32)                                           │
│  • #123: "Can't login" - Priya (Open)                     │
│  • #100: "Login error" - Amit (Resolved)                  │
│                                                            │
│  📚 Knowledge Base (13)                                    │
│  • "How to fix login issues" - 95% helpful                │
│  • "Login error 500 guide" - 92% helpful                  │
└─────────────────────────────────────────────────────────────┘
1. MongoDB - THE MAIN DATABASE

┌─────────────────────────────────────────────────────────────────┐
│                    MONGODB (Main Storage)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  📦 STORES EVERYDAY DATA:                                       │
│  ────────────────────────────────────────────────────────────  │
│  • User accounts and profiles                                   │
│  • All tickets and conversations                                │
│  • Customer information                                         │
│  • Knowledge base articles                                      │
│  • File attachments metadata                                    │
│                                                                  │
│  ⚡ USED FOR:                                                   │
│  ────────────────────────────────────────────────────────────  │
│  • Agent dashboard (show my tickets)                           │
│  • Ticket detail view                                           │
│  • Searching tickets                                            │
│  • Adding comments                                              │
│  • Customer lookup                                              │
│  • Every single user action                                     │
│                                                                  │
│  🔄 DATA CHANGES: Constantly (every second)                    │
│                                                                  │
│  📈 SIZE: Can grow to millions of records                      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

EXAMPLE DOCUMENT IN MONGODB:
{
  _id: "ticket_123",
  subject: "Can't login",
  messages: [
    { text: "Hello", sender: "customer" },
    { text: "Hi", sender: "agent" }
  ],
  status: "open",
  customer: { name: "Raj", email: "raj@email.com" }
}

2. SQL - THE REPORTING DATABASE

┌─────────────────────────────────────────────────────────────────┐
│                    SQLite (Analytics Storage)                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  📊 STORES SUMMARY DATA:                                        │
│  ────────────────────────────────────────────────────────────  │
│  • Daily ticket counts                                          │
│  • Average response times per day                               │
│  • Agent performance summaries                                  │
│  • Customer satisfaction scores                                 │
│  • Category-wise breakdown                                      │
│                                                                  │
│  ⚡ USED FOR:                                                   │
│  ────────────────────────────────────────────────────────────  │
│  • Manager dashboard charts                                     │
│  • Weekly report generation                                     │
│  • Trend analysis (compare this week vs last)                  │
│  • Export to Excel/PDF                                          │
│  • Long-term performance tracking                               │
│                                                                  │
│  🔄 DATA CHANGES: Daily (nightly summary)                      │
│                                                                  │
│  📈 SIZE: Small (just summaries)                               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

EXAMPLE TABLE IN SQLITE:
daily_metrics table:
┌────────────┬──────────────┬─────────────────┐
│    date    │ total_tickets │ avg_response    │
├────────────┼──────────────┼─────────────────┤
│ 2024-03-01 │     145      │     4.2 min     │
│ 2024-03-02 │     162      │     3.8 min     │
│ 2024-03-03 │     134      │     4.5 min     │
└────────────┴──────────────┴─────────────────┘