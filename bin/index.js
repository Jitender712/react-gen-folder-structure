#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const projectName = process.argv[2];

if (!projectName) {
  console.error("❌ Please provide a project name");
  console.error("👉 Example: npx react-structure my-app");
  process.exit(1);
}

const projectPath = path.join(process.cwd(), projectName);

// Create folder if not exists
const createFolder = (folderPath) => {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log("📁 Created:", folderPath);
  }
};

// Create file with content
const createFile = (filePath, content = "") => {
  fs.writeFileSync(filePath, content);
  console.log("📄 Created:", filePath);
};

// START
console.log("🚀 Creating React structure...");
createFolder(projectPath);

// 1️⃣ Assets
createFolder(`${projectPath}/assets/svgs`);
createFolder(`${projectPath}/assets/gifs`);
createFolder(`${projectPath}/assets/images`);

// 2️⃣ Components
createFolder(`${projectPath}/components/Button`);
createFolder(`${projectPath}/components/Card`);
createFolder(`${projectPath}/components/Navbar`);

// 3️⃣ Hooks
createFolder(`${projectPath}/hooks`);
createFile(`${projectPath}/hooks/useApi.js`, `export const useApi = () => {};`);
createFile(`${projectPath}/hooks/useAuth.js`, `export const useAuth = () => {};`);

// 4️⃣ Layouts
createFolder(`${projectPath}/layouts`);
createFile(
  `${projectPath}/layouts/BaseLayout.jsx`,
  `export default function BaseLayout({ children }) {
    return <div>{children}</div>;
  }`
);

// 5️⃣ Pages
createFolder(`${projectPath}/pages/HomePage/components`);
createFile(
  `${projectPath}/pages/HomePage/components/Hero.jsx`,
  `export const Hero = () => <div>Hero Section</div>;`
);
createFile(
  `${projectPath}/pages/HomePage/components/Features.jsx`,
  `export const Features = () => <div>Features Section</div>;`
);
createFile(
  `${projectPath}/pages/HomePage/HomePage.jsx`,
  `export default function HomePage() {
    return <div>Home Page</div>;
  }`
);

// 6️⃣ Redux
createFolder(`${projectPath}/redux/action`);
createFolder(`${projectPath}/redux/reducer`);
createFile(`${projectPath}/redux/store.js`, `export const store = {};`);

// 7️⃣ Routes
createFolder(`${projectPath}/routes`);
createFile(
  `${projectPath}/routes/AppRoutes.jsx`,
  `export const AppRoutes = () => <div>App Routes</div>;`
);

// 8️⃣ Utils
createFolder(`${projectPath}/utils`);
createFile(`${projectPath}/utils/api.js`, `export const api = {};`);
createFile(`${projectPath}/utils/constants.js`, `export const CONSTANTS = {};`);
createFile(`${projectPath}/utils/helper.js`, `export const helper = () => {};`);

console.log("\n✨ React Structure created successfully!");
console.log(`📦 Project Name: ${projectName}`);
console.log(`➡ Navigate: cd ${projectName}`);

// README.md CONTENT
const readmeContent = `
# React Folder Structure Generator

This project structure was auto-generated using:

\`\`\`
npx react-gen-folder-structure <project-name>
\`\`\`

---

## 🚀 How to Use

### **1. Create a new React app**

\`\`\bash
npx create-react-app my-app
cd my-app
\`\`\`

### **2. Go to the src folder**

\`\`\bash
cd src
\`\`\`

### **3. Generate the folder structure**

\`\`\bash
npx react-gen-folder-structure .
\`\`\`

(Or give your own folder name)

\`\`\bash
npx react-gen-folder-structure src
\`\`\`

---

## 📁 Generated Folder Structure

\`\`\text
src/
 ├── assets/
 ├── components/
 ├── hooks/
 ├── layouts/
 ├── pages/
 ├── redux/
 ├── routes/
 └── utils/
\`\`\`

---

## 🔗 NPM Package

\`react-gen-folder-structure\`
`;

fs.writeFileSync(path.join(projectPath, "README.md"), readmeContent);
console.log("📄 Created → README.md");