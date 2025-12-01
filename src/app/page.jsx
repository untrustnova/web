import Homepage from "./Home"
import ReactLenis from "lenis/react"

export const metadata = {
  title: "Untrustnova - Try to making something fun and useful on our project.",
  description: "An independent collective of developers, designers, and engineers building human-centered digital products. What started as a side project has grown into a creative technology studio focused on reliability, clarity, and the right amount of curiosity."
}

export default function Home() {
  return <>
    <ReactLenis root/>
    <Homepage />
  </>

  // return <div className="w-full max-w-3xl m-auto">
  //   <div className="my-10" />
  //   <h3 className="text-3xl mb-3.5 mt-7 font-semibold">Testing Typography 1</h3>
  //   <p className="text-base mb-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur felis ante, pharetra quis ultricies id, efficitur ac turpis. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Suspendisse sit amet facilisis mauris. Curabitur at tellus sit amet ligula pulvinar posuere. Sed ornare feugiat est, id feugiat magna sodales sed. Quisque eu luctus dolor, a mattis enim. Phasellus maximus quis ante in sollicitudin. Donec eget rutrum lectus, ac aliquet odio. Fusce feugiat libero at magna suscipit, in rhoncus dolor mattis. Vestibulum dictum quam augue, eget bibendum lacus scelerisque eu. Proin quis maximus dui. Mauris sit amet suscipit massa, quis facilisis eros. Fusce bibendum nibh quis lorem vehicula, vel ultrices lectus vestibulum. Nulla facilisi. Morbi lectus lacus, auctor at enim nec, scelerisque ultrices nulla.</p>
  //   <p className="text-base mb-2">Suspendisse pretium lectus sed purus congue, vel consectetur elit dictum. Vestibulum rutrum lacus nec neque hendrerit, auctor malesuada felis fermentum. Curabitur at urna aliquam, aliquam ante ac, dapibus ipsum. Vivamus at ex rutrum metus pharetra rhoncus ac eget sapien. Vivamus rutrum tortor vel accumsan ultrices. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Sed scelerisque ante eu enim scelerisque porta. Phasellus porttitor purus in justo suscipit, eu lobortis neque ultricies. Nunc dictum magna vitae lorem varius pharetra. Vivamus suscipit enim vitae efficitur mollis. Vestibulum fermentum libero eros. Sed condimentum eget mi malesuada molestie. Vivamus et lorem fermentum, vehicula augue ac, finibus massa. Nulla facilisi. Quisque et sapien lacinia, condimentum ante tempus, mollis urna.</p>
  //   <h3 className="text-3xl mb-3.5 mt-7 font-semibold">Testing Typography 2</h3>
  //   <p className="text-base mb-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur felis ante, pharetra quis ultricies id, efficitur ac turpis. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Suspendisse sit amet facilisis mauris. Curabitur at tellus sit amet ligula pulvinar posuere. Sed ornare feugiat est, id feugiat magna sodales sed. Quisque eu luctus dolor, a mattis enim. Phasellus maximus quis ante in sollicitudin. Donec eget rutrum lectus, ac aliquet odio. Fusce feugiat libero at magna suscipit, in rhoncus dolor mattis. Vestibulum dictum quam augue, eget bibendum lacus scelerisque eu. Proin quis maximus dui. Mauris sit amet suscipit massa, quis facilisis eros. Fusce bibendum nibh quis lorem vehicula, vel ultrices lectus vestibulum. Nulla facilisi. Morbi lectus lacus, auctor at enim nec, scelerisque ultrices nulla.</p>
  //   <p className="text-base mb-2">Suspendisse pretium lectus sed purus congue, vel consectetur elit dictum. Vestibulum rutrum lacus nec neque hendrerit, auctor malesuada felis fermentum. Curabitur at urna aliquam, aliquam ante ac, dapibus ipsum. Vivamus at ex rutrum metus pharetra rhoncus ac eget sapien. Vivamus rutrum tortor vel accumsan ultrices. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Sed scelerisque ante eu enim scelerisque porta. Phasellus porttitor purus in justo suscipit, eu lobortis neque ultricies. Nunc dictum magna vitae lorem varius pharetra. Vivamus suscipit enim vitae efficitur mollis. Vestibulum fermentum libero eros. Sed condimentum eget mi malesuada molestie. Vivamus et lorem fermentum, vehicula augue ac, finibus massa. Nulla facilisi. Quisque et sapien lacinia, condimentum ante tempus, mollis urna.</p>
  // </div>
}