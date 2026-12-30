"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
export default function BackToTop(){const [visible,setVisible]=useState(false);useEffect(()=>{const onScroll=()=>setVisible(window.scrollY>420);onScroll();window.addEventListener("scroll",onScroll,{passive:true});return()=>window.removeEventListener("scroll",onScroll)},[]);return <AnimatePresence>{visible&&<motion.button aria-label="Volver arriba" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:12}} className="fixed bottom-7 right-7 z-40 flex h-11 w-11 items-center justify-center border border-[#d5bd7c] bg-[#173326] text-[#e7d49a] shadow-xl transition hover:bg-[#c6a85c] hover:text-[#173326]"><ArrowUp size={18}/></motion.button>}</AnimatePresence>}
