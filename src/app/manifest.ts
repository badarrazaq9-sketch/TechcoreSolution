import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name:"CoreTechSolution Ltd", short_name:"CoreTechSolution", description:"Websites, custom software and automation with clear scope and accountable delivery.", start_url:"/", display:"standalone", background_color:"#f7f3ea", theme_color:"#0a1f44", icons:[{src:"/icon.svg",sizes:"any",type:"image/svg+xml"}] };
}
