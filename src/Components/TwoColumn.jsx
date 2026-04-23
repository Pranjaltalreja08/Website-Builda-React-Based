import Button from "./Button"
import SectionBadge from "./SectionBadge"
import SiteList from "../Data/SiteList"
export default function HeroContent({ Image, CustomClass, Tag, mainTitle, Highlighttext, mainText, BadgeText,ButtonText, Lists, ListImage,CeoInformation }) {
    // const headingTag=`h${count}`
    // const fontSize=count===1?"text-[70px]":"text-[45px]"
    //className={`font-Outfit ${fontSize} font-bold`}
    var fontSize;
    if (Tag === "h1") {
        fontSize = "text-[70px] font-Outfit"
    }
    else if (Tag === "h2") {
        fontSize = "text-[45px]"
    }
    else {
        fontSize = "text-[22px]"
    }
    return (
        <div className={`flex ${CustomClass}`}>
            {Image && <div className="w-[100%]">
                <img src={Image} />
            </div>}
            <div>
                {BadgeText && (<SectionBadge text={BadgeText} />)}
                {mainTitle && (<Tag className={` ${fontSize} font-bold`}>{mainTitle} {Highlighttext && (<span className="text-[#FF6600] font-semibold">{Highlighttext}</span>)}
                </Tag>)}
                {mainText && (<p className="text-[16px] text-[#555555] pt-[20px] pb-[40px]" >{mainText}</p>)}
                {ButtonText && (<Button text={ButtonText} />)}
                {Lists && (SiteList.map((list, index) => (
                    <div key={index} className="flex gap-[20px]">
                        {ListImage && <img src={ListImage} />}
                        <p>{list}</p>
                    </div>
                )
                )
                )}
       {CeoInformation && <div className="flex items-center pt-[30px]">
            <img src="/ceoimage.webp"/>
        <div className="ml-[10px] mr-[40px]">  
        <h3 className="font-bold text-[22px]">Rechard Smith Colin</h3>
        <span className="text-[16px] text-[#555555] pt-[20px] pb-[40px]">CEO, Founder of Builda</span>
        </div>
        <img src="/sign.webp"/>
        </div>
        
        
        }
            </div>

        </div>
    )
}