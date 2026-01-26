import { CompassIcon, CookingPotIcon, ImagePlus, Lightbulb, Mic, Send, ShoppingCartIcon, User } from 'lucide-react'

// type Props = {}

const MainPage = ( ) => {
  return (
    <div className="flex-[1] min-h-screen pb-[15vh] relative">
      <div className="flex items-center justify-between text-[22px] p-5 text-[#585858]">
        <p>Gemini</p>
        <User  />
      </div>
      <div className="max-w-4xl m-auto">
        <div className="my-[50px] mx-0 text-[56px] text-[#c4c7c5] font-medium p-5">
          <p><span className='head-text'>Hello, Dev</span></p>
          <p>How can I help you today?</p>
        </div>
        <div className="section-group grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4 p-5">
          <div className="card">
            <p>suggest beatiful places to see on an upcomming road trip</p>
            <CompassIcon className='uh-img' />
          </div>
          <div className="card">
            <p>Briefly summarize human evolution</p>
            <Lightbulb className='uh-img' />
          </div>
          <div className="card">
            <p>Help with a receipie</p>
            <CookingPotIcon className='uh-img' />
          </div>
          <div className="card">
            <p>Help with grocery list</p>
            <ShoppingCartIcon className='uh-img' />
          </div>
        </div>
        <div className="absolute bottom-0 w-full max-w-[900px] px-5 m-auto">
          <div className="flex items-center justify-between gap-5 bg-[#f0f4f9] py-3 px-5 rounded-[50px]">
            <input type="text" placeholder='Enter a Prompt' className='flex-[1] bg-transparent border-none outline-none p-2 text-[18px]' />
            <div className='b-img'>
              <ImagePlus/>
              <Mic />
              <Send />
            </div>
          </div>
          <p className="text-13px] my-4 mx-auto text-center font-light">AI makes mistakes</p>
        </div>
      </div>
    </div>
  )
}

export default MainPage