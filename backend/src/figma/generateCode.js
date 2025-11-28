function styleToString(styles = {}) {
  return Object.entries(styles)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([key, value]) => {
      const kebab = key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
      return `${kebab}:${value}`;
    })
    .join(';');
}

function renderNode(node) {
  const styleAttr = node.styles ? ` style={{ ${Object.entries(node.styles)
    .map(([k, v]) => `'${k}': '${v}'`)
    .join(', ')} }}` : '';

  if (!node.children?.length) {
    if (node.type === 'TEXT') {
      return `<p className="figma-text"${styleAttr}>${node.content || ''}</p>`;
    }
    return `<div className="figma-node"${styleAttr}></div>`;
  }

  const children = node.children.map(renderNode).join('\n');
  return `<div className="figma-node"${styleAttr}>
  ${children}
</div>`;
}

function renderCSS() {
  return `.figma-app {
  min-height: 100vh;
  background: #f9fafb;
  padding: 2rem;
  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.figma-node {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.figma-text {
  margin: 0;
  line-height: 1.5;
}`;
}

export function generateReactApp(tree, projectName = 'FigmaProject') {
  if (!tree) {
    throw new Error('Design tree is required to generate code');
  }

  const component = `import './App.css';

function App() {
  return (
    <main className="figma-app">
      ${renderNode(tree)}
    </main>
  );
}

export default App;
`;

  const css = renderCSS();

  return {
    projectName,
    files: [
      { path: 'src/App.jsx', content: component },
      { path: 'src/main.jsx', content: "import React from 'react';\nimport ReactDOM from 'react-dom/client';\nimport App from './App.jsx';\nimport './App.css';\n\nReactDOM.createRoot(document.getElementById('root')).render(\n  <React.StrictMode>\n    <App />\n  </React.StrictMode>,\n);\n" },
      { path: 'src/App.css', content: css },
      { path: 'index.html', content: "<!doctype html>\n<html>\n  <head>\n    <meta charset='utf-8' />\n    <title>Figma export</title>\n  </head>\n  <body>\n    <div id='root'></div>\n    <script type='module' src='/src/main.jsx'></script>\n  </body>\n</html>\n" },
      { path: 'package.json', content: JSON.stringify({ name: projectName, private: true }, null, 2) },
    ],
  };
}

