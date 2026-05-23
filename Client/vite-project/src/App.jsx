
import './App.css'
import CodeEditor from './Components/Editor/Editor'

function App() {


  return (
    <>
    <div className="container">
       <div className="explorer">
        <h3>Explorer</h3>

        <div className="file">📁 src</div>
        <div className="file">📄 App.jsx</div>
        <div className="file">📄 Editor.jsx</div>
      </div>

      <section id="center">
        <CodeEditor />
      </section>

       <div className="ai">
        <h3>AI Assistant</h3>

        <div className="chat-box">
          AI suggestions will appear here...
        </div>
      </div>
    </div>
     
    </>
  )
}

export default App;