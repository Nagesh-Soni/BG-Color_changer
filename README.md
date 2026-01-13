🎨 Background Color Changer (React + Tailwind CSS)

A simple and interactive background color changer built using React and Tailwind CSS.
Users can change the background color of the page by clicking on different color buttons.

🔥 Features

🎨 Change background color instantly

⚡ Built with React functional components & hooks

💨 Smooth transitions and hover effects using Tailwind CSS

📱 Responsive and clean UI

🧩 Easy to extend with more colors or gradients

🛠️ Tech Stack

React

Tailwind CSS

JavaScript (ES6+)

CSS

📸 Preview

Click a color button and watch the background change smoothly.


📂 Project Structure
├── src
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public
├── package.json
└── README.md

🚀 Getting Started
1️⃣ Clone the repository
git clone https://github.com/Nagesh-soni/BG-COLOR_CHANGER.git

2️⃣ Install dependencies
npm install

3️⃣ Run the project
npm run dev


Open your browser and visit:

http://localhost:5173

🧠 How It Works

Uses useState to store the selected background color

Inline styles handle dynamic background colors

Tailwind CSS is used for layout, animations, and hover effects

Buttons are generated using .map() for scalability

✨ Example Code Snippet
const [color, setColor] = useState("black");

<div style={{ backgroundColor: color }} className="h-screen">

🧪 Future Improvements

🌈 Add gradient backgrounds

🎲 Random color button

💾 Save selected color using localStorage

🌙 Dark mode toggle

🙌 Author

Nagesh Soni

💻 Web Development Enthusiast

🚀 Learning React & Tailwind CSS

⭐ Support

If you like this project, don’t forget to star ⭐ the repository and share it!