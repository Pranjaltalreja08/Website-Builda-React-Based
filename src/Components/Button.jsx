export default function Button({text,Link,variant}){
    
return(
    <>
     <button 
     className="flex gap-[8px] font-medium text-white whitespace-nowrap capitalize items-center bg-[#FF6600] rounded-3xl px-[25px] py-[10px]">
        {text}<img src="/circlearrow.svg" alt="button"/>
        </button>
    </>
)
}