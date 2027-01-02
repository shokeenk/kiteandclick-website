import ArrowIcon from './ArrowIcon.jsx'

// Opens the chatbot on a topic. See src/chat/loader.js for the topics.
export default function ChatButton({ topic, light = false, children }) {
  return (
    <button
      type="button"
      onClick={() => window.openKCChat(topic)}
      className={`flex cursor-pointer items-center justify-between gap-3 rounded-full py-[15px] pr-4 pl-6 text-left text-[16px] font-semibold md:gap-3.5 md:py-[18px] md:pr-5 md:pl-7 md:text-[17px] ${
        light ? 'bg-white text-ink focus-visible:outline-white' : 'bg-ink text-white'
      }`}
    >
      {children}
      <span
        className={`inline-flex size-[30px] shrink-0 items-center justify-center rounded-full md:size-8 ${
          light ? 'bg-accent text-white' : 'bg-white text-ink'
        }`}
      >
        <ArrowIcon />
      </span>
    </button>
  )
}
