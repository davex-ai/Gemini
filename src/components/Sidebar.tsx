import React from 'react'

type Props = {}

const Sidebar = (props: Props) => {
  return (
    <div className='min-h-screen inline-flex flex-col justify-between bg-[#f0f4f9]'>
      <div className="top">
        <img className="menuicon"/>
        <div className="new-chat">
          <img className="plus-icon"/>
          <p className=' '>New Chat</p>
        </div>
        <div className="recent">
          <p className="recent-title">Recent</p>
          <div className="recent-entry">
            <img src="" alt="" className="message-icon" />
            <p>What is react</p>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div className="bottom-item recent-entry">
          <img src="" alt="" className="question_icon" />
          <p>Help</p>
        </div>
        <div className="bottom-item recent-entry">
          <img src="" alt="" className="history_icon" />
          <p>Activity</p>
        </div>
        <div className="bottom-item recent-entry">
          <img src="" alt="" className="setting_icon" />
          <p>Settings</p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar