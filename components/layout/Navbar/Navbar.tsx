'use client';

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  
 } from "@/components/ui/dropdown-menu";
import { ModeToggle } from "@/components/ui/mode/mode_Toggler";
import Link from "next/link";
import { usePathname } from "next/navigation";




const Navbar = () => {

  const pathname = usePathname();
  return (
    <div>
      <div className=" bg-green-300">
         <nav className="w-11/12 mx-auto   flex items-center justify-between py-2 rounded-lg">
        <h1 className="flex items-center">Tharmi<span className="text-green-500 font-bold text-3xl">X</span></h1>
        {/* navLinks */}
        <ul className=" items-center gap-5 hidden md:flex lg:flex">
         
          <li><Link href="/"><Button className={`${pathname === "/" ? "bg-green-500 text-white cursor-pointer" : "cursor-pointer"} hover:border-b-4`} >Home</Button></Link></li>
          <li><Link href="/about"><Button className={`${pathname === "/about" ? "bg-green-500 text-white cursor-pointer" : "cursor-pointer"} hover:border-b-4`} >About</Button></Link></li>
          <li><Link href="/contact"><Button className={`${pathname === "/contact" ? "bg-green-500 text-white cursor-pointer" : "cursor-pointer"} hover:border-b-4`} >Contact</Button></Link></li>
          <li><Link href="/dashboard"><Button className={`${pathname === "/dashboard" ? "bg-green-500 text-white cursor-pointer" : "cursor-pointer"} hover:border-b-4`} >Dashboard</Button></Link></li>

        </ul>
        
        {/* profile */}
          <div className="flex items-center lg:gap-6">
            <ModeToggle/>
          {/* <Button variant={"outline"} className="cursor-pointer rounded-full w-10 h-10 p-0">
            <img className="w-auto h-auto rounded-full" src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png" alt="profile image" />
          </Button> */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant={"outline"} className="cursor-pointer rounded-full w-10 h-10 p-0">
                  <img className="w-auto h-auto rounded-full" src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png" alt="profile image" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent  align="end" className="bg-gray-400">
                <div className="block md:hidden lg:hidden">
                  <DropdownMenuItem><Link href="/home">Home</Link></DropdownMenuItem>
                <DropdownMenuItem><Link href="/about">about</Link></DropdownMenuItem>
                <DropdownMenuItem><Link href="/contact">Contact</Link></DropdownMenuItem>
                <DropdownMenuItem><Link href="/dashboard">Dashboard</Link></DropdownMenuItem>
                </div>
                <DropdownMenuItem><Link href="/profile">Profile</Link></DropdownMenuItem>
                <DropdownMenuItem><Link href="/settings">Settings</Link></DropdownMenuItem>
              </DropdownMenuContent>

            </DropdownMenu>
        </div>

     </nav>
     </div>
    </div>
  );
};

export default Navbar;