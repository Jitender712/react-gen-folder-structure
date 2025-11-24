📁 React Folder Structure Generator

A simple CLI tool to instantly generate a clean, scalable, professional React folder structure inside any project.

Perfect for React, CRA, Vite, Next.js (inside src/), or any project using a src directory.

🚀 Install & Use
1. Go to your React project
cd my-app

2. Go inside the src folder
cd src

3. Generate the folder structure specify your own folder name:

npx react-gen-folder-structure src

📦 Generated Folder Structure
src/
 ├── assets/
 │   ├── svgs/
 │   ├── gifs/
 │   └── images/
 ├── components/
 │   ├── Button/
 │   ├── Card/
 │   └── Navbar/
 ├── hooks/
 │   ├── useApi.js
 │   └── useAuth.js
 ├── layouts/
 │   └── BaseLayout.jsx
 ├── pages/
 │   └── HomePage/
 │        ├── components/
 │        │    ├── Hero.jsx
 │        │    └── Features.jsx
 │        └── HomePage.jsx
 ├── redux/
 │   ├── action/
 │   ├── reducer/
 │   └── store.js
 ├── routes/
 │   └── AppRoutes.jsx
 └── utils/
      ├── api.js
      ├── constants.js
      └── helper.js

✨ Features

✔ Creates fully organized React folder structure
✔ Generates default component templates
✔ Automatically creates nested folders
✔ Works in any project (CRA, Vite, Next.js)
✔ Zero configuration
✔ Super-fast setup

🛠 Usage Example
Create a new React app
npx create-react-app my-app
cd my-app/src

Generate structure
npx react-gen-folder-structure .

🧩 Example Output Log
🚀 Creating React structure...
📁 Created: src/assets/svgs
📁 Created: src/components/Navbar
📄 Created: src/hooks/useApi.js
📄 Created: src/utils/helper.js
✨ React Structure created successfully!

🧑‍💻 Local Development (for contributors)

Clone the repository:

git clone https://github.com/Jitender712/react-gen-folder-structure.git
cd react-gen-folder-structure


Install dependencies (if any):

npm install


Run locally:

node bin/index.js test-folder

📤 Publishing (for the package owner)
npm version patch
npm publish --access public

🤝 Contribution

Contributions, issues, and feature requests are welcome!
Feel free to open a PR or Issue.

⭐ Support the Project

If you find this tool useful, consider giving the GitHub repo a ⭐ star!

📜 License

MIT License © 2025 Jitender Kumar
