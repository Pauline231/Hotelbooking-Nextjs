import { Inter } from "next/font/google";
import { Poppins } from "next/font/google";

export const inter = Inter({
    subsets:['latin'],
    weight:["100","200","300","400","500","600","700","800","900"],
    variable:"--font-inter",
})

export const poppins = Poppins({
    weight:["100","200","300","400","500","600","700","800","900"],
    variable:"--font-poppins",
    style:["italic","normal"],
    subsets:["latin"]
})