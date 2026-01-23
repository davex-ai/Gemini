import { CircleQuestionMark, History, MenuIcon, MessageSquare, Plus, Settings } from 'lucide-react'
// import './../index.css'


type Props = {}

const Sidebar = (props: Props) => {
  return (
    <div className='min-h-screen inline-flex flex-col justify-between bg-[#f0f4f9] py-6 px-4'>
      <div className="top">
        <MenuIcon className="w-5 block ml-3 cursor-pointer"/>
        <div className="mt-[50px] inline-flex items-center gap-2 py-2 px-4 bg-[#e6eaf1] rounded-[50px] text-[14px] text-gray-500 cursor-pointer">
          <Plus className="w-5"/>
          <p className=' '>New Chat</p>
        </div>
        <div className="flex flex-col">
          <p className="mt-8 mb-5">Recent</p>
          <div className="flex items-start gap-3 p-2 pr-10 hover:bg-[#e2e6eb] rounded-[50px] text-[#282828] cursor-pointer">
            <MessageSquare className="w-5 message-icon" />
            <p>What is react</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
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