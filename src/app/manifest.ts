import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name:"CoreTechSolution Ltd", short_name:"CoreTechSolution", description:"Websites, custom software and automation with clear scope and accountable delivery.", start_url:"/", display:"standalone", background_color:"#f7f3ea", theme_color:"#0d4f4a", icons:[{src:"/icon?v=20261222",sizes:"512x512",type:"image/png",purpose:"any"},{src:"/apple-icon?v=20261222",sizes:"180x180",type:"image/png",purpose:"any"},{src:"/icon.svg?v=20261222",sizes:"any",type:"image/svg+xml"}] };
}
