# Next.js Multi-Step Form Workflow

This project is a simple multi-step form workflow built using **Next.js App Router**.  
It simulates a real-world request/grievance submission flow with draft saving and server-side submission.

## ✨ Features

- Multi-step form with Next / Back navigation
- Step-wise validation using **Zod**
- Draft save & restore using `localStorage`
- Review & submit page
- Final submission handled via **Next.js Server Actions**
- Clean and structured App Router setup

## 🛠 Tech Stack

- Next.js (App Router)
- React 18
- TypeScript
- Zod
- Tailwind CSS

---

## 📂 Folder Structure

app/
├─ layout.tsx
├─ page.tsx
├─ form/
│ ├─ step-1/page.tsx
│ ├─ step-2/page.tsx
│ ├─ review/page.tsx
│ └─ actions.ts // Server Action
├─ lib/
│ ├─ schema.ts // Zod schemas
│ └─ storage.ts // Draft save / restore

## 🔄 Application Flow

1. User starts at Step 1 and enters basic information
2. Step 2 collects request details
3. Data is saved as a draft across steps
4. Review page displays all entered data
5. Final submission is processed via a Server Action

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📝 Notes
* Draft persistence is implemented using localStorage for simplicity
* Server Action validates the final payload using a merged Zod schema
* The focus of this assignment is correctness, clarity, and structure

## 👤 Author
``` Ayush Kumar ```