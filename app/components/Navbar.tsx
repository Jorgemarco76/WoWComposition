import { auth, signIn, signOut } from "@/auth";
import Link from "next/link";
import logo from '@/public/images/logotipowowraidcomp.png';

const Navbar = async () => {
    const session = await auth()

    return ( 
        <nav className="flex justify-between items-center px-6 py-4 bg-gray-800 shadow-md">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-4">
                        <img
                        src={logo.src}
                        className="h-10 w-10 object-contain"
                        />
                        <span className="text-xl font-semibold text-gray-300">
                        <a href="/">WoW Raid-Comp</a>
                        </span>
                    </div>
                  {session && session?.user ? (
                  <ul className="flex gap-4 text-gray-300">
                    <li className="hover:text-white cursor-pointer">
                        <Link
                            href={`/comps`} >
                            Tus composiciones
                        </Link>
                    </li>
                    <li className="hover:text-white cursor-pointer"> <a target="_blank" href="https://www.wowhead.com/blue-tracker">WoWHead</a> </li>
                  </ul>
                  ):(
                  <ul className="flex gap-4 text-gray-300">
                    <li className="hover:text-white cursor-pointer"> <a target="_blank" href="https://www.wowhead.com/blue-tracker">WoWHead</a> </li>
                  </ul>
                  )}
                </div>

                <div className="flex items-center gap-5 text-black">
                    {session && session?.user ? (
                        <>
                            <form action={async () => {
                                "use server";

                                await signOut({redirectTo: "/"})
                                }}>
                                <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded">Logout</button>
                            </form>
                        </>
                    ) : (
                        <form action={async () => {
                            "use server";


                            await signIn('github')
                            }}>
                            <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded">
                                Log-In
                            </button>
                        </form>
                    )}
                </div>
            </nav>
     );
}
 
export default Navbar;