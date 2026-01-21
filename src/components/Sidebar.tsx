import { CircleQuestionMark, History, MenuIcon, MessageSquare, Plus, Settings } from 'lucide-react'

const Sidebar = () => {
  return (
    <div className='min-h-screen inline-flex flex-col justify-between bg-[#f0f4f9] py-6 px-4'>
      <div className="top">
        <MenuIcon className="w-5"/>
        <div className="new-chat">
          <Plus className="w-5"/>
          <p className=' '>New Chat</p>
        </div>
        <div className="recent">
          <p className="recent-title">Recent</p>
          <div className="recent-entry">
            <MessageSquare className="w-5 message-icon" />
            <p>What is react</p>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div className="bottom-item recent-entry">
          < CircleQuestionMark className="w-5 question_icon" />
          <p>Help</p>
        </div>
        <div className="bottom-item recent-entry">
          <History className="w-5 history_icon" />
          <p>Activity</p>
        </div>
        <div className="bottom-item recent-entry">
          <Settings className=" w-5 setting_icon" />
          <p>Settings</p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar