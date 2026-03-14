# AI Email Agent

An AI-powered email assistant built with **LangChain and Node.js** that can understand natural language instructions and send emails automatically using **SMTP**.

The agent uses **Mistral LLM** to generate a professional **email subject and HTML body** based on the user's request, then executes the email delivery through a tool integrated with the agent.

This project demonstrates how LLM agents can interact with external tools to perform real-world tasks.

---

## Key Features

- Natural language interaction with an AI agent
- Automated email generation using **Mistral LLM**
- HTML-formatted email body generation
- SMTP-based email delivery using **Nodemailer**
- Tool integration using **LangChain**
- Structured tool input validation with **Zod**

---

## How It Works

1. A user sends a request such as:

   ```
   Send an email to hr@company.com saying I am interested in the backend developer role
   ```

2. The LangChain agent processes the instruction.

3. The agent uses **Mistral LLM** to generate:
   - A suitable email subject
   - A professionally formatted HTML email body

4. The agent calls the **send_email tool**.

5. The tool sends the email via **SMTP**.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Backend runtime |
| Express.js | API server |
| LangChain | AI agent framework |
| Mistral LLM | Email subject and content generation |
| Nodemailer | SMTP email delivery |
| Zod | Tool input validation |

---

## Project Structure

```
ai-email-agent
│
├── agent
│   └── emailAgent.js
│
├── config
│   └── llm.js
│
├── controllers
│   └── chat.controller.js
│
├── routes
│   └── chat.routes.js
│
├── tools
│   └── sendEmail.tool.js
│
├── server.js
└── .env
```

---

## Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/ai-email-agent.git
cd ai-email-agent
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file:

```env
MISTRAL_API_KEY=your_mistral_api_key

EMAIL_USER=ai-agent@yourdomain.com
EMAIL_PASS=your_email_password

SMTP_HOST=mail.yourdomain.com
SMTP_PORT=465
```

### Start the server

```bash
node server.js
```

The API will run on:

```
http://localhost:5000
```

---

## API Example

**Endpoint**

```
POST /api/chat
```

**Request**

```json
{
  "message": "Send an email to hr@company.com saying I am interested in the backend developer role"
}
```

---

## Example Output

**Subject**

```
Application for Backend Developer Position
```

**HTML Body**

```html
<div style="font-family: Arial, sans-serif;">
  <p>Dear Hiring Manager,</p>

  <p>
  I hope you are doing well. I am writing to express my interest in the
  Backend Developer position at your company.
  </p>

  <p>
  I would appreciate the opportunity to discuss how my experience and
  technical skills could contribute to your team.
  </p>

  <p>
  Best regards,<br/>
  Vishal Sharma
  </p>
</div>
```

---

## 👨‍💻 Author

**Vishal Sharma**  
AI & Full Stack Developer
https://vishalsharmadev.in

---

⭐ If you like this project, consider **starring the repository!**
