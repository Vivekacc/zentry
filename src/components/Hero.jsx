// import React from 'react'
//384px
import { useState,useRef,useEffect, useDeferredValue } from "react"
import gsap from "gsap";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import {ScrollTrigger} from "gsap/all";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    
    const [currentIndex,setCurrentIndex]= useState(1);
    const [hasClicked,setHasClicked]= useState(false);
    const [isLoading,setIsLoading]= useState(true);
    const [loadedViedo,setLoadedVideo]= useState(0);
    const [shouldRunEffect, setShouldRunEffect] = useState(0);
    
    const totalVideo = 4;

    const nextVdRef = useRef(null)
    const prevVdRef = useRef(null)

    const handelVideoLoad = () =>{
        setLoadedVideo((prev) => prev + 1 )
    }
    
    // currentIndex % totalVideo   
    // 0%4 = 0 + 1 => 1
    // 1%4 = 1 + 1 => 2
    // 2%4 = 2 + 1 => 3
    // 3%4 = 3 + 1 => 4
    // let lastVid = 0;
    const upcomingVideo = (currentIndex % totalVideo) + 1;
    // let lastVid = upcomingVideo - 2;
    // const yVideo = (loadedViedo === totalVideo - 1)
    // const zVideo = (currentIndex % totalVideo) + 1;
    // const currentVideo = currentIndex ;
    // if(lastVid === -1 ){lastVid = 3;}
    // if(lastVid === 0 ){lastVid = 4;}
    // const newSrc = (currentIndex === totalVideo) - 1 ? 1 : currentIndex;
    // console.log('prev',lastVid);
    // console.log('current',currentIndex);
    // console.log('next',upcomingVideo);
    useEffect(()=>{
        if(loadedViedo === 4){
            setIsLoading(false)
        }
        // if(loadedViedo === totalVideo - 5){
            //     setIsLoading(false)
            // }
        },[loadedViedo])
        //console.log(loadedViedo)
        //console.log(yVideo)
        
        const handelMiniVideoPlayer=()=>{
            
        setHasClicked(true);
        setCurrentIndex(upcomingVideo);
    }
    useGSAP(()=>{
        if(hasClicked){
            gsap.set('#next-video',{visibility:'visible'});
           
            gsap.from('#current-video',{
                // onStart:()=>{
                //     zex[0].style.pointerEvents='none'
                //     // zex[0].style.opacity='0'
                // },
                transformOrigin:'center center',
                scale:0.2,    
                duration:2.5,
                opacity:1,
                ease:'power1.inOut'
//                 onComplete:()=>{zex[0].style.pointerEvents='auto'
//                                         // zex[0].style.opacity='1'
//                                         // zex[0].style.opacity='0'
// }
            })
            
            gsap.to('#next-video',{
                transformOrigin:'center center',
                scale:1,
                width:'100%',
                height:'100%',
                opacity:1,
                pointerEvents:'auto',
                duration:1,
                ease:'power1.inOut',
                onStart:()=> nextVdRef.current.play(),
            })

        }
    },{ dependencies:[currentIndex],
        revertOnUpdate:true});

        useGSAP(() => {//For Scroll animation
            gsap.set('#video-frame', {  
            clipPath: "polygon(14% 0, 72% 0, 88% 80%, 0% 95%)",        
              borderRadius: "0% 0% 80% 50%",
            });
            gsap.from('#video-frame', {
              clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
              borderRadius: "0% 0% 0% 0%",
              ease: "power1.inOut",
              scrollTrigger: {
                trigger: "#video-frame",
                start: "center center",
                end: "bottom center",
                scrub: true,
              },
            });
          });
        
    // const lastSrc = document.getElementById('last');
    // const cVid = document.getElementById('current-video').readyState;
//     useEffect(() => {
//         const cVid = nextVdRef.current;
//     console.log('Document readyState:', cVid.readyState);
//     const checkReadyState = () => {
//         if(nextVdRef.current.readyState !== 4){setIsLoading(true)}
//         else{setIsLoading(false)}
//     }
//     cVid.addEventListener('loadstart', checkReadyState);
//     return()=>{cVid.removeEventListener('loadstart', checkReadyState);}
//   }, []);
      useEffect(() => {
        const cVid = nextVdRef.current.readyState;
    console.log('Document readyState:', cVid);
    if(cVid !== 4){
        setIsLoading(true); 
        setTimeout(function(){setShouldRunEffect(prev => prev + 1); console.log('2s');},2000);

    }
    else{
        setIsLoading(false);
            //      const timer = setTimeout(() => {
            //     setShouldRunEffect(false);
            //     console.log('2s')
            // }, 2000);

            // // Cleanup function
            // return () => clearTimeout(timer);
}
  }, [shouldRunEffect]);
        
    // console.dir(lastSrc)

    const getVideoSrc = (index) => `videos/hero-${index}.mp4`;
    
    useEffect(() => {
    const delay = 2000; // delay in ms for video last src change
                        // or for prevVDRef
    const timer = setTimeout(() => {
        const src = getVideoSrc(currentIndex);
        if (prevVdRef.current) {
        prevVdRef.current.src = src;
        prevVdRef.current.load();
        prevVdRef.current.currentTime = 2.2;
        prevVdRef.current.play().catch(() => {});
        }
    }, delay);

    return () => clearTimeout(timer);
    }, [currentIndex]);
// console.log(getVideoSrc(upcomingVideo))
    return (    
    <div className=" hero relative h-dvh w-screen overflow-x-hidden">
        {isLoading && (
                <div className="flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-violet-50">
          <div className="three-body">
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
          </div>
        </div>
            )}
        <div id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75">
            <div>
                <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
                    {/* Text Based Url Verify */}
                    {/* <div onClick={handelMiniVideoPlayer}  > 
                       <div className="bg-blue-400 bg-opacity-5 w-80 h-60">
                        <pre>current:{getVideoSrc(currentIndex)}</pre>
                        <br/>
                        <pre>next:{getVideoSrc(upcomingVideo)}</pre>
                       </div>
                    </div> */}
                    <div onClick={handelMiniVideoPlayer} 
                        className="  zex origin-center  scale-50 opacity-0 transition-all duration-500 ease-in  hover:opacity-100"
                    > 
                {/* video next*/}
                        <video  ref={nextVdRef}
                                src={getVideoSrc(upcomingVideo)}
                                loop
                                muted
                                id="current-video"
                                className="size-64 origin-center scale-150 object-cover object-center"
                                onLoadedData={handelVideoLoad}
                        />
                    </div>
                    
                    
                </div>
                {/* video current*/}
                <video  ref={nextVdRef}
                        src={getVideoSrc(currentIndex)}
                        loop
                        muted
                        id="next-video"
                        className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
                        onLoadedData={handelVideoLoad}
                />
                {/* video last */}
                <video  ref={prevVdRef}
                        id='lastV'
                        async
                        autoPlay
                        loop
                        muted
                        className="absolute left-0 top-0 size-full object-cover object-center"
                        onLoadedData={handelVideoLoad}
                />
            </div>
                <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">
                    G<b>A</b>MING
                </h1>
                <div className="absolute left-0 top-0 z-40 size-full">
                    <div className="mt-24 px-5 sm:px-10">
                    {/* {nextVdRef.current && (
                      <p>Video src: {nextVdRef.current.src}</p>
                    )} */}

                        <h1 className="special-font hero-heading text-blue-100">
                        redefi<b>n</b>e
                        </h1>

                        <p className="mb-5 max-w-64 z-40 font-robert-regular text-blue-100">
                        Enter the Metagame Layer <br /> Unleash the Play Economy
                        </p>

                        <Button id="watch-trailer"
                                title="Watch trailer"
                                leftIcon={<TiLocationArrow />}
                                containerClass="!bg-yellow-300 flex-center gap-1"/>
                    </div>
                </div>
        </div>
        <h1 className="special-font hero-heading absolute bottom-5 right-5 text-black">
            G<b>A</b>MING
        </h1>
        <div className="absolute left-0 top-0 z-0 size-full">
                    <div className="mt-24 px-5 sm:px-10">
                        <h1 className="special-font hero-heading text-black">
                        redefi<b>n</b>e
                        </h1>

                        <p className="mb-5 max-w-64 font-robert-regular text-black">
                        Enter the Metagame Layer <br /> Unleash the Play Economy
                        </p>

                        <Button id="watch-trailer"
                                title="Watch trailer"
                                leftIcon={<TiLocationArrow />}
                                containerClass="!bg-yellow-300 flex-center gap-1"/>
                    </div>
        </div>
    </div>
  )
}

export default Hero